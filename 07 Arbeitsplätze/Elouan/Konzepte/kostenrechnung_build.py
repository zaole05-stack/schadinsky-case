import sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.comments import Comment

OUT = sys.argv[1]
wb = Workbook()
F = "Arial"
BLUE = Font(name=F, color="0000FF")
BLK = Font(name=F)
GRN = Font(name=F, color="008000")
BOLD = Font(name=F, bold=True)
H1 = Font(name=F, bold=True, size=14)
HDR = Font(name=F, bold=True, color="FFFFFF")
HFILL = PatternFill("solid", fgColor="1F3864")
YEL = PatternFill("solid", fgColor="FFFF00")
SUM = PatternFill("solid", fgColor="DDEBF7")
thin = Side(style="thin", color="BFBFBF")
BOX = Border(top=thin, bottom=thin, left=thin, right=thin)
EUR = '#,##0.00 "€";-#,##0.00 "€";"-"'
EUR0 = '#,##0 "€";-#,##0 "€";"-"'
NUM = '#,##0;-#,##0;"-"'
NUM2 = '#,##0.00;-#,##0.00;"-"'
PCT = '0.0%;-0.0%;"-"'
MON = '0.0" Mon.";-0.0;"-"'


def header(ws, row, labels, widths=None):
    for i, l in enumerate(labels, 1):
        c = ws.cell(row=row, column=i, value=l)
        c.font, c.fill = HDR, HFILL
        c.alignment = Alignment(wrap_text=True, vertical="center")
    if widths:
        for i, w in enumerate(widths, 1):
            ws.column_dimensions[chr(64 + i)].width = w


def style_all(ws):
    for row in ws.iter_rows():
        for c in row:
            if c.font is None or c.font.name != F:
                c.font = Font(name=F, bold=c.font.bold if c.font else False,
                              color=c.font.color if c.font else None,
                              size=c.font.size if c.font else 11)
            if c.alignment is None or not c.alignment.wrap_text:
                c.alignment = Alignment(wrap_text=True, vertical="top")

# ---------------------------------------------------------------- Legende
lg = wb.active
lg.title = "Legende"
lg["A1"] = "Kostenrechnung Team-Workflow (PoC Asbest Berlin) – nur EU-Hosting"
lg["A1"].font = H1
rows = [
    ("Stand", "14.12.2026, Entwurf für die Abgabe 16.12. Noch nicht vom Prüfer geprüft."),
    ("Zweck", "Laufende Tool-Kosten des Workflows, den das Team in n8n baut (Ole Labor-Eingang, Flo bauAV/mobiplan, Jassin Grenzwerte, Carlo Gutachtenentwurf), je Gutachten, Monat und Jahr. Danach: Wirkung auf L und Payback aus 'Annahmen & Basiswerte' §7–8."),
    ("Regel", "Entscheidungslog #30: gerechnet wird nur mit EU-gehosteten Varianten. US-Varianten (Claude direkt, Gemini AI Studio, Tavily, GitHub) stehen nur im Block 'Ausblick'."),
    ("Blaue Zahl", "Eingabe/Annahme. Hier ändern. Gelb hinterlegt = Annahme mit großer Wirkung oder ohne Beleg."),
    ("Schwarze Zahl", "Formel. Nicht überschreiben."),
    ("Grüne Zahl", "Verweis auf ein anderes Blatt."),
    ("Kennung", "G = genannt (Interview-Code), E = errechnet, A = Annahme, C = Herstellerangabe (Listenpreis)."),
    ("Fälle", "niedrig / mittel / hoch: Mengen und Token. 'hoch' ist bewusst großzügig."),
    ("Quellen", "Preise: 05 Lösungsansätze/3 Konzept & PoC/Recherche Preise je Modell (EU-Hosting).md (Abruf 12.12.2026, Stufe C). Token-Annahmen: Recherche Lizenz- und Nutzungskosten K1 §2. Flows: Labor-Eingang (Ole) v2 und Jassin – Grenzwerte Berlin Schule1 (Stand 14.12.); Carlo Schadisnky_S50 = Klärfall-Agent für widersprüchliche Parallelproben (Stand 08.12.). Für Carlos Word-Entwurf und Flos Teil (bauAV/mobiplan, Prüfung 1) gibt es keinen Flow mit KI-Aufruf: Word-Entwurf als Annahme gerechnet, Flos Teil ohne KI (0 €)."),
    ("Nicht gemessen", "Token je Lauf, Seiten je Laborbericht, Lücken je Gutachten, n8n-Ausführungen je Gutachten. Alles Annahmen. Messen im Pilot."),
]
for i, (a, b) in enumerate(rows, 3):
    lg.cell(row=i, column=1, value=a).font = BOLD
    lg.cell(row=i, column=2, value=b)
lg.column_dimensions["A"].width = 18
lg.column_dimensions["B"].width = 110

# ---------------------------------------------------------------- Annahmen
an = wb.create_sheet("Annahmen")
an["A1"] = "Annahmen und Mengen"
an["A1"].font = H1
header(an, 3, ["Größe", "Einheit", "niedrig", "mittel", "hoch", "Kennung", "Quelle / Begründung"],
       [46, 18, 12, 12, 12, 9, 80])
