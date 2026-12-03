"""B4 Kopfdaten und B7 Vollständigkeit (Bauplan Aufgabe 6)."""
from __future__ import annotations

import re

from .modell import Hinweis, Kopf, Probe, Wert, hebe


def _norm(s: str | None) -> str:
    return re.sub(r"\s+", " ", (s or "").strip().lower())


def pruefe_kopf(kopf: Kopf, objekt: dict[str, str], kopfteil: str) -> list[Hinweis]:
    hinweise = []
    soll_name, soll_auftrag = objekt.get("Objektname"), objekt.get("Auftragsnummer")
    abw = []
    if _norm(kopf.objekt) != _norm(soll_name):
        abw.append(f"Objekt „{kopf.objekt}“ statt „{soll_name}“")
    if _norm(kopf.auftrag) != _norm(soll_auftrag):
        abw.append(f"Auftrag „{kopf.auftrag}“ statt „{soll_auftrag}“")
    if abw:
        hinweise.append(Hinweis("KOPF_WIDERSPRUCH", "laborbericht", "rot",
                                "Laborbericht passt nicht zum Objekt: " + "; ".join(abw) + "."))
    # Kopfteil aus einem Altbericht: nennt er ein anderes Objekt?
    if "objekt" in _norm(kopfteil) and _norm(soll_name) not in _norm(kopfteil):
        hinweise.append(Hinweis("KOPF_WIDERSPRUCH", "kopfteil", "rot",
                                f"Textbaustein nennt nicht das Objekt „{soll_name}“ (Altbericht?)."))
    return hinweise


def pruefe_vollstaendigkeit(werte: list[Wert], auftrag: list[tuple[str, str]], proben: list[Probe],
                            fotos: set[str] | None) -> list[Hinweis]:
    """Auftrag gegen Laborwerte und Fotos. `fotos`: vorhandene Dateinamen, None = nicht prüfen."""
    hinweise = []
    da = {(w.probe, w.parameter) for w in werte}
    soll = set(auftrag)
    for probe, par in auftrag:
        if (probe, par) not in da:
            hinweise.append(Hinweis("PROBE_FEHLT", f"{probe}/{par}", "rot",
                                    f"Beauftragt, aber kein Laborwert gefunden: {probe}, {par}."))
    for w in werte:
        if (w.probe, w.parameter) not in soll:
            hebe(w, "gelb", "NICHT_BEAUFTRAGT")
            hinweise.append(Hinweis("NICHT_BEAUFTRAGT", f"{w.probe}/{w.parameter}", "gelb",
                                    f"Laborwert ohne Auftrag: {w.probe}, {w.parameter}."))
    for p in proben:
        if not p.foto or (fotos is not None and p.foto not in fotos):
            hinweise.append(Hinweis("FOTO_FEHLT", p.probe, "rot", f"Kein Foto zu {p.probe}."))
    return hinweise


def kopffelder(objekt: dict[str, str]) -> dict[str, str]:
    return {
        "Objekt": objekt.get("Objektname", "[PL füllt: Objekt]"),
        "Adresse": objekt.get("Adresse", "[PL füllt: Adresse]"),
        "Auftragsnummer": objekt.get("Auftragsnummer", "[PL füllt: Auftragsnummer]"),
        "Auftraggeber": "[PL füllt: Auftraggeber]",
        "Bearbeitung": "[PL füllt: Bearbeitung]",
    }
