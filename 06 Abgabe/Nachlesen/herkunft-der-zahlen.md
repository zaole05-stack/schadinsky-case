# Herkunft der Zahlen im Empfehlungsschreiben

Zurück zur [Übersicht](README.md).

Zahlen mit Interview-Code sind im Schreiben selbst belegt. Diese Tabelle nennt die Herkunft aller übrigen Zahlen. Sie folgt den Abschnitten des Schreibens (Stand: Fassung der Abgabe vom 16.12.2026, Kosten nach der Kostenrechnung vom 16.12.).

**Kennungen:** G = von Schadinsky genannt, E = daraus errechnet, A = unsere Annahme, G (Test) = im Test gemessen, mit erfundenen Daten.

## Einleitung und Abschnitt 1

| Zahl im Schreiben | Herkunft | Kennung |
|---|---|---|
| Pilot mit Einführung kostet rund 9.500 €, nach außen fließen rund 800 € | [kostenrechnung.md](kostenrechnung.md), Abschnitt 3: 9.480,25 € Einführung, davon 834 € extern (750 € Datenschutzberater, GF 1B 3.5, und 84 € Software im Pilot); [kostenrechnung.xlsx](kostenrechnung.xlsx), Blatt „Kosten“ | E aus G und A |
| der Basisfall braucht 20 Monate | [kostenrechnung.md](kostenrechnung.md), Abschnitt 5 (19,7 Monate) | E aus G und A |
| drei Einsatzbereiche: 2.500–2.700 / 380–770 / 360–750 Stunden im Jahr | [problemkosten.md](problemkosten.md), Rangliste 1b: Rang 1 (2.507–2.720 h), A3 (383–767 h), B5 (360–750 h). Auswahl: [Entscheidungslog](../../01%20Auftrag%20%26%20Projekt/Entscheidungslog.md) Nr. 6 und Nr. 10 | E aus G und A |
| Asbest-Teil berührt knapp die Hälfte eines Berichts | rund 3,6 bis 4 von 7,5 bis 8 Stunden: [kostenrechnung.xlsx](kostenrechnung.xlsx), Blatt „Annahmen“, Zeilen „Betroffene Zeit“; hergeleitet in der [Fassung vom 15.12.](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Kostenrechnung%20Team-Workflow.md), Abschnitt 1 | A |

## Abschnitt 2: Tests

| Zahl im Schreiben | Herkunft | Kennung |
|---|---|---|
| ganze Kette am 16.12., sechs von sechs Befunden, zwei widersprüchliche Parallelproben | [test-gesamtkette-1612.md](test-gesamtkette-1612.md), Läufe 87 und 89 | G (Test) |
| Zuordnung und Entwurf: 9 von 9 Prüfpunkten | [test-zuordnung-entwurf-1512.md](test-zuordnung-entwurf-1512.md), T01–T09 | G (Test) |
| Bewertung: 13 von 13 Fällen, davon einer mit Agent | [test-bewertung-agent-1512.md](test-bewertung-agent-1512.md); der Fall mit Agent ist A08 | G (Test) |
| Lesen: 35 von 35 Werten, ein Widerspruch ohne Klärung, 7 von 23 Testfällen gewertet | [test-lesen-auswertung-1412.md](test-lesen-auswertung-1412.md); der Widerspruch steht in der Zeile „Widerspruch in der Projektdatei ohne Klärung“: 1, Ziel 0 | G (Test) |
| Agent sucht höchstens dreimal | Anweisung des Knotens „Recherche-Agent“ im Workflow-Stand vom 16.12. („Höchstens 3 Suchen“), Datei `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_GESAMT_WORKFLOW_Stand_2026-12-16.json` | G |
| Vorschlag des Agenten verfällt nach 90 Tagen | [test-bewertung-agent-1512.md](test-bewertung-agent-1512.md) (`AGENT_ABLAUF_TAGE = 90`) | G |

## Abschnitt 3: Kosten und Nutzen

