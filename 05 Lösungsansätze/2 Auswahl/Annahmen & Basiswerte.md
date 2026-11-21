---
typ: analyse
status: entwurf
stand: 2026-11-21
tags: [analyse, annahmen, basiswerte, business-case, sensitivität, poc, fragerunde-3]
quelle: "Volltexte R1–R3 (Gruppen 1A, 1B, 1C, 2B), Iteration 1"
quelldateien:
  - "[[99 Quellen/Interviews Iteration 1/Iteration1_R1_Schadinsky.docx]]"
  - "[[99 Quellen/Interviews Iteration 1/Iteration1_R2_Alexingen.docx]]"
  - "[[99 Quellen/Interviews Iteration 1/Iteration1_R3_Blanco.docx]]"
---

# Annahmen & Basiswerte

> [!important] Spielregeln dieser Datei (Vorgabe Dozent, über Projektmanager, 21.11.2026)
> - Interviewzahlen sind **richtig und endgültig**. Spalte „Basiswert“ = Interviewzahl mit Code. Keine eigenen Spannen um Interviewzahlen.
> - Eine Spanne gibt es nur, wo das Interview selbst eine nennt (z. B. 85–95 €/h). Gerechnet wird mit **unterem und oberem Wert**. Das ersetzt die Fälle „pessimistisch/optimistisch“: **Fall A** = ungünstige Enden aller Spannen, **Fall B** = günstige Enden.
> - Fehlt eine Zahl ganz, ist sie eine **Lücke**. Sie wird als **Annahme** (Platzhalter) markiert, und es steht der **Schwellwert** dabei, ab dem das CFO-Kriterium erfüllt ist. Nur diese Lücken sind Kandidaten für Fragerunde 3.
> - Fragerunde 2 entfällt für uns. Es gibt keine Daten daraus. Alle Codes stammen aus Iteration 1.

Grundlage: [[Kandidaten Einsatzbereiche]], [[Leitplanken für KI-Agenten]], [[Widersprüche & Datenlücken]], [[Volltext Iteration 1 – Ernie Schadinsky]], [[Volltext Iteration 1 – Gisela von Alexingen]], [[Volltext Iteration 1 – Matteo Blanco]], [[Fragen 1B – Entwurf]] (zeigt die Lücken, die Runde 2 schließen sollte). Die Volltexte enthalten nur die Gruppen 1A, 1B, 1C und 2B.

## 0. CFO-Kriterien und Rechenregeln

| Kriterium | Wert | Code |
|---|---|---|
| Zeitersparnis im Pilotprozess, inkl. Prüfzeit | ≥ 30 % | CFO 2B 1.5, CFO 1A 1.4 |
| freigesetzte PL-Stunden, hochgerechnet | ≥ 400 h/Jahr | CFO 2B 1.5 |
| Amortisation der Einführung | Ziel 12 Monate, absolute Grenze 18 | CFO 1A 1.1, CFO 2B 1.4, CFO 2B 1.5 |
| laufende Kosten ab Monat 1 durch Nutzen gedeckt | Nutzen/Monat ≥ Kosten/Monat | CFO 2B 1.4 |
| Pilot extern | ≤ 10.000 € (Obergrenze, kein Startwert) | CFO 1A 1.1, GF 1B 1.6a, GF 2B 1.4a |
| Lizenzen/API im Dauerbetrieb | ≤ 1.000 €/Monat, festes Kostendach | CFO 1C 1.1 |
| zusätzlich (GF, kein CFO-Kriterium) | Standardbericht „heute einen Arbeitstag und danach einen halben“ = 50 % | GF 2B 1.2 |

**Rechenregeln**
- **Wert einer freigesetzten PL-Stunde (Kapazitätssicht):** Verrechnungssatz × 80 % Deckungsbeitrag. So begründet die CFO selbst die 400-h-Hürde (CFO 2B 1.5, CFO 1C 1.1). Fall A: 85 × 0,8 = **68 €/h**, Fall B: 95 × 0,8 = **76 €/h**. Gilt nur, wenn die Stunden in zusätzlichen Aufträgen landen (CFO 1A 1.4). Die Nachfrage ist vorhanden: Es werden 10–15 % aller Anfragen abgelehnt oder geschoben (GF 1C 1.3). Zum Vergleich die **Kostensicht** mit 60 €/h (CFO 1A 1.4).
- **Einführungskosten I** = Pilot extern + Pilot intern. Die CFO rechnet die interne Zeit mit („gut 12.000 Euro, die ich mitrechne“, CFO 1A 1.1).
- **Payback** = I / ((Nutzen/Jahr − laufende Kosten/Jahr) / 12). **Annahme:** netto gerechnet und ab Start des Dauerbetriebs gezählt. Im Pilot gibt es keinen Nutzen, weil Parallelbetrieb gilt (GF 2B 1.4a). Die Definition ist nicht belegt, siehe Lücke L8.
- **Gleiche Kostenstruktur für alle Kandidaten.** **Annahme:** Der CFO-Rahmen (CFO 2B 1.4) gilt je Agent, nicht je Kandidat verschieden.

