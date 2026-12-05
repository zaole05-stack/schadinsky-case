---
typ: projekt
status: entwurf
tags: [projekt, projektplan, termine]
---

# Projektplan

> [!warning] Entwurf
> Termine sind ein **Vorschlag des Projektmanagers**, rückwärts von der Abgabe geplant. Verantwortliche („eine Nase“ je Aktivität) trägt das Team ein.

## Rahmen
- Heute: 08.11.2026 · **Abgabe 16.12.** · TP 1 am 17./18.12. · TP 2 am 21./22. bzw. 28./29.1.
- Regel des Teams: Für Lösungsideen und Prüfen (Phasen 3 + 4) bleiben **mindestens drei Wochen**. Daraus folgt: Verstehen und Probleme müssen bis **22.11.** stehen.

## Grobplan ab 05.12.2026: Team-PoC Laborwerte-Workflow in n8n
> [!info] Grob, Stand 05.12. Details legt jedes Paket selbst fest, sobald verteilt. Grundlage: [[Entscheidungslog]] #24, #26, [[Ist-Prozess Laborwerte bis Gutachten]]. Besetzung ist ein **Vorschlag**, Tausch frei.

**Strategie:** erst gemeinsames Datenformat (JSON für Laborwert, Grenzwert, Projektstatus), dann Stränge parallel, dann ein Lauf von Anfang bis Ende, dann messen. KI nur beim PDF-Lesen und im Grenzwert-Agenten, Rest fester Ablauf. Nur erfundene Daten, Region Berlin/Brandenburg, Standard-Kurzbericht, Substanzproben.

| Paket | Inhalt | Vorschlag |
|---|---|---|
| P1 Laborwerte | Eingang, Lesen PDF/CSV/Excel, Zusammenführen über Projekt-/Probennr. (auch „P7“), Projektstatus offen/erhalten | Carlo |
| P2 Grenzwerte | Grenzwerttabelle BE/BB nachbauen (echte Werte, amtliche Quelle, Stand), Merkmale aus Auftrag, Agent sucht ergänzend, unbestätigt = gelb | Elouan |
| P3 Ausgabe + Zusammenbau | Word-Test, Vorlage nach Muster KB 25-0815 (Kopf/Fuß, AGB-Verweis), Vergleich + Ampel, Prüfblatt, Formular; hält Datenformat und Gesamtlauf | Ole |
| P4 Bericht | Business Case gegen CFO-Kriterien, Dauerbetrieb, Agent-oder-Workflow-Begründung, Folien TP 1 | Flo |

| Zeitraum | Meilenstein | Fertig, wenn |
|---|---|---|
| 06.–07.12. | Fundament | Datenformat von allen abgenickt, Testdaten da, n8n-Instanz läuft, Word-Test erzeugt Datei (oder Ersatzweg) |
| 08.–10.12. | Stränge | jedes Paket verarbeitet seine Testdaten im Datenformat |
| 11.12. | Durchstich | ein Projekt, zwei zeitversetzte Laborberichte → Word-Entwurf mit Ampel und „ausstehend“ |
| 12.12. | Messen | Fehler, Laufzeit, Kosten je Lauf als Tabelle |
| 13.–15.12. | Abgabe fertig | Bericht + Folien, Prüfer ohne schwere Mängel |
| 16.12. | Abgabe | abgegeben |

**Ressourcen:** n8n-Instanz (Cloud oder self-hosted, Entscheidung 06.12.), API-Schlüssel Lesemodell (Ziel Mistral EU, Test frei nach #14), Testdaten, Grenzwert-Recherche, Word-Vorlage.

## Ursprünglicher Plan vom 08.11. (überholt)
| Phase | Aktivität | Ergebnis | Ordner | Zeitraum | Verantwortlich |
|---|---|---|---|---|---|
| 1 Verstehen | Dokumentenfluss füllen, Lücken an Fragerunden geben | [[Dokumentenfluss]] mit Stand belegt/alle | 02, 03 | 09.–22.11. | |
| 2 Probleme | Schwachstellen belegen und typisieren | [[Schwachstellen]], [[Problemnetz]] aktuell | 04 | 16.–22.11. | |
| 3 Lösungsideen | 2–3 Einsatzbereiche, gegen Leitplanken geprüft | [[Kandidaten Einsatzbereiche]] final | 05/1 | 23.–25.11. | |
| 3 Auswahl | Bewertung und begründete Wahl | [[Bewertungsmatrix]], Eintrag im [[Entscheidungslog]] | 05/2 | 26.–29.11. | |
| 4 Prüfen | PoC technisch: Architektur, Testdaten, Durchstich | Konzept + Testergebnis | 05/3 | 30.11.–10.12. | |
| 4 Prüfen | PoC betriebswirtschaftlich: Baseline, Business Case | Rechnung gegen CFO-Kriterien | 05/3 | 30.11.–10.12. | |
| 4 Dauerbetrieb | Eckpunkte BWL + Technik | Betriebskonzept | 05/4 | 07.–12.12. | |
| Abgabe | Bericht und Folien zusammenführen, QM | Abgabe 16.12. | 06 | 10.–16.12. | |
| TP 2 | Reflexion vorbereiten | Notizen | 06 | ab 17.12. | |

Fragerunden laufen wöchentlich parallel (≤ 15 Fragen, Gruppe 1B).

## Kritischer Pfad
Verstehen → Probleme → Auswahl → PoC → Dauerbetrieb → Abgabe. Jede Woche Verzug in Phase 1 kostet direkt eine Woche PoC.

Siehe auch: [[Vorgehensmodell]], [[Meilensteine & Termine]], [[Entscheidungslog]]
