"""Tests Aufgabe 3 (Bauplan): Einlesen, Normalisieren, Ampel nur hochstufen."""
from pathlib import Path

import pytest

from laborwerte.einlesen import lade_grenzwerte, lade_mobiplan
from laborwerte.modell import GelesenerWert, hebe
from laborwerte.werte import normalisiere


def _g(roh: str) -> GelesenerWert:
    return GelesenerWert("P-001", "PAK (EPA 16)", roh, "mg/kg", 2, "laborbericht.pdf")


def test_mobiplan_parallele_und_bom(tmp_path: Path):
    p = tmp_path / "m.csv"
    p.write_text(
        "﻿Raum;Bauteil;Material;Probe;Parallelprobe zu;Foto;Notiz\n"
        "2.11;Fußboden;Parkettkleber;P-113;P-112;IMG_113.jpg;x\n"
        "2.12;Wand;Putz;P-114;;;\n",
        encoding="utf-8",
    )
    proben = lade_mobiplan(p)
    assert proben[0].parallel_zu == "P-112"
    assert proben[0].bauteil == "Fußboden"
    assert proben[1].parallel_zu is None
    assert proben[1].foto is None


def test_grenzwerte_stand(tmp_path: Path):
    p = tmp_path / "g.csv"
    p.write_text(
        "# Stand: 2026-11-15\nParameter;Grenzwert;Einheit;Hinweis\n"
        "PAK (EPA 16);100;mg/kg;x\nAsbest;nachgewiesen = Befund;–;x\n",
        encoding="utf-8",
    )
    gw = lade_grenzwerte(p)
    assert gw.stand == "2026-11-15"
    assert gw.zeilen["PAK (EPA 16)"].grenzwert == 100.0
    assert gw.zeilen["Asbest"].grenzwert is None
    assert gw.zeilen["Asbest"].befund_bei_nachweis is True


def test_grenzwerte_ohne_stand(tmp_path: Path):
    p = tmp_path / "g.csv"
    p.write_text("Parameter;Grenzwert;Einheit;Hinweis\nPAK (EPA 16);100;mg/kg;x\n", encoding="utf-8")
    assert lade_grenzwerte(p).stand is None


@pytest.mark.parametrize(
    "roh,art,zahl",
    [
        ("8,2", "zahl", 8.2),
        ("4.800", "zahl", 4800.0),
        ("< 0,5", "kleiner_bg", 0.5),
        ("nicht nachgewiesen", "negativ", None),
        ("n. n.", "negativ", None),
        ("nachgewiesen", "positiv", None),
        ("ca. 1–5 Ma.-%", "positiv", None),
        ("1.5", "unlesbar", None),
        ("1.25", "unlesbar", None),
        ("", "unlesbar", None),
    ],
)
def test_normalisiere(roh, art, zahl):
    w = normalisiere(_g(roh))
    assert w.wert_art == art
    assert w.zahl == zahl


def test_gehaltsklasse():
    assert normalisiere(_g("ca. 1–5 Ma.-%")).gehaltsklasse == "ca. 1–5 Ma.-%"


def test_unlesbar_ist_rot():
    w = normalisiere(_g("1.5"))
    assert (w.datenampel, w.grundcode) == ("rot", "WERT_UNLESBAR")


def test_hebe_nie_herab():
    w = normalisiere(_g("1.5"))
    hebe(w, "gruen", "X")
    hebe(w, "rot", "Y")
    assert (w.datenampel, w.grundcode) == ("rot", "WERT_UNLESBAR")
