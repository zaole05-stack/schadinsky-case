---
typ: analyse
status: in-arbeit
verantwortlich: quantifizierer
tags: [analyse, quantifizierung, business-case, probleme, cluster]
stand: 2026-11-24
---

# Problemkosten

Was kostet jedes Problem aus dem [[Problemnetz]] heute? Diese Notiz beziffert den **Ist-Zustand** und schlägt keine Lösung vor. Sie ergänzt das Register [[Schwachstellen]] (dort ist die Tabelle noch leer; die Problem-IDs stammen deshalb aus dem Problemnetz). Sie zahlt auf Auftragsschritt 2 (Szenario begründet wählen) ein und ist der Grundstock für den Business Case in Schritt 3.

> [!warning] Lesehilfe
> - **Gemessen ist nichts.** Es gibt keine Projekt-Zeiterfassung (CFO 1C 1.3, 2B 1.2). Alle Stunden sind Hochrechnungen aus Schätzungen. Die Bürozeit ist „nicht gemessen“, nicht „nicht messbar“ (CFO 1C 1.3). Projektzeiten gibt es nur bei Stundenaufträgen; bei Pauschalen schätzen die PL (CFO 1C 1.3).
> - **Kennung:** **G** = genannt (mit Interview-Code) · **E** = errechnet (Rechenweg steht daneben) · **A** = Annahme (siehe Abschnitt 0, jede mit Begründung und Spanne). Ein Ergebnis ist höchstens so gut wie seine schwächste A-Zahl.
> - **Zwei Sichten, nie vermischt.** *Kostensicht* = interne Personalkosten (PL 60 €/h). *Kapazitätssicht* = Stunden, die für Aufträge frei würden, zum Verrechnungssatz (85–95 €/h) als Umsatz und als Deckungsbeitrag (DB 80 %). Die Kapazitätssicht gilt nur, wenn die Stunden **nachweislich in zusätzlichen Aufträgen** landen (CFO 1A 1.4, 2B 1.5). Verwaltungsstunden der Assistenz bringen keinen Auftrag (GF 1A 1.4), dort steht in der Kapazitätssicht 0.
> - **Keine Doppelzählung.** Die rund 10 % PL-Zeit für Fehler und Behördenschleifen (BL 1C 1.3) sind **ein** Block FB für B3, E1, E5 und den Zeitanteil von E6. Seit 24.11. ist der Block aufgeteilt in **B3a Berichtsfehler**, **B3b + E1** (Laborauftragsfehler und Behördenschleifen) und einen **Rest** (zweite Begehungen, Kundeninfos, Fehlwürfe). Die Anteile sind Annahmen (Ann.15, Ann.16), die drei Teile ergeben zusammen genau den Block. Die Bürozeit B2 ist der **Rahmen**, in dem B1, B3, B5, B7 u. a. stecken, und wird nicht zu ihnen addiert.
> - **Ersparnissatz:** Alle Schwellen in dieser Notiz rechnen mit dem **CFO-Mindestwert 30 %** (CFO 2B 1.5). Andere Sätze in anderen Notizen (50 %, 51,25 %) siehe Abschnitt 4b.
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
| Ann.15 | Anteil **B3a Berichtsfehler** am Block FB | 20–40 % | BL 1C 1.3 nennt sieben Fehlerarten plus „Behörden-Pingpong“. Zwei davon sind Berichtsfehler (Probennummern/Räume, Copy-and-paste), also 2 von 8 = 25 % nach Anzahl. Einheitenfehler gehören auch dazu (BL 1A 1.4), deshalb bis 40 %. Anzahl ist kein Gewicht: Eine Berichtsschleife kostet 1–3 h, eine zweite Begehung 3–4 h (BL 1C 1.3) | Frage 2 |
| Ann.16 | Anteil **B3b + E1** (Laborauftragsfehler, Deklaration, Mengen, Behördenschleifen) am Block FB | 20–50 % | Nach Anzahl 4 von 8 = 50 % (fehlende Parameter, Mengenangaben, Deklarationsanalysen, Behörden-Pingpong; BL 1C 1.3). **Rechenszenario, kein belegter Anteil.** Die Anzahl genannter Fehlerarten begründet keine Stundenanteile, und die Fehlerarten können denselben Fall beschreiben. Hinweis ohne Begrenzungswirkung: Bei 50 % entfielen auf die ~20 SBB-Nachforderungen (BL 1B 1.8a) rund 37–41 h je Fall, das Dachpappe-Beispiel kostet „vielleicht drei Tage“ (BL 2B 1.1); die SBB-Fälle erfassen aber nicht alle Entsorger- und Laborschleifen. Die 10–15 T€ (CFO 2B 1.1) betreffen nur nicht weiterberechenbare Kosten und begrenzen den Anteil nicht. Untergrenze 20 % gesetzt | Frage 2 |
| Ann.17 | Prüf- und Freigabezeit (Vier-Augen) je Standardbericht heute | 1–1,5 h | 3 h Prüfung und Freigabe beim 24-WE-Gutachten mit 24 h Schreibzeit (BL 1B 1.1b, 1B 1.8b) = 12,5 %, auf 8 h übertragen = 1 h. Obergrenze 1,5 h = Platzhalter L3 in [[Annahmen & Basiswerte]] | 1B R3 3.1 (Fragerunde 3) |

