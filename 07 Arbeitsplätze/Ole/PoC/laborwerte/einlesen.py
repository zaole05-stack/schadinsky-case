"""Einlesen der Eingabedateien (Bauplan Aufgabe 3)."""
from __future__ import annotations

import csv
import json
from pathlib import Path

from .modell import GelesenerWert, Grenzwert, Grenzwerttabelle, Kopf, Probe

KENNZEILE = "ERFUNDENE TESTUNTERLAGE"


def _zeilen(p: Path) -> list[str]:
    return [z for z in p.read_text(encoding="utf-8-sig").splitlines() if not z.startswith(KENNZEILE)]


def _leer_zu_none(s: str | None) -> str | None:
    s = (s or "").strip()
    return s or None


def lade_mobiplan(p: Path) -> list[Probe]:
    rows = csv.DictReader(_zeilen(p), delimiter=";")
    return [
        Probe(
            probe=r["Probe"].strip(),
            raum=r["Raum"].strip(),
            bauteil=r["Bauteil"].strip(),
            material=r["Material"].strip(),
            parallel_zu=_leer_zu_none(r.get("Parallelprobe zu")),
            foto=_leer_zu_none(r.get("Foto")),
            notiz=(r.get("Notiz") or "").strip(),
        )
        for r in rows
        if (r.get("Probe") or "").strip()
    ]


def lade_auftrag(p: Path) -> list[tuple[str, str]]:
    return [(r["Probe"].strip(), r["Parameter"].strip()) for r in csv.DictReader(_zeilen(p), delimiter=";")]


def lade_grenzwerte(p: Path) -> Grenzwerttabelle:
    stand = None
    daten = []
    for z in _zeilen(p):
        if z.startswith("#"):
            if "Stand:" in z:
                stand = z.split("Stand:", 1)[1].strip() or None
            continue
        daten.append(z)
    zeilen = {}
    for r in csv.DictReader(daten, delimiter=";"):
        roh = r["Grenzwert"].strip()
        try:
            gw = float(roh.replace(".", "").replace(",", "."))
            nachweis = False
        except ValueError:
            gw = None
            nachweis = "nachgewiesen" in roh.lower()
        par = r["Parameter"].strip()
        zeilen[par] = Grenzwert(par, gw, r["Einheit"].strip(), nachweis)
    return Grenzwerttabelle(zeilen, stand)


def lade_objektdaten(p: Path) -> dict[str, str]:
    d = {}
    for z in _zeilen(p):
        if ":" in z:
            k, v = z.split(":", 1)
            d[k.strip()] = v.strip()
    return d


def kopf_aus_dict(k: dict) -> Kopf:
    bg = {}
    for e in k.get("bestimmungsgrenzen") or []:
        try:
            bg[e["parameter"]] = float(str(e["wert"]).replace(",", "."))
        except (KeyError, ValueError):
            pass
    return Kopf(k.get("objekt"), k.get("auftrag"), k.get("labor"), bg)


def werte_aus_liste(werte: list[dict], dokument: str) -> list[GelesenerWert]:
    return [
        GelesenerWert(str(w["probe"]).strip(), str(w["parameter"]).strip(), str(w.get("roh") or "").strip(),
                      str(w.get("einheit") or "").strip(), int(w["seite"]), dokument)
        for w in werte
    ]


def lade_gelesen(p: Path) -> tuple[Kopf, list[GelesenerWert]]:
    d = json.loads(p.read_text(encoding="utf-8"))
    return kopf_aus_dict(d["kopf"]), werte_aus_liste(d["werte"], d.get("dokument", p.name))
