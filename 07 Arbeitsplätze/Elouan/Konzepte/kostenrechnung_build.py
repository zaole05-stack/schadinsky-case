"""Baut 'Kostenrechnung Team-Workflow.xlsx' (Stand 15.12.2026).

Aufruf: python3 kostenrechnung_build.py <ziel.xlsx>
Alle Ergebnisse sind Formeln. Blaue Zahlen sind Eingaben, gelb = Annahme mit großer Wirkung.
Fälle: vorsichtig / mittel / günstig. Kostenblöcke zweimal: mit CFO-Werten (Obergrenzen und
Richtwert) und mit unserer eigenen Schätzung.
"""
import sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side

OUT = sys.argv[1]
wb = Workbook()
F = "Arial"
BLUE = Font(name=F, color="0000FF")
BLK = Font(name=F)
GRN = Font(name=F, color="008000")
BOLD = Font(name=F, bold=True)
H1 = Font(name=F, bold=True, size=14)
H2 = Font(name=F, bold=True, size=12)
HDR = Font(name=F, bold=True, color="FFFFFF")
HFILL = PatternFill("solid", fgColor="1F3864")
SEC = PatternFill("solid", fgColor="D9E1F2")
YEL = PatternFill("solid", fgColor="FFFF00")
SUM = PatternFill("solid", fgColor="DDEBF7")
EUR0 = '#,##0 "€";-#,##0 "€";"–"'
EUR2 = '#,##0.00 "€";-#,##0.00 "€";"–"'
EUR4 = '#,##0.0000 "€";-#,##0.0000 "€";"–"'
USD = '#,##0.00 "$";-#,##0.00 "$";"–"'
USD3 = '#,##0.000 "$";-#,##0.000 "$";"–"'
NUM0 = '#,##0;-#,##0;"–"'
NUM1 = '#,##0.0;-#,##0.0;"–"'
NUM2 = '#,##0.00;-#,##0.00;"–"'
PCT = '0.0%;-0.0%;"–"'
HRS = '#,##0.00" h";-#,##0.00" h";"–"'
HRS0 = '#,##0" h";-#,##0" h";"–"'
MON = '0.0" Mon.";-0.0" Mon.";"–"'
CASES = ["vorsichtig", "mittel", "günstig"]
CC = ["C", "D", "E"]


def header(ws, row, labels, widths):
    for i, l in enumerate(labels, 1):
        c = ws.cell(row=row, column=i, value=l)
        c.font, c.fill = HDR, HFILL
    for i, w in enumerate(widths, 1):
        ws.column_dimensions[chr(64 + i)].width = w


def section(ws, row, text, ncol):
    for i in range(1, ncol + 1):
        ws.cell(row=row, column=i).fill = SEC
    ws.cell(row=row, column=1, value=text).font = BOLD


# ------------------------------------------------------------------ Legende
lg = wb.active
lg.title = "Legende"
lg["A1"] = "Kostenrechnung Team-Workflow (PoC Teilgutachten Asbest, Berlin) – Stand 15.12.2026"
lg["A1"].font = H1
rows = [
    ("Zweck", "Was der Team-Workflow (Ole Labor-Eingang → Flo/Jassin/Carlo Gutachtenentwurf, n8n) einbringt und kostet, gegen die Vorgaben der CFO. Auftragsschritt 3: PoC betriebswirtschaftlich prüfen."),
    ("Rechenweg", "Freie PL-Stunden (Blatt Ersparnis) → davon verkauft (60–70 %, höchstens Deckel) → × 72 € Deckungsbeitrag = Nutzen → minus laufende Kosten L = Überschuss → Einführung I ÷ Überschuss je Monat = Payback (Blatt Ergebnis)."),
    ("Fälle", "vorsichtig / mittel / günstig. Jeder Fall nimmt die Annahmen am jeweiligen Ende der Spanne. 'mittel' ist unsere Schätzung."),
    ("Zwei Kostensichten", "CFO-Werte = wo die CFO nur eine Obergrenze oder einen Richtwert nennt, rechnen wir mit dieser Zahl: 200 Pilotstunden (CFO 1B 3.4d), externe Betreuung 3.000 € (CFO 2B 1.4), Schulung 5.000 € (CFO 2B 1.4). Eigene Schätzung = was unser Workflow nach unserer Annahme wirklich braucht (Blatt Eingaben, Kennung A)."),
    ("Was nicht drin ist", "Der volle externe Pilotrahmen von 10.000 € (CFO 1A 1.1) ist eine Obergrenze, kein Preis. Gerechnet sind nur bekannte externe Posten (Datenschutz, Werkzeuge). Die 'rund 22.000 € Einführung' der CFO (CFO 1B 3.4b) stehen nur als Vergleichszeile. Nicht beziffert: Umzug der Projektordner nach SharePoint, Zustimmung der Auftraggeber, Ausbau auf weitere Parameter."),
    ("Blaue Zahl", "Eingabe. Nur hier ändern. Gelb hinterlegt = Annahme mit großer Wirkung, im Pilot zu messen."),
    ("Schwarze Zahl", "Formel. Nicht überschreiben."),
    ("Grüne Zahl", "Verweis auf ein anderes Blatt."),
    ("Kennung", "G = genannt (Interview-Code) · E = errechnet · A = Annahme des Teams (interpretiert, nicht belegt) · C = Herstellerangabe (Listenpreis)."),
    ("Pilotnutzen", "Zählt nicht. Der Payback beginnt mit dem Dauerbetrieb (CFO 1B 3.4a)."),
    ("Quellen", "Interviews: 03 Interviews/Iteration 1 und 3/Volltext. Preise: Recherche Preise je Modell (EU-Hosting), Abruf 12.12.2026; Mistral Large 4 und n8n nachgeprüft 15.12.2026. Tokenmenge: Oles Durchlauftest (07 Arbeitsplätze/Ole/…/Durchlauftest/auswertung). Herleitung: Notiz 'Kostenrechnung Team-Workflow'."),
    ("Neu berechnen", "Die Datei wird beim Öffnen in Excel berechnet."),
]
for i, (a, b) in enumerate(rows, 3):
    lg.cell(row=i, column=1, value=a).font = BOLD
    lg.cell(row=i, column=2, value=b)
lg.column_dimensions["A"].width = 20
lg.column_dimensions["B"].width = 120

