"""Ausgabe: Ergebnis als JSON, Word-Entwurf und Prüfblatt (Bauplan Aufgabe 8)."""
from __future__ import annotations

from dataclasses import asdict
from pathlib import Path

import docx
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt

from .modell import FARBEN, Grenzwerttabelle, Hinweis, Wert

HINTERGRUND = {"gruen": "C6EFCE", "gelb": "FFEB9C", "rot": "FFC7CE"}
TEXT = {"gruen": "grün", "gelb": "gelb", "rot": "rot"}


def _faerbe(zelle, farbe: str) -> None:
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), HINTERGRUND[farbe])
    zelle._tc.get_or_add_tcPr().append(shd)


def _tabelle(d, kopf: list[str], zeilen: list[list[str]]):
    t = d.add_table(rows=1, cols=len(kopf))
    t.style = "Table Grid"
    for i, k in enumerate(kopf):
        t.rows[0].cells[i].text = k
        for r in t.rows[0].cells[i].paragraphs[0].runs:
            r.bold = True
    for z in zeilen:
        zellen = t.add_row().cells
        for i, v in enumerate(z):
            zellen[i].text = v
    return t


def _grenzwert_text(w: Wert, gw: Grenzwerttabelle) -> str:
    g = gw.zeilen.get(w.parameter)
    if g is None:
        return "–"
    if g.befund_bei_nachweis:
        return "nachgewiesen = Befund"
    return f"{g.grenzwert:g}".replace(".", ",") + f" {g.einheit}"


def ergebnis_dict(fall: str, werte: list[Wert], hinweise: list[Hinweis], info: dict) -> dict:
    return {"fall": fall, "info": info, "werte": [asdict(w) for w in werte], "hinweise": [asdict(h) for h in hinweise]}


def schreibe_entwurf(pfad: Path, felder: dict, proben: list[dict], werte: list[Wert], gw: Grenzwerttabelle) -> None:
    d = docx.Document()
    d.styles["Normal"].font.name = "Calibri"
    d.styles["Normal"].font.size = Pt(10)
    d.add_heading("Schadstoffbericht – ENTWURF", level=0)
    d.add_paragraph("Vom Workflow erzeugt. Nicht freigegeben. Erst nach Prüfung durch die Projektleitung verwenden. "
                    "Gelbe und rote Zeilen stehen im Prüfblatt.")

    d.add_heading("Angaben zum Objekt", level=1)
    _tabelle(d, ["Feld", "Angabe"], [[k, v] for k, v in felder.items()])

    d.add_heading("Probenahme", level=1)
    d.add_paragraph("[PL füllt: Probenahmestrategie]")

    d.add_heading("Probenliste", level=1)
    if proben:
        _tabelle(d, list(proben[0].keys()), [list(p.values()) for p in proben])

    d.add_heading("Ergebnisse und Bewertung", level=1)
    stand = gw.stand or "FEHLT – Grenzwerttabelle ohne Stand, bitte prüfen"
    d.add_paragraph(f"Grenzwerttabelle, Stand: {stand}. Befund = Wert über dem Grenzwert "
                    "(gleich dem Grenzwert ist kein Befund).")
    t = _tabelle(d, ["Probe", "Raum", "Parameter", "Ergebnis", "Einheit", "Grenzwert", "Ampel", "Fundstelle"], [
        [w.probe, w.raum or "–", w.parameter, w.roh + (" (Befund)" if w.befundmarke else ""), w.einheit,
         _grenzwert_text(w, gw), TEXT[w.datenampel] + (f" ({w.grundcode})" if w.grundcode else ""),
         f"{w.dokument}, S. {w.seite}"]
        for w in werte
    ])
    for zeile, w in zip(t.rows[1:], werte):
        _faerbe(zeile.cells[6], w.datenampel)
    d.add_paragraph("[PL füllt: Grenzfälle]")

    d.add_heading("Abfallrechtliche Einstufung", level=1)
    d.add_paragraph("[noch nicht gebaut: AVV-Vorschlag je Probe (Bauplan B3) – im Zwischenstand leer]")

    d.add_heading("Bewertung und Empfehlung", level=1)
    d.add_paragraph("[PL füllt: Handlungsempfehlung]")
    d.add_paragraph("[PL füllt: Sanierungskonzept]")
    d.save(pfad)


def schreibe_pruefblatt(pfad: Path, fall: str, werte: list[Wert], hinweise: list[Hinweis], info: dict) -> None:
    eintraege = [(h.ampel, h.code, h.ort, h.text) for h in hinweise if h.ampel != "gruen"]
    eintraege += [(w.datenampel, w.grundcode or "", f"{w.probe}/{w.parameter}",
                   f"Wert „{w.roh}“ ({w.dokument}, S. {w.seite})") for w in werte if w.datenampel != "gruen"]
    eintraege.sort(key=lambda e: -FARBEN.index(e[0]))  # rot oben, stabil

    d = docx.Document()
    d.styles["Normal"].font.size = Pt(10)
    d.add_heading(f"Prüfblatt {fall}", level=0)
    rot = sum(e[0] == "rot" for e in eintraege)
    gelb = sum(e[0] == "gelb" for e in eintraege)
    d.add_paragraph(f"{rot} rot, {gelb} gelb. Grüne Werte ohne Hinweis stehen nicht hier. "
                    "Rot = vor Freigabe klären. Gelb = ansehen.")
    if info:
        d.add_paragraph("Lauf: " + ", ".join(f"{k} {v}" for k, v in info.items()))
    t = _tabelle(d, ["Ampel", "Code", "Ort", "Was ist los"], [[TEXT[e[0]], e[1], e[2], e[3]] for e in eintraege])
    for zeile, e in zip(t.rows[1:], eintraege):
        _faerbe(zeile.cells[0], e[0])
    d.save(pfad)
