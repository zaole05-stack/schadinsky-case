"""Datentypen des Laborwerte-Workflows (Bauplan Aufgabe 3)."""
from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class Probe:
    probe: str
    raum: str
    bauteil: str
    material: str
    parallel_zu: str | None
    foto: str | None
    notiz: str


@dataclass(frozen=True)
class Grenzwert:
    parameter: str
    grenzwert: float | None
    einheit: str
    befund_bei_nachweis: bool


@dataclass(frozen=True)
class Grenzwerttabelle:
    zeilen: dict[str, Grenzwert]
    stand: str | None


@dataclass(frozen=True)
class Kopf:
    objekt: str | None
    auftrag: str | None
    labor: str | None
    bestimmungsgrenzen: dict[str, float]


@dataclass(frozen=True)
class GelesenerWert:
    probe: str
    parameter: str
    roh: str
    einheit: str
    seite: int
    dokument: str


@dataclass
class Wert:
    probe: str
    parameter: str
    roh: str
    wert_art: str  # zahl | kleiner_bg | negativ | positiv | unlesbar
    zahl: float | None
    gehaltsklasse: str | None
    einheit: str
    seite: int
    dokument: str
    raum: str | None = None
    datenampel: str = "gruen"
    befundmarke: bool = False
    grundcode: str | None = None


@dataclass(frozen=True)
class Hinweis:
    code: str
    ort: str
    ampel: str
    text: str


FARBEN = ("gruen", "gelb", "rot")


def hebe(w: Wert, farbe: str, code: str) -> None:
    """Stuft die Ampel nur hoch. Bei gleicher Farbe bleibt der alte Code."""
    if FARBEN.index(farbe) > FARBEN.index(w.datenampel):
        w.datenampel = farbe
        w.grundcode = code