Der **Rest** des Blocks FB (zweite Begehungen, fehlende Kundeninfos, Zeitanteil der Fehlwürfe) ist keine eigene Annahme. Er ergibt sich als 100 % − Ann.15 − Ann.16 = **10–60 %**.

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
| 3 | B8 | Routinelast Verwaltung (Assistenz, Prokuristin; enthält E4) | 1.518 Verwaltungs-h | 61–91 T€ | 0 (keine PL-Stunden, GF 1A 1.4) | G 6 · E 1 · A 2 | nein (formal 455 h, aber keine PL-Stunden) |
| 4 | A3 (+ C3) | Wissen an wenigen Köpfen („Matteo, kurze Frage …“; Rückfragen, ohne Freigaben) | 383–767 | 23–46 T€ | 33–73 T€ / 26–58 T€ | G 2 · E 2 · A 3 | nein (115–230 h) |
| 5 | B7 | Aufwendige Ausschreibungen | 160–960 (davon ohne Zuschlag 112–720) | 10–58 T€ | 14–91 T€ / 11–73 T€ | G 2 · E 1 · A 1. Menge ist Annahme (Ann.9) | nein (48–288 h) |
| 6 | B3b + E1 | Laborauftragsfehler und Behördenschleifen (Teil des Blocks FB) | 294–828 | 18–50 T€. Direkte Kosten daneben 10–15 T€ (E1), **nicht addierbar**, enthalten teils Personal | 25–79 T€ / 20–63 T€ | G 4 · E 1 · A 2. **Anteil ist Annahme** (Ann.16) | nein allein (88–248 h); im Cluster Entsorgung siehe 4a |
| 7 | B5 | Entsorger-Angebote von Hand | 360–750 | 22–45 T€ | 31–71 T€ / 24–57 T€ | G 3 · E 3 · A 1 | nein (108–225 h) |
| 8 | B3a | Berichtsfehler: Probennummern, Copy-and-paste, Einheiten (Teil des Blocks FB) | 294–662 | 18–40 T€ | 25–63 T€ / 20–50 T€ | G 4 · E 1 · A 2. **Anteil ist Annahme** (Ann.15) | nein allein (88–199 h); im Cluster a siehe 4a |
| 9 | B11 | Mengenabgleich von Hand | 58–175 | 3,5–10,5 T€ | 5–17 T€ / 4–13 T€ | G 2 · E 0 · A 1 | nein |
| 10 | B6 | Fristen manuell überwacht (Schaden bisher: 1 Fall) | 8–20 (+ Laborkosten) | 1–5 T€ | – (Stunden klein) | G 2 · E 1 · A 2 | nein |
| 11 | E4 | B2G-Rückläufer (Teil von B8, nicht zusätzlich) | 64–96 | 2,6–5,8 T€ | 0 | G 4 · E 1 · A 2 | nein |
| 12 | E5 | Unterschriftsfahrten (ohne zweite Begehungen, die im Rest des Blocks FB stecken) | 18–72 | 1,1–4,3 T€ | 1,5–6,8 T€ / 1,2–5,5 T€ | G 1 · E 1 · A 1 | nein |
| (Rest) | E5 + E6 (Zeitanteil) | Rest des Blocks FB: zweite Begehungen, fehlende Kundeninfos, Fehlwürfe. Keinem Cluster zugeordnet | 147–994 | 9–60 T€ | – | Rest aus Ann.15/16 | nicht gerankt |

**Block FB als Ganzes** (Summe aus B3a, B3b + E1 und Rest, unverändert): 1.472–1.656 h, 88–99 T€ Kostensicht, 30 % = 442–497 h. Die Summe ist durch BL 1C 1.3 gestützt. Die Aufteilung ist es nicht.

**Überschneidungen:** B3a und B1 können sich berühren (Korrekturschleifen am Bericht, B1 → B3a). Ob die 8 h je Bericht Korrekturschleifen enthalten, ist offen (Frage 2). Deshalb zählt B3a in der Untergrenze des Clusters a nicht mit (Abschnitt 4a). B6 steckt mit seinen Nacharbeitsstunden im Anteil B3b + E1 und wird im Cluster nicht addiert. B4 steckt in W3, E4 in B8, E2 und E3 zählen als Wartezeit nicht mit (siehe Abschnitt 3).

**Datenqualität im Überblick:** Am besten gestützt ist der Block FB als Ganzes (eine genannte Quote, BL 1C 1.3) und W3 (100 T€ genannt, CFO 2B 1.1, nachgerechnet). Die Aufteilung des Blocks auf B3a und B3b + E1 beruht auf Annahmen (Ann.15, Ann.16). B1, B5, B7, A2 hängen an Mengen, die niemand genannt hat.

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

#### Aufteilung des Blocks FB (seit 24.11.2026, nach [[Ursachen-Cluster]])
Die Aufteilung ist **nicht belegt**. BL 1C 1.3 nennt eine Quote für alles zusammen. Die Teile beruhen auf Ann.15 und Ann.16, der Rest ergibt sich. Die drei Teile ergeben zusammen immer den Block, nie mehr.

