---
typ: analyse
status: in-arbeit
verantwortlich: quantifizierer
tags: [probleme, quantifizierung]
stand: 2026-11-21
---

# Problemkosten

Was kostet jedes Problem aus dem [[Problemnetz]] heute? Diese Notiz beziffert den **Ist-Zustand** und schlägt keine Lösung vor. Sie ergänzt das Register [[Schwachstellen]] (dort ist die Tabelle noch leer; die Problem-IDs stammen deshalb aus dem Problemnetz). Sie zahlt auf Auftragsschritt 2 (Szenario begründet wählen) ein und ist der Grundstock für den Business Case in Schritt 3.

> [!warning] Lesehilfe
> - **Gemessen ist nichts.** Es gibt keine Projekt-Zeiterfassung (CFO 1C 1.3, 2B 1.2). Alle Stunden sind Hochrechnungen aus Schätzungen. Die Bürozeit ist „nicht gemessen“, nicht „nicht messbar“ (CFO 1C 1.3). Projektzeiten gibt es nur bei Stundenaufträgen; bei Pauschalen schätzen die PL (CFO 1C 1.3).
> - **Kennung:** **G** = genannt (mit Interview-Code) · **E** = errechnet (Rechenweg steht daneben) · **A** = Annahme (siehe Abschnitt 0, jede mit Begründung und Spanne). Ein Ergebnis ist höchstens so gut wie seine schwächste A-Zahl.
> - **Zwei Sichten, nie vermischt.** *Kostensicht* = interne Personalkosten (PL 60 €/h). *Kapazitätssicht* = Stunden, die für Aufträge frei würden, zum Verrechnungssatz (85–95 €/h) als Umsatz und als Deckungsbeitrag (DB 80 %). Die Kapazitätssicht gilt nur, wenn die Stunden **nachweislich in zusätzlichen Aufträgen** landen (CFO 1A 1.4, 2B 1.5). Verwaltungsstunden der Assistenz bringen keinen Auftrag (GF 1A 1.4), dort steht in der Kapazitätssicht 0.
> - **Keine Doppelzählung.** Die rund 10 % PL-Zeit für Fehler und Behördenschleifen (BL 1C 1.3) sind **ein** Block für B3, E1, E5 und den Zeitanteil von E6. Er wird nicht je Problem noch einmal gerechnet. Die Bürozeit B2 ist der **Rahmen**, in dem B1, B3, B5, B7 u. a. stecken, und wird nicht zu ihnen addiert.
> - Zahlen in T€ sind gerundet. Spannen (von–bis) heißen: Untergrenze mit den unteren Eingangswerten, Obergrenze mit den oberen.

## 0 Kostensätze und Annahmen (gesammelt)

### Belegte Sätze (G)
| Größe | Wert | Kennung | Quelle |
|---|---|---|---|
| Interner Kostensatz Projektleiter (PL) | ~60 €/h | G | CFO 1A 1.1, 1A 1.4 |
| Interner Kostensatz Assistenz | ~40 €/h | G | CFO 1A 1.4 |
| Verrechnungssatz PL | 85–95 €/h | G | CFO 1A 1.4, GF 1B 1.8a |
| Deckungsbeitrag auf Zusatzumsatz (nach Fremdkosten) | ~80 % | G | CFO 1C 1.1 |
| Ø kleiner Auftrag | ~1.500 € | G | CFO 1C 1.2, 2B 1.2 |
| Jahresumsatz 2025 | 1,79 Mio. € | G | CFO 2B 1.6 |
| Projektumsatz | ~1,5 Mio. € | G | CFO 2B 1.1 |

Nicht verwendet: GF-Satz 120 €/h (GF 1B 1.8a), weil keine Quelle GF-Stunden als Problemzeit nennt.

### Annahmen (A), jede muss durch eine Frage aus Abschnitt 5 ersetzt werden
| Nr. | Annahme | Spanne | Begründung | Ersetzt durch |
|---|---|---|---|---|
| Ann.1 | Jahresstunden aller PL (Kapazität) | 14.720–16.560 h | „Rund neun PL“, „einige Teilzeit“ (GF 1B 1.8a): 8–9 Vollzeitäquivalente × 1.840 h (40 h × 46 Wochen). Die 46 Wochen sind aus der CFO-Rechnung zurückgerechnet (33 h/Woche, Hälfte ≈ „rund 30.000 €“ bei 40 €/h, CFO 1A 1.2), nicht genannt | Frage 4 |
| Ann.2 | Anteil der ~1.000 Aufträge mit Standardbericht | 25–50 % | „Weit über die Hälfte“ sind Abrufe (GF 1B 1.2b), Standardberichte kommen „vor allem aus den Rahmenverträgen“ (GF 2B 1.1). Der Anteil wurde nie genannt | Frage 1 |
| Ann.3 | Abfallfraktionen je Projekt mit Abfallmanagement | 6–10 | Beispielprojekt hat 8 (BL 1B 1.8b), große Vorhaben 20–30 (GF 2B 1.6), kleine weniger | Frage 6 |
| Ann.4 | Interner Satz Verwaltung (Assistenz und Prokuristin) | 40–60 €/h | Assistenz 40 (G); Satz der Prokuristin nicht genannt, Obergrenze = PL-Satz | Frage 7 |
| Ann.5 | Zinssatz auf gebundenes Kapital | 5–9 % | Kein Zinssatz im Vault. Spanne für Kontokorrent eines kleinen Betriebs, bewusst breit | Frage 7 |
| Ann.6 | Anteil der Absagen, die **nur** an Kapazität scheitern | 50–100 % | Kapazität ist „an erster Stelle“ (GF 1C 1.3), daneben Privataufträge, Region, Ausschreibungsfristen | Frage 3 |
| Ann.7 | Arbeitstage pro Jahr / Zeit je „Kurze Frage“ an Blanco | 230 Tage / 5–10 min | 46 Wochen × 5 Tage (Ann.1); Dauer einer Rückfrage nie genannt | Frage 2 |
| Ann.8 | Einarbeitung: neue PL pro Jahr / Produktivitätsverlust | 1–2 PL; Verlust 40–60 % (Monate 0–6), 10–30 % (Monate 6–24) | Wachstumsziel +4–8 MA in 5 Jahren (GF 1B 1.5a) plus Ersatz; Verlauf aus „in Teilen produktiv nach 3–6 Monaten, selbstständig nach 1,5–2 Jahren“ (GF 1B 1.4b) | Frage 5 |
| Ann.9 | Ausschreibungsangebote pro Jahr | 10–40 | „Nur noch gezielt“ (GF 1B 1.2c), Zahl nie genannt | Frage 9 |
| Ann.10 | Anteil B2G an den ~1.600 Ausgangsrechnungen | 40–60 % | B2G = 60 % des Umsatzes (GF 1B 1.1a); Rechnungszahl je Kunde unbekannt, Abschläge und Lehrgänge verzerren | Frage 7 |
| Ann.11 | Zeit für Mengenabgleich je Begleitschein | 5–15 min | Nur „von Hand in Excel“ (BL 1B 1.4b), keine Zeit genannt | Frage 6 |
| Ann.12 | Unterschriftsfahrt hin und zurück | 1,5–3 h | „Anderthalb Stunden durch die Stadt“ (BL 1B 1.5), unklar ob einfach oder hin und zurück | Frage 10 |
| Ann.13 | Ein Arbeitstag | 8 h | Umrechnung für „ein Arbeitstag“ (BL 1B 1.2) | – |
| Ann.14 | Proben und Stunden je abgelaufener Analyse (B6) | 5–30 Proben, 8–20 h | Beispielprojekt hat ~30 Proben (BL 1B 1.8b); Stunden gesetzt | Frage 6 |

