---
typ: analyse
status: entwurf
stand: 2026-12-11
tags: [analyse, annahmen, basiswerte, business-case, sensitivität, poc, fragerunde-3, payback, asbest, kosten, poc-umfang]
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

> [!warning] Stand 02.12.2026: Runde 3 eingearbeitet, Payback neu ([[Prüfprotokoll]] 02.12., M3)
> - **Gültig ist Abschnitt 7** (Payback nach den Regeln der CFO, CFO 1B 3.4). Die Abschnitte 0, 2, 3 und 4 rechnen mit Werten, die durch Runde 3 überholt sind: 250 Standardberichte (jetzt 320 ± 10 %, CFO 1B 3.1), 8 h je Bericht (jetzt 7,5–8 h, BL 1B 3.2c), 68–76 € je freigesetzter Stunde (jetzt 43–50 €, CFO 1B 3.4b), Einführung 22.480–28.720 € (jetzt ~22.000 €, CFO 1B 3.4b), laufende Kosten pauschal 20–30 T€ (jetzt postenweise, Abschnitt 7.2). Die alten Werte bleiben zur Nachvollziehbarkeit stehen und sind als **überholt (02.12.2026, Code)** markiert.
> - Die K2-Rechnung (Abschnitt 2.2) ist **nicht** neu gerechnet. Mit 43–50 € statt 68–76 € je freigesetzter Stunde fällt sie noch schlechter aus.
> - **Bereinigt nach CFO-Prüfung (02.12.2026):** gültig sind §7.1–7.6 (eine Payback-Tabelle in §7.3, Mindestquoten in §7.4). Die erste Fassung von §7 steht als überholt in §7.7.
> - Kennung in Abschnitt 7: **G** genannt (mit Code) · **E** errechnet (Rechenweg daneben) · **A** Annahme (mit Begründung).

