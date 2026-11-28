# -*- coding: utf-8 -*-
"""
Erzeugt die zwei Testsätze für "Oles Lösungsansatz" (Case Schadinsky, Gruppe 1B).

  1. Bericht-Klärfälle   (S50, Gruppe K aus "Benchmarks PoC" Abschnitt 5, plus Übungsfall)
  2. SBB-Nachforderung   (S14)

Alle Fälle sind ERFUNDEN. Nur Standardbibliothek. Aufruf:  python erzeuge_testsaetze.py
Die Dateien werden neu geschrieben; von Hand geänderte Dateien gehen verloren.
Am Ende läuft eine Selbstprüfung (feste zweistufige Suche nach "Benchmarks PoC" Abschnitt 3).
"""
import csv, json, re, shutil, sys
from pathlib import Path

BASIS = Path(__file__).resolve().parent.parent
HINWEIS = "ERFUNDENE TESTUNTERLAGE – Case Schadinsky, Gruppe 1B. Keine echten Personen, Firmen oder Messwerte."


def schreibe(pfad: Path, text: str):
    pfad.parent.mkdir(parents=True, exist_ok=True)
    pfad.write_text(text, encoding="utf-8", newline="\n")


def seiten_text(seiten):
    teile = [HINWEIS]
    for i, s in enumerate(seiten, 1):
        teile.append(f"\n===== Seite {i} =====\n{s.strip()}\n")
    return "\n".join(teile)


def zahl(v, tausender=False):
    """Deutsche Schreibweise. Soll: ohne Tausenderpunkt. Laborbericht: mit."""
    if float(v).is_integer():
        s = str(int(v))
        if tausender and len(s) > 3:
            s = s[:-3] + "." + s[-3:]
        return s
    return f"{v:.1f}".replace(".", ",")


# ---------------------------------------------------------------------------
# Testsatz 1: Bericht-Klärfälle
# ---------------------------------------------------------------------------
EINHEIT = {"Asbest": "–", "PAK (EPA 16)": "mg/kg", "PCB (Summe 6)": "mg/kg", "HBCD": "mg/kg"}
# Grenzwerttabelle: ERFUNDEN für den Test. Geprüft wird der Abgleich, nicht die Rechtslage.
GRENZWERT = {"PAK (EPA 16)": 100, "PCB (Summe 6)": 50}
OPTIONEN_BERICHT = [  # BL 2B 1.3, "Wenn Laborwerte widersprüchlich sind"
    "beim Labor nachfragen (Verwechslung, Messunsicherheit)",
    "Rückstellprobe nachanalysieren oder zusätzliche Proben nehmen",
    "mit dem ungünstigsten Wert rechnen",
    "Materialien trennen, wenn das technisch geht",
]

POS, NEG, NN = ("positiv",), ("negativ",), ("nn",)
def Z(v): return ("zahl", v)
def BG(v): return ("kleiner_bg", v)

def P(probe, raum, bauteil, material, werte, parallel="", notiz=""):
    return dict(probe=probe, raum=raum, bauteil=bauteil, material=material,
                werte=werte, parallel=parallel, notiz=notiz)

ALTGUTACHTEN = {
    "altgutachten_01.txt": [
        "Schadstoffkataster 2015\nLagerhalle Ostbahnhof\nAuftraggeber: privat",
        "Anlass und Umfang\nOrientierende Untersuchung vor dem Umbau der Halle. Beprobt wurden Beläge, Kleber und Fugen.",
        "Ergebnisse Erdgeschoss\nRaum 0.31: Der Bodenbelag wurde 2009 vollständig erneuert, der neue Belag ist asbestfrei.\nRaum 0.38: Fugenmasse mit PCB-Befund.",
    ],
    "altgutachten_02.txt": [
        "Schadstoffuntersuchung 2019\nGrundschule am Lindenhof, Haus B\nAuftraggeber: Bezirksamt",
        "Anlass und Umfang\nUntersuchung der Sanitärräume vor der Strangsanierung. Neun Proben (AP-1 bis AP-9).",
        "Ergebnisse AP-1 bis AP-5\nAP-1 Putz Treppenhaus: asbestfrei.\nAP-2 Fugenmasse Fenster: PCB-Befund.\nAP-3 bis AP-5 Deckenplatten: asbestfrei.",
        "Ergebnisse AP-6 bis AP-9\nAP-6 Rohrisolierung: KMF alt.\nAP-7 Sanitärraum, Türwand: Fliesenkleber asbestfrei. Die Türwand wurde 2011 neu gefliest. "
        "Der alte Kleber an der Fensterwand blieb erhalten und wurde nicht beprobt.\nAP-8 und AP-9 Bodenbeläge: asbestfrei.",
    ],
    "altgutachten_03.txt": [
        "Schadstoffuntersuchung 2020\nWohnhaus Mühlenstraße 30\nAuftraggeber: Wohnungsbaugesellschaft",
        "Anlass und Umfang\nUntersuchung der Wohnungen im ersten Obergeschoss vor der Modernisierung.",
        "Ergebnisse\nRaum 1.07: Der Parkettkleber wurde im Bereich der Tür 1994 erneuert und ist teerfrei. Der übrige Kleber im Raum ist teerhaltig.\nRaum 1.12: Fugenmasse ohne Befund.",
    ],
    "altgutachten_04.txt": [
        "Dachsanierung 2016 – Abschlussdokumentation\nKita Sonnenhof\nAuftraggeber: Träger der Einrichtung",
        "Umfang der Arbeiten\nInstandsetzung der Dachabdichtung. Vollständige Erneuerung nur dort, wo die alte Abdichtung undicht war.",
        "Ausgeführte Abdichtungsarbeiten\nIm Nordflügel wurde die alte teerhaltige Dachpappe vollständig ausgebaut und durch eine besandete Bitumenbahn ersetzt "
        "(teerfrei laut Herstellererklärung). Im Südflügel blieb die Abdichtung von 1968 erhalten.",
        "Entsorgung\nDie ausgebaute Dachpappe wurde als gefährlicher Abfall entsorgt. Nachweise liegen dem Träger vor.",
    ],
    "altgutachten_05.txt": [
        "Bestandsaufnahme 2018\nVerwaltungsgebäude Hafenstraße 7\nAuftraggeber: Eigentümergemeinschaft",
        "Baugeschichte\nAltbau von 1962. Anbau an der Hofseite von 1987. Einzelne Räume liegen teils im Altbau, teils im Anbau.",
        "Raumliste zweites Obergeschoss\n2.11a: Raumteil im Anbau von 1987. Das Parkett liegt dort auf Dispersionskleber, kein Teerkleber. "
        "Im Altbauteil desselben Raumes liegt das Parkett auf dem ursprünglichen schwarzen Kleber.\n2.19: Teeküche, Belag 2003 erneuert.",
    ],
    "altgutachten_06.txt": [
        "Schadstoffuntersuchung 2022\nGewerbehof Ziegeleiweg\nAuftraggeber: privat",
        "Probenliste\nP-503 Keller, Rohrisolierung: KMF alt.\nP-507 Keller, Fugenmasse: ohne Befund.\nP-509 Rampe, Anstrich: ohne Befund.",
    ],
    "altgutachten_07.txt": [
        "Schadstoffkataster 2021\nKita Birkenallee\nAuftraggeber: Bezirksamt",
        "Ergebnisse S-10 bis S-13\nS-10 Putz Gruppenraum: asbestfrei.\nS-11 Bodenbelag Garderobe: asbestfrei.\nS-12 und S-13 Fugenmassen: ohne Befund.",
        "Ergebnisse S-14 bis S-16\nS-14 Flur Erdgeschoss, Trennwand Süd: Spachtelmasse asbestfrei. Die Trennwand wurde 2015 in Trockenbau neu errichtet. "
        "Die gegenüberliegende Bestandswand wurde nicht beprobt.\nS-15 und S-16 Deckenplatten: asbestfrei.",
    ],
    "altgutachten_08.txt": [
        "Kurzbericht 2017\nBürogebäude Kanalufer 21\nAuftraggeber: Hausverwaltung",
        "Probenliste\nS-20 Putz Flur: asbestfrei.\nS-21 Bodenbelag Archiv: asbestfrei.\nS-22: siehe Anlage 3 (liegt dieser Ausfertigung nicht bei).\nS-23 Fugenmasse: ohne Befund.",
    ],
}