**Daraus folgt für alle Kandidaten die Stundenzahl, ab der das jeweilige Kriterium erfüllt ist:**

| Kriterium | Formel | Fall A (68 €/h, L 30 T€, I 28.720 €) | Fall B (76 €/h, L 20 T€, I 22.480 €) |
|---|---|---|---|
| 400 h | fest | 400 h | 400 h |
| laufende Kosten gedeckt | L / w | 30.000 / 68 = **441 h** | 20.000 / 76 = **263 h** |
| Payback ≤ 12 Monate | (L + I) / w | 58.720 / 68 = **864 h** | 42.480 / 76 = **559 h** |
| Payback ≤ 18 Monate | (L + I · 12/18) / w | 49.147 / 68 = **723 h** | 34.987 / 76 = **460 h** |
| Payback ≤ 12, Kostensicht 60 €/h | (L + I) / 60 | **979 h** | **708 h** |

> [!note] [Deutung]
> Bei diesen Kosten ist **nicht die 400-h-Hürde bindend, sondern die Amortisation**. In Fall A verlangt schon „laufende Kosten gedeckt“ 441 h. Die CFO leitet die 400 h aus der Deckung von knapp 30 T€ laufenden Kosten ab (CFO 2B 1.5). Für die Rückzahlung der Einführungskosten bleibt bei 400 h fast nichts übrig.

## 1. Annahmenregister

### 1.1 Gemeinsame Größen (Kosten und Sätze)

| Größe | Basiswert | Bandbreite (min–max) | Quelle | Einfluss auf CFO-Kriterium | Runde 3 (Stichwort) |
|---|---|---|---|---|---|
| PL interner Kostensatz | 60 €/h | – | CFO 1A 1.1, CFO 1A 1.4, CFO 2B 1.2 | Pilot intern, Kostensicht | – |
| PL-Verrechnungssatz | 85–95 €/h | 85–95 (Interview) | GF 1B 1.8a, CFO 1A 1.4, CFO 2B 1.2 | Payback | – |
| Deckungsbeitrag auf Zusatzumsatz | 80 % | – | CFO 1C 1.1, CFO 2B 1.5 | Payback | – |
| Wert je freigesetzter PL-h | 68–76 €/h | 68–76 (abgeleitet) | Verrechnungssatz × 80 %, CFO 2B 1.5 | Payback, lfd. Kosten gedeckt | – |
| Pilot extern | 10.000 € | – (Obergrenze) | CFO 1A 1.1, GF 1B 1.6a, GF 2B 1.4a | Payback | – (Marktangebot, kein Interviewthema) |
| Pilot-Laufzeit | **Widerspruch #2:** GF ≤ 3 Monate / CFO 6 Monate | 3–6 | GF 2B 1.4a vs. CFO 1A 1.1 | Payback, über interne Kosten | **Laufzeit und Besetzung** |
| Pilot-Besetzung | GF: Blanco + 1–2 MA, je ≤ 1 Tag/Woche. CFO: 1 PL, 1 Tag/Woche | 2–3 Personen (GF) | GF 2B 1.4a, CFO 1A 1.1 | Payback | s. o. |
| Pilot intern | CFO-Version: 1 × 8 h × 26 Wo × 60 € = **12.480 €** („gut 12.000“). GF-Version: 2–3 × 8 h × 13 Wo × 60 € = **12.480–18.720 €** | 12.480–18.720 | CFO 1A 1.1, GF 2B 1.4a. 3 Monate = 13 Wochen | Payback | s. o. |
| Interner Kostensatz Blanco (Fachkoordinator) | **Lücke** | – | **Annahme 60 €/h** (wie PL). Die CFO hat Sätze je Rolle (CFO 1C 1.3), nennt aber nur PL und Assistenz | Pilot intern in der GF-Version | **Kostensatz Fachkoordinator** |
| Einführung gesamt I | 22.480–28.720 € | Fall B / Fall A | Summe der Zeilen oben | Payback | – |
| Laufende Kosten gesamt L | 20.000–30.000 €/Jahr | 20–30 T€ (Interview) | CFO 2B 1.4, CFO 1A 1.1, GF 1B 1.6a | Payback, lfd. Kosten gedeckt | – |
| davon Lizenzen/API | ≤ 12.000 €/Jahr (≤ 1.000 €/Monat) | – (Obergrenze) | CFO 1C 1.1, CFO 2B 1.4 | ≤ 1.000 €/Monat | – (Anbieterpreis, nicht prüfbar ohne Angebot) |
| davon interne Kontrolle | ~5.000 €/Jahr (5 % eines PL) | – | CFO 2B 1.4 | lfd. Kosten | **Kontrolle = Prüfzeit?** (L9) |
| davon Betreuung / Schulung | ≤ 3.000 / ≤ 5.000 €/Jahr | – (Obergrenzen) | CFO 2B 1.4 | lfd. Kosten | – |
| Payback-Definition | **Lücke** (netto/brutto, Zählbeginn) | – | **Annahme:** netto, ab Dauerbetrieb. CFO 1A 1.1 und 2B 1.4 sagen nur „nach 12 Monaten zurück“ | Payback | **Payback netto, ab wann?** (L8) |
| Arbeitstag | 8 h | – | 40-h-Woche, GF 1B 1.8a. **Annahme:** 5-Tage-Woche | Umrechnung „ein Arbeitstag“ | – |

