"""Tests Aufgabe 5 (B2 Zuordnung) und Aufgabe 6 (B4 Kopf, B7 Vollständigkeit)."""
from laborwerte.formal import kopffelder, pruefe_kopf, pruefe_vollstaendigkeit
from laborwerte.modell import GelesenerWert, Kopf, Probe
from laborwerte.werte import normalisiere
from laborwerte.zuordnung import ordne_zu, probenliste

PAK = "PAK (EPA 16)"


def w(probe, par=PAK, roh="12"):
    return normalisiere(GelesenerWert(probe, par, roh, "mg/kg", 2, "lb.pdf"))


def p(nr, raum="2.11", foto="IMG.jpg"):
    return Probe(nr, raum, "Boden", "Kleber", None, foto, "")


def test_exakt():
    x = w("P-112")
    assert ordne_zu([x], [p("P-112")]) == []
    assert x.raum == "2.11" and x.datenampel == "gruen"


def test_kurzform_eindeutig():
    x = w("P7")
    h = ordne_zu([x], [p("P-007"), p("P-107")])
    assert x.probe == "P-007" and x.datenampel == "gelb"
    assert [(i.code, i.ort) for i in h] == [("PROBE_KURZFORM", "P-007")]


def test_kurzform_mehrdeutig():
    x = w("P7")
    ordne_zu([x], [p("P-007"), p("P-0007")])
    assert (x.datenampel, x.grundcode, x.raum) == ("rot", "PROBE_UNBEKANNT", None)


def test_unbekannt():
    x = w("P-999")
    ordne_zu([x], [p("P-112")])
    assert (x.datenampel, x.grundcode) == ("rot", "PROBE_UNBEKANNT")


def test_probenliste_sortiert():
    liste = probenliste([p("P-113", "2.11"), p("P-001", "2.03"), p("P-112", "2.11"), p("P-050", "2.05")])
    assert [z["Probe"] for z in liste] == ["P-001", "P-050", "P-112", "P-113"]


OBJ = {"Objektname": "Grundschule am Lindenhof, Haus B", "Adresse": "Lindenhofweg 12, Berlin", "Auftragsnummer": "2026-0417"}


def test_kopf_passt():
    k = Kopf("grundschule am  Lindenhof, Haus B", "2026-0417", "Labor", {})
    assert pruefe_kopf(k, OBJ, "… im Objekt Grundschule am Lindenhof, Haus B, …") == []


def test_auftrag_falsch():
    k = Kopf("Grundschule am Lindenhof, Haus B", "2026-0403", "Labor", {})
    h = pruefe_kopf(k, OBJ, "")
    assert [(i.code, i.ort, i.ampel) for i in h] == [("KOPF_WIDERSPRUCH", "laborbericht", "rot")]


def test_fremder_objektname_im_kopfteil():
    k = Kopf("Grundschule am Lindenhof, Haus B", "2026-0417", "Labor", {})
    h = pruefe_kopf(k, OBJ, "Gegenstand ist die Untersuchung im Objekt Kita Sonnenschein, Musterstraße 3.")
    assert [(i.code, i.ort) for i in h] == [("KOPF_WIDERSPRUCH", "kopfteil")]


def test_probe_fehlt_und_nicht_beauftragt():
    x = w("P-114")
    h = pruefe_vollstaendigkeit([x], [("P-115", "Asbest")], [p("P-114"), p("P-115")], None)
    codes = {(i.code, i.ort) for i in h}
    assert ("PROBE_FEHLT", "P-115/Asbest") in codes
    assert ("NICHT_BEAUFTRAGT", f"P-114/{PAK}") in codes
    assert x.datenampel == "gelb"


def test_foto_fehlt_name():
    h = pruefe_vollstaendigkeit([], [], [p("P-114", foto=None)], None)
    assert [(i.code, i.ort, i.ampel) for i in h] == [("FOTO_FEHLT", "P-114", "rot")]


def test_kopffelder_mensch_fuellt():
    k = kopffelder(OBJ)
    assert k["Objekt"] == OBJ["Objektname"]
    assert k["Auftraggeber"].startswith("[PL füllt")
