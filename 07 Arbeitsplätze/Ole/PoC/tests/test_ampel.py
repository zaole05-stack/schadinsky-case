"""Tests Aufgabe 4 (Bauplan): B1 Grenzwert, Doppelte, Parallelproben."""
from laborwerte.ampel import pruefe_doppelte, pruefe_grenzwert, pruefe_parallelen
from laborwerte.modell import GelesenerWert, Grenzwert, Grenzwerttabelle, Probe
from laborwerte.werte import normalisiere

PAK, PCB, ASB = "PAK (EPA 16)", "PCB (Summe 6)", "Asbest"
GW = Grenzwerttabelle(
    {
        PAK: Grenzwert(PAK, 100.0, "mg/kg", False),
        PCB: Grenzwert(PCB, 50.0, "mg/kg", False),
        ASB: Grenzwert(ASB, None, "–", True),
    },
    "2026-11-15",
)
BG = {PAK: 0.5, PCB: 0.5}


def w(probe, roh, par=PAK, einheit="mg/kg"):
    return normalisiere(GelesenerWert(probe, par, roh, einheit, 2, "lb.pdf"))


def probe(nr, parallel=None):
    return Probe(nr, "1.01", "Boden", "Kleber", parallel, f"IMG_{nr}.jpg", "")


def test_ueber_grenzwert_befund():
    x = w("P-1", "120")
    pruefe_grenzwert(x, GW)
    assert x.befundmarke and x.datenampel == "gruen"


def test_gleich_grenzwert_kein_befund():
    x = w("P-1", "100")
    pruefe_grenzwert(x, GW)
    assert not x.befundmarke and x.datenampel == "gruen"


def test_kleiner_bg_kein_befund():
    x = w("P-1", "< 0,5")
    pruefe_grenzwert(x, GW)
    assert not x.befundmarke and x.datenampel == "gruen"


def test_asbest_positiv_befund():
    x = w("P-1", "nachgewiesen", ASB, "–")
    pruefe_grenzwert(x, GW)
    assert x.befundmarke


def test_einheit_falsch_rot():
    x = w("P-1", "12", einheit="µg/kg")
    pruefe_grenzwert(x, GW)
    assert (x.datenampel, x.grundcode) == ("rot", "EINHEIT_ABWEICHEND")


def test_parameter_ohne_grenzwert_rot():
    x = w("P-1", "12", par="Blei")
    pruefe_grenzwert(x, GW)
    assert (x.datenampel, x.grundcode) == ("rot", "PARAMETER_OHNE_GRENZWERT")


def _paar(a, b, par=PAK, einheit="mg/kg"):
    werte = [w("P-1", a, par, einheit), w("P-2", b, par, einheit)]
    for x in werte:
        pruefe_grenzwert(x, GW)
    pruefe_parallelen(werte, [probe("P-1"), probe("P-2", "P-1")], GW, BG)
    return werte


def test_widerspruch_asbest():
    a, b = _paar("nachgewiesen", "nicht nachgewiesen", ASB, "–")
    assert a.grundcode == b.grundcode == "PARALLEL_WIDERSPRUCH"
    assert a.datenampel == b.datenampel == "rot"


def test_gehaltsklassen_kein_klaerfall():
    a, b = _paar("Spuren", "ca. 1–5 Ma.-%", ASB, "–")
    assert a.datenampel == b.datenampel == "gruen"
    assert a.befundmarke and b.befundmarke


def test_grenzwert_vor_spanne():
    a, b = _paar("4.800", "38")
    assert a.grundcode == b.grundcode == "PARALLEL_GRENZWERT"
    assert a.datenampel == "rot"


def test_spanne_rot():
    a, b = _paar("40", "80")
    assert (a.datenampel, a.grundcode) == ("rot", "PARALLEL_SPANNE")


def test_grenzbereich_gelb():
    a, b = _paar("50", "72,5")
    assert (a.datenampel, a.grundcode) == ("gelb", "PARALLEL_GRENZBEREICH")


def test_unter_30_gruen():
    a, b = _paar("50", "60")
    assert a.datenampel == b.datenampel == "gruen"


def test_nahe_bg_keine_spanne():
    a, b = _paar("1,0", "3,0")
    assert a.datenampel == b.datenampel == "gruen"


def test_partner_ohne_wert():
    x = w("P-2", "50")
    pruefe_parallelen([x], [probe("P-2", "P-999")], GW, BG)
    assert x.datenampel == "gruen"


def test_doppelt_rot():
    werte = [w("P-1", "12"), w("P-1", "13")]
    pruefe_doppelte(werte)
    assert all((x.datenampel, x.grundcode) == ("rot", "DOPPELT") for x in werte)