A = {}  # name -> row
arows = [
    ("berichte", "Gutachten (Standardberichte) pro Jahr", "Stück/Jahr", 320, 320, 320, "G",
     "CFO 1B 3.1. Laborberichte anderer Projekte: Faktor unten", False),
    ("lb", "Laborberichte je Gutachten", "Stück", 1, 2, 3, "A",
     "Labor A (Asbest/KMF) hat rund 50 % der Proben (BL 1B 3.4a); weitere Labore möglich. Kein Wert im Vault", True),
    ("seiten", "Seiten je Laborbericht", "Seiten", 3, 4, 5, "A",
     "Ergibt 3 / 8 / 15 Seiten je Gutachten, wie K1-Recherche §2 (5 / 8 / 15 inkl. Auftrag)", True),
    ("tps", "Token je Seite nach Text-Auslesen", "Token", 1500, 2000, 3000, "A", "K1-Recherche §2", False),
    ("pdf", "Anteil Laborberichte als PDF (laufen durch OCR)", "Anteil", 0.7, 0.9, 1, "A",
     "Oles Flow 'Wie lesen?': mit ki = mistral geht jedes PDF mit Textschicht durch Mistral OCR; CSV/Excel nicht. Scans ohne Text gehen an den Problemfall", True),
    ("lbf", "Faktor Laborberichte aller Projekte je Standardbericht", "Faktor", 1, 1.5, 3, "A",
     "Oles Flow startet bei jeder Labormail, nicht nur für die 320 Standardberichte (rund 3.500 Proben/Jahr, BL 1B 3.4a). Umgelegt auf Oles Schritte", True),
    ("prompt", "Grundlast je KI-Aufruf (Anweisung + Schema)", "Token", 1500, 2000, 3000, "A", "Größe der Systemtexte in den Flows, geschätzt", False),
    ("ole_out", "Ole 'KI liest Bericht': Ausgabe je Laborbericht", "Token", 1000, 2000, 4000, "A", "JSON mit Messwerten", False),
    ("prob_q", "Ole: Anteil Laborberichte mit Problemfall", "Anteil", 0.1, 0.2, 0.4, "A", "'KI bewertet Problem' läuft nur dann", False),
    ("prob_in", "Ole 'KI bewertet Problem': Eingabe je Fall", "Token", 5000, 10000, 20000, "A", "", False),
    ("prob_out", "Ole 'KI bewertet Problem': Ausgabe je Fall", "Token", 500, 1000, 2000, "A", "", False),
    ("err_q", "Ole: Anteil Läufe mit Fehler ('KI erklärt Fehler')", "Anteil", 0.02, 0.05, 0.1, "A", "", False),
    ("err_in", "Ole 'KI erklärt Fehler': Eingabe", "Token", 2000, 3000, 5000, "A", "", False),
    ("err_out", "Ole 'KI erklärt Fehler': Ausgabe", "Token", 300, 500, 1000, "A", "", False),
    ("luecken", "Jassin: fehlende Grenzwerte (Lücken) je Gutachten", "Stück", 0, 1, 3, "A",
     "Agent läuft nur bei Stoffen ohne Tabellenwert (Jassin im Team-Chat 14.12.). Im Asbest-PoC eher selten", True),
    ("j_in", "Jassin Recherche-Agent: Eingabe je Lücke", "Token", 8000, 20000, 40000, "A",
     "mit Websuche: bis 6 Durchgänge, 3 Suchen à 5 Treffer × 3 Ausschnitte. Im EU-Ergebnis ohne Websuche nur ein Modellaufruf (dann eher weniger Token; Wert bewusst nicht gesenkt)", False),
    ("j_out", "Jassin Recherche-Agent: Ausgabe je Lücke", "Token", 1000, 2000, 4000, "A", "", False),
    ("j_such", "Jassin: Websuchen je Lücke", "Suchen", 1, 2, 3, "A", "höchstens 3 laut Systemtext", False),
    ("j_cred", "Tavily: Credits je Suche (advanced)", "Credits", 2, 2, 2, "C", "search_depth advanced = 2 Credits (Preis-Recherche Q13)", False),
    ("kl_q", "Carlo Klärfall-Agent (S50): Anteil Gutachten mit Widerspruch bei Parallelproben", "Anteil", 0.1, 0.3, 0.5, "A",
     "Agent startet nur bei widersprüchlichen Parallelproben (Systemtext S50)", True),
    ("c_in", "Carlo Klärfall-Agent: Eingabe je Lauf", "Token", 10000, 25000, 60000, "A",
     "bis 6 Werkzeugaufrufe (Notizen, Plan, Altgutachten, Probenvergleich); Verlauf wird je Schritt neu gesendet", False),
    ("c_out", "Carlo Klärfall-Agent: Ausgabe je Lauf", "Token", 1500, 4000, 9000, "A", "höchstens rund 6 × 1.500 (maxTokens 1.500, maxIterations 6)", False),
    ("w_in", "Carlo Word-Entwurf: Eingabe je Gutachten", "Token", 20000, 40000, 80000, "A",
     "Kein Flow vorhanden (Stand 14.12.). Angenommen: ein Modellaufruf mit Befunden, Bewertung und Vorlage", True),
    ("w_out", "Carlo Word-Entwurf: Ausgabe je Gutachten", "Token", 5000, 10000, 20000, "A", "Gutachtentext Asbest-Teil", False),
    ("wdh", "Wiederholfaktor Jassin + Carlo (Klärschleifen, Korrekturen)", "Faktor", 1, 1.3, 2, "A",
     "Nach 'Klärungsliste bearbeiten' läuft der Teil erneut (Gesamtworkflow-Diagramm)", False),
    ("exec", "n8n-Ausführungen je Gutachten", "Ausführungen", 6, 12, 25, "A",
     "Je Flow und Laborbericht eine; dazu Korrekturen und Zwischenstand-Abrufe der PL. Leere Abfragen der Auslöser zählen nicht (A)", True),
    ("fx", "Wechselkurs", "$ je €", 1.082, 1.082, 1.082, "G",
     "EZB-Referenzkurs 11.12.2026, Preis-Recherche Q33", False),
    ("pilot", "Pilotlaufzeit", "Monate", 3, 6, 6, "G/A",
     "3 oder 6 Monate, Widerspruch #2 / UA1 (Annahmen & Basiswerte §8.4)", False),
]
r = 4
for key, label, unit, lo, mi, hi, ken, src, key_ass in arows:
    A[key] = r
    an.cell(row=r, column=1, value=label)
    an.cell(row=r, column=2, value=unit)
    for col, v in zip((3, 4, 5), (lo, mi, hi)):
        c = an.cell(row=r, column=col, value=v)
        c.font = BLUE
        c.number_format = PCT if unit == "Anteil" else (NUM2 if isinstance(v, float) else NUM)
        if key_ass:
            c.fill = YEL
    an.cell(row=r, column=6, value=ken)
    an.cell(row=r, column=7, value=src)
    r += 1
