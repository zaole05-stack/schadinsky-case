"""Baut aus Flos echtem Output (flo_2026-0043.json) Eingänge für den Anwendungstest des Workflows
"Jassin – Grenzwerte ermitteln und vergleichen". Jeder Eingang ist genau das, was Flos Workflow schicken würde.
Der Workflow selbst bekommt keine Testknoten: Die Eingänge werden von außen an "Aufruf aus Flos Workflow" gegeben.

Aufruf (aus dem Ordner PoC/n8n/anwendungstest):  python eingaenge_bauen.py
Ergebnis: eingaenge/A01_….json usw. und erwartung.json (was herauskommen soll).
"""
import copy, json
from pathlib import Path

HIER = Path(__file__).resolve().parent
FLO = json.loads((HIER / "flo_2026-0043.json").read_text(encoding="utf-8"))[0]
AUS = HIER / "eingaenge"
NORMAL = {"baubeginn_vor_1993": "nein", "massnahme": "abbruch", "vornutzung": ["keine"], "asbest_erkundung": "ja_geordnet",
          "sichtbare_asbestteile": "nein", "zielanlage_land": "BE", "entsorgungsweg": "deponie", "bauwerksart": "gebaeude",
          "nutzung": "buero_gewerbe", "entsorgung_datum": "2026-12-10"}
POTSDAM = "Am Kanal 5, 14467 Potsdam"


def huelle(nr, zweck="deklaration", merkmale=None):
    """Flos Paket als neues Testprojekt ANW-<nr>, alle Messungen mit dem gewünschten Zweck."""
    h = copy.deepcopy(FLO)
    h["projekt_id"] = f"ANW-{nr}"
    for teil in [h["auftrag"], *h["proben"], *h["laborauftraege"], *h["messungen"]]:
        teil["projekt_id"] = h["projekt_id"]
    for x in [*h["proben"], *h["messungen"]]:
        x["zweck"] = zweck
    if merkmale is not None:
        h["merkmale"] = merkmale
    return h


def messung(h, probe):
    return next(m for m in h["messungen"] if m["probe"] == probe)


def setze(m, **felder):
    """Laborwert ändern. Nicht-Asbest: asbest_befund leeren, damit nichts Altes mitläuft."""
    m.update(felder)
    if "wert_roh" in felder:
        m["ergebnis_roh"] = felder["wert_roh"]
    if m.get("parameter") != "Asbest":
        m["asbest_befund"] = ""; m["faserart"] = ""; m["gehaltsklasse"] = ""


faelle = {}

# A01: Flos Original, unverändert (Zweck Kataster)
a = copy.deepcopy(FLO)
faelle["A01_flo_original_kataster"] = (a, "Kataster hat keine Grenzwerte: alle 6 Prüfung erforderlich, Grund „kein Grenzwert“")

# A02: Deklaration mit vollständigen Merkmalen (der Normalfall)
faelle["A02_deklaration_vollstaendig"] = (huelle("A02", merkmale=NORMAL),
    "2 Befund (P-031 Vinylplatte, P-033 Dichtschnur), 4 Kein Befund, alle vollständig")

# A03: Deklaration, aber Flo liefert keine Merkmale
faelle["A03_deklaration_ohne_merkmale"] = (huelle("A03"),
    "Merkmale fehlen: Bewertung wo nötig Prüfung erforderlich mit Klärungsfrage, Status klaerung")

# A04: Parallelprobe widerspricht sich (P-035 positiv, P-034 negativ)
h = huelle("A04", merkmale=NORMAL)
setze(messung(h, "P-035"), wert_roh="nachgewiesen (Chrysotil)", wert_art="positiv", asbest_befund="nachgewiesen", faserart="Chrysotil")
faelle["A04_parallelprobe_widerspruch"] = (h, "P-034 und P-035 beide Prüfung erforderlich, Warnung PARALLELPROBE")