# ------------------------------------------------------------------ Eingaben
en = wb.create_sheet("Eingaben")
en["A1"] = "Eingaben: offizielle Werte von Schadinsky (G) und interpretierte Werte (A)"
en["A1"].font = H1
header(en, 3, ["Größe", "Einheit", "vorsichtig", "mittel", "günstig", "Kennung", "Quelle / Begründung"],
       [52, 16, 13, 13, 13, 10, 90])
E = {}
r = 4


def inp(key, label, unit, vals, ken, src, key_ass=False, fmt=None):
    global r
    E[key] = r
    en.cell(row=r, column=1, value=label)
    en.cell(row=r, column=2, value=unit)
    for col, v in zip(CC, vals):
        c = en[f"{col}{r}"]
        c.value = v
        c.font = BLUE
        c.number_format = fmt or (PCT if unit == "Anteil" else (NUM2 if isinstance(v, float) else NUM0))
        if key_ass:
            c.fill = YEL
    en.cell(row=r, column=6, value=ken)
    en.cell(row=r, column=7, value=src)
    r += 1


def sec(text):
    global r
    r += 1
    section(en, r, text, 7)
    r += 1


sec("1  Offizielle Werte von Schadinsky (G)")
inp("N", "Standardberichte pro Jahr", "Stück", [320, 320, 320], "G", "CFO 1B 3.1: rund 320, ± 10 %; 'Für Ihre Hochrechnung nehmen Sie bitte diese Zahl'")
inp("h", "PL-Stunden je Standardbericht, inkl. Korrektur", "h", [7.5, 7.75, 8], "G", "BL 1B 3.2c: 7,5–8 h, darin 0,5–1 h Korrektur; Blancos Prüfung 20–30 min kommt obendrauf")
inp("q", "Anteil verkaufter freier Stunden", "Anteil", [0.6, 0.65, 0.7], "G", "CFO 1B 3.4b: '60 bis 70 % sind realistisch'")
inp("vs", "Verrechnungssatz PL", "€/h", [90, 90, 90], "G", "CFO 1B 3.4b (Spanne 85–95 €, GF 1B 1.8a, CFO 1A 1.4)", fmt=EUR0)
inp("dbq", "Deckungsbeitrag nach Fremdkosten (vor allem Labore)", "Anteil", [0.8, 0.8, 0.8], "G", "CFO 1B 3.4b, CFO 1C 1.1")
inp("deckel", "Höchstens verkaufbare Stunden pro Jahr (Nachfrage)", "h", [290, 840, 840], "E aus A", "Aus rund 80 Absagen 2025 (CFO 1B 3.5a, G); geschätzt, wie viele davon nur aus Zeitmangel verloren gingen", key_ass=True)
inp("s_pl", "Interner Kostensatz PL", "€/h", [60, 60, 60], "G", "CFO 1A 1.4", fmt=EUR0)
inp("s_bl", "Interner Kostensatz Blanco", "€/h", [65, 65, 65], "G", "CFO 1B 3.4d", fmt=EUR0)
inp("s_as", "Interner Kostensatz Assistenz", "€/h", [40, 40, 40], "G", "CFO 1A 1.4", fmt=EUR0)
inp("pil_cfo", "Pilotstunden laut CFO (Richtwert)", "h", [200, 200, 200], "G", "CFO 1B 3.4d: 200 interne Pilotstunden, 'gut 12.000 Euro'")
inp("pil_bl", "davon Anteil Blanco", "Anteil", [0.5, 0.5, 0.5], "G", "CFO 1B 3.4d: 'die Hälfte Herr Blanco, die Hälfte Projektleiter'")
inp("ds", "Prüfung durch den Datenschutzberater (extern)", "€", [900, 750, 600], "G", "GF 1B 3.5: 4–6 h × 150 € = 600–900 €, aus dem Pilotbudget extern", fmt=EUR0)
inp("kontr", "Interne Kontrolle pro Jahr", "€", [5362.5, 5000, 4950], "G / E", "CFO 1B 3.4c: Stichproben durch Blanco, Fehlerliste, Freigabe von Regeländerungen; 5 % von 1.650 h ≈ 82,5 h ≈ 5.000 €. Kann sich mit der Pflege überschneiden (eher zu hoch)", fmt=EUR0)
inp("pflege_h", "Pflege durch Blanco", "h/Monat", [4, 3.5, 3], "G", "GF 1B 3.2a: 3–4 h im Monat")
inp("betr_cfo", "Externe Betreuung und Wartung: Obergrenze CFO", "€/Jahr", [3000, 3000, 3000], "G (Grenze)", "CFO 2B 1.4: 'maximal 3.000 Euro'", fmt=EUR0)
inp("schul_cfo", "Schulung und Weiterentwicklung: Obergrenze CFO", "€/Jahr", [5000, 5000, 5000], "G (Grenze)", "CFO 2B 1.4: 'max 5.000 Euro'", fmt=EUR0)
inp("pl_anz", "Zahl der Projektleiter", "Personen", [9, 9, 9], "G", "Personal & Kapazität: rund 9 PL")
inp("budget", "Einführung laut CFO (nur Vergleich)", "€", [22000, 22000, 22000], "G", "CFO 1B 3.4b: 'rund 22.000 Euro Einführung' = 10.000 € extern (Obergrenze) + gut 12.000 € intern", fmt=EUR0)