an.cell(row=r, column=1, value="Gutachten pro Monat").font = BOLD
A["proMonat"] = r
for col in "CDE":
    c = an[f"{col}{r}"]
    c.value = f"={col}{A['berichte']}/12"
    c.number_format = NUM2
an.cell(row=r, column=6, value="E")
an.freeze_panes = "C4"


def a(key, col):
    return f"Annahmen!{col}${A[key]}"

# ---------------------------------------------------------------- Preise
pr = wb.create_sheet("Preise")
pr["A1"] = "Preise (Listenpreise, Stufe C, Abruf 12.12.2026)"
pr["A1"].font = H1
header(pr, 3, ["Baustein", "Einheit", "Preis $", "Preis €", "EU-Hosting?", "Im EU-Ergebnis?", "Quelle"],
       [44, 26, 11, 11, 30, 14, 60])
P = {}
prow = [
    ("mis_in", "Mistral Large 4 über api.eu.mistral.ai – Eingabe", "je 1 Mio. Token", 0.77, None, "ja (EU/EFTA)", "ja", "Q20, Q23 (+10 % regional)"),
    ("mis_out", "Mistral Large 4 über api.eu.mistral.ai – Ausgabe", "je 1 Mio. Token", 2.31, None, "ja (EU/EFTA)", "ja", "Q20, Q23"),
    ("ocr", "Mistral OCR über api.eu.mistral.ai (höherer Wert, OCR 4.1)", "je 1.000 Seiten", 4.40, None, "ja, Verfügbarkeit auf EU-Endpunkt ungeprüft", "ja", "Q20, Q22–Q24"),
    ("n8n_s", "n8n Cloud Starter (Frankfurt), 2.500 Ausführungen", "je Monat", None, 24, "ja", "ja", "Q26, monatliche Zahlung"),
    ("n8n_p", "n8n Cloud Pro (Frankfurt), 10.000 Ausführungen", "je Monat", None, 60, "ja", "ja", "Q26"),
    ("n8n_p50", "n8n Cloud Pro, 50.000 Ausführungen", "je Monat", None, 145, "ja", "ja", "Q26"),
    ("m365", "M365 Outlook/OneDrive (vorhanden)", "je Monat", None, 0, "vermutlich ja (Tenant-Geografie)", "ja", "Q32; CFO 1B 3.2c–e"),
    ("cl_in", "Claude Sonnet 5 über Vertex AI EU – Eingabe", "je 1 Mio. Token", 2.20, None, "ja", "Ausblick", "Q5, Q6"),
    ("cl_out", "Claude Sonnet 5 über Vertex AI EU – Ausgabe", "je 1 Mio. Token", 11.00, None, "ja", "Ausblick", "Q5"),
    ("tav", "Tavily Websuche (Standard-Endpunkt)", "je Credit", 0.008, None, "nein (US)", "nein", "Q12–Q16. EU-Endpunkt nur in Evaluierung"),
    ("gem_in", "Gemini 3.5 Flash Lite, AI Studio (Jassins Test) – Eingabe", "je 1 Mio. Token", 0.30, None, "nein (US)", "nein", "Q8, Q9"),
    ("gem_out", "Gemini 3.5 Flash Lite, AI Studio – Ausgabe", "je 1 Mio. Token", 2.50, None, "nein (US)", "nein", "Q8"),
    ("cld_in", "Claude Sonnet 5 direkt (Oles Test) – Eingabe", "je 1 Mio. Token", 2.00, None, "nein (US)", "nein", "Q1"),
    ("cld_out", "Claude Sonnet 5 direkt – Ausgabe", "je 1 Mio. Token", 10.00, None, "nein (US)", "nein", "Q1"),
]
r = 4
for key, label, unit, usd, eur, eu, inres, src in prow:
    P[key] = r
    pr.cell(row=r, column=1, value=label)
    pr.cell(row=r, column=2, value=unit)
    if usd is not None:
        c = pr.cell(row=r, column=3, value=usd); c.font = BLUE; c.number_format = '#,##0.000 "$"'
        d = pr.cell(row=r, column=4, value=f"=C{r}/Annahmen!$D${A['fx']}"); d.number_format = '#,##0.0000 "€"'
    else:
        d = pr.cell(row=r, column=4, value=eur); d.font = BLUE; d.number_format = EUR
    pr.cell(row=r, column=5, value=eu)
    pr.cell(row=r, column=6, value=inres)
    pr.cell(row=r, column=7, value="Recherche Preise je Modell (EU-Hosting), " + src)
    r += 1