# A05: Zahlenwerte statt Asbest (PAK, PCB), auch < BG und unlesbar
h = huelle("A05", merkmale=NORMAL)
setze(messung(h, "P-030"), parameter="PAK (EPA 16)", wert_roh="12,4", einheit="mg/kg", wert_art="zahl", material="Putz")
setze(messung(h, "P-031"), parameter="PAK (EPA 16)", wert_roh="22", einheit="mg/kg", wert_art="zahl", material="Putz")
setze(messung(h, "P-032"), parameter="PAK (EPA 16)", wert_roh="4.800", einheit="mg/kg", wert_art="zahl", material="Parkettkleber")
setze(messung(h, "P-033"), parameter="PCB (Summe 6)", wert_roh="86", einheit="mg/kg", wert_art="zahl", material="Fugenmasse")
setze(messung(h, "P-034"), parameter="PCB (Summe 6)", wert_roh="< 0,5", einheit="mg/kg", wert_art="kleiner_bg", material="Fugenmasse")
setze(messung(h, "P-035"), parameter="PCB (Summe 6)", wert_roh="siehe Anlage", einheit="mg/kg", wert_art="unlesbar", material="Fugenmasse", parallelprobe_zu="")
faelle["A05_zahlenwerte_pak_pcb"] = (h, "P-030 Kein Befund, P-031 Befund, P-032 Befund, P-033 Befund, P-034 Kein Befund, P-035 Prüfung erforderlich (unlesbar)")

# A06: Brandenburg (Potsdam): andere Landesregeln und Fallregeln
h = huelle("A06", merkmale={**NORMAL, "zielanlage_land": "BB"})
for m in h["messungen"]:
    m["objekt_adresse"] = POTSDAM; m["bundesland"] = "BB"
h["auftrag"]["objekt_adresse"] = POTSDAM; h["auftrag"]["bundesland"] = "BB"
setze(messung(h, "P-030"), wert_roh="Spuren", wert_art="spuren", asbest_befund="spuren")
faelle["A06_brandenburg_spuren"] = (h, "Land BB erkannt. P-030 „Spuren“ bei geordnetem Rückbau: Fallregel F02 (Kein Befund). Übrige wie A02")

# A07: Fallregeln und Warnsignale (Tankstelle, Brandspuren, alte Analyse, POP)
h = huelle("A07", merkmale={**NORMAL, "vornutzung": ["tankstelle"]})
setze(messung(h, "P-030"), parameter="PAK (EPA 16)", wert_roh="12,4", einheit="mg/kg", wert_art="zahl", material="Putz")
setze(messung(h, "P-031"), parameter="PAK (EPA 16)", wert_roh="12,4", einheit="mg/kg", wert_art="zahl", material="Putz",
      lage="Brandspuren an der Wand")
setze(messung(h, "P-032"), parameter="HBCD", wert_roh="800", einheit="mg/kg", wert_art="zahl", material="EPS")
messung(h, "P-033")["analyse_datum"] = "2025-06-01"
faelle["A07_fallregeln_warnsignale"] = (h, "P-030/P-031 Prüfung erforderlich (F06 Tankstelle), P-031 zusätzlich Warnung STICHWORT, "
    "P-032 HBCD Kein Befund + POP-Hinweis, P-033 Warnung ANALYSE_ALT")

# A08: Stoff fehlt in der Regeltabelle -> Recherche-Agent (PCP) und ein Stoff, den es nicht gibt
h = huelle("A08", merkmale=NORMAL)
setze(messung(h, "P-030"), parameter="Pentachlorphenol (PCP)", wert_roh="12", einheit="mg/kg", wert_art="zahl", material="Parkettkleber")
setze(messung(h, "P-032"), parameter="Xylomethan-Q", wert_roh="5", einheit="mg/kg", wert_art="zahl", material="Putz")
faelle["A08_agent_unbekannter_stoff"] = (h, "2 Lücken an den Agenten. PCP: Vorschlag mit Quelle, bleibt Prüfung erforderlich, Kandidat „agent“. "
    "Xylomethan-Q: nichts gefunden, Kandidat „luecke“. Übrige 4 wie A02")

# A09/A10: Korrekturen der PL (über Elouans Oberfläche). A09 bezieht sich auf P-030 aus dem Ergebnis von A02.
a02_p030 = {"probe": "P-030", "parameter": "Asbest", "ergebnis_roh": "nicht nachgewiesen", "einheit": "-", "Material": "Kalkzementputz",
            "Bauteil": "Wand", "projekt_id": "ANW-A02", "bewertung": "Kein Befund", "merkmale": NORMAL,
            "grenzwert_fall": {"bundesland": "BE", "zweck": "abfall", "materialklasse": "mineralisch", "abfallart": "Bauschutt"}}