sec("2  Ersparnis je Bericht (A, interpretiert; Herleitung in der Notiz)")
inp("t_dat", "Asbest-Daten: Probenübersicht, Laborwerte, Grenzwertvergleich", "h je Bericht", [1.4, 1.4, 1.4], "A", "8 h × 70 % Regelarbeit (BL 1A 1.2) × ½ Daten (A) × ½ Asbest (Probenanteil Labor A 50 %, BL 1B 3.4b → 3.4a)")
inp("q_dat", "davon gespart (Workflow füllt, PL prüft)", "Anteil", [0.7, 0.775, 0.85], "A", "Workflow füllt die Tabellen mit Fundstelle; PL prüft nur", key_ass=True)
inp("t_allg", "Allgemeine Teile, die der Workflow füllt", "h je Bericht", [1.0, 1.2, 1.4], "A", "2,8 h allgemeine Teile (8 h × 70 % × ½); Testentwurf T1 füllt ⅓ bis ½ (Deckblatt, Kap. 1, 3, 7 teilweise; 56 gelbe Felder)", key_ass=True)
inp("q_allg", "davon gespart", "Anteil", [0.5, 0.6, 0.7], "A", "PL prüft und ergänzt die gelben Felder", key_ass=True)
inp("t_urt", "Asbest-Urteil (Kap. 5 und 6)", "h je Bericht", [1.2, 1.2, 1.2], "A", "8 h × 30 % Kopfarbeit (BL 1A 1.2) × ½ Asbest")
inp("q_urt", "davon gespart", "Anteil", [0.1, 0.15, 0.2], "A", "Workflow liefert nur Gerüst und Messwert je Probe; Urteil bleibt beim PL")
inp("bed", "Bedienung je Bericht (Projekt wählen, Status, Entwurf laden)", "min", [6, 4, 2], "A", "nicht gemessen")
inp("mix_q", "Berichte mit weiteren Schadstoffen (PL fügt zusammen)", "Anteil", [0.8, 0.65, 0.5], "A", "Workflow erstellt nur das Teilgutachten Asbest; Muster KB 25-0815 hat Asbest und PAK", key_ass=True)
inp("mix_min", "Zusammenfügen je solchem Bericht", "min", [15, 12, 9], "A", "nicht gemessen")
inp("fa", "Fehlalarme ('Prüfung erforderlich' ohne Grund)", "h je Bericht", [0.03, 0.02, 0.01], "A", "Test T3: Gehaltsklassen 'Spuren' / '1–5 %' gemeldet, laut BL 1B 3.5a nicht unbedingt widersprüchlich")
inp("lb", "Laborberichte je Standardbericht", "Stück", [3, 2, 1], "A", "Mehrere Labore je Projekt (BL 1B 3.4a; Muster: 2 Labore)")
inp("prob_q", "Problemfälle in Oles Teil (Anteil der Laborberichte)", "Anteil", [0.4, 0.2, 0.1], "A", "z. B. Labor C ohne Projektnummer (BL 1B 3.4b), Auslesen scheitert. Oles Test 4 von 7 ist absichtlich schwer, nicht repräsentativ", key_ass=True)
inp("prob_min", "Nacharbeit je Problemfall", "min", [30, 20, 10], "A", "nicht gemessen")
inp("prob_pl", "davon macht der PL", "Anteil", [0.5, 0.5, 0.5], "A", "Festlegung im Team 15.12.: 50/50 PL und Assistenz")
inp("hand_q", "Berichte, die der PL trotz Workflow von Hand schreibt", "Anteil", [0.15, 0.1, 0.05], "A", "Termindruck, Technik fällt aus, Workflow wartet auf Laborwerte")

sec("3  Werkzeuge: Preise (C) und Mengen (A)")
inp("fx", "Wechselkurs", "$ je €", [1.082, 1.082, 1.082], "G", "EZB 11.12.2026 (Recherche Preise, Q33)", fmt='0.000')
inp("n8n", "n8n Cloud Starter, Frankfurt (unbegrenzte Nutzer, 2.500 Läufe)", "€/Monat", [24, 24, 24], "C", "n8n.io/pricing, abgerufen 15.12.2026; Entscheidungslog #31", fmt=EUR0)
inp("cl_in", "Claude Sonnet 5 EU (Vertex/Bedrock) Eingabe", "$ je 1 Mio.", [2.2, 2.2, 2.2], "C", "Recherche Preise Q3, Q5 (+10 % EU)", fmt=USD)
inp("cl_out", "Claude Sonnet 5 EU Ausgabe", "$ je 1 Mio.", [11, 11, 11], "C", "dto.", fmt=USD)
inp("ge_in", "Gemini 3.5 Flash Lite, Vertex AI EU Eingabe", "$ je 1 Mio.", [0.33, 0.33, 0.33], "C", "Recherche Preise Q7", fmt=USD)
inp("ge_out", "Gemini 3.5 Flash Lite, Vertex AI EU Ausgabe", "$ je 1 Mio.", [2.75, 2.75, 2.75], "C", "dto.", fmt=USD)
inp("mi_in", "Mistral Large 4, api.eu.mistral.ai Eingabe", "$ je 1 Mio.", [0.77, 0.77, 0.77], "C", "docs.mistral.ai 0,70 $ (abgerufen 15.12.) + 10 % EU", fmt=USD)
inp("mi_out", "Mistral Large 4, EU Ausgabe", "$ je 1 Mio.", [2.31, 2.31, 2.31], "C", "2,10 $ + 10 % EU", fmt=USD)
inp("ocr", "Mistral OCR 4.1, EU", "$ je 1.000 S.", [4.4, 4.4, 4.4], "C", "Recherche Preise Q20 (höherer Wert)", fmt=USD)
inp("tav", "Tavily Websuche (US, nur Vergleich)", "$ je Credit", [0.008, 0.008, 0.008], "C", "Recherche Preise; 1.000 Credits/Monat gratis, hier nicht abgezogen", fmt=USD3)
inp("o_in", "Ole mit Claude: Eingabe je Laborbericht", "Token", [18000, 10000, 4100], "A", "gemessen 4.100 im Durchlauftest (7 kleine Fälle); echte Berichte größer (A)")
inp("o_out", "Ole mit Claude: Ausgabe je Laborbericht (inkl. Denken)", "Token", [5000, 3000, 2800], "A", "gemessen 2.800 im Durchlauftest")
inp("om_s", "Ole mit Mistral: Seiten je Laborbericht (OCR)", "Seiten", [5, 4, 3], "A", "")
inp("om_in", "Ole mit Mistral: Eingabe je Laborbericht", "Token", [10500, 6000, 3900], "A", "OCR-Text + Anweisung")
inp("om_out", "Ole mit Mistral: Ausgabe je Laborbericht", "Token", [4000, 2000, 1000], "A", "")
inp("p_in", "Ole 'KI bewertet Problem': Eingabe je Problemfall", "Token", [20000, 10000, 5000], "A", "")
inp("p_out", "Ole 'KI bewertet Problem': Ausgabe", "Token", [2000, 1000, 500], "A", "")
inp("e_q", "Ole 'KI erklärt Fehler': Anteil der Läufe", "Anteil", [0.1, 0.05, 0.02], "A", "")
inp("e_in", "Ole 'KI erklärt Fehler': Eingabe", "Token", [5000, 3000, 2000], "A", "")
inp("e_out", "Ole 'KI erklärt Fehler': Ausgabe", "Token", [1000, 500, 300], "A", "")
inp("lue", "Jassin: Lücken pro Jahr (unbekannter Stoff → Agent)", "Stück", [60, 30, 10], "A", "Agent läuft nur bei Lücken; bestätigte Werte gelten 90 Tage (Anwendungstest 15.12.)")
inp("j_req", "Jassin: Modellanfragen je Lücke", "Stück", [5, 4, 3], "A", "Bauplan Grenzwert-Pfad: 3–5")
inp("j_in", "Jassin: Eingabe je Anfrage", "Token", [8000, 5000, 3000], "A", "inkl. Suchtreffer")
inp("j_out", "Jassin: Ausgabe je Anfrage", "Token", [1500, 1000, 500], "A", "maxTokens 1.500")
inp("j_su", "Jassin: Websuchen je Lücke (2 Credits je Suche)", "Stück", [2, 2, 1], "A", "")