> [!warning] Stand 11.12.2026: PoC-Umfang „Asbest ja/nein“ ([[Entscheidungslog]] #29)
> §7 rechnet mit dem **ganzen Kurzbericht** und bleibt als **Vollumfang-Szenario V** gültig. Das **Asbest-Szenario A**, die vollständige Kostenseite (Aufbau, Pilot, laufend), der Widerspruch „400 h decken knapp 30 T€“ und der Zwischenstand stehen in **§8 Asbest-Umfang (Stand 11.12.)**. Kurz: Ein Dauerbetrieb nur mit Asbest reißt bei 30 % Ersparnis die 400-h-Hürde und den Payback, **wenn die wirksame Abdeckung k ≤ 0,5 ist**. Das kritische k für 400 h liegt bei 0,52–0,56; k beruht auf einer schwach begründeten Annahme (§8.2). **Einführungskosten I korrigiert auf 22.000–22.500 €** (§8.4). Die Wirkung auf §7 steht dort als Vermerk; §7 selbst ist nicht umgeschrieben.

Grundlage: [[Kandidaten Einsatzbereiche]], [[Leitplanken für KI-Agenten]], [[Widersprüche & Datenlücken]], [[Volltext Iteration 1 – Ernie Schadinsky]], [[Volltext Iteration 1 – Gisela von Alexingen]], [[Volltext Iteration 1 – Matteo Blanco]], [[Fragen 1B – Entwurf]] (zeigt die Lücken, die Runde 2 schließen sollte). Die Volltexte enthalten nur die Gruppen 1A, 1B, 1C und 2B.

## 0. CFO-Kriterien und Rechenregeln

| Kriterium | Wert | Code |
|---|---|---|
| Zeitersparnis im Pilotprozess, inkl. Prüfzeit | ≥ 30 % | CFO 2B 1.5, CFO 1A 1.4 |
| freigesetzte PL-Stunden, hochgerechnet | ≥ 400 h/Jahr | CFO 2B 1.5 |
| Amortisation der Einführung | Ziel 12 Monate, absolute Grenze 18; **netto, ab Start Dauerbetrieb** (neu 02.12.2026) | CFO 1A 1.1, CFO 2B 1.4, CFO 2B 1.5; CFO 1B 3.4a, 3.4b |
| laufende Kosten ab Monat 1 durch Nutzen gedeckt | Nutzen/Monat ≥ Kosten/Monat | CFO 2B 1.4 |
| Pilot extern | ≤ 10.000 € (Obergrenze, kein Startwert) | CFO 1A 1.1, GF 1B 1.6a, GF 2B 1.4a |
| Lizenzen/API im Dauerbetrieb | ≤ 1.000 €/Monat, festes Kostendach | CFO 1C 1.1 |
| zusätzlich (GF, kein CFO-Kriterium) | Standardbericht „heute einen Arbeitstag und danach einen halben“ = 50 % | GF 2B 1.2 |

**Rechenregeln**
- **Wert einer freigesetzten PL-Stunde (Kapazitätssicht):** ~~Verrechnungssatz × 80 % Deckungsbeitrag … Fall A: 85 × 0,8 = 68 €/h, Fall B: 95 × 0,8 = 76 €/h~~ **überholt (02.12.2026, CFO 1B 3.4b)**. Neu: 90 € × 80 % = **72 € je verkaufter Stunde**, davon werden nur **60–70 %** der freigesetzten Stunden verkauft → **43–50 € je freigesetzter PL-Stunde** (E: 72 × 0,6 = 43,2; 72 × 0,7 = 50,4). Gilt nur, wenn die Stunden in zusätzlichen Aufträgen landen (CFO 1A 1.4, CFO 1B 3.5b). ~~Die Nachfrage ist vorhanden: Es werden 10–15 % aller Anfragen abgelehnt oder geschoben (GF 1C 1.3).~~ **überholt (02.12.2026, CFO 1B 3.5a):** rund 80 Absagen und Abwehrangebote 2025; die verlorenen Anfragen binden höchstens 290–840 PL-h ([[Problemkosten]] Blatt W1), siehe §7.1 (Nachfragedeckel) und §7.3 (Variante 290 h). Zum Vergleich die **Kostensicht** mit 60 €/h (CFO 1A 1.4).
- **Einführungskosten I** = Pilot extern + Pilot intern. Die CFO rechnet die interne Zeit mit („gut 12.000 Euro, die ich mitrechne“, CFO 1A 1.1). **Neu:** I ≈ **22.000 €** (CFO 1B 3.4b; 200 interne Pilotstunden ≈ 12.000 €, CFO 1B 3.4d, plus ≤ 10.000 € extern).
- **Payback** = I / ((Nutzen/Jahr − laufende Kosten/Jahr) / 12). ~~**Annahme:** netto gerechnet und ab Start des Dauerbetriebs gezählt … Die Definition ist nicht belegt, siehe Lücke L8.~~ **Jetzt belegt (02.12.2026):** netto, ab Start des Dauerbetriebs, Pilotnutzen zählt nicht (CFO 1B 3.4a, 3.4b). Lücke L8 geschlossen.
- **Gleiche Kostenstruktur für alle Kandidaten.** **Annahme:** Der CFO-Rahmen (CFO 2B 1.4) gilt je Agent, nicht je Kandidat verschieden.

**Daraus folgt für alle Kandidaten die Stundenzahl, ab der das jeweilige Kriterium erfüllt ist** (Tabelle **überholt, 02.12.2026, CFO 1B 3.4b**: w, I und L haben sich geändert; neue Schwellen in §7.4 Mindestquote, Mengenschwelle in §7.3):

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
| PL-Verrechnungssatz | 85–95 €/h; **für die Nutzenrechnung 90 €/h** (neu 02.12.2026) | 85–95 (Interview) | GF 1B 1.8a, CFO 1A 1.4, CFO 2B 1.2; **CFO 1B 3.4b** | Payback | – |
| Deckungsbeitrag auf Zusatzumsatz | 80 % | – | CFO 1C 1.1, CFO 2B 1.5, CFO 1B 3.4b | Payback | – |
| Anteil freigesetzter Stunden, der verkauft wird | **60–70 %** (neu 02.12.2026) | 60–70 (Interview) | CFO 1B 3.4b („realistisch“) | Payback | – |
| Wert je freigesetzter PL-h | ~~68–76 €/h~~ **überholt (02.12.2026, CFO 1B 3.4b)** → **43–50 €/h** | 43,2–50,4 (E) | 90 × 0,8 × 0,6–0,7 | Payback, lfd. Kosten gedeckt | – |
| Pilot extern | 10.000 € | – (Obergrenze) | CFO 1A 1.1, GF 1B 1.6a, GF 2B 1.4a | Payback | – (Marktangebot, kein Interviewthema) |
| Pilot-Laufzeit | **Widerspruch #2:** GF ≤ 3 Monate / CFO 6 Monate | 3–6 | GF 2B 1.4a vs. CFO 1A 1.1 | Payback, über interne Kosten | **Laufzeit und Besetzung** |
| Pilot-Besetzung | GF: Blanco + 1–2 MA, je ≤ 1 Tag/Woche. CFO: 1 PL, 1 Tag/Woche | 2–3 Personen (GF) | GF 2B 1.4a, CFO 1A 1.1 | Payback | s. o. |
| Pilot intern | ~~CFO-Version 12.480 €, GF-Version 12.480–18.720 €~~ **überholt (02.12.2026, CFO 1B 3.4d)** → **200 h, gut 12.000 €** (je Hälfte Blanco und PL) | – | CFO 1B 3.4d; früher CFO 1A 1.1, GF 2B 1.4a | Payback | erledigt |
| Interner Kostensatz Blanco (Fachkoordinator) | ~~Lücke, Annahme 60 €/h~~ **überholt (02.12.2026, CFO 1B 3.4d)** → **65 €/h** intern, 95 €/h Verrechnung | – | CFO 1B 3.4d | Pilot intern, Kontrolle, Pflege | erledigt |
| Einführung gesamt I | ~~22.480–28.720 €~~ **überholt (02.12.2026, CFO 1B 3.4b)** → **~22.000 €** | – | CFO 1B 3.4b | Payback | – |
| Laufende Kosten gesamt L | 20.000–30.000 €/Jahr (Obergrenze); **für den Payback postenweise**, Abschnitt 7.2 | 20–30 T€ (Interview) | CFO 2B 1.4, CFO 1A 1.1, GF 1B 1.6a; Posten CFO 1B 3.4b | Payback, lfd. Kosten gedeckt | – |
| davon Lizenzen/API | ≤ 12.000 €/Jahr (≤ 1.000 €/Monat) als Kostendach; **für den Payback 1.020 / 2.280 / 5.580 €/Jahr** (85 / 190 / 465 €/Monat; nur Stack A 85 / 90 / 120 €/Monat) (neu 02.12.2026) | 1.020–5.580 (E aus C-Listenpreisen, Token-Mengen A) | CFO 1C 1.1, CFO 2B 1.4; [[Recherche Lizenz- und Nutzungskosten K1]] §5 | ≤ 1.000 €/Monat, Payback | ~~Anbieterpreis, nicht prüfbar ohne Angebot~~ überholt (02.12.): Listenpreise recherchiert |
| davon interne Kontrolle | ~5.000 €/Jahr (5 % eines PL). **Neu:** zusätzliche QS (Stichproben durch Blanco, Fehlerliste, Freigabe von Regeländerungen), **nicht** die Prüfung jedes Entwurfs; 5 % von 1.650 h = gut 80 h | – | CFO 2B 1.4; **CFO 1B 3.4c** | lfd. Kosten | ~~L9~~ geschlossen (CFO 1B 3.4c) |
| davon Pflege (Blanco) | **3–4 h/Monat** (neu 02.12.2026) | 3–4 (Interview) | GF 1B 3.2a. ~~Verhältnis zur Kontrolle offen (Widerspruch #8)~~ **eigener Posten** (CFO 1B 3.4b zählt „Lizenzen, externe Betreuung, interne Kontrolle, Pflege“ einzeln auf; 02.12.2026): × 12 × 65 € = 2.340–3.120 €/Jahr (E) | lfd. Kosten | Widerspruch #8 aus Sicht der Rechnung erledigt |
| davon Betreuung / Schulung | ≤ 3.000 / ≤ 5.000 €/Jahr | – (Obergrenzen) | CFO 2B 1.4. CFO 1B 3.4b nennt Betreuung, Schulung nicht. **Schulung im ungünstigen Fall als Posten** (§7.2, 02.12.2026) | lfd. Kosten | – |
| Payback-Definition | ~~Lücke, Annahme netto ab Dauerbetrieb~~ **geschlossen (02.12.2026, CFO 1B 3.4a/b):** netto, ab Start Dauerbetrieb | – | CFO 1B 3.4a, 3.4b | Payback | erledigt |
| Arbeitstag | 8 h | – | 40-h-Woche, GF 1B 1.8a. **Annahme:** 5-Tage-Woche | Umrechnung „ein Arbeitstag“ | – |

### 1.2 K1 Bericht-Agent (Standardbericht)

| Größe | Basiswert | Bandbreite (min–max) | Quelle | Einfluss auf CFO-Kriterium | Runde 3 (Stichwort) |
|---|---|---|---|---|---|
| Einzelaufträge/Jahr | ~1.000 | – | GF 1B 1.2b, CFO 2B 1.2, BL 1B 1.8a | Volumen | – |
| davon Abrufe aus Rahmenverträgen | „weit über die Hälfte“ (> 500) | – | GF 1B 1.2b, BL 1B 1.8a | Volumen (Obergrenze für N) | – |
| **Standardberichte/Jahr N** | ~~Lücke L1, Annahme 250~~ **überholt (02.12.2026, CFO 1B 3.1)** → **320 ± 10 % (288–352)** aus Rahmenverträgen; dazu ~60 gleicher Machart (zusammen ~380), nur nachrichtlich | 288–352 (Interview) | CFO 1B 3.1: „Für Ihre Hochrechnung nehmen Sie bitte diese Zahl.“ Früher: Teamannahme 250 (→ [[Annahme Standardberichte pro Jahr]]), jeder zweite der > 500 Abrufe | 400 h, Payback, lfd. Kosten | erledigt (L1 geschlossen) |
| **nutzbarer Anteil a** (ohne Drittverarbeitungsverbot) | **Lücke L2** | – | **Annahme (Platzhalter) 100 %**. Rahmenverträge fast nur mit öffentlichen AG (GF 1B 1.2b), dort oft Vertraulichkeitsklauseln (CFO 2B 1.3b, GF 2B 1.4b). Bundesobjekte fallen im Pilot weg (BL 2B 1.5) | 400 h, Payback | **Drittverarbeitung Rahmenverträge** |
| Stunden je Standardbericht h | ~~8 h („gut einen Arbeitstag“)~~ **überholt (02.12.2026, BL 1B 3.2c)** → **7,5–8 h inkl. 0,5–1 h Korrektur**; Vier-Augen-Prüfung 20–30 min kommt obendrauf (BL 1B 3.2a, 3.2c) | 7,5–8 (Interview) | BL 1B 3.2c; früher BL 1B 1.2, GF 2B 1.2 | 30 % (Nenner), alle h-Kriterien | erledigt |
| Anteil Regelarbeit = Ersparnis brutto s | 70 % | – | BL 1A 1.2 („70 % Regelarbeit und 30 % Kopf“). **Annahme:** Der Agent übernimmt die Regelarbeit vollständig. Das ist delegierbar laut BL 2B 1.4 | 30 %, 400 h, Payback | – (Interviewzahl). Erst der Pilot misst sie |
| **Prüfzeit danach p** (PL prüft den Entwurf) | **Lücke L3, weiter offen** (Stand 02.12.2026) | 0,5–1,5 h (Szenarien, §7.3 Planwert; Mindestquote §7.4) | **Annahme (Platzhalter) 1,5 h**: die Hälfte der 3 h Vier-Augen-Prüfung beim größeren 24-WE-Gutachten (BL 1B 1.1b). Leitplanke „Prüfen muss deutlich schneller gehen als Schreiben“ (BL 1A 1.5). **Achtung:** Die 20–30 min aus BL 1B 3.2a sind die **heutige** Prüfung eines **fertigen** Berichts durch Blanco oder einen Kollegen. Sie bleibt bestehen (GF 1B 3.1b) und ersetzt L3 **nicht**: Die Prüfung eines KI-Entwurfs durch den PL gegen die Quellen ist ein anderer Arbeitsschritt (CFO 1B 3.4c: „steckt in der Bearbeitungszeit je Bericht“). Abbruchgrenze: länger als Selberschreiben (GF 1B 3.1a) | 30 %, 400 h, Payback | **Prüfzeit eines KI-Entwurfs** (erst im Pilot messbar) |
| Korrekturschleife Bericht | 1–3 h je Schleife | 1–3 (Interview) | BL 1C 1.3 | Fehlerquote (nicht gerechnet) | – |
| Nacharbeitsquote heute | ~~Lücke L4~~ **geschlossen (02.12.2026, BL 1B 3.2b):** 3 von 10 Berichten gehen mit Korrekturen zurück, 1 von 10 ein zweites Mal (geschätzt, „gezählt hat das bisher keiner“) | – | BL 1B 3.2b; früher CFO 2B 1.2 | Fehlerquote | erledigt |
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

> [!warning] Überholt (02.12.2026, CFO 1B 3.1, CFO 1B 3.4b, BL 1B 3.2c)
> Diese Rechnung beruht auf N = 250, h = 8 h, w = 68–76 € je freigesetzter Stunde und L = 20–30 T€ pauschal. Neu: N = 320 ± 10 %, h = 7,5–8 h, 43–50 € je freigesetzter Stunde, laufende Kosten postenweise. **Gültig ist Abschnitt 7.** Mit 320 Berichten und unverändertem Planwert (p = 1,5 h) wären es H = 320 × (7,5–8 × 0,7 − 1,5) = **1.200–1.312 h** statt 1.025 h (E).

**Rechenweg:** Nettoersparnis je Bericht d = h · s − p. Freigesetzte Stunden H = N · a · d. Zeitersparnis Z = d / h. Nutzen B = H · w.

d = 8 · 0,70 − 1,5 = 5,6 − 1,5 = **4,1 h** je Bericht. Z = 4,1 / 8 = **51,3 %**. Das gilt in beiden Fällen, denn h und s haben keine Spanne. p ist Platzhalter (L3).

| Schritt | Fall A (ungünstige Enden) | Fall B (günstige Enden) |
|---|---|---|
| N · a (Annahme L1, a = 100 %) | 250 · *überholt (02.12.2026, CFO 1B 3.1): 320 ± 10 %* | 250 · *überholt (02.12.2026, CFO 1B 3.1): 320 ± 10 %* |
| H = 250 · 4,1 | **1.025 h** · *überholt (02.12.2026, CFO 1B 3.1); neu Abschnitt 7* | **1.025 h** · *überholt (02.12.2026, CFO 1B 3.1); neu Abschnitt 7* |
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

> [!warning] Überholt (02.12.2026) für K1
> Die K1-Zeilen dieses Abschnitts (Schwellen 98 / 137–211 Berichte, Matrix je Prüfzeit) rechnen mit 68–76 €/h, I = 22.480–28.720 € und L = 20–30 T€. ~~Neue Schwellen und Matrix: Abschnitt 7.4 und 7.5.~~ **Gültig seit Bereinigung 02.12.2026: Payback-Tabelle §7.3, Mindestquoten §7.4.** L1 (320, CFO 1B 3.1), L4 (BL 1B 3.2b), L8 (CFO 1B 3.4a/b) und L9 (CFO 1B 3.4c) sind geschlossen; L3 und L2 bleiben offen.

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

> [!warning] Überholt (02.12.2026, CFO 1B 3.1, 3.4)
> Das Fazit zu K1 (Payback 4,7–8,7 Monate bei 250 Berichten) gilt nicht mehr. ~~Neues Ergebnis in Abschnitt 7.7: bei genau 30 % Ersparnis 11–35 Monate, beim Planwert je nach Prüfzeit eines KI-Entwurfs 4–9 Monate.~~ überholt (02.12.2026, Bereinigung). Gültig §7.6: bei genau 30 % **9,6 / 12,1 / 29,5 Monate** (günstig / mittel / ungünstig mit Schulung, teuerster Stack), beim Planwert (ungemessen) 5,4–8,9 Monate.

- **K1 besteht** mit den Interviewzahlen alle vier rechenbaren CFO-Kriterien, in beiden Fällen. Das gilt **nur unter Annahmen** für drei Lücken: die Zahl der Standardberichte, ihren nutzbaren Anteil und die Prüfzeit. Robust ist die Zeitersparnis: 51 % bei Prüfzeiten bis 3,2 h. Kritisch ist der Payback: Er braucht mindestens 137–211 nutzbare Standardberichte. Bei der Teamannahme von 250 sind es 4,7–8,7 Monate. Den GF-Test („halber Tag“) besteht K1 nur bei einer Prüfzeit unter 1,6 h.
- **K2 besteht nicht** mit Interviewzahlen und Platzhaltern. 30 % und 400 h gehen knapp durch, der Payback ≤ 12 Monate scheitert in beiden Fällen (Fall A: kein Payback, Fall B: 16,5 Monate). K2 besteht nur, wenn Fall B mit einer zusätzlichen Annahme zusammenkommt: ≥ 13,5 min je Begleitschein, ≥ 1,9 h je Fraktion, angerechnete vermiedene Kosten ≥ 6,1 T€ oder ein Brutto-Payback.
- **K4** lässt sich nicht rechnen. Die Schwelle ist niedrig (17–37 min je Angebot).
- Bindend ist bei allen Kandidaten der **Payback**, nicht die 400-h-Hürde (Abschnitt 0).
- „Fehlerquote nicht höher“ ist für keinen Kandidaten prüfbar, weil es keine Nacharbeitsquote gibt (L4).

## 5. Lücken für Fragerunde 3 (nur fehlende Zahlen, nach Wirkung sortiert)

| Nr | Lücke | Zielperson | Kippt |
|---|---|---|---|
| L1 | Zahl der Standardberichte 2025 · **geschlossen (02.12.2026, CFO 1B 3.1): 320 ± 10 %** | CFO | K1 Payback |
| L3 | Dauer der Prüfung eines Standardberichts (Vier-Augen) · **gefragt und beantwortet für die heutige Prüfung (20–30 min, BL 1B 3.2a); die Prüfzeit eines KI-Entwurfs bleibt offen**, siehe §7.3 (Planwert) und §7.4 (Mindestquote, p_max) | BL | K1 GF-Test, Payback |
| L2 | Anteil der Rahmenverträge, die eine Drittverarbeitung (EU-Cloud) ausschließen | CFO | K1 Payback |
| L8 | Payback-Definition: netto oder brutto, Zählbeginn · **geschlossen (02.12.2026, CFO 1B 3.4a/b): netto, ab Dauerbetrieb** | CFO | K2 Fall B |
| W#2 | Pilot: Laufzeit und Zahl der Beteiligten (Widerspruch, keine Lücke im engeren Sinn) | GF | Pilot intern, K1 im Grenzbereich |
| L5 / L6 | Fraktionen pro Jahr; Stunden je gefährlicher Fraktion | BL | K2 Payback |
| L7 | Minuten je Begleitschein (Mengenbilanz, Wiegeschein) | BL | K2 Fall B |
| L10 | Werden vermiedene Nachanalysekosten angerechnet? | CFO | K2 Fall B |
| L9 | Ist die interne Kontrolle (5 % PL, 5 T€) dieselbe Zeit wie die Prüfzeit je Vorgang? · **geschlossen (02.12.2026, CFO 1B 3.4c): nein, zusätzlich** | CFO | Doppelzählung in L |
| L4 | Nacharbeitsquote (Rückläufer je 10 Berichte) · **geschlossen (02.12.2026, BL 1B 3.2b): 3 von 10** | BL | Kriterium Fehlerquote |
| – | Interner Kostensatz Fachkoordinator · **geschlossen (02.12.2026, CFO 1B 3.4d): 65 €/h** | CFO | Pilot intern (gering) |

Offene Lücken für Runde 4 führt ab 02.12.2026 nur noch [[Widersprüche & Datenlücken]] („Lücken für Runde 4“).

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

## 7. Payback nach CFO 1B 3.4 (Stand 02.12.2026, bereinigt nach CFO-Prüfung)

Gilt für K1 (Standardbericht). Abschnitte 0–4 sind für K1 insoweit überholt. Rechnung im Scratchpad nachgerechnet, nicht im Vault.

> [!note] Vermerk 11.12.2026: I ist korrigiert
> Die Einführungskosten sind jetzt **22.000–22.500 €** statt 22.022–22.200 €:
> - interne Pilotzeit 100 h × 65 € + 100 h × 60 € = 12.500 € (CFO 1B 3.4d)
> - dazu ≤ 10.000 € extern; das Einlesen der Altgutachten steckt darin und wird nicht mehr aufgeschlagen
>
> Neue Werte und ihre Wirkung stehen in §8.4. Zum Beispiel: Basis ungünstig 29,9 statt 29,5 Monate, Stack A ohne Schulung 14,9 statt 14,7 Monate. Die Urteile in §7.3 und §7.6 bleiben gleich. Die Tabelle unten ist nicht umgeschrieben.

> [!important] Bereinigung 02.12.2026 (nach CFO-Prüfung, vom PM gegen den Volltext bestätigt)
> 1. **Pflege ist ein eigener Posten.** CFO 1B 3.4b zählt die laufenden Kosten einzeln auf: „Lizenzen, externe Betreuung, interne Kontrolle, Pflege“. Die Lesart „Pflege steckt in der Kontrolle“ ist **überholt (02.12., CFO 1B 3.4b)**.
> 2. **Lizenzen nach Listenpreis** statt 7.200–12.000 €/Jahr ([[Recherche Lizenz- und Nutzungskosten K1]] §5). Einmaliges Einlesen der Altgutachten gehört in I, nicht in L.
> 3. **Schulung** (≤ 5.000 €/Jahr, CFO 2B 1.4) steht im ungünstigen Fall als Posten in L und nicht mehr nur als Sensitivität.
> 4. **Nachfragedeckel:** Verkauft werden höchstens 840 h, die Obergrenze aus W1 ([[Problemkosten]]). Der Deckel gilt auch für den Planwert. Daneben steht die Variante mit 290 h.
> 5. Die Kennung für 290–840 h ist **E** (errechnet), nicht G.
> 6. Die Schreibzeit 7,5–8 h ist mit **BL 1B 3.2c** belegt, wie in [[Problemkosten]] (vorher fälschlich „BL 1B 3.2a/b“).
>
> Es gibt keine Fragerunde 4 mehr (Nutzer, 02.12.2026). Fehlende Zahlen bleiben **Annahmen (A)** und werden nicht mehr erfragt. Die alte Fassung von §7 steht unverändert in §7.7 und ist als **überholt (02.12.)** markiert.

### 7.1 Rechenregeln

| Regel | Wert | Kennung | Quelle |
|---|---|---|---|
| Zählbeginn | ab Start des Dauerbetriebs; der Pilot zählt nicht in die Monate, sein Nutzen auch nicht | G | CFO 1B 3.4a |
| Rechnung | netto: Nutzen minus laufende Kosten (Lizenzen, externe Betreuung, interne Kontrolle, Pflege) | G | CFO 1B 3.4b |
| Ziel / Grenze | 12 Monate, spätestens 18 | G | CFO 1B 3.4b, CFO 1A 1.1 |
| Einführung I (Basis) | rund 22.000 € | G | CFO 1B 3.4b |
| + einmaliges Einlesen der Altgutachten | 22 / 77 / 200 € (günstig / mittel / ungünstig) | E aus C-Listenpreisen; Seiten und Scananteil A | [[Recherche Lizenz- und Nutzungskosten K1]] §6 |
| I gesamt | 22.022 / 22.077 / 22.200 € | E | 22.000 + Einlesen. Möglicherweise steckt das Einlesen schon im externen Pilotbudget (≤ 10.000 €, CFO 1A 1.1). Wirkung höchstens +0,3 Monate |
| DB je verkaufter PL-Stunde | 90 € × 80 % = 72 € | G | CFO 1B 3.4b |
| Verkaufsquote q | 60–70 %, mittel 65 % | G (mittel E) | CFO 1B 3.4b |
| Menge N | 320 Standardberichte/Jahr (± 10 % nur als Sensitivität) | G | CFO 1B 3.1 („Für Ihre Hochrechnung nehmen Sie bitte diese Zahl.“) |
| Schreibzeit h je Bericht, inkl. 0,5–1 h Korrektur | 7,5–8 h, mittel 7,75 h | G (mittel E) | **BL 1B 3.2c** |
| Vier-Augen-Prüfung 20–30 min | kommt obendrauf (G, BL 1B 3.2a, 3.2c); bleibt unter K1 bestehen und zählt **nicht** als freigesetzte Zeit (**E**) | G / **E** | Dauer und „obendrauf“: BL 1B 3.2a, 3.2c. „Bleibt bestehen“ ist abgeleitet: GF 1B 3.1b sagt nur, dass jeder Bericht von einem Ingenieur geprüft und unterschrieben wird (geändert 02.12.2026 nach [[Prüfprotokoll]] #14, vorher G) |
| Prüfung des KI-Entwurfs durch den PL | steckt in der Bearbeitungszeit und mindert die Ersparnis | G | CFO 1B 3.4c |
| Ersparnisquote Basisfall | 30 % (Hürde der CFO, inkl. Prüfzeit) | G | CFO 2B 1.5, CFO 1A 1.4 |
| Ersparnisquote Planwert | Z = 0,7 × a − p/h; 70 % Regelarbeit, a = Abdeckung (nächste Zeile), p = Prüfzeit des KI-Entwurfs (L3) | G (0,7) / **A** (a, p) | BL 1A 1.2; p ungemessen. Formel wie [[Benchmarks PoC]] §9a |
| **Abdeckung a** | Anteil der Regelarbeit (bzw. der Berichte), den der Agent tatsächlich übernimmt. **Rechenwert in §7.3–7.4: a = 1**; Spanne 0,5–1; Vergleichszeilen mit a = 0,5 in §7.3, kritische Abdeckung in §7.3a | **A** | Kein Interview nennt, wie viel der 70 % auf den Datenteil entfällt (UA3 in [[Widersprüche & Datenlücken]]; [[Benchmarks PoC]] §9a). **Der PoC misst a nicht.** Bis 02.12.2026 still mit 1 gerechnet ([[Prüfprotokoll]] #18) |
| **Nachfragedeckel** | verkaufte Stunden ≤ **840 h** (Obergrenze); Variante **290 h** (Untergrenze) | **E** | [[Problemkosten]] Blatt W1: 80 Anfragen (CFO 1B 3.5a) → 70–72 verlorene; × 50–100 % nur wegen Kapazität (**Ann.6, A**) × 50–70 % Erfolgsquote (GF 1B 1.2c) × 1.500 € (CFO 1C 1.2) ÷ 90 €/h (CFO 1B 3.4b). Obergrenze, weil der Auftragswert Laborkosten enthält |
| Verkaufte Stunden | min(F × q; 840) | E | |
| Formel | Payback (Monate) = I / ((verkaufte h × 72 € − L) / 12) | E | |
| Kostensicht (Vergleich) | I / ((F × 60 € − L) / 12), alle freigesetzten Stunden, ohne q und Deckel | E | 60 €/h CFO 1A 1.4. **Nicht** die Rechnung der CFO; sie zählt nur verkaufte Stunden (CFO 1B 3.4b, 3.5b) |

### 7.2 Laufende Kosten L je Posten (€/Jahr)

| Posten | günstig | mittel | ungünstig | ungünstig, nur Stack A | Kennung | Quelle / Rechenweg |
|---|---|---|---|---|---|---|
| Lizenzen/API | 1.020 (85 €/Monat, Stack A) | 2.280 (190 €/Monat, Stack B Paket) | 5.580 (465 €/Monat, Stack C) | 1.440 (120 €/Monat) | E aus C-Listenpreisen; Token-Mengen **A** | [[Recherche Lizenz- und Nutzungskosten K1]] §5. Kostendach 1.000 €/Monat (CFO 1C 1.1) in allen Fällen eingehalten |
| Externe Betreuung | 3.000 | 3.000 | 3.000 | 3.000 | G (Obergrenze) | CFO 2B 1.4; als Posten genannt CFO 1B 3.4b. Kein niedrigerer Wert belegt |
| Interne Kontrolle (QS: Stichproben Blanco, Fehlerliste, Freigabe Regeländerungen) | 4.950 (82,5 h × 60 €) | 5.000 („rund 5.000 Euro“) | 5.362,50 (82,5 h × 65 €) | 5.362,50 | E / G (mittel) | 5 % von 1.650 h = 82,5 h, CFO 1B 3.4c. **Satz 60 €/h ist für diesen Posten abgeleitet (E):** CFO 1B 3.4c nennt nur „gut 80 Stunden, rund 5.000 Euro“, keinen Satz; 5.000 € ÷ 82,5 h ≈ 60,6 €/h. Er deckt sich mit dem PL-Kostensatz rund 60 €/h (CFO 1A 1.4, G). 65 €/h Blanco (CFO 1B 3.4d, G) |
| Pflege (Blanco) | 2.340 (3 h × 12 × 65 €) | 2.730 (3,5 h × 12 × 65 €) | 3.120 (4 h × 12 × 65 €) | 3.120 | E aus G | 3–4 h/Monat GF 1B 3.2a; 65 €/h CFO 1B 3.4d. **Eigener Posten** (CFO 1B 3.4b) |
| Schulung | 0 | 0 | 5.000 | 5.000 (Variante ohne: 0) | G (Obergrenze) | CFO 2B 1.4. CFO 1B 3.4b nennt Schulung nicht. Deshalb nur im ungünstigen Fall |
| **L gesamt** | **11.310** | **13.010** | **22.062,50** | **17.922,50** (ohne Schulung 12.922,50) | E | Summe |
| ungünstig ohne Schulung | – | – | 17.062,50 | 12.922,50 | E | |

### 7.3 Payback-Tabelle K1 (gültig ab 02.12.2026)

Basisfall = genau 30 % Ersparnis, die Hürde der CFO. Planwert = **Chance, ungemessen**: Er hängt an der Prüfzeit p eines KI-Entwurfs (L3, **A**). Planwert-Zellen: **ungünstig · günstig** (Schreibzeit, q, L und I wie die Basisfall-Spalten „ungünstig“ bzw. „günstig“).

| Zeile | Basis 30 % günstig | Basis 30 % mittel | Basis 30 % ungünstig | Planwert p = 0,5 h | Planwert p = 1,0 h | Planwert p = 1,5 h | Kennung |
|---|---|---|---|---|---|---|---|
| Schreibzeit h / Quote q | 8 h / 0,70 | 7,75 h / 0,65 | 7,5 h / 0,60 | 7,5 / 0,6 · 8 / 0,7 | wie links | wie links | G (mittel E) |
| Ersparnisquote Z | 30 % | 30 % | 30 % | 63,3 % · 63,8 % | 56,7 % · 57,5 % | 50,0 % · 51,3 % | G / E aus A |
| Freigesetzte h F = 320 × h × Z | 768 | 744 | 720 | 1.520 · 1.632 | 1.360 · 1.472 | 1.200 · 1.312 | E |
| F × q (ohne Deckel) | 538 | 484 | 432 | 912 · 1.142 | 816 · 1.030 | 720 · 918 | E |
| **Verkaufte h (Deckel 840)** | **538** | **484** | **432** | **840 · 840** | **816 · 840** | **720 · 840** | E |
| DB = verkaufte h × 72 € | 38.707 | 34.819 | 31.104 | 60.480 · 60.480 | 58.752 · 60.480 | 51.840 · 60.480 | E |
| L Lizenzen | 1.020 | 2.280 | 5.580 | 5.580 · 1.020 | wie links | wie links | E (Token A) |
| L Betreuung | 3.000 | 3.000 | 3.000 | 3.000 · 3.000 | wie links | wie links | G |
| L Kontrolle | 4.950 | 5.000 | 5.362,50 | 5.362,50 · 4.950 | wie links | wie links | E / G |
| L Pflege | 2.340 | 2.730 | 3.120 | 3.120 · 2.340 | wie links | wie links | E aus G |
| L Schulung | 0 | 0 | 5.000 | 5.000 · 0 | wie links | wie links | G |
| **L gesamt** | **11.310** | **13.010** | **22.062,50** | 22.062,50 · 11.310 | wie links | wie links | E |
| Netto = DB − L | 27.397 | 21.809 | 9.042 | 38.418 · 49.170 | 36.690 · 49.170 | 29.778 · 49.170 | E |
| I | 22.022 | 22.077 | 22.200 | 22.200 · 22.022 | wie links | wie links | E |
| **Payback (Monate)** | **9,6** | **12,1** | **29,5** | **6,9 · 5,4** | **7,3 · 5,4** | **8,9 · 5,4** | E |
| ungünstig, teuerster Stack, ohne Schulung | – | – | 19,0 | 6,1 | 6,4 | 7,7 | E |
| ungünstig, Stack A, ohne Schulung | – | – | 14,7 | 5,6 | 5,8 | 6,8 | E |
| ungünstig, Stack A, mit Schulung | – | – | 20,2 | 6,3 | 6,5 | 7,9 | E |
| Variante: nur 290 h verkauft | 27,6 | 33,7 | **kein Payback** (DB 20.880 < L); Stack A ohne Schulung 33,5 | kein · 27,6 | kein · 27,6 | kein · 27,6 | E |
| Vergleich Kostensicht 60 €/h (F × 60 − L) | 7,6 | 8,4 | 12,6 | 3,9 · 3,1 | 4,5 · 3,4 | 5,3 · 3,9 | E |
| 12 / 18 Monate gehalten? | ja / ja | **nein (12,1)** / ja | nein / nein (Stack A ohne Schulung: nein / ja) | ja / ja | ja / ja | ja / ja | E |
| **Vergleich Abdeckung a = 0,5 (A):** Ersparnisquote Z = 0,35 − p/h | Obergrenze 35 % (p = 0); 30 % nur bei p ≤ 0,40 h | Obergrenze 35 %; 30 % nur bei p ≤ 0,39 h | Obergrenze 35 %; 30 % nur bei p ≤ 0,375 h | 28,3 % · 28,8 % | 21,7 % · 22,5 % | 15,0 % · 16,3 % | E aus A (a, p) |
| a = 0,5: verkaufte h (Deckel greift nicht) | 627 | 564 | 504 | 408 · 515 | 312 · 403 | 216 · 291 | E |
| **a = 0,5: Payback (Monate)** | **7,8** (bei p = 0) | **9,6** (bei p = 0) | **18,7** (bei p = 0) | **36,4 · 10,2** | **rd. 660 (praktisch kein) · 14,9** | **kein · 27,4** | E |
| a = 0,5: 12 / 18 Monate gehalten? | ja / ja, nur wenn p ≤ ~0,4 h | ja / ja, nur wenn p ≤ ~0,4 h | nein / nein | nein / nein · ja / ja | nein / nein · nein / ja | nein / nein · nein / nein | E |

Rechenbeispiel (Basis ungünstig): F = 320 × 7,5 × 0,3 = 720 h; verkauft 720 × 0,6 = 432 h; DB 432 × 72 = 31.104 €; netto 31.104 − 22.062,50 = 9.041,50 €; Payback 22.200 / (9.041,50 / 12) = 29,5 Monate.

**Der Deckel wirkt:** Im günstigen Fall verkauft der Planwert in allen drei Zeilen nur 840 h statt 918–1.142 h. Der Payback bleibt deshalb bei 5,4 Monaten, gleich welche Prüfzeit p gilt. Ohne Deckel wären es 3,7 / 4,2 / 4,8 Monate. Im ungünstigen Fall greift der Deckel nur bei p = 0,5 h (912 → 840 h).

**Datenqualität der Tabelle:** G = I (Basis), 72 €, q, N, h, 30 %, Betreuung, Pflegestunden, Kostensätze, Schulung (Obergrenze). E = alle Summen, der Deckel 290–840 h und die Lizenzsummen. A = Token-Mengen hinter den Lizenzen, Seiten und Scananteil beim Einlesen, **Ann.6** im Deckel (50–100 % der Absagen nur wegen Kapazität), **p** im Planwert und die **Abdeckung a** (Rechenwert 1). Der Basisfall hängt nur über Lizenzen (klein) und Deckel an A, setzt aber voraus, dass 30 % überhaupt erreichbar sind; das hängt an a und p (§7.3a). Beim Planwert tragen p und a (beide A) das ganze Ergebnis.

Rechenbeispiel a = 0,5 (Planwert ungünstig, p = 0,5 h): Z = 0,7 × 0,5 − 0,5 / 7,5 = 28,3 %; F = 320 × 7,5 × 0,283 = 680 h; verkauft 680 × 0,6 = 408 h; DB 29.376 €; netto 29.376 − 22.062,50 = 7.313,50 €; Payback 22.200 / (7.313,50 / 12) = 36,4 Monate.

### 7.3a Kritische Abdeckung (ab wann 30 % bzw. die Mindestquoten erreichbar sind)

Rechenweg: aus Z = 0,7 × a − p/h folgt a_min = (r + p/h) / 0,7. Werte für h = 7,5 h (ungünstig); bei h = 8 h liegen sie um höchstens 0,02 niedriger. Alle Werte **E aus A** (a, p).

| Ziel-Ersparnisquote r | p = 0 | p = 0,5 h | p = 1,0 h | p = 1,5 h |
|---|---|---|---|---|
| **30 % (Hürde der CFO, CFO 2B 1.5)** | **0,43** | **0,52** | **0,62** (h = 8: 0,61) | **0,71** (h = 8: 0,70) |
| 12 Monate, Stack A ohne Schulung (r ≥ 33,9 %, §7.4) | 0,48 | 0,58 | 0,67 | 0,77 |
| 12 Monate, teuerster Stack ohne Schulung (37,9 %) | 0,54 | 0,64 | 0,73 | 0,83 |
| 12 Monate, Stack A mit Schulung (38,7 %) | 0,55 | 0,65 | 0,74 | 0,84 |
| 12 Monate, teuerster Stack mit Schulung (42,7 %) | 0,61 | 0,71 | 0,80 | 0,90 |
| 18 Monate, teuerster Stack ohne Schulung (30,7 %) | 0,44 | 0,53 | 0,63 | 0,72 |
| 18 Monate, Stack A mit Schulung (31,6 %) | 0,45 | 0,55 | 0,64 | 0,74 |
| 18 Monate, teuerster Stack mit Schulung (35,6 %) | 0,51 | 0,60 | 0,70 | 0,79 |

(18 Monate, Stack A ohne Schulung: bindend ist die 30-%-Hürde, also Zeile 1.) Die Werte für 30 % stimmen mit UA3 in [[Widersprüche & Datenlücken]] und [[Benchmarks PoC]] §9a überein.

**Lesart:**
- Unter a = 0,43 ist die 30-%-Hürde auch bei p = 0 nicht erreichbar. Bei a = 0,5 hält sie nur, wenn die Prüfung eines KI-Entwurfs höchstens rund **23–24 min** dauert (p ≤ 0,375–0,40 h).
- Bei a = 0,5 liegt die Ersparnisquote auch beim Planwert unter 30 % (15–29 %). Der Payback im ungünstigen Fall liegt dann bei 36 Monaten oder es gibt keinen; im günstigen Fall bei 10,2–27,4 Monaten. Die Obergrenze (p = 0) ergibt 7,8 / 9,6 / 18,7 Monate.
- Eine Mindestquote für 12 Monate, die für jeden Stack trägt, verlangt bei p = 1 h eine Abdeckung von mindestens **0,80**, bei p = 0,5 h mindestens 0,71.
- a ist neben p und der Nachfrage die dritte Größe, die das Ergebnis trägt. Weil der PoC a nicht misst ([[Benchmarks PoC]] §9a), zeigt erst die Zeitmessung im Pilot (Bearbeitungszeit vorher gegen nachher, CFO 1B 3.4c) das Produkt aus a und p, als gemessenes r.

**Menge ± 10 % (Sensitivität, CFO 1B 3.1):** N = 352: günstig 8,5 (korrigiert 02.12.2026, vorher 8,4; 8,45 gerundet), ungünstig 21,9 Monate. N = 288: günstig 11,2, ungünstig 44,9 Monate (E). Menge, die bei 30 % für 12 Monate nötig ist: günstig 276, mittel 323, ungünstig 455 Berichte; ungünstig mit Stack A ohne Schulung 361 (E: (L + I) / (h × 0,3 × q × 72)).

### 7.4 Mindestquote als Abbruchkriterium für den Pilot

Ungünstiger Fall: h = 7,5 h, q = 0,6, N = 320, I = 22.200 €. Gesucht ist die Ersparnisquote r (inkl. Prüfzeit des KI-Entwurfs), ab der der Payback 12 bzw. 18 Monate hält.

Rechenweg: nötiger DB B = L + I × 12 / T; verkaufte h = B / 72; freigesetzte h = verkaufte h / 0,6; r = freigesetzte h / (320 × 7,5 = 2.400 h). Größte zulässige Prüfzeit je KI-Entwurf: p_max = (0,7 − r) × 7,5 h.

| Ziel | Stack A, ohne Schulung (L 12.922,50) | Stack A, mit Schulung (L 17.922,50) | teuerster Stack, ohne Schulung (L 17.062,50) | teuerster Stack, mit Schulung (L 22.062,50) |
|---|---|---|---|---|
| **12 Monate** | **r ≥ 33,9 %** (p ≤ 2,7 h; 488 verkaufte h) | **r ≥ 38,7 %** (p ≤ 2,3 h; 557 h) | **r ≥ 37,9 %** (p ≤ 2,4 h; 545 h) | **r ≥ 42,7 %** (p ≤ 2,0 h; 615 h) |
| **18 Monate** | r ≥ 26,7 %, **bindend ist die 30-%-Hürde** (p ≤ 3,0 h; 385 h) | **r ≥ 31,6 %** (p ≤ 2,9 h; 454 h) | **r ≥ 30,7 %** (p ≤ 2,9 h; 443 h) | **r ≥ 35,6 %** (p ≤ 2,6 h; 512 h) |

Alle Werte E. Zum Vergleich der günstige Fall: 25,8 % für 12, 20,1 % für 18 Monate. Dort bindet die 30-%-Hürde.

**Lesart:**
- Ein Abbruchkriterium, das für jeden Stack und mit Schulung trägt: **gemessene Ersparnisquote unter 43 % → 12 Monate nicht gesichert; unter 36 % → 18-Monats-Grenze nicht gesichert.** Mit festgelegtem Stack A (Leitstack, [[Entscheidungslog]] #9) liegen die Schwellen bei 39 % bzw. 32 %, wenn die Schulung anfällt.
- In Prüfzeit ausgedrückt: Dauert die Prüfung eines KI-Entwurfs länger als rund **2 h** (teuerster Stack mit Schulung) bzw. **2,3–2,7 h** (Stack A), sind 12 Monate im ungünstigen Fall nicht mehr erreichbar. Das ist deutlich strenger als die Abbruchgrenze des GF, nach der das Prüfen „nach sechs Wochen Eingewöhnung“ nicht länger dauern darf als das Selberschreiben (GF 1B 3.1a), also p < 7,5–8 h.
- **Bedingung Nachfrage:** Jede Mindestquote setzt 385–615 verkaufte Stunden voraus. Das liegt über der Untergrenze von 290 h. Liegt die Nachfrage dort, reicht keine Ersparnisquote für 12 oder 18 Monate. Die Quote ist dann nicht das Problem (§7.4a).
- Alle Mindestquoten gelten bei Abdeckung a = 1 als Rechenwert; welche Abdeckung sie voraussetzen, zeigt §7.3a.

**Hinweis Korrektur k (Nachtrag 02.12.2026, Prüfprotokoll N9, [[Benchmarks PoC]] §9c):** Die p-Grenzen oben (z. B. p ≤ 2,0 h) gelten **nur bei k = 0**. k ist die Zeit, die der PL nach der Vier-Augen-Prüfung für Korrekturen braucht. Die Schreibzeit h = 7,5–8 h **enthält** im Mittel 0,5–1 h Korrektur (G, BL 1B 3.2c, Volltext geprüft). Also muss k auch auf der KI-Seite stehen: r = 1 − (p + b + k) ÷ h, daraus p ≤ (0,70 − r) × h − k (E). Die Mindestquoten r selbst ändern sich nicht, nur die Lesehilfe p. Ob KI-Entwürfe weniger Korrektur brauchen als heute, ist offen; k wird im Pilot gemessen, nicht gesetzt.

p-Grenzen in Minuten, h = 7,5 h (G, BL 1B 3.2c), b = 30 % von h (G, BL 1A 1.2), a = 1 (A), r auf ganze Prozent aufgerundet wie in §9c, Ergebnis abgerundet. Alle p-Werte E:

| Schwelle r (aus Tabelle oben) | k = 0 | k = 0,5 h | k = 1 h |
|---|---|---|---|
| 43 % (12 Monate, teuerster Stack mit Schulung; genau 42,7 %) | 121 min | 91 min | 61 min |
| 39 % (12 Monate, Stack A mit Schulung; genau 38,7 %) | 139 min | 109 min | 79 min |
| 38 % (12 Monate, teuerster Stack ohne Schulung; genau 37,9 %) | 144 min | 114 min | 84 min |
| 36 % (18 Monate, teuerster Stack mit Schulung; genau 35,6 %) | 153 min | 123 min | 93 min |
| 34 % (12 Monate, Stack A ohne Schulung; genau 33,9 %) | 162 min | 132 min | 102 min |
| 32 % (18 Monate, Stack A mit Schulung; genau 31,6 %) | 171 min | 141 min | 111 min |
| 31 % (18 Monate, teuerster Stack ohne Schulung; genau 30,7 %) | 175 min | 145 min | 115 min |
| 30 % (CFO-Hürde, CFO 2B 1.5; bindend bei 18 Monaten, Stack A ohne Schulung, rechnerisch 26,7 %) | 180 min | 150 min | 120 min |

Rechenbeispiel: (0,70 − 0,43) × 450 min − 30 min = 121,5 − 30 = 91,5 → 91 min. Mit dem genauen Wert 42,7 % sind es 2,05 / 1,55 / 1,05 h. Die Zeilen 43 / 39 / 36 / 32 / 30 % stimmen mit [[Benchmarks PoC]] §9c überein; 38 %, 34 % und 31 % ergänzen die Spalten ohne Schulung. Bei 8 h statt 7,5 h steigt jede Grenze um (0,70 − r) × 30 min, also um 8–12 min.

### 7.4a Nachfrage als Schwelle und Entscheidungstor

Die CFO zählt nur verkaufte Stunden (CFO 1B 3.4b, 3.5b). Die Nachfrage ist deshalb eine eigene Schwelle neben der Ersparnisquote. Sie wird hier nur gerechnet und benannt.

| Größe | günstig | mittel | ungünstig | ungünstig, Stack A ohne Schulung | Kennung | Rechenweg / Quelle |
|---|---|---|---|---|---|---|
| Verkaufte h, die der Basisfall (genau 30 %) selbst unterstellt | 538 | 484 | **432** | 432 | E | F × q aus §7.3. **Untergrenze rund 430 verkaufte h bei 30 %** |
| Verkaufte h für Payback 12 Monate (gleich bei welcher Ersparnisquote) | 463 | 487 | 615 | 488 | E | (L + I) / 72 € |
| Verkaufte h für Payback 18 Monate | 361 | 385 | 512 | 385 | E | (L + I × 12/18) / 72 € |
| Nachfrage Untergrenze (Szenario) | 290 | 290 | 290 | 290 | E auf A (Ann.6) | [[Problemkosten]] Blatt W1 |
| Payback bei 290 h | 27,6 | 33,7 | kein (DB 20.880 € < L) | 33,5 | E | §7.3 |
| Nachfrage Obergrenze (Deckel) | 840 | 840 | 840 | 840 | E auf A (Ann.6) | [[Problemkosten]] Blatt W1; Obergrenze, weil 1.500 € Auftragswert Laborkosten enthält |

**Schwelle:** K1 braucht bei genau 30 % **mindestens rund 430 verkaufte Stunden im Jahr**, damit der Basisfall überhaupt gilt, und 463–615 verkaufte Stunden für 12 Monate. Die belegbare Untergrenze von **290 h ist das Untergrenzen-Szenario**: Dort hält kein Fall 12 oder 18 Monate, gleich welche Ersparnis gemessen wird. Die 430 h liegen bei rund einem Viertel der Spanne 290–840 h. Erreicht werden sie nur, wenn Ann.6 (Anteil der Absagen nur wegen Kapazität, A) bei mindestens rund 51 % (Erfolgsquote 70 %, 72 Anfragen) bis 74 % (Erfolgsquote 50 %, 70 Anfragen) liegt (E: 430 / (Anfragen × Erfolgsquote × 1.500 € / 90 €)), oder wenn Nachfrage dazukommt, die das Blatt W1 nicht zählt (verschobene Aufträge, CFO 1B 3.5a).

**Gegenrechnung Auslastung:** Die Lücke zwischen heutiger Auslastung 73 % und Ziel 80 % (CFO 1B 3.5b) entspricht 924–1.040 h im Jahr ([[Problemkosten]] Blatt W1, E auf Ann.1). Die nötigen 430–615 h wären knapp die Hälfte bis zwei Drittel davon. §7 rechnet bewusst nur mit dem Deckel aus den Absagen, weil die Auslastungslücke nichts darüber sagt, ob Aufträge fehlen oder Kapazität.

**Entscheidungstor (Messgrößen der CFO, CFO 1B 3.5b):** Ob die Stunden in Aufträgen landen, zeigt sich erst nach **6–12 Monaten Dauerbetrieb**. Gemessen wird monatlich gegen das Vorjahr:
- fakturierbare Auslastung der PL, heute rund 73 %, Ziel 80 % (Hauptgröße);
- Zahl der Absagen und Abwehrangebote (Liste wird mit dem Pilot eingeführt, gibt es bisher nicht);
- angenommene B2B-Aufträge und deren Umsatz;
- Vorlauf bis zum Projektstart (laut CFO „kein Ertrag“, nur Nebengröße).

Rechnerischer Maßstab für das Tor: Die rund 430 h entsprechen bei 13.200–14.850 PL-Stunden im Jahr ([[Problemkosten]], E auf Ann.1) **etwa 3 Prozentpunkten Auslastung** (430 / 14.850 = 2,9 bis 430 / 13.200 = 3,3 Punkte), 615 h etwa 4,1–4,7 Punkten. Der Pilot zeigt nur die Stundenersparnis je Bericht, nicht den Ertrag (CFO 1B 3.5b).

### 7.5 Was der PoC misst und was Annahme bleibt

Der **PoC und der Pilot messen** die Ersparnisquote r als Schreibzeit vorher gegen Bearbeitungszeit nachher. Darin steckt die Prüfzeit des KI-Entwurfs durch den PL (CFO 1B 3.4c), damit auch **p** (L3). Grundlage sind 15–20 Standardberichte (BL 2B 1.5); die CFO verlangt 20–30 Vorgänge (CFO 1A 1.4). Ein Probelauf zeigt dazu die Token je Bericht und ersetzt die Token-Annahme hinter den Lizenzen. Für den Payback ist das aber unerheblich (Lizenzen 1–6 T€/Jahr). Ein PoC ohne echte Daten zeigt r nur als Laborwert. Die Abbruchregel des GF misst erst nach sechs Wochen Eingewöhnung (GF 1B 3.1a).

**Annahme bleibt** auch nach PoC und Pilot (A oder G ohne Messung):
- die Verkaufsquote q = 60–70 % (G, aber ungemessen). Die CFO sieht erst nach 6–12 Monaten Dauerbetrieb, ob die Stunden in Aufträgen landen (CFO 1B 3.5b);
- der Nachfragedeckel 290–840 h (E auf Ann.6, A); Entscheidungstor nach 6–12 Monaten Dauerbetrieb über die Messgrößen der CFO (§7.4a, CFO 1B 3.5b);
- die Abdeckung a (A, Rechenwert 1). Der PoC misst sie nicht; der Pilot misst sie nur zusammen mit p im gemessenen r (§7.3a);
- ob Schulung anfällt (G Obergrenze, ob sie anfällt, ist offen) und die Höhe der Betreuung (G Obergrenze);
- die Wahl des Stacks und damit 1.020–5.580 €/Jahr Lizenzen;
- N = 320 ± 10 % (G, Schwankung im Jahr).

### 7.6 Ergebnis

| Szenario | Payback | 12 Monate | 18 Monate |
|---|---|---|---|
| genau 30 %, günstig / mittel / ungünstig | 9,6 / 12,1 / 29,5 Monate | nur günstig | günstig und mittel |
| genau 30 %, ungünstig, Stack A ohne / mit Schulung | 14,7 / 20,2 Monate | nein | nur ohne Schulung |
| Planwert p = 0,5–1,5 h (Chance, ungemessen) | 5,4–8,9 Monate | ja | ja |
| nur 290 h verkauft (Untergrenzen-Szenario; Schwelle rund 430 h, §7.4a) | 27,6 Monate bis kein Payback | nein | nein |
| Abdeckung a = 0,5 (A): Obergrenze p = 0 / Planwert p = 0,5–1,5 h | 7,8–18,7 / 10,2 Monate bis kein Payback | Obergrenze ohne ungünstig; Planwert nur günstig bei p = 0,5 h | wie 12 Monate, zusätzlich günstig bei p = 1 h |
| überholt (02.12., vor CFO-Prüfung): 30 % 11,2–34,6, Planwert 3,9–9,3 Monate | ~~siehe §7.7~~ | – | – |

[Deutung] Bei genau 30 % hält K1 die 12 Monate nur im günstigen Fall. Den ungünstigen Fall entscheiden Schulung und Stack: Mit Stack A ohne Schulung hält er die 18 Monate (14,7). Mit Schulung oder dem teuersten Stack hält er sie nicht. Die Lizenzen spielen nach der Recherche nur noch eine kleine Rolle. Die größten Hebel sind jetzt die **Ersparnisquote** (messbar, §7.4; sie hängt an Abdeckung a und Prüfzeit p, beide A, §7.3a) und die **Nachfrage** (nicht messbar vor dem Dauerbetrieb, §7.4a). Im günstigen Fall begrenzt beim Planwert der Deckel von 840 h das Ergebnis, nicht die Prüfzeit.

Offene Zahlen werden nicht mehr erfragt (keine Runde 4). Sie stehen als Annahme in dieser Tabelle; die Liste führt [[Widersprüche & Datenlücken]].

### 7.7 Überholte Fassung (02.12.2026, vor der CFO-Prüfung)

> [!warning] Überholt (02.12.2026, CFO 1B 3.4b, [[Recherche Lizenz- und Nutzungskosten K1]])
> Die folgenden Unterabschnitte (alte Nummern 7.1–7.7) rechnen mit Lizenzen 7.200–12.000 €/Jahr (A), mit der Lesart „Pflege steckt in der Kontrolle“ (überholt, CFO 1B 3.4b), mit Schulung nur als Sensitivität und mit dem Planwert ohne Nachfragedeckel. Gültig sind §7.1–7.6 oben. Der Text bleibt unverändert zur Nachvollziehbarkeit.

#### (alt) 7.1 Rechenregeln

| Regel | Wert | Kennung | Quelle |
|---|---|---|---|
| Zählbeginn | ab Start des Dauerbetriebs (Pilot zählt nicht in die Monate) | G | CFO 1B 3.4a |
| Rechnung | netto: Nutzen minus laufende Kosten | G | CFO 1B 3.4b |
| Einführungskosten I | ~22.000 € | G | CFO 1B 3.4b |
| Verkaufsquote q der frei gewordenen PL-Stunden | 60–70 % | G | CFO 1B 3.4b |
| DB je verkaufter PL-Stunde | 72 € | G | CFO 1B 3.4b |
| Nutzen je frei gewordener PL-Stunde | 0,6–0,7 × 72 € = **43,20–50,40 €** | E | |
| Menge N | 320 Berichte/Jahr ± 10 % (288–352) | G | CFO 1B 3.1 |
| Schreibzeit h je Bericht | 7,5–8 h | G | ~~BL 1B 3.2a/b~~ richtig: BL 1B 3.2c (korrigiert 02.12.) |
| Schreibzeit gesamt | 320 × 7,5–8 = 2.400–2.560 h | E | |
| Formel | Payback (Monate) = I / ((N · h · r · q · 72 − L) / 12) | E | |

Die Vier-Augen-Prüfung durch einen Ingenieur bleibt bestehen (GF 1B 3.1b) und gehört nicht zur frei gewordenen Zeit. Die Prüfung eines KI-Entwurfs durch den PL liegt nach CFO 1B 3.4c in der Bearbeitungszeit, also in r bzw. im Planwert (7.4).

#### (alt) 7.2 Laufende Kosten L

| Posten | niedrig | hoch | Kennung | Quelle / Begründung |
|---|---|---|---|---|
| Lizenzen/API | 7.200 €/Jahr (600 €/Monat) | 12.000 €/Jahr (1.000 €/Monat) | **A** (niedrig) / G-Obergrenze (hoch) | 1.000 €/Monat Kostendach CFO 1C 1.1, CFO 2B 1.4. 600 €/Monat ist der Planwert aus [[Konzept B2 – Bürozeit der PL senken]] §6, kein Angebot. Ersetzen durch Anbieterpreis |
| Externe Betreuung | 3.000 € | 3.000 € | G (Obergrenze) | CFO 2B 1.4; als Posten genannt CFO 1B 3.4b |
| Interne Kontrolle | 82,5 h × 60 € = 4.950 € | 82,5 h × 65 € = 5.362,50 € | E | 5 % von 1.650 h = 82,5 h, CFO „gut 80 h, rund 5.000 €“ (CFO 1B 3.4c). 60 €/h PL-Satz bzw. 65 €/h Blanco (CFO 1B 3.4d), Stichproben macht Blanco |
| Pflege (Blanco) | ~~0 € (Lesart „ein Posten“)~~ **überholt (02.12., CFO 1B 3.4b): eigener Posten** | 48 h × 65 € = 3.120 € (Lesart „getrennt“; bei 3 h/Monat 2.340 €) | G (3–4 h/Monat, GF 1B 3.2a) / E | Ob die Pflege in den 5 % Kontrolle steckt, ist offen (Widerspruch #8). CFO 1B 3.4c zählt „Freigabe von Regeländerungen“ zur Kontrolle, das spricht für „ein Posten“ |
| **L gesamt** | **15.150 €** | **23.482,50 €** | E | |
| Sensitivität Schulung | – | + 5.000 € → 28.482,50 € | G (Obergrenze CFO 2B 1.4) | CFO 1B 3.4b nennt Schulung nicht mehr. Nur als Sensitivität |

L nach Lesart (Lizenzen 600 / 1.000 €/Monat):

| Lesart Kontrolle/Pflege | L bei 600 €/Monat | L bei 1.000 €/Monat |
|---|---|---|
| ~~ein Posten, Kontrolle zu 60 €~~ überholt (02.12., CFO 1B 3.4b) | 15.150 € | 19.950 € |
| ~~ein Posten, Kontrolle zu 65 €~~ überholt (02.12., CFO 1B 3.4b) | 15.562,50 € | 20.362,50 € |
| getrennt (+ 2.340–3.120 €) | 17.490–18.270 € | 22.290–23.482,50 € |

#### (alt) 7.3 Payback bei genau 30 % Ersparnis (CFO-Hürde)

| Größe | günstig | ungünstig | Kennung |
|---|---|---|---|
| Frei gewordene PL-h F = 0,3 × N × h | 0,3 × 320 × 8 = 768 h | 0,3 × 320 × 7,5 = 720 h | E |
| q | 0,7 | 0,6 | G |
| Nutzen B = F × q × 72 | 38.707 € | 31.104 € | E |
| L | 15.150 € | 23.482,50 € | E (7.2) |
| Netto B − L | 23.557 €/Jahr | 7.621,50 €/Jahr | E |
| **Payback = 22.000 / (netto/12)** | **11,2 Monate** | **34,6 Monate** | E |
| mit Schulung 5.000 € | – | 100,7 Monate | E |

Wirkung der Lesart allein (sonst wie oben): ein Posten 11,2–24,6 Monate, getrennt 12,4–34,6 Monate.
Wirkung der Menge ± 10 %: N = 352 günstig 9,6 Monate; N = 288 ungünstig 58,5 Monate.
Wirkung niedriger Lizenzkosten (Sensitivität, 100 €/Monat, **A**): 8,9–14,3 Monate. Die Modellkosten liegen laut [[Recherche Claude im Betrieb – EU, AVV, Kosten]] weit unter 600 €/Monat, Plattform- und Hostingkosten kommen dazu. Ohne Angebot bleibt der Posten offen.

**Ergebnis 30 %:** 11–35 Monate. Nur der günstige Fall hält 12 Monate. Der ungünstige Fall reißt auch die 18-Monats-Grenze (CFO 1A 1.1, CFO 2B 1.5). Bindend ist damit der Payback, nicht die 400-h-Hürde.

#### (alt) 7.4 Planwert in Abhängigkeit von L3 (Prüfzeit eines KI-Entwurfs)

**L3 ist offen.** Die 20–30 min (BL 1B 3.2a) messen die heutige Prüfung eines fertigen Berichts, nicht die Prüfung eines KI-Entwurfs durch den PL. Der bisherige Planwert 51,25 % setzt p = 1,5 h voraus (**A**).

Ersparnisquote Z = 0,7 − p/h (70 % Regelarbeit, BL 1A 1.2, G). Frei gewordene Stunden F = N × (0,7 × h − p).

| p (A) | Z bei h = 8 / 7,5 | F bei N = 320 | Payback günstig | Payback ungünstig | ungünstig mit Schulung |
|---|---|---|---|---|---|
| 0,5 h | 63,75 % / 63,33 % | 1.632 / 1.520 h | 3,9 Monate | 6,3 Monate | 7,1 Monate |
| 1,0 h | 57,50 % / 56,67 % | 1.472 / 1.360 h | 4,5 Monate | 7,5 Monate | 8,7 Monate |
| 1,5 h | 51,25 % / 50,00 % | 1.312 / 1.200 h | 5,2 Monate | 9,3 Monate | 11,3 Monate |
| zum Vergleich: GF-Ziel 50 % (GF 2B 1.2) | 50 % | 1.280 / 1.200 h | 5,3 Monate | 9,3 Monate | – |

Alle Werte E aus A (p) und G (N, h, q, 72 €, I). Der Planwert hält in allen Zeilen 12 Monate, ist aber ein Planwert, kein Messwert.

#### (alt) 7.5 Schwellen für 12 und 18 Monate

Benötigter Nutzen B = L + I × 12 / T. Benötigte „Berichte × Quote“ N·r = B / (h × q × 72).

| Ziel | Fall | N·r | N bei r = 30 % | r bei N = 320 (288 / 352) | N beim Planwert p = 0,5 / 1 / 1,5 h |
|---|---|---|---|---|---|
| 12 Monate | günstig | 92,1 | 308 | 28,8 % (32,0 / 26,2 %) | 145 / 161 / 180 |
| 12 Monate | ungünstig | 140,4 | 468 | 43,9 % (48,7 / 39,9 %) | 222 / 248 / 281 |
| 12 Monate | ungünstig + Schulung | 155,8 | 520 | 48,7 % | 247 / 275 / 312 |
| 18 Monate | günstig | 74,0 | 247 | 23,1 % | 117 / 129 / 145 |
| 18 Monate | ungünstig | 117,7 | 393 | 36,8 % | 186 / 208 / 236 |
| 18 Monate | ungünstig + Schulung | 133,2 | 444 | 41,6 % | 211 / 236 / 267 |

Laufende Kosten ab dem ersten Monat gedeckt (B ≥ L): günstig r ≥ 11,7 % (N ≥ 126 bei 30 %), ungünstig r ≥ 22,6 % (N ≥ 242 bei 30 %). Alle Werte E.

Bei 320 Berichten hält die 30-%-Hürde 12 Monate nur im günstigen Fall. Im ungünstigen Fall braucht es 44 % für 12 und 37 % für 18 Monate.

#### (alt) 7.6 Nachfrage: Deckt die Verkaufsquote 60–70 % das Absatzrisiko?

| Größe | Wert | Kennung | Quelle |
|---|---|---|---|
| Verkaufte Stunden bei 30 % (F × q) | 720 × 0,6 = 432 bis 768 × 0,7 = 538 h | E | |
| Verkaufte Stunden beim Planwert | p 1,5: 720–918 h · p 1,0: 816–1.030 h · p 0,5: 912–1.142 h | E | |
| Abgelehnte Anfragen binden | 290–840 h | G | CFO 1B 3.5a |
| Einschränkung | Obergrenze, der Auftragswert enthält Laborkosten | E | [[Problemkosten]] W1 |
| Payback, wenn nur 290 h verkauft werden | günstig 46 Monate, ungünstig kein Payback (B < L) | E | |
| Payback, wenn 840 h verkauft werden | 5,8 / 7,1 Monate | E | |

Die 60–70 % decken das Nachfragerisiko **nicht automatisch**. Bei 30 % reicht die belegte Nachfrage nur, wenn die abgelehnten Anfragen im oberen Teil der Spanne liegen (≥ ca. 430–540 h) oder zusätzliche Nachfrage besteht. Verschobene Aufträge sind nicht gezählt. Die Auslastungslücke 73 → 80 % (924–1.040 h) beruht auf Ann. 1 in [[Problemkosten]]. Beim Planwert übersteigen die verkauften Stunden in den meisten Fällen die 840 h. Die Quote q ist dann durch die Nachfrage begrenzt, nicht durch 60–70 %.

#### (alt) 7.7 Ergebnis

| Szenario | Payback | 12 Monate | 18 Monate |
|---|---|---|---|
| genau 30 % (CFO-Hürde) | 11,2–34,6 Monate | nur günstig | nur günstig (ungünstig 34,6) |
| Planwert p = 0,5–1,5 h (L3 offen) | 3,9–9,3 Monate (mit Schulung bis 11,3) | ja | ja |
| alte Rechnung (überholt, 02.12.2026, CFO 1B 3.4) | ~~4,7–8,7 Monate~~ | – | – |

Die Spanne hängt vor allem an den Lizenzkosten (A), der Lesart Kontrolle/Pflege (Widerspruch #8), q und der Nachfrage (7.6). Offene Zahlen für Runde 4 stehen in [[Widersprüche & Datenlücken]].

## 8. Asbest-Umfang (Stand 11.12.)

> [!important] Warum dieser Abschnitt
> Seit 10.12. ist der PoC-Umfang das Teilgutachten „Asbest ja/nein“: nur Asbest im Material (Feststoff), nur Berlin. Andere Parameter werden mitgelesen, aber nicht bewertet ([[Entscheidungslog]] #29, [[Feedback Prof 10.12.md|Feedback Prof 10.12.]]). §7 rechnet mit dem ganzen Kurzbericht (N = 320, h = 7,5–8 h, Abdeckung a = 1). **§7 bleibt gültig als Vollumfang-Szenario V.** Hier steht das **Asbest-Szenario A** daneben, dazu die ganze Kostenseite („Kosten nicht vergessen“, Prof 10.12.). Die Rechnung lief im Scratchpad und ist zweimal nachgerechnet.
>
> **Nachbesserung 11.12. nach [[Prüfprotokoll]] 11.12.:**
> - Die Aussage zu Szenario A steht jetzt mit ihrer Bedingung da.
> - Die Begründung für w ist als schwach gekennzeichnet; die Spanne reicht jetzt bis 0,7.
> - Der Pilot ist mit 3 und mit 6 Monaten gerechnet.
> - Die Einführungskosten I sind korrigiert (§8.4).
>
> Probe: Mit dem alten I ergibt die Zeile k = 1 genau §7.3 (9,6 / 29,5 / 14,7 Monate). Mit dem korrigierten I sind es 9,6 / 12,2 / 29,9 / 14,9 Monate.

### 8.1 Welcher Umfang gegen die CFO-Kriterien gemessen wird

| Umfang | Zweck | Maßstab CFO-Kriterien? | Quelle |
|---|---|---|---|
| **PoC:** Asbest ja/nein, Feststoff, nur Berlin | Machbarkeit zeigen (Durchstich) | **nein.** Die Kriterien gelten „für den Dauerbetrieb“; ein PoC hat keinen Payback | Log #29; CFO 2B 1.5 |
| **Pilot:** nur Berlin, 3–6 Monate | Ersparnisquote r an echten Vorgängen messen (vorher/nachher, inkl. Prüfzeit) | hier wird die **30-%-Hürde gemessen** | Prof 10.12. §4; CFO 1A 1.4, CFO 1B 3.4c; Laufzeit Widerspruch #2 / UA1 |
| **Dauerbetrieb:** Umfang **nicht entschieden** | Payback, 400 h, laufende Kosten | **ja, nur dieser.** Gezählt wird ab Start des Dauerbetriebs | CFO 2B 1.5, CFO 1B 3.4a |

Bis das Team den Dauerbetrieb-Umfang festlegt, stehen zwei Szenarien im Business Case:
- **A = Dauerbetrieb nur mit dem Asbest-Teil** (diese Seite, §8.3).
- **V = Dauerbetrieb mit dem ganzen Kurzbericht** (§7.3; das Schadstoffkataster mit allen Parametern ist laut Log #29 Ausblick).

**Berlin:** Bleibt auch der Dauerbetrieb auf Berlin beschränkt, sinkt F in beiden Szenarien um den Brandenburg-Anteil der 320 Berichte. Dieser Anteil ist nicht bekannt (Lücke). Gerechnet wird mit 1 (A).

### 8.2 Asbest-Anteil: Annahme mit Begründung

Im Vault steht **keine** Zahl dafür, wie viele Standardberichte eine Asbestbewertung enthalten oder wie viel Schreibzeit auf sie fällt. Belegt ist nur:
- Labor A (Asbest **und** KMF) hat rund 50 % von rund 3.500 Proben im Jahr (G, BL 1B 3.4a). Das ist ein Anteil an **Proben**, nicht an Berichten, und Asbest ist darin nicht von KMF getrennt.
- bauAV kennt kein Feld „Berichtstyp“ (G, CFO 1B 3.1). Eine Auswertung nach Asbestberichten ist deshalb nicht möglich.
- In Berlin sind Gebäude mit Baubeginn vor dem 31.10.1993 zusätzlich auf Asbest zu erkunden (MB 4 S. 2). Die Standardberichte betreffen Wohnungen, Treppenhäuser, Keller, Dächer und Einzelräume in Schulen und Kitas (G, CFO 1B 3.1). Deren Baujahre sind nicht bekannt.

| Größe | Spanne | Kennung | Begründung |
|---|---|---|---|
| **u** = Anteil der 320 Standardberichte mit Asbestfrage | **0,5–1,0** | **A** | Die untere Grenze ist der Probenanteil von Labor A (50 %). Die obere Grenze gilt, wenn jedes Objekt vor 1993 gebaut ist und damit unter die Erkundungspflicht fällt (MB 4 S. 2) |
| **w** = Anteil der Schreibzeit je Bericht, den der Workflow im Asbest-Umfang abnimmt | **0,25–0,7** | **A, schwach begründet** | Siehe Kasten unten |
| **k** = u × w = wirksame Abdeckung des ganzen Berichts | **0,125–0,7** | E aus A | Entspricht der Abdeckung a aus §7.3a (k = 1 ist Szenario V) |
| Asbest-Teilzeit je Bericht h_A = w × h | **1,9–5,6 h** | E aus A | 0,25 × 7,5 h bzw. 0,7 × 8 h; h: G, BL 1B 3.2c |

> [!warning] Die Begründung für w ist schwach
> **Was dagegen spricht, w ≤ 0,5 als feste Grenze zu nehmen:**
> 1. Die frühere Obergrenze 0,5 ist ein Anteil an **Proben** und enthält KMF. Er ist nur umgedeutet zu einem Anteil an der **Schreibzeit**. Die Schreibzeit muss sich aber nicht wie die Proben verteilen.
> 2. Die Untergrenze 0,25 („die Hälfte davon“) hat keinen Beleg.
> 3. Derselbe 50-%-Anker steckt in u (untere Grenze) und in w (frühere obere Grenze). Er geht also doppelt in k = u × w ein.
>
> **Gegenargument (spricht für ein höheres w):** Der Workflow liest alle Parameter mit (Log #29). Er nimmt damit auch Abtippzeit außerhalb der Asbestbewertung ab, etwa Probenliste und Laborwerte. k ist mit w ≤ 0,5 eher unterschätzt. Deshalb reicht die Sensitivität bis **w = 0,7**. Das ist eine Rechengrenze ohne Beleg; sie entspricht dem Anteil der Regelarbeit von 70 % (BL 1A 1.2).
>
> **Messgröße im Pilot:** Die CFO verlangt vier Wochen Zeitaufschreibung als Baseline (CFO 2B 1.2). Dort lässt sich w direkt messen, als Zeit je Berichtsteil: Asbest-Teil, mitgelesene Parameter und Rest. u ergibt sich aus der Zahl der Berichte mit Asbestproben im selben Zeitraum. Eine Fragerunde gibt es nicht mehr.

### 8.3 Sensitivität: Anteil × Ersparnis → Stunden und Payback

Rechenweg: F = 320 × k × h × Z_A. Z_A ist die Ersparnis auf dem abgenommenen Teil, inklusive Prüfzeit: 30 % ist die Hürde der CFO, 70 % die Obergrenze aus der Regelarbeit (BL 1A 1.2) bei Prüfzeit p = 0 und voller Übernahme. Verkaufte h = min(F × q; 840). Payback wie §7.1, mit dem korrigierten I aus §8.4. Fälle wie §7.3:
- **günstig:** h = 8, q = 0,7, L = 11.310, I = 22.000
- **ungünstig:** h = 7,5, q = 0,6, L = 22.062,50, I = 22.500
- **Stack A o. S.:** ungünstig, nur Stack A, ohne Schulung, L = 12.922,50, I = 22.500

Alle Werte E aus A (k, Z_A). Paybacks in Monaten.

| k | Z_A | F h/Jahr (günstig · ungünstig) | ≥ 400 h? | Payback günstig | Payback ungünstig | Payback Stack A o. S. |
|---|---|---|---|---|---|---|
| 0,125 | 30 % | 96 · 90 | nein | kein | kein | kein |
| 0,125 | 50 % | 160 · 150 | nein | kein | kein | kein |
| 0,125 | 70 % | 224 · 210 | nein | kein (netto −20 €) | kein | kein |
| 0,25 | 30 % | 192 · 180 | nein | kein | kein | kein |
| 0,25 | 50 % | 320 · 300 | nein | 54,8 | kein | praktisch kein (netto 38 €) |
| 0,25 | 70 % | 448 · 420 | ja | 23,4 | kein | 51,7 |
| 0,35 | 30 % | 269 · 252 | nein | 118,0 | kein | kein |
| 0,35 | 50 % | 448 · 420 | ja | 23,4 | kein | 51,7 |
| 0,35 | 70 % | 627 · 588 | ja | 13,0 | 80,9 | 21,6 |
| **0,5** | **30 %** | **384 · 360** | **nein** | **32,8** | **kein** | **102,7** |
| 0,5 | 50 % | 640 · 600 | ja | 12,6 | 70,0 | 20,8 |
| 0,5 | 70 % | 896 · 840 | ja | 7,8 | 19,0 | 11,6 |
| **0,6** | **30 %** | **461 · 432** | **ja** | **22,2** | **kein** | **47,0** |
| 0,6 | 50 % | 768 · 720 | ja | 9,6 | 29,9 | 14,9 |
| 0,6 | 70 % | 1.075 · 1.008 | ja | 6,2 | 12,6 | 8,8 |
| **0,7** | **30 %** | **538 · 504** | **ja** | **16,7** | **kein** | **30,5** |
| 0,7 | 50 % | 896 · 840 | ja | 7,8 | 19,0 | 11,6 |
| 0,7 | 70 % | 1.254 · 1.176 | ja | 5,4 | 9,4 | 7,1 |
| *Vergleich V: k = 1* | *30 %* | *768 · 720* | *ja* | *9,6* | *29,9* | *14,9 (§7.3 mit altem I: 9,6 / 29,5 / 14,7)* |

Kostensicht (60 €/h, alle freigesetzten h, nur zum Vergleich, CFO 1A 1.4) bei Z_A = 30 %:
- k = 0,5: günstig 22,5 Monate, ungünstig kein Payback
- k = 0,25: günstig rund 1.260 Monate (praktisch kein Payback), ungünstig kein Payback

**Kritische Werte: ab welchem k hält Szenario A die Kriterien (E)**

| Ziel | Z_A = 30 % | Z_A = 50 % | Z_A = 70 % |
|---|---|---|---|
| ≥ 400 freigesetzte h: k ≥ 400 / (320 × h × Z_A) | **0,52–0,56** | 0,31–0,33 | 0,22–0,24 |
| Payback 18 Monate: k ≥ … (günstig / Stack A o. S. / ungünstig) | **0,67** / 0,90 / 1,19 | 0,40 / 0,54 / 0,72 | 0,29 / 0,39 / 0,51 |
| Payback 12 Monate: k ≥ … | **0,86** / 1,14 / 1,43 | 0,52 / 0,68 / 0,86 | 0,37 / 0,49 / 0,61 |

Ein Wert über 1 heißt: Auch der ganze Kurzbericht reicht in diesem Fall nicht, wie §7.3 ungünstig (29,9 Monate). Die nötigen freigesetzten Stunden sind 661 / 820 / 1.032 h für 12 Monate und 515 / 646 / 858 h für 18 Monate (E: (L + I × 12/T) ÷ 72 € ÷ q).

**Lesart bei der 30-%-Hürde:**
- **400 h** hält A ab k ≥ 0,52–0,56. Bei u = 1 heißt das w ≥ 0,52–0,56. Bei u = 0,5 ist das nie erreichbar, weil k dann höchstens 0,35 ist.
- **18 Monate** hält A nur im günstigen Fall, ab k ≥ 0,67. Mit Stack A o. S. und im ungünstigen Fall nie (k > 0,7).
- **12 Monate** hält A in keinem Fall mit k ≤ 0,7. Selbst günstig braucht es k ≥ 0,86.
- Bei höherer Ersparnis Z_A sinken die Schwellen deutlich, siehe Tabelle. Z_A wird erst im Pilot gemessen.

**Bezugsgröße der 30-%-Hürde:** Die CFO verlangt 30 % „im Pilotprozess“ (CFO 2B 1.5).
- Ist der Pilotprozess das Teilgutachten Asbest, gilt die Hürde für Z_A.
- Wird sie auf den ganzen Bericht bezogen, bringt der abgenommene Teil allein höchstens w × 0,7 = **17,5–49 %** (p = 0). 30 % sind dann nur ab w ≥ 0,43 erreichbar (E, gleiche Schwelle wie a_min in §7.3a).
- Argument für den Bezug auf den ganzen Bericht: 400 h und Payback rechnen in absoluten Stunden; eine Quote nur auf dem Asbest-Teil sagt darüber wenig. So argumentiert die CFO-Persona in einer **[simulierten]** Prüfung. Das ist **keine Quelle**.

Welche Lesart gilt, ist nicht belegt. Das bleibt eine Lücke und muss vor dem Pilot schriftlich festgelegt werden, weil die CFO Erfolgskriterien „vorher schriftlich fixiert“ verlangt (CFO 2B 1.5).

### 8.4 Kostenseite: Aufbau, Pilot, laufend

> [!warning] Zahlen überholt (Hinweis 15.12.2026)
> Kosten, Einführung und Payback in diesem Abschnitt sind älter als die [[Kostenrechnung Team-Workflow]] vom 15.12. Dort gilt: Einführung rund 14.000 € (200 Pilotstunden + bekannte externe Posten), Werkzeuge 25–33 €/Monat, Payback im mittleren Fall 31 Monate mit CFO-Obergrenzen. Für die Abgabe gilt die neue Rechnung; dieser Abschnitt ist noch nicht angeglichen.


> [!note] Neu 14.12.: Tool-Kosten des Team-Workflows (Entwurf, nach Prüfung 14.12. nachgebessert)
> [[Kostenrechnung Team-Workflow]] rechnet den Workflow, den das Team in n8n baut, mit EU-Hosting (Log #30), Modelle je Schritt wie im Teststand (Claude / Gemini / Mistral, jeweils EU): **rund 26–63 €/Monat, 306–759 €/Jahr** (E aus A). Für diesen Workflow ersetzt das die Zeile „Lizenzen/API“ (Stack A–C). L sinkt auf 10.596 / 17.242 / 12.242 €.
> **Urteile, die sich ändern:**
> - Kostendeckung ab Monat 1 im ungünstigen Fall: ab k ≥ 0,55 statt 0,71, also jetzt in der Spanne.
> - 18 Monate im ungünstigen Fall: k = 0,5 / 70 % und k = 0,7 / 50 % kommen auf 14,2 Monate.
> - 12 Monate: k = 0,6 / 70 % kommt auf 10,3 Monate.
>
> Bei Z_A = 30 % bleibt das Payback-Urteil gleich. Die Tabellen in diesem Abschnitt sind noch nicht umgestellt.

| Phase | Posten | Betrag | Kennung | Quelle / Rechenweg |
|---|---|---|---|---|
| Aufbau PoC (bis TP 2) | Arbeit des Studierendenteams | **0 €** für Schadinsky | **A** | Studienleistung, wird nicht berechnet. Die CFO zählt nur interne Zeit von Schadinsky und externe Kosten (CFO 1A 1.1, 1A 1.4). Würde ein Dienstleister den PoC bauen, fiele das unter die ≤ 10.000 € extern |
| Aufbau PoC | Zeit von Blanco und PL (Testfälle, fachliche Freigabe der Regel) | **nicht beziffert** (nicht 0) | Lücke | Keine Stunden genannt |
| Aufbau PoC | n8n Cloud | **0–60 €/Monat** | Preis C, Plan **A** | Testversion kostenlos (1.000 Ausführungen, keine Kreditkarte). Starter 20 €/Monat, Pro 50 €/Monat bei Jahreszahlung (n8n.io/pricing, abgerufen 11.12.2026, nicht vom Prüfer geprüft). Pro monatlich 60 € ([[Recherche Lizenz- und Nutzungskosten K1]] §4). Welchen Plan das Team nutzt, ist nicht dokumentiert |
| Aufbau PoC | Modelle: Claude über das n8n-Guthaben; Gemini Flash Lite und Tavily im kostenlosen Kontingent | **0 €** zusätzlich, solange Guthaben und Kontingent reichen | **A** | Im PoC zulässig ([[Analyse Team-PoC (10.12.)]], Log #14). Guthaben und Kontingente stehen nur in Teamentwürfen (07), ungeprüft. Token je Bericht sind nicht gemessen, damit fehlen die Kosten je Bericht |
| Aufbau PoC | Probelauf Zielprodukt Mistral EU, 5–10 Fälle | **≤ 3 €** Modellkosten | E aus A | Höchstens rund 0,28 € je Bericht: 303.000 Input- und 30.000 Output-Token (Recherche §2, hoher Fall) × Listenpreis (Recherche §3). Der Lauf hat noch nicht stattgefunden |
| **Summe Aufbau PoC** | | **0–123 €** (2 Monate × 0–60 € + ≤ 3 €), dazu die nicht bezifferte Zeit von Blanco und PL | E aus A | vernachlässigbar gegenüber I |
| Pilot (nur Berlin; 3 oder 6 Monate, Widerspruch #2 / UA1) | interne Zeit, 200 h, je Hälfte Blanco und PL | **12.500 €** (CFO: „gut 12.000“) | E aus G | 100 h × 65 € + 100 h × 60 € (CFO 1B 3.4d; PL-Satz CFO 1A 1.4). Die 200 h nennt die CFO ohne Bezug zur Laufzeit |
| Pilot | extern, Obergrenze | ≤ 10.000 € | G | CFO 1A 1.1, GF 1B 1.6a. Obergrenze, kein Startwert. Die folgenden „davon“-Zeilen stecken darin und zählen **nicht** zusätzlich |
| Pilot, davon | Lizenzen Stack A | 6 Monate: 510–720 € · 3 Monate: 255–360 € | E | 85–120 €/Monat (§7.2) × Laufzeit |
| Pilot, davon | Prüfung durch den Datenschutzberater | 600–900 € | G | GF 1B 3.5; [[Leitplanken für KI-Agenten]] §4 |
| Pilot, davon | Altgutachten einlesen | 22–200 € | E aus A | §7.1 |
| Pilot, davon | Einrichtung und Beratung extern | Rest **8.180–8.868 €** (6 Monate) · **8.540–9.123 €** (3 Monate) | E; Höhe **A** | 10.000 − bekannte Posten (6 Monate: 1.132–1.820 €; 3 Monate: 877–1.460 €). Kein Angebot vorhanden |
| **Einführung I** | | **22.000–22.500 €** | G / E | 22.000 € „rund“ (G, CFO 1B 3.4b); 12.500 + 10.000 = 22.500 € (E). Das Einlesen steckt im 10-T€-Budget und wird nicht mehr aufgeschlagen. Gibt der Pilot extern weniger aus, sinkt I |
| I, Lücke | Ausbau vom Asbest-Teil zum ganzen Kurzbericht (weitere Parameter, Regeln, Tests) | **nicht beziffert** | Lücke | Gilt für Szenario V: Wenn PoC und Pilot nur den Asbest-Teil bauen, fehlt in I der Schritt zum ganzen Bericht. I ist für V damit **zu niedrig** angesetzt. Kein Interview nennt Kosten dafür |
| laufend pro Jahr | Lizenzen/API | 1.020–5.580 € (Stack A 1.020–1.440) | E, Token A | §7.2 |
| laufend | Betreuung extern | 3.000 € | G (Obergrenze) | CFO 2B 1.4 |
| laufend | interne Kontrolle | 4.950–5.362,50 € | E / G | CFO 1B 3.4c |
| laufend | Pflege (Blanco) | 2.340–3.120 € | E aus G | GF 1B 3.2a, CFO 1B 3.4d |
| laufend | Schulung | 0–5.000 € | G (Obergrenze) | CFO 2B 1.4 |
| laufend | größeres M365-Paket oder Azure | 0 € | **A** | Heute gibt es keins (CFO 1B 3.2e). Setzt die Lösung eins voraus, gehört es in die Rechnung (ebd.). Stack A braucht keins |
| **L gesamt** | | **11.310–22.062,50 €** (Stack A o. S. 12.922,50) | E | §7.2. Obergrenze der CFO 20–30 T€ (CFO 2B 1.4). [[Kapitel Dauerbetrieb – Textbausteine]] §10 nennt „höchstens rund 28 T€“, das ist die Summe der Obergrenzen mit vollem Lizenzdach |

**Wirkung des korrigierten I auf §7 (nur Vermerk, §7 bleibt unverändert):**
- Basis 30 %: günstig 9,6 (gleich), mittel 12,2 statt 12,1, ungünstig **29,9** statt 29,5 Monate.
- Ungünstig mit Stack A: ohne Schulung 14,9 statt 14,7, mit Schulung 20,5 statt 20,2 Monate.
- Teuerster Stack ohne Schulung: 19,2 statt 19,0 Monate.
- Planwert ungünstig: 7,0 / 7,4 / 9,1 statt 6,9 / 7,3 / 8,9 Monate. Planwert günstig unverändert 5,4.
- Variante 290 h: mittel 33,9 statt 33,7, Stack A ohne Schulung 33,9 statt 33,5 Monate.

- Zeilen mit a = 0,5: Die ungünstigen Werte steigen um den Faktor 22.500 / 22.200 (rund +1,4 %), zum Beispiel 18,7 → 19,0 und 36,4 → 36,9 Monate. Die günstigen bleiben praktisch gleich.

Die Urteile (12 / 18 Monate gehalten?) ändern sich dadurch nicht. Alle Werte E.

**L im Asbest-Szenario: gleich hoch (A).**
- Kontrolle (5 % eines PL, CFO 1B 3.4c), Pflege (3–4 h/Monat, GF 1B 3.2a) und Betreuung hängen nicht an der Zahl der Berichte.
- Bei den Lizenzen sind n8n und Supabase fest (83 €/Monat, Recherche §4). Nur der Modellanteil (0,6–10 €/Monat) sinkt.
- Folge: Der Nutzen schrumpft mit k, die Kosten nicht.

**Prüfung der Kostengrenzen (E):**
- **Lizenzen ≤ 1.000 €/Monat** (CFO 1C 1.1): eingehalten, Stack A 85–120 €, alle Stacks 85–465 €.
- **Pilot extern ≤ 10.000 €** (CFO 1A 1.1): eingehalten. Die bekannten Posten machen 877–1.820 € aus, der Rest ist nicht angeboten (A).
- **Laufende Kosten ab Monat 1 gedeckt** (CFO 2B 1.4): Dafür braucht es L ÷ (72 € × q) freigesetzte Stunden.
  - Mit den Kosten aus §7.2: 224 h (günstig) bis 511 h (ungünstig), Stack A o. S. 299 h.
  - Bei 28 T€: 556–648 h.
  - Asbest-Szenario bei 30 %: gedeckt im günstigen Fall ab k ≥ 0,29, mit Stack A o. S. ab k ≥ 0,42. Im ungünstigen Fall erst ab k ≥ 0,71, also nicht in der Spanne.
  - *Nachtrag 14.12.:* Mit den Tool-Kosten des Team-Workflows ([[Kostenrechnung Team-Workflow]]) gelten: günstig ab k ≥ 0,27, ohne Schulung ab 0,39, **ungünstig ab 0,55, also in der Spanne** (E aus A).

### 8.5 Die 400 h decken nicht „knapp 30.000 Euro“ (Widerspruch)

Die CFO sagt, 400 h decken „knapp 30.000 Euro laufende Kosten“ (CFO 2B 1.5). Das sind 400 × 90 € × 0,8 = 28.800 €, also unter der Annahme, dass **jede** freigesetzte Stunde verkauft wird (E). Neuer ist CFO 1B 3.4b: Verkauft werden 60–70 %. Damit bringen 400 h nur **17.280–20.160 € DB** (E). Nach der Vorgabe des Dozenten gilt die neuere Aussage.

| Laufende Kosten L | Sind sie bei genau 400 freigesetzten h gedeckt? (q 0,6–0,7) | Payback bei genau 400 h (korrigiertes I) |
|---|---|---|
| 11.310 € (günstig) | ja, Rest 5.970–8.850 € | 29,8–44,2 Monate |
| 13.010 € (mittel) | ja, Rest 4.270–7.150 € | 37,3–62,5 Monate |
| 12.922,50 € (Stack A o. S.) | ja, Rest 4.358–7.238 € | 37,3–62,0 Monate |
| 22.062,50 € (ungünstig) | **nein**, −4.782 bis −1.902 € | kein |
| rund 28.000 € (Obergrenzen, Kapitel Dauerbetrieb §10) | **nein**, −10.720 bis −7.840 € | kein |

**Folge (E):**
- 400 h sind eine Untergrenze, keine Zusage.
- „Kosten ab Monat 1 gedeckt“ hält bei 400 h nur, wenn L ≤ 17,3–20,2 T€ ist.
- Den Payback von 18 Monaten hält bei 400 h **kein** Fall.
- Bindend ist der Payback: 515–858 freigesetzte h für 18 Monate, 661–1.032 h für 12 Monate.
- Der Satz „Zusammen höchstens rund 28 T€“ im Kapitel Dauerbetrieb §10 ist rechnerisch richtig. Er passt aber nur zu rund 556–648 freigesetzten h, nicht zu 400 h.

### 8.6 Zwischenstand per Klick (nur qualitativ)

Laut Prof fragt der Kunde ständig nach, und der PL muss heute von Hand nachsehen ([[Feedback Prof 10.12.md|Feedback Prof 10.12.]] §2). Der GF nennt Erklären, Telefonate und E-Mails nur allgemein (GF 1C 1.2), ohne Zahl. Problem-ID C2, Schwachstelle S53. Der Nutzen ist **nicht beziffert** (UA23 in [[Widersprüche & Datenlücken]]) und steht **nicht** im Basisfall.

**Szenario [Annahme], getrennt vom Basisfall:**
- h/Jahr = 9 PL × 41,25 Wochen × x Nachfragen je Woche × y min gesparte Suchzeit ÷ 60.
- Die Eingangswerte:
  - rund neun PL: GF 1B 1.8a
  - 41,25 Wochen: 1.650 h (CFO 1B 3.4c) ÷ 40 h je Woche (GF 1B 1.8a), E
- Je 1 min pro PL und Woche ergibt das **6,2 h/Jahr** (E).
- Beispiel x = 2, y = 5 min (beide **A**): 62 h/Jahr, DB 2.673–3.118 € bei q = 60–70 % (E aus A).
- Allein 400 h bräuchten rund 65 min je PL und Woche (E).

Dieser Nutzen fällt in einem anderen Arbeitsschritt an als die Schreibzeit des Berichts. Mit den Szenarien A und V gibt es deshalb keine Doppelzählung.

### 8.7 Ergebnis gegen die CFO-Kriterien (Kurzfassung für den GF-Bericht)

| Kriterium | Asbest-Szenario A (k = 0,125–0,7, A) | Vollumfang V (§7.3, korrigiertes I) |
|---|---|---|
| ≥ 30 % weniger Zeit (CFO 2B 1.5) | Auf dem Asbest-Teil zeigt das erst die Pilotmessung. Auf den ganzen Bericht bezogen höchstens 17,5–49 %; 30 % ab w ≥ 0,43 | Basisfall genau 30 %; erreichbar ab a ≥ 0,43–0,71 (§7.3a) |
| ≥ 400 freigesetzte h/Jahr | bei 30 %: 90–538 h. Hält **nur ab k ≥ 0,52–0,56**, also nicht bei k ≤ 0,5 | 720–768 h → ja |
| Payback ≤ 18 / 12 Monate | bei 30 %: 18 Monate nur im günstigen Fall ab k ≥ 0,67 (k = 0,7: 16,7 Monate); 12 Monate in der Spanne nie | 9,6 / 12,2 / 29,9 Monate; Stack A o. S. 14,9. I ohne Ausbau zum ganzen Bericht |
| laufende Kosten ab Monat 1 | bei 30 %: günstig ab k ≥ 0,29, Stack A ab 0,42, ungünstig nicht in der Spanne. *Mit Team-Workflow (14.12.): 0,27 / 0,39 / ungünstig 0,55, also in der Spanne* | ja, in allen drei Fällen |
| Lizenzen ≤ 1.000 €/Monat | ja (85–120 €) | ja (85–465 €) |
| Pilot extern ≤ 10.000 € | ja (bekannte Posten 0,9–1,8 T€) | ja |

[Deutung]
- Der Asbest-Umfang zeigt die **Machbarkeit**. Ob er auch die Wirtschaftlichkeit trägt, hängt an k.
  - Bei k ≤ 0,5 und genau 30 % reißt er die 400 h und den Payback.
  - Die kritische Grenze für 400 h liegt bei k = 0,52–0,56, also knapp über der früheren Annahmegrenze.
- Mit dem Gegenargument „alles wird mitgelesen“ (w bis 0,7) hält A bei 30 % die 400 h und im günstigen Fall 18 Monate. 12 Monate hält A bei 30 % nie.
- Bei k = 0,5 reicht im günstigen Fall eine Ersparnis Z_A ≈ 52 % für 12 Monate und ≈ 40 % für 18 Monate.
- Den Ausschlag geben **k** (u und w, beide A, w schwach begründet) und **Z_A**. Beide werden erst in Baseline und Pilot gemessen.
- Der Nachfragedeckel von 840 h wirkt in Szenario A fast nie (nur bei k = 0,7 und 70 % im günstigen Fall). Es fehlt Menge, nicht Nachfrage.
- Wirtschaftlich gemessen wird der Dauerbetrieb-Umfang. Dessen Festlegung ist offen (§8.1), ebenso der Bezug der 30 % (§8.3).

Siehe auch: [[Kandidaten Einsatzbereiche]], [[Leitplanken für KI-Agenten]], [[Widersprüche & Datenlücken]], [[Business Benefit & AI Benefit Matrix]]
