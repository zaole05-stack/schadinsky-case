"""Baut den Langflow-Flow "Laborwerte-Workflow" aus den Bausteinen unten.

Die Bausteine sind dünne Hüllen: Sie rufen die Schritte aus laborwerte/schritte.py auf.
Die Regeln stehen nur dort (eine Quelle für Python-Lauf und Langflow).

Aufruf (Langflow muss laufen):  python baue_flow.py --url http://127.0.0.1:7861
Ergebnis: Laborwerte-Workflow.json im selben Ordner (in Langflow über "Import" laden).
"""
from __future__ import annotations

import argparse
import json
import urllib.request
import uuid
from pathlib import Path

HIER = Path(__file__).resolve().parent
POC = HIER.parent
STANDARD_EINGABEN = POC.parent / "Konzepte" / "Testsätze" / "Bericht-Klärfälle" / "eingaben"
STANDARD_PDF = POC.parent / "PoC-Test" / "Testlaborbericht_F00.pdf"

KOPF = '''import sys
from lfx.custom.custom_component.component import Component
from lfx.io import DataInput, DropdownInput, Output, SecretStrInput, StrInput
from lfx.schema.data import Data
from lfx.schema.message import Message


def _paket(poc):
    """Macht das Python-Paket laborwerte aus dem PoC-Ordner importierbar."""
    if poc not in sys.path:
        sys.path.insert(0, poc)
'''


def _schritt(klasse, name, titel, beschreibung, icon, funktion, doku):
    return KOPF + f'''

class {klasse}(Component):
    display_name = "{titel}"
    description = "{beschreibung}"
    icon = "{icon}"
    name = "{name}"

    inputs = [DataInput(name="zustand", display_name="Zustand", required=True)]
    outputs = [Output(display_name="Zustand", name="zustand_aus", method="ausfuehren")]

    def ausfuehren(self) -> Data:
        """{doku}"""
        z = dict(self.zustand.data)
        _paket(z["poc"])
        from laborwerte.schritte import {funktion}
        z = {funktion}(z)
        rot = sum(w["datenampel"] == "rot" for w in z["werte"])
        gelb = sum(w["datenampel"] == "gelb" for w in z["werte"])
        self.status = f"{{len(z['werte'])}} Werte (gelb {{gelb}}, rot {{rot}}), {{len(z['hinweise'])}} Hinweise"
        return Data(data=z)
'''


LADEN = KOPF + f'''

class FallLaden(Component):
    display_name = "1 Fall-Unterlagen laden"
    description = "Lädt mobiplan, Laborauftrag, Objektdaten und Grenzwerttabelle. Ohne KI."
    icon = "folder-open"
    name = "FallLaden"

    inputs = [
        StrInput(name="poc_ordner", display_name="PoC-Ordner", value=r"{POC}",
                 info="Ordner mit dem Python-Paket laborwerte"),
        StrInput(name="eingaben", display_name="Eingaben-Ordner", value=r"{STANDARD_EINGABEN}"),
        StrInput(name="fall", display_name="Fall", value="F00"),
    ]
    outputs = [Output(display_name="Zustand", name="zustand_aus", method="laden")]

    def laden(self) -> Data:
        from pathlib import Path
        _paket(self.poc_ordner)
        from laborwerte.schritte import schritt_laden
        z = schritt_laden(Path(self.eingaben) / self.fall, Path(self.eingaben))
        z["poc"] = self.poc_ordner
        self.status = z["uebersicht"]
        return Data(data=z)
'''