**Zuordnung der Fehlerarten aus BL 1C 1.3** (G, wörtliche Liste):
| Fehlerart (BL 1C 1.3) | Teil | Cluster |
|---|---|---|
| Probennummern oder Räume vertauscht | B3a | a Bericht |
| Copy-and-paste-Fehler in Berichten (dazu Einheiten mg/kg vs. Massenprozent, BL 1A 1.4) | B3a | a Bericht |
| Fehlende Parameter im Laborauftrag (fällt oft erst beim Entsorger auf, BL 1A 1.4) | B3b | Entsorgung |
| Unvollständige Deklarationsanalysen für die Entsorgungsnachweise | B3b | Entsorgung |
| Unklare oder widersprüchliche Mengenangaben | E1 (mit B11 → E1) | Entsorgung |
| „Behörden-Pingpong“ (SBB-Nachforderungen, BL 1B 1.6a) | E1 | Entsorgung |
| Fehlende Infos vom Kunden: Baujahr, Pläne, Vollmacht | Rest (E5) | keiner. Die fehlende Vollmacht als SBB-Grund steckt in E1 |
| Zugang nicht organisiert, zweite Begehung | Rest (E5) | keiner |
| Zeitanteil der Fehlwürfe (Nachanalysen, BL 1B 1.4a) | Rest (E6) | keiner |

| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Block FB | 1.472–1.656 h | E | siehe oben |
| Anteil B3a | 20–40 % | A | Ann.15 |
| **B3a Berichtsfehler** | **294–662 h** | E | 1.472 × 20 %; 1.656 × 40 % |
| Kostensicht B3a | 18–40 T€ | E | × 60 €/h |
| Kapazitätssicht B3a Umsatz / DB | 25–63 T€ / 20–50 T€ | E | × 85–95; × 0,8 |
| Gegenprobe B3a | 98–662 Korrekturschleifen/Jahr | E | 294 h ÷ 3 h; 662 h ÷ 1 h (1–3 h je Schleife, G, BL 1C 1.3). Bei rund 1.000 Aufträgen (G, CFO 2B 1.2) plausibel. Eine Nacharbeitsquote wird nicht erfasst (CFO 2B 1.2) |
| Anteil B3b + E1 | 20–50 % | A | Ann.16 |
| **B3b + E1 Laborauftragsfehler und Behördenschleifen** | **294–828 h** | E | 1.472 × 20 %; 1.656 × 50 % |
| Kostensicht B3b + E1 | 18–50 T€ | E | × 60 €/h |
| Kapazitätssicht B3b + E1 Umsatz / DB | 25–79 T€ / 20–63 T€ | E | × 85–95; × 0,8 |
| Gegenprobe 1: Stunden je SBB-Nachforderung, wenn nur diese zählten | 15–41 h | E | 294 ÷ 20; 828 ÷ 20. Das Dachpappe-Beispiel kostet **insgesamt** „vielleicht drei Tage“ eigene Arbeit, mit zwei Schleifen (BL 2B 1.1). Also müssen viele weitere Schleifen dazukommen (Entsorger-Nachforderungen, Nachanalysen, Mengenerhöhungen). Deren Zahl ist nicht genannt |
| Gegenprobe 2: nicht weiterberechenbarer Personalanteil | ≤ 167–250 h | E | 10–15 T€ ÷ 60 €/h (CFO 2B 1.1), Labor nicht abgezogen. B3b + E1 liegt mit 294–828 h darüber. Die 10–15 T€ betreffen nur **nicht weiterberechenbare** Kosten (CFO 2B 1.1). Die Gegenprobe begrenzt Ann.16 deshalb **nicht**: Der weiterberechnete Teil der Schleifen ist unbekannt. Offene Frage, kein Widerspruch (PM 24.11. nach Codex-Review) |
| Rest (E5, E6) | 147–994 h | E | 1.472 × 10 %; 1.656 × 60 %. Keinem Cluster zugeordnet |

**Folge für die Cluster:** B3a zählt zu Cluster a, B3b + E1 zum Cluster Entsorgung (Abschnitt 4a). Der Rest wirkt auf W1 nur über B2, hat aber kein Cluster.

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

Mehr als ein Fall wurde nicht genannt. Wie oft der Fall ohne Schaden knapp verhindert wird, ist unbekannt. Die Nacharbeit (neu beproben, Nachanalyse) ist Fehlerzeit und steckt im Block FB, Teil B3b + E1. Im Cluster wird B6 deshalb nicht addiert.

### B11 – Mengenabgleich von Hand
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Begleitscheine pro Jahr | ~700 | G | BL 1B 1.8a |
| Abweichung Waage gegen Schätzung | 10–20 % „normal“ | G | BL 1B 1.4b |
| Zeit je Begleitschein | 5–15 min | A | Ann.11 |
| **Stunden pro Jahr** | 58–175 h | E | 700 × 5 min; 700 × 15 min |
| **Kostensicht** | 3,5–10,5 T€ | E | × 60 €/h |
| **Kapazitätssicht Umsatz / DB** | 5–17 T€ / 4–13 T€ | E | × 85–95; × 0,8 |

Mengenerhöhungen mit neuem SBB-Verfahren zählen im Block FB, Teil B3b + E1.

### E5 – Unterschriftsfahrten
| Größe | Wert | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| Reine Unterschriftsfahrten | 1–2 pro Monat | G | BL 1B 1.5 |
| Fahrten pro Jahr | 12–24 | E | × 12 Monate |
| Dauer je Fahrt | 1,5–3 h | A | Ann.12 |
| **Stunden pro Jahr** | 18–72 h | E | 12 × 1,5; 24 × 3 |
| **Kostensicht** | 1,1–4,3 T€ | E | × 60 €/h |
| **Kapazitätssicht Umsatz / DB** | 1,5–6,8 T€ / 1,2–5,5 T€ | E | × 85–95; × 0,8 |

