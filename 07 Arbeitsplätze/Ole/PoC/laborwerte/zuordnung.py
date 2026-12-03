"""B2: Laborwerte den Proben aus mobiplan zuordnen (Bauplan Aufgabe 5)."""
from __future__ import annotations

import re

from .modell import Hinweis, Probe, Wert, hebe


def _ziffern(nr: str) -> int | None:
    m = re.findall(r"\d+", nr)
    return int("".join(m)) if m else None


def ordne_zu(werte: list[Wert], proben: list[Probe]) -> list[Hinweis]:
    """Setzt Raum je Wert. Exakt -> grün; Kurzform eindeutig -> gelb; sonst rot."""
    hinweise = []
    nach_nr = {p.probe: p for p in proben}
    for w in werte:
        p = nach_nr.get(w.probe)
        if p is None:
            z = _ziffern(w.probe)
            treffer = [q for q in proben if z is not None and _ziffern(q.probe) == z]
            if len(treffer) == 1:
                alt, p = w.probe, treffer[0]
                w.probe = p.probe
                hebe(w, "gelb", "PROBE_KURZFORM")
                hinweise.append(Hinweis("PROBE_KURZFORM", p.probe, "gelb",
                                        f"Labor schreibt „{alt}“, zugeordnet zu {p.probe}. Bitte bestätigen."))
            else:
                hebe(w, "rot", "PROBE_UNBEKANNT")
                hinweise.append(Hinweis("PROBE_UNBEKANNT", w.probe, "rot",
                                        f"Probe „{w.probe}“ steht nicht eindeutig im Probenahmeplan."))
                continue
        w.raum = p.raum
    return hinweise


def probenliste(proben: list[Probe]) -> list[dict]:
    zeilen = sorted(proben, key=lambda p: (p.raum, p.probe))
    return [{"Probe": p.probe, "Raum": p.raum, "Bauteil": p.bauteil, "Material": p.material,
             "Parallelprobe zu": p.parallel_zu or ""} for p in zeilen]