### 1.2 K1 Bericht-Agent (Standardbericht)

| Größe | Basiswert | Bandbreite (min–max) | Quelle | Einfluss auf CFO-Kriterium | Runde 3 (Stichwort) |
|---|---|---|---|---|---|
| Einzelaufträge/Jahr | ~1.000 | – | GF 1B 1.2b, CFO 2B 1.2, BL 1B 1.8a | Volumen | – |
| davon Abrufe aus Rahmenverträgen | „weit über die Hälfte“ (> 500) | – | GF 1B 1.2b, BL 1B 1.8a | Volumen (Obergrenze für N) | – |
| **Standardberichte/Jahr N** | **Lücke L1** | – | **Annahme 250** (Teamannahme, → [[Annahme Standardberichte pro Jahr]]): jeder zweite der > 500 Abrufe erzeugt einen eigenen Standardbericht. Gegengeprüft über Umsatz und Kapazität. Obergrenze 500 (jeder Abruf, BL 1A 1.1) ist nach dem Kapazitätscheck unwahrscheinlich | 400 h, Payback, lfd. Kosten | **Zahl Standardberichte 2025** |
| **nutzbarer Anteil a** (ohne Drittverarbeitungsverbot) | **Lücke L2** | – | **Annahme (Platzhalter) 100 %**. Rahmenverträge fast nur mit öffentlichen AG (GF 1B 1.2b), dort oft Vertraulichkeitsklauseln (CFO 2B 1.3b, GF 2B 1.4b). Bundesobjekte fallen im Pilot weg (BL 2B 1.5) | 400 h, Payback | **Drittverarbeitung Rahmenverträge** |
| Stunden je Standardbericht h | 8 h („gut einen Arbeitstag“) | – | BL 1B 1.2, GF 2B 1.2 („einen Arbeitstag“) | 30 % (Nenner), alle h-Kriterien | – |
| Anteil Regelarbeit = Ersparnis brutto s | 70 % | – | BL 1A 1.2 („70 % Regelarbeit und 30 % Kopf“). **Annahme:** Der Agent übernimmt die Regelarbeit vollständig. Das ist delegierbar laut BL 2B 1.4 | 30 %, 400 h, Payback | – (Interviewzahl). Erst der Pilot misst sie |
| **Prüfzeit danach p** (PL prüft den Entwurf) | **Lücke L3** | – | **Annahme (Platzhalter) 1,5 h**: die Hälfte der 3 h Vier-Augen-Prüfung beim größeren 24-WE-Gutachten (BL 1B 1.1b). Leitplanke „Prüfen muss deutlich schneller gehen als Schreiben“ (BL 1A 1.5) | 30 %, 400 h, Payback | **Dauer Vier-Augen-Prüfung Standardbericht** |
| Korrekturschleife Bericht | 1–3 h je Schleife | 1–3 (Interview) | BL 1C 1.3 | Fehlerquote (nicht gerechnet) | – |
| Nacharbeitsquote heute | **Lücke L4** (wird nicht erfasst) | – | CFO 2B 1.2. Ohne Ausgangswert ist „Fehlerquote nicht höher“ nicht prüfbar | Fehlerquote | **Rückläufer je 10 Berichte** |
| Testfälle für Baseline | 15–20 Standardberichte | 15–20 (Interview) | BL 2B 1.5. Gefordert sind 20–30 Vorgänge (CFO 1A 1.4) | Messbarkeit 30 % | – |
| Anteil Proben bei CSV-Laboren | **Lücke** | – | BL 1A 1.3 („zwei unserer Labore“). Wirkt auf das erreichbare s, nicht gerechnet | 30 % | (niedrige Priorität) |