## 1 Rangliste

### 1a Die drei Wirkungen (Ergebnisgrößen, **nicht addieren**)
W1 bis W3 sind Folgen der Probleme unten. Ihre Euro stecken teilweise in den Ursachen. Reihenfolge nach Größe der Kapazitätssicht.

| ID | Wirkung | PL-h/Jahr | Kostensicht €/Jahr | Kapazitätssicht €/Jahr | Datenqualität (Eingangszahlen) | 400 h bei 30 % |
|---|---|---|---|---|---|---|
| W1 | Kapazitätsengpass: verlorene Aufträge | keine eigene Zeit (die Stunden stecken in B2, A2, A3) | nicht anwendbar (entgangener Umsatz ist keine Personalkostenposition) | Umsatz **20–220 T€**, DB **16–176 T€** (Variante A 20–109 T€, Variante B 53–221 T€ Umsatz). Sehr breit, **Widerspruch #5** | G 6 · E 2 · A 1 | unklar: 400 h entsprechen 27–30 T€ DB (CFO 2B 1.5), die Spanne liegt darüber und darunter |
| W2 | Sinkende Profitabilität | keine eigene Zeit | Renditeverlust 2025 gegen 2023: **54–63 T€** (3–3,5 Punkte × 1,79 Mio. €). Deckt sich mit der Personalkostenquote (+3 Punkte = 54 T€) | – | G 4 · E 1 · A 0 | nicht anwendbar. Zum Ausgleich wären rund 710–790 zusätzlich verrechnete PL-h nötig (E, Blatt W2) |
| W3 | Gebundene Liquidität | keine PL-Zeit | Zinsen auf 100 T€: **5–9 T€**/Jahr (dazu 74–88 T€ Kapital durch B2G-Zahlungsdauer, siehe Blatt, nicht gerankt) | – | G 4 · E 2 · A 1 | nicht anwendbar (kein Stundenproblem) |

### 1b Ursachen und Lasten, sortiert nach Kostensicht (Mitte der Spanne)
| Rang | Problem-ID | Problem | PL-h/Jahr (von–bis) | €/Jahr Kostensicht | €/Jahr Kapazitätssicht (Umsatz / DB 80 %) | Datenqualität (G/E/A der Eingangszahlen) | 400 h bei 30 %? |
|---|---|---|---|---|---|---|---|
| (Rahmen) | B2 | PL-Zeit in Büro & Verwaltung (**Rahmen**, enthält B1, B3, B5, B7, B9, E1; nicht gerankt) | 5.888–8.280 | 353–497 T€ | Umsatz 500–787 T€, DB 400–629 T€. Als Gesamtwert nicht frei: Das GF-Viertel (1.472–2.070 h) ergibt Umsatz 125–197 T€, DB 100–157 T€ | G 1 · E 3 · A 1 | ja (Rahmen) |
| 1 | B1 | Bericht entsteht durch Abschreiben (Standardberichte; davon 70 % Regelarbeit = 1.400–2.800 h) | 2.000–4.000 | 120–240 T€ | 170–380 T€ / 136–304 T€ | G 3 · E 2 · A 1. Hängt an der Berichtsmenge (Ann.2) | **ja**, wenn ≥ 167 Berichte/Jahr |
| 2 | A2 | Lange Einarbeitung neuer PL | 598–2.760 | 36–166 T€ | 51–262 T€ / 41–210 T€ | G 5 · E 3 · A 2. **Fast nur Annahmen** (Ann.8) | unklar |
| 3 | B3 + E1 + E5 + E6 (Zeitanteil) | Fehler, Korrekturschleifen, Behördenschleifen (**ein Block**, 10 % der PL-Zeit) | 1.472–1.656 | 88–99 T€. Direkte Kosten daneben 10–15 T€ (E1), **nicht addierbar**, enthalten teils Personal | 125–157 T€ / 100–126 T€ | G 5 · E 1 · A 1. Eine G-Zahl trägt alles (BL 1C 1.3) | **ja, knapp** (Untergrenze 442 h) |
| 4 | B8 | Routinelast Verwaltung (Assistenz, Prokuristin; enthält E4) | 1.518 Verwaltungs-h | 61–91 T€ | 0 (keine PL-Stunden, GF 1A 1.4) | G 6 · E 1 · A 2 | nein (formal 455 h, aber keine PL-Stunden) |
| 5 | A3 (+ C3) | Wissen & Freigaben an wenigen Köpfen („Matteo, kurze Frage …“) | 383–767 | 23–46 T€ | 33–73 T€ / 26–58 T€ | G 2 · E 2 · A 3 | nein (115–230 h) |
| 6 | B7 | Aufwendige Ausschreibungen | 160–960 (davon ohne Zuschlag 112–720) | 10–58 T€ | 14–91 T€ / 11–73 T€ | G 2 · E 1 · A 1. Menge ist Annahme (Ann.9) | nein (48–288 h) |
| 7 | B5 | Entsorger-Angebote von Hand | 360–750 | 22–45 T€ | 31–71 T€ / 24–57 T€ | G 3 · E 3 · A 1 | nein (108–225 h) |
| 8 | B11 | Mengenabgleich von Hand | 58–175 | 3,5–10,5 T€ | 5–17 T€ / 4–13 T€ | G 2 · E 0 · A 1 | nein |
| 9 | B6 | Fristen manuell überwacht (Schaden bisher: 1 Fall) | 8–20 (+ Laborkosten) | 1–5 T€ | – (Stunden klein) | G 2 · E 1 · A 2 | nein |
| 10 | E4 | B2G-Rückläufer (Teil von B8, nicht zusätzlich) | 64–96 | 2,6–5,8 T€ | 0 | G 4 · E 1 · A 2 | nein |
| 11 | E5 | Unterschriftsfahrten (ohne zweite Begehungen, die im Block B3/E1 stecken) | 18–72 | 1,1–4,3 T€ | 1,5–6,8 T€ / 1,2–5,5 T€ | G 1 · E 1 · A 1 | nein |

