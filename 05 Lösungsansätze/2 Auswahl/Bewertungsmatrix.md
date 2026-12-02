---
typ: analyse
status: entwurf
stand: 2026-12-02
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
| Datenschutz lösbar (EU-Server, AV-Vertrag, kein Training) | GF 1B 3.4a, CFO 1B 3.3 (vorher CFO 2B 1.3b, überholt 02.12.2026) | **lösbar unter Bedingungen** (vorher „offen (L2)“): Kein Rahmenvertrag verbietet Cloud-Dienste; ein Cloud-Dienst ist ein Dritter, Weitergabe nur mit vorheriger schriftlicher Zustimmung des AG. Mit EU-Servern erwartet die CFO die Zustimmung, außerhalb der EU nicht. Einzige ausdrückliche EU/EWR-Pflicht: Datenschutzanlage der größten WBG, und nur für **personenbezogene Daten** (CFO 1B 3.3). Bedingungen des GF, alle drei zusammen: AV-Vertrag, Verarbeitung **und Speicherung** in der EU, kein Training mit den Eingaben (GF 1B 3.4a). Zustimmungen holt Schadinsky vor dem Pilot ein; PoC mit erfundenen Daten unberührt (CFO 1B 3.3, GF 1B 3.4b). Offen bleibt der Nachweis der EU-Speicherung beim gewählten Anbieter ([[Recherche Lizenz- und Nutzungskosten K1]] §7). Bundesobjekte bleiben draußen (BL 2B 1.5) | offen (Behörden- und Entsorgerdaten) | offen | offen |
| Pilot ≤ 10 T€ extern, Lizenzen ≤ 1.000 €/Monat | CFO 1A 1.1, CFO 1C 1.1 | offen, plausibel `[Erfahrungswert, unbelegt]`: großer Workflow-Anteil. Anbieterpreis fehlt (→ `recherche`) | offen | offen | offen |
| Anonymisierte Testdaten für den PoC verfügbar | BL 2B 1.5 | **ja**: 15–20 Standardberichte mit mobiplan-Export, Labor und Gutachten | knapp: 1 sauberer Fall (Dachpappe) + Problemfälle | ja, leicht zu bauen `[Deutung]` | **nein**, nicht besprochen |

**Ergebnis K.-o.:** K3 scheidet aus (kein Agent). Er bleibt als **Baustein** für K1 denkbar (Suche in Altgutachten). K1, K2 und K4 kommen weiter. Kein Kandidat ist am Datenschutz gescheitert. ~~Für K1 ist L2 die wichtigste offene Frage.~~ Überholt (02.12.2026, CFO 1B 3.3, GF 1B 3.4a): L2 ist beantwortet, K1 ist unter Bedingungen lösbar (Zustimmung der AG, EU-Verarbeitung und -Speicherung, AV-Vertrag, kein Training).

## Gewichtete Kriterien
Punkte 1–5 (5 = am besten). Beim Kriterium „Priorität der GF“: Rang 1 = 5, Rang 2 = 3, Rang 3 = 1 (GF 2B 1.1).