LESEN = KOPF + f'''

class LaborberichtLesen(Component):
    display_name = "2 KI-Schritt: Laborbericht lesen"
    description = "Einziger KI-Schritt. Claude liest die PDF ab und gibt die Werte als JSON zurück. Bewertet nichts."
    icon = "Anthropic"
    name = "LaborberichtLesen"

    inputs = [
        DataInput(name="zustand", display_name="Zustand", required=True),
        DropdownInput(name="leser", display_name="Leser", options=["claude", "referenz"], value="claude",
                      info="referenz = Textfassung des Testsatzes ohne KI (zum Vergleich, kostet nichts)"),
        StrInput(name="pdf", display_name="Laborbericht (PDF-Pfad)", value=r"{STANDARD_PDF}"),
        DropdownInput(name="modell", display_name="Modell",
                      options=["claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"], value="claude-opus-5-5"),
        DropdownInput(name="effort", display_name="Effort", options=["low", "medium", "high"], value="low",
                      advanced=True),
        SecretStrInput(name="api_key", display_name="Anthropic API Key", required=False,
                       info="Leer lassen, wenn ANTHROPIC_API_KEY gesetzt ist"),
    ]
    outputs = [Output(display_name="Zustand", name="zustand_aus", method="lesen")]

    def lesen(self) -> Data:
        from pathlib import Path
        z = dict(self.zustand.data)
        _paket(z["poc"])
        from laborwerte import lesen
        from laborwerte.schritte import schritt_gelesen
        try:
            if self.leser == "referenz":
                gelesen = lesen.lies_referenz(Path(z["fallordner"]) / f"laborbericht_{{z['fall']}}.txt")
            else:
                import anthropic
                client = anthropic.Anthropic(api_key=self.api_key or None)
                gelesen = lesen.lies_claude(Path(self.pdf), client=client, modell=self.modell, effort=self.effort)
        except lesen.LeseFehler as e:
            self.log(f"LESEFEHLER: {{e}}")
            gelesen = None
        z = schritt_gelesen(z, gelesen)
        self.status = {{"werte": len(z["gelesen"]), "kopf": z["kopf"], "info": z["info"]}}
        return Data(data=z)
'''

AUSGABE = KOPF + f'''

class BerichtAusgeben(Component):
    display_name = "6 Word-Entwurf und Prüfblatt"
    description = "Schreibt Entwurf (vier Felder bleiben für die PL leer), Prüfblatt und JSON. Zeigt das Prüfblatt im Chat."
    icon = "file-text"
    name = "BerichtAusgeben"

    inputs = [
        DataInput(name="zustand", display_name="Zustand", required=True),
        StrInput(name="ausgabe", display_name="Ausgabe-Ordner", value=r"{POC / 'ausgabe' / 'langflow'}"),
    ]
    outputs = [Output(display_name="Prüfblatt", name="pruefblatt", method="ausgeben")]

    def ausgeben(self) -> Message:
        from pathlib import Path
        z = dict(self.zustand.data)
        _paket(z["poc"])
        from laborwerte.schritte import pruefblatt_text, schritt_ausgabe
        z = schritt_ausgabe(z, Path(self.ausgabe))
        text = pruefblatt_text(z)
        self.status = text
        return Message(text=text)
'''

BAUSTEINE = [
    ("FallLaden", LADEN),
    ("LaborberichtLesen", LESEN),
    ("WerteZuordnen", _schritt("WerteZuordnen", "WerteZuordnen", "3 Werte verstehen und Proben zuordnen",
                               "Rohtext wird Zahl, < BG, n. n. oder nachgewiesen. Raum aus mobiplan. Ohne KI.",
                               "list-checks", "schritt_zuordnen", "Normalisieren und zuordnen.")),
    ("AmpelPruefen", _schritt("AmpelPruefen", "AmpelPruefen", "4 Ampel: Grenzwert und Parallelproben",
                              "Befund erst über dem Grenzwert. Doppelte Werte, Parallelproben (BL 1B 3.5a). Ohne KI.",
                              "traffic-cone", "schritt_ampel", "Grenzwert, Doppelte, Parallelproben.")),
    ("FormalPruefen", _schritt("FormalPruefen", "FormalPruefen", "5 Kopf und Vollständigkeit prüfen",
                               "Objekt und Auftrag gegen Objektdaten, Altbericht-Baustein, fehlende Werte und Fotos. Ohne KI.",
                               "clipboard-check", "schritt_formal", "Kopf und Vollständigkeit.")),
    ("BerichtAusgeben", AUSGABE),
]


