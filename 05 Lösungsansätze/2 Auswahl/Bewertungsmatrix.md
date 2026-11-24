---
typ: analyse
status: entwurf
stand: 2026-11-21
tags: [auswahl, bewertung, kandidaten]
quelle: "Volltexte R1–R3 Iteration 1, Annahmen & Basiswerte, Kandidaten Einsatzbereiche"
---

# Bewertungsmatrix

> [!warning] Gefüllt am 21.11.2026, Gewichte und Punkte als Vorschlag
> Gefüllt vom Projektmanager im Auftrag des Nutzers. Die Gewichte sind ein **Vorschlag**, das Team kann sie ändern (Wirkung siehe „Robustheit“). Alle Zahlen stammen aus [[Annahmen & Basiswerte]]. Wo dort ein Platzhalter steht (L1, L2, L3), ist das Urteil **vorläufig**, bis Fragerunde 3 antwortet.
>
> **Phasenhinweis:** Phase 2 ist formal nicht abgeschlossen (Dokumentenfluss und Schwachstellen-Register nicht fertig). Die Auswahl wird wegen der Frist (~25.11.) trotzdem jetzt getroffen. Das gehört so ins [[Entscheidungslog]].

Kriterien aus [[Leitplanken für KI-Agenten]] und [[KI-Agent vs. Chatbot vs. Workflow]]. Kandidaten aus [[Kandidaten Einsatzbereiche]]. **K1** ist hier in der neu zugeschnittenen Fassung bewertet (→ [[Simulation 2026-11-21 – Szenario-Pitch]]): Workflow für Extraktion, Abgleich und Vorlage, Agent nur für Klärfälle, ohne Nachweis-Vorprüfung aus K2.

## K.-o.-Kriterien (ein Nein = raus)
Legende: **ja** · **nein** · **offen** (Lücke, kein Ausschluss)

| Kriterium | Quelle | K1 Bericht | K2 Entsorgung | K3 Wissen | K4 Angebot |
|---|---|---|---|---|---|
| Echter Agent: Lösungsweg steht vorher nicht fest | Vorlesung, Folie 3 | **ja, eng begrenzt**: nur Klärfälle (Probe 14: Raum 0.21 vs. 0.12, BL 1A 1.4) und Auswahl der Textbausteine. Der Rest ist Workflow | **ja**: E-Mails, uneinheitliche Angebote, Nachforderungen mit mehreren Handlungswegen | **nein**: im Kern Chatbot mit Quellen (RAG) | **offen**: Agent-Anteil unklar, Daten fehlen |
| Fachliche Bewertung und Signaturen bleiben beim Menschen | GF 1A 1.2, GF 2B 1.3 | ja (PL schreibt, BL prüft, BL 2B 1.4) | ja, aber nah an der Einstufung (GF 2B 1.3) | ja | ja (Preise beim Menschen, GF 2B 1.3) |
| Kein Eingriff in bauAV oder DATEV im Pilot | GF 2B 1.4a, CFO 2B 1.3a | ja (mobiplan-Export, Labor-PDF/CSV, Grenzwert-Excel) | ja (E-Mail, PDF; eANV/ZEDAL nur lesend `[Deutung]`) | ja | **offen** (Anfragedaten in bauAV) |
| Datenschutz lösbar (EU-Server, AV-Vertrag, kein Training) | CFO 2B 1.3b | **offen (L2)**: Rahmenverträge fast nur mit öffentlichen AG (GF 1B 1.2b), dort Vertraulichkeitsklauseln (CFO 2B 1.3b). Bundesobjekte bleiben draußen (BL 2B 1.5) | offen (Behörden- und Entsorgerdaten) | offen | offen |
| Pilot ≤ 10 T€ extern, Lizenzen ≤ 1.000 €/Monat | CFO 1A 1.1, CFO 1C 1.1 | offen, plausibel `[Erfahrungswert, unbelegt]`: großer Workflow-Anteil. Anbieterpreis fehlt (→ `recherche`) | offen | offen | offen |
| Anonymisierte Testdaten für den PoC verfügbar | BL 2B 1.5 | **ja**: 15–20 Standardberichte mit mobiplan-Export, Labor und Gutachten | knapp: 1 sauberer Fall (Dachpappe) + Problemfälle | ja, leicht zu bauen `[Deutung]` | **nein**, nicht besprochen |

**Ergebnis K.-o.:** K3 scheidet aus (kein Agent). Er bleibt als **Baustein** für K1 denkbar (Suche in Altgutachten). K1, K2 und K4 kommen weiter. Kein Kandidat ist am Datenschutz gescheitert, aber für K1 ist L2 die wichtigste offene Frage.

## Gewichtete Kriterien
Punkte 1–5 (5 = am besten). Beim Kriterium „Priorität der GF“: Rang 1 = 5, Rang 2 = 3, Rang 3 = 1 (GF 2B 1.1).