| Zahl im Schreiben | Herkunft | Kennung |
|---|---|---|
| alle 320 Berichte haben einen Asbest-Teil und liegen in Berlin | [kostenrechnung.md](kostenrechnung.md), Abschnitt 1; [kostenrechnung.xlsx](kostenrechnung.xlsx), Blatt „Annahmen“, Zeile „Geeigneter Anteil“ (100 %) | A |
| Ersparnis je Bericht, störungsfrei: 1,5 / 1,75 / 2,0 h | [kostenrechnung.md](kostenrechnung.md), Abschnitte 1 und 5; Blatt „Annahmen“, Zeilen „Bruttoersparnis“, „Mittleres Szenario“, „Günstiges Szenario“ (90 / 105 / 120 min) | A |
| freie Stunden im Jahr: 363 / 435 / 507 h | [kostenrechnung.md](kostenrechnung.md), Abschnitte 1 und 5 (362,7 / 434,7 / 506,7 h); Blätter „Zeit“ und „Ergebnis“ | E aus G und A |
| zusätzlicher Deckungsbeitrag: 17.000 / 20.300 / 23.700 € | [kostenrechnung.md](kostenrechnung.md), Abschnitte 2 und 5 (16.973 / 20.342 / 23.712 €) | E aus G und A |
| Überschuss nach laufenden Kosten: 5.800 / 9.100 / 12.500 € | [kostenrechnung.md](kostenrechnung.md), Abschnitt 5 (5.771 / 9.141 / 12.510 €) | E aus G und A |
| Einführung bezahlt nach 20 / 12 / 9 Monaten | [kostenrechnung.md](kostenrechnung.md), Abschnitt 5 (19,7 / 12,4 / 9,1 Monate) | E aus G und A |
| Störungen wie Handarbeit, Fehlalarme und Nacharbeit sind abgezogen | [kostenrechnung.md](kostenrechnung.md), Abschnitt 1: im Basisfall 117,3 von 480 Stunden; Blatt „Zeit“ | A |
| verkauft werden 65 % der freien Stunden | Mitte der Spanne von 60 bis 70 % (CFO 1B 3.4b); Blatt „Annahmen“, Zeile „Verkaufsquote“ | A aus G |
| Einführung rund 9.500 €, davon rund 7.100 € der Pilot | [kostenrechnung.md](kostenrechnung.md), Abschnitt 3 (9.480,25 € und 7.052,75 €); Blatt „Kosten“ | E aus G und A |
| 113 Stunden von Herrn Blanco und drei Projektleitern | [kostenrechnung.md](kostenrechnung.md), Abschnitt 3: 112,5 Stunden, davon 43,75 Herr Blanco und 68,75 die Projektleiter | A |
| nach außen fließen rund 800 € | [kostenrechnung.md](kostenrechnung.md), Abschnitt 3 (834 €) | E aus G und A |
| n8n und KI kosten zusammen 28 € im Monat | [kostenrechnung.md](kostenrechnung.md), Abschnitt 4: n8n 24 € (Listenpreis), KI 4 € (geschätzter Verbrauch) | C und A |
| laufende Kosten rund 11.200 € im Jahr, Kontrolle 5.400 €, Grenzwertpflege 2.700 € | [kostenrechnung.md](kostenrechnung.md), Abschnitt 4 (11.201,83 €; 5.362,50 €; 2.730 €). Kontrolle: 5 % von 1.650 h × 65 € (CFO 1B 3.4c). Pflege: 3,5 h im Monat × 65 € (GF 1B 3.2a) | E aus G und A |
| mit den Obergrenzen der CFO für Schulung und Betreuung bleibt im Basisfall kein Überschuss | [kostenrechnung.md](kostenrechnung.md), Abschnitt 7: laufende Kosten 17.282 €, Überschuss −309 € | E aus G und A |
| Grenze: rund 1,6 Stunden Ersparnis je Bericht | [kostenrechnung.md](kostenrechnung.md), Abschnitt 7: 92 Minuten für 18 Monate, 98 Minuten für 400 freie Stunden | E aus G und A |
| mit 22.000 € Einführung: 2,2 Stunden | [kostenrechnung.md](kostenrechnung.md), Abschnitt 7 (130 Minuten für 18 Monate) | E aus G und A |

## Abschnitt 5 bis 7

| Zahl im Schreiben | Herkunft | Kennung |
|---|---|---|
| ganzer Bericht: 720 bis 768 Stunden, 31.000 bis 39.000 € | 320 Berichte × 7,5–8 h × 30 %; davon 60–70 % verkauft × 72 €. [problemkosten.md](problemkosten.md), Korrektur M1 | E aus G |
| rund 1,6 Stunden Ersparnis je Bericht als Bedingung für den Dauerbetrieb | wie in Abschnitt 3: [kostenrechnung.md](kostenrechnung.md), Abschnitt 7 | E aus G und A |
| 30 % Zeitersparnis: der Bezug ist offen | [kostenrechnung.md](kostenrechnung.md), Abschnitt 6: 68 Minuten sind 28 % von 4 Stunden, 31 % von 3,6 Stunden und 14 bis 15 % des ganzen Berichts | E aus A |
| höchstens jeder fünfte Laborbericht, den der Workflow nicht lesen kann | [kostenrechnung.md](kostenrechnung.md), Abschnitt 1; Blatt „Annahmen“, Zeile „Problemquote“ (20 %) | A |