faelle["A09_korrektur_gueltig"] = ({"aktion": "korrektur", "projekt_id": "ANW-A02", "person": "PL (Anwendungstest)", "messung": a02_p030,
    "bewertung_neu": "Befund", "grund": "Putz lag direkt an asbesthaltiger Spachtelmasse, die Kontaktschicht wurde nicht untersucht. Nachbeprobung nötig.",
    "quelle": "Erfahrung", "geltung": "projekt", "merkmale_relevant": []},
    "ok: true, Kandidat „korrektur“ (offen, Geltung projekt) in gw_kandidaten")
faelle["A10_korrektur_ungueltig"] = ({"aktion": "korrektur", "messung": {"parameter": "Asbest", "ergebnis_roh": "nicht nachgewiesen"},
    "bewertung_neu": "befund", "grund": "falsch"}, "ok: false mit 4 Fehlern, nichts gespeichert")

# A11–A13: Lernen prüfen, nachdem Blanco die Kandidaten aus A08 und A09 „nur für dieses Projekt“ bestätigt hat
faelle["A11_lernen_korrektur"] = (huelle("A02", merkmale=NORMAL),
    "Wie A02, aber P-030 jetzt Prüfung erforderlich durch die gelernte Fallregel E-<Kandidat> (H5). Kein FALL_NEU mehr")
h = huelle("A08", merkmale=NORMAL)
setze(messung(h, "P-030"), parameter="Pentachlorphenol (PCP)", wert_roh="12", einheit="mg/kg", wert_art="zahl", material="Parkettkleber")
faelle["A12_lernen_agentwert"] = (h, "PCP jetzt mit gelerntem Grenzwert 2.500 mg/kg: Kein Befund, ohne Agent-Aufruf")
faelle["A13_anderes_projekt"] = (huelle("A13", merkmale=NORMAL),
    "Wie A02: Die Korrektur galt nur für ANW-A02, hier bleibt P-030 Kein Befund")

# A14/A15: Korrektur über das Formular "PL meldet Korrektur" (Startknoten "PL meldet Korrektur"), seit 15.12. ohne Elouan
pl = {"Ihr Name": "PL (Anwendungstest)", "Projektnummer": "ANW-C01", "Probe": "P-030", "Parameter": "Asbest", "Material": "Kalkzementputz",
      "Messwert laut Labor": "nicht nachgewiesen", "Einheit": "-", "Bundesland": "Berlin", "Materialklasse": "mineralisch",
      "Bewertung im Entwurf": "Kein Befund", "Richtige Bewertung": "Befund",
      "Begründung": "Putz lag direkt an asbesthaltiger Spachtelmasse, Kontaktschicht nicht untersucht.", "Gilt für": "Nur dieses Projekt",
      "Neuer Grenzwert in mg/kg (optional)": "", "Fundstelle (Pflicht bei neuem Grenzwert)": ""}
faelle["A14_pl_formular_gueltig"] = ([pl], "Kandidat gespeichert, Abschlussseite „Korrektur gespeichert“, Mail an Blanco vorbereitet")
faelle["A15_pl_formular_unvollstaendig"] = ([{**pl, "Projektnummer": "ANW-C02", "Begründung": "falsch", "Neuer Grenzwert in mg/kg (optional)": 50}],
    "Nicht gespeichert, Abschlussseite nennt: Begründung zu kurz, Grenzwert ohne Fundstelle")

AUS.mkdir(exist_ok=True)
for alt in AUS.glob("*.json"):
    alt.unlink()
erwartung = {}
for name, (paket, soll) in faelle.items():
    (AUS / f"{name}.json").write_text(json.dumps(paket if isinstance(paket, list) else [paket], ensure_ascii=False, indent=2), encoding="utf-8")
    erwartung[name] = soll
(HIER / "erwartung.json").write_text(json.dumps(erwartung, ensure_ascii=False, indent=2), encoding="utf-8")
print("\n".join(f"{k}: {v}" for k, v in erwartung.items()))