sec("4  Einführung und laufende Kosten: eigene Schätzung (A)")
inp("pb", "Gemessene Berichte im Pilot (passende, dem Pilotteam zugeteilt)", "Stück", [40, 30, 20], "A", "mindestens 20 (CFO 1A 1.4), Ziel 30–40 (Codex 16.12.: 20 trennen 1,5 von 1,8 h nicht sicher). Erreichbar nur, wenn passende Berichte aus dem ganzen Büro dem Pilotteam zugeteilt werden: 2 PL schreiben in 3 Monaten nur ~18 Berichte (320 ÷ 9 PL ÷ 4)")
inp("pv_min", "PL vergleicht Entwurf mit eigenem Bericht", "min je Bericht", [30, 22.5, 15], "A", "Pilot läuft parallel (CFO 1B 3.4a)")
inp("pb_min", "Blanco prüft Abweichungen", "min je Bericht", [15, 12.5, 10], "A", "")
inp("p_base", "Zeitaufschreibung Baseline, Mehraufwand", "h", [15, 10, 7.5], "A", "mindestens 20 passende Berichte (CFO 1A 1.4); Start 4 Wochen vor dem Pilot (CFO 2B 1.2, CFO 1C 1.3), verlängern, bis 20 erreicht sind; je Bericht ~20–30 min Aufschreiben")
inp("p_einw", "Einweisung je PL", "h", [2, 1.5, 1], "A", "alle 9 PL: Pilotteam (Blanco + 1–2 PL, GF 2B 1.4a) vor dem Live-Pilot, übrige vor dem Dauerbetrieb; zählt beides zur Einführung")
inp("p_einw_bl", "Einweisung vorbereiten (Blanco)", "h", [2, 2, 2], "A", "")
inp("p_rw", "Wochenrunde Blanco + 1 PL: Wochen", "Wochen", [13, 13, 13], "A", "3 Monate Pilot")
inp("p_rh", "Wochenrunde: Dauer", "h", [1, 0.75, 0.5], "A", "")
inp("p_tf", "Rückwärtstest: 5 anonymisierte Altprojekte (Blanco)", "h", [10, 8, 6], "A", "Auswahl, Anonymisieren der Eingangsdaten, Lauf, Vergleich mit dem echten Gutachten (intern). Ersetzt 'Testfälle vorbereiten'. Nach Datenschutz/EU-Anbieter, vor dem Live-Betrieb. Codex 16.12.: rund 8 h")
inp("p_ab", "Fehleranalyse, Abschluss, Go/No-Go-Vorlage", "h", [15, 12.5, 10], "A", "Erfolgs- und Abbruchkriterien vorher schriftlich (GF 1B 3.1a)")
inp("inst_h", "Installation bei Schadinsky (durch Blanco gerechnet)", "h", [15, 12.5, 10], "A", "Schätzung Elouan 15.12.: 10–15 h; macht es ein Systemhaus, ist es ein externer Posten")
inp("pil_mon", "Pilotlaufzeit für Werkzeugkosten", "Monate", [3, 3, 3], "G", "zuletzt 3 Monate (CFO 1B 3.5b, GF 2B 1.4a); früher 6 Monate (CFO 1A 1.1), es gilt die neuere Aussage")
inp("betr_h", "Externe Betreuung: Stunden pro Jahr", "h", [12, 8, 4], "A", "Zugänge erneuern, großes n8n-Update prüfen (Migrationsbericht), Fehlersuche; Server betreibt n8n", key_ass=True)
inp("betr_s", "Externe Betreuung: Stundensatz", "€/h", [100, 100, 100], "A", "keine Quelle; Annahme", key_ass=True, fmt=EUR0)
inp("sch_auf", "Schulung: Auffrischung je PL und Jahr", "h", [1.5, 1, 0.5], "A", "")
inp("sch_neu", "Schulung: neue PL pro Jahr", "Personen", [2, 1, 1], "A", "")
inp("sch_neu_h", "Schulung: Einarbeitung je neuem PL", "h", [3, 2, 1], "A", "")
inp("sch_bl", "Schulung: Vorbereitung Blanco", "h", [6, 4, 2], "A", "")
en.freeze_panes = "C4"


def e(key, col):
    return f"Eingaben!${col}${E[key]}"


# ------------------------------------------------------------------ Ersparnis
er = wb.create_sheet("Ersparnis")
er["A1"] = "Ersparnis der Projektleiter je Bericht und Jahr (interpretiert, nicht gemessen)"
er["A1"].font = H1
header(er, 3, ["Größe", "Einheit", "vorsichtig", "mittel", "günstig", "Rechenweg"], [50, 14, 13, 13, 13, 80])
S = {}
r = 4


def srow(key, label, unit, fn, how, fmt, bold=False):
    global r
    S[key] = r
    er.cell(row=r, column=1, value=label).font = BOLD if bold else BLK
    er.cell(row=r, column=2, value=unit)
    for c in CC:
        cell = er[f"{c}{r}"]
        cell.value = fn(c)
        cell.number_format = fmt
        if bold:
            cell.font = BOLD
            cell.fill = SUM
    er.cell(row=r, column=6, value=how)
    r += 1