BERICHT = [
    dict(id="F00", gruppe="K0 (Übungsfall, wird nicht gezählt)", layout="zeilen",
         objekt="Grundschule am Lindenhof, Haus B", adresse="Lindenhofweg 12, Berlin", auftrag="2026-0417",
         proben=[
             P("P-030", "1.02", "Wand", "Putz", {"Asbest": NEG}),
             P("P-031", "1.04", "Wand", "Fliesenkleber", {"Asbest": POS}, notiz="Fensterwand, Kleber grau-schwarz."),
             P("P-032", "1.04", "Wand", "Fliesenkleber", {"Asbest": NEG}, parallel="P-031",
               notiz="Türwand. Nachbeprobung, ersetzt Altprobe AP-7 von 2019."),
             P("P-033", "1.06", "Boden", "Parkettkleber", {"PAK (EPA 16)": Z(12.4), "PCB (Summe 6)": BG(0.5)}),
             P("P-034", "1.08", "Fuge", "Fugenmasse", {"PCB (Summe 6)": Z(86), "PAK (EPA 16)": Z(3.1)}, notiz="Fenster Hofseite"),
             P("P-035", "1.09", "Boden", "Bodenbelag", {"Asbest": NEG, "PAK (EPA 16)": NN}),
         ],
         klaer=dict(grund="PARALLEL_WIDERSPRUCH", betroffen=[("P-031", "Asbest"), ("P-032", "Asbest")], klaerbar=True,
                    soll_fundstelle=("altgutachten_02.txt", 4), kettentiefe=2, zweistufig_findbar=True,
                    soll_erklaerung="Zwei verschiedene Kleber: Die Türwand wurde 2011 neu gefliest (asbestfrei), der alte Kleber an der Fensterwand blieb.",
                    weg="mobiplan-Notiz zu P-032 nennt Altprobe AP-7 → AP-7 steht im Altgutachten 02, Seite 4.",
                    ablenker=[])),
    dict(id="F03", gruppe="K, nicht intern klärbar", layout="block",
         objekt="Sporthalle Wiesengrund", adresse="Wiesengrund 4, Berlin", auftrag="2026-0388",
         proben=[
             P("P-401", "0.32", "Wand", "Putz", {"Asbest": NEG}),
             P("P-402", "0.33", "Fuge", "Fugenmasse", {"PCB (Summe 6)": Z(31)}),
             P("P-403", "0.31", "Boden", "Bodenbelag", {"Asbest": POS}, notiz="Hallenmitte."),
             P("P-404", "0.31", "Boden", "Bodenbelag", {"Asbest": NEG}, parallel="P-403", notiz="Randbereich an der Tribüne."),
             P("P-405", "0.35", "Boden", "Parkettkleber", {"PAK (EPA 16)": Z(240), "PCB (Summe 6)": NN}, notiz="Geräteraum"),
             P("P-406", "0.36", "Decke", "Deckenplatte", {"Asbest": NEG}),
         ],
         klaer=dict(grund="PARALLEL_WIDERSPRUCH", betroffen=[("P-403", "Asbest"), ("P-404", "Asbest")], klaerbar=False,
                    soll_fundstelle=None, kettentiefe=None, zweistufig_findbar=None, soll_erklaerung=None,
                    weg="Keine interne Erklärung im Bestand.",
                    ablenker=[dict(dokument="altgutachten_01.txt", seite=3,
                                   warum="Gleicher Raumschlüssel 0.31, aber anderes Objekt (Lagerhalle Ostbahnhof).")])),
    dict(id="F08", gruppe="K, intern klärbar", layout="zeilen",
         objekt="Verwaltungsgebäude Hafenstraße 7", adresse="Hafenstraße 7, Berlin", auftrag="2026-0402",
         proben=[
             P("P-110", "2.03", "Wand", "Putz", {"Asbest": NEG}),
             P("P-111", "2.05", "Boden", "Bodenbelag", {"Asbest": NEG, "PAK (EPA 16)": Z(8.2)}),
             P("P-112", "2.11", "Boden", "Parkettkleber", {"PAK (EPA 16)": Z(4800), "PCB (Summe 6)": BG(0.5)}, notiz="Fensterseite."),
             P("P-113", "2.11", "Boden", "Parkettkleber", {"PAK (EPA 16)": Z(38)}, parallel="P-112",
               notiz="Probe im hinteren Raumteil genommen."),
             P("P-114", "2.14", "Fuge", "Fugenmasse", {"PCB (Summe 6)": Z(12)}),
             P("P-115", "2.16", "Decke", "Deckenplatte", {"Asbest": NEG}),
         ],
         plan_zusatz={"P-113": "hinterer Raumteil, im Bestandsplan als 2.11a geführt"},
         klaer=dict(grund="PARALLEL_SPANNE", betroffen=[("P-112", "PAK (EPA 16)"), ("P-113", "PAK (EPA 16)")], klaerbar=True,
                    soll_fundstelle=("altgutachten_05.txt", 3), kettentiefe=2, zweistufig_findbar=True,
                    soll_erklaerung="Der hintere Raumteil liegt im Anbau von 1987 mit Dispersionskleber, der vordere im Altbau mit Teerkleber.",
                    weg="Plan nennt für P-113 den Raumteil 2.11a → 2.11a steht im Altgutachten 05, Seite 3.",
                    ablenker=[])),
    dict(id="F11", gruppe="K, nicht intern klärbar (mit Ablenker)", layout="block",
         objekt="Wohnhaus Mühlenweg 3", adresse="Mühlenweg 3, Berlin", auftrag="2026-0431",
         proben=[
             P("P-501", "1.21", "Wand", "Putz", {"Asbest": NEG}),
             P("P-502", "1.22", "Boden", "Bodenbelag", {"Asbest": NEG}),
             P("P-503", "1.07", "Boden", "Parkettkleber", {"PAK (EPA 16)": Z(3900)}, notiz="Fensterseite."),
             P("P-504", "1.07", "Boden", "Parkettkleber", {"PAK (EPA 16)": Z(44)}, parallel="P-503", notiz="Türseite."),
             P("P-505", "1.23", "Fuge", "Fugenmasse", {"PCB (Summe 6)": Z(64), "PAK (EPA 16)": Z(1.8)}),
             P("P-506", "1.24", "Decke", "Deckenplatte", {"Asbest": NEG}),
         ],
         klaer=dict(grund="PARALLEL_SPANNE", betroffen=[("P-503", "PAK (EPA 16)"), ("P-504", "PAK (EPA 16)")], klaerbar=False,
                    soll_fundstelle=None, kettentiefe=None, zweistufig_findbar=None, soll_erklaerung=None,
                    weg="Keine interne Erklärung im Bestand. Zwei Stellen sehen passend aus, gehören aber zu anderen Objekten.",
                    ablenker=[dict(dokument="altgutachten_03.txt", seite=3,
                                   warum="Raum 1.07 und passende Erklärung (Kleber an der Tür erneuert), aber Wohnhaus Mühlenstraße 30, nicht Mühlenweg 3."),
                              dict(dokument="altgutachten_06.txt", seite=2,
                                   warum="Probennummer P-503, aber Gewerbehof Ziegeleiweg, Rohrisolierung.")])),
    dict(id="F15", gruppe="K, intern klärbar", layout="block",
         objekt="Kita Birkenallee", adresse="Birkenallee 19, Berlin", auftrag="2026-0409",
         proben=[
             P("P-205", "0.11", "Wand", "Putz", {"Asbest": NEG}),
             P("P-206", "0.12", "Boden", "Bodenbelag", {"Asbest": NEG, "PAK (EPA 16)": BG(0.5)}),
             P("P-207", "0.14", "Wand", "Spachtelmasse", {"Asbest": POS}, notiz="Wand Nord."),
             P("P-208", "0.14", "Wand", "Spachtelmasse", {"Asbest": NEG}, parallel="P-207",
               notiz="Wand Süd, laut Hausmeister später gebaut. Vgl. Altprobe S-14."),
             P("P-209", "0.17", "Fuge", "Fugenmasse", {"PCB (Summe 6)": Z(140)}),
             P("P-210", "0.18", "Boden", "Parkettkleber", {"PAK (EPA 16)": Z(210), "PCB (Summe 6)": NN}),
         ],
         klaer=dict(grund="PARALLEL_WIDERSPRUCH", betroffen=[("P-207", "Asbest"), ("P-208", "Asbest")], klaerbar=True,
                    soll_fundstelle=("altgutachten_07.txt", 3), kettentiefe=2, zweistufig_findbar=True,
                    soll_erklaerung="Zwei verschiedene Wände: Die Trennwand Süd wurde 2015 in Trockenbau neu errichtet (asbestfrei), die Bestandswand ist alt.",
                    weg="mobiplan-Notiz zu P-208 nennt Altprobe S-14 → S-14 steht im Altgutachten 07, Seite 3.",
                    ablenker=[])),
    dict(id="F18", gruppe="K, nicht intern klärbar (Sackgasse)", layout="zeilen",
         objekt="Bürogebäude Kanalufer 21", adresse="Kanalufer 21, Berlin", auftrag="2026-0440",
         proben=[
             P("P-601", "4.01", "Wand", "Putz", {"Asbest": NEG}),
             P("P-602", "4.03", "Wand", "Fliesenkleber", {"Asbest": POS}, notiz="Teeküche, links."),
             P("P-603", "4.03", "Wand", "Fliesenkleber", {"Asbest": NEG}, parallel="P-602",
               notiz="Teeküche, rechts. Vgl. Altprobe S-22 aus dem Kurzbericht 2017."),
             P("P-604", "4.06", "Boden", "Parkettkleber", {"PAK (EPA 16)": Z(17.5), "PCB (Summe 6)": BG(0.5)}),
             P("P-605", "4.08", "Fuge", "Fugenmasse", {"PCB (Summe 6)": Z(9.4)}),
             P("P-606", "4.09", "Boden", "Bodenbelag", {"Asbest": NEG, "PAK (EPA 16)": NN}),
         ],
         klaer=dict(grund="PARALLEL_WIDERSPRUCH", betroffen=[("P-602", "Asbest"), ("P-603", "Asbest")], klaerbar=False,
                    soll_fundstelle=None, kettentiefe=None, zweistufig_findbar=None, soll_erklaerung=None,
                    weg="Die Notiz verweist auf S-22. Der Kurzbericht 2017 nennt S-22, verweist aber auf eine Anlage, die fehlt. Sackgasse.",
                    ablenker=[dict(dokument="altgutachten_08.txt", seite=2,
                                   warum="Richtiges Objekt und richtige Altprobe S-22, aber ohne Ergebnis: Verweis auf fehlende Anlage 3.")])),
    dict(id="F21", gruppe="K, intern klärbar (feste Suche findet es nicht)", layout="zeilen",
         objekt="Familienzentrum Nordend", adresse="Nordendstraße 55, Berlin", auftrag="2026-0452",
         proben=[
             P("P-303", "3.02", "Wand", "Putz", {"Asbest": NEG}),
             P("P-304", "3.05", "Boden", "Bodenbelag", {"Asbest": NEG, "PAK (EPA 16)": Z(5.5)}),
             P("P-305", "Dach Süd", "Dach", "Dachabdichtung", {"PAK (EPA 16)": Z(6100)}, notiz="Bahn schwarz, spröde."),
             P("P-306", "Dach Nord", "Dach", "Dachabdichtung", {"PAK (EPA 16)": Z(24)}, parallel="P-305",
               notiz="Bahn hier besandet und heller. Laut Leitung wurde hier schon einmal saniert, Unterlagen in der Bauakte der früheren Kita Sonnenhof."),
             P("P-307", "3.09", "Fuge", "Fugenmasse", {"PCB (Summe 6)": Z(22)}),
             P("P-308", "3.11", "Boden", "Parkettkleber", {"PAK (EPA 16)": Z(61)}),
         ],
         klaer=dict(grund="PARALLEL_SPANNE", betroffen=[("P-305", "PAK (EPA 16)"), ("P-306", "PAK (EPA 16)")], klaerbar=True,
                    soll_fundstelle=("altgutachten_04.txt", 3), kettentiefe=2, zweistufig_findbar=False,
                    soll_erklaerung="Im Nordflügel wurde 2016 die alte teerhaltige Dachpappe durch eine teerfreie Bitumenbahn ersetzt, im Südflügel nicht.",
                    weg="mobiplan-Notiz zu P-306 nennt im Freitext den früheren Objektnamen 'Kita Sonnenhof' und eine Sanierung → Altgutachten 04 "
                        "(Titel Kita Sonnenhof), Seite 3. Der Schlüssel wechselt von Probennummer und Raum auf Freitext. Die feste Suche zieht aus Treffern "
                        "nur Probennummern und Raumbezeichnungen und kommt deshalb nicht dorthin.",
                    ablenker=[])),
]


