"""Gesamtlauf eines Falls (Bauplan Aufgabe 9).

Aufruf (im Ordner PoC):
  .venv/Scripts/python -m laborwerte.lauf --fall F00 --leser referenz
  .venv/Scripts/python -m laborwerte.lauf --fall F00 --leser claude [--pdf DATEI] [--modell claude-opus-5-5]
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

from . import lesen
from .ampel import pruefe_doppelte, pruefe_grenzwert, pruefe_parallelen
from .ausgabe import ergebnis_dict, schreibe_entwurf, schreibe_pruefblatt
from .einlesen import lade_auftrag, lade_grenzwerte, lade_mobiplan, lade_objektdaten, _zeilen
from .formal import kopffelder, pruefe_kopf, pruefe_vollstaendigkeit
from .modell import Hinweis
from .werte import normalisiere
from .zuordnung import ordne_zu, probenliste

POC = Path(__file__).resolve().parents[1]
OLE = POC.parent
EINGABEN = OLE / "Konzepte" / "Testsätze" / "Bericht-Klärfälle" / "eingaben"


def verarbeite_fall(fallordner: Path, gemeinsam: Path, gelesen, ausgabe: Path) -> dict:
    """gelesen: (Kopf, Werte) oder (Kopf, Werte, info) vom Leser; None = Lesen fehlgeschlagen."""
    fall = fallordner.name
    proben = lade_mobiplan(fallordner / f"mobiplan_{fall}.csv")
    auftrag = lade_auftrag(fallordner / f"laborauftrag_{fall}.csv")
    objekt = lade_objektdaten(fallordner / f"objektdaten_{fall}.txt")
    kopfteil_datei = fallordner / f"kopfteil_{fall}.txt"
    kopfteil = "\n".join(_zeilen(kopfteil_datei)) if kopfteil_datei.exists() else ""
    gw = lade_grenzwerte(gemeinsam / "grenzwerte.csv")

    hinweise: list[Hinweis] = []
    if not gw.stand:
        hinweise.append(Hinweis("GRENZWERTE_OHNE_STAND", "grenzwerte", "rot",
                                "Grenzwerttabelle hat keinen Stand. Ist sie aktuell?"))
    info = {}
    if gelesen is None:
        kopf, gelesene = None, []
        hinweise.append(Hinweis("LESEFEHLER", "laborbericht", "rot", "Laborbericht konnte nicht gelesen werden."))
    else:
        kopf, gelesene = gelesen[0], gelesen[1]
        info = gelesen[2] if len(gelesen) > 2 else {"leser": "referenz"}

    werte = [normalisiere(g) for g in gelesene]
    hinweise += ordne_zu(werte, proben)
    pruefe_doppelte(werte)
    for w in werte:
        pruefe_grenzwert(w, gw)
    pruefe_parallelen(werte, proben, gw, kopf.bestimmungsgrenzen if kopf else {})
    if kopf:
        hinweise += pruefe_kopf(kopf, objekt, kopfteil)
    hinweise += pruefe_vollstaendigkeit(werte, auftrag, proben, None)

    reihenfolge = {p.probe: i for i, p in enumerate(proben)}
    werte.sort(key=lambda w: (reihenfolge.get(w.probe, 999), w.seite))

    felder = kopffelder(objekt)
    if kopf:
        felder["Labor"] = kopf.labor or "–"
    ausgabe.mkdir(parents=True, exist_ok=True)
    erg = ergebnis_dict(fall, werte, hinweise, info)
    (ausgabe / f"{fall}.json").write_text(json.dumps(erg, ensure_ascii=False, indent=2), encoding="utf-8")
    schreibe_entwurf(ausgabe / f"{fall}_entwurf.docx", felder, probenliste(proben), werte, gw)
    schreibe_pruefblatt(ausgabe / f"{fall}_pruefblatt.docx", fall, werte, hinweise, info)
    return erg


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="Laborwerte-Workflow: Laborbericht -> Entwurf + Prüfblatt")
    ap.add_argument("--fall", default="F00")
    ap.add_argument("--leser", choices=["referenz", "claude"], default="referenz")
    ap.add_argument("--pdf", type=Path, help="Laborbericht als PDF (nur Leser claude)")
    ap.add_argument("--modell", default="claude-opus-5-5")
    ap.add_argument("--effort", default="low", choices=["low", "medium", "high"])
    ap.add_argument("--eingaben", type=Path, default=EINGABEN)
    ap.add_argument("--ausgabe", type=Path, default=POC / "ausgabe")
    a = ap.parse_args(argv)

    fallordner = a.eingaben / a.fall
    gelesen = None
    try:
        if a.leser == "referenz":
            gelesen = lesen.lies_referenz(fallordner / f"laborbericht_{a.fall}.txt")
        else:
            pdf = a.pdf or OLE / "PoC-Test" / f"Testlaborbericht_{a.fall}.pdf"
            gelesen = lesen.lies_claude(pdf, modell=a.modell, effort=a.effort)
    except lesen.LeseFehler as e:
        print(f"LESEFEHLER: {e}", file=sys.stderr)

    erg = verarbeite_fall(fallordner, a.eingaben, gelesen, a.ausgabe / a.leser)
    zaehl = {f: sum(w["datenampel"] == f for w in erg["werte"]) for f in ("gruen", "gelb", "rot")}
    print(f"Fall {a.fall}, Leser {a.leser}: {len(erg['werte'])} Werte "
          f"(grün {zaehl['gruen']}, gelb {zaehl['gelb']}, rot {zaehl['rot']}), {len(erg['hinweise'])} Hinweise")
    for h in erg["hinweise"]:
        print(f"  [{h['ampel']}] {h['code']} {h['ort']}: {h['text']}")
    for w in erg["werte"]:
        if w["datenampel"] != "gruen":
            print(f"  [{w['datenampel']}] {w['grundcode']} {w['probe']}/{w['parameter']} = {w['roh']}")
    if erg["info"]:
        print("Lauf:", erg["info"])
    print("Ausgabe:", a.ausgabe / a.leser)
    return 0


if __name__ == "__main__":
    sys.exit(main())
