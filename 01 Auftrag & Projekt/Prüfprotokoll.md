---
typ: projekt
tags: [qualität, prüfung]
---

# Prüfprotokoll

Prüfungen von Team-Ergebnissen gegen die Interview-Volltexte. Neueste Prüfung zuerst. Stufen: **belegt** (Person sagt es so oder fast so) · **abgeleitet** (Schluss aus mehreren Aussagen) · **unbelegt** (kein Beleg oder Code zeigt woandershin) · **falsch** (Volltext sagt anderes / andere Person).

## Prüfung 24.11.2026 – `04 Probleme/Ursachen-Cluster.md`

**Prüfgegenstand:** [[Ursachen-Cluster]] (Stand 24.11.2026, Nutzer und Projektmanager). Abgleich mit den drei Volltexten der Iteration 1 (Iteration 2 hat keine Volltexte, Iteration 3 nur Fragen), [[Problemnetz]], [[Problemkosten]], [[Leitplanken für KI-Agenten]], [[Bewertungsmatrix]], [[Annahmen & Basiswerte]], [[Widersprüche & Datenlücken]], [[Fragen 1B – Fassung 1]].

**Vollprüfung, keine Stichprobe: 30 Aussagen** (jeder Code, jedes Zitat, jede Zahl). Ergebnis: **19 belegt · 6 abgeleitet · 2 unbelegt · 3 falsch.**
**Mängel:** 2 schwer · 4 mittel · 9 leicht. Zeilenangaben beziehen sich auf `Ursachen-Cluster.md`.

### Beleg-Prüfung