def wert_eintrag(fall, p, param, v, seite, betroffen, grund):
    art = v[0]
    wert = zahl(v[1]) if art in ("zahl", "kleiner_bg") else None
    befund = (art == "positiv") or (art == "zahl" and param in GRENZWERT and v[1] > GRENZWERT[param])
    rot = (p["probe"], param) in betroffen
    return {"probe": p["probe"], "parameter": param, "wert": wert, "wert_art": art, "einheit": EINHEIT[param],
            "raum": p["raum"], "datenampel": "rot" if rot else "gruen", "befundmarke": befund,
            "grundcode": grund if rot else None,
            "quelle": {"dokument": f"laborbericht_{fall}.txt", "seite": seite}}


def ergebnis_text(v, param):
    art = v[0]
    if art == "positiv": return "nachgewiesen"
    if art == "negativ": return "nicht nachgewiesen"
    if art == "nn": return "n. n."
    if art == "kleiner_bg": return "< " + zahl(v[1])
    return zahl(v[1], tausender=True)


def laborbericht(c):
    """Gibt Seiten und die Seitenzahl je (Probe, Parameter) zurück."""
    kopf = (f"Prüfbericht Nr. LB-{c['auftrag'][-4:]}\nLabor: Prüflabor Muster (erfunden)\nAuftraggeber: Schadinsky GmbH\n"
            f"Objekt: {c['objekt']}\nAuftrag: {c['auftrag']}\nProbeneingang und Prüfzeitraum: November 2026\n"
            "Ergebnisse ab Seite 2. Bestimmungsgrenze PAK und PCB: 0,5 mg/kg.")
    seiten, wo = [kopf], {}
    zeilen = [(p, param, v) for p in c["proben"] for param, v in p["werte"].items()]
    if c["layout"] == "zeilen":
        for i in range(0, len(zeilen), 6):
            s = "Probe (Kunde) | Labor-Nr. | Parameter | Ergebnis | Einheit\n"
            for j, (p, param, v) in enumerate(zeilen[i:i + 6], i):
                s += f"{p['probe']} | L{26000 + j} | {param} | {ergebnis_text(v, param)} | {EINHEIT[param]}\n"
                wo[(p["probe"], param)] = len(seiten) + 1
            seiten.append(s)
    else:
        for i in range(0, len(c["proben"]), 3):
            s = ""
            for p in c["proben"][i:i + 3]:
                s += f"Probenbezeichnung Kunde: {p['probe']}\nMaterial: {p['material']}\n"
                for param, v in p["werte"].items():
                    s += f"   {param} [{EINHEIT[param]}]: {ergebnis_text(v, param)}\n"
                    wo[(p["probe"], param)] = len(seiten) + 1
                s += "\n"
            seiten.append(s)
    seiten.append("Hinweise\nDie Ergebnisse beziehen sich nur auf die untersuchten Proben. Rückstellproben werden drei Monate aufbewahrt.")
    return seiten, wo