srow("g_dat", "gespart bei Asbest-Daten", "h", lambda c: f"={e('t_dat', c)}*{e('q_dat', c)}", "Zeit × Anteil gespart", HRS)
srow("g_allg", "gespart bei allgemeinen Teilen", "h", lambda c: f"={e('t_allg', c)}*{e('q_allg', c)}", "", HRS)
srow("g_urt", "gespart beim Asbest-Urteil", "h", lambda c: f"={e('t_urt', c)}*{e('q_urt', c)}", "", HRS)
srow("g_bed", "minus Bedienung", "h", lambda c: f"=-{e('bed', c)}/60", "", HRS)
srow("brutto", "Ersparnis bei einem glatten Bericht", "h", lambda c: f"=SUM({c}{S['g_dat']}:{c}{S['g_bed']})", "Summe", HRS, bold=True)
r += 1
srow("a_mix", "minus Zusammenfügen mit anderen Schadstoffen", "h", lambda c: f"=-{e('mix_q', c)}*{e('mix_min', c)}/60", "Anteil Berichte × Minuten", HRS)
srow("a_fa", "minus Fehlalarme", "h", lambda c: f"=-{e('fa', c)}", "", HRS)
srow("pf", "Problemfälle in Oles Teil pro Jahr", "Stück", lambda c: f"={e('N', c)}*{e('lb', c)}*{e('prob_q', c)}", "Berichte × Laborberichte × Problemquote", NUM0)
srow("a_pf", "minus PL-Anteil der Problemfälle", "h", lambda c: f"=-{c}{S['pf']}*{e('prob_min', c)}/60*{e('prob_pl', c)}/{e('N', c)}", "Problemfälle × Minuten × PL-Anteil ÷ Berichte", HRS)
srow("a_hand", "minus Berichte, die von Hand geschrieben werden", "h", lambda c: f"=-{e('hand_q', c)}*{c}{S['brutto']}", "Anteil × Ersparnis des glatten Berichts", HRS)
srow("netto", "Ersparnis je Bericht, bereinigt", "h", lambda c: f"={c}{S['brutto']}+{c}{S['a_mix']}+{c}{S['a_fa']}+{c}{S['a_pf']}+{c}{S['a_hand']}", "", HRS, bold=True)
srow("netto_r", "gerundet auf 0,1 h", "h", lambda c: f"=ROUND({c}{S['netto']},1)", "genauer ist die Schätzung nicht", HRS, bold=True)
r += 1
srow("F", "Freie PL-Stunden pro Jahr", "h", lambda c: f"={e('N', c)}*{c}{S['netto_r']}", "320 × Ersparnis je Bericht", HRS0, bold=True)
srow("ber", "vom Workflow berührter Teil des Berichts", "h", lambda c: f"={e('t_dat', c)}+{e('t_allg', c)}+{e('t_urt', c)}", "", HRS)
srow("za", "Ersparnis bezogen auf den berührten Teil (Z_A)", "Anteil", lambda c: f"={c}{S['netto_r']}/{c}{S['ber']}", "Bezug für die 30-%-Hürde offen, siehe Ergebnis", PCT)
srow("zg", "Ersparnis bezogen auf den ganzen Bericht", "Anteil", lambda c: f"={c}{S['netto_r']}/{e('h', c)}", "", PCT)
srow("k", "berührter Anteil des Berichts (k)", "Anteil", lambda c: f"={c}{S['ber']}/{e('h', c)}", "", PCT)
srow("as_h", "Assistenzstunden für Problemfälle pro Jahr", "h", lambda c: f"={c}{S['pf']}*{e('prob_min', c)}/60*(1-{e('prob_pl', c)})", "geht als Kosten in L", HRS0)
er.freeze_panes = "C4"

# ------------------------------------------------------------------ Werkzeuge
wz = wb.create_sheet("Werkzeuge")
wz["A1"] = "Werkzeuge: n8n und KI (Ole, Jassin) pro Jahr, EU-Hosting"
wz["A1"].font = H1
header(wz, 3, ["Größe", "Einheit", "vorsichtig", "mittel", "günstig", "Rechenweg"], [50, 14, 13, 13, 13, 80])
W = {}
r = 4


def wrow(key, label, unit, fn, how, fmt, bold=False):
    global r
    W[key] = r
    wz.cell(row=r, column=1, value=label).font = BOLD if bold else BLK
    wz.cell(row=r, column=2, value=unit)
    for c in CC:
        cell = wz[f"{c}{r}"]
        cell.value = fn(c)
        cell.number_format = fmt
        if bold:
            cell.font = BOLD
            cell.fill = SUM
    wz.cell(row=r, column=6, value=how)
    r += 1


def tok(i, o, pi, po, c):
    return f"({e(i, c)}*{e(pi, c)}+{e(o, c)}*{e(po, c)})/1000000"


