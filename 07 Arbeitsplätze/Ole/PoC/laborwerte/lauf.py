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
from .schritte import (schritt_ampel, schritt_ausgabe, schritt_formal, schritt_gelesen, schritt_laden,
                       schritt_zuordnen)

POC = Path(__file__).resolve().parents[1]
OLE = POC.parent
EINGABEN = OLE / "Konzepte" / "Testsätze" / "Bericht-Klärfälle" / "eingaben"


def verarbeite_fall(fallordner: Path, gemeinsam: Path, gelesen, ausgabe: Path) -> dict:
    """gelesen: (Kopf, Werte) oder (Kopf, Werte, info) vom Leser; None = Lesen fehlgeschlagen."""
    z = schritt_laden(fallordner, gemeinsam)
    z = schritt_gelesen(z, gelesen)
    z = schritt_zuordnen(z)
    z = schritt_ampel(z)
    z = schritt_formal(z)
    z = schritt_ausgabe(z, ausgabe)
    return {"fall": z["fall"], "info": z["info"], "werte": z["werte"], "hinweise": z["hinweise"]}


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