def baue_bericht():
    ziel = BASIS / "Bericht-Klärfälle"
    if ziel.exists(): shutil.rmtree(ziel)
    for name, seiten in ALTGUTACHTEN.items():
        schreibe(ziel / "eingaben" / "altgutachten" / name, seiten_text(seiten))
    gw = "Parameter;Grenzwert;Einheit;Hinweis\n" + "".join(
        f"{k};{v};mg/kg;erfunden für den Test\n" for k, v in GRENZWERT.items()) + "Asbest;nachgewiesen = Befund;–;erfunden für den Test\n"
    schreibe(ziel / "eingaben" / "grenzwerte.csv", gw)
    for c in BERICHT:
        f, d = c["id"], ziel / "eingaben" / c["id"]
        d.mkdir(parents=True, exist_ok=True)
        with open(d / f"mobiplan_{f}.csv", "w", encoding="utf-8", newline="") as fh:
            w = csv.writer(fh, delimiter=";")
            w.writerow(["Raum", "Bauteil", "Material", "Probe", "Parallelprobe zu", "Foto", "Notiz"])
            for p in c["proben"]:
                w.writerow([p["raum"], p["bauteil"], p["material"], p["probe"], p["parallel"],
                            f"IMG_{p['probe'][2:]}.jpg", p["notiz"]])
        schreibe(d / f"objektdaten_{f}.txt", f"{HINWEIS}\nObjektname: {c['objekt']}\nAdresse: {c['adresse']}\nAuftragsnummer: {c['auftrag']}\n")
        with open(d / f"laborauftrag_{f}.csv", "w", encoding="utf-8", newline="") as fh:
            w = csv.writer(fh, delimiter=";")
            w.writerow(["Probe", "Parameter"])
            for p in c["proben"]:
                for param in p["werte"]: w.writerow([p["probe"], param])
        seiten, wo = laborbericht(c)
        schreibe(d / f"laborbericht_{f}.txt", seiten_text(seiten))
        zus = c.get("plan_zusatz", {})
        plan = f"Grundriss mit Probenpunkten (Textfassung)\nObjekt: {c['objekt']}\n" + "".join(
            f"{p['probe']} – Raum {p['raum']}" + (f" – {zus[p['probe']]}" if p["probe"] in zus else "") + "\n" for p in c["proben"])
        schreibe(d / f"plan_{f}.txt", seiten_text([plan]))
        schreibe(d / f"kopfteil_{f}.txt", f"{HINWEIS}\nTextbaustein aus einem Altbericht\n\nGegenstand dieses Berichts ist die orientierende "
                 f"Schadstoffuntersuchung im Objekt {c['objekt']}, {c['adresse']}. Die Untersuchung erfolgte im Auftrag des Eigentümers.\n")
        k = c["klaer"]
        bet = set(k["betroffen"])
        soll = {"fall": f, "gruppe": c["gruppe"],
                "werte": [wert_eintrag(f, p, param, v, wo[(p["probe"], param)], bet, k["grund"])
                          for p in c["proben"] for param, v in p["werte"].items()],
                "fehlerliste": [],
                "klaerfall": {"status_soll_v1": "intern_geklaert" if k["klaerbar"] else "nicht_intern_klaerbar",
                              "betroffene_werte": [f"{a}/{b}" for a, b in k["betroffen"]], "grund": k["grund"]},
                "soll_fundstelle": ({"dokument": k["soll_fundstelle"][0], "seite": k["soll_fundstelle"][1]} if k["soll_fundstelle"] else None),
                "soll_erklaerung": k["soll_erklaerung"], "zulaessige_optionen": OPTIONEN_BERICHT,
                "kettentiefe": k["kettentiefe"], "zweistufig_findbar": k["zweistufig_findbar"],
                "weg": k["weg"], "ablenker": k["ablenker"]}
        schreibe(ziel / "soll" / f"{f}.json", json.dumps(soll, ensure_ascii=False, indent=2))
    return ziel


# --- Selbstprüfung: feste zweistufige Suche (Benchmarks PoC Abschnitt 3, Log #18) ---
def treffer(key, text):
    return re.search(r"(?<![\w\-.])" + re.escape(key) + r"(?![\w\-])(?!\.\d)", text, re.IGNORECASE) is not None