pr.cell(row=r + 1, column=1, value="Quellen-Nummern Q1–Q32 siehe Notiz 'Recherche Preise je Modell (EU-Hosting)', Abschnitt Quellen.")


def p(key):
    return f"Preise!$D${P[key]}"

# ---------------------------------------------------------------- Je Gutachten
jg = wb.create_sheet("Je Gutachten")
jg["A1"] = "Token und Kosten je Gutachten (EU-Varianten)"
jg["A1"].font = H1
header(jg, 3, ["Schritt", "Größe", "niedrig", "mittel", "hoch", "Rechenweg"], [36, 22, 14, 14, 14, 70])
G = {}
grows = [
    ("ole_in", "Ole: KI liest Laborbericht", "Eingabe-Token",
     lambda c: f"={a('lb',c)}*{a('lbf',c)}*({a('seiten',c)}*{a('tps',c)}+{a('prompt',c)})",
     "Laborberichte × Faktor alle Projekte × (Seiten × Token/Seite + Grundlast)", NUM),
    ("ole_o", "", "Ausgabe-Token", lambda c: f"={a('lb',c)}*{a('lbf',c)}*{a('ole_out',c)}", "Laborberichte × Faktor × Ausgabe", NUM),
    ("prob_i", "Ole: KI bewertet Problem", "Eingabe-Token",
     lambda c: f"={a('lb',c)}*{a('lbf',c)}*{a('prob_q',c)}*{a('prob_in',c)}", "Laborberichte × Faktor × Problemquote × Eingabe", NUM),
    ("prob_o", "", "Ausgabe-Token", lambda c: f"={a('lb',c)}*{a('lbf',c)}*{a('prob_q',c)}*{a('prob_out',c)}", "", NUM),
    ("err_i", "Ole: KI erklärt Fehler", "Eingabe-Token",
     lambda c: f"={a('lb',c)}*{a('lbf',c)}*{a('err_q',c)}*{a('err_in',c)}", "Laborberichte × Faktor × Fehlerquote × Eingabe", NUM),
    ("err_o", "", "Ausgabe-Token", lambda c: f"={a('lb',c)}*{a('lbf',c)}*{a('err_q',c)}*{a('err_out',c)}", "", NUM),
    ("j_i", "Jassin: Recherche-Agent", "Eingabe-Token",
     lambda c: f"={a('luecken',c)}*{a('j_in',c)}*{a('wdh',c)}", "Lücken × Eingabe × Wiederholfaktor. Modell im EU-Ergebnis: Mistral statt Gemini", NUM),
    ("j_o", "", "Ausgabe-Token", lambda c: f"={a('luecken',c)}*{a('j_out',c)}*{a('wdh',c)}", "", NUM),
    ("c_i", "Carlo: Klärfall-Agent (S50)", "Eingabe-Token", lambda c: f"={a('kl_q',c)}*{a('c_in',c)}*{a('wdh',c)}", "Widerspruchsquote × Eingabe × Wiederholfaktor", NUM),
    ("c_o", "", "Ausgabe-Token", lambda c: f"={a('kl_q',c)}*{a('c_out',c)}*{a('wdh',c)}", "", NUM),
    ("w_i", "Carlo: Word-Entwurf (ohne Flow, Annahme)", "Eingabe-Token", lambda c: f"={a('w_in',c)}*{a('wdh',c)}", "Eingabe × Wiederholfaktor", NUM),
    ("w_o", "", "Ausgabe-Token", lambda c: f"={a('w_out',c)}*{a('wdh',c)}", "", NUM),
]
r = 4
for key, step, size, fn, how, fmt in grows:
    G[key] = r
    jg.cell(row=r, column=1, value=step).font = BOLD if step else BLK
    jg.cell(row=r, column=2, value=size)
    for c in "CDE":
        cell = jg[f"{c}{r}"]; cell.value = fn(c); cell.number_format = fmt
    jg.cell(row=r, column=6, value=how)
    r += 1