wrow("lbj", "Laborberichte pro Jahr", "Stück", lambda c: f"={e('N', c)}*{e('lb', c)}", "Oles Flow läuft je Laborbericht", NUM0)
section(wz, r, "Variante A: Modelle wie im Workflow (Claude für Ole, Gemini für Jassin), auf EU umgestellt", 6); r += 1
wrow("o_cl", "Ole: Kosten je Laborbericht", "$", lambda c: f"={tok('o_in', 'o_out', 'cl_in', 'cl_out', c)}+{e('prob_q', c)}*{tok('p_in', 'p_out', 'cl_in', 'cl_out', c)}+{e('e_q', c)}*{tok('e_in', 'e_out', 'cl_in', 'cl_out', c)}", "Lesen + Problembewertung + Fehlererklärung", USD3)
wrow("ole_a", "Ole pro Jahr", "€", lambda c: f"={c}{W['lbj']}*{c}{W['o_cl']}/{e('fx', c)}", "", EUR2)
wrow("jas_a", "Jassin Modell pro Jahr (Gemini EU)", "€", lambda c: f"={e('lue', c)}*{e('j_req', c)}*{tok('j_in', 'j_out', 'ge_in', 'ge_out', c)}/{e('fx', c)}", "Lücken × Anfragen × Tokenpreis", EUR2)
wrow("tav", "Jassin Websuche (Tavily, US) pro Jahr", "€", lambda c: f"={e('lue', c)}*{e('j_su', c)}*2*{e('tav', c)}/{e('fx', c)}", "ohne Gratis-Kontingent; keine buchbare EU-Variante", EUR2)
wrow("ki_a", "KI zusammen, Variante A", "€/Jahr", lambda c: f"={c}{W['ole_a']}+{c}{W['jas_a']}+{c}{W['tav']}", "", EUR2, bold=True)
section(wz, r, "Variante B: alles mit Mistral (OCR 4.1 + Large 4), EU", 6); r += 1
wrow("o_mi", "Ole: Kosten je Laborbericht", "$", lambda c: f"={e('om_s', c)}*{e('ocr', c)}/1000+{tok('om_in', 'om_out', 'mi_in', 'mi_out', c)}+{e('prob_q', c)}*{tok('p_in', 'p_out', 'mi_in', 'mi_out', c)}+{e('e_q', c)}*{tok('e_in', 'e_out', 'mi_in', 'mi_out', c)}", "OCR + Lesen + Problem + Fehler. Achtung: magistral-medium im Flow ist abgeschaltet (31.07.2026)", USD3)
wrow("ole_b", "Ole pro Jahr", "€", lambda c: f"={c}{W['lbj']}*{c}{W['o_mi']}/{e('fx', c)}", "", EUR2)
wrow("jas_b", "Jassin Modell pro Jahr (Mistral Large 4)", "€", lambda c: f"={e('lue', c)}*{e('j_req', c)}*{tok('j_in', 'j_out', 'mi_in', 'mi_out', c)}/{e('fx', c)}", "", EUR2)
wrow("ki_b", "KI zusammen, Variante B", "€/Jahr", lambda c: f"={c}{W['ole_b']}+{c}{W['jas_b']}+{c}{W['tav']}", "Websuche wie Variante A", EUR2, bold=True)
section(wz, r, "Summe (gerechnet wird mit Variante A)", 6); r += 1
wrow("n8n_j", "n8n Cloud Starter pro Jahr", "€", lambda c: f"={e('n8n', c)}*12", "Preis unabhängig von der Zahl der PL", EUR0)
wrow("sum", "Werkzeuge pro Jahr (n8n + KI Variante A)", "€/Jahr", lambda c: f"={c}{W['n8n_j']}+{c}{W['ki_a']}", "geht in L", EUR0, bold=True)
wrow("mon", "Werkzeuge pro Monat", "€/Monat", lambda c: f"={c}{W['sum']}/12", "", EUR2)
wrow("dach", "Kostendach eingehalten (≤ 1.000 €/Monat, CFO 1C 1.1)?", "", lambda c: f'=IF({c}{W["mon"]}<=1000,"ja","nein")', "", "@")
wrow("diff", "Unterschied Variante A − B", "€/Jahr", lambda c: f"={c}{W['ki_a']}-{c}{W['ki_b']}", "für den Payback ohne Bedeutung", EUR2)
wz.freeze_panes = "C4"

# ------------------------------------------------------------------ Kosten
ko = wb.create_sheet("Kosten")
ko["A1"] = "Einführung I und laufende Kosten L: CFO-Werte und eigene Schätzung"
ko["A1"].font = H1
header(ko, 3, ["Posten", "Einheit", "CFO vorsichtig", "CFO mittel", "CFO günstig",
               "eigen vorsichtig", "eigen mittel", "eigen günstig", "Rechenweg"],
       [48, 10, 13, 13, 13, 13, 13, 13, 70])
COLS = ["C", "D", "E", "F", "G", "H"]
SRC = {"C": "C", "D": "D", "E": "E", "F": "C", "G": "D", "H": "E"}
K = {}
r = 4


def krow(key, label, unit, fn, how, fmt, bold=False, font=None):
    global r
    K[key] = r
    ko.cell(row=r, column=1, value=label).font = BOLD if bold else BLK
    ko.cell(row=r, column=2, value=unit)
    for c in COLS:
        cell = ko[f"{c}{r}"]
        cell.value = fn(c, SRC[c], c in "CDE")
        cell.number_format = fmt
        if bold:
            cell.font = BOLD
            cell.fill = SUM
        elif font:
            cell.font = font
    ko.cell(row=r, column=9, value=how)
    r += 1


section(ko, r, "Einführung I (einmalig)", 9); r += 1
krow("ph_own", "Pilotstunden, eigene Schätzung", "h",
     lambda c, s, cfo: (f"={e('pb', s)}*({e('pv_min', s)}+{e('pb_min', s)})/60+{e('p_base', s)}+{e('pl_anz', s)}*{e('p_einw', s)}+{e('p_einw_bl', s)}"
                        f"+2*{e('p_rw', s)}*{e('p_rh', s)}+{e('p_tf', s)}+{e('p_ab', s)}"),
     "Vergleich + Prüfung je Bericht, Baseline, Einweisung, Wochenrunde (2 Personen), Rückwärtstest, Abschluss", HRS0)
krow("ph", "Pilotstunden im Ansatz", "h", lambda c, s, cfo: f"={e('pil_cfo', s)}" if cfo else f"={c}{K['ph_own']}",
     "CFO: Richtwert 200 h · eigen: Schätzung", HRS0)
krow("ps", "Kostensatz im Mittel", "€/h", lambda c, s, cfo: f"={e('pil_bl', s)}*{e('s_bl', s)}+(1-{e('pil_bl', s)})*{e('s_pl', s)}", "½ Blanco 65 €, ½ PL 60 €", EUR2)
krow("i_pil", "Pilotzeit Blanco und PL", "€", lambda c, s, cfo: f"={c}{K['ph']}*{c}{K['ps']}", "Personal", EUR0)
krow("i_inst", "Installation (intern, Blanco)", "€", lambda c, s, cfo: f"={e('inst_h', s)}*{e('s_bl', s)}", "Personal", EUR0)
krow("i_ds", "Datenschutzprüfung (extern)", "€", lambda c, s, cfo: f"={e('ds', s)}", "GF 1B 3.5", EUR0, font=GRN)
krow("i_wz", "Werkzeuge im Pilot", "€", lambda c, s, cfo: f"=Werkzeuge!{s}{W['mon']}*{e('pil_mon', s)}", "€/Monat × Pilotmonate", EUR0)
krow("I", "Einführung I", "€", lambda c, s, cfo: f"=SUM({c}{K['i_pil']}:{c}{K['i_wz']})", "", EUR0, bold=True)
krow("i_ext", "davon extern", "€", lambda c, s, cfo: f"={c}{K['i_ds']}+{c}{K['i_wz']}", "Grenze 10.000 € (CFO 1A 1.1)", EUR0)
krow("i_pers", "Anteil Personal an I", "Anteil", lambda c, s, cfo: f"=({c}{K['i_pil']}+{c}{K['i_inst']})/{c}{K['I']}", "", PCT)
r += 1
section(ko, r, "Laufende Kosten L (pro Jahr, ab Dauerbetrieb)", 9); r += 1
krow("l_wz", "Werkzeuge (n8n + KI)", "€", lambda c, s, cfo: f"=Werkzeuge!{s}{W['sum']}", "Blatt Werkzeuge", EUR0, font=GRN)
krow("l_betr", "Externe Betreuung", "€", lambda c, s, cfo: f"={e('betr_cfo', s)}" if cfo else f"={e('betr_h', s)}*{e('betr_s', s)}",
     "CFO: Obergrenze 3.000 € · eigen: Stunden × Satz", EUR0)