**Überschneidungen:** Block B3/E1/E5/E6 und B1 können sich berühren (Korrekturschleifen am Bericht, B1 → B3). Ob die 8 h je Bericht Korrekturschleifen enthalten, ist offen (Frage 2). Bis dahin **B1 und Block nicht addieren**: Obergrenze zusammen 3.472–5.656 h, Untergrenze nicht belegt. B4 steckt in W3, E4 in B8, E2 und E3 zählen als Wartezeit nicht mit (siehe Abschnitt 3).

**Datenqualität im Überblick:** Am besten gestützt ist der Block B3/E1/E5 (eine genannte Quote, BL 1C 1.3) und W3 (100 T€ genannt, CFO 2B 1.1, nachgerechnet). B1, B5, B7, A2 hängen an Mengen, die niemand genannt hat. B1 liegt nur vor dem Block, solange mehr als 184 Standardberichte pro Jahr anfallen (1.472 h ÷ 8 h). Die Untergrenze der Annahme (250) liegt knapp darüber.

## 2 Rechenblätter

Jede Zeile eines Blatts: Größe, Wert, Kennung, Quelle oder Rechenweg. **Fett** = Ergebniszeile.

### W1 – Kapazitätsengpass Projektleiter (Wirkung)
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Absagen oder Verschiebungen, Variante A | 1–2 pro Woche | G | GF 1C 1.3 |
| Variante A pro Jahr | 52–104 | E | 1–2 × 52 Wochen („jede Woche“, GF 1C 1.3) |
| Anteil an allen Anfragen, Variante B | 10–15 % | G | GF 1C 1.3 („ich schätze“) |
| Angebote pro Jahr | ~1.400 | G | CFO 2B 1.2 |
| Variante B pro Jahr | 140–210 | E | 10–15 % × 1.400. Anfragen ≥ Angebote, also Untergrenze. Das entspricht 3–4 pro Woche: Widerspruch zu Variante A, siehe [[Widersprüche & Datenlücken]] #5 |
| Anteil, der **nur** an Kapazität scheitert | 50–100 % | A | Ann.6 |
| Erfolgsquote, wenn angenommen | 50–70 % | G | GF 1B 1.2c (Neukunden etwa jede zweite, Bestandskunden > 70 %) |
| Ø Auftragswert | 1.500 € | G | CFO 1C 1.2. Gegenprobe: 1,515 Mio. € Projektumsatz ÷ 1.000 Aufträge (E). Der B2B-Katasterauftrag (GF 1C 1.3) war größer, Ø also eher niedrig |
| **Verlorener Umsatz, Variante A** | 20–109 T€ | E | 52 × 50 % × 50 % × 1.500 = 19,5 T€; 104 × 100 % × 70 % × 1.500 = 109 T€ |
| **Verlorener Umsatz, Variante B** | 53–221 T€ | E | 140 × 50 % × 50 % × 1.500 = 52,5 T€; 210 × 100 % × 70 % × 1.500 = 220,5 T€ |
| **Verlorener DB (80 %)** | 16–176 T€ | E | 19,5 T€ × 0,8 bis 220,5 T€ × 0,8 |
| Gegenprobe GF-Rechnung | > 120 T€ Mehrumsatz | G | GF 1C 1.1. Liegt in der Spanne; Abwehrangebote (30–50 % Aufschlag, CFO 2B 1.7), die doch angenommen werden, senken den Verlust, ihre Quote ist unbekannt |

Kostensicht: nicht bezifferbar, weil ein entgangener Auftrag keine interne Kostenposition ist. Weitere Verluste (verlorene B2B-Wunschkunden, Ausschreibungen mit Start in 2 statt 6 Wochen, F3; GF 1B 1.3b) sind nicht gezählt, weil keine Mengen genannt wurden.

### W2 – Sinkende Profitabilität (Wirkung, mit A6)
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Umsatz 2025 | 1,79 Mio. € | G | CFO 2B 1.6 |
| Umsatzrendite 2023 / 2025 | gut 14 % / rund 11 % | G | CFO 2B 1.5 |
| Personalkostenquote 2023 / 2025 | 50 % / 53 % | G | CFO 2B 1.5 |
| Jahresgewinn 2025 | ≈ 200 T€ | G | CFO 1A 1.1 (10 T€ = 5 %). Gegenprobe: 11 % × 1,79 Mio. = 197 T€ (E) |
| **Renditeverlust bei Umsatz 2025** | 54–63 T€ | E | 3–3,5 Punkte × 1,79 Mio. € (3,5 wegen „gut 14“) |
| **Mehrkosten Personal (A6)** | 54 T€ | E | 3 Punkte Quote × 1,79 Mio. € = 53,7 T€. Entspricht dem ganzen Renditeverlust: A6 ist damit rechnerisch so groß wie der ganze Renditeverlust; für F1, F2 oder W1 als zusätzliche Ursache bleibt rechnerisch kein Platz (Gleichzeitigkeit ist keine Ursache, nur eine Plausibilitätsprobe) |
| Personalkosten gesamt 2025 | ≈ 949 T€ | E | 53 % × 1,79 Mio. € |
| **PL-h, um 54 T€ DB zu verdienen** | 707–790 h | E | 53,7 T€ ÷ (95 × 0,8) bis ÷ (85 × 0,8) |