| Kriterium | Gewicht | Quelle | K1 | K2 | K4 |
|---|---|---|---|---|---|
| ≥ 400 freigesetzte PL-Stunden/Jahr erreichbar | 10 % | CFO 2B 1.5 | **4**: **720–768 h** bei 320 Berichten (CFO 1B 3.1) und 30 % ohne Vier-Augen-Prüfung (GF 1B 3.1b), Schwelle **167–178** Berichte ([[Problemkosten]] 4b). Planwert 51,25 % (p = 1,5 h): 1.200–1.312 h, **L3 offen**, bei Abdeckung a = 1 (A) ([[Annahmen & Basiswerte]] §7.3, korrigiert 02.12.2026, vorher „§7.4“). Bei a = 0,5 nur 360–416 h (p = 1,5 h) bzw. 680–736 h (p = 0,5 h); die 30 % selbst sind bei a = 0,5 nur bis p ≈ 0,4 h erreichbar (§7.3a). ~~600 h bei 250 Berichten, Schwelle 167; Planwert 1.025 h, Schwelle 98~~ überholt (02.12.2026, CFO 1B 3.1) | **2**: 244–280 h bei 30 % (B5 + Nachweise); ganzes Cluster Entsorgung 319–647 h, unklar ([[Problemkosten]] 4a). Nur beim Planwert 51,25 %: 417–478 h (geändert 24.11., vorher 3). Platzhalter L5 | **2**: nicht rechenbar. Schwelle 17 min je Angebot |
| ≥ 30 % weniger Bearbeitungszeit plausibel | 10 % | CFO 2B 1.5 | **5**: 51,3 % nur bei Prüfzeit eines KI-Entwurfs p = 1,5 h; **L3 offen** (p = 0,5 / 1 / 1,5 h → 63,8 / 57,5 / 51,3 % bei 8 h). 30 % bleibt erfüllt bis p = 3,0–3,2 h (7,5–8 h je Bericht, **BL 1B 3.2c**; korrigiert 02.12.2026, vorher „BL 1B 3.2a/b“), bei Abdeckung a = 1 (A). Bei a = 0,5 nur bis p ≈ 0,4 h; unter a = 0,43 gar nicht ([[Annahmen & Basiswerte]] §7.3a). Basis 70 % Regelarbeit (BL 1A 1.2) | **4**: 51,3 %, aber Ersparnis und Prüfanteil sind beide Platzhalter | **2**: nicht rechenbar |
| Payback ≤ 12 Monate (bindend, [[Annahmen & Basiswerte]] §0) | 25 % | CFO 1A 1.1, CFO 2B 1.5 | **4** (Neubewertung offen, Vorschlag **3**, s. u.): nach bereinigter Tabelle ([[Annahmen & Basiswerte]] §7.3) bei genau 30 % **9,6 / 12,1 / 29,5 Monate** (günstig / mittel / ungünstig mit Schulung, teuerster Stack), ungünstig mit Stack A 14,7–20,2 Monate; Planwert 5,4–8,9 Monate (ungemessen, L3). Mindestquote für 12 Monate im ungünstigen Fall **34–43 %** (§7.4). ~~11–35 Monate, Planwert 4–9 Monate, 308–468 Berichte, 29–44 %~~ überholt (02.12.2026, Bereinigung nach CFO-Prüfung). ~~4,7–8,7 Monate, ≥ 137–211 Berichte~~ überholt (02.12.2026, CFO 1B 3.4) | **1**: Fall A kein Payback, Fall B 16,5 Monate | **2**: nicht rechenbar, Schwelle niedrig (24–37 min je Angebot) |
| Fehler- und Haftungsrisiko steigt nicht | 20 % | CFO 2B 1.5, GF 1A 1.4 | **3**: Ein falscher Grenzwert „kostet mehr als jede Ersparnis“ (GF 1A 1.4). Gegenmittel: regelbasierte Ampel, im Zweifel rot, Vier-Augen bleibt (BL 2B 1.4) | **2**: Nähe zur Einstufung (GF 2B 1.3), Behörden, SBB-Nachforderung bei jedem 5. EN (BL 1B 1.8a) | **3**: Preise und Freigabe beim Menschen (GF 2B 1.3) |
| Priorität der GF | 15 % | GF 2B 1.1 | **5** (Rang 1, Stufe 2 im Stufenplan GF 2B 1.5) | **3** (Rang 2) | **1** (Rang 3) |
| Machbarkeit bis 16.12. | 20 % | [[Projektplan]] | **4**: Testdaten da (BL 2B 1.5), Papier-PoC plus Durchstich an 2–3 Fällen `[Erfahrungswert, unbelegt]` | **2**: nur 1 sauberer Fall, viele Akteure, eANV ohne Agent-Signatur | **1**: keine Testdaten, keine Stundenwerte |
| **Summe (gewichtet)** | **100 %** | | **4,05** | **2,10** | **1,85** |

Stunden gegen die 400-h-Hürde: CFO-Minimum 30 % als Hauptwert, Planwert 51,25 % (Annahme L3) nur als Szenario daneben ([[Problemkosten]] 4b). Die Abwertung von K2 zeigt keine grundsätzliche Unwirtschaftlichkeit, nur den vorsichtigen Vergleichsmaßstab (Codex-Review 24.11.).

