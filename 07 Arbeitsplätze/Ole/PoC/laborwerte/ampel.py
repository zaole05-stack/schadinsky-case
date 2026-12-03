"""B1: Grenzwertvergleich, doppelte Werte, Parallelproben (Bauplan Aufgabe 4, BL 1B 3.5a)."""
from __future__ import annotations

from collections import defaultdict

from .modell import FARBEN, Grenzwerttabelle, Probe, Wert, hebe

SPANNE_ROT = 0.5   # rot ab 50 % Abweichung (BL 1B 3.5a)
SPANNE_GELB = 0.3  # gelb von 30 bis unter 50 %
BG_FAKTOR = 3      # Spanne zählt nur, wenn beide Werte >= 3 x Bestimmungsgrenze [Annahme]

REIHENFOLGE = ("PARALLEL_WIDERSPRUCH", "PARALLEL_GRENZWERT", "PARALLEL_SPANNE", "PARALLEL_GRENZBEREICH")


def pruefe_grenzwert(w: Wert, gw: Grenzwerttabelle) -> None:
    g = gw.zeilen.get(w.parameter)
    if g is None:
        hebe(w, "rot", "PARAMETER_OHNE_GRENZWERT")
        return
    if g.befund_bei_nachweis:
        w.befundmarke = w.wert_art == "positiv"
        return
    if w.einheit != g.einheit:
        hebe(w, "rot", "EINHEIT_ABWEICHEND")
        return
    # Befund heißt: Wert größer als der Grenzwert. Gleich ist kein Befund.
    w.befundmarke = w.wert_art == "zahl" and g.grenzwert is not None and w.zahl > g.grenzwert


def pruefe_doppelte(werte: list[Wert]) -> None:
    gruppen = defaultdict(list)
    for w in werte:
        gruppen[(w.probe, w.parameter)].append(w)
    for gruppe in gruppen.values():
        if len(gruppe) > 1:
            for w in gruppe:
                hebe(w, "rot", "DOPPELT")


def _gruende(a: Wert, b: Wert, bg: float | None) -> list[tuple[str, str]]:
    gruende = []
    arten = {a.wert_art, b.wert_art}
    if "positiv" in arten and arten & {"negativ", "kleiner_bg"}:
        gruende.append(("rot", "PARALLEL_WIDERSPRUCH"))
    if a.befundmarke != b.befundmarke and not arten & {"positiv"}:
        gruende.append(("rot", "PARALLEL_GRENZWERT"))
    if a.wert_art == b.wert_art == "zahl":
        niedrig, hoch = sorted((a.zahl, b.zahl))
        weit_ueber_bg = bg is None or niedrig >= BG_FAKTOR * bg  # ohne BG: im Zweifel prüfen
        if weit_ueber_bg and niedrig > 0:
            abw = (hoch - niedrig) / niedrig
            if abw >= SPANNE_ROT:
                gruende.append(("rot", "PARALLEL_SPANNE"))
            elif abw >= SPANNE_GELB:
                gruende.append(("gelb", "PARALLEL_GRENZBEREICH"))
    return gruende


def pruefe_parallelen(werte: list[Wert], proben: list[Probe], gw: Grenzwerttabelle, bg: dict[str, float]) -> None:
    index = {(w.probe, w.parameter): w for w in werte}
    for p in proben:
        if not p.parallel_zu:
            continue
        for (probe, parameter), b in list(index.items()):
            if probe != p.probe:
                continue
            a = index.get((p.parallel_zu, parameter))
            if a is None or "unlesbar" in (a.wert_art, b.wert_art):
                continue  # Partner ohne Wert: B7 meldet das, hier kein Vergleich
            gruende = _gruende(a, b, bg.get(parameter))
            if not gruende:
                continue
            hoechste = max(FARBEN.index(f) for f, _ in gruende)
            farbe, code = next((f, c) for f, c in gruende if FARBEN.index(f) == hoechste)
            for w in (a, b):
                hebe(w, farbe, code)