ins = [G[k] for k in ("ole_in", "prob_i", "err_i", "j_i", "c_i", "w_i")]
outs = [G[k] for k in ("ole_o", "prob_o", "err_o", "j_o", "c_o", "w_o")]
r += 1
G["sum_in"] = r
jg.cell(row=r, column=1, value="Summe Token").font = BOLD
jg.cell(row=r, column=2, value="Eingabe")
for c in "CDE":
    jg[f"{c}{r}"] = "=" + "+".join(f"{c}{x}" for x in ins); jg[f"{c}{r}"].number_format = NUM
r += 1
G["sum_out"] = r
jg.cell(row=r, column=2, value="Ausgabe")
for c in "CDE":
    jg[f"{c}{r}"] = "=" + "+".join(f"{c}{x}" for x in outs); jg[f"{c}{r}"].number_format = NUM
r += 2
jg.cell(row=r, column=1, value="Kosten je Gutachten (EU-Ergebnis)").font = BOLD
r += 1
G["k_mod"] = r
jg.cell(row=r, column=1, value="Modell: Mistral Large 4 EU")
jg.cell(row=r, column=2, value="€")
for c in "CDE":
    jg[f"{c}{r}"] = f"=({c}{G['sum_in']}*{p('mis_in')}+{c}{G['sum_out']}*{p('mis_out')})/1000000"
    jg[f"{c}{r}"].number_format = '#,##0.000 "€"'
jg.cell(row=r, column=6, value="alle Token × Mistral-EU-Preis")
r += 1
G["ocr_s"] = r
jg.cell(row=r, column=1, value="OCR-Seiten")
jg.cell(row=r, column=2, value="Seiten")
for c in "CDE":
    jg[f"{c}{r}"] = f"={a('lb',c)}*{a('lbf',c)}*{a('seiten',c)}*{a('pdf',c)}"; jg[f"{c}{r}"].number_format = NUM2
jg.cell(row=r, column=6, value="Laborberichte × Faktor × Seiten × PDF-Anteil")
r += 1
G["k_ocr"] = r
jg.cell(row=r, column=1, value="OCR: Mistral OCR EU")
jg.cell(row=r, column=2, value="€")
for c in "CDE":
    jg[f"{c}{r}"] = f"={c}{G['ocr_s']}*{p('ocr')}/1000"; jg[f"{c}{r}"].number_format = '#,##0.000 "€"'
r += 1
G["k_var"] = r
jg.cell(row=r, column=1, value="Variable Kosten je Gutachten").font = BOLD
jg.cell(row=r, column=2, value="€")
for c in "CDE":
    cell = jg[f"{c}{r}"]; cell.value = f"={c}{G['k_mod']}+{c}{G['k_ocr']}"
    cell.number_format = '#,##0.000 "€"'; cell.fill = SUM; cell.font = BOLD
jg.cell(row=r, column=6, value="ohne n8n-Grundgebühr (fix, siehe Blatt 'Monat & Jahr')")
r += 2
jg.cell(row=r, column=1, value="Ausblick (nicht im EU-Ergebnis)").font = BOLD
r += 1
G["k_cl"] = r
jg.cell(row=r, column=1, value="Alle Token mit Claude Sonnet 5 EU (Vertex)")
jg.cell(row=r, column=2, value="€")
for c in "CDE":
    jg[f"{c}{r}"] = f"=({c}{G['sum_in']}*{p('cl_in')}+{c}{G['sum_out']}*{p('cl_out')})/1000000"
    jg[f"{c}{r}"].number_format = '#,##0.000 "€"'
jg.cell(row=r, column=6, value="Falls Mistral fachlich nicht reicht: EU-konforme Qualitätsvariante")
r += 1
G["k_tav"] = r
jg.cell(row=r, column=1, value="Tavily-Suchen (US)")
jg.cell(row=r, column=2, value="€")
for c in "CDE":
    jg[f"{c}{r}"] = f"={a('luecken',c)}*{a('wdh',c)}*{a('j_such',c)}*{a('j_cred',c)}*{p('tav')}"
    jg[f"{c}{r}"].number_format = '#,##0.000 "€"'
jg.cell(row=r, column=6, value="Lücken × Wiederholung × Suchen × Credits × Preis. Ohne Gratis-Kontingent. EU-Alternative fehlt: im EU-Ergebnis Websuche weggelassen, Grenzwert-Lücke geht an die PL")
r += 1
G["k_us"] = r
jg.cell(row=r, column=1, value="Teststand heute (US): Claude direkt für Ole + Carlo, Gemini für Jassin, Tavily")
jg.cell(row=r, column=2, value="€")
for c in "CDE":
    ole_carlo_in = f"({c}{G['ole_in']}+{c}{G['prob_i']}+{c}{G['err_i']}+{c}{G['c_i']}+{c}{G['w_i']})"
    ole_carlo_out = f"({c}{G['ole_o']}+{c}{G['prob_o']}+{c}{G['err_o']}+{c}{G['c_o']}+{c}{G['w_o']})"
    jg[f"{c}{r}"] = (f"=({ole_carlo_in}*{p('cld_in')}+{ole_carlo_out}*{p('cld_out')}"
                     f"+{c}{G['j_i']}*{p('gem_in')}+{c}{G['j_o']}*{p('gem_out')})/1000000+{c}{G['k_tav']}")
    jg[f"{c}{r}"].number_format = '#,##0.000 "€"'