Warum die Personalkosten schneller steigen, wurde nicht erfragt (Frage 4, [[Widersprüche & Datenlücken]] Prüfung #5). Das Problemnetz belegt nur A6 → W2 (b); alle anderen Pfeile auf W2 sind abgeleitet.

### W3 – Gebundene Liquidität (Wirkung, mit B4 und E4)
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Gebundene Liquidität durch späte Rechnung | ~100 T€ dauerhaft | G | CFO 2B 1.1 (3–4 Wochen Verzug bei ~1,5 Mio. € Projektumsatz; **Zahlungsziel nicht enthalten**) |
| Verzug Rechnung nach Feldarbeit | 3–4 Wochen | G | CFO 2B 1.1, BL 1B 1.1b |
| Gegenprobe Kapital | 87–117 T€ | E | 1,515 Mio. € × 3 ÷ 52 bis × 4 ÷ 52. Bestätigt die 100 T€ |
| Zinssatz | 5–9 % | A | Ann.5 |
| **Zinskosten** | 5–9 T€/Jahr | E | 100 T€ × 5 % bis × 9 % |
| B2G-Umsatzanteil | 60 % | G | GF 1B 1.1a |
| B2G-Umsatz | ~1,07 Mio. € | E | 60 % × 1,79 Mio. € |
| B2G-Zahlungsdauer / interne Zielgrenze | 55–60 Tage / 30 Tage | G | CFO 1C 1.2 / Case Intro Folie 24 (siehe [[Kennzahlen & Finanzen]]) |
| **Zusätzliche Kapitalbindung B2G (nicht in den 100 T€)** | 74–88 T€ | E | 1,07 Mio. € × 25 ÷ 365 bis × 30 ÷ 365. Gilt nur, wenn die 55–60 Tage ab Rechnungsdatum laufen und das 30-Tage-Ziel der Maßstab ist; der vertragliche Zahlungstermin der B2G ist nicht bekannt (Frage 7) |
| **Zinskosten darauf** | 3,7–7,9 T€/Jahr | E | 74 T€ × 5 % bis 88 T€ × 9 % |

Kostensicht: nur Zinsen. Der Liquiditätsverlust selbst (kein Verlust, sondern Vorfinanzierung) ist nicht in der Rangliste. B4 (Rechnung hängt am liegenden Bericht) und E4 (Rückläufer) sind die belegten Ursachen (BL 1B 1.1b, CFO 2B 1.1); ihre Euro stehen **hier**, nicht noch einmal bei B4. F2 verursacht den B2G-Teil.

### B2 – PL-Zeit in Büro & Verwaltung (Rahmen)
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Jahresstunden aller PL | 14.720–16.560 h | A | Ann.1 |
| Büroanteil der PL | 40–50 % | G | GF 1C 1.1 („grob“, Schätzung, nicht gemessen; CFO 1C 1.3) |
| **Bürozeit gesamt** | 5.888–8.280 h | E | 14.720 × 40 %; 16.560 × 50 % |
| **Kostensicht** | 353–497 T€ | E | × 60 €/h |
| GF-Viertel der Bürozeit | 1.472–2.070 h | E | ¼ × Bürozeit (GF 1C 1.1: „ein Viertel sparen“) |
| **Viertel, Kapazitätssicht Umsatz** | 125–197 T€ | E | 1.472 × 85; 2.070 × 95 |
| **Viertel, Kapazitätssicht DB (80 %)** | 100–157 T€ | E | Umsatz × 0,8 |
| Gegenprobe: 1 PL-Jahr Umsatz | 125–140 T€ | E | 1.840 h × 80 % Auslastung (GF 1B 1.8a) × 85–95. Bestätigt GF „über 120.000 €“ (GF 1C 1.1) |
| Gegenprobe Weg Angebot bis Zahlung | 1.250–3.000 h | E | 2,5–3 h je kleinem Auftrag (G, CFO 1C 1.2) × 500–1.000 kleine Aufträge. Menge ist **A** (weit über die Hälfte Abrufe, GF 1B 1.2b). Enthält Verwaltung, überschneidet B8 und B7, **nicht addiert** |

Als Ganzes ist die Bürozeit nicht „Problem“: Bewertung, Beurteilung und Freigabe gehören dazu (BL 1A 1.2: 30 % „Kopf“). Der Rahmen zeigt nur, dass das Volumen groß genug ist, um B1, B3, B5, B7, B9 und E1 zu tragen. Bei Summen der Teile gilt: Sie dürfen den Rahmen nicht überschreiten. Das tun sie nicht (Untergrenzen zusammen rund 3.900 h, Obergrenzen rund 7.400 h, ohne B9).

### B1 – Bericht entsteht durch Abschreiben
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Einzelaufträge pro Jahr | ~1.000 | G | CFO 2B 1.2, GF 1B 1.2b |
| Anteil mit Standardbericht | 25–50 % | A | Ann.2 |
| Standardberichte pro Jahr | 250–500 | E | 1.000 × 25–50 % |
| Zeit je Standardbericht | gut 1 Arbeitstag | G | BL 1B 1.2; GF 2B 1.2 |
| in Stunden | 8 h | E | 1 Arbeitstag × 8 h (Ann.13); „gut“ also Untergrenze. Prüfzeit der Freigabe nicht enthalten |
| Regelarbeit am Standardbericht | 70 % | G | BL 1A 1.2 („Daumenwert“) |
| **Stunden pro Jahr** | 2.000–4.000 h | E | 250 × 8; 500 × 8 |
| **davon Regelarbeit** | 1.400–2.800 h | E | × 70 % |
| **Kostensicht** | 120–240 T€ | E | × 60 €/h |
| **Kapazitätssicht Umsatz / DB** | 170–380 T€ / 136–304 T€ | E | × 85–95; × 0,8 |
| **Mindestmenge für 400 h bei 30 %** | 167 Berichte | E | 400 ÷ (8 h × 30 %) |

Treiber: C4 und C2 → B1 (belegt, BL 1A 1.3, 1B 1.6b); B1 → B2 (belegt, BL 1B 1.2). Die Kosten der Ursachen C2, C4, C5 stecken in B1 und werden nicht einzeln gezählt.

### FB – Block Fehler, Korrekturschleifen, Behördenschleifen (B3, E1, E5, Zeitanteil E6)
Eine einzige genannte Quote deckt alle vier ab (BL 1C 1.3). **Nicht je Problem rechnen.**

| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Anteil PL-Zeit für Korrekturen **und** Behörden-Pingpong zusammen | ~10 % | G | BL 1C 1.3 („bestimmt 10 % unserer Projektleiterzeit“). Nicht nur Nachanalysen |
| Jahresstunden aller PL | 14.720–16.560 h | A | Ann.1 |
| **Stunden pro Jahr** | 1.472–1.656 h | E | × 10 % |
| **Kostensicht** | 88–99 T€ | E | × 60 €/h |
| **Kapazitätssicht Umsatz / DB** | 125–157 T€ / 100–126 T€ | E | × 85–95; × 0,8 |
| Teilgrößen (nicht addiert, nur zur Einordnung) | 1–3 h je Korrekturschleife Bericht; 3–4 h je zweite Begehung; 1 h Organisation je Nachanalyse | G | BL 1C 1.3 |
| Wartezeit je Schleife | 2–3 Wochen | G | BL 1B 1.1d. Warten ist keine Arbeitszeit, nicht gezählt (siehe E2) |
| Einzelnachweise pro Jahr | ~100 | G | BL 1B 1.8a |
| SBB-Nachforderungen: etwa jeder 5. Nachweis | ~20 pro Jahr | E | 100 ÷ 5 (G, BL 1B 1.8a) |
| Nicht weiterberechenbare Nachanalysen und Nachforderungen | 10–15 T€/Jahr | G | CFO 2B 1.1 (Labor- **und** Personalkosten) |
| **Direkte Kosten je SBB-Nachforderung** | 500–750 € | E | 10–15 T€ ÷ 20. Obergrenze, weil auch andere Behörden dabei sind |

Die 10–15 T€ enthalten Personalkosten, die schon in den 1.472–1.656 h stecken. Der Laboranteil ist nicht getrennt (Frage 2). Deshalb stehen sie **neben**, nicht in der Kostensumme. Das ist die geprüfte Regel: Die 10 % PL-Zeit umfassen alle Fehler und Behördenschleifen, nicht nur Nachanalysen (BL 1C 1.3).

### B5 – Entsorger-Angebote von Hand
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Projekte mit richtigem Abfallmanagement | 40–50 pro Jahr | G | BL 1B 1.8a |
| Fraktionen je Projekt | 6–10 | A | Ann.3 |
| Fraktionen pro Jahr | 240–500 | E | 40 × 6; 50 × 10 |
| Stunden für Angebotsanfrage, Beispielprojekt | 12 h für 8 Fraktionen | G | BL 1B 1.8b |
| Stunden je Fraktion | 1,5 h | E | 12 ÷ 8 |
| **Stunden pro Jahr** | 360–750 h | E | 240 × 1,5; 500 × 1,5 |
| **Kostensicht** | 22–45 T€ | E | × 60 €/h |
| **Kapazitätssicht Umsatz / DB** | 31–71 T€ / 24–57 T€ | E | × 85–95; × 0,8 |
| Treiber | 5–8 Anfragen je Fraktion, ca. 50 % Absagen bei gefährlichen Abfällen | G | BL 1B 1.3 |
| Zusätzlich Regelaufwand Entsorgungsnachweise (kein Fehler) | 333 h | E | 10 h für 3 Einzelnachweise (G, BL 1B 1.8b) = 3,3 h × 100 Nachweise (G, BL 1B 1.8a). Nur für Abschnitt 4, nicht in der Rangliste |

Übernommen aus [[Kandidaten Einsatzbereiche]] und nachgerechnet, siehe Abschnitt 6. Die Euro des Abfallmanagements (F1) überschneiden sich mit diesem Blatt.

### B7 – Aufwendige Ausschreibungen
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Aufwand je Ausschreibungsangebot | 2–3 Tage | G | GF 1B 1.2c, CFO 2B 1.8 |
| in Stunden | 16–24 h | E | × 8 h (Ann.13) |
| Ausschreibungsangebote pro Jahr | 10–40 | A | Ann.9 |
| Erfolgsquote | 25–30 % | G | GF 1B 1.2c |
| **Stunden pro Jahr** | 160–960 h | E | 10 × 16; 40 × 24 |
| **davon ohne Zuschlag** | 112–720 h | E | 70–75 % (= 1 − Erfolgsquote) |
| **Kostensicht** | 10–58 T€ | E | × 60 €/h (Satz A: wer kalkuliert, ist offen, CFO 2B 1.7) |
| **Kapazitätssicht Umsatz / DB** | 14–91 T€ / 11–73 T€ | E | × 85–95; × 0,8 |

Ausschreibungsformalien der Verwaltung (4 h/Woche) stecken in B8.

### B8 – Routinelast Verwaltung
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Ausgangsrechnungen und Forderungen | 10 h/Woche | G | CFO 1A 1.2 |
| Eingangsrechnungen | 5 h/Woche | G | CFO 1A 1.2 |
| Lehrgangsverwaltung | 8 h/Woche | G | CFO 1A 1.2 |
| Ausschreibungsformalien | 4 h/Woche | G | CFO 1A 1.2 |
| Personal und vorbereitende Buchhaltung | 6 h/Woche | G | CFO 1A 1.2 |
| Summe | 33 h/Woche | E | 10 + 5 + 8 + 4 + 6 (stimmt mit Problemnetz B8 überein) |
| Arbeitswochen | 46 | A | Ann.1 |
| **Stunden pro Jahr** | 1.518 h | E | 33 × 46 |
| Interner Satz | 40–60 €/h | A | Ann.4 |
| **Kostensicht** | 61–91 T€ | E | 1.518 × 40; 1.518 × 60 |
| Gegenprobe CFO | Hälfte ≈ „rund 30.000 €“ | G | CFO 1A 1.2. Nachgerechnet: 759 h × 40 € = 30,4 T€ (E) ✓ |
| **Kapazitätssicht** | 0 | E | Verwaltungsstunden bringen keinen Auftrag (GF 1A 1.4); CFO: „der größere Hebel liegt bei den Projektleitern“ (CFO 1A 1.2) |

### A3 – Wissen und Freigaben an wenigen Köpfen (mit C3)
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Rückfragen an Blanco | ~10 pro Tag | G | BL 1B 1.7b („bestimmt zehnmal“) |
| Arbeitstage | 230 | A | Ann.7 |
| Rückfragen pro Jahr | 2.300 | E | 10 × 230 |
| Zeit je Rückfrage | 5–10 min | A | Ann.7 |
| Antwortende Seite | 192–383 h | E | 2.300 × 5 min; × 10 min |
| **Stunden pro Jahr, beide Seiten** | 383–767 h | E | Fragende Seite gleich lang wie antwortende |
| Satz | 60 €/h | A | Satz des Fachkoordinators nicht genannt, PL-Satz als Näherung (Ann.4) |
| **Kostensicht** | 23–46 T€ | E | × 60 €/h |
| **Kapazitätssicht Umsatz / DB** | 33–73 T€ / 26–58 T€ | E | × 85–95; × 0,8. Blanco führt auch eigene Projekte (GF 1B 1.8a) |
| Nicht erfasst | Vorschriften-Recherche („Schnitzeljagd“, GF 1C 1.2), Ausfall von Blanco oder des Abfall-Kollegen über 2 Wochen (BL 1B 1.7a) | G | keine Zeitangabe in den Volltexten |

Überschneidung: Ein Teil der Rückfragen kommt von neuen PL (A2 → A3, abgeleitet). Die Zeit steht nur hier, nicht noch einmal bei A2, soweit Mentoring betroffen ist.

### A2 – Lange Einarbeitung neuer PL
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Teilweise produktiv nach | 3–6 Monaten | G | GF 1B 1.4b |
| Voll selbstständig nach | 1,5–2 Jahren | G | GF 1B 1.4b |
| Stelle unbesetzt | ≥ 6 Monate | G | GF 1B 1.4a |
| Zielgröße Personal in 5 Jahren | 22–25 (heute 17–18) | G | GF 1B 1.5a; Widersprüche #1 |
| Neueinstellungen pro Jahr aus dem Ziel | 0,8–1,6 | E | (22 − 18) ÷ 5; (25 − 17) ÷ 5. Alle Rollen, ohne Ersatz |
| Neue PL pro Jahr | 1–2 | A | Ann.8 |
| Verlust Monate 0–6 / Monate 6–24 | 40–60 % / 10–30 % | A | Ann.8 |
| Verlorene PL-Jahre je Neuem | 0,33–0,75 | E | 0,5 × 0,4 + 1,25 × 0,1; 0,5 × 0,6 + 1,5 × 0,3 |
| Stunden je Neuem | 598–1.380 h | E | × 1.840 h |
| **Stunden pro Jahr** | 598–2.760 h | E | 1 Neuer × Untergrenze; 2 Neue × Obergrenze |
| **Kostensicht** | 36–166 T€ | E | × 60 €/h |
| **Kapazitätssicht Umsatz / DB** | 51–262 T€ / 41–210 T€ | E | × 85–95; × 0,8 |
| Nicht erfasst | Zeit der Erfahrenen für die Einarbeitung („verlieren Zeit“, GF 1B 1.4b) | G | keine Zahl genannt |

**Fast nur Annahmen.** Das Ergebnis zeigt eine Größenordnung, keinen Wert. Vor jeder Verwendung im Business Case müssen Zahl der Neueinstellungen und Produktivitätsverlauf erfragt werden (Frage 5).

### E4 – B2G-Rückläufer (Teil von B8)
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Ausgangsrechnungen pro Jahr | ~1.600 | G | CFO 1A 1.2, 2B 1.2 |
| Anteil B2G | 40–60 % | A | Ann.10 |
| Rückläuferquote | jede 10. B2G-Rechnung | G | CFO 2B 1.1 |
| Rückläufer pro Jahr | 64–96 | E | 1.600 × 40–60 % × 10 % |
| Intern je Fall | 1 h | G | CFO 2B 1.1 |
| **Stunden pro Jahr** | 64–96 h | E | Anzahl × 1 h |
| Satz | 40–60 €/h | A | Ann.4 |
| **Kostensicht** | 2,6–5,8 T€ | E | 64 × 40; 96 × 60 |
| **Kapazitätssicht** | 0 | E | Verwaltungsstunden; wer den Fall bearbeitet, ist offen (Frage 7) |
| Verzug je Fall | 3–4 Wochen | G | CFO 2B 1.1 |
| **Zinskosten auf den Verzug** | < 1 T€ | E | 96 Fälle × ~1.120 € (E: 1,79 Mio. ÷ 1.600) × 4 ÷ 52 ≈ 8 T€ gebunden × 9 % |

### B6 – Fristen manuell überwacht
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Bekannte Fristüberschreitungen | 1 Fall im letzten Jahr | G | BL 1B 1.6a (Analyse zwei Wochen vor der Entsorgung abgelaufen) |
| Laborkosten je Probe | ~117 € | E | 3.500 € ÷ 30 Proben (G, BL 1B 1.8b) |
| Proben neu beproben | 5–30 | A | Ann.14 |
| Stunden je Fall | 8–20 h | A | Ann.14 |
| **Kosten je Fall** | 1,1–4,7 T€ | E | 5 × 117 + 8 × 60; 30 × 117 + 20 × 60 |
| Zeitaufwand der Excel-/Outlook-Überwachung je PL | nicht genannt | G | BL 1B 1.6a: „jeder PL hat seine Excel-Liste“ |

Mehr als ein Fall wurde nicht genannt. Wie oft der Fall ohne Schaden knapp verhindert wird, ist unbekannt.

### B11 – Mengenabgleich von Hand
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Begleitscheine pro Jahr | ~700 | G | BL 1B 1.8a |
| Abweichung Waage gegen Schätzung | 10–20 % „normal“ | G | BL 1B 1.4b |
| Zeit je Begleitschein | 5–15 min | A | Ann.11 |
| **Stunden pro Jahr** | 58–175 h | E | 700 × 5 min; 700 × 15 min |
| **Kostensicht** | 3,5–10,5 T€ | E | × 60 €/h |
| **Kapazitätssicht Umsatz / DB** | 5–17 T€ / 4–13 T€ | E | × 85–95; × 0,8 |

Mengenerhöhungen mit neuem SBB-Verfahren zählen im Block FB.

### E5 – Unterschriftsfahrten
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Reine Unterschriftsfahrten | 1–2 pro Monat | G | BL 1B 1.5 |
| Fahrten pro Jahr | 12–24 | E | × 12 Monate |
| Dauer je Fahrt | 1,5–3 h | A | Ann.12 |
| **Stunden pro Jahr** | 18–72 h | E | 12 × 1,5; 24 × 3 |
| **Kostensicht** | 1,1–4,3 T€ | E | × 60 €/h |
| **Kapazitätssicht Umsatz / DB** | 1,5–6,8 T€ / 1,2–5,5 T€ | E | × 85–95; × 0,8 |

Zweite Begehungen wegen fehlender Kundeninfos (E5 laut Problemnetz) stecken im Block FB.

## 3 Nicht bezifferbar (mit Grund)

| ID | Problem | Grund |
|---|---|---|
| A1 | Fachkräftemangel PL | Wirkung steckt in W1 (verlorene Aufträge) und A2. Kosten der Suche, offene Stellen und Zahl der offenen PL-Stellen sind nicht genannt (GF 1B 1.4a). |
| A4 | Schatten-KI & WhatsApp | Risiko (veralteter Grenzwert, Datenschutz), keine Zeit- oder Eurowirkung genannt (GF 1B 1.7a, BL 1B 1.7b). |
| A6 | Personalkosten steigen schneller als Umsatz | Ursache der W2-Größe, dort mit 54 T€ erfasst. Warum sie steigen, wurde nicht erfragt. |
| B4 | Rechnung hängt am liegenden Bericht | Euro stecken in W3 (100 T€ Kapital, 5–9 T€ Zinsen). Aktive Zeit der Schlussrechnung nur 2 h je Projekt (BL 1B 1.1b). |
| B9 | Unbezahlter Erklärungsaufwand | Je Privatauftrag: 600–800 € Auftragswert bei ~10 h (G, CFO 2B 1.8, GF 1C 1.2), also 60–80 €/h gegen 60 €/h Kosten: Kostensicht ≈ 0 bis 200 €, Abstand zum Verrechnungswert 850–950 € = 50–350 € je Fall (E). **Zahl der Privataufträge und der Erklärzeit bei Architekten fehlt** (Frage 9). |
| B10 | Keine Prüf-Checkliste | Ursache von B3, steckt im Block FB. |
| C1 | Keine Projekt-Zeiterfassung | Ursache, die Folgen sind D1 und D2. Eine Euro-Wirkung ist nicht belegt. |
| C2, C4, C5 | Medienbrüche, Datenformate, Schnittstellen | Ursachen von B1, Kosten stecken dort. Kosten einer bauAV-Schnittstelle: unbekannt (CFO 2B 1.3a). |
| C3 | Keine Wissensbasis | Rückfragezeit in A3; Recherchezeit nie genannt. |
| D1, D2, D4 | Keine Nachkalkulation, Pauschalen geschätzt, keine Kapazitätsplanung | Wirkung wäre die Differenz Ist-Stunden gegen Pauschale. Ist-Stunden gibt es nicht (CFO 1C 1.3). |
| D3 | Alles hängt am Geschäftsführer | Keine Zeit- oder Eurowirkung genannt (GF 1B 1.5a, BL 1B 1.7a). |
| D5 | Veraltete Rahmenvertragspreise | Rahmenvertragsumsatz ≈ 716 T€ (40 % × 1,79 Mio. €, E; GF 1B 1.2b). **Je 1 % Preisrückstand ≈ 7 T€ DB-Verlust** (E). Wie groß der Rückstand ist, wurde nicht genannt (Frage 8). |
| E2 | Warte- und Schleifenzeiten | „10 % Arbeit, 90 % Warten“ (BL 1B 1.1b) ist Wartezeit, keine PL-Zeit. Euro nur über Containermiete (BL 1C 1.2), Satz und Dauer fehlen (Frage 10). |
| E3 | Bauzeitverzögerungen | „Eher Regel als Ausnahme“ (GF 1B 1.1b), Zahl der Pauschalprojekte und der Mehrstunden nicht genannt. |
| E6 | Fehlwürfe auf der Baustelle | 1.000–3.000 € je Fall bei „fast jeder größeren Baustelle, meistens mehrmals“ (G, BL 1B 1.4a). Rechnerisch 40–150 Fälle (40–50 Projekte, 1–3 Fälle, A) = 40–450 T€ Gesamtschaden. **Wer zahlt, ist offen:** Entsorgungskosten trägt der Bauherr (BL 1B 1.8b). Ob es Schadinsky trifft, nur über Nachanalysen (stecken in 10–15 T€). Nicht gerankt. |
| F1 | Unwirtschaftliche Leistungen | Symptom aus B5, B9, D2, D5, E1, E2, E3. Abfallmanagement: 145 T€ Umsatz × 1–9 % DB = 1,5–13 T€ (E; CFO 2B 1.6). Euro-Lücke gegen eine Zielmarge wäre eine Annahme, nicht gerechnet. Überschneidet die Blätter B5 und FB. |
| F2 | B2G: viel Volumen, wenig Marge | Strukturmerkmal: 60 % des Umsatzes (1,07 Mio. €) bei 20–25 % DB = 215–269 T€ (E). Keine Ineffizienz, die sich beziffern lässt. Zahlungsdauer in W3. |
| F3 | Nachteil gegenüber großen Büros | Verlorene Ausschreibungen wegen Start in 6 statt 2 Wochen (GF 1B 1.3b): keine Zahl. Teil von W1. |

## 4 Abgleich mit den Hürden der CFO

Maßstab ([[Leitplanken für KI-Agenten]] Abschnitt 5, CFO 2B 1.5): **≥ 30 % weniger Bearbeitungszeit** im Pilotprozess und hochgerechnet **≥ 400 freigesetzte PL-Stunden/Jahr**. Daraus folgt: Ein Prozess muss **≥ 1.333 PL-h/Jahr** umfassen, damit 30 % davon 400 h ergeben (400 ÷ 0,3 = 1.333, E). 400 PL-h entsprechen 27–30 T€ DB (400 × 85–95 × 0,8, E), das deckt laut CFO die laufenden Kosten (CFO 2B 1.5). Die Tabelle sagt nur, ob die Größe reicht, **nicht**, ob irgendetwas 30 % schafft.

| Problem | Prozessvolumen PL-h/Jahr | 30 % davon | ≥ 400 h? | Bemerkung |
|---|---|---|---|---|
| B1 Standardberichte | 2.000–4.000 | 600–1.200 | **ja** | Hängt an Berichtsmenge. Ab 167 Berichten/Jahr reicht es (Ann.2: 250–500) |
| Block B3/E1/E5/E6 | 1.472–1.656 | 442–497 | **ja, knapp** | Nur wenn ≥ 30 % der Fehler- und Schleifenzeit vermeidbar sind. Wartezeit der Behörden zählt nicht. Eine einzige G-Quote (BL 1C 1.3), die Schätzung eines Einzelnen |
| A2 Einarbeitung | 598–2.760 | 179–828 | unklar | Fast nur Annahmen |
| B8 Verwaltung | 1.518 | 455 | **nein** | Formal über 400 h, aber Verwaltungsstunden, keine PL-Stunden. In der CFO-Logik zählen sie nicht (CFO 1A 1.2, GF 1A 1.4) |
| A3 Rückfragen | 383–767 | 115–230 | nein | |
| B7 Ausschreibungen | 160–960 | 48–288 | nein | Selbst die Obergrenze reicht nicht |
| B5 Entsorger-Angebote | 360–750 | 108–225 | nein | |
| Bereich Entsorgung (B5 + Regelaufwand Nachweise + B11) | 751–1.258 | 225–377 | nein | Nachgerechnet gegen [[Kandidaten Einsatzbereiche]] (K2: 240–280 h), Ergebnis gleich |
| B11, B6, E4, E5 | je unter 175 | unter 53 | nein | |
| W1 (Wirkung) | – | – | unklar | Kapazitätssicht 16–176 T€ DB; 27–30 T€ DB (= 400 h) liegen in der Spanne |

**Einordnung zum Ausgleich von W2:** 400 h bringen 27–30 T€ DB, der Renditeverlust beträgt 54–63 T€. 400 h gleichen also **etwa die Hälfte** aus. Für den ganzen Verlust bräuchte es 707–790 zusätzlich verrechnete PL-h (Blatt W2).

**Zwei Bereiche tragen die Schwelle rechnerisch, beide mit großer Unsicherheit:** die Berichtsarbeit (B1) und der Fehler-/Schleifenblock. Der Entsorgungsbereich allein verfehlt sie in allen Varianten. Das ist eine Größenordnung, keine Empfehlung für ein Szenario. Eine **Gesamtsicht** B1 + Block ist wegen möglicher Überschneidung (Korrekturschleifen am Bericht) nicht zulässig (siehe Abschnitt 1b).

## 5 Fehlende Mengen → Fragen

Höchstens 10, nach Hebel auf die Rangliste sortiert. Die Fragerunden sind auf höchstens 15 Fragen insgesamt begrenzt (CLAUDE.md); die Fragen hier sind Vorschläge für Iteration 2, nicht eingereicht. Bestehende Lücken in [[Widersprüche & Datenlücken]] sind teils dieselben (Anzahl Standardberichte, Ablehnungen, Abfallfraktionen, Bürozeit).

| Nr. | Adressat | Frage | Hebel |
|---|---|---|---|
| 1 | CFO (bauAV), BL | Wie viele **Berichte pro Jahr** schreiben die PL (Kurzberichte, Standardgutachten, Kataster), und wie viele davon sind Standardfälle aus Rahmenverträgen? Wie viele Stunden braucht ein Standardbericht im Schnitt, einschließlich Prüfung durch Sie? | B1 (Faktor 2 zwischen Unter- und Obergrenze, bestimmt die 400-h-Hürde), Ann.2 |
| 2 | BL | Wie verteilt sich die Zeit für Fehler und Behörden (10 %, BL 1C 1.3) auf Berichtskorrekturen, zweite Begehungen, Nachanalysen und SBB-Schleifen? Wie viele Korrekturschleifen entstehen pro 10 Berichte? Sind sie in den „gut einen Arbeitstag“ je Bericht enthalten? Wie hoch sind die Laborkosten je Nachanalyse? | Block FB (Doppelzählung mit B1, Trennung der 10–15 T€), Ann.7 |
| 3 | GF | Wie viele Anfragen haben Sie in den letzten 3 Monaten abgelehnt oder verschoben, und bei wie vielen war **allein** die Kapazität der Grund? Wie viel Umsatz hätten sie gebracht? Was ist richtig: „1–2 Absagen pro Woche“ oder „10–15 % aller Anfragen“? | W1 (Spanne 20–220 T€ → eingrenzbar), Widerspruch #5, Ann.6 |
| 4 | CFO | Wie viele PL gibt es in Vollzeitäquivalenten, wie viele Stunden im Jahr sind je PL tatsächlich verfügbar, und wie hoch war die **tatsächliche** verrechenbare Auslastung 2025? Warum steigen die Personalkosten schneller als der Umsatz (Tarif, Neueinstellungen, Einarbeitung)? | Ann.1 (alle PL-Stunden), A6 → W2 |
| 5 | GF | Wie viele neue PL haben Sie in den letzten 3 Jahren eingestellt und wie viele sind gegangen? Wie viele Stunden Betreuung bekommt ein Neuer von den Erfahrenen? | A2 (Faktor 4 Unsicherheit), Ann.8 |
| 6 | BL, CFO | Wie viele **Abfallfraktionen** und Begleitscheine gab es 2025 (bauAV)? Wie lange dauert der Mengenabgleich je Nachweis? Wie viele Analysen sind in den letzten 3 Jahren abgelaufen? | B5, B11, B6, Ann.3, Ann.11, Ann.14 |
| 7 | CFO | Welcher Zinssatz gilt für Ihren Kontokorrent? Welche Zahlungsziele stehen in den B2G-Verträgen, und laufen die 55–60 Tage ab Rechnungsdatum? Wie viele der 1.600 Rechnungen gehen an B2G, und wer bearbeitet einen Rückläufer? | W3, E4, Ann.4, Ann.5, Ann.10 |
| 8 | CFO | Für welchen Umsatzanteil der Rahmenverträge gelten Preise, die älter als 2 Jahre sind, und um wie viel liegen sie unter dem heutigen Kostensatz? | D5 (je 1 % ≈ 7 T€ DB) |
| 9 | GF | Wie viele Ausschreibungsangebote und wie viele Privatkunden-Aufträge fallen pro Jahr an? Wie viele Stunden kosten Erklärungen bei Architekten? | B7, B9, Ann.9 |
| 10 | BL | Wie oft und wie lange fährt jemand allein für eine Unterschrift (einfache Fahrt oder hin und zurück)? Was kostet die Containermiete pro Tag, und wie viele Fehlwürfe pro Jahr trägt Schadinsky selbst, nicht der Bauherr? | E5, E2, E6, Ann.12 |

Die zehn Fragen sind **nicht** in [[Widersprüche & Datenlücken]] eingetragen, weil für diesen Auftrag nur diese Datei geändert wird. Ein Abgleich dorthin ist ein eigener Schritt.

## 6 Abweichungen und Überschneidungen

### Gegenüber bestehenden Rechnungen im Vault
| Quelle | Aussage dort | Nachgerechnet | Abweichung |
|---|---|---|---|
| [[Kandidaten Einsatzbereiche]], K1 | Für 400 h braucht es ≥ 100 Standardberichte (8 h, Ersparnis 4 h) | Rechnung stimmt, beruht aber auf 50 % Ersparnis (GF 2B 1.2). Mit dem CFO-Kriterium 30 % sind es **≥ 167 Berichte** (400 ÷ 2,4 h) | Ja: Schwelle liegt höher. Die Menge selbst bleibt unbekannt |
| [[Kandidaten Einsatzbereiche]], K2 | 800–930 h, 30 % ≈ 240–280 h, unter 400 h | 810–930 h bei 320–400 Fraktionen; 30 % = 243–279 ✓. Mit 240–500 Fraktionen (Ann.3) 693–1.083 h, 30 % = 208–325 h | Keine. Ergebnis „unter 400 h“ gilt in jeder Variante |
| [[Personal & Kapazität]]: GF-Rechnung ¼ der Bürozeit ≈ 1 PL > 120 T€ | 1 PL-Jahr = 125–140 T€ Umsatz (1.840 h × 80 % × 85–95); ¼ der Bürozeit = 1.472–2.070 h = 125–197 T€ | Bestätigt als Umsatz. **Als DB nur 100–157 T€.** Gilt nur, wenn die Stunden in Aufträge fließen (CFO 2B 1.5) |
| [[Widersprüche & Datenlücken]]: 400 h × 85–95 × 80 % ≈ 27–30 T€ | 27,2–30,4 T€ ✓ | Keine |
| [[Widersprüche & Datenlücken]]: interne Kontrolle 5 % eines PL ≈ 88 h × 60 € = 5 T€ | 88 h entsprechen 1.760 h/Jahr; hier 1.840 h → 92 h ≈ 5,5 T€ | Gering (±5 %), keine Folge |
| [[Widersprüche & Datenlücken]] #5: 10–15 % von ~1.400 Angeboten = 3–4 pro Woche | 140–210 pro Jahr = 2,7–4,6 pro Woche ✓ | Keine; beide Varianten stehen oben als Spanne |
| [[Kennzahlen & Finanzen]]: Gewinn 2025 ≈ 200 T€ | 11 % × 1,79 Mio. € = 197 T€ ✓ | Keine |
| CFO 2B 1.1: 100 T€ gebunden | 1,515 Mio. € × 3–4 ÷ 52 = 87–117 T€ ✓ | Keine |
| Problemnetz Befund 3 / BL 1C 1.3: 10 % PL-Zeit für alle Fehler und Behördenschleifen | übernommen als **ein** Block FB | Keine; die Regel „nicht doppelt zählen“ ist umgesetzt |

### Überschneidungen (nicht addieren)
- B2 ist der Rahmen für B1, B3, B5, B7, B9, E1. Die Teile zusammen liegen innerhalb von 5.888–8.280 h.
- Block FB ersetzt B3, E1, E5 (zweite Begehung) und den Zeitanteil von E6 einzeln. Die 10–15 T€ (E1) enthalten Personalkosten daraus.
- B1 und Block FB können sich überschneiden (Bericht → Fehler, belegt BL 1A 1.4); offen (Frage 2).
- E4 ist Teil von B8. B4 und E4 verursachen W3; die Euro stehen nur bei W3.
- A2 und A3 überschneiden sich beim Mentoring der Neuen.
- W1, W2, W3 sind Folgen und stehen **nicht** in einer Summe mit den Ursachen. F1, F2 stehen nicht in der Rangliste, ihre Euro stecken in B5, B7, B9, D5, E1.