Rechnung K1: 0,1·4 + 0,1·5 + 0,25·4 + 0,2·3 + 0,15·5 + 0,2·4 = 0,40 + 0,50 + 1,00 + 0,60 + 0,75 + 0,80 = **4,05**
Rechnung K2: 0,20 + 0,40 + 0,25 + 0,40 + 0,45 + 0,40 = **2,10**
Rechnung K4: 0,20 + 0,20 + 0,50 + 0,60 + 0,15 + 0,20 = **1,85**

## Robustheit
> [!warning] Payback-Punkt K1 neu zu bewerten (02.12.2026)
> Die Punktzahl 4 beruht auf der überholten Rechnung (4,7–8,7 Monate). Nach CFO 1B 3.4 hält K1 bei genau 30 % die 12 Monate nur im günstigen Fall, im ungünstigen Fall auch nicht die 18 Monate. Nicht neu gepunktet; Entscheidung beim Team. Wirkung: bei 3 Punkten K1 = 3,80, bei 2 Punkten 3,55, bei 1 Punkt 3,30. K1 bleibt in allen Fällen vor K2 (2,10).

> [!tip] Vorschlag Quantifizierer (02.12.2026): Payback K1 = **3 Punkte** (Entscheidung Team, Gewichte unverändert)
> Grundlage: bereinigte Tabelle [[Annahmen & Basiswerte]] §7.3 und §7.4.
> - **Für mehr als 2:** Bei genau 30 % hält der günstige Fall 12 Monate (9,6), der mittlere 18 Monate (12,1, die 12 knapp verfehlt). Mit dem Leitstack A ohne Schulung hält auch der ungünstige Fall 18 Monate (14,7). Eine gemessene Ersparnis über 43 % sichert 12 Monate in allen Fällen, sofern rund 615 h verkauft werden (unter dem Deckel von 840 h).
> - **Gegen 4:** Im ungünstigen Fall mit Schulung reißt K1 die 18-Monats-Grenze (20,2 mit Stack A, 29,5 mit dem teuersten Stack). Der Planwert (5,4–8,9 Monate) beruht auf der ungemessenen Prüfzeit p (L3, A). Liegt die Nachfrage bei 290 verkauften Stunden, gibt es keinen Payback unter 27 Monaten, gleich welche Ersparnis.
> - Wirkung: 3 Punkte → K1 = **3,80** (0,25 × 3 statt 0,25 × 4). Bei 2 Punkten 3,55. K1 bleibt vor K2 (2,10). K2 ist nicht nach CFO 1B 3.4 nachgerechnet.
>
> **Nachtrag 02.12.2026 (Abdeckung, Nachfrage, Datenschutz; Punkte nicht geändert):**
> - **Abdeckung a (A):** Die Punkte für „≥ 30 % plausibel“ (5) und „≥ 400 h“ (4) rechnen still mit a = 1. Bei a = 0,5 sind 30 % nur bis p ≈ 0,4 h erreichbar, der Payback liegt bei 7,8–18,7 Monaten (p = 0) bzw. 10,2 Monate bis kein Payback (p = 0,5–1,5 h) ([[Annahmen & Basiswerte]] §7.3, §7.3a). Vorschlag: „≥ 30 % plausibel“ von 5 auf **4**, weil das Kriterium jetzt an zwei Annahmen (a, p) hängt; Wirkung K1 −0,10 (also 3,70 zusammen mit Payback 3). „≥ 400 h“ bleibt 4, weil der Basisfall 720–768 h bei genau 30 % rechnet. Entscheidung Team.
> - **Nachfrage:** Payback-Punkt 3 setzt mindestens rund 430 verkaufte h voraus (Basisfall ungünstig), für 12 Monate 463–615 h; bei 290 h hält kein Fall ([[Annahmen & Basiswerte]] §7.4a). Kein weiterer Abzug vorgeschlagen, weil das schon im Vorschlag 3 steckt; als Entscheidungstor nach 6–12 Monaten Dauerbetrieb benennen (CFO 1B 3.5b).
> - **Datenschutz:** K.-o. von „offen (L2)“ auf „lösbar unter Bedingungen“ (CFO 1B 3.3, GF 1B 3.4a). Verschiebt keine Punkte, weil Datenschutz nur K.-o. ist.