jg.cell(row=r, column=6, value="Carlo nutzt heute Mistral; hier zum Vergleich mit Claude gerechnet. Claude-PDF-Lesen (Bild-Token) nicht abgebildet, als Text-Token gerechnet. Ohne Gratis-Kontingente")
jg.freeze_panes = "C4"

# ---------------------------------------------------------------- Monat & Jahr
mj = wb.create_sheet("Monat & Jahr")
mj["A1"] = "Laufende Tool-Kosten je Monat und Jahr (EU-Ergebnis)"
mj["A1"].font = H1
header(mj, 3, ["Posten", "Einheit", "niedrig", "mittel", "hoch", "Rechenweg"], [44, 14, 14, 14, 14, 70])
M = {}


def mrow(key, label, unit, fn, how, fmt, bold=False, fill=None, font=None):
    r = mrow.r
    M[key] = r
    mj.cell(row=r, column=1, value=label).font = BOLD if bold else BLK
    mj.cell(row=r, column=2, value=unit)
    for c in "CDE":
        cell = mj[f"{c}{r}"]; cell.value = fn(c); cell.number_format = fmt
        if fill: cell.fill = fill
        if bold: cell.font = BOLD
        if font: cell.font = font
    mj.cell(row=r, column=6, value=how)
    mrow.r += 1
mrow.r = 4

mrow("gm", "Gutachten pro Monat", "Stück", lambda c: f"=Annahmen!{c}{A['proMonat']}", "Blatt Annahmen", NUM2, font=GRN)
mrow("var", "Modell + OCR", "€/Monat", lambda c: f"={c}{M['gm']}*'Je Gutachten'!{c}{G['k_var']}", "Gutachten × variable Kosten je Gutachten", EUR)
mrow("ex", "n8n-Ausführungen", "Stück/Monat", lambda c: f"={c}{M['gm']}*{a('exec',c)}", "Gutachten × Ausführungen je Gutachten", NUM)
mrow("n8n", "n8n Cloud (kleinster passender Tarif)", "€/Monat",
     lambda c: f"=IF({c}{M['ex']}<=2500,{p('n8n_s')},IF({c}{M['ex']}<=10000,{p('n8n_p')},{p('n8n_p50')}))",
     "Starter bis 2.500, Pro bis 10.000, sonst Pro 50.000 (gedeckelt, keine Mehrkosten)", EUR)
mrow("m365", "M365 Outlook/OneDrive", "€/Monat", lambda c: f"={p('m365')}", "vorhanden, keine Zusatzkosten", EUR)
mrow("web", "Websuche für Jassins Agent", "€/Monat", lambda c: "=0", "im EU-Ergebnis weggelassen (keine EU-Variante allgemein verfügbar)", EUR)
mrow("sum", "Summe Tool-Kosten", "€/Monat",
     lambda c: f"={c}{M['var']}+{c}{M['n8n']}+{c}{M['m365']}+{c}{M['web']}", "", EUR, bold=True, fill=SUM)
mrow("jahr", "Summe Tool-Kosten", "€/Jahr", lambda c: f"={c}{M['sum']}*12", "× 12", EUR0, bold=True, fill=SUM)
mrow("fix", "davon fix (n8n)", "Anteil", lambda c: f"=IF({c}{M['sum']}=0,0,{c}{M['n8n']}/{c}{M['sum']})", "", PCT)
mrow.r += 1
mj.cell(row=mrow.r, column=1, value="Abgleich mit den Leitplanken").font = BOLD
mrow.r += 1
mrow("lim", "Kostendach Lizenzen", "€/Monat", lambda c: "=1000", "CFO 1C 1.1; Leitplanken für KI-Agenten", EUR0, font=BLUE)
mrow("ok", "Kostendach eingehalten?", "", lambda c: f'=IF({c}{M["sum"]}<={c}{M["lim"]},"ja","nein")', "", "@")
mrow("aus", "Ausschöpfung Kostendach", "Anteil", lambda c: f"={c}{M['sum']}/{c}{M['lim']}", "", PCT)
mrow("pil", "Tool-Kosten im Pilot", "€", lambda c: f"={c}{M['sum']}*{a('pilot',c)}",
     "€/Monat × Pilotlaufzeit (niedrig 3, sonst 6 Monate). Steckt im externen Budget ≤ 10.000 € (CFO 1A 1.1)", EUR0)
mrow("pil_alt", "bisher angesetzt (Lizenzen Stack A im Pilot)", "€", lambda c: {"C": "=255", "D": "=720", "E": "=720"}[c],
     "Annahmen & Basiswerte §8.4: 3 Monate 255–360 €, 6 Monate 510–720 €", EUR0, font=BLUE)