krow("l_kontr", "Interne Kontrolle", "€", lambda c, s, cfo: f"={e('kontr', s)}", "Stichproben durch Blanco u. a. (CFO 1B 3.4c)", EUR0, font=GRN)
krow("l_pfl", "Pflege durch Blanco", "€", lambda c, s, cfo: f"={e('pflege_h', s)}*12*{e('s_bl', s)}", "h/Monat × 12 × 65 €", EUR0)
krow("l_sch", "Schulung und Weiterentwicklung", "€", lambda c, s, cfo: f"={e('schul_cfo', s)}" if cfo else
     f"={e('pl_anz', s)}*{e('sch_auf', s)}*{e('s_pl', s)}+{e('sch_neu', s)}*{e('sch_neu_h', s)}*{e('s_pl', s)}+{e('sch_bl', s)}*{e('s_bl', s)}",
     "CFO: Obergrenze 5.000 € · eigen: nur Schulung (Auffrischung, neue PL, Vorbereitung); Weiterentwicklung nicht geschätzt", EUR0)
krow("l_as", "Assistenz für Problemfälle", "€", lambda c, s, cfo: f"=Ersparnis!{s}{S['as_h']}*{e('s_as', s)}", "Stunden × 40 €", EUR0)
krow("L", "Laufende Kosten L", "€", lambda c, s, cfo: f"=SUM({c}{K['l_wz']}:{c}{K['l_as']})", "", EUR0, bold=True)
krow("l_pers", "Anteil interne Arbeitszeit an L", "Anteil", lambda c, s, cfo: f"=({c}{K['l_kontr']}+{c}{K['l_pfl']}+{c}{K['l_as']})/{c}{K['L']}" if cfo else f"=({c}{K['l_kontr']}+{c}{K['l_pfl']}+{c}{K['l_sch']}+{c}{K['l_as']})/{c}{K['L']}",
     "Kontrolle, Pflege, Assistenz; eigen auch Schulung (interne Stunden). CFO-Schulung nicht mitgezählt, weil offen ist, ob sie intern oder extern anfällt", PCT)
krow("l_wzq", "Anteil Werkzeuge an L", "Anteil", lambda c, s, cfo: f"={c}{K['l_wz']}/{c}{K['L']}", "", PCT)
ko.freeze_panes = "C4"

# ------------------------------------------------------------------ Ergebnis
rs = wb.create_sheet("Ergebnis")
rs["A1"] = "Ergebnis: Nutzen, Überschuss, Payback und Kriterien der CFO"
rs["A1"].font = H1
header(rs, 3, ["Größe", "Einheit", "CFO vorsichtig", "CFO mittel", "CFO günstig",
               "eigen vorsichtig", "eigen mittel", "eigen günstig", "Rechenweg / Quelle"],
       [48, 10, 13, 13, 13, 13, 13, 13, 70])
R = {}
r = 4


def rrow(key, label, unit, fn, how, fmt, bold=False, font=None):
    global r
    R[key] = r
    rs.cell(row=r, column=1, value=label).font = BOLD if bold else BLK
    rs.cell(row=r, column=2, value=unit)
    for c in COLS:
        cell = rs[f"{c}{r}"]
        cell.value = fn(c, SRC[c])
        cell.number_format = fmt
        if bold:
            cell.font = BOLD
            cell.fill = SUM
        elif font:
            cell.font = font
    rs.cell(row=r, column=9, value=how)
    r += 1


section(rs, r, "Nutzen", 9); r += 1
rrow("F", "Freie PL-Stunden pro Jahr", "h", lambda c, s: f"=Ersparnis!{s}{S['F']}", "Blatt Ersparnis", HRS0, font=GRN)
rrow("v", "davon verkauft", "h", lambda c, s: f"=MIN({c}{R['F']}*{e('q', s)},{e('deckel', s)})", "× 60–70 % (CFO 1B 3.4b), höchstens Deckel", HRS0)
rrow("db", "Deckungsbeitrag je verkaufter Stunde", "€", lambda c, s: f"={e('vs', s)}*{e('dbq', s)}", "90 € × 80 % = 72 €", EUR2)
rrow("N", "Nutzen pro Jahr", "€", lambda c, s: f"={c}{R['v']}*{c}{R['db']}", "", EUR0, bold=True)
section(rs, r, "Kosten und Überschuss", 9); r += 1
rrow("L", "Laufende Kosten L", "€", lambda c, s: f"=Kosten!{c}{K['L']}", "Blatt Kosten", EUR0, font=GRN)
rrow("U", "Überschuss pro Jahr", "€", lambda c, s: f"={c}{R['N']}-{c}{R['L']}", "Nutzen − L", EUR0, bold=True)
rrow("Um", "Überschuss pro Monat", "€", lambda c, s: f"={c}{R['U']}/12", "", EUR0)
rrow("I", "Einführung I", "€", lambda c, s: f"=Kosten!{c}{K['I']}", "Blatt Kosten", EUR0, font=GRN)
rrow("pb", "Payback ab Dauerbetrieb", "Monate", lambda c, s: f'=IF({c}{R["U"]}<=0,"nie",{c}{R["I"]}/{c}{R["Um"]})', "I ÷ Überschuss je Monat (CFO 1B 3.4a/b)", MON, bold=True)
rrow("U0", "Überschuss pro Jahr ohne Schulung", "€", lambda c, s: f"={c}{R['U']}+Kosten!{c}{K['l_sch']}", "zeigt, wie stark die Schulung wirkt", EUR0)
rrow("pb0", "Payback, falls keine Schulung anfällt", "Monate", lambda c, s: f'=IF({c}{R["U0"]}<=0,"nie",{c}{R["I"]}/({c}{R["U0"]}/12))', "Schulung ist die größte Obergrenze der CFO, die wir nicht belegen können", MON)
rrow("pb22", "Vergleich: Payback mit 'rund 22.000 €' der CFO", "Monate", lambda c, s: f'=IF({c}{R["U"]}<=0,"nie",{e("budget", s)}/{c}{R["Um"]})', "nur Vergleich: setzt das externe Budget voll an", MON)
rrow("hmax", "Höchstens Pilotstunden für Payback ≤ 12 Monate", "h",
     lambda c, s: f'=IF({c}{R["U"]}<=0,"–",MAX(0,({c}{R["U"]}-({c}{R["I"]}-Kosten!{c}{K["i_pil"]}))/Kosten!{c}{K["ps"]}))',
     "(Überschuss/Jahr − übrige Einführungskosten) ÷ Kostensatz", HRS0)
