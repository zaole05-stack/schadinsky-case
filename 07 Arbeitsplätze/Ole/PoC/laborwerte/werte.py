"""Rohtext -> Wertart und Zahl (Bauplan Aufgabe 3)."""
from __future__ import annotations

import re

from .modell import GelesenerWert, Wert, hebe

NEGATIV = ("nicht nachgewiesen", "n. n.", "n.n.", "nn", "negativ")
# Zahl mit Komma als Dezimaltrenner und optionalen Tausenderpunkten ("4.800", "12,4", "1.234,5")
ZAHL = re.compile(r"^\d{1,3}(\.\d{3})+(,\d+)?$|^\d+(,\d+)?$")


def _zahl(s: str) -> float | None:
    s = s.strip()
    if not ZAHL.match(s):
        return None  # jeder andere Punkt (z. B. "1.5") ist mehrdeutig
    return float(s.replace(".", "").replace(",", "."))


def normalisiere(g: GelesenerWert) -> Wert:
    roh = g.roh.strip()
    art, zahl, klasse = "unlesbar", None, None
    klein = roh.lower()
    if klein in NEGATIV:
        art = "negativ"
    elif roh.startswith("<"):
        zahl = _zahl(roh[1:])
        art = "kleiner_bg" if zahl is not None else "unlesbar"
    elif (z := _zahl(roh)) is not None:
        art, zahl = "zahl", z
    elif klein == "nachgewiesen":
        art = "positiv"
    elif klein == "spuren" or "ma.-%" in klein:
        art, klasse = "positiv", roh  # Gehaltsklasse, z. B. "Spuren", "ca. 1–5 Ma.-%"
    # alles andere bleibt "unlesbar" -> rot (im Zweifel rot)
    w = Wert(g.probe, g.parameter, roh, art, zahl, klasse, g.einheit, g.seite, g.dokument)
    if art == "unlesbar":
        hebe(w, "rot", "WERT_UNLESBAR")
    return w