Zweite Begehungen wegen fehlender Kundeninfos (E5 laut Problemnetz) stecken im Block FB, Teil Rest. Die fehlende Vollmacht als SBB-Grund (E5 → E1, BL 1B 1.6a) steckt im Teil B3b + E1. Ob die Unterschriftsfahrten in den 10 % (BL 1C 1.3) schon enthalten sind, ist offen; sie stehen hier getrennt (höchstens 72 h Doppelzählung).

## 3 Nicht bezifferbar (mit Grund)

| ID | Problem | Grund |
|---|---|---|
| A1 | Fachkräftemangel PL | Wirkung steckt in W1 (verlorene Aufträge) und A2. Kosten der Suche, offene Stellen und Zahl der offenen PL-Stellen sind nicht genannt (GF 1B 1.4a). |
| A4 | Schatten-KI & WhatsApp | Risiko (veralteter Grenzwert, Datenschutz), keine Zeit- oder Eurowirkung genannt (GF 1B 1.7a, BL 1B 1.7b). |
| A6 | Personalkosten steigen schneller als Umsatz | Ursache der W2-Größe, dort mit 54 T€ erfasst. Warum sie steigen, wurde nicht erfragt. |
| B4 | Rechnung hängt am liegenden Bericht | Euro stecken in W3 (100 T€ Kapital, 5–9 T€ Zinsen). Aktive Zeit der Schlussrechnung nur 2 h je Projekt (BL 1B 1.1b). |
| B9 | Unbezahlter Erklärungsaufwand | Je Privatauftrag: 600–800 € Auftragswert bei ~10 h (G, CFO 2B 1.8, GF 1C 1.2), also 60–80 €/h gegen 60 €/h Kosten: Kostensicht ≈ 0 bis 200 €, Abstand zum Verrechnungswert 850–950 € = 50–350 € je Fall (E). **Zahl der Privataufträge und der Erklärzeit bei Architekten fehlt** (Frage 9). |
| B10 | Keine Prüf-Checkliste | Ursache von B3 (beide Teile), steckt im Block FB. Im Cluster a über B3a gezählt. |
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

Maßstab ([[Leitplanken für KI-Agenten]] Abschnitt 5, CFO 2B 1.5): **≥ 30 % weniger Bearbeitungszeit** im Pilotprozess und hochgerechnet **≥ 400 freigesetzte PL-Stunden/Jahr**. Daraus folgt: Ein Prozess muss **≥ 1.333 PL-h/Jahr** umfassen, damit 30 % davon 400 h ergeben (400 ÷ 0,3 = 1.333, E). 400 PL-h entsprechen 27–30 T€ DB (400 × 85–95 × 0,8, E), das deckt laut CFO die laufenden Kosten (CFO 2B 1.5). Die Tabelle sagt nur, ob die Größe reicht, **nicht**, ob irgendetwas 30 % schafft. **Die 1.333 h sind eine vorsichtige Vergleichsgröße, kein Ausschluss:** Ein Prozess mit 800 h und 50 % Ersparnis erfüllt beide CFO-Kriterien ebenfalls (Codex-Review 24.11.).

| Problem | Prozessvolumen PL-h/Jahr | 30 % davon | ≥ 400 h? | Bemerkung |
|---|---|---|---|---|
| B1 Standardberichte | 2.000–4.000 | 600–1.200 | **ja** | Hängt an Berichtsmenge. Ab 167 Berichten/Jahr reicht es (Ann.2: 250–500) |
| Block FB als Ganzes (B3a + B3b/E1 + Rest) | 1.472–1.656 | 442–497 | ja, knapp, aber **kein Cluster** | Der Block ist seit 24.11. auf zwei Cluster und einen Rest verteilt (Blatt FB). Als Ganzes ist er kein Prozess, sondern eine Quote über viele Prozesse |
| B3a Berichtsfehler | 294–662 | 88–199 | nein allein | Teil von Cluster a (4a) |
| B3b + E1 Labor- und Behördenschleifen | 294–828 | 88–248 | nein allein | Teil des Clusters Entsorgung (4a) |
| A2 Einarbeitung | 598–2.760 | 179–828 | unklar | Fast nur Annahmen |
| B8 Verwaltung | 1.518 | 455 | **nein** | Formal über 400 h, aber Verwaltungsstunden, keine PL-Stunden. In der CFO-Logik zählen sie nicht (CFO 1A 1.2, GF 1A 1.4) |
| A3 Rückfragen | 383–767 | 115–230 | nein | |
| B7 Ausschreibungen | 160–960 | 48–288 | nein | Selbst die Obergrenze reicht nicht |
| B5 Entsorger-Angebote | 360–750 | 108–225 | nein | |
| Bereich Entsorgung (B5 + Regelaufwand Nachweise + B11) | 751–1.258 | 225–377 | nein | Nachgerechnet gegen [[Kandidaten Einsatzbereiche]] (K2: 240–280 h), Ergebnis gleich. **Ohne** B3b + E1 und E5. Mit ihnen siehe Cluster Entsorgung in 4a: 319–647 h, unklar |
| B11, B6, E4, E5 | je unter 175 | unter 53 | nein | |
| W1 (Wirkung) | – | – | unklar | Kapazitätssicht 16–176 T€ DB; 27–30 T€ DB (= 400 h) liegen in der Spanne |