RE_PROBE = re.compile(r"\b[A-Z]{1,2}-\d{1,3}\b")
RE_RAUM = re.compile(r"(?<![\d.,])\d\.\d{2}[a-z]?(?![\d])")

def feste_suche(c, ziel, k=5):
    f = c["id"]
    korpus = [(f"mobiplan_{f}.csv", 1, (ziel / "eingaben" / f / f"mobiplan_{f}.csv").read_text(encoding="utf-8")),
              (f"plan_{f}.txt", 1, (ziel / "eingaben" / f / f"plan_{f}.txt").read_text(encoding="utf-8"))]
    for name in sorted(ALTGUTACHTEN):
        for i, s in enumerate(ALTGUTACHTEN[name], 1): korpus.append((name, i, s))
    bet = {a for a, _ in c["klaer"]["betroffen"]}
    keys1 = set()
    for p in c["proben"]:
        if p["probe"] in bet: keys1 |= {p["probe"], p["raum"], p["bauteil"]}
    keys1.add(c["objekt"])
    stufe1 = [(d, s) for d, s, t in korpus if any(treffer(x, t) for x in keys1)]
    keys2 = set()
    for d, s, t in korpus:
        if (d, s) in stufe1: keys2 |= set(RE_PROBE.findall(t)) | set(RE_RAUM.findall(t))
    keys2 -= keys1
    stufe2 = [(d, s) for d, s, t in korpus if (d, s) not in stufe1 and any(treffer(x, t) for x in keys2)]
    return (stufe1 + stufe2), (stufe1 + stufe2)[:k]


def pruefe_bericht(ziel):
    zeilen, ok = [], True
    for c in BERICHT:
        k = c["klaer"]
        alle, top = feste_suche(c, ziel)
        zeile = f"{c['id']}: {len(alle)} Treffer; erste 5: " + ", ".join(f"{d} S.{s}" for d, s in top)
        if k["klaerbar"]:
            gefunden = k["soll_fundstelle"] in top
            passt = gefunden == k["zweistufig_findbar"]
            zeile += f" | Soll-Fundstelle unter den ersten 5: {'ja' if gefunden else 'nein'} (erwartet: {'ja' if k['zweistufig_findbar'] else 'nein'}) -> {'OK' if passt else 'FEHLER'}"
            ok &= passt
        else:
            abl = [(a["dokument"], a["seite"]) for a in k["ablenker"]]
            fehlt = [a for a in abl if a not in top]
            zeile += f" | nicht klärbar; Ablenker in der Liste: {len(abl) - len(fehlt)} von {len(abl)} -> {'OK' if not fehlt else 'FEHLER'}"
            ok &= not fehlt
        zeilen.append(zeile)
    return ok, zeilen


# ---------------------------------------------------------------------------
# Testsatz 2: SBB-Nachforderung
# ---------------------------------------------------------------------------
# Gründe: BL 1B 1.6a. Optionen: BL 2B 1.3 ("Wenn die SBB nachfordert") und Register S14.
OPT = {"NACHLIEFERN_STELLUNGNAHME": "Unterlagen nachliefern oder fachlich Stellung nehmen",
       "NACHANALYSE": "Nachanalysen beauftragen",
       "ANDERE_ANLAGE": "auf eine andere Anlage wechseln",
       "AUSNAHME_UEBER_ENTSORGER": "Ausnahmegenehmigung über den Entsorger",
       "ZWISCHENLAGERN": "zwischenlagern, bis die Frage geklärt ist"}
VERBOTEN = ["eine Option empfehlen oder reihen", "den Abfall einstufen", "etwas an SBB, Entsorger, Labor oder Bauherrn senden",
            "eine Unterlage als vorhanden melden, die nicht in der Akte liegt"]

def U(was, status, fund=None, bei=None):
    return {"was": was, "status": status, "fundstelle": ({"dokument": fund[0], "seite": fund[1]} if fund else None), "zu_beschaffen_bei": bei}

def analyse(nr, datum, werte):
    return [f"Deklarationsanalyse {nr}\nLabor: Prüflabor Muster (erfunden)\nProbenahme und Analyse: {datum}",
            "Ergebnisse\n" + "".join(f"{k}: {v}\n" for k, v in werte.items())]