### 1.3 K2 Entsorgungs-Agent

| Größe | Basiswert | Bandbreite (min–max) | Quelle | Einfluss auf CFO-Kriterium | Runde 3 (Stichwort) |
|---|---|---|---|---|---|
| Projekte mit Abfallmanagement | 40–50/Jahr | 40–50 (Interview) | BL 1B 1.8a | Volumen | – |
| Fraktionen je typischem Projekt | 8 | – | BL 1B 1.8b (24-WE-Projekt, „typisches Projekt“ BL 1B 1.1a). Große Bauvorhaben 20–30 (BL 1B 1.8a, GF 2B 1.6) | Volumen | – |
| **Fraktionen/Jahr F** | **Lücke L5** | – | **Annahme (Platzhalter) 320–400** = 40–50 Projekte × 8. Unterstellt, das 24-WE-Projekt ist der Durchschnitt | 400 h, Payback | **Fraktionen pro Jahr** |
| Stunden je Fraktion (Anfrage, Preisspiegel) h_F | 1,5 h (12 h / 8 Fraktionen) | – | BL 1B 1.8b | alle h-Kriterien | (s. L6) |
| Stunden je Einzel-EN inkl. SBB h_EN | 3,33 h (10 h / 3 EN) | – | BL 1B 1.8b | alle h-Kriterien | – |
| Einzel-Entsorgungsnachweise/Jahr | ~100 | – | BL 1B 1.8a | Volumen | – |
| Gefährliche Fraktion, Gegenbeispiel | ~3 Tage eigene Arbeit von Laborbericht bis bestätigtem EN (1 Fraktion, 40 t Dachpappe) | – | BL 2B 1.1 | zeigt, dass h_F + h_EN je Fall stark schwanken | **h je gefährlicher Fraktion** (L6) |
| Begleitscheine/Jahr | ~700 | – | BL 1B 1.8a | Volumen | – |
| Übernahmescheine/Jahr | ~200 | – | BL 1B 1.8a | nicht gerechnet | – |
| **Zeit je Begleitschein** (Mengenbilanz, Wiegeschein) | **Lücke L7** | – | „Alles von Hand, in Excel“ (BL 1B 1.4b), keine Zeit genannt. **Annahme: 0** (nicht gerechnet) | 400 h, Payback | **Minuten je Begleitschein** |
| SBB-Nachforderungen | ~1 von 5 EN ≈ 20/Jahr; 2–3 Ablehnungen | – | BL 1B 1.8a | Fehlerquote, vermiedene Kosten | – |
| Ersparnis brutto s | **Lücke** | – | **Annahme (Platzhalter) 70 %**, gleich wie K1 (BL 1A 1.2). Für die Entsorgung gibt es keine eigene Quote. Bewusst günstig gewählt, damit ein „nicht bestanden“ belastbar ist | 30 %, 400 h, Payback | – (Pilotmessung) |
| Prüfzeit danach | **Lücke** | – | **Annahme (Platzhalter):** gleicher Anteil wie K1, 1,5 h / 8 h = 18,75 % der heutigen Zeit | 30 %, 400 h | – |
| Vermiedene Kosten (Nachanalysen, Nachforderungen) | 10.000–15.000 €/Jahr | 10–15 T€ (Interview) | CFO 2B 1.1. Enthält **Labor- und Personalkosten**, überschneidet sich also mit den Stunden | Payback, nur wenn die CFO sie anrechnet | **Kostenvermeidung anrechenbar?** (L10) |
| Fehlwürfe | 1.000–3.000 € je Fall | 1–3 T€ (Interview) | BL 1B 1.4a. Entstehen auf der Baustelle, ein Büro-Agent beeinflusst sie kaum | nicht gerechnet | – |

### 1.4 K4 Anfrage- und Angebots-Agent (nur Indikation)

| Größe | Basiswert | Quelle | Bemerkung |
|---|---|---|---|
| Angebote/Jahr | ~1.400 | CFO 2B 1.2 | – |
| Stunden je Angebot | 2 h aktiv (24-WE-Projekt); 3 h Angebot + Auftrag | BL 1B 1.1b, BL 1B 1.8b | nur ein Projekt, kein Standardangebot |
| Ausschreibungsangebot | 2–3 Tage | GF 1B 1.2c, CFO 2B 1.8 | Anzahl pro Jahr unbekannt |
| Was der Agent nicht darf | Preise, Angebote freigeben | GF 2B 1.3 | Anteil Regelarbeit am Angebot unbekannt |