rrow("hmax0", "Höchstens Pilotstunden für Payback ≤ 12 Monate, ohne Schulung", "h",
     lambda c, s: f'=IF({c}{R["U0"]}<=0,"–",MAX(0,({c}{R["U0"]}-({c}{R["I"]}-Kosten!{c}{K["i_pil"]}))/Kosten!{c}{K["ps"]}))',
     "wie oben, Schulung = 0", HRS0)
section(rs, r, "Schwellen für das Go nach dem Pilot", 9); r += 1
rrow("z18", "Mindest-Ersparnis je Bericht für Payback ≤ 18 Monate", "h",
     lambda c, s: f"=({c}{R['I']}*12/18+{c}{R['L']})/{c}{R['db']}/{e('q', s)}/{e('N', s)}",
     "(I × 12/18 + L) ÷ 72 € ÷ Verkaufsquote ÷ 320; gilt, solange der Nachfragedeckel nicht greift; L sonst unverändert", HRS)
rrow("z12", "Mindest-Ersparnis je Bericht für Payback ≤ 12 Monate", "h",
     lambda c, s: f"=({c}{R['I']}+{c}{R['L']})/{c}{R['db']}/{e('q', s)}/{e('N', s)}", "(I + L) ÷ 72 € ÷ Verkaufsquote ÷ 320", HRS)
rrow("s18", "Höchstens Schulung und Weiterentwicklung für ≤ 18 Monate", "€",
     lambda c, s: f"={c}{R['N']}-({c}{R['L']}-Kosten!{c}{K['l_sch']})-{c}{R['I']}*12/18",
     "Nutzen − übrige laufende Kosten − I × 12/18; negativ = unerreichbar", EUR0)
rrow("pbd", "Payback, falls nur 290 h im Jahr verkaufbar sind", "Monate",
     lambda c, s: f'=IF(MIN({c}{R["F"]}*{e("q", s)},290)*{c}{R["db"]}-{c}{R["L"]}<=0,"nie",{c}{R["I"]}/((MIN({c}{R["F"]}*{e("q", s)},290)*{c}{R["db"]}-{c}{R["L"]})/12))',
     "Test: untere Grenze der Nachfrage (Annahme, CFO 1B 3.5a)", MON)
section(rs, r, "Kriterien der CFO", 9); r += 1
rrow("k400", "≥ 400 freie PL-Stunden pro Jahr", "", lambda c, s: f'=IF({c}{R["F"]}>=400,"ja","nein")', "CFO 2B 1.5", "@")
rrow("k30a", "≥ 30 % Ersparnis, bezogen auf den berührten Teil", "", lambda c, s: f'=IF(Ersparnis!{s}{S["za"]}>=0.3,"ja","nein")', "CFO 2B 1.5; Bezug nicht festgelegt", "@")
rrow("k30b", "≥ 30 % Ersparnis, bezogen auf den ganzen Bericht", "", lambda c, s: f'=IF(Ersparnis!{s}{S["zg"]}>=0.3,"ja","nein")', "strengere Lesart", "@")
rrow("k12", "Payback ≤ 12 Monate", "", lambda c, s: f'=IF(ISNUMBER({c}{R["pb"]}),IF({c}{R["pb"]}<=12,"ja","nein"),"nein")', "CFO 1A 1.1, CFO 1B 3.4b", "@")
rrow("k18", "Payback ≤ 18 Monate (absolute Grenze)", "", lambda c, s: f'=IF(ISNUMBER({c}{R["pb"]}),IF({c}{R["pb"]}<=18,"ja","nein"),"nein")', "dto.", "@")
rrow("km1", "Laufende Kosten ab Monat 1 gedeckt (im Jahresmittel)", "", lambda c, s: f'=IF({c}{R["U"]}>=0,"ja","nein")', "CFO 2B 1.4; geprüft wird der Jahresüberschuss, nicht jeder Monat", "@")
rrow("kwz", "Werkzeuge ≤ 1.000 €/Monat", "", lambda c, s: f"=Werkzeuge!{s}{W['dach']}", "CFO 1C 1.1", "@")
rrow("kext", "Pilot extern ≤ 10.000 €", "", lambda c, s: f'=IF(Kosten!{c}{K["i_ext"]}<=10000,"ja","nein")', "CFO 1A 1.1", "@")
section(rs, r, "Wo das Geld hingeht", 9); r += 1
rrow("pI", "Anteil Personal an der Einführung", "Anteil", lambda c, s: f"=Kosten!{c}{K['i_pers']}", "", PCT, font=GRN)
rrow("pL", "Anteil Personal an den laufenden Kosten", "Anteil", lambda c, s: f"=Kosten!{c}{K['l_pers']}", "", PCT, font=GRN)
rrow("wL", "Anteil Werkzeuge an den laufenden Kosten", "Anteil", lambda c, s: f"=Kosten!{c}{K['l_wzq']}", "", PCT, font=GRN)
rs.freeze_panes = "C4"

# Ergebnis nach vorn
wb.move_sheet("Ergebnis", offset=-(len(wb.sheetnames) - 2))

for ws in wb.worksheets:
    for row in ws.iter_rows():
        for c in row:
            f = c.font
            c.font = Font(name=F, bold=f.bold, color=f.color, size=f.size)
            c.alignment = Alignment(wrap_text=True, vertical="top")
    ws.sheet_view.zoomScale = 110

wb.save(OUT)
print("ok", OUT, wb.sheetnames)