| # | Zeile | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | 15, 56 | W1 → B4 → W3 belegt | BL 1B 1.1b | belegt | W1 → B4 stimmt („weil die Baustellen vorgehen“). B4 → W3 steht bei CFO 2B 1.1, nicht bei BL. | Code ergänzen: CFO 2B 1.1 |
| 2 | 15 | E4 und F2 wirken ohne W1 | Problemnetz | belegt | E4 → W3, F2 → W3 im Netz, beide b | – |
| 3 | 16 | Maßstab freigesetzte PL-Stunden | CFO 2B 1.5 | belegt | | – |
| 4 | 16 | Startzeit heute 6 Wochen, Kunde will 3 | GF 1B 1.3b | **unbelegt** (Code) | 1B 1.3b nennt 6 Wochen gegen 2 Wochen der Großen. „Der Kunde will in drei Wochen anfangen“ steht in GF 1C 1.3. | Code ergänzen: GF 1C 1.3 |
| 5 | 17 | A1 Fachkräftemangel | GF 1B 1.2a, 1B 1.4a | belegt | | – |
| 6 | 19 | B3a Probennummern, Copy-and-paste; „bleibt im Haus“ | BL 1A 1.4 | **falsch** (Teilaussage) | Beispiele stimmen. „Bleibt im Haus“ nicht: Der Copy-and-paste-Fehler im Kita-Gutachten fiel dem Kunden auf (BL 1A 1.4). Einheitenfehler (mg/kg vs. Massenprozent, gleiche Stelle) fehlen in beiden Teilen. | „führt nicht in die SBB-Schleife“ statt „bleibt im Haus“; Einheiten zu B3a |
| 7 | 20 | B3b fehlende Parameter → SBB; „entsteht bei der Probenahme“ | BL 1B 1.6a | abgeleitet | SBB-Grund „Parameter fehlen“ belegt. Der Fehler entsteht beim **Laborauftrag** (BL 1B 1.1a Schritt 5, 1C 1.3), nicht bei der Probenahme. Er fällt meist zuerst beim **Entsorger** auf (BL 1A 1.4, 1B 1.1d Punkt 1), und nicht jeder fehlende Parameter ist ein eigener Fehler: Der Entsorger fordert teils laut seiner Genehmigung zusätzliche Parameter (BL 2B 1.1 Schritt 4). | „entsteht beim Laborauftrag; führt in Entsorger- und SBB-Nachforderungen“ |
| 8 | 21 | Nachforderung bei etwa jedem 5. Einzelnachweis | BL 1B 1.8a | belegt | Die Quote umfasst alle sechs Gründe aus BL 1B 1.6a, ist also nur eine Obergrenze für B3b. | Satz ergänzen |
| 9 | 25 | 30 % und ≥ 400 PL-h | CFO 2B 1.5 | belegt | Anwendung „30 % des Clusters“ ist Teamkonstruktion (CFO meint 30 % im Pilotprozess), wie in [[Problemkosten]] Abschn. 4 | – |
| 10 | 26 | Rahmen: bauAV/DATEV, ≤ 10 T€, ≤ 1.000 €/Monat, ≤ 1 Tag/Woche | GF 2B 1.4a, CFO 1A 1.1, 1C 1.1 | belegt | über [[Leitplanken für KI-Agenten]] | – |
| 11 | 33 | C5 tabu | CFO 2B 1.3a, GF 2B 1.4a | belegt | „Da fasst kein Agent etwas an“ (DATEV), keine Eingriffe in bauAV oder DATEV im Pilot | – |
| 12 | 33 | Cloud-Verarbeitung offen | CFO 2B 1.3b | abgeleitet | CFO nennt Bedingungen (AVV, EU-Server, kein Training), nicht „offen“. Offen nennt es der GF: Verträge öffentlicher AG „müssen wir außerdem prüfen“ (GF 2B 1.4b). | Code ergänzen: GF 2B 1.4b |
| 13 | 33 | 600–1.200 h, wenn ≥ 167 Standardberichte | Problemkosten | belegt | Rechnung stimmt (B1 2.000–4.000 h × 30 %). „(Annahme)“ hängt am falschen Wert: 167 ist errechnet, Annahme ist die Menge 250–500 (Ann.2). Zählt nur B1; B3a, B10, A3-Freigabe sind zu Recht nicht addiert. | „(errechnet; Menge 250–500 ist Annahme)“, „nur B1“ |
| 14 | 34 | Entsorgung zusammen „vielleicht um 400 h“ | – | **unbelegt** | Mit der 30 %-Rechnung, die Kriterium 2 vorschreibt: Bereich Entsorgung 225–377 h ([[Problemkosten]] Abschn. 4). Die 417–478 h der [[Bewertungsmatrix]] beruhen auf 51,25 % Ersparnis, nicht auf 30 %. Hinzu käme nur ein unbekannter Teil des Blocks FB (B3b, E1, E5); dessen 442–497 h enthalten auch B3a und zweite Begehungen. | „225–377 h plus unbekannter Anteil Block FB; in keiner belegten Variante ≥ 400 h“ |
| 15 | 35 | A3: 115–230 h; A2 fast nur Annahmen | Problemkosten | belegt | | – |
| 16 | 36 | Akquise 48–288 h | Problemkosten | belegt | Zahl gilt nur für B7, B9 ist nicht beziffert | „B7: 48–288 h, B9 unbeziffert“ |
| 17 | 39 | „Er prüft jeden Bericht“ | BL 2B 1.4 | **falsch** | „Der Projektleiter schreibt, ich **oder ein erfahrener Kollege** prüfen.“ Blanco prüft nicht jeden Bericht selbst. | „Er oder ein erfahrener Kollege prüft jeden Bericht“ |
| 18 | 39 | Ohne ihn stauen sich die Freigaben | BL 1B 1.7a | abgeleitet | Gilt nur bei zwei Wochen Ausfall. Im Normalbetrieb nicht belegt (so auch Problemnetz, Pfeil A3 → B4, Prüfung #39). Stärkerer Beleg fehlt: Prüfung und Freigabe 3 h aktiv, „bis zu einer Woche“ Liegezeit (BL 1B 1.1b). | BL 1B 1.1b ergänzen, Bedingung „bei Ausfall“ nennen |
| 19 | 39 | Er verlangt „Prüfen deutlich schneller als Schreiben“ | BL 1A 1.5 | abgeleitet | Zitat verkürzt (wörtlich: „Prüfen muss deutlich schneller gehen als Schreiben“). Bezug ist die Prüfung von KI-Entwürfen, nicht die Vier-Augen-Prüfung durch Blanco. | wörtlich zitieren, Bezug richtig stellen |
| 20 | 41 | „Nachfrage haben wir mehr als genug“ | GF 1C 1.1 | **falsch** (Code) | Satz steht in GF 1B 1.2a. GF 1C 1.1 sagt sinngemäß dasselbe („Ja, eindeutig“, mehr Aufträge möglich), aber nicht diesen Satz. | Code: GF 1B 1.2a; GF 1C 1.1 als Zusatzbeleg |
| 21 | 41 | Fehlende Kapazität „an erster Stelle“ | GF 1C 1.3 | belegt | wörtlich | – |
| 22 | 47 | Gewinn sinkt, „weil die Personalkosten schneller steigen als der Umsatz“ | GF 1B 1.6a | belegt | wörtlich | – |
| 23 | 47 | „eindeutig Kapazität. Nachfrage haben wir mehr als genug …“ | GF 1B 1.2a | belegt | wörtlich | – |
| 24 | 47, 57 | Personalmangel als Wachstumsbremse in der Region | GF 1C 1.4 | belegt | „Hier ist das Hauptproblem der Personalmangel.“ | – |
| 25 | 47 | Personalkostenquote 50 → 53 % | CFO 2B 1.5 | belegt | | – |
| 26 | 47 | Folgerung W1 → A6 | GF 1B 1.6a, 1B 1.2a, 1C 1.4, CFO 2B 1.5 | abgeleitet | Stufe richtig, aber schwach. Siehe Konsistenz und Gegenposition 2. | „abgeleitet, schwach“, Alternativen nennen |
| 27 | 52 | Direkte Kosten 10–15 T€/Jahr | CFO 2B 1.1 | belegt | | – |
| 28 | 57 | Rund 100.000 € gebundene Liquidität | CFO 2B 1.1 | belegt | | – |
| 29 | 57 | GF und CFO begründen das kleine Budget mit dem gesunkenen Gewinn | GF 1B 1.6a, CFO 2B 1.5 | abgeleitet | Kein „weil“: Beide stellen Gewinn und Budget nebeneinander. Nächster Beleg: „10.000 Euro sind 5 % unseres Jahresgewinns 2025“ (CFO 1A 1.1). | „stellen … neben den gesunkenen Gewinn“, CFO 1A 1.1 ergänzen |
| 30 | 57 | Teamthese W3 → Investitionen ist unbelegt | – | belegt | Bestätigt: Kein Volltext verbindet Liquidität mit Investitionen oder Wachstum. Die CFO nennt die 100 T€ nur als Folge der späten Rechnungen (CFO 2B 1.1), der GF nur „das Geld kommt spät“ (GF 1B 1.1a). Kennzeichnung korrekt. | – |

### Typ-Prüfung
Die Notiz ist lösungsneutral und stuft nichts als Agent ein. Einzige Typaussage: Cluster f „nur ohne KI“, deckt sich mit Kette 3 im [[Problemnetz]]. **Kein Mangel.**
Hinweis für Phase 3: Das Kern-Cluster a entspricht Kette 1, die das Netz als **Workflow** einstuft. Die [[Bewertungsmatrix]] gibt K1 nur einen „eng begrenzten“ Agent-Anteil. Der Auftrag verlangt Einsatzbereiche für KI-Agenten. Wer aus Cluster a einen Einsatzbereich macht, muss den Agent-Anteil eigens begründen.

### Konsistenz
- **W1 → A6 doppelt zu W1 → W2:** Das Netz hat schon W1 →a W2 mit fast derselben Begründung (GF 1C 1.3, 1B 1.6a, CFO 2B 1.7). Die Notiz nennt den Pfeil „neu“ und erwähnt W1 → W2 nicht. Wird W1 → A6 aufgenommen, muss W1 → W2 entfallen oder ausdrücklich ersetzt werden. Sonst zählt dieselbe Ableitung zweimal.
- **Offene Lücke nicht verknüpft:** [[Widersprüche & Datenlücken]], Netz-Lücke #5, fragt schon „Warum steigen die Personalkosten schneller als der Umsatz (Tarif, Neueinstellungen, Einarbeitungszeit)?“. Die Notiz verweist nur auf CFO 3.4 (abgelehnte Anfragen). Diese Frage misst den entgangenen Umsatz, prüft aber nicht, ob die Quote deshalb steigt.
- **Zwei Rechenwege für dieselbe Hürde:** Ursachen-Cluster und [[Problemkosten]] rechnen mit 30 % (Cluster a ab 167 Berichten, Entsorgung 225–377 h). Die [[Bewertungsmatrix]] rechnet mit 51,25 % (K1 ab 98 Berichten, K2 417–478 h). Die Notiz nennt ihre Basis nicht ausdrücklich und übernimmt bei der Entsorgung offenbar die höhere Zahl.
- **Kriterium 4 ungleich angewendet:** A1 bleibt für alle Cluster bestehen (Zeile 17). Nur Cluster e bekommt dafür ✗.
- **B3a/B3b:** Die Aufteilung ist durch Befund 3 im Problemnetz gedeckt („nur Letztere führen in die SBB-Schleife“). Ebenso durch BL 1A 1.4 und BL 1B 1.6a, mit den Einschränkungen in Zeile 6 und 7. Noch nicht nachgezogen in Netz, [[Problemkosten]] (Block FB) und der ID-Liste in `CLAUDE.md`. Das steht korrekt unter „Offen“.
- **Runde-3-Bezeichner:** „CFO 3.1/3.3/3.4“ und „BL 3.1“ heißen in [[Fragen 1B – Fassung 1]] „1B R2 3.1“ usw. Inhalt passt (Standardberichte, Drittverarbeitung, abgelehnte Anfragen, Prüfdauer).
- Regel „neueste Information gilt“: kein Konflikt. Es gibt nur Iteration 1.

### Mängelliste

| # | Schwere | Fundstelle | Mangel | Vorschlag |
|---|---|---|---|---|
| M1 | **schwer** | Z. 33 (Spalte 4), Z. 39 | Kriterium 4 „✓ durch Aufnahme von A3-Freigabe“ ist zirkulär. Ein Cluster um eine Ursache zu erweitern beseitigt den Blocker nicht. Ob die Prüfung schneller wird, ist offen (BL 3.1). Die Begründung trägt nur teilweise (Tabelle #17–19). **Übersehene Rest-Blocker:** (a) Vor-Ort-Arbeit bleibt beim Menschen: Probenahme und Fachbauleitung (GF 1C 1.1, 1A 1.1). Die Großen gewinnen mit „Personalkonzept mit zehn Namen“ (GF 1B 1.3b). (b) Die Startzeit, die als Prüfstein dient (Z. 16), hängt auch an Terminfindung (2–3 Wochen, bis Wohnungen zugänglich, BL 1B 1.1b) und Probenahme-Kapazität, nicht nur an Bürozeit. (c) Die CFO rechnet Stunden nur an, „wenn diese Stunden tatsächlich in zusätzlichen Aufträgen landen“ (CFO 1A 1.4). (d) Freigesetzte Zeit fällt verstreut bei ca. 9 PL an (rund 4 h je Bericht). Ob daraus ganze Aufträge werden, sagt niemand (**Annahme des Prüfers**, als Frage, nicht als Befund). (e) Die Vertraulichkeitsklauseln öffentlicher AG können das Berichtsvolumen schrumpfen lassen. Das steht schon unter Kriterium 3. | Spalte 4 für Cluster a auf **offen** setzen. Blocker (a)–(c) aufnehmen. Stärksten Beleg für den Prüfstau ergänzen (BL 1B 1.1b: bis zu einer Woche Liegezeit). Prüfstein Startzeit als nur teilweise von Cluster a beeinflusst kennzeichnen. |
| M2 | **schwer** | Gesamtaussage (nicht in der Notiz) | „Cluster a wirkt als einziges auf W1, W2 und W3“ steht nicht in der Notiz und folgt auch nicht aus ihr. Laut W2-Tabelle (Z. 49–53) erreichen alle drei W1-Cluster W2 über W1 → A6. W3 erreicht jedes W1-Cluster über W1 → B4 (Z. 56). Die Entsorgung wirkt auf W2 sogar doppelt (A6 und F1) und mit direkten Kosten (CFO 2B 1.1). Einen eigenen Pfad von Cluster a zu B4 (B1 → B4) gibt es im Netz nicht. B4 entsteht durch Liegezeit („weil die Baustellen vorgehen“), nicht durch Schreibdauer. | Aussage so nicht verwenden. Haltbar ist: „Cluster a hat den größten belegten Hebel auf W1; W2 und W3 erreicht es, wie alle W1-Cluster, nur als Folge von W1.“ |
| M3 | mittel | Z. 47, Z. 61 | W1 → A6: „abgeleitet“ ist richtig, aber ohne Alternativen und doppelt zu W1 → W2 (siehe Konsistenz). Gegenbelege: alte, festgeschriebene Rahmenvertragspreise dämpfen den Umsatz je Stunde (GF 1B 1.2b, CFO 2B 1.8; D5). Quereinsteiger werden selbst ausgebildet und sind erst nach 1,5–2 Jahren selbstständig (GF 1B 1.4a/b), Personalkosten laufen also dem Umsatz voraus (A1/A2 → A6, ebenfalls nur abgeleitet). Abwehrangebote „lohnen sich wenigstens“, wenn angenommen (CFO 2B 1.7), meist aber nicht (GF 1C 1.3). | „abgeleitet, schwach“. Alternativen D5 und A2 als gleichrangige Erklärungen nennen. W1 → W2 ersetzen statt ergänzen. Netz-Lücke #5 verlinken. |
| M4 | mittel | Z. 34 | „Entsorgung um 400 h“ ist zu optimistisch und mit der eigenen 30 %-Regel nicht vereinbar (Tabelle #14). Nach Aufteilung von B3 wird der Anteil aus dem Block FB eher kleiner. | Spanne 225–377 h plus unbekannter FB-Anteil. Ergebnis „unter 400 h, solange B3b und E1 nicht beziffert“ |
| M5 | mittel | Z. 35 (Spalte 4) | A1 als Rest-Blocker nur bei Cluster e. A1 bleibt für alle Cluster (Z. 17). | Begründen, warum A1 gerade e trifft (weniger Neue → kleinerer Einarbeitungshebel), oder für alle gleich bewerten |
| M6 | mittel | Z. 33, Z. 34 | Rechenbasis nicht genannt. Die Werte widersprechen der [[Bewertungsmatrix]] (98 vs. 167 Berichte, 417–478 vs. 225–377 h). | Satz „Alle Stunden mit 30 % nach [[Problemkosten]] Abschn. 4; die Bewertungsmatrix rechnet mit 51,25 %“ |
| L1 | leicht | Z. 16 | „Kunde will 3“: Code GF 1C 1.3 fehlt | ergänzen |
| L2 | leicht | Z. 19 | B3a „bleibt im Haus“ falsch, Einheitenfehler fehlen | siehe Tabelle #6 |
| L3 | leicht | Z. 20 | B3b „bei der Probenahme“, Entsorger-Pfad fehlt | siehe Tabelle #7 |
| L4 | leicht | Z. 33 | „(Annahme)“ am errechneten Wert 167 | siehe Tabelle #13 |
| L5 | leicht | Z. 36 | 48–288 h nur B7 | siehe Tabelle #16 |
| L6 | leicht | Z. 15 | B4 → W3 ohne Code | CFO 2B 1.1 |
| L7 | leicht | Z. 41 | Zitat mit falschem Code GF 1C 1.1 | GF 1B 1.2a |
| L8 | leicht | Z. 33 | „Cloud-Verarbeitung offen“ mit CFO 2B 1.3b | GF 2B 1.4b ergänzen |
| L9 | leicht | Z. 33, 39, 47 | Runde-3-Bezeichner weichen vom Fragenpapier ab | „1B R2 3.1“ usw. |

### Gegenpositionen

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| Cluster a ist Kern-Cluster für W1 | „Ihr macht das Schreiben schneller. Aber der Start nach 6 Wochen hängt an Terminfindung, Probenahme und Labor (BL 1B 1.1b, 1B 1.1d). Gewonnene Bürostunden verkürzen die Startzeit nicht.“ | In der Zeitaufschreibung (CFO 1C 1.3) erfassen, woran der Starttermin scheitert. Prüfstein auf PL-h umstellen, Startzeit nur als Nebenwirkung führen. |
| W1 → A6 | „Die Quote steigt wegen Gehältern, Neueinstellungen und Einarbeitung. Der Umsatz je Stunde ist durch alte Rahmenvertragspreise gedeckelt (D5). Mit Kapazität hat das nichts zu tun.“ | Bei der CFO: Umsatz, Personalkosten und Köpfe 2023–2025 (Netz-Lücke #5). Erst wenn der Umsatz bei gleichen Köpfen stagniert, trägt der Pfeil. |
| Cluster a wirkt als einziges auf W1–W3 | „Jedes W1-Cluster erreicht W2 über A6 und W3 über B4. Die Entsorgung wirkt auf W2 sogar doppelt und mit belegten F1-Eingängen.“ | Nicht entkräftbar mit heutigen Daten. Aussage umformulieren (M2). |
| A3-Freigabe als Engpass | „Blanco ist im Normalbetrieb kein Engpass. Prüfen kann auch ein erfahrener Kollege (BL 2B 1.4). Mehr KI-Entwürfe erhöhen die Prüflast eher (CFO 1A 1.4).“ | BL 3.1 (Prüfdauer) beantworten lassen. Liegezeit vor der Prüfung aus BL 1B 1.1b (bis zu einer Woche) als Beleg nutzen. |
| 400-h-Hürde für Cluster a | „Die Hürde hängt an einer Berichtsmenge, die niemand genannt hat. Das Volumen kommt fast nur aus Rahmenverträgen mit Vertraulichkeitsklauseln.“ | CFO 3.1 (Standardberichte 2025) und CFO 3.3 (Drittverarbeitung). Die Notiz nennt beide schon als Bedingungen. |

### Gesamturteil
Die Notiz ist sorgfältig. Die meisten Codes stimmen, Ableitungen und die Teamthese sind ehrlich gekennzeichnet. Die Prüfpunkte 1, 2 und 4 (B3-Aufteilung) halten im Kern. **Nicht tragfähig** ist Kriterium 4 für Cluster a (M1) und die Gesamtaussage „einziges Cluster auf W1–W3“ (M2). Beides muss vor TP 1 korrigiert werden. Nachbessern: **Projektmanager/Nutzer** (Verantwortliche der Notiz). **Analyst** für Netz-Pfeile (W1 → A6 statt W1 → W2) und B3a/B3b. **Quantifizierer** für die Entsorgungsspanne und den Hinweis auf die zwei Rechenwege in der [[Bewertungsmatrix]].

## Prüfung 18.11.2026 – Präsentation Zwischenstand Problemanalyse

**Prüfgegenstand:** 13 Folien (cover, fall, tafel, vault, team, schleife, netz, w1, w2, w3, hebel, offen, weiter), HTML im Scratchpad des Projektmanagers (`…/scratchpad/zwischenstand/project/slides/`). Geprüft: sichtbarer Text, Fußzeilen-Quellen, Sprechernotizen (`<aside>`). Abgleich mit den drei Volltexten der Iteration 1, [[Problemnetz]], [[Widersprüche & Datenlücken]], [[KI-Agent vs. Chatbot vs. Workflow]], `.claude/agents/*.md`, [[Richtlinien Präsentation]], Tafelbild 3 (`99 Quellen/Team-Artefakte/Tafelbilder Iteration 1/`).

**Vollprüfung, keine Stichprobe: 64 Aussagen** (jede Zahl, jedes Zitat, jede Tatsachenbehauptung). Ergebnis: **50 belegt · 8 abgeleitet · 3 unbelegt · 3 falsch.**

Nicht prüfbar: das Leitfrage-Zitat im Original (Vorlesungsfolie, PDF nicht renderbar). Geprüft nur gegen die Methodik-Notiz.

### Beleg-Prüfung

| # | Folie | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | cover | Titel nennt die drei Wirkungen W1–W3 | Problemnetz | belegt | | |
| 2 | fall | Projektentwickler, Kataster für drei Gebäude in vier Wochen | GF 1C 1.3 | belegt | | |
| 3 | fall | Zitat „Genau so ein Kunde, den wir wollen – und wir mussten passen.“ | GF 1C 1.3 | belegt | wörtlich | |
| 4 | fall | Titel „musste einen Wunschkunden absagen“ | GF 1C 1.3 | belegt | Grund für diesen Fall nennt der GF nicht ausdrücklich; Folie behauptet keinen. | |
| 5 | tafel | Tafelnotiz „Nachanalysen kosten rund 10 % der Projektzeit“ | Tafel 3 | belegt | steht so auf Tafel 3 | |
| 6 | tafel | Korrektur: 10 % PL-Zeit für alle Fehler und Behördenschleifen | BL 1C 1.3 | belegt | „Zusammen mit dem Behörden-Pingpong … bestimmt 10 %“ | |
| 7 | tafel (aside) | „jede Zahl im Wortlaut nachgeprüft“ | Prüfprotokoll 08.11. | **unbelegt** | Die Prüfung vom 08.11. war eine Stichprobe (45 Aussagen) am Problemnetz, keine Prüfung jeder Zahl. | „die tragenden Zahlen nachgeprüft“ |
| 8 | vault | rund 45 Notizen | Vault | belegt | 45 `.md` außerhalb `.claude/` | |
| 9 | vault | 16 Originalquellen | `99 Quellen/` | abgeleitet | 20 Dateien; 16 nur ohne die 4 Tafelbilder (seit 18.11. dort), und das HWR-Logo zählt mit. | Zahl neu zählen oder „rund 20“ |
| 10 | vault (aside) | Ordner 05 „bewusst noch fast leer“ | Vault | abgeleitet | 05 enthält Leitplanken, Bewertungsmatrix (Vorlage) und [[Kandidaten Einsatzbereiche]] mit K1–K4 (Entwurf). | „nur Entwürfe und Vorlagen“ |
| 11 | vault (aside) | Code-Erklärung CFO 2B 1.5 | CLAUDE.md | belegt | | |
| 12 | team | PM + fünf Fach-Agenten, Rollenbeschreibungen | `.claude/agents/*.md` | belegt | | |
| 13 | team | Fragen-Agent: höchstens 15 Fragen pro Woche | fragen-agent.md | belegt | „pro Iteration“, Iterationen wöchentlich | |
| 14 | team (aside) | Quantifizierer hat noch keine Problemkosten geliefert | `04 Probleme/` | belegt | `Problemkosten.md` fehlt | |
| 15 | team (aside) | Prüfer prüft nie eigene Ergebnisse | projektmanager.md | belegt | | |
| 16 | schleife | 7 Schritte, Zuständigkeiten | projektmanager.md (Wöchentliche Iteration) | belegt | | |
| 17 | schleife | höchstens 15 Fragen pro Iteration „laut Case-Vorgabe“ | Meilensteine (10–15 gewünscht), Entscheidungslog #2 | belegt | | |
| 18 | schleife (aside) | Prüfer stuft „jede Aussage“ als belegt/abgeleitet/unbelegt ein | pruefer.md | abgeleitet | Vier Stufen (auch „falsch“), in der Regel Stichprobe. | „stuft geprüfte Aussagen in vier Stufen ein“ |
| 19 | netz | 38 Probleme | Problemnetz | belegt | | |
| 20 | netz | 56 Pfeile | Problemnetz | belegt | | |
| 21 | netz | 40 belegt, 14 abgeleitet, 2 unbelegt | Problemnetz | belegt | | |
| 22 | netz | „19 von 38 Problemen“ | Problemnetz | belegt | Nachgezählt: C2, B1, B3, B2, W1, C3, A3, A2, B4, W3, C1, D1, D2, F1, W2, B6, E1, E2, A6 = 19 | |
| 23 | netz | Belegstatus der 17 gezeichneten Pfeile | Problemnetz (Pfeilliste) | belegt | Alle 17 stimmen: durchgezogen C2→B1, B1→B3, B3→B2, B2→W1, C3→A3, A3→A2, A2→W1, W1→B4, B4→W3, C1→D1, D2→F1, B6→E1, E1→E2, E2→F1, A6→W2; gestrichelt D1→D2, F1→W2. | |
| 24 | netz (aside) | Liquidität einzige durchgehend belegte Kette | Problemnetz | belegt | | |
| 25 | netz (aside) | Personalkosten einzige belegte Ursache von W2 | Problemnetz | belegt | | |
| 26 | netz | „die fünf Hauptketten, 19 von 38“ | Problemnetz | abgeleitet | A6 → W2 ist keine der fünf Ketten, ist aber in den 19 enthalten. | „fünf Ketten plus Personalkosten“ |
| 27 | w1 | 10–15 % aller Anfragen abgelehnt oder verschoben | GF 1C 1.3 | belegt | „ich schätze“ | |
| 28 | w1 | ein bis zwei pro Woche | GF 1C 1.3 | belegt | „ein, zwei“ | |
| 29 | w1 | Erster Grund: fehlende Kapazität | GF 1C 1.3 | belegt | | |
| 30 | w1 | 40–50 % Bürozeit | GF 1C 1.1 | belegt | „grob“ | |
| 31 | w1 | rund neun Projektleiter | GF 1B 1.8a | belegt | | |
| 32 | w1 | Fußzeile „CFO 1C 1.3 (nicht messbar)“; aside „die Bürozeit sei nicht messbar“ | CFO 1C 1.3 | **falsch** | Die CFO sagt: Minuten sind „nicht vorhanden“, und schlägt vor, sie vier Wochen lang aufzuschreiben. Messbar ist es also, nur nicht gemessen. | „nicht gemessen“ |
| 33 | w1 | Titel „Die Projektleiter sind der Engpass“ | GF 1A 1.4 | belegt | „die sind unser Engpass“. Code fehlt in der Fußzeile. | GF 1A 1.4 ergänzen |
| 34 | w1 | Titel „lehnt jede Woche Anfragen ab“ | GF 1C 1.3 | belegt | GF: „ablehnen oder schieben“, oft per Abwehrangebot | |
| 35 | w1 | 1–2 pro Woche = 10–15 % aller Anfragen | GF 1C 1.3 · CFO 2B 1.2 | abgeleitet | Passt nicht zusammen: Bei rund 1.400 Angeboten pro Jahr (CFO 2B 1.2) wären 10–15 % mindestens 140–210 im Jahr, also 3–4 pro Woche. 1–2 pro Woche sind 4–7 %. | als Widerspruch in [[Widersprüche & Datenlücken]] aufnehmen, GF fragen |
| 36 | w2 | Umsatzrendite gut 14 % → rund 11 % | CFO 2B 1.5 | belegt | | |
| 37 | w2 | Personalkostenquote 50 → 53 % | CFO 2B 1.5 | belegt | | |
| 38 | w2 | Titel „Rendite fällt, weil Personalkosten schneller steigen als der Umsatz“ | GF 1B 1.6a | belegt | GF spricht vom Gewinn („leicht gesunken“), nicht von der Rendite | |
| 39 | w2 (aside) | „GF und CFO nennen beide die Personalkosten als Ursache“ | CFO 2B 1.5 | abgeleitet | Die CFO nennt beide Zahlen nebeneinander, ohne „weil“. Als Ursache nennt sie nur der GF. Das Problemnetz sagt dasselbe (A6). | „GF nennt die Ursache, die CFO-Zahlen passen dazu“ |
| 40 | w2 (aside) | Abfallmanagement einstellig, Privatkunden kaum über Kosten | CFO 2B 1.6, 2B 1.8 | belegt | | |
| 41 | w2 (aside) | „Für Experimente ohne Ertrag ist kein Platz“ | CFO 2B 1.5 | belegt | | |
| 42 | w3 | Gutachten liegt 2–3 Wochen | BL 1B 1.1b | belegt | gilt für das Beispielprojekt, nicht als Durchschnitt | |
| 43 | w3 | Rechnung 3–4 Wochen nach der Feldarbeit | CFO 2B 1.1 | belegt | „im Schnitt“ | |
| 44 | w3 | öffentliche Kunden zahlen nach 55–60 Tagen | CFO 1C 1.2 | belegt | Bezugspunkt (ab Rechnung?) nennt die CFO nicht | |
| 45 | w3 | 100.000 € „dadurch“ gebunden (nach der Kette inkl. Zahlung) | CFO 2B 1.1 | abgeleitet | Die CFO führt die 100.000 € nur auf die 3–4 Wochen Rechnungsverzug zurück (1,5 Mio. × 3,5/52 ≈ 100.000). Das Zahlungsziel ist nicht enthalten. Die Folie legt das „dadurch“ hinter alle vier Schritte. | „100.000 € gebunden durch den Rechnungsverzug“ |
| 46 | w3 | rund 1,5 Mio. € Projektumsatz | CFO 2B 1.1 | belegt | Konsistenz mit 2B 1.6 bestätigt ([[Widersprüche & Datenlücken]]) | |
| 47 | w3 | jede zehnte Rechnung an öffentliche Kunden zurück | CFO 2B 1.1 | belegt | „Etwa jede zehnte B2G-Rechnung“ | |
| 48 | w3 (aside) | je Rückläufer 1 h, Zahlung 3–4 Wochen später | CFO 2B 1.1 | belegt | | |
| 49 | w3 (aside) | B2B zahlt nach rund 30 Tagen | CFO 1C 1.2 | belegt | | |
| 50 | w3 (aside) | „weil die Baustellen vorgehen“ (Blanco) | BL 1B 1.1b | belegt | wörtlich | |
| 51 | hebel | Leitfrage-Zitat | Methodik-Notiz | belegt | gegen die Notiz geprüft, Originalfolie nicht | |
| 52 | hebel (aside) | Probennummern, Grenzwerte, Einheiten, Fristen nach Regeln prüfbar | BL 1A 1.2 | abgeleitet | Grenzwerte und Fristen stehen in 1A 1.2. Probennummern und Einheiten stehen in BL 2B 1.4 (und 1A 1.4). | BL 2B 1.4 ergänzen |
| 53 | hebel (aside) | Tafel-Ideen Container-Sortierung, Waagendifferenz, Berichtskorrektur als Quick Win | Tafel 3 | belegt | | |
| 54 | hebel | Titel „offenen Lösungsweg sehen wir bisher nur in der Entsorgung“ | Methodik-Notiz, Kandidaten | **unbelegt** | Die eigene Methodik-Notiz stuft auch „Laborbericht mit unbekanntem Layout lesen, Proben zuordnen, Lücken erkennen und nachfragen“ als Agent ein. Die [[Kandidaten Einsatzbereiche]] geben K1 und K4 „mittel“ Agent-Charakter. Problemnetz Kette 1 nennt den Agent-Anteil ausdrücklich. | „am deutlichsten in der Entsorgung“ oder den Agent-Teil der Berichtskette nennen |
| 55 | hebel | Zeile „Entsorger finden, Absagen auswerten, Nachforderungen vorbereiten – Agent“ unter „Hebel laut Team“ | Problemnetz Kette 4 | **unbelegt** | Das Problemnetz sagt das Gegenteil: Diese agentischen Teile „stehen nicht im Hebel“. Die Zeile stammt aus der Methodik-Notiz. | Quelle der Zeile nennen (Methodik-Notiz) oder Spalte umbenennen |
| 56 | offen | „Projektzeiten erfasst niemand“ | CFO 1C 1.3 | **falsch** | CFO 1C 1.3 (auf derselben Karte zitiert): „Projektzeiten werden nur bei Stundenaufträgen sauber erfasst, bei Pauschalen schätzen die Projektleiter.“ | „Projektzeiten werden bei Pauschalen nur geschätzt“ |
| 57 | offen | Bürozeit und Absagen schätzt nur der GF | GF 1C 1.1, 1C 1.3 | belegt | | |
| 58 | offen | Rendite: nur Personalkosten belegt | Problemnetz | belegt | | |
| 59 | offen | Kein Teufelskreis belegt | Problemnetz (Warnbox) | belegt | | |
| 60 | offen | Anzahl Standardberichte pro Jahr fehlt | Widersprüche & Datenlücken | belegt | | |
| 61 | offen (aside) | mindestens 400 freigesetzte PL-Stunden pro Jahr | CFO 2B 1.5 | belegt | Kriterium für den Dauerbetrieb | |
| 62 | weiter | Abgabe am 16.12. | Meilensteine | belegt | | |
| 63 | weiter (aside) | Pilot höchstens 10.000 € extern in sechs Monaten | GF 1B 1.6a, CFO 1A 1.1 | belegt | Widerspruch #2 nicht erwähnt: GF 2B 1.4a nennt eine Laufzeit von höchstens drei Monaten. | „(Laufzeit 3 oder 6 Monate offen)“ |
| 64 | weiter (aside) | „Payback nach höchstens 12 Monaten (GF 1B 1.6a, CFO 1A 1.1, CFO 2B 1.5)“ | s. Befund | **falsch** | GF 1B 1.6a nennt kein Payback. GF 1A 1.4: „12 bis 18 Monaten“. CFO 1A 1.1 und 2B 1.4: 12 Monate Ziel, 18 Grenze. CFO 2B 1.5: „höchstens 18 Monaten“. Außerdem stammen die Leitplanken überwiegend von der CFO, nicht von der „Geschäftsführung“. | „Payback 12 Monate angestrebt, 18 Monate Grenze (GF 1A 1.4, CFO 1A 1.1, 2B 1.4)“ |

### Typ-Prüfung (Folie hebel)
| Hebel | Typ auf Folie | Urteil |
|---|---|---|
| Bericht aus Daten erzeugen und vorprüfen | Workflow | haltbar für die Vorprüfung (BL 1A 1.2, 2B 1.4). Für die Erzeugung aus uneinheitlichen Labor-PDFs (C4) nennt die Methodik-Notiz einen Agent-Anteil. Die Folie verschweigt ihn, deshalb ist ihr Titel (Nr. 54) nicht haltbar. |
| Wissensassistent mit Quellen | Chatbot (RAG) | haltbar (Methodik-Notiz: Frage-Antwort mit Quelle) |
| Projektzeiten erfassen | ohne KI | haltbar |
| Fristen, Vollständigkeit, Mengen prüfen | Workflow | haltbar (Methodik-Notiz nennt Fristwarnung und Mengenbilanz als Workflow; BL 1A 1.2) |
| Entsorger finden, Absagen auswerten, Nachforderungen vorbereiten | Agent | **angreifbar** (s. Gegenposition 2) |
| Abschlag · Rechnung formal prüfen | ohne KI · Workflow | haltbar |

Hier wird kein Workflow ausdrücklich als Agent verkauft. Die einzige Agent-Zeile steht aber auf dünnem Boden, und sie ist nicht „laut Team“ (Nr. 55).

Nebenbefund Folie team/schleife: Die eigene Wochenschleife ist ein fester Ablauf (aside: „der eigentliche Workflow unseres Teams“). Die Rollen darin heißen trotzdem „KI-Agenten“. Nach der Vorlesungsdefinition ist das angreifbar. Laut [[Richtlinien Präsentation]] soll in einer Problem-Präsentation „KI-Agent“ erst nach den Problemen fallen. Der Titel von Folie 5 nennt „KI-Agenten“ vor dem Problemteil. Die Regel erlaubt „unsere eigene Arbeit“ zuerst, der Begriff ist hier aber doppelt belegt.

### Konsistenz
- Problemnetz-Zahlen (38/56/40/14/2, 19 Knoten, Belegstatus aller 17 Pfeile) stimmen mit dem Stand vom 08.11.2026 überein.
- Neu entdeckt: 1–2 Ablehnungen pro Woche passen nicht zu 10–15 % aller Anfragen bei rund 1.400 Angeboten pro Jahr (Nr. 35). Steht noch nicht in [[Widersprüche & Datenlücken]].
- Widerspruch #2 (Pilot 3 vs. 6 Monate) ist offen, die Folie weiter nennt nur 6 Monate (Nr. 63).
- Die Hebel-Folie weicht von der Methodik-Notiz, vom Problemnetz (Kette 1 und 4) und von den Kandidaten ab (Nr. 54, 55).
- [[Richtlinien Präsentation]] enthält dieselbe falsche Formulierung „Laut CFO ist die Bürozeit nicht messbar (CFO 1C 1.3)“ wie Folie w1. Die Richtlinie ist nicht Gegenstand dieser Prüfung, sollte aber mit korrigiert werden.
- Richtlinie „höchstens ca. 30 Wörter pro Folie“: überschritten auf w3, hebel, offen, team (Gestaltung, nicht Beleg).

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| W1: Die PL sind der Engpass, Anfragen gehen verloren | „Ihre beiden Kernzahlen sind Schätzungen einer Person, und sie passen nicht einmal zueinander: 1–2 pro Woche sind keine 10–15 % von 1.400 Angeboten. Wie viele Aufträge gingen wirklich *nur* wegen der Kapazität verloren?“ | Widerspruch offen auf der Folie nennen. In Iteration 2 GF fragen: Ablehnungen der letzten 3 Monate mit Grund (Datenlücke #1). CFO: Angebote/Aufträge aus der bauAV (CFO 1C 1.3: Fallzahlen vorhanden). |
| W2: Rendite fällt wegen Personalkosten | „Das ist keine Ursache, das ist Buchhaltung: Steigt die Personalkostenquote um 3 Punkte, fällt die Rendite um etwa 3 Punkte. Warum steigen die Personalkosten schneller als der Umsatz, und was hat das mit Büroarbeit oder KI zu tun?“ | Datenlücke #5 (Warum steigen die Personalkosten?) in Iteration 2 an die CFO. Den Schritt W1 → W2 (Umsatz kann wegen des Engpasses nicht mitwachsen) bestätigen lassen; heute nur abgeleitet. |
| W3: 100.000 € gebunden, weil die Rechnung am Bericht hängt | „Von 3–4 Wochen Verzug sind 1–2 Wochen Laborzeit (BL 1B 1.1b), die kein Werkzeug verkürzt. Und 100.000 € Liquidität kosten bei einem Zins von wenigen Prozent nur einige Tausend Euro im Jahr. Ist das überhaupt ein relevantes Problem?“ | Hausgemachten Anteil trennen (BL: „Ein Teil ist aber hausgemacht“). Zinskosten oder Kreditlinie bei der CFO erfragen. Auf der Folie „gebunden“ statt Schadenshöhe sagen. |
| Hebel: Agent nur in der Entsorgung | „Entsorger anfragen, Absagen sammeln, Preisspiegel bauen ist ein fester Ablauf (GF 2B 1.8: ‚zehn E-Mails raus … in eine Tabelle‘). Der wirklich offene Teil, die Wahl des Entsorgungswegs, braucht laut Blanco ‚zwingend fachliche Beurteilung‘ (BL 1A 1.2), und entscheiden tut der Bauherr (BL 1B 1.3). Wo entscheidet Ihr Agent also selbst?“ | Konkret zeigen, welche Schritte vom Fall abhängen: Nachfassen bei Nicht-Antwort, Alternativen suchen, wenn ein Entsorger „doch nicht“ sagt (BL 1B 1.3), sechs verschiedene SBB-Nachforderungsgründe (BL 1B 1.6a). Abgrenzen, dass Bewertung und Vergabe beim Menschen bleiben. |
| Gesamt: Vorgehen mit KI-Agenten-Team | „Sie nennen einen festen Wochenablauf ‚Team aus KI-Agenten‘. Nach der Definition aus der Vorlesung ist das ein Workflow. Warum sollen wir Ihrer Agent/Workflow-Einstufung für Schadinsky glauben?“ | Auf Folie team von „KI-Assistenten mit festen Rollen“ sprechen oder den Widerspruch selbst benennen. |

**Stärkste Gegenposition zur ganzen Präsentation:** Alle drei Wirkungen stehen auf Zahlen einer einzigen Person oder auf einer einzigen Zeile pro Wirkung. Kein Weg von einem Büro-Problem zur sinkenden Rendite ist belegt, und die einzige belegte Ursache (Personalkosten) hat mit Büroarbeit nichts zu tun. Der Dozent wird fragen: „Wenn die Rendite wegen der Personalkosten fällt und Sie die Bürozeit nicht gemessen haben, woher wissen Sie, dass ein KI-Agent hier irgendetwas an Geld bewegt?“ Die Folie offen nimmt das teilweise vorweg, Folie w2 und der Titel der Folie hebel überdecken es aber.

### Mängel nach Schwere
**Schwer** (falsch oder unbelegt auf der Folie)
1. **offen**, Karte 1: „Projektzeiten erfasst niemand“ ist falsch (CFO 1C 1.3: bei Stundenaufträgen sauber erfasst). → „Bei Pauschalen werden Projektzeiten nur geschätzt.“
2. **w1**, Fußzeile „CFO 1C 1.3 (nicht messbar)“ und aside: falsch, die CFO schlägt eine Messung vor. → „nicht gemessen“.
3. **hebel**, Titel „nur in der Entsorgung“: unbelegt und im Widerspruch zur eigenen Methodik-Notiz, zum Problemnetz (Kette 1) und zu den Kandidaten. → „am deutlichsten in der Entsorgung“ oder den Agent-Anteil der Berichtskette nennen.
4. **hebel**, Agent-Zeile als „Hebel laut Team“: Das Problemnetz sagt ausdrücklich, dass diese Teile nicht im Hebel stehen. → Quelle „Methodik-Notiz“ angeben oder Spalte „Hebel“ nennen.

**Mittel**
5. **w1**: 1–2 pro Woche und 10–15 % widersprechen sich bei rund 1.400 Angeboten (CFO 2B 1.2). → offen sagen, in Widersprüche aufnehmen, GF fragen.
6. **w3**: „100.000 € dadurch“ hinter der ganzen Kette inkl. Zahlungsziel. Die CFO bezieht sie nur auf den Rechnungsverzug. → „durch den Rechnungsverzug gebunden“.
7. **weiter** (aside): „Payback höchstens 12 Monate“ mit falschen Codes (GF 1B 1.6a ohne Payback, CFO 2B 1.5 sagt 18). → „12 angestrebt, 18 Grenze (GF 1A 1.4, CFO 1A 1.1, 2B 1.4)“.
8. **team**: „KI-Agenten“ für einen festen Wochenablauf, vor dem Problemteil. Angreifbar nach der eigenen Methodik und der Richtlinie zur Problem-Präsentation. → Begriff anpassen oder Spannung offen benennen.
9. **tafel** (aside): „jede Zahl im Wortlaut nachgeprüft“ ist zu viel; es war eine Stichprobe. → „die tragenden Zahlen“.

**Leicht**
10. **w2** (aside): „GF und CFO nennen beide die Personalkosten als Ursache“. Die CFO nennt nur die Zahlen. → „GF nennt die Ursache, die CFO-Zahlen passen dazu“.
11. **w1**: Fußzeile ohne GF 1A 1.4 für „Engpass“ im Titel.
12. **hebel** (aside): BL 1A 1.2 belegt Probennummern und Einheiten nicht. → BL 2B 1.4 ergänzen.
13. **weiter** (aside): Pilot „in sechs Monaten“ ohne Hinweis auf Widerspruch #2 (GF 2B 1.4a: höchstens drei Monate).
14. **netz**: „die fünf Hauptketten, 19 von 38“ enthält A6, das keine Kette ist. → „fünf Ketten plus Personalkosten“.
15. **vault**: „16 Originalquellen“ (heute 20 Dateien) und „Ordner 05 fast leer“ (enthält K1–K4-Entwurf).
16. **schleife** (aside): Der Prüfer stuft nicht „jede Aussage“ in drei Stufen ein, sondern Stichproben in vier Stufen.
17. **w3**: „Gutachten liegt 2–3 Wochen“ stammt aus dem Beispielprojekt (BL 1B 1.1b), nicht aus einem Durchschnitt.
18. Wortzahl über 30 auf w3, hebel, offen, team (Richtlinie Abschnitt 3).

**Nachbessern:** Projektmanager (Folien). Analyst: Widerspruch „1–2 pro Woche vs. 10–15 %“ in [[Widersprüche & Datenlücken]] aufnehmen. Richtlinie Präsentation: Satz „Bürozeit nicht messbar“ korrigieren (Verantwortlicher: Projektmanager).

## Prüfung 08.11.2026 – `04 Probleme/Problemnetz.md`

**Prüfgegenstand:** 4 Befunde, 5 Ketten, 3 Teufelskreise, Problemtabellen (Stichprobe), Pfeilliste (L120–173). Abgleich mit [[Volltext Iteration 1 – Ernie Schadinsky]], [[Volltext Iteration 1 – Gisela von Alexingen]], [[Volltext Iteration 1 – Matteo Blanco]]. Die Pfeilliste im Markdown ist identisch mit `EDGES` in `99 Quellen/Team-Artefakte/Problemnetz Schadinsky.html` (54 Pfeile, maschinell verglichen).

**Stichprobe: 45 Aussagen.** Davon 30 von 44 belegten Pfeilen (68 %), alle 10 abgeleiteten Pfeile, 5 weitere Aussagen (Schwere W1, Befund 3, Personenmarker/Codes in Tabellen). Ergebnis: **28 belegt · 14 abgeleitet · 3 unbelegt · 0 falsch.**

Zeilenangaben (L…) beziehen sich auf `04 Probleme/Problemnetz.md`.

### A. Die 10 als abgeleitet markierten Pfeile

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Problemnetz L170 | W1 → B3 „Zeitdruck erzeugt Fehler“ (schließt R1) | eigene Ableitung | **unbelegt** | Keine Ausgangsaussage im Volltext. Gesucht in allen drei Texten nach Zeitdruck/Hektik/Überlastung als Fehlerursache: nicht gefunden. Die genannten Fehlerursachen sind methodisch: Abtippen und Copy-and-paste (GF 2B 1.8, BL 1A 1.4), fehlende Checkliste (BL 2B 1.4), vergessener Parameter ohne Ursache (BL 1B 1.1d). Der Pfeil ist eine Annahme, kein Schluss aus mehreren Aussagen. | Als „Annahme“ kennzeichnen, nicht als „abgeleitet“. In Iteration 2 an BL fragen. |
| 2 | L171 | W1 → C3 „keine Zeit, Wissen aufzuschreiben“ (schließt R2) | eigene Ableitung (GF 1B 1.4b) | **abgeleitet** | GF 1B 1.4b sagt nur, dass Wissen in Köpfen und Akten steckt und Erfahrene bei der Einarbeitung Zeit verlieren, nicht, dass Zeitmangel die Dokumentation verhindert. Besser stützt GF 1B 1.6a: „nur ein internes Projekt zur Zeit, sonst bleibt das Tagesgeschäft liegen“. | Quelle auf GF 1B 1.6a ändern oder ergänzen. Bleibt abgeleitet. |
| 3 | L173 | W2 → C2 „kleines Budget, nur ein internes Projekt zur Zeit“ (schließt R3) | GF 1B 1.6a | **abgeleitet (schwach)** | Zwei Probleme: (a) Die Grenze „ein internes Projekt zur Zeit“ begründet der GF mit dem Tagesgeschäft, also mit Kapazität (W1), nicht mit der Rendite (W2). (b) W2 → kleines Budget ist vertretbar (GF 1B 1.6a: Gewinn gesunken, dann Budgetrahmen; CFO 2B 1.5: „Für Experimente ohne Ertrag ist kein Platz“). Budget → Medienbrüche sagt aber niemand. Als Ursachen von C2 nennt der Volltext die fehlende bauAV-Schnittstelle (CFO 1A 1.3, 2B 1.3a) und Gewohnheit („nur nie konsequent genutzt“, BL 1A 1.3). | Begründung korrigieren: Teil (a) gehört zu W1. Für W2 → Budget den CFO-Code 2B 1.5 ergänzen. |
| 4 | L172 | A2 → A3 „Neue fragen die Erfahrenen“ | BL 1B 1.7b | **abgeleitet** | BL 1B 1.7b sagt „die Kollegen“ fragen ihn ca. zehnmal am Tag, nicht ausdrücklich die Neuen. GF 1B 1.4b („Die Erfahrenen verlieren während der Einarbeitung … Zeit“) stützt den Zusammenhang. Die Kennzeichnung ist korrekt. | GF 1B 1.4b als Zweitquelle ergänzen. |
| 5 | L124 | B10 → B3 „Fehler fallen erst spät auf“ | BL 2B 1.4 | **abgeleitet** | Korrekt gekennzeichnet. BL 2B 1.4 (Checkliste „nur im Kopf“) plus BL 1A 1.4 (Fehler fallen erst auf, „wenn der Entsorger danach fragt“). | BL 1A 1.4 ergänzen. |
| 6 | L141 | C1 → D4 „Auslastung ist nicht messbar“ | CFO 2B 1.7 | **abgeleitet** | CFO 2B 1.7: kein Planungstool, Outlook und Excel. Den Bezug zur fehlenden Zeiterfassung stellt sie dort nicht her, aber in CFO 1C 1.3 („Fallzahlen ja, Minuten nein“). Die Begründung liest sich wie ein Zitat, ist aber keines. | Ok. CFO 1C 1.3 ergänzen. |
| 7 | L143 | D1 → D5 „Preise werden nicht nachgezogen“ | eigene Ableitung | **unbelegt** | Keine Stütze. Der Volltext nennt eine andere Ursache: Preise in Rahmenverträgen sind „über Jahre festgeschrieben“ (GF 1B 1.2b), Vertragsmuster der öffentlichen Hand (GF 1B 1.1b). Das widerspricht dem Pfeil nicht direkt, deshalb nicht „falsch“. | Pfeil streichen oder als Annahme führen. Ursache „Festpreise im RV“ prüfen. |
| 8 | L144 | D1 → D2 „Pauschalen ohne Erfahrungswerte kalkuliert“ | eigene Ableitung | **abgeleitet (unscharf)** | CFO 1C 1.3: Bei Pauschalen „schätzen die Projektleiter“. Das stützt *zu niedrig kalkulierte* Pauschalen. D2 ist aber definiert als „ohne Absicherung“ gegen Verzögerung und Analyseverfall (L90, GF 1B 1.1b), und das ist eine Frage des Vertrags, nicht der Nachkalkulation. Begründung und Definition von D2 passen nicht zusammen. | D2-Definition oder Pfeilbegründung angleichen. |
| 9 | L146 | D4 → W1 „Bauchgefühl statt Planung“ | CFO 2B 1.7 | **abgeleitet (schwach)** | „zu viel Bauchgefühl, zu wenig System“ ist belegt (CFO 2B 1.7), bezieht sich aber auf die Auftragsannahme. Dass fehlende Planung den Engpass *verursacht*, sagt niemand. Als Ursache des Engpasses nennen GF 1B 1.2a und 1B 1.4a fehlende Fachkräfte. | In Iteration 2 bestätigen lassen. Sonst ist Befund 1 („vier Stränge“) nur mit drei belegten Strängen haltbar. |
| 10 | L169 | B8 → W2 „Personalkosten der Verwaltung“ | CFO 1A 1.2 | **abgeleitet (schwach)** | Die CFO beziffert die Routinelast, relativiert aber selbst: Die Hälfte davon wären „rund 30.000 Euro“, „Der größere Hebel liegt bei den Projektleitern“. Einen Bezug zur *sinkenden* Rendite stellt sie nicht her. | Ok als abgeleitet. Gewicht im Netz gering halten. |

### B. Stichprobe belegter Pfeile (30 von 44), Hauptpfade der Ketten zuerst

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 11 | L121 | C2 → B1 (K1) | BL 1B 1.6b | belegt | „Heute tippen wir alles noch einmal ab.“ | – |
| 12 | L122 | C5 → C2 | CFO 2B 1.3a | belegt | Nur Schnittstelle zu mobiplan und DATEV-Export. | – |
| 13 | L120 | C4 → B1 | BL 1A 1.3 | belegt | BL 1A 1.3 belegt das Format (PDF je Labor anders). Das Abtippen selbst steht in CFO 2B 1.1 und GF 2B 1.8. | CFO 2B 1.1 ergänzen. |
| 14 | L123 | B1 → B3 (K1) | GF 2B 1.8 · BL 1A 1.4 | belegt | GF: „Reine Fleißarbeit mit Fehlerrisiko“. BL: Copy-and-paste, „Turnhalle“ im Kita-Gutachten. | – |
| 15 | L126 | B3 → B2 (K1, R1) | BL 1C 1.3 | belegt | Die 10 % PL-Zeit gelten für Korrekturen „zusammen mit dem Behörden-Pingpong“. B3 allein ist also weniger. Das steht korrekt in L65. | – |
| 16 | L125 | B1 → B2 (R3) | BL 1B 1.2 | belegt | „gut einen Arbeitstag“ je Standardbericht. | – |
| 17 | L129 | B2 → W1 (K1, R1, R3) | GF 1B 1.2a | belegt | „Jede Stunde … am Schreibtisch … fehlt uns auf der Baustelle“. | – |
| 18 | L131 | **W1 → W2** (K1, K2, R3) | GF 1C 1.3 | **abgeleitet** (als b geführt) | GF 1C 1.3 belegt die Ablehnungen und den Ärger über verlorene B2B-Kunden. Dass dies die Rendite *senkt*, sagt niemand. Als Ursache des Rückgangs nennen beide „Personalkosten schneller als Umsatz“ (GF 1B 1.6a) bzw. die Personalkostenquote 50 → 53 % (CFO 2B 1.5). Abwehrangebote mit 30–50 % Aufschlag „lohnen sich wenigstens“ (CFO 2B 1.7). | Auf „a“ herabstufen. Kette über B2B-Margen (GF 1B 1.1a, CFO 2B 1.6) ausdrücklich als Schluss kennzeichnen. |
| 19 | L130 | W1 → F3 | GF 1B 1.3b | belegt | Start in 2 vs. frühestens 6 Wochen. | – |
| 20 | L133 | C3 → A3 (K2, R2) | BL 1B 1.7b | belegt | Kein Wiki, man fragt Blanco oder den Abfall-Kollegen. | – |
| 21 | L135 | A3 → A2 (K2, R2) | GF 1B 1.4b | belegt | Wissen „in den Köpfen der erfahrenen Kollegen“ als Grund der langen Einarbeitung. | – |
| 22 | L138 | A2 → W1 (K2, R2) | GF 1B 1.4b | belegt | 1,5–2 Jahre, Erfahrene verlieren Zeit. Gestützt durch GF 1B 1.5a. | – |
| 23 | L137 | A1 → W1 | GF 1B 1.4a | belegt | Besetzung „ein halbes Jahr oder länger“. Dazu GF 1B 1.2a. | – |
| 24 | L140 | C1 → D1 (K3) | CFO 2B 1.7 | belegt | Fast wörtlich: „Nachkalkulation scheitert an der fehlenden Projektzeiterfassung“. | – |
| 25 | L142 | D1 → F1 (K3) | GF 1B 1.1a | **abgeleitet** (als b geführt) | Der GF sagt: Abfallmanagement ist Beifang, „weil wir den Aufwand regelmäßig unterschätzen“. Das Wort Nachkalkulation fällt bei ihm nicht. Die Verbindung zu D1 entsteht erst mit CFO 2B 1.7. Leichter Mangel. | Als Kombination GF 1B 1.1a + CFO 2B 1.7 kennzeichnen. |
| 26 | L148 | **F1 → W2** (K3, K4) | CFO 2B 1.6 | **abgeleitet** (als b geführt) | CFO 2B 1.6 belegt die *niedrige* Marge von Abfallmanagement und Privatkunden. W2 ist aber eine *sinkende* Profitabilität (14 → 11 %). Ein gleichbleibend niedriger DB erklärt keinen Rückgang, solange nicht belegt ist, dass der Anteil dieser Leistungen gewachsen ist. | Herabstufen oder W2 als „niedrige/sinkende Profitabilität“ umdefinieren. Datenfrage an CFO. |
| 27 | L168 | F2 → W2 | CFO 2B 1.6 | **abgeleitet** (als b geführt) | Wie #26: 20–25 % DB bei B2G erklären das Niveau, nicht den Rückgang. | Wie #26. |
| 28 | L150 | B6 → E1 (K4) | BL 1B 1.6a | belegt | Analysen „zu alt“ als SBB-Grund, manuelle Fristenliste, Analyse abgelaufen. | – |
| 29 | L151 | B3 → E1 | BL 1B 1.6a | belegt | „Deklarationsanalyse ist unvollständig, Parameter fehlen.“ | – |
| 30 | L155 | E1 → E2 (K4) | BL 1B 1.1d | belegt | „Jede dieser Schleifen kostet locker zwei bis drei Wochen.“ | – |
| 31 | L158 | E2 → F1 (K4) | GF 2B 1.6 | belegt | Halbes Jahr je Fraktion, „Verdienen tun wir daran kaum etwas“. | – |
| 32 | L156 | E1 → F1 | CFO 2B 1.1 | belegt | 10.000–15.000 € nicht weiterberechenbar. | – |
| 33 | L163 | W1 → B4 (K5) | BL 1B 1.1b | belegt | Gutachten liegt 2–3 Wochen, „weil die Baustellen vorgehen“. Dazu BL 1B 1.2 („unser Schreibtisch“). | – |
| 34 | L164 | B4 → W3 (K5) | CFO 2B 1.1 | belegt | Rechnung 3–4 Wochen nach Feldarbeit, „weil sie am Bericht hängen“, ca. 100 T€ gebunden. | – |
| 35 | L165 | E4 → W3 | CFO 2B 1.1 | belegt | Jede 10. B2G-Rechnung, +3–4 Wochen. | – |
| 36 | L154 | E6 → E2 | BL 1B 1.4a | **abgeleitet** (als b geführt) | Belegt sind Mehrkosten von 1.000–3.000 €, Nachanalysen und „Ärger mit dem Entsorger“. Wartezeit nennt BL hier nicht. Sie folgt erst mit BL 1C 1.3 (Nachanalyse = zwei Wochen Wartezeit). | Als abgeleitet kennzeichnen oder Ziel auf F1 (Mehrkosten) ändern. |
| 37 | L160 | B5 → F1 | GF 1C 1.2 | belegt | „steckt meist in einer Pauschale, die den Aufwand nie deckt“. | – |
| 38 | L153 | B11 → E1 | BL 1B 1.4b | belegt | Mengenerhöhung, „und dann wieder die SBB“. Nuance: Das ist ein neues Verfahren, keine Nachforderung im engeren Sinn. | Kein Handlungsbedarf. |
| 39 | L139 | A3 → B4 | BL 1B 1.7a | belegt | Berichtsfreigaben „stauen sich“, aber nur bei Ausfall (zwei Wochen). Im Normalbetrieb gilt der Pfeil nicht. | Bedingung „bei Ausfall“ in die Begründung. |
| 40 | L161 | E3 → F1 | GF 1B 1.1b | belegt | „laufen unsere Stunden weiter, das Honorar nicht“. | – |

### C. Weitere Aussagen (Schwere W1, Befund 3, Tabellen)

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 41 | L37, L64 | PL 40–50 % der Zeit im Büro | GF 1C 1.1 | belegt (**Schätzung**) | Wörtlich „grob 40 bis 50 %“, nur der GF. Laut CFO nicht messbar (CFO 1C 1.3 „Minuten nein“, 2B 1.2). Die Warnbox L37 ist korrekt. | – |
| 42 | L37, L46 | 10–15 % der Anfragen abgelehnt/verschoben | GF 1C 1.3 | belegt (**Schätzung**) | „ich schätze 10 bis 15 %“. In der Zahl stecken laut GF auch Privataufträge, Projekte außerhalb der Region und Ausschreibungen mit unrealistischen Fristen. Kapazität ist nur „an erster Stelle“. L46 („Mehr Nachfrage als Kapazität: 10–15 %“) schreibt die ganze Quote dem Engpass zu. | L46 präzisieren: „davon überwiegend Kapazität (GF-Schätzung)“. |
| 43 | L46 | W1 Quelle „CFO 1A 1.2“, Marker CFO ● | CFO 1A 1.2 | abgeleitet | CFO 1A 1.2 handelt von der Verwaltungslast. Der PL-Satz dort stützt B2, nicht den Engpass. Direkter wäre CFO 2B 1.7 („Fehlt die Kapazität …“). Die CFO ist beim Kapazitätsnutzen eher skeptisch (CFO 1A 1.4: „nur, wenn diese Stunden tatsächlich in zusätzlichen Aufträgen landen“). | Code auf CFO 2B 1.7 ändern, Marker ggf. ○. |
| 44 | L54–55 | BL ○ bei A1 (und A2) | – | unbelegt | Im BL-Volltext gesucht (Einarbeitung, Stelle, besetzen, neue Kollegen): nicht gefunden. | Marker auf „–“ oder Fundstelle nennen. |
| 45 | L18 | Befund 3: fehlender Parameter → erst Korrekturschleife, später SBB-Nachforderung, 2–3 Wochen | BL 1A 1.4, 1B 1.6a, 1B 1.1d | belegt | Alle Teile belegt. Nuance: In BL 1A 1.4 fragt zuerst der *Entsorger* nach dem Parameter, nicht die SBB. | – |

### Teufelskreise: Gesamturteil

| Kreis | Pfeile | Urteil |
|---|---|---|
| **R1 Fehler** (L31) | W1→B3 **unbelegt** · B3→B2 b · B2→W1 b | **Hypothese.** Der schließende Pfeil hat keine Stütze im Volltext. Die Interviews erklären B3 vollständig über die Methode (B1, B10), ohne Zeitdruck. Hochstufen ist nicht möglich. |
| **R2 Wissen** (L32) | W1→C3 a · C3→A3 b · A3→A2 b · A2→W1 b · (A2→A3 a) | **Plausibelster Kreis.** Die drei Pfeile im Kreis sind belegt. Der schließende Pfeil lässt sich mit GF 1B 1.6a (Tagesgeschäft verdrängt interne Projekte) besser stützen als mit der angegebenen Quelle. Bleibt abgeleitet. |
| **R3 Budget** (L33) | W2→C2 a (schwach) · C2→B1 b · B1→B2 b · B2→W1 b · **W1→W2 a** (als b geführt) | **Schwächster Kreis.** Er schließt sich über *zwei* abgeleitete Pfeile, nicht über einen. Die zitierte Stelle (GF 1B 1.6a) begründet die Projektbremse mit dem Tagesgeschäft (W1), nicht mit der Rendite (W2). Als Ursache für W2 nennen GF und CFO die Personalkosten. |

**Hochstufungen:** keine. Für W1→B3, W1→C3 und W2→C2 gibt es keinen direkten Beleg. **Herabstufungen:** W1→W2, F1→W2, F2→W2, D1→F1 und E6→E2 von b auf a, W1→B3 und D1→D5 von a auf „Annahme/unbelegt“. Danach: **39 belegt, 13 abgeleitet, 2 unbelegt** (die 14 nicht geprüften b-Pfeile unverändert gezählt).

### Nachzählung der Befunde (aus Pfeilliste L120–173)

| Befund | Behauptung | Nachgezählt | Urteil |
|---|---|---|---|
| 1 (L16) | W1: 4 Pfeile hinein, 5 heraus | Hinein: B2 b, A1 b, A2 b, **D4 a**. Heraus: F3 b, B4 b, W2 (b, laut Prüfung a), **B3 a**, **C3 a** | Zahlen stimmen. Belegt sind aber nur **3 hinein und 2 heraus** (nach Herabstufung von W1→W2). „Bis in Fehlerquote und Wissenslücken“ beruht nur auf abgeleiteten Pfeilen. Das wird im Befund nicht offengelegt. |
| 2 (L17) | C2, C4, C5 erreichen über belegte Pfeile 11–12 Probleme und alle drei W | C2 = 11, C4 = 11, C5 = 12, jeweils W1, W2, W3 | **Stimmt**, auch nach den Herabstufungen (W2 bleibt über B3→E1→F1… erreichbar). Aber: C2 und C4 haben je nur *einen* ausgehenden Pfeil (→ B1). Ihre Reichweite ist die von B1 (10) plus 1. B3 erreicht 9, C3 8. Das Maß belohnt die Lage weit vorn im Netz, nicht die Stärke der Wirkung. Siehe Gegenposition. |
| 3 (L18) | B3 verbindet Büro- und Entsorgungskette | B3→B2 b, B3→E1 b | **Stimmt.** |
| 4 (L19) | In F1 münden acht Ursachen | D1, D5, B9, E1, E2, B5, E3, D2, alle als b geführt | **Stimmt (8).** D1→F1 ist nach Prüfung eher abgeleitet (#25), dann 7 belegt + 1 abgeleitet. |

Kopfzahlen L9 (37 Probleme, 54 Pfeile, 44 b / 10 a) und alle Aktiv/Passiv-Werte in den Tabellen stimmen mit der Pfeilliste überein (vollständig nachgezählt).

### Typ-Prüfung

Maßstab: [[KI-Agent vs. Chatbot vs. Workflow]], Leitfrage „Steht der Lösungsweg vorher fest?“. Geprüft: Spalten „Hebel“ und „KI-Bezug“, L24–28.

| Kette | Hebel laut Team | KI-Bezug | Einstufung nach Methodik | Befund |
|---|---|---|---|---|
| K1 (L24) | Bericht aus Daten erzeugen + automatisch vorprüfen | hoch | Vorprüfung = **Workflow**. Probennummern, Grenzwerte, Einheiten und Fristen sind laut BL „nach klaren Regeln prüfbar“ (BL 1A 1.2, 2B 1.4). Methodik-Tabelle: Grenzwertvergleich = Workflow. Berichtsentwurf aus Daten = **Workflow mit KI-Extraktion/Textgenerierung**. Ein Agent-Anteil wäre nur das Lesen unbekannter Laborlayouts, das Erkennen von Lücken und das Nachfragen. Das steht nicht im Hebel. | „hoch“ vermischt KI-Bezug und Agent-Bezug. Genau das ist die in der Methodik-Notiz beschriebene „Falle für die Präsentation“. |
| K2 (L25) | Wissensassistent mit Quellenangabe | hoch | **Chatbot/RAG** (Methodik-Tabelle: „Welcher Grenzwert gilt …?“ = Chatbot/RAG) | Kein Agent. „hoch“ stimmt für KI, nicht für Agent. |
| K3 (L26) | Projektzeiten erfassen | gering | **ohne KI** | Korrekt eingestuft. |
| K4 (L27) | Fristen, Vollständigkeit, Mengen vor Einreichung prüfen | hoch | **Workflow.** Die Methodik-Notiz nennt Fristwarnung und Mengenbilanz ausdrücklich als Workflow. Vollständigkeit ist laut BL 1A 1.2 regelbasiert. | **Deutlichster Fall: Ein Workflow wird als KI-Hebel „hoch“ dargestellt.** Die agentischen Teile, die die Methodik in diesem Bereich sieht (Entsorger finden, Absagen auswerten, Nachforderung vorbereiten), stehen nicht im Hebel. |
| K5 (L28) | Rechnung vom Bericht entkoppeln (Abschlag), Formalien prüfen | mittel | Abschlag = **organisatorisch, ohne KI**. Formalprüfung = **Workflow**. | „mittel“ ist zu hoch. |

**Ergebnis:** Keiner der fünf Hebel ist in der jetzigen Formulierung ein Agent im Sinne der Vorlesung. Die Spalte „KI-Bezug“ sollte entweder in „Typ (Agent / Workflow / RAG / ohne KI)“ umbenannt oder um diese Angabe ergänzt werden. Das ist eine Prüfanmerkung zur Darstellung, keine Lösungsempfehlung.

### Konsistenz

- **Warnbox L36 unvollständig.** Sie nennt drei abgeleitete Kreispfeile. Es fehlen A2→A3 (Teil von R2, im HTML ebenfalls in `LOOPS`) und W1→W2. W1→W2 ist als „b“ geführt, ist aber nach Prüfung abgeleitet (#18).
- **Befund 1 (L16)** legt nicht offen, dass 3 der 9 W1-Pfeile abgeleitet sind (nach Prüfung 4).
- **W2-Definition.** „Sinkende Profitabilität“ (L47) wird von F1 und F2 nur als Niveau erklärt (#26, #27). Die Interviews nennen eine andere Ursache des Rückgangs (Personalkosten, GF 1B 1.6a, CFO 2B 1.5), die im Netz als Problem fehlt.
- **Benennung R3:** im Markdown „Budget“ (L33), im HTML „Investitions-Kreis“ (HTML L533). Einheitlich benennen.
- **Zitat D1 (L89):** „Wir unterschätzen den Aufwand regelmäßig“ steht in Anführungszeichen. Im Volltext heißt es „weil wir den Aufwand regelmäßig unterschätzen“, und zwar nur bezogen auf das Abfallmanagement (GF 1B 1.1a). Sinngemäß richtig, als wörtliches Zitat ungenau.
- **Problem-IDs:** A5 und D6 (L11) liegen außerhalb der ID-Liste in `CLAUDE.md` (A1–A4, D1–D5). Unschädlich, da ausdrücklich nicht im Netz. Die ID-Liste sollte sie aber erwähnen oder die Notiz sie anders benennen.
- **Zahlen gegen [[Kennzahlen & Finanzen]] und [[Personal & Kapazität]]:** 10–15 % Ablehnungen, 40–50 % Bürozeit, 10 % PL-Zeit für Korrekturen, 14 → 11 % Rendite, 50 → 53 % Personalkostenquote, ca. 100 T€ Liquidität, 10–15 T€ Nachforderungen, 55–60 Tage B2G stimmen überall überein.
- **[[Widersprüche & Datenlücken]]:** Keiner der dort offenen Widersprüche (Mitarbeiterzahl, Pilotlaufzeit, Auslastung 80/85 %) wird im Problemnetz verwendet. Die Regel „die neueste Information gilt“ ist daher nicht berührt. Die Datenlücken „Bürozeitanteil 40–50 %?“ und „Welche Ablehnungen wären mit mehr Kapazität gewonnen worden?“ passen zur Warnbox L37 und zu Mangel #42.
- **Pfad-Hinweis (nicht Problemnetz):** `CLAUDE.md` verweist auf `04 Probleme/Widersprüche & Datenlücken.md`. Die Datei liegt in `04 Probleme/`. Die Ordnertabelle in `CLAUDE.md` gibt noch die alte Struktur wieder.
- **HTML und Markdown:** Pfeilliste identisch (54/54).

### Gegenpositionen

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| **B1 Kapazitätsengpass ist die Drehscheibe** | „Die Drehscheibe dreht sich nur, weil ihr sie mit abgeleiteten Pfeilen gebaut habt. Belegt sind 3 Zuflüsse und 2 Abflüsse. Außerdem beruhen 40–50 % Bürozeit und 10–15 % Ablehnungen auf Schätzungen einer Person, und in den 10–15 % stecken auch Ablehnungen wegen Region und Privatkunden.“ | Iteration 2: GF fragen, wie viele der Ablehnungen der letzten 3 Monate *nur* an der Kapazität scheiterten. BL/PL fragen, ob Fehler unter Zeitdruck häufiger werden. Baseline-Zeitaufschreibung (CFO 1C 1.3) für den Bürozeitanteil. |
| **B2 Datenbrüche reichen am weitesten** | „Reichweite zählt nur Pfeile, keine Stärke. C2 und C4 haben genau einen Ausgang (→ B1). Ihre Reichweite ist die von B1. Jedes Problem weit vorn im Netz wirkt so ‚breit‘. Wie viel Stunden oder Euro hängen tatsächlich an den Medienbrüchen?“ | Pfeile gewichten (Stunden/€ aus Problemkosten). Iteration 2: BL fragen, wie viel Zeit je Standardbericht auf Übertragen entfällt (Abgrenzung zu den 70 % Regelarbeit, BL 1A 1.2). |
| **B3 Fehler kosten doppelt** | „Unter B3 werden Berichtsfehler (Probennummern, Copy-and-paste) und Laborauftragsfehler (fehlender Parameter) zusammengefasst. Nur Letztere führen zur SBB-Schleife. Wie oft geht eine SBB-Nachforderung auf *eigene* Fehler zurück und nicht auf Repräsentativität, Anlagengenehmigung oder Einstufung (BL 1B 1.6a)?“ | Iteration 2: BL fragen, welcher Anteil der Nachforderungen (ca. jeder 5. Einzelnachweis, BL 1B 1.8a) auf fehlende Parameter oder Formalien zurückgeht. Dazu die SBB-Schreiben aus den PoC-Testfällen (BL 2B 1.5) auswerten. |
| **B4 Unwirtschaftliche Leistungen sind ein Symptom** | „Abfallmanagement ist 8 % des Umsatzes. Selbst bei DB null erklärt es den Renditerückgang von 14 auf 11 % nicht, den GF und CFO mit den Personalkosten begründen. F1 → W2 ist Niveau, nicht Veränderung.“ | CFO fragen: Hat sich der Umsatzmix 2023–2025 zu margenschwachen Leistungen verschoben? Wie entwickelte sich der DB des Abfallmanagements? Sonst W2 neu fassen oder „Personalkosten steigen schneller als Umsatz“ als eigenes Problem aufnehmen. |
| **R1 Fehler-Kreis** | „Niemand hat gesagt, dass Zeitdruck Fehler erzeugt. Die Interviews nennen Abschreiben und fehlende Checkliste. Dann ist B3 ein Methodenproblem und kein Kreis.“ | Iteration 2: BL fragen, ob Korrekturschleifen bei hoher Auslastung zunehmen. Ohne Bestätigung R1 als Hypothese darstellen. |
| **R2 Wissens-Kreis** | „Das Wiki fehlt, weil es nie jemand eingeführt hat, nicht wegen Überlastung. Belegt ist nur, dass es keins gibt.“ | Iteration 2: GF/BL fragen, warum Checkliste und Wissensbasis „halb gepflegt“ sind (BL 2B 1.4). GF 1B 1.6a („Tagesgeschäft bleibt liegen“) als Stütze zitieren. |
| **R3 Budget-Kreis** | „Zwei der fünf Pfeile sind Schlüsse. Der Beleg für W2 → C2 begründet die Projektbremse mit dem Tagesgeschäft, also mit W1. Und die Rendite sinkt laut GF und CFO wegen der Personalkosten, nicht wegen abgelehnter Aufträge.“ | In Iteration 2 GF fragen, ob Digitalisierung am Geld oder an der Zeit scheitert. Bis dahin R3 nicht als belegten Kreis präsentieren. |

---