mrow.r += 1
mj.cell(row=mrow.r, column=1, value="Ausblick: gleiche Mengen mit anderen Modellen (€/Monat, inkl. n8n)").font = BOLD
mrow.r += 1
mrow("x_cl", "Claude Sonnet 5 EU (Vertex) statt Mistral", "€/Monat",
     lambda c: f"={c}{M['gm']}*('Je Gutachten'!{c}{G['k_cl']}+'Je Gutachten'!{c}{G['k_ocr']})+{c}{M['n8n']}", "EU-konform, teurer", EUR)
mrow("db", "Datenbank für die Ablage, falls nötig (z. B. Supabase)", "€/Monat", lambda c: "=25",
     "Annahme: Rest aus n8n + Supabase 83 €/Monat (K1-Recherche §4) minus n8n Pro 60 €. Nicht im EU-Ergebnis", EUR, font=BLUE)
mrow("x_worst", "Ungünstigstes Ende: Claude EU + Datenbank", "€/Monat", lambda c: f"={c}{M['x_cl']}+{c}{M['db']}", "EU-konform; Grenzfall für die Payback-Spalte 'Ausblick'", EUR)
mrow("x_us", "Teststand heute (Claude direkt, Gemini, Tavily – US)", "€/Monat",
     lambda c: f"={c}{M['gm']}*('Je Gutachten'!{c}{G['k_us']}+'Je Gutachten'!{c}{G['k_ocr']})+{c}{M['n8n']}",
     "nicht zulässig für echte Daten (GF 1B 3.4b; Log #30)", EUR)
mj.freeze_panes = "C4"

# ---------------------------------------------------------------- Payback
pb = wb.create_sheet("Payback")
pb["A1"] = "Wirkung auf L und Payback (Regeln aus Annahmen & Basiswerte §7.1, §8.3)"
pb["A1"].font = H1
CASES = "BCDE"
header(pb, 3, ["Größe", "günstig", "ungünstig", "ungünstig o. Schulung", "ungünstig Ausblick (Claude EU + DB)", "Kennung", "Quelle"],
       [46, 15, 15, 17, 19, 10, 60])
B = {}
brows = [
    ("h", "Schreibzeit je Bericht h", (8, 7.5, 7.5, 7.5), "G", "BL 1B 3.2c", NUM2),
    ("q", "Verkaufsquote q", (0.7, 0.6, 0.6, 0.6), "G", "CFO 1B 3.4b", PCT),
    ("db", "Deckungsbeitrag je verkaufter Stunde", (72, 72, 72, 72), "G", "90 € × 80 %, CFO 1B 3.4b", EUR),
    ("cap", "Nachfragedeckel verkaufte Stunden", (840, 840, 840, 840), "E", "§7.1, Problemkosten Blatt W1", NUM),
    ("I", "Einführung I", (22000, 22500, 22500, 22500), "G/E", "§8.4", EUR0),
    ("kontr", "Interne Kontrolle", (4950, 5362.5, 5362.5, 5362.5), "E/G", "§7.2, CFO 1B 3.4c", EUR0),
    ("pflege", "Pflege Blanco", (2340, 3120, 3120, 3120), "E aus G", "§7.2, GF 1B 3.2a, CFO 1B 3.4d", EUR0),
    ("betr", "Externe Betreuung (Dienstleister)", (3000, 3000, 3000, 3000), "G", "CFO 2B 1.4", EUR0),
    ("schul", "Schulung", (0, 5000, 0, 5000), "G (Obergrenze)", "CFO 2B 1.4", EUR0),
    ("lz_alt", "Lizenzen bisher (§7.2)", (1020, 5580, 1440, 5580), "E", "Stack A / Stack C / Stack A / Stack C", EUR0),
]
r = 4
for key, label, vals, ken, src, fmt in brows:
    B[key] = r
    pb.cell(row=r, column=1, value=label)
    for col, v in zip(CASES, vals):
        cell = pb[f"{col}{r}"]; cell.value = v; cell.font = BLUE; cell.number_format = fmt
    pb.cell(row=r, column=6, value=ken)
    pb.cell(row=r, column=7, value=src)
    r += 1
B["lz_neu"] = r
pb.cell(row=r, column=1, value="Lizenzen neu (Team-Workflow EU)")
for col, ref in zip(CASES, (f"C{M['jahr']}", f"E{M['jahr']}", f"E{M['jahr']}", f"E{M['x_worst']}*12")):
    cell = pb[f"{col}{r}"]; cell.value = f"='Monat & Jahr'!{ref}"; cell.font = GRN; cell.number_format = EUR0
pb.cell(row=r, column=6, value="E")
pb.cell(row=r, column=7, value="günstig = Fall niedrig, ungünstig = Fall hoch; Ausblick = Claude EU + Datenbank, Fall hoch")
r += 1
B["L_alt"] = r
pb.cell(row=r, column=1, value="L bisher").font = BOLD
for col in CASES:
    pb[f"{col}{r}"] = f"=SUM({col}{B['kontr']}:{col}{B['schul']})+{col}{B['lz_alt']}"; pb[f"{col}{r}"].number_format = EUR0