- ~~**K1 im schlechtesten Fall:** Liegen die nutzbaren Standardberichte unter 137 (L1 × L2), fällt der Payback auf 1 Punkt.~~ Schwelle überholt (02.12.2026, CFO 1B 3.4), neue Schwellen [[Annahmen & Basiswerte]] §7.3 (nötige Menge), §7.3a (kritische Abdeckung), §7.4 (Mindestquoten) und §7.4a (Nachfrage); korrigiert 02.12.2026, vorher „§7.5“ (das ist jetzt der PoC-Abschnitt). K2-Werte sind nicht nach CFO 1B 3.4 nachgerechnet. K1 hätte dann 3,30 und läge immer noch vor K2 (2,10).
- **K2 im besten Fall:** Mit ≥ 13,5 min je Begleitschein (L7) oder angerechneten vermiedenen Kosten ≥ 6,1 T€ (L10) besteht K2 in Fall B den Payback. Mit 4 Punkten dort käme K2 auf 2,85, weiter unter K1.
- **Gewichte:** Selbst bei gleichen Gewichten für alle sechs Kriterien (je 16,7 %) liegt K1 vorn (4,17 gegen 2,33 gegen 1,83).
- ~~**Was K1 doch kippen würde:** Rahmenverträge schließen eine Cloud-Verarbeitung weitgehend aus (L2) …~~ Überholt (02.12.2026, CFO 1B 3.3): Kein Rahmenvertrag verbietet Cloud-Dienste, es gilt ein Zustimmungsvorbehalt. **Was K1 jetzt noch kippen würde (K.-o., kein Punktabzug):** (1) Die Auftraggeber verweigern die Zustimmung auch bei EU-Servern (CFO erwartet sie, CFO 1B 3.3). (2) Kein bezahlbarer Anbieter erfüllt alle drei Bedingungen des GF zugleich, also AV-Vertrag, Verarbeitung **und Speicherung** in der EU, kein Training (GF 1B 3.4a: „Fehlt eins davon, ist das Thema durch“), und Betrieb im eigenen Haus sprengt die 1.000 €/Monat (CFO 1C 1.1). Dann rückt K2 nach.

## Ergebnis
**Gewählt: K1 Bericht-Agent, neu zugeschnitten**, also Workflow für Extraktion, Abgleich und Vorlage plus eng begrenzter Agent für Klärfälle. Die Ampel ist regelbasiert und im Zweifel rot. Der PL schreibt, BL prüft. Die Nachweis-Vorprüfung aus K2 ist **nicht** Teil des PoC.

**Begründung:** Höchste Punktzahl (4,05), Rang 1 beim GF (GF 2B 1.1), Testdaten vorhanden (BL 2B 1.5). Als einziger Kandidat besteht K1 mit Interviewzahlen alle rechenbaren CFO-Kriterien ([[Annahmen & Basiswerte]] §4). Die Einschränkung ist offen benannt: Der Agent-Anteil ist klein. Das Team muss zeigen, wo der Lösungsweg nicht feststeht.

**Weitere Einsatzbereiche für den Bericht (Auftragsschritt 1):** K2 Entsorgung als klarster Agent-Fall, wirtschaftlich nicht tragfähig mit den heutigen Zahlen. K4 Angebote, mangels Daten nicht prüfbar. K3 als Baustein.

**Bedingungen vor dem PoC:** L1, L3 und L2 in Fragerunde 3 klären. Baseline an 20–30 Vorgängen (CFO 1A 1.4); 15–20 sind da (BL 2B 1.5). Abbruchkriterien schriftlich (GF 2B 1.4a).

Eintrag im [[Entscheidungslog]]: #6

Siehe auch: [[Kandidaten Einsatzbereiche]], [[Simulation 2026-11-21 – Szenario-Pitch]]