| Kriterium | Gewicht | Quelle | K1 | K2 | K4 |
|---|---|---|---|---|---|
| ≥ 400 freigesetzte PL-Stunden/Jahr erreichbar | 10 % | CFO 2B 1.5 | **4**: 600 h bei 250 Berichten und 30 % (CFO-Minimum), Schwelle 167 Berichte. Beim Planwert 51,25 % (L3): 1.025 h, Schwelle 98. Platzhalter L1 | **2**: 244–280 h bei 30 % (B5 + Nachweise); ganzes Cluster Entsorgung 319–647 h, unklar ([[Problemkosten]] 4a). Nur beim Planwert 51,25 %: 417–478 h (geändert 24.11., vorher 3). Platzhalter L5 | **2**: nicht rechenbar. Schwelle 17 min je Angebot |
| ≥ 30 % weniger Bearbeitungszeit plausibel | 10 % | CFO 2B 1.5 | **5**: 51,3 %, bleibt erfüllt bis 3,2 h Prüfzeit. Basis 70 % Regelarbeit (BL 1A 1.2) | **4**: 51,3 %, aber Ersparnis und Prüfanteil sind beide Platzhalter | **2**: nicht rechenbar |
| Payback ≤ 12 Monate (bindend, [[Annahmen & Basiswerte]] §0) | 25 % | CFO 1A 1.1, CFO 2B 1.5 | **4**: 4,7–8,7 Monate. Braucht ≥ 137–211 nutzbare Standardberichte (L1 × L2) | **1**: Fall A kein Payback, Fall B 16,5 Monate | **2**: nicht rechenbar, Schwelle niedrig (24–37 min je Angebot) |
| Fehler- und Haftungsrisiko steigt nicht | 20 % | CFO 2B 1.5, GF 1A 1.4 | **3**: Ein falscher Grenzwert „kostet mehr als jede Ersparnis“ (GF 1A 1.4). Gegenmittel: regelbasierte Ampel, im Zweifel rot, Vier-Augen bleibt (BL 2B 1.4) | **2**: Nähe zur Einstufung (GF 2B 1.3), Behörden, SBB-Nachforderung bei jedem 5. EN (BL 1B 1.8a) | **3**: Preise und Freigabe beim Menschen (GF 2B 1.3) |
| Priorität der GF | 15 % | GF 2B 1.1 | **5** (Rang 1, Stufe 2 im Stufenplan GF 2B 1.5) | **3** (Rang 2) | **1** (Rang 3) |
| Machbarkeit bis 16.12. | 20 % | [[Projektplan]] | **4**: Testdaten da (BL 2B 1.5), Papier-PoC plus Durchstich an 2–3 Fällen `[Erfahrungswert, unbelegt]` | **2**: nur 1 sauberer Fall, viele Akteure, eANV ohne Agent-Signatur | **1**: keine Testdaten, keine Stundenwerte |
| **Summe (gewichtet)** | **100 %** | | **4,05** | **2,10** | **1,85** |

Stunden gegen die 400-h-Hürde: CFO-Minimum 30 % als Hauptwert, Planwert 51,25 % (Annahme L3) nur als Szenario daneben ([[Problemkosten]] 4b). Die Abwertung von K2 zeigt keine grundsätzliche Unwirtschaftlichkeit, nur den vorsichtigen Vergleichsmaßstab (Codex-Review 24.11.).

Rechnung K1: 0,1·4 + 0,1·5 + 0,25·4 + 0,2·3 + 0,15·5 + 0,2·4 = 0,40 + 0,50 + 1,00 + 0,60 + 0,75 + 0,80 = **4,05**
Rechnung K2: 0,20 + 0,40 + 0,25 + 0,40 + 0,45 + 0,40 = **2,10**
Rechnung K4: 0,20 + 0,20 + 0,50 + 0,60 + 0,15 + 0,20 = **1,85**

## Robustheit
- **K1 im schlechtesten Fall:** Liegen die nutzbaren Standardberichte unter 137 (L1 × L2), fällt der Payback auf 1 Punkt. K1 hätte dann 3,30 und läge immer noch vor K2 (2,10).
- **K2 im besten Fall:** Mit ≥ 13,5 min je Begleitschein (L7) oder angerechneten vermiedenen Kosten ≥ 6,1 T€ (L10) besteht K2 in Fall B den Payback. Mit 4 Punkten dort käme K2 auf 2,85, weiter unter K1.
- **Gewichte:** Selbst bei gleichen Gewichten für alle sechs Kriterien (je 16,7 %) liegt K1 vorn (4,17 gegen 2,33 gegen 1,83).
- **Was K1 doch kippen würde:** Rahmenverträge schließen eine Cloud-Verarbeitung weitgehend aus (L2), und Betrieb im eigenen Haus sprengt die 1.000 €/Monat (CFO 1C 1.1). Das wäre ein K.-o. beim Datenschutz und kein Punktabzug. Dann rückt K2 nach.

## Ergebnis
**Gewählt: K1 Bericht-Agent, neu zugeschnitten**, also Workflow für Extraktion, Abgleich und Vorlage plus eng begrenzter Agent für Klärfälle. Die Ampel ist regelbasiert und im Zweifel rot. Der PL schreibt, BL prüft. Die Nachweis-Vorprüfung aus K2 ist **nicht** Teil des PoC.

**Begründung:** Höchste Punktzahl (4,05), Rang 1 beim GF (GF 2B 1.1), Testdaten vorhanden (BL 2B 1.5). Als einziger Kandidat besteht K1 mit Interviewzahlen alle rechenbaren CFO-Kriterien ([[Annahmen & Basiswerte]] §4). Die Einschränkung ist offen benannt: Der Agent-Anteil ist klein. Das Team muss zeigen, wo der Lösungsweg nicht feststeht.

**Weitere Einsatzbereiche für den Bericht (Auftragsschritt 1):** K2 Entsorgung als klarster Agent-Fall, wirtschaftlich nicht tragfähig mit den heutigen Zahlen. K4 Angebote, mangels Daten nicht prüfbar. K3 als Baustein.

**Bedingungen vor dem PoC:** L1, L3 und L2 in Fragerunde 3 klären. Baseline an 20–30 Vorgängen (CFO 1A 1.4); 15–20 sind da (BL 2B 1.5). Abbruchkriterien schriftlich (GF 2B 1.4a).

Eintrag im [[Entscheidungslog]]: #6

Siehe auch: [[Kandidaten Einsatzbereiche]], [[Simulation 2026-11-21 – Szenario-Pitch]]