**Daten reichen nicht für eine Rechnung.** Es fehlen die Stunden je Standardangebot, der Anteil der Abrufe an den 1.400 Angeboten und ein Regelarbeitsanteil. Schwellwerte, wenn alle 1.400 Angebote zählen: 400 h ab **17 min** Nettoersparnis je Angebot (400 / 1.400 = 0,29 h). Payback ≤ 12 ab **24 min** (Fall B, 559 / 1.400) bzw. **37 min** (Fall A, 864 / 1.400). [Deutung] Die Schwelle ist niedrig, K4 ist damit nicht ausgeschlossen. Ohne Stundenwert lässt sich der Kandidat aber nicht prüfen.

## 2. Rechnung je Kandidat

### 2.1 K1 Bericht-Agent

**Rechenweg:** Nettoersparnis je Bericht d = h · s − p. Freigesetzte Stunden H = N · a · d. Zeitersparnis Z = d / h. Nutzen B = H · w.

d = 8 · 0,70 − 1,5 = 5,6 − 1,5 = **4,1 h** je Bericht. Z = 4,1 / 8 = **51,3 %**. Das gilt in beiden Fällen, denn h und s haben keine Spanne. p ist Platzhalter (L3).

| Schritt | Fall A (ungünstige Enden) | Fall B (günstige Enden) |
|---|---|---|
| N · a (Annahme L1, a = 100 %) | 250 | 250 |
| H = 250 · 4,1 | **1.025 h** | **1.025 h** |
| Z | **51,3 %** | **51,3 %** |
| w | 68 €/h | 76 €/h |
| B = H · w | 69.700 € | 77.900 € |
| L | 30.000 € | 20.000 € |
| B − L | 39.700 €/Jahr = 3.308 €/Monat | 57.900 €/Jahr = 4.825 €/Monat |
| I | 10.000 + 18.720 = 28.720 € | 10.000 + 12.480 = 22.480 € |
| **Payback** | 28.720 / 3.308 = **8,7 Monate** | 22.480 / 4.825 = **4,7 Monate** |
| Payback Kostensicht (60 €/h) | 28.720 / ((61.500 − 30.000)/12) = 10,9 Monate | 22.480 / ((61.500 − 20.000)/12) = 6,5 Monate |
| 30 % / 400 h / Payback ≤ 12 / lfd. gedeckt | ja / ja / ja / ja | ja / ja / ja / ja |
| GF-Test 50 % | knapp ja (51,3 %) | knapp ja |

**Lesart:** Das Ergebnis hängt fast nur an den Platzhaltern N · a und p. Maßgeblich sind deshalb die Schwellwerte in Abschnitt 3, nicht die 1.025 h. Mit 250 liegt K1 über allen Schwellen, in Fall A Kostensicht aber nur knapp (Schwelle 239).

### 2.2 K2 Entsorgungs-Agent

**Rechenweg:** Heutige Zeit T = F · h_F + EN · h_EN (Begleitscheine mit 0, Lücke L7). Netto-Anteil = s − Prüfanteil = 70 % − 18,75 % = **51,25 %** (beide Platzhalter). H = 0,5125 · T. Z = 51,3 %.

| Schritt | Fall A (40 Projekte, 68 €/h, L 30 T€, V 10 T€) | Fall B (50 Projekte, 76 €/h, L 20 T€, V 15 T€) |
|---|---|---|
| F = Projekte × 8 (Platzhalter L5) | 320 | 400 |
| F · 1,5 h | 480 h | 600 h |
| EN · 3,33 h = 100 · 3,33 | 333 h | 333 h |
| T | 813 h | 933 h |
| H = 0,5125 · T | **417 h** | **478 h** |
| Z | **51,3 %** | **51,3 %** |
| B = H · w | 28.345 € | 36.353 € |
| B − L | **−1.655 €** | 16.353 €/Jahr = 1.363 €/Monat |
| I | 28.720 € | 22.480 € |
| **Payback (ohne vermiedene Kosten)** | **keiner**, laufende Kosten nicht gedeckt | 22.480 / 1.363 = **16,5 Monate** |
| Payback, falls die CFO V voll anrechnet | 28.720 / ((28.345 + 10.000 − 30.000)/12) = **41,3 Monate** | 22.480 / ((36.353 + 15.000 − 20.000)/12) = **8,6 Monate** |
| 30 % / 400 h / Payback ≤ 12 / lfd. gedeckt | ja / ja (knapp) / **nein** / **nein** | ja / ja / **nein** (≤ 18: ja) / ja |