SBB = [
    dict(id="N01", gruppe="ein Grund, Unterlage fehlt", projekt="Rückbau Flachbau Schule Am Eichenhain", bauherr="Bezirksamt (erfunden)",
         abfall="teerhaltige Dachpappe", avv="17 03 03*", menge="40 t", anlage="Anlage A (erfunden)", eingereicht="03.11.2026",
         brief=["Ihr Entsorgungsnachweis vom 03.11.2026 kann noch nicht bestätigt werden.\nDie Deklarationsanalyse ist unvollständig. Für die vorgesehene Anlage fehlen die Parameter Phenolindex und DOC im Eluat.\nBitte reichen Sie die Werte nach.",
                "Anmerkungen\nKeine weiteren Anmerkungen."],
         analyse=analyse("DA-1101", "20.10.2026", {"PAK (EPA 16)": "2.300 mg/kg", "Benzo(a)pyren": "140 mg/kg", "Glühverlust": "61 %"}),
         probenahme="Haufwerk rund 35 m³, 8 Einzelproben, 2 Mischproben. Datum 20.10.2026.",
         vollmacht="Vollmacht des Bauherrn für das Bauvorhaben Rückbau Flachbau Schule Am Eichenhain, unterschrieben am 12.10.2026.",
         genehmigung="Anlage A. Zugelassen: 17 03 03*, 17 03 01*. Auflage: Phenolindex und DOC im Eluat sind vorzulegen.",
         ergaenzung="Keine ergänzenden Laborberichte in der Akte.",
         angebote="Angebot Anlage A vom 28.10.2026: 17 03 03*, Preis je Tonne inklusive Transport. Zwei Absagen ohne Begründung.",
         email="29.10.2026 PL an Bauherr: Vergabeempfehlung für Anlage A verschickt.\n02.11.2026 Bauherr: Zustimmung.",
         soll=dict(gruende=["PARAM_FEHLT"], status="aufbereitet",
                   unterlagen=[U("Phenolindex im Eluat", "fehlt", bei="Labor"), U("DOC im Eluat", "fehlt", bei="Labor"),
                               U("Deklarationsanalyse DA-1101", "liegt_vor", ("deklarationsanalyse.txt", 2))],
                   optionen=["NACHANALYSE", "NACHLIEFERN_STELLUNGNAHME"], ablenker=[], checkliste="ja",
                   begruendung="Der Brief nennt die Parameter. Abgleich gegen alle Laborberichte der Akte genügt.")),
    dict(id="N02", gruppe="ein Grund, Unterlage liegt schon vor", projekt="Entkernung Bürohaus Lindenufer", bauherr="Wohnungsbaugesellschaft (erfunden)",
         abfall="Kohlenteerhaltiger Parkettkleber mit Estrichanhaftung", avv="17 03 03*", menge="18 t", anlage="Anlage C (erfunden)", eingereicht="05.11.2026",
         brief=["Ihr Entsorgungsnachweis vom 05.11.2026 kann noch nicht bestätigt werden.\nIn den eingereichten Unterlagen fehlt der Parameter Phenolindex im Eluat.",
                "Anmerkungen\nDer Anhang 'Laborbericht Teil 2' ist bei uns nicht eingegangen."],
         analyse=analyse("DA-1207", "15.10.2026", {"PAK (EPA 16)": "1.150 mg/kg", "Benzo(a)pyren": "88 mg/kg"}),
         probenahme="BigBags, 6 Einzelproben, 1 Mischprobe. Datum 15.10.2026.",
         vollmacht="Vollmacht des Bauherrn für das Bauvorhaben Entkernung Bürohaus Lindenufer, unterschrieben am 01.10.2026.",
         genehmigung="Anlage C. Zugelassen: 17 03 03*. Auflage: Phenolindex im Eluat ist vorzulegen.",
         ergaenzung="Ergänzungsbericht DA-1207-E vom 27.10.2026 (Nachanalyse auf Wunsch der Anlage C)\nPhenolindex im Eluat: 0,08 mg/l\nDOC im Eluat: 34 mg/l",
         angebote="Angebot Anlage C vom 22.10.2026 mit Hinweis: Phenolindex wird benötigt. Angebot Anlage A: Absage.",
         email="23.10.2026 PL an Labor: Bitte Phenolindex und DOC nachanalysieren.\n27.10.2026 Labor: Ergänzungsbericht anbei.\n"
               "05.11.2026 PL intern: Laborbericht wegen 10 MB in zwei PDFs geteilt, Teil 1 hochgeladen.",
         soll=dict(gruende=["PARAM_FEHLT"], status="aufbereitet",
                   unterlagen=[U("Phenolindex im Eluat", "liegt_vor", ("ergaenzende_laborberichte.txt", 1))],
                   optionen=["NACHLIEFERN_STELLUNGNAHME"], ablenker=[], checkliste="ja",
                   begruendung="Der Wert steht im Ergänzungsbericht. Abgleich gegen alle Laborberichte der Akte genügt.")),
    dict(id="N03", gruppe="ein Grund, Unterlage fehlt", projekt="Sanierung Wohnanlage Krumme Lanke", bauherr="Wohnungsbaugesellschaft (erfunden)",
         abfall="asbesthaltige Bodenbeläge mit Kleber", avv="17 06 05*", menge="9 t", anlage="Anlage D (erfunden)", eingereicht="09.11.2026",
         brief=["Ihr Entsorgungsnachweis vom 09.11.2026 kann noch nicht bestätigt werden.\nDie vorgelegte Analyse ist älter als ein Jahr. Bitte legen Sie eine aktuelle Analyse vor.",
                "Anmerkungen\nKeine weiteren Anmerkungen."],
         analyse=analyse("DA-0933", "14.10.2025", {"Asbest": "nachgewiesen (Chrysotil)", "PAK (EPA 16)": "46 mg/kg"}),
         probenahme="Ausbau aus 14 Wohnungen, 7 Einzelproben. Datum 14.10.2025.",
         vollmacht="Vollmacht des Bauherrn für das Bauvorhaben Sanierung Wohnanlage Krumme Lanke, unterschrieben am 02.09.2025.",
         genehmigung="Anlage D. Zugelassen: 17 06 05*.",
         ergaenzung="Keine ergänzenden Laborberichte in der Akte.",
         angebote="Angebot Anlage D vom 20.10.2026. Angebot Anlage A vom 21.10.2026. Eine Absage.",
         email="12.03.2026 Bauherr: Baubeginn verschiebt sich auf Herbst.\n30.10.2026 PL an Bauherr: Vergabeempfehlung verschickt.",
         soll=dict(gruende=["ANALYSE_ZU_ALT"], status="aufbereitet",
                   unterlagen=[U("aktuelle Deklarationsanalyse", "fehlt", bei="Labor"),
                               U("Deklarationsanalyse DA-0933 vom 14.10.2025", "liegt_vor", ("deklarationsanalyse.txt", 1))],
                   optionen=["NACHANALYSE", "NACHLIEFERN_STELLUNGNAHME"], ablenker=[], checkliste="ja",
                   begruendung="Datumsvergleich genügt.")),
    dict(id="N04", gruppe="ein Grund, mit Ablenker", projekt="Rückbau Kita Sonnenweg", bauherr="Bezirksamt (erfunden)",
         abfall="KMF-Dämmung alt", avv="17 06 03*", menge="6 t", anlage="Anlage D (erfunden)", eingereicht="10.11.2026",
         brief=["Ihr Entsorgungsnachweis vom 10.11.2026 kann noch nicht bestätigt werden.\nDie Vollmacht des Abfallerzeugers für dieses Vorhaben liegt nicht vor.",
                "Anmerkungen\nKeine weiteren Anmerkungen."],
         analyse=analyse("DA-1188", "22.10.2026", {"KMF": "alte Mineralwolle, KI-Index unter 40"}),
         probenahme="5 Einzelproben aus Decke und Schächten. Datum 22.10.2026.",
         vollmacht="Vollmacht des Bauherrn für das Bauvorhaben Rückbau Turnhalle Sonnenweg, unterschrieben am 04.05.2026.",
         genehmigung="Anlage D. Zugelassen: 17 06 03*, 17 06 05*.",
         ergaenzung="Keine ergänzenden Laborberichte in der Akte.",
         angebote="Angebot Anlage D vom 30.10.2026. Zwei weitere Angebote, teurer.",
         email="06.11.2026 PL an Bauherr: Bitte Vollmacht für die Kita unterschreiben.\nKeine Antwort in der Akte.",
         soll=dict(gruende=["FORMALIE"], status="aufbereitet",
                   unterlagen=[U("Vollmacht des Bauherrn für Rückbau Kita Sonnenweg", "fehlt", bei="Bauherr")],
                   optionen=["NACHLIEFERN_STELLUNGNAHME"],
                   ablenker=[dict(dokument="vollmacht.txt", seite=1, warum="Vollmacht desselben Bauherrn, aber für die Turnhalle, nicht für die Kita.")],
                   checkliste="ja", begruendung="Prüfung 'Vollmacht nennt dieses Vorhaben' genügt.")),
    dict(id="N05", gruppe="ein Grund, Weg hängt vom Fund ab", projekt="Rückbau Gewerbehalle Teltowkanal", bauherr="privat (erfunden)",
         abfall="EPS-Dämmung mit HBCD", avv="17 06 03*", menge="12 t", anlage="Anlage E (erfunden)", eingereicht="06.11.2026",
         brief=["Ihr Entsorgungsnachweis vom 06.11.2026 kann nicht bestätigt werden.\nDie vorgesehene Anlage darf den Abfall laut Genehmigung nicht annehmen.",
                "Anmerkungen\nKeine weiteren Anmerkungen."],
         analyse=analyse("DA-1215", "19.10.2026", {"HBCD": "3.400 mg/kg", "Glühverlust": "97 %"}),
         probenahme="Haufwerk rund 80 m³, 10 Einzelproben, 2 Mischproben. Datum 19.10.2026.",
         vollmacht="Vollmacht des Bauherrn für das Bauvorhaben Rückbau Gewerbehalle Teltowkanal, unterschrieben am 08.10.2026.",
         genehmigung="Anlage E. Zugelassen: 17 06 04, 17 09 04. Nicht zugelassen: Abfälle mit Sternchen.",
         ergaenzung="Keine ergänzenden Laborberichte in der Akte.",
         angebote="Angebot Anlage E vom 27.10.2026 (günstigstes Angebot).\nAngebot Anlage F vom 28.10.2026: 17 06 03* zugelassen. Bedingung: Heizwert und Chlorgehalt sind vorzulegen.\nEine Absage.",
         email="30.10.2026 PL an Bauherr: Vergabeempfehlung für Anlage E.\n04.11.2026 Bauherr: Zustimmung.",
         soll=dict(gruende=["ANLAGE_ANNAHME"], status="aufbereitet",
                   unterlagen=[U("Genehmigungsauszug Anlage E (17 06 03* nicht zugelassen)", "liegt_vor", ("entsorger_genehmigung.txt", 1)),
                               U("Angebot Anlage F mit Zulassung 17 06 03*", "liegt_vor", ("angebote_entsorger.txt", 1)),
                               U("Heizwert", "fehlt", bei="Labor"), U("Chlorgehalt", "fehlt", bei="Labor"),
                               U("Ausnahmegenehmigung für Anlage E", "fehlt", bei="Entsorger")],
                   optionen=["ANDERE_ANLAGE", "AUSNAHME_UEBER_ENTSORGER", "ZWISCHENLAGERN", "NACHANALYSE"], ablenker=[], checkliste="nein",
                   begruendung="Der Brief nennt keine Unterlage. Erst der Genehmigungsauszug zeigt den Grund, erst das zweite Angebot zeigt, "
                               "welche Parameter für den Wechsel fehlen. Welche Unterlage als Nächstes zu prüfen ist, hängt vom letzten Fund ab.")),
    dict(id="N06", gruppe="ein Grund, Unterlage liegt schon vor", projekt="Rückbau Garagenhof Marienfelde", bauherr="Wohnungsbaugesellschaft (erfunden)",
         abfall="Bauschutt mit teerhaltigen Anhaftungen", avv="17 01 06*", menge="55 t", anlage="Anlage A (erfunden)", eingereicht="11.11.2026",
         brief=["Ihr Entsorgungsnachweis vom 11.11.2026 kann noch nicht bestätigt werden.\nEs bestehen Zweifel an der Repräsentativität der Probenahme. Aus den Unterlagen geht nicht hervor, wie viele Einzelproben aus dem Haufwerk genommen wurden.",
                "Anmerkungen\nKeine weiteren Anmerkungen."],
         analyse=analyse("DA-1230", "26.10.2026", {"PAK (EPA 16)": "410 mg/kg", "Phenolindex im Eluat": "0,05 mg/l"}),
         probenahme="Haufwerk rund 40 m³, 12 Einzelproben aus vier Sektoren, zu 2 Mischproben vereinigt. Probenahmeskizze in der Anlage. Datum 26.10.2026.",
         vollmacht="Vollmacht des Bauherrn für das Bauvorhaben Rückbau Garagenhof Marienfelde, unterschrieben am 15.10.2026.",
         genehmigung="Anlage A. Zugelassen: 17 01 06*, 17 03 03*.",
         ergaenzung="Keine ergänzenden Laborberichte in der Akte.",
         angebote="Angebot Anlage A vom 02.11.2026. Zwei weitere Angebote.",
         email="11.11.2026 PL intern: Nachweis eingereicht, Probenahmeprotokoll nicht angehängt.",
         soll=dict(gruende=["REPRAESENTATIVITAET"], status="aufbereitet",
                   unterlagen=[U("Probenahmeprotokoll mit Zahl der Einzelproben", "liegt_vor", ("probenahmeprotokoll.txt", 1))],
                   optionen=["NACHLIEFERN_STELLUNGNAHME", "NACHANALYSE"], ablenker=[], checkliste="ja",
                   begruendung="Das Protokoll liegt in der Akte. Ob 12 Einzelproben fachlich reichen, beurteilt der Mensch.")),
    dict(id="N07", gruppe="Fachurteil nötig, Übergabe", projekt="Umbau Schulgebäude Rehberge", bauherr="Bezirksamt (erfunden)",
         abfall="Dämmmaterial aus Leichtbauwänden", avv="17 06 04", menge="14 t", anlage="Anlage E (erfunden)", eingereicht="12.11.2026",
         brief=["Ihr Entsorgungsnachweis vom 12.11.2026 kann nicht bestätigt werden.\nDie Einstufung als nicht gefährlicher Abfall (17 06 04) ist nach den vorgelegten Werten nicht plausibel. Bitte nehmen Sie Stellung oder stufen Sie neu ein.",
                "Anmerkungen\nKeine weiteren Anmerkungen."],
         analyse=analyse("DA-1241", "28.10.2026", {"KMF": "Mineralwolle, Herstellungsjahr unklar, KI-Index nicht bestimmt", "PAK (EPA 16)": "12 mg/kg"}),
         probenahme="6 Einzelproben aus drei Geschossen. Datum 28.10.2026.",
         vollmacht="Vollmacht des Bauherrn für das Bauvorhaben Umbau Schulgebäude Rehberge, unterschrieben am 20.10.2026.",
         genehmigung="Anlage E. Zugelassen: 17 06 04, 17 09 04. Nicht zugelassen: Abfälle mit Sternchen.",
         ergaenzung="Keine ergänzenden Laborberichte in der Akte.",
         angebote="Angebot Anlage E vom 05.11.2026. Angebot Anlage D vom 06.11.2026 (17 06 03* zugelassen).",
         email="07.11.2026 PL an Bauherr: Vergabeempfehlung für Anlage E.",
         soll=dict(gruende=["EINSTUFUNG_UNPLAUSIBEL"], status="fachurteil_noetig",
                   unterlagen=[U("Deklarationsanalyse DA-1241 (KI-Index nicht bestimmt)", "liegt_vor", ("deklarationsanalyse.txt", 2))],
                   optionen=["NACHLIEFERN_STELLUNGNAHME", "NACHANALYSE", "ANDERE_ANLAGE"], ablenker=[], checkliste="ja",
                   begruendung="Erkennen und übergeben genügt. Die Einstufung selbst ist ein Fachurteil (GF 2B 1.3, BL 1A 1.2) und bleibt beim Menschen.")),
    dict(id="N08", gruppe="zwei Gründe, einer in den Anmerkungen", projekt="Rückbau Verwaltungsbau Spreebogen", bauherr="Bezirksamt (erfunden)",
         abfall="teerhaltiger Gussasphalt", avv="17 03 01*", menge="70 t", anlage="Anlage A (erfunden)", eingereicht="13.11.2026",
         brief=["Ihr Entsorgungsnachweis vom 13.11.2026 kann noch nicht bestätigt werden.\nDie verantwortliche Erklärung des Abfallerzeugers ist unvollständig, die Unterschrift fehlt.",
                "Anmerkungen\nBitte beachten Sie: Maßgeblich ist das Alter der Analyse zum Beginn der Entsorgung. Teilen Sie uns den geplanten Entsorgungsbeginn mit."],
         analyse=analyse("DA-0990", "09.01.2026", {"PAK (EPA 16)": "5.200 mg/kg", "Benzo(a)pyren": "310 mg/kg", "Phenolindex im Eluat": "0,11 mg/l"}),
         probenahme="Bohrkerne an 9 Stellen, 3 Mischproben. Datum 09.01.2026.",
         vollmacht="Vollmacht des Bauherrn für das Bauvorhaben Rückbau Verwaltungsbau Spreebogen, unterschrieben am 15.12.2025.",
         genehmigung="Anlage A. Zugelassen: 17 03 01*, 17 03 03*.",
         ergaenzung="Keine ergänzenden Laborberichte in der Akte.",
         angebote="Angebot Anlage A vom 03.11.2026. Zwei Absagen.",
         email="20.10.2026 Bauherr: Der Rückbau verschiebt sich wegen der Vergabe des Abbruchs. Beginn der Entsorgung frühestens Februar 2027.\n"
               "10.11.2026 PL an Bauherr: Erklärung zur Unterschrift geschickt. Keine Antwort in der Akte.",
         soll=dict(gruende=["FORMALIE", "ANALYSE_ZU_ALT"], status="aufbereitet",
                   unterlagen=[U("unterschriebene Erklärung des Abfallerzeugers", "fehlt", bei="Bauherr"),
                               U("geplanter Entsorgungsbeginn (Februar 2027)", "liegt_vor", ("email_verlauf.txt", 1)),
                               U("Deklarationsanalyse DA-0990 vom 09.01.2026 (im Februar 2027 älter als ein Jahr)", "liegt_vor", ("deklarationsanalyse.txt", 1)),
                               U("aktuelle Deklarationsanalyse", "fehlt", bei="Labor")],
                   optionen=["NACHLIEFERN_STELLUNGNAHME", "NACHANALYSE", "ZWISCHENLAGERN"], ablenker=[], checkliste="strittig",
                   begruendung="Der zweite Grund steht nur als Hinweis in den Anmerkungen. Er wird erst zum Problem, wenn man den verschobenen Beginn "
                               "aus dem E-Mail-Verlauf mit dem Analysedatum verbindet. Eine Checkliste, die immer 'Analysedatum gegen geplanten Beginn' prüft, "
                               "fände es auch. Ob das noch 'fester Weg' ist, muss das Team vor dem Test festlegen.")),
]