## Nachtrag vom 19.12.2026: Zahlen der zweiten Rechnung

Diese Zahlen stehen **nicht** im Empfehlungsschreiben. Sie stammen aus der zweiten Rechnung des Teams vom 16.12.2026, die auf 10,8 Monate kommt. Wer sie aus der Präsentation des Teams kennt, findet hier die Fundstelle. Den Unterschied zu den Zahlen des Schreibens erklärt [kostenrechnung.md](kostenrechnung.md), Abschnitt 10.2.

| Zahl der zweiten Rechnung | Entspricht im Schreiben | Herkunft | Kennung |
|---|---|---|---|
| Einführung bezahlt nach 10,8 Monaten, mittlerer Fall | 20 Monate, Basisfall | [kostenrechnung.md](kostenrechnung.md), Abschnitt 10.1: 8.960,25 € ÷ 831,85 € im Monat | E aus G und A |
| vorsichtiger Fall: nie; günstiger Fall: 4,7 Monate | kein vorsichtiger Fall; günstig 9 Monate | [kostenrechnung.md](kostenrechnung.md), Abschnitt 10.1: 0,7 h mit 60 % und 2,2 h mit 70 % verkauftem Anteil | E aus G und A |
| einmalige Kosten 8.960 €, davon Pilot 6.630 € | rund 9.500 €, davon rund 7.100 € | [kostenrechnung.md](kostenrechnung.md), Abschnitt 10.1: 520,00 € weniger, weil Herr Blanco je Entwurf 10 statt 20 Minuten prüft und die Schulungsleitung nicht angesetzt ist | E aus G und A |
| 106 Stunden im Pilot | 113 Stunden | [kostenrechnung.md](kostenrechnung.md), Abschnitt 10.1: 37,25 Stunden Herr Blanco, 68,75 Stunden die Projektleiter | A |
| laufende Kosten 12.482 € im Jahr | rund 11.200 € | [kostenrechnung.md](kostenrechnung.md), Abschnitt 10.1: zusätzlich 1.280,00 € für die Nacharbeit des Projektleiters an Laborberichten | E aus G und A |
| 480 freie Stunden, davon 312 verkauft | 363 freie Stunden, davon 236 verkauft | [kostenrechnung.md](kostenrechnung.md), Abschnitt 10.1: 320 Berichte × 1,5 h, Störungen nicht abgezogen | E aus G und A |
| zusätzlicher Deckungsbeitrag 22.464 € | 17.000 € | [kostenrechnung.md](kostenrechnung.md), Abschnitt 10.1: 312 h × 72 € | E aus G und A |
| Überschuss 9.982 € im Jahr | 5.800 € | [kostenrechnung.md](kostenrechnung.md), Abschnitt 10.1 | E aus G und A |
| Grenze: 1,25 Stunden Ersparnis je Bericht | rund 1,6 Stunden | [kostenrechnung.md](kostenrechnung.md), Abschnitte 10.1 und 10.3: beide Werte stehen für 400 freie Stunden, einmal nach und einmal vor den Störungen | E aus G und A |

Das Rechenblatt dazu liegt im Arbeitsordner: [Kostenrechnung Elouan – Endfassung.xlsx](../../07%20Arbeitspl%C3%A4tze/Elouan/Konzepte/Kostenrechnung%20Elouan%20%E2%80%93%20Endfassung.xlsx).

## Nachtrag vom 19.12.2026: Belege zu Werten ohne Code in der Kostenrechnung

| Wert | Herkunft | Kennung |
|---|---|---|
| Assistenz 40 € je Stunde | CFO 2B 1.2; siehe [kostenrechnung.md](kostenrechnung.md), Abschnitt 11.1 | G |
| rund neun Projektleiter | GF 1B 1.8a; siehe [kostenrechnung.md](kostenrechnung.md), Abschnitt 11.1 | G |
| 400 freie Stunden bringen bei 65 % verkauftem Anteil 18.720 €, die Einführung wäre nach 15,1 Monaten bezahlt | [kostenrechnung.md](kostenrechnung.md), Abschnitt 11.4 | E aus G und A |