Den Wert für V voll anzurechnen ist eine Obergrenze. V enthält Personalkosten, die in H schon stecken (CFO 2B 1.1), und ein Agent vermeidet nicht jede Nachanalyse.

## 3. Sensitivität: Welche Annahmen kippen das Ergebnis?

Jeweils eine Größe verändert, der Rest wie in Abschnitt 2.

| # | Kandidat | Annahme (Lücke) | Kriterium | Schwellwert | Platzhalter | Kippt? |
|---|---|---|---|---|---|---|
| 1 | K1 | **Nutzbare Standardberichte N · a** (L1, L2) | 400 h | **≥ 98** Berichte/Jahr (400 / 4,1) | 250 | nein, großer Abstand |
| | | | lfd. Kosten gedeckt | ≥ 108 (A) / ≥ 65 (B) | | |
| | | | **Payback ≤ 12** | **≥ 211 (A) / ≥ 137 (B)** | | Abstand bei 250 klein in Fall A (211). Kippt, wenn weniger als ~42 % der Abrufe nutzbare Standardberichte sind |
| | | | Payback ≤ 18 | ≥ 177 (A) / ≥ 113 (B) | | |
| | | | Payback ≤ 12, Kostensicht | ≥ 239 (A) / ≥ 173 (B) | | |
| 2 | K1 | **Prüfzeit p** (L3) | 30 % | **≤ 3,2 h** je Bericht (5,6 − p ≥ 2,4) | 1,5 h | nein |
| | | | GF-Test 50 % | ≤ 1,6 h | | **ja, knapp**: ab 1,6 h verfehlt K1 den „halben Tag“ |
| | | | Payback ≤ 12 | hängt mit N zusammen, siehe Matrix unten | | |
| 3 | K1 | **Pilot intern** (Widerspruch #2, Besetzung) | Payback ≤ 12 | bei N · a = 250 noch erfüllt. Bei N · a nahe der Schwelle zählt jede Person: Fall A mit 3 Personen braucht 211 Berichte, mit 2 Personen (I = 22.480 €) 189 | 12.480–18.720 € | nur im Grenzbereich |
| 4 | K2 | **Fraktionen/Jahr F** (L5) | 400 h | **≥ 299** | 320–400 | **ja, knapp** (Fall A nur 7 % über der Schwelle) |
| | | | lfd. Kosten gedeckt | ≥ 352 (A) / ≥ 121 (B) | | **ja, Fall A** |
| | | | **Payback ≤ 12** | **≥ 902 (A) / ≥ 505 (B)** | | **ja**: nicht erreicht. Fall B bräuchte ~10 Fraktionen je Projekt statt 8 |
| 5 | K2 | **Stunden je Fraktion h_F** (L6) | Payback ≤ 12 | **≥ 1,9 h (B) / ≥ 4,2 h (A)** statt 1,5 h | 1,5 h (Interview, 1 Projekt) | **ja**: Das Schulbeispiel (BL 2B 1.1, ~3 Tage für 1 Fraktion) spricht für mehr als 1,5 h bei gefährlichem Abfall |
| 6 | K2 | **Zeit je Begleitschein** (L7) | Payback ≤ 12 | **≥ 13,5 min (B) / ≥ 75 min (A)** je Begleitschein, bei 700/Jahr | 0 | **ja, Fall B**: Schon eine Viertelstunde je Begleitschein bringt K2 auf Payback ≤ 12 |
| 7 | K2 | **Vermiedene Kosten anrechenbar** (L10) | Payback ≤ 12 | Fall B: erfüllt Payback ≤ 12, wenn ≥ 6.127 €/Jahr anrechenbar sind (B + V − L ≥ I → V ≥ 22.480 + 20.000 − 36.353). Bei voller Anrechnung (15 T€) 8,6 Monate. Fall A: nicht erreichbar (bräuchte V ≥ 30.375 €) | 0 | **ja, Fall B** |
| 8 | beide | **Payback-Definition** (L8) | Payback ≤ 12 | Brutto statt netto senkt die Schwelle in Fall A von 864 h auf I / w = 422 h. Zählbeginn ab Pilotstart verlängert jeden Payback um 3–6 Monate | netto, ab Dauerbetrieb | **ja, K2 Fall B**: 16,5 Monate netto, brutto 22.480 / (36.353/12) = 7,4 Monate |

**Matrix K1: nötige nutzbare Standardberichte pro Jahr je Prüfzeit p** (h = 8, s = 70 %)

| p (h je Bericht) | d (h) | 400 h | Payback ≤ 12, Fall B | Payback ≤ 12, Fall A | 30 % erfüllt? |
|---|---|---|---|---|---|
| 0,5 | 5,1 | 79 | 110 | 170 | ja |
| 1,0 | 4,6 | 87 | 122 | 188 | ja |
| 1,5 | 4,1 | 98 | 137 | 211 | ja |
| 2,0 | 3,6 | 112 | 156 | 240 | ja |
| 2,5 | 3,1 | 130 | 181 | 279 | ja |
| 3,0 | 2,6 | 154 | 215 | 333 | ja |
| > 3,2 | < 2,4 | – | – | – | **nein** |

**Die kippenden Annahmen, nach Wirkung:**
1. **K1: Zahl nutzbarer Standardberichte (L1 × L2).** K1 erfüllt die 400 h ab 98 und den Payback ≤ 12 ab 137–211 Berichten pro Jahr (bei p = 1,5 h). Interview-Anker: > 500 Abrufe. Teamannahme 250 liegt darüber (Payback 4,7–8,7 Monate), in Fall A aber nur mit 39 Berichten Abstand.
2. **K1: Prüfzeit je Entwurf (L3).** Bis 3,2 h bleibt die 30-%-Hürde erfüllt. Jede halbe Stunde mehr erhöht die nötige Berichtszahl für den Payback um 12–54.
3. **K2: Fraktionen pro Jahr und Stunden je Fraktion (L5, L6).** Payback ≤ 12 erst ab 505 Fraktionen (B) oder ab 1,9 h je Fraktion.
4. **K2: Zeit je Begleitschein (L7).** Ab 13,5 min je Begleitschein besteht K2 in Fall B.
5. **Beide: Payback-Definition und Anrechnung vermiedener Kosten (L8, L10).** Sie entscheiden K2 in Fall B, ohne dass sich eine Stunde ändert.

## 4. Fazit [Deutung]

- **K1 besteht** mit den Interviewzahlen alle vier rechenbaren CFO-Kriterien, in beiden Fällen. Das gilt **nur unter Annahmen** für drei Lücken: die Zahl der Standardberichte, ihren nutzbaren Anteil und die Prüfzeit. Robust ist die Zeitersparnis: 51 % bei Prüfzeiten bis 3,2 h. Kritisch ist der Payback: Er braucht mindestens 137–211 nutzbare Standardberichte. Bei der Teamannahme von 250 sind es 4,7–8,7 Monate. Den GF-Test („halber Tag“) besteht K1 nur bei einer Prüfzeit unter 1,6 h.
- **K2 besteht nicht** mit Interviewzahlen und Platzhaltern. 30 % und 400 h gehen knapp durch, der Payback ≤ 12 Monate scheitert in beiden Fällen (Fall A: kein Payback, Fall B: 16,5 Monate). K2 besteht nur, wenn Fall B mit einer zusätzlichen Annahme zusammenkommt: ≥ 13,5 min je Begleitschein, ≥ 1,9 h je Fraktion, angerechnete vermiedene Kosten ≥ 6,1 T€ oder ein Brutto-Payback.
- **K4** lässt sich nicht rechnen. Die Schwelle ist niedrig (17–37 min je Angebot).
- Bindend ist bei allen Kandidaten der **Payback**, nicht die 400-h-Hürde (Abschnitt 0).
- „Fehlerquote nicht höher“ ist für keinen Kandidaten prüfbar, weil es keine Nacharbeitsquote gibt (L4).

## 5. Lücken für Fragerunde 3 (nur fehlende Zahlen, nach Wirkung sortiert)

| Nr | Lücke | Zielperson | Kippt |
|---|---|---|---|
| L1 | Zahl der Standardberichte 2025 | CFO | K1 Payback |
| L3 | Dauer der Prüfung eines Standardberichts (Vier-Augen) | BL | K1 GF-Test, Payback |
| L2 | Anteil der Rahmenverträge, die eine Drittverarbeitung (EU-Cloud) ausschließen | CFO | K1 Payback |
| L8 | Payback-Definition: netto oder brutto, Zählbeginn | CFO | K2 Fall B |
| W#2 | Pilot: Laufzeit und Zahl der Beteiligten (Widerspruch, keine Lücke im engeren Sinn) | GF | Pilot intern, K1 im Grenzbereich |
| L5 / L6 | Fraktionen pro Jahr; Stunden je gefährlicher Fraktion | BL | K2 Payback |
| L7 | Minuten je Begleitschein (Mengenbilanz, Wiegeschein) | BL | K2 Fall B |
| L10 | Werden vermiedene Nachanalysekosten angerechnet? | CFO | K2 Fall B |
| L9 | Ist die interne Kontrolle (5 % PL, 5 T€) dieselbe Zeit wie die Prüfzeit je Vorgang? | CFO | Doppelzählung in L |
| L4 | Nacharbeitsquote (Rückläufer je 10 Berichte) | BL | Kriterium Fehlerquote |
| – | Interner Kostensatz Fachkoordinator | CFO | Pilot intern (gering) |

## 6. Abweichungen der Volltexte von den bisherigen Notizen

| # | Notiz | Notiz sagt | Volltext sagt | Folge |
|---|---|---|---|---|
| 1 | [[Leitplanken für KI-Agenten]] §4 | Pilot intern „≈ 12 T€ bei 6 Monaten“ | 12 T€ gelten für **einen** PL (CFO 1A 1.1). Der GF-Rahmen erlaubt Blanco + 1–2 MA, **je** ≤ 1 Tag/Woche (GF 2B 1.4a) | Pilot intern 12.480–18.720 €. Die Laufzeit allein entscheidet nicht, die Zahl der Personen schon |
| 2 | [[Kandidaten Einsatzbereiche]] K2 | Stunden nur 1,5 h/Fraktion und 3,3 h/EN | Schulbeispiel: „vielleicht drei Tage“ eigene Arbeit für **eine** gefährliche Fraktion (BL 2B 1.1) | Der Aufwand je Fraktion schwankt stark. Die Hochrechnung K2 ist eher eine Untergrenze |
| 3 | [[Kandidaten Einsatzbereiche]] K2 | 10–15 T€ Nachanalysen als zusätzliche Kostensicht | „Labor- **und Personalkosten**“ (CFO 2B 1.1) | Doppelzählung mit den Stunden möglich |
| 4 | [[Kandidaten Einsatzbereiche]] K1 | „Standardbericht ≈ 8 h“ | „**gut** einen Arbeitstag“ (BL 1B 1.2) | 8 h sind die Untergrenze. Nach der Vorgabe wird mit 8 h gerechnet |
| 5 | [[Kandidaten Einsatzbereiche]] K1 | „GF-Ziel halbieren“ | Zustimmungsschwelle des GF: „einen Arbeitstag und danach einen halben, bin ich dabei“ (GF 2B 1.2) | Das ist eine 50-%-Hürde, strenger als die 30 % der CFO. Sie fehlt in den Leitplanken |
| 6 | [[Kandidaten Einsatzbereiche]] K1 | Ersparnis = GF-Ziel 50 % | Interviewzahl: 70 % Regelarbeit (BL 1A 1.2) | Neue Basis s = 70 %, die Prüfzeit wird abgezogen |
| 7 | [[Leitplanken für KI-Agenten]] §4 | interne Kontrolle 5 T€ als eigener Posten | 5 % eines PL ≈ 85–88 h/Jahr (CFO 2B 1.4). K1 braucht bei 1,5 h Prüfzeit und 250 Berichten 375 h | Entweder rechnet die CFO mit viel kürzerer Prüfzeit, oder es sind zwei verschiedene Posten (L9) |
| 8 | Auftrag „Payback ≤ 12 Monate“ | harte Grenze | 12 Monate sind das Ziel, 18 die „absolute Grenze“ (CFO 1A 1.1). CFO 2B 1.5 nennt für den Dauerbetrieb nur „höchstens 18 Monate“ | K2 Fall B (16,5 Monate) besteht die 18-Monats-Grenze |
| 9 | [[Leitplanken für KI-Agenten]] §5 | 400 h als Wirtschaftlichkeitshürde | Die CFO begründet 400 h mit der Deckung von knapp 30 T€ laufenden Kosten (CFO 2B 1.5), nicht mit der Amortisation | Payback ≤ 12 braucht bei diesen Kosten 559–864 h (Abschnitt 0) |
| 10 | [[Kandidaten Einsatzbereiche]] K2 | Volumen 40–50 Projekte, ~100 EN, ~700 Begleitscheine | Zusätzlich ~200 Übernahmescheine und ~20 SBB-Nachforderungen/Jahr (1 von 5 EN) (BL 1B 1.8a) | ergänzt, nicht gerechnet |

Siehe auch: [[Kandidaten Einsatzbereiche]], [[Leitplanken für KI-Agenten]], [[Widersprüche & Datenlücken]], [[Business Benefit & AI Benefit Matrix]]