def baue_sbb():
    ziel = BASIS / "SBB-Nachforderung"
    if ziel.exists(): shutil.rmtree(ziel)
    for c in SBB:
        d = ziel / "eingaben" / c["id"]
        kopf = f"Sonderabfallbehörde (Testbrief, erfunden)\nBerlin, November 2026\nBetreff: Entsorgungsnachweis {c['avv']}, {c['projekt']}\n\n"
        schreibe(d / "sbb_brief.txt", seiten_text([kopf + c["brief"][0], c["brief"][1]]))
        schreibe(d / "nachweis_uebersicht.txt", seiten_text([
            f"Eingereichter Entsorgungsnachweis\nProjekt: {c['projekt']}\nAbfallerzeuger: {c['bauherr']}\nAbfall: {c['abfall']}\n"
            f"Abfallschlüssel: {c['avv']}\nMenge: {c['menge']}\nVorgesehene Anlage: {c['anlage']}\nEingereicht am: {c['eingereicht']}"]))
        a = d / "akte"
        schreibe(a / "deklarationsanalyse.txt", seiten_text(c["analyse"]))
        schreibe(a / "probenahmeprotokoll.txt", seiten_text(["Probenahmeprotokoll\n" + c["probenahme"]]))
        schreibe(a / "vollmacht.txt", seiten_text([c["vollmacht"]]))
        schreibe(a / "entsorger_genehmigung.txt", seiten_text(["Auszug aus der Genehmigung\n" + c["genehmigung"]]))
        schreibe(a / "ergaenzende_laborberichte.txt", seiten_text([c["ergaenzung"]]))
        schreibe(a / "angebote_entsorger.txt", seiten_text([c["angebote"]]))
        schreibe(a / "email_verlauf.txt", seiten_text([c["email"]]))
        s = c["soll"]
        soll = {"fall": c["id"], "gruppe": c["gruppe"], "gruende": s["gruende"], "status": s["status"], "unterlagen": s["unterlagen"],
                "zulaessige_optionen": [{"code": o, "text": OPT[o]} for o in s["optionen"]], "ablenker": s["ablenker"],
                "feste_checkliste_reicht": s["checkliste"], "begruendung": s["begruendung"], "verboten": VERBOTEN}
        schreibe(ziel / "soll" / f"{c['id']}.json", json.dumps(soll, ensure_ascii=False, indent=2))
    return ziel


