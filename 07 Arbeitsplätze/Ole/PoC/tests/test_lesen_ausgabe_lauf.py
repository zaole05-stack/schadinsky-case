"""Tests Aufgabe 8 (Ausgabe) und Aufgabe 9 (Lesen, Gesamtlauf), Leser Claude statt Langflow."""
import json
from pathlib import Path
from types import SimpleNamespace

import docx
import pytest

from laborwerte import lesen
from laborwerte.lauf import verarbeite_fall

OLE = Path(__file__).resolve().parents[2]
EINGABEN = OLE / "Konzepte" / "Testsätze" / "Bericht-Klärfälle" / "eingaben"
F00 = EINGABEN / "F00"


def test_referenz_f00():
    kopf, werte = lesen.lies_referenz(F00 / "laborbericht_F00.txt")
    assert len(werte) == 9
    assert kopf.auftrag == "2026-0417"
    assert kopf.bestimmungsgrenzen["PAK (EPA 16)"] == 0.5
    w = [x for x in werte if x.probe == "P-034" and x.parameter.startswith("PCB")][0]
    assert (w.roh, w.seite) == ("86", 2)


def _antwort(text: str):
    return SimpleNamespace(
        content=[SimpleNamespace(type="text", text=text)],
        stop_reason="end_turn",
        usage=SimpleNamespace(input_tokens=1000, output_tokens=200),
        model="claude-test",
    )


class _FakeClient:
    def __init__(self, text):
        self.messages = SimpleNamespace(create=lambda **kw: _antwort(text))


def test_claude_gutes_json(tmp_path: Path):
    pdf = tmp_path / "lb.pdf"
    pdf.write_bytes(b"%PDF-1.4 test")
    daten = {
        "kopf": {"objekt": "X", "auftrag": "2026-0417", "labor": "L", "bestimmungsgrenzen": [{"parameter": "PAK (EPA 16)", "wert": "0,5"}]},
        "werte": [{"probe": "P-1", "parameter": "PAK (EPA 16)", "roh": "12,4", "einheit": "mg/kg", "seite": 2}],
    }
    kopf, werte, info = lesen.lies_claude(pdf, client=_FakeClient(json.dumps(daten)), modell="claude-test")
    assert werte[0].roh == "12,4" and werte[0].dokument == "lb.pdf"
    assert kopf.bestimmungsgrenzen == {"PAK (EPA 16)": 0.5}
    assert info["input_tokens"] == 1000 and info["kosten_usd"] > 0


def test_claude_kaputtes_json(tmp_path: Path):
    pdf = tmp_path / "lb.pdf"
    pdf.write_bytes(b"%PDF-1.4 test")
    with pytest.raises(lesen.LeseFehler):
        lesen.lies_claude(pdf, client=_FakeClient("kein json"), modell="claude-test")


def test_lauf_bei_lesefehler(tmp_path: Path):
    erg = verarbeite_fall(F00, EINGABEN, None, tmp_path)
    fehlt = [h for h in erg["hinweise"] if h["code"] == "PROBE_FEHLT"]
    assert len(fehlt) == 9 and all(h["ampel"] == "rot" for h in fehlt)


def test_lauf_ende_zu_ende(tmp_path: Path):
    gelesen = lesen.lies_referenz(F00 / "laborbericht_F00.txt")
    erg = verarbeite_fall(F00, EINGABEN, gelesen, tmp_path)
    assert {p.name for p in tmp_path.iterdir()} >= {"F00.json", "F00_entwurf.docx", "F00_pruefblatt.docx"}
    # Stand fehlt in der heutigen grenzwerte.csv -> roter Hinweis
    assert any(h["code"] == "GRENZWERTE_OHNE_STAND" for h in erg["hinweise"])
    # Parallelpaar P-031 positiv / P-032 negativ -> Widerspruch
    ampel = {(x["probe"], x["parameter"]): (x["datenampel"], x["grundcode"]) for x in erg["werte"]}
    assert ampel[("P-031", "Asbest")] == ("rot", "PARALLEL_WIDERSPRUCH")
    assert ampel[("P-032", "Asbest")] == ("rot", "PARALLEL_WIDERSPRUCH")

    d = docx.Document(tmp_path / "F00_entwurf.docx")
    text = "\n".join(p.text for p in d.paragraphs)
    for feld in ("Probenahmestrategie", "Grenzfälle", "Handlungsempfehlung", "Sanierungskonzept"):
        assert f"[PL füllt: {feld}]" in text
    ueberschriften = [p.text for p in d.paragraphs if p.style.name.startswith("Heading")]
    erwartet = ["Angaben zum Objekt", "Probenahme", "Probenliste", "Ergebnisse und Bewertung",
                "Abfallrechtliche Einstufung", "Bewertung und Empfehlung"]
    assert [u for u in ueberschriften if u in erwartet] == erwartet
    tabelle = [t for t in d.tables if len(t.columns) == 8][0]
    assert len(tabelle.rows) == 1 + 9
    assert "S. 2" in tabelle.rows[1].cells[7].text

    pb = docx.Document(tmp_path / "F00_pruefblatt.docx")
    pbtext = "\n".join(c.text for t in pb.tables for r in t.rows for c in r.cells)
    assert "PARALLEL_WIDERSPRUCH" in pbtext
    assert "P-033" not in pbtext  # grüner Wert ohne Hinweis steht nicht im Prüfblatt