def _anfrage(url, pfad, daten=None, token=None, methode=None):
    req = urllib.request.Request(url + pfad, data=json.dumps(daten).encode() if daten is not None else None,
                                 method=methode or ("POST" if daten is not None else "GET"))
    req.add_header("Content-Type", "application/json")
    if token:
        req.add_header("Authorization", f"Bearer {token}")
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read().decode() or "null")


def _griff(d: dict) -> str:
    return json.dumps(d, separators=(",", ":"), ensure_ascii=False).replace('"', "œ")


def _kante(quelle, q_typ, q_ausgang, q_typen, ziel, z_feld, z_typen, z_typ="other"):
    sh = {"dataType": q_typ, "id": quelle, "name": q_ausgang, "output_types": q_typen}
    th = {"fieldName": z_feld, "id": ziel, "inputTypes": z_typen, "type": z_typ}
    return {"animated": False, "className": "", "data": {"sourceHandle": sh, "targetHandle": th},
            "id": f"reactflow__edge-{quelle}{_griff(sh)}-{ziel}{_griff(th)}", "selected": False,
            "source": quelle, "sourceHandle": _griff(sh), "target": ziel, "targetHandle": _griff(th)}


def _knoten(typ, node, x, y):
    nid = f"{typ}-{uuid.uuid4().hex[:5]}"
    return {"data": {"id": nid, "node": node, "showNode": True, "type": typ}, "id": nid,
            "position": {"x": x, "y": y}, "selected": False, "type": "genericNode"}


def baue(url: str) -> dict:
    token = _anfrage(url, "/api/v1/auto_login")["access_token"]
    knoten = []
    for i, (typ, code) in enumerate(BAUSTEINE):
        antwort = _anfrage(url, "/api/v1/custom_component", {"code": code}, token)
        node = antwort["data"]
        node["edited"] = True
        knoten.append(_knoten(typ, node, 40 + i * 420, 80 if i % 2 == 0 else 260))
    # Chat Output aus Langflow selbst
    alle = _anfrage(url, "/api/v1/all", token=token)
    chat = next(v["ChatOutput"] for v in alle.values() if isinstance(v, dict) and "ChatOutput" in v)
    knoten.append(_knoten("ChatOutput", chat, 40 + len(BAUSTEINE) * 420, 80))

    kanten = []
    for a, b in zip(knoten[:-2], knoten[1:-1]):
        aus = a["data"]["node"]["outputs"][0]
        ziel_feld = b["data"]["node"]["template"]["zustand"]
        kanten.append(_kante(a["id"], a["data"]["type"], aus["name"], aus["types"], b["id"], "zustand",
                             ziel_feld.get("input_types", ["Data"]), ziel_feld.get("type", "other")))
    a, b = knoten[-2], knoten[-1]
    aus = a["data"]["node"]["outputs"][0]
    ziel_feld = b["data"]["node"]["template"]["input_value"]
    kanten.append(_kante(a["id"], a["data"]["type"], aus["name"], aus["types"], b["id"], "input_value",
                         ziel_feld.get("input_types", ["Message"]), ziel_feld.get("type", "str")))
    return {"name": "Laborwerte-Workflow (PoC Gruppe 1B)",
            "description": "Laborbericht -> KI liest ab -> feste Regeln (Ampel) -> Word-Entwurf + Prüfblatt. "
                           "Nur Schritt 2 ist KI. Erfundene Testdaten.",
            "data": {"nodes": knoten, "edges": kanten, "viewport": {"x": 0, "y": 0, "zoom": 0.6}},
            "is_component": False, "endpoint_name": None, "tags": [], "locked": False}


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--url", default="http://127.0.0.1:7860")
    a = ap.parse_args()
    flow = baue(a.url)
    ziel = HIER / "Laborwerte-Workflow.json"
    ziel.write_text(json.dumps(flow, ensure_ascii=False, indent=1), encoding="utf-8")
    print("geschrieben:", ziel)