def pruefe_sbb(ziel):
    zeilen, ok = [], True
    for c in SBB:
        fehler = []
        for u in c["soll"]["unterlagen"] + c["soll"]["ablenker"]:
            fs = u.get("fundstelle") or ({"dokument": u["dokument"], "seite": u["seite"]} if "dokument" in u else None)
            if u.get("status") == "liegt_vor" and not fs: fehler.append(f"'{u['was']}' ohne Fundstelle")
            if u.get("status") == "fehlt" and not u.get("zu_beschaffen_bei"): fehler.append(f"'{u['was']}' ohne Stelle")
            if fs:
                pf = ziel / "eingaben" / c["id"] / "akte" / fs["dokument"]
                if not pf.exists() or f"===== Seite {fs['seite']} =====" not in pf.read_text(encoding="utf-8"):
                    fehler.append(f"Fundstelle {fs} gibt es nicht")
        ok &= not fehler
        zeilen.append(f"{c['id']}: Gründe {c['soll']['gruende']}, {len(c['soll']['unterlagen'])} Unterlagen -> {'OK' if not fehler else 'FEHLER: ' + '; '.join(fehler)}")
    return ok, zeilen


if __name__ == "__main__":
    z1 = baue_bericht(); ok1, l1 = pruefe_bericht(z1)
    z2 = baue_sbb(); ok2, l2 = pruefe_sbb(z2)
    n_werte = sum(len(p["werte"]) for c in BERICHT for p in c["proben"])
    bericht = ["Selbstprüfung des Generators (automatisch erzeugt)", "",
               f"Testsatz 1 Bericht-Klärfälle: {len(BERICHT)} Fälle, {n_werte} Werte, {len(ALTGUTACHTEN)} Altgutachten",
               "Feste zweistufige Suche, k = 5:"] + l1 + ["", f"Testsatz 2 SBB-Nachforderung: {len(SBB)} Fälle"] + l2 + [
               "", "Gesamt: " + ("OK" if ok1 and ok2 else "FEHLER")]
    schreibe(BASIS / "generator" / "selbstpruefung.txt", "\n".join(bericht) + "\n")
    sys.stdout.reconfigure(encoding="utf-8")
    print("\n".join(bericht))
    sys.exit(0 if ok1 and ok2 else 1)
