---
typ: projekt
tags: [projekt, entscheidungen, tp2]
---

# Entscheidungslog

Jede Team-Entscheidung mit Datum, Begründung und verworfenen Alternativen. Zweck: Im Reflexionsgespräch (TP 2) zeigen, **warum** wir wann wie entschieden haben.

| # | Datum | Entscheidung | Begründung | Verworfen | Wer |
|---|---|---|---|---|---|
| 1 | 08.11.2026 | Vorgehen in vier Phasen: Verstehen → Probleme → Lösungsideen → Prüfen | Nicht mit einer Lösung starten und dann das Problem suchen | direkt mit Kandidaten starten | Team (Commit `7f7877f`) |
| 2 | 08.11.2026 | Wöchentliche Fragerunden, ≤ 15 Fragen insgesamt, wir sind Gruppe 1B | neuere Information als die drei Iterationen auf der Folie → [[Meilensteine & Termine]] | – | Team (Commit `7f7877f`) |
| 3 | 08.11.2026 | Neue Ordnerstruktur: 02 Wissensbasis · 03 Interviews (je Iteration) · 04 Probleme · 05 Lösungsansätze (nach Reifegrad) · 06 Abgabe | Ordner folgen den Phasen. Lösungsansätze nach Reifegrad, weil der Auftrag ein Trichter ist (2–3 Ideen → 1 PoC). Auswahl als eigene Stufe, weil der Dozent die Begründung bewertet. Interviews oben, weil Primärquelle und „letzte Information gilt“ | Ordner pro Kandidat (halbleere Ordner für verworfene Kandidaten); nur Phasenordner hinten anhängen | Nutzer mit Projektmanager |
| 4 | 08.11.2026 | Zwei weitere Agenten: Quantifizierer (Probleme in h und € beziffern) und Prüfer (unabhängige Prüfung gegen Volltexte) | Problemnetz sagt nur, was zusammenhängt, nicht wie viel es kostet. Niemand prüfte die Ergebnisse des Analysten unabhängig; die Teufelskreise hängen an abgeleiteten Pfeilen | Prozessmodellierer (Überschneidung mit Dokumentenfluss), Interview-Vergleicher (macht der Fragen-Agent), eigener Typ-Klassifizierer (macht der Analyst) | Nutzer mit Projektmanager |
| 5 | 18.11.2026 | Kein eigener „Pressesprecher“-Agent. Stattdessen [[Richtlinien Präsentation]], die der Projektmanager direkt im Gespräch anwendet (TP 1: ≤ 10 min, ≤ 2 min pro Themenpunkt, ≤ 3 Sprecher, Outfit/Nunito, Petrol + HWR-Rot, Fortschrittsleiste, HWR-Logo Pflicht) | Folien entstehen im Hin und Her mit dem Team; ein Subagent spricht nicht mit dem Nutzer und müsste sich bei jeder Änderung neu einlesen | eigener Präsentations-Agent; HWR-Vorlage; 10-Minuten-Aufmerksamkeitsspanne als Begründung (schwach belegt) | Nutzer mit Projektmanager |
| 6 | 21.11.2026 | **Szenario für den PoC: K1 Bericht-Agent, neu zugeschnitten.** Workflow für Extraktion, Abgleich und Vorlage plus eng begrenzter Agent für Klärfälle. Regelbasierte Ampel, im Zweifel rot. Ohne Nachweis-Vorprüfung aus K2 | [[Bewertungsmatrix]]: K1 4,05 gegen K2 2,20 und K4 1,85, auch bei gleichen Gewichten vorn. Rang 1 beim GF (GF 2B 1.1), Testdaten vorhanden (BL 2B 1.5), besteht als einziger Kandidat die CFO-Kriterien (unter Annahmen L1–L3). Die Kombination mit K2 wurde nach der [[Simulation 2026-11-21 – Szenario-Pitch]] verworfen (GF 2B 1.1, GF 2B 1.3, BL 2B 1.5). Auswahl vor formalem Abschluss von Phase 2, wegen der Frist ~25.11. | Kombination K1 + K2-Vorprüfung; K2 allein (Payback ≤ 12 nicht erreicht); K4 (keine Daten); K3 (kein Agent, nur als Baustein) | Nutzer mit Projektmanager; Gewichte Vorschlag PM, Bestätigung durch das Team offen |
| 7 | 21.11.2026 | Neue Agenten: Personas GF, CFO, BL und zwei externe Berater (KI mit Codex, Gesamtsicht mit Gemini). Gemini nur auf ausdrückliche Anweisung des Nutzers, sonst alles lokal | Stakeholder-Sicht vor Interviews und TP 1/TP 2 üben. Simuliertes ist keine Quelle. Case-Daten sollen nicht ungefragt an Google gehen | – | Nutzer mit Projektmanager |
| 8 | 24.11.2026 | **Cluster-Analyse des Problemnetzes** ([[Ursachen-Cluster]]): W1 zuerst, W2 ohne eigene Cluster (Weg über neuen Pfeil W1 → A6, abgeleitet, schwach, ersetzt W1 → W2), W3 → Investitionen nur als unbelegte Teamthese. B3 geteilt in B3a Berichtsfehler und B3b Laborauftragsfehler. Vier Prüfkriterien je Cluster (Wirkung belegt, Hebel ≥ 400 h bei 30 %, im Rahmen lösbar, kein Rest-Blocker). Ergebnis: Cluster a „Bericht erstellen und prüfen“ (inkl. Blancos Freigabe) hat den am besten begründeten Vorrang, Rangfolge noch nicht belegt; Entsorgung unklar; Wissen Gesamtwirkung offen. **In der Problemphase gilt immer 30 % Ersparnis**, 50 % und 51,25 % nur als Szenario; daher K2 in der [[Bewertungsmatrix]] beim 400-h-Kriterium 3 → 2 Punkte (2,20 → 2,10, Reihenfolge gleich) | Nutzer wollte lösungsneutral klären, welche Ursachen-Cluster ein Problem wirklich lösen, ohne dass andere Ursachen die Wirkung auffressen. Folge für K1 (#6): muss auch die Prüfung beschleunigen, sonst wandert der Engpass. Prüfer 24.11. (2 schwer, 4 mittel, 9 leicht, umgesetzt); Codex R1 🟡 (6 Mängel, alle umgesetzt) → R2 🟡 (Restwidersprüche, vom PM behoben, keine 3. Runde) | „Cluster a wirkt als einziges auf W1–W3“ und „größter belegter Hebel“ (beide nicht haltbar); W2 als eigenes Zielproblem (nur A6 belegt); Pfeil W3 → C2 (doppelte Annahme) | Nutzer mit Projektmanager; Prüfer; Codex |

## Offene Entscheidungen
- PoC-Verantwortung → [Issue #1](https://github.com/zaole05-stack/schadinsky-case/issues/1)
- Abgabeformat am 16.12.: Bericht, Folien oder beides? **Arbeitsannahme: beides** (08.11.2026), beim Dozenten klären
- Pilot-Laufzeit 3 vs. 6 Monate → [[Widersprüche & Datenlücken]]
- **Gewichte der [[Bewertungsmatrix]] bestätigen** (Vorschlag PM zu #6), bis 25.11. → [Issue #3](https://github.com/zaole05-stack/schadinsky-case/issues/3)
- **Fragerunde 3 auf L1, L3, L2 ausrichten** (Standardberichte/Jahr, Prüfzeit, Drittverarbeitung in Rahmenverträgen), Versand 28.11. → [Issue #4](https://github.com/zaole05-stack/schadinsky-case/issues/4), [[Annahmen & Basiswerte]] §5
- **Phase 2 formal abschließen** (Dokumentenfluss, Schwachstellen-Register) → [Issue #5](https://github.com/zaole05-stack/schadinsky-case/issues/5)
- **Recherche EU-LLM** (Hosting, AV-Vertrag, Preis ≤ 1.000 €/Monat) → [Issue #6](https://github.com/zaole05-stack/schadinsky-case/issues/6)
- Baseline: CFO verlangt 20–30 Vorgänge (CFO 1A 1.4), BL nennt 15–20 Testberichte (BL 2B 1.5). Wie schließen wir die Lücke?
- Abbruchkriterien für den Pilot schriftlich festlegen (GF 2B 1.4a)
- ~~Codex-CLI für `berater-ki` nicht installiert~~ – erledigt: `codex exec` läuft (24.11.2026, zwei Reviews zur Cluster-Analyse)

Siehe auch: [[Projektplan]], [[Vorgehensmodell]]