**Einordnung zum Ausgleich von W2:** 400 h bringen 27–30 T€ DB, der Renditeverlust beträgt 54–63 T€. 400 h gleichen also **etwa die Hälfte** aus. Für den ganzen Verlust bräuchte es 707–790 zusätzlich verrechnete PL-h (Blatt W2).

**Einzeln trägt nur die Berichtsarbeit (B1) die Schwelle sicher, und auch sie nur unter Ann.2.** Der Block FB trägt sie als Ganzes knapp, ist aber seit der Aufteilung kein zusammenhängender Bereich mehr. Wie die Cluster aus dem [[Ursachen-Cluster]] abschneiden, steht in Abschnitt 4a. Das ist eine Größenordnung, keine Empfehlung für ein Szenario.

## 4a Hebel je Cluster

Grundlage: [[Ursachen-Cluster]] (Stand 24.11.2026), Prüfkriterium 2 „30 % des Clusters ergeben ≥ 400 PL-h pro Jahr“ (CFO 2B 1.5). Die Anwendung „30 % des ganzen Clusters“ ist eine Teamkonstruktion; die CFO meint 30 % im Pilotprozess ([[Prüfprotokoll]], 24.11., #9).

**Regeln für diesen Abschnitt**
- **Prozessvolumen, nicht nur Fehlerzeit.** Die CFO misst 30 % der Bearbeitungszeit, inklusive Prüfzeit (CFO 2B 1.5, 1A 1.4). Deshalb zählt bei Cluster a die ganze Berichtszeit (B1) und bei der Entsorgung der Regelaufwand der Nachweise mit, wie schon in Abschnitt 4.
- **Keine Doppelzählung.** Jeder Teil des Blocks FB zählt in genau einem Cluster. Teile, die in einem anderen stecken könnten, zählen nur in der Obergrenze. Ursachen ohne eigene Zeit (C4, B10, C3, D3) stehen mit 0 h.
- **Schwelle:** Ein Cluster erreicht 400 h bei 30 % erst ab **1.333 h** Prozessvolumen (400 ÷ 0,3, E).
- Ergebnis **ja** = auch die Untergrenze reicht; **nein** = auch die Obergrenze reicht nicht; **unklar** = die Spanne schließt 1.333 h ein.

### Cluster a – Bericht erstellen und prüfen (B1, B3a, C4, B10, A3-Freigabe)
| Teil | PL-h/Jahr | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| B1 Standardberichte schreiben | 2.000–4.000 | E (Menge A) | Blatt B1: 250–500 Berichte (Ann.2) × 8 h (G, BL 1B 1.2) |
| B3a Berichtsfehler | 0–662 | E (Anteil A) | Blatt FB, Ann.15. **Untergrenze 0**, weil offen ist, ob die Korrekturschleifen schon in den 8 h je Bericht stecken (Frage 2). Obergrenze 662 h |
| C4 Uneinheitliche Datenformate | 0 | – | Ursache von B1, Zeit steckt dort |
| B10 Keine Prüf-Checkliste | 0 | – | Ursache von B3a, Zeit steckt dort |
| A3-Freigabe: Vier-Augen-Prüfung der Standardberichte | 250–750 | E (A) | 250–500 Berichte (Ann.2) × 1–1,5 h (Ann.17). Prüfer ist Blanco „oder ein erfahrener Kollege“ (BL 2B 1.4), also PL-Zeit. Die Liegezeit vor der Freigabe (bis zu einer Woche, BL 1B 1.1b) ist Wartezeit und zählt nicht |
| **Summe** | **2.250–5.412** | E | 2.000 + 0 + 250; 4.000 + 662 + 750 |
| **30 %** | **675–1.624** | E | × 0,3 |
| Kostensicht (Summe) | 135–325 T€ | E | × 60 €/h |
| Kapazitätssicht (Summe) Umsatz / DB | 191–514 T€ / 153–411 T€ | E | × 85–95; × 0,8 |
| 30 % ohne die A-Teile (nur B1) | 600–1.200 | E | wie Abschnitt 4 |
| **Schwelle Berichtsmenge** | **167 Berichte** (nur B1); 148 mit 1 h Freigabe je Bericht | E | 400 ÷ (8 h × 0,3); 400 ÷ (9 h × 0,3) |

**Ergebnis Cluster a: ja**, solange mindestens 167 Standardberichte pro Jahr anfallen. Die Teamannahme liegt bei 250–500 (Ann.2). Das Ergebnis hängt an **einer** A-Zahl, der Berichtsmenge (Frage 1, 1B R2 3.1). B3a und die Freigabe ändern das Ergebnis nicht, nur die Höhe.
Datenqualität: G 4 (8 h, 10 %, 3 h Freigabe beim großen Gutachten, 60 €/h) · E 5 · A 4 (Ann.1, Ann.2, Ann.15, Ann.17).

### Cluster Entsorgung (B6, B11, E5, B3b → E1; B5)
| Teil | PL-h/Jahr | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| B5 Entsorger-Angebote | 360–750 | E (Menge A) | Blatt B5: 240–500 Fraktionen (Ann.3) × 1,5 h (E aus G, BL 1B 1.8b) |
| Regelaufwand Entsorgungsnachweise | 333 | E | 100 EN (G, BL 1B 1.8a) × 3,33 h (10 h für 3 EN, G, BL 1B 1.8b). Kein Problem, aber Teil des Prozessvolumens |
| B11 Mengenabgleich | 58–175 | E (A) | Blatt B11: 700 Begleitscheine (G) × 5–15 min (Ann.11) |
| E5 Unterschriftsfahrten | 18–72 | E (A) | Blatt E5: 12–24 Fahrten (G) × 1,5–3 h (Ann.12) |
| B3b + E1 Laborauftragsfehler und Behördenschleifen | 294–828 | E (Anteil A) | Blatt FB, Ann.16. **Mögliche Doppelzählung** mit dem Regelaufwand (333 h): Die 10 h für 3 EN (BL 1B 1.8b) gelten inklusive SBB; ob darin Schleifenaufwand steckt, ist nicht abgegrenzt. Die Summe kann deshalb überhöht sein |
| B6 Fristen | 0 | – | Nacharbeit steckt in B3b + E1 (Blatt B6). Die Excel-Überwachung selbst hat keine genannte Zeit (BL 1B 1.6a) |
| **Summe** | **1.063–2.158** | E | 360 + 333 + 58 + 18 + 294; 750 + 333 + 175 + 72 + 828 |
| **30 %** | **319–647** | E | × 0,3 |
| Kostensicht (Summe) | 64–129 T€ | E | × 60 €/h |
| Kapazitätssicht (Summe) Umsatz / DB | 90–205 T€ / 72–164 T€ | E | × 85–95; × 0,8 |
| 30 % ohne Regelaufwand Nachweise | 219–548 | E | (1.063 − 333) × 0,3; (2.158 − 333) × 0,3 |
| 30 % ohne Anteil Block FB | 231–399 | E | (1.063 − 294) × 0,3; (2.158 − 828) × 0,3. Entspricht in etwa den 225–377 h aus Abschnitt 4 plus E5 |
| Direkte Kosten daneben (nicht addierbar) | 10–15 T€ | G | CFO 2B 1.1, enthalten Personal aus B3b + E1 |
| **Nötiger Anteil B3b + E1 für 400 h**, wenn alle anderen Teile an der Untergrenze liegen | ≥ 564 h = 34–38 % des Blocks | E | 1.333 − 769; ÷ 1.656 bzw. ÷ 1.472. Das wären ~28 h je SBB-Nachforderung, wenn nur diese zählten (Gegenprobe 1, Blatt FB) |

**Ergebnis Cluster Entsorgung: unklar.** (Codex-Review 24.11.: „eher nein“ gestrichen, Ann.15/16 sind Rechenszenarien, keine belegten Anteile. Die Anzahl genannter Fehlerarten begründet keine Stundenanteile.) Die Spanne 319–647 h schließt 400 h ein. Ob 400 h erreicht werden, hängt an Ann.3 (Fraktionen je Projekt), Ann.11 (Zeit je Begleitschein) und Ann.16 (Anteil der Fehlerzeit auf der Entsorgungsseite). Ohne den Anteil aus dem Block FB liegt das Cluster bei 231–399 h. Eine Richtung („eher ja“ oder „eher nein“) lässt sich ohne Fallzahlen und Stundenanteile nicht begründen.
Datenqualität: G 7 (40–50 Projekte, 1,5 h/Fraktion, 100 EN, 3,33 h/EN, 700 Begleitscheine, 12–24 Fahrten, 10 %) · E 6 · A 5 (Ann.1, Ann.3, Ann.11, Ann.12, Ann.16).

### Cluster e – Wissen & Personal (A3-Wissen, C3, D3)
| Teil | PL-h/Jahr | Kennung | Quelle / Rechenweg |
|---|---|---|---|
| A3-Wissen: Rückfragen „Matteo, kurze Frage …“ | 383–767 | E (A) | Blatt A3: 10 pro Tag (G, BL 1B 1.7b) × 230 Tage × 5–10 min, beide Seiten (Ann.7) |
| C3 Keine Wissensbasis | 0 | – | Recherchezeit („Schnitzeljagd“, GF 1C 1.2) nie beziffert. Rückfragezeit steckt in A3 |
| D3 Alles hängt am GF | 0 | – | keine Zeit- oder Eurowirkung genannt (GF 1B 1.5a, BL 1B 1.7a) |
| **Summe** | **383–767** | E | |
| **30 %** | **115–230** | E | × 0,3 |
| Kostensicht / Kapazitätssicht DB | 23–46 T€ / 26–58 T€ | E | Blatt A3 |
| Nachrichtlich, **nicht** im Cluster: A2 Einarbeitung | 598–2.760 | E (fast nur A) | Blatt A2. Mit A2 wären es 981–3.527 h, 30 % = 294–1.058 h (unklar). A2 überschneidet sich mit A3 beim Mentoring und beruht fast nur auf Ann.8 |

**Ergebnis Cluster e: Rückfragen allein nein (Obergrenze 230 h), Gesamtwirkung offen.** Der belegte Pfad des Clusters zu W1 läuft über A2 Einarbeitung (GF 1B 1.4b). Mit A2 wären es 294–1.058 h bei 30 %, fast nur Annahmen (Ann.8). A2 erst nach Abzug der Überschneidung mit A3 (Mentoring) vergleichen.
Datenqualität: G 1 (10 Rückfragen/Tag) · E 3 · A 2 (Ann.7 zweifach: Tage und Minuten).

### Übersicht und Doppelzählungen
| Cluster | PL-h/Jahr | 30 % | Kostensicht | Kapazitätssicht DB | 400 h? | trägt an A |
|---|---|---|---|---|---|---|
| a Bericht erstellen und prüfen | 2.250–5.412 | 675–1.624 | 135–325 T€ | 153–411 T€ | **ja** (ab 167 Berichten) | Ann.2 (entscheidend), Ann.15, Ann.17 |
| Entsorgung | 1.063–2.158 | 319–647 | 64–129 T€ | 72–164 T€ | **unklar** | Ann.3, Ann.11, Ann.12, Ann.16 (entscheidend) |
| e Wissen & Personal | 383–767 | 115–230 | 23–46 T€ | 26–58 T€ | Rückfragen **nein**; Gesamtwirkung über A2 **offen** | Ann.7, Ann.8 |

- **Block FB** zählt nur einmal: B3a in Cluster a, B3b + E1 in der Entsorgung, der Rest (147–994 h) in keinem Cluster.
- **A3** zählt nur einmal: Freigabe in Cluster a, Rückfragen in Cluster e.
- **B6** zählt nicht zusätzlich (steckt in B3b + E1). **E5-Unterschriftsfahrten** könnten in den 10 % schon stecken (höchstens 72 h zu viel in der Obergrenze der Entsorgung).
- **Rahmen B2** (5.888–8.280 h): Die drei Obergrenzen zusammen ergeben 8.337 h und liegen knapp über dem Rahmen. Die Obergrenzen gelten also **nicht gleichzeitig**. Für einzelne Cluster ist das unerheblich, eine Summe über Cluster ist nicht zulässig.

## 4b Schwellen und Ersparnissätze

Drei Notizen nennen für dieselbe 400-h-Hürde verschiedene Schwellen. Der Grund ist nicht ein Rechenfehler, sondern ein anderer Ersparnissatz. Allgemein gilt: **nötige Menge = 400 h ÷ (Stunden je Fall × Ersparnissatz)**, nötiges Prozessvolumen = 400 h ÷ Ersparnissatz.

| Ersparnissatz | Woher | Art | Schwelle Standardberichte (8 h) | Schwelle Prozessvolumen | Verwendet in |
|---|---|---|---|---|---|
| **30 %** | CFO 2B 1.5: „mindestens 30 % weniger Bearbeitungszeit“ | **Mindestwert** (Kriterium, G) | **167** | **1.333 h** | diese Notiz, [[Ursachen-Cluster]] |
| 50 % | GF 2B 1.2: „einen Arbeitstag und danach einen halben“ | Zustimmungsschwelle des GF (eigenes Kriterium, G) | 100 | 800 h | [[Annahme Standardberichte pro Jahr]] |
| 51,25 % | 70 % Regelarbeit (G, BL 1A 1.2) − 18,75 % Prüfanteil (1,5 h von 8 h, Platzhalter L3, A) | **Planwert** unter Annahmen (E aus G und A) | 98 | 780 h | [[Bewertungsmatrix]], [[Annahmen & Basiswerte]] (K1: 400 ÷ 4,1 h; K2: 0,5125 × 813–933 h = 417–478 h) |

**Welche Schwelle wofür gilt**
- **Ist das Problem groß genug? (Phase 2, Kriterium 2 der Cluster):** 30 %. Nur dieser Satz ist von der CFO genannt. Ein Hebel, der schon beim Mindestsatz 400 h trägt, trägt auch bei jedem höheren Satz. Mit einem Planwert zu prüfen hieße, eine noch nicht gebaute Lösung vorauszusetzen.
- **Was bringt ein bestimmter Lösungsentwurf? (Phase 3, Business Case):** Planwert 51,25 % als Szenario zulässig, aber immer neben dem 30-%-Wert und mit dem Hinweis, dass er an Platzhalter L3 hängt.
- **50 %** ist kein Ersatz für die 30 %, sondern ein zusätzliches, strengeres Kriterium des GF für den Standardbericht. Es gehört in die Leitplanken, nicht in die 400-h-Rechnung.

**Vorschlag für eine einheitliche Darstellung:** Jede Stundenangabe gegen die 400-h-Hürde nennt ihren Satz im selben Satz, z. B. „600 h bei 30 % (CFO-Minimum), 1.025 h beim Planwert 51,25 % (Annahme L3)“. Die Schwelle der Berichtsmenge heißt überall **167 (bei 30 %)**; 98 und 100 stehen nur noch als Werte bei höherem Satz daneben. Für die Entsorgung heißt es überall **244–280 h bei 30 %** (nur B5 + Nachweise, Fraktionen wie Bewertungsmatrix) bzw. **319–647 h** (ganzes Cluster, 4a), und 417–478 h nur noch als Planwert.

**Folgen, die sich nicht ändern:** Cluster a besteht die Hürde bei jedem der drei Sätze, solange ≥ 167 Berichte anfallen. Die Entsorgung besteht sie bei 51,25 % sicher (Prozessvolumen ≥ 780 h in jeder Variante), bei 30 % nur unklar. **Die Einschätzung „Entsorgung knapp über 400 h“ in der Bewertungsmatrix hängt also allein am Planwert.**

## 5 Fehlende Mengen → Fragen

Höchstens 10, nach Hebel auf die Rangliste sortiert. Die Fragerunden sind auf höchstens 15 Fragen insgesamt begrenzt (CLAUDE.md); die Fragen hier sind Vorschläge für Iteration 2, nicht eingereicht. Bestehende Lücken in [[Widersprüche & Datenlücken]] sind teils dieselben (Anzahl Standardberichte, Ablehnungen, Abfallfraktionen, Bürozeit).

| Nr. | Adressat | Frage | Hebel |
|---|---|---|---|
| 1 | CFO (bauAV), BL | Wie viele **Berichte pro Jahr** schreiben die PL (Kurzberichte, Standardgutachten, Kataster), und wie viele davon sind Standardfälle aus Rahmenverträgen? Wie viele Stunden braucht ein Standardbericht im Schnitt, einschließlich Prüfung durch Sie? | B1 (Faktor 2 zwischen Unter- und Obergrenze, bestimmt die 400-h-Hürde), Ann.2 |
| 2 | BL | Wie verteilt sich die Zeit für Fehler und Behörden (10 %, BL 1C 1.3) auf Berichtskorrekturen, zweite Begehungen, Nachanalysen und SBB-Schleifen? Wie viele Korrekturschleifen entstehen pro 10 Berichte? Sind sie in den „gut einen Arbeitstag“ je Bericht enthalten? Wie hoch sind die Laborkosten je Nachanalyse? | Block FB: Aufteilung auf B3a und B3b + E1 (Ann.15, Ann.16, entscheidet das Cluster Entsorgung), Doppelzählung mit B1, Trennung der 10–15 T€ |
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
| Problemnetz Befund 3 / BL 1C 1.3: 10 % PL-Zeit für alle Fehler und Behördenschleifen | übernommen als **ein** Block FB, seit 24.11. aufgeteilt in B3a, B3b + E1 und Rest (Summe unverändert) | Keine; die Regel „nicht doppelt zählen“ ist umgesetzt |
| [[Bewertungsmatrix]], K2 | 417–478 h, „knapp über der Schwelle“ | 0,5125 × 813–933 h = 417–478 h ✓. Bei 30 % (CFO-Minimum): 244–280 h | **Ja:** Die Aussage hängt am Planwert 51,25 % (Abschnitt 4b). Bei 30 % liegt K2 unter 400 h, das ganze Cluster Entsorgung bei 319–647 h (unklar). **Erledigt 24.11.:** Matrix angepasst (K2 2 Punkte, 2,10) |
| [[Bewertungsmatrix]], K1 | „Schwelle schon ab 98 Berichten“ | 400 ÷ 4,1 h = 97,6 ✓ | **Ja:** gilt beim Planwert 51,25 %. Beim CFO-Minimum 30 %: 167. **Erledigt 24.11.** |
| [[Annahme Standardberichte pro Jahr]] | „Nötig für die 400 h sind 100“; „selbst bei nur 2 h netto je Bericht reichen 250 Berichte für 500 h“ | 400 ÷ 4 h = 100 ✓; 250 × 2 = 500 ✓ | **Ja, zweifach:** 100 gilt bei 50 % (GF-Ziel), bei 30 % sind es 167. 2 h netto sind nur 25 % von 8 h und **verfehlen das 30-%-Kriterium** (nötig ≥ 2,4 h). Zudem rechnet der Gegencheck 2 dort mit 1.600 h je PL (A), diese Notiz mit 1.840 h (Ann.1). **Erledigt 24.11.** bis auf 1.600/1.840 h (dort gekennzeichnet, nicht angeglichen) |
| [[Ursachen-Cluster]], Entsorgung | „laut Prüfer 225–377 h plus ein unbekannter Anteil am Block FB“ | 225–377 h ✓ (Abschnitt 4). Mit Anteil B3b + E1 und E5: 319–647 h | Präzisiert: unklar (Abschnitt 4a). Ursachen-Cluster am 24.11. angepasst |

### Überschneidungen (nicht addieren)
- B2 ist der Rahmen für B1, B3, B5, B7, B9, E1. Die Teile zusammen liegen innerhalb von 5.888–8.280 h.
- Block FB ersetzt B3, E1, E5 (zweite Begehung) und den Zeitanteil von E6 einzeln. Er ist aufgeteilt in B3a (Cluster a), B3b + E1 (Entsorgung) und Rest (kein Cluster); die Teile ergeben zusammen genau den Block. Die 10–15 T€ (E1) enthalten Personalkosten aus B3b + E1.
- B1 und B3a können sich überschneiden (Bericht → Fehler, belegt BL 1A 1.4); offen (Frage 2). Im Cluster a zählt B3a deshalb nur in der Obergrenze.
- B6-Nacharbeit steckt in B3b + E1. A3 ist geteilt: Freigabe in Cluster a, Rückfragen in Cluster e.
- E4 ist Teil von B8. B4 und E4 verursachen W3; die Euro stehen nur bei W3.
- A2 und A3 überschneiden sich beim Mentoring der Neuen.
- W1, W2, W3 sind Folgen und stehen **nicht** in einer Summe mit den Ursachen. F1, F2 stehen nicht in der Rangliste, ihre Euro stecken in B5, B7, B9, D5, E1.