pb.cell(row=r, column=7, value="Probe: 11.310 / 22.062,50 / 12.922,50 € wie §7.2")
r += 1
B["L_neu"] = r
pb.cell(row=r, column=1, value="L neu").font = BOLD
for col in CASES:
    cell = pb[f"{col}{r}"]; cell.value = f"=SUM({col}{B['kontr']}:{col}{B['schul']})+{col}{B['lz_neu']}"
    cell.number_format = EUR0; cell.fill = SUM; cell.font = BOLD
r += 1
B["Ld"] = r
pb.cell(row=r, column=1, value="Unterschied L neu − L bisher")
for col in CASES:
    pb[f"{col}{r}"] = f"={col}{B['L_neu']}-{col}{B['L_alt']}"; pb[f"{col}{r}"].number_format = EUR0
r += 1
B["Lsh"] = r
pb.cell(row=r, column=1, value="Anteil Tool-Kosten an L neu")
for col in CASES:
    pb[f"{col}{r}"] = f"={col}{B['lz_neu']}/{col}{B['L_neu']}"; pb[f"{col}{r}"].number_format = PCT
r += 1
pb.cell(row=r, column=1, value="Z_A für die Schwellen unten")
B["zs"] = r
c = pb[f"B{r}"]; c.value = 0.3; c.font = BLUE; c.number_format = PCT; c.fill = YEL
pb.cell(row=r, column=7, value="CFO-Hürde 30 % (CFO 2B 1.5)")
r += 1
for key, label, which in (("kd_alt", "k für Kostendeckung ab Monat 1, L bisher", "L_alt"), ("kd_neu", "k für Kostendeckung ab Monat 1, L neu", "L_neu")):
    B[key] = r
    pb.cell(row=r, column=1, value=label).font = BOLD if which == "L_neu" else BLK
    for col in CASES:
        cell = pb[f"{col}{r}"]
        cell.value = f"={col}{B[which]}/(320*{col}{B['h']}*$B${B['zs']}*{col}{B['q']}*{col}{B['db']})"
        cell.number_format = NUM2
        if which == "L_neu": cell.fill = SUM
    pb.cell(row=r, column=7, value="k ≥ L ÷ (320 × h × Z_A × q × 72 €): Nettonutzen ≥ 0 (CFO 2B 1.4). Gilt, solange der Nachfragedeckel nicht greift. Spanne k = 0,125–0,7 (§8.2)")
    r += 1

r += 1
pb.cell(row=r, column=1, value="Payback in Monaten: I ÷ ((min(320 × k × h × Z_A × q; 840) × 72 € − L) ÷ 12); 'kein' = Nettonutzen ≤ 0").font = BOLD
r += 1
hdr = ["k", "Z_A", "günstig bisher", "günstig neu", "ungünstig bisher", "ungünstig neu", "ungünst. o. S. bisher", "ungünst. o. S. neu", "Ausblick (Claude EU + DB)"]
for i, l in enumerate(hdr, 1):
    c = pb.cell(row=r, column=i, value=l); c.font, c.fill = HDR, HFILL
for col in "HI":
    pb.column_dimensions[col].width = 18
r += 1
ks = [0.25, 0.5, 0.6, 0.7, 1.0]
zs = [0.3, 0.5, 0.7]
combos = [("B", "L_alt"), ("B", "L_neu"), ("C", "L_alt"), ("C", "L_neu"), ("D", "L_alt"), ("D", "L_neu"), ("E", "L_neu")]
for k in ks:
    for z in zs:
        kc = pb.cell(row=r, column=1, value=k); kc.font = BLUE; kc.number_format = NUM2
        zc = pb.cell(row=r, column=2, value=z); zc.font = BLUE; zc.number_format = PCT
        for i, (case, which) in enumerate(combos):
            col = chr(ord("C") + i)
            sold = f"MIN(320*$A{r}*${case}${B['h']}*$B{r}*${case}${B['q']},${case}${B['cap']})"
            net = f"({sold}*${case}${B['db']}-${case}${B[which]})"
            cell = pb[f"{col}{r}"]
            cell.value = f'=IF({net}<=0,"kein",${case}${B["I"]}/({net}/12))'
            cell.number_format = MON
        r += 1
pb.cell(row=r + 1, column=1, value="Probe gegen §8.3 (bisher): k = 0,5 / Z_A = 50 % → 12,6 / 70,0 / 20,8 Monate; k = 1 / 30 % → 9,6 / 29,9 / 14,9 Monate.")
pb.cell(row=r + 2, column=1, value="Lesart: 'neu' unterscheidet sich von 'bisher' nur durch die Tool-Kosten. Der Payback hängt an k und Z_A, nicht an den Modellpreisen.")
pb.freeze_panes = "A4"

for ws in wb.worksheets:
    for row in ws.iter_rows():
        for c in row:
            f = c.font
            c.font = Font(name=F, bold=f.bold, color=f.color, size=f.size)
            c.alignment = Alignment(wrap_text=True, vertical="top")
    ws.sheet_view.zoomScale = 110

wb.save(OUT)
print("ok", OUT)
