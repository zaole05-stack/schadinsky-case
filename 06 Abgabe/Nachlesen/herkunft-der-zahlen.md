# Herkunft der Zahlen im Empfehlungsschreiben

Zurück zur [Übersicht](README.md).

Zahlen mit Interview-Code sind im Schreiben selbst belegt. Diese Tabelle nennt die Herkunft aller übrigen Zahlen. Sie folgt den Abschnitten des Schreibens (Stand: Fassung der Abgabe vom 16.12.2026).

**Kennungen:** G = von Schadinsky genannt, E = daraus errechnet, A = unsere Annahme, G (Test) = im Test gemessen, mit erfundenen Daten.

## Einleitung und Abschnitt 1

| Zahl im Schreiben | Herkunft | Kennung |
|---|---|---|
| Pilot kostet rund 14.000 €, nach außen fließen bis zu 1.000 € | [kostenrechnung.md](kostenrechnung.md), Abschnitt 4: 14.475 / 14.144 / 13.825 € je Fall, davon 12.500 € für 200 Pilotstunden (CFO 1B 3.4d) und 675 bis 1.000 € extern | E aus G und A |
| drei Einsatzbereiche: 2.500–2.700 / 380–770 / 360–750 Stunden im Jahr | [problemkosten.md](problemkosten.md), Rangliste 1b: Rang 1 (2.507–2.720 h), A3 (383–767 h), B5 (360–750 h). Auswahl: [Entscheidungslog](../../01%20Auftrag%20%26%20Projekt/Entscheidungslog.md) Nr. 6 und Nr. 10 | E aus G und A |
| Asbest-Teil berührt knapp die Hälfte eines Berichts | [kostenrechnung.md](kostenrechnung.md), Abschnitt 1 | A |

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
| gesparte Zeit je Bericht: 0,7 / 1,5 / 2,2 h | [kostenrechnung.md](kostenrechnung.md), Abschnitt 1; [kostenrechnung.xlsx](kostenrechnung.xlsx), Blatt „Ersparnis“ | E aus G und A |
| freie Stunden: 224 / 480 / 704 h | 320 Berichte × gesparte Zeit je Bericht | E aus G und A |
| Deckungsbeitrag: 9.700 / 22.500 / 35.500 € | [kostenrechnung.md](kostenrechnung.md), Abschnitt 2 (9.677 / 22.464 / 35.482 €) | E aus G und A |
| Überschuss: −11.000 / 5.600 / 19.800 € | Nutzen minus laufende Kosten mit CFO-Werten, [kostenrechnung.md](kostenrechnung.md), Abschnitte 2 und 3: 9.677 − 20.723 = −11.046 €; 22.464 − 16.910 = 5.554 €; 35.482 − 15.697 = 19.785 € | E aus G und A |
| bezahlt nach: nie / 31 / 8 Monaten | [kostenrechnung.md](kostenrechnung.md), Abschnitt 5, Zeile „CFO-Werte“ (nie / 30,6 / 8,4) | E aus G und A |
| mittlerer Fall ohne Schulungskosten: 16 Monate | [kostenrechnung.md](kostenrechnung.md), Abschnitt 5 (16,1) | E aus G und A |
| mittlerer Fall mit eigener Schätzung aller Posten: 7 Monate | [kostenrechnung.md](kostenrechnung.md), Abschnitt 5, Zeile „eigene Schätzung“ (6,9) | E aus G und A |
| nach außen rund 700 bis 1.000 € | [kostenrechnung.md](kostenrechnung.md), Abschnitt 4, Zeile „davon extern“ (675 bis 1.000 €) | E aus G und A |
| n8n und KI: 25 bis 33 € im Monat | [kostenrechnung.md](kostenrechnung.md), Abschnitt 3 | E aus C und A |
| laufende Kosten: 15.700 bis 20.700 € im Jahr | [kostenrechnung.md](kostenrechnung.md), Abschnitt 3 (15.697 bis 20.723 €, mit CFO-Werten) | E aus G und A |
| günstiger Fall mit 22.000 € Einführung: 13 Monate | [kostenrechnung.md](kostenrechnung.md), Abschnitt 5, Zeile „zum Vergleich: 22.000 € als Einführung“ (13,3) | E aus G und A |
| Schwelle: rund 1,8 Stunden je Bericht | [kostenrechnung.md](kostenrechnung.md), Abschnitt 5a; Rechenblatt, Blatt „Ergebnis“, Abschnitt „Schwellen“ (1,76 h) | E aus G und A |
| die Schwelle ist rund die Hälfte der Zeit im Asbest-Teil | 1,8 h gegen rund 2,6 h Asbest je Bericht plus 1 bis 1,4 h allgemeine Teile, [kostenrechnung.md](kostenrechnung.md), Abschnitt 1 | E aus A |

## Abschnitt 5 bis 7

| Zahl im Schreiben | Herkunft | Kennung |
|---|---|---|
| ganzer Bericht: 720 bis 768 Stunden, 31.000 bis 39.000 € | 320 Berichte × 7,5–8 h × 30 %; davon 60–70 % verkauft × 72 €. [problemkosten.md](problemkosten.md), Korrektur M1 | E aus G |
| mindestens 20 passende Berichte vor und 20 im Pilot; Zuteilung an das Pilotteam | Mindestzahl der CFO (CFO 1A 1.4). Zuteilung, weil Blanco und ein, zwei PL in 3 Monaten nur rund 18 Berichte schreiben (320 ÷ 9 PL ÷ 4 × 2): [kostenrechnung.md](kostenrechnung.md), Abschnitt 5b | E aus G |
| „knapp daneben, wird weiter gemessen“ | Drei-Zonen-Regel um 1,8 h (etwa ±0,3 h bei 20 Fällen je Phase, angenommene Streuung 0,5 h): [kostenrechnung.md](kostenrechnung.md), Abschnitt 5b | E aus A |
| höchstens jeder fünfte Laborbericht, den der Workflow nicht lesen kann | Annahme im mittleren Fall des Rechenblatts (Eingabe „Problemfälle in Oles Teil“: 20 %) | A |
