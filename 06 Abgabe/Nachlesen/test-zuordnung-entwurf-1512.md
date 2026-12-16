> **Kopie zum Nachlesen.** Original: [`05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Testprotokoll.md`](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Gesamtworkflow/Testprotokoll.md) · erstellt von Flo
> In der Kopie sind nur die Verweise an GitHub angepasst, der Inhalt ist unverändert.
> Zurück zur [Übersicht](README.md).

# Testprotokoll – Gesamtworkflow Asbest

**Version 1.0 · Testdatum: 15.12.2026 · Gruppe 1B · Proof of Concept**

## 1. Ziel und Testaufbau

Die Funktionstests prüfen die technische Machbarkeit der integrierten Projektassistenz: Einlesen und Zusammenführen der vier Eingabedateien, formale Datenprüfung (Prüfung 1), vorläufige Regelbewertung, Statusabfrage und Erstellung eines Teilgutachtenentwurfs mit interner Prüfliste. Fehlerhafte oder unvollständige Eingaben sollen erkannt werden; eine formale Entwurfssperre ist von einer offenen fachlichen Bewertung zu unterscheiden.

Die Tests wurden am 15.12.2026 manuell in n8n mit simulierten OneDrive-Projekten durchgeführt. Die Auswertung erfolgte anhand der angezeigten Statusseiten und erzeugten HTML-Dateien. Während der Testreihe wurden die Statusseite, der Gutachtenentwurf und die Prüfliste weiterentwickelt. Die beiden abschließenden Happy Paths wurden mit den wiederhergestellten Testdaten nach diesen Änderungen durchgeführt. Die neun Prüfpositionen sind Funktions- und Regressionsprüfungen, keine neun unabhängigen automatisierten Tests.

Getesteter Modus: eingebaute PoC-Regeln (Regelstand 10.12.2026), ohne KI und Lerntabellen. Der bereinigte GitHub-Export enthält dieselbe Workflow-Logik, wurde jedoch nicht separat in einer anderen n8n-Instanz ausgeführt.

| Testprojekt | Auftrag | Gebäudenutzung | Sollpositionen |
|---|---|---|---:|
| `2026-0043` – Bürogebäude West | `UA-201` | Büro/Gewerbe | 6 |
| `F00-SIM` – Grundschule am Lindenhof | `UA-417` | Schule | 6 |

Die Eingabedaten bestehen je Projekt aus Auftragsdaten (XLSX), Laboraufträgen (CSV), Probendaten (XLSX) und konsolidierten Laborbefunden (CSV). Einrichtung, Ordnerstruktur und Bedienung siehe [README](workflow-beschreibung.md) im selben Ordner; technische Details siehe [Workflow-Dokumentation](workflow-dokumentation.md).

## 2. Testfälle und Ergebnisse

| ID | Testfall und Eingabe | Soll-Ergebnis | Beobachtetes Ist-Ergebnis | Status |
|---|---|---|---|---|
| T01 | Vollständiger Auftrag Schule; Entwurf erstellen | 6 zugeordnete Untersuchungen; Entwurf und Prüfliste mit Schulhinweisen | 3 positive und 3 negative Laborbefunde; S01 bei P-113, S14 bei P-031, P-113 und P-110; 11 offene Prüfpunkte in der überarbeiteten Ausgabe | Bestanden |
| T02 | Überarbeitete Statusseite; vollständiger Auftrag und Prüfung der Darstellung | Datenvollständigkeit, Laborbefund, Regelbewertung und zusätzlicher fachlicher Prüfbedarf getrennt anzeigen | Darstellung unterscheidet die Kennzahlen; finale Statusseiten zeigen 0 betroffene Proben im Bürogebäude und 3 in der Schule, dort 2 unterschiedliche Fallregeln | Bestanden |
| T03 | Fehlerhaftes CSV-Format; Labor-CSV mit Semikolon statt Komma, F00-SIM; Entwurf erstellen | Importfehler erkennen und Entwurf sperren | 27 Pflichtspalten als fehlend gemeldet; 6 Sollpositionen, übrige Vollständigkeitskennzahlen unbekannt; Entwurf gesperrt | Bestanden, Anzeigehinweis L01 |
| T04 | Ausstehender Laborbefund; P-113 aus der Labor-CSV von F00-SIM entfernen; Status abrufen | 6 erwartet, 5 zugeordnet, 1 ausstehend; Rest bewerten | 6 erwartet, 5 eingegangen und zugeordnet, 1 ausstehend, 0 formal klären, 83 %; 2 positive, 3 negative, 1 nicht bewertet | Bestanden |
| T05 | Gleiche Eingabe wie T04; Entwurf erstellen | Unvollständigen Entwurf verhindern | Entwurf gesperrt; fehlender Laborbefund bleibt als ausstehend sichtbar | Bestanden |
| T06 | Widersprüchliche Parallelproben im Bürogebäude; Laborbefund P-035 auf positiv ändern, P-034 negativ belassen; Entwurf erstellen | Beide Laborwerte erhalten; beide vorläufigen Bewertungen auf Prüfung erforderlich setzen; Konflikt im Entwurf und in Prüfliste sichtbar | 3 positive und 3 negative Laborbefunde; Regelbewertung 2 Befund, 2 Kein Befund, 2 Prüfung erforderlich; Kapitel 5.7 benennt P-034/P-035; Prüfliste enthält 14 offene Punkte | Bestanden, Redundanz L02 |
| T07 | Fehlende Eingabedatei; Bürogebäude mit ursprünglicher Labor-CSV, `Probendaten.xlsx` vorübergehend aus `mobiplan` entfernen; Entwurf erstellen | Fehlende XLSX erkennen, Zuordnung verhindern, Entwurf sperren | Fehlende Probendatei explizit angezeigt; 6 erwartet, 0 zugeordnet, 6 formal klären; Entwurf gesperrt; zusätzliche Folgefehler | Bestanden, Anzeigehinweise L01/L03 |
| T08 | Abschließender Happy Path Bürogebäude; Originaldaten wiederherstellen, Status abrufen und Entwurf erstellen | 100 % zugeordnet; 2 positive, 4 negative Befunde; keine Schulhinweise; 9 offene Prüfpunkte | Sollwerte in Statusseite, Entwurf und Prüfliste bestätigt; 6 Quellennachweise, P-034/P-035 wieder übereinstimmend negativ | Bestanden |
| T09 | Abschließender Happy Path Schule; Originaldaten wiederherstellen, Status abrufen und Entwurf erstellen | 100 % zugeordnet; 3 positive, 3 negative Befunde; 3 Proben mit 2 unterschiedlichen Fallregeln; 11 offene Prüfpunkte | Sollwerte in Statusseite, Entwurf und Prüfliste bestätigt; S01 und S14 an den erwarteten Proben; 6 Quellennachweise | Bestanden |

**Ergebnis: 9 von 9 vorgesehenen Prüfpositionen bestanden.** Die bekannten Anzeige- und Redundanzprobleme verhinderten das Erreichen der jeweiligen funktionalen Testziele nicht. Daraus folgt keine allgemeine Fehlerfreiheit.

## 3. Abschließender Soll-Ist-Abgleich

| Kennzahl | Bürogebäude Soll / Ist | Schule Soll / Ist |
|---|---:|---:|
| Erwartete Laborbefunde | 6 / 6 | 6 / 6 |
| Zugeordnete Laborbefunde | 6 / 6 | 6 / 6 |
| Formal vollständig | 100 % / 100 % | 100 % / 100 % |
| Ausstehend | 0 / 0 | 0 / 0 |
| Formal zu klären | 0 / 0 | 0 / 0 |
| Asbest nachgewiesen | 2 / 2 | 3 / 3 |
| Asbest nicht nachgewiesen | 4 / 4 | 3 / 3 |
| Regelbewertung offen | 0 / 0 | 0 / 0 |
| Proben mit Fallregelhinweisen | 0 / 0 | 3 / 3 |
| Unterschiedliche Fallregeln | 0 / 0 | 2 / 2 |
| Offene Punkte der internen Prüfliste | 9 / 9 | 11 / 11 |
| Quellennachweise je Untersuchung | 6 / 6 | 6 / 6 |
| Teilgutachtenentwurf und Prüfliste erstellt | Ja / Ja | Ja / Ja |

Die offenen Prüfpunkte sind beabsichtigt: Unter anderem müssen die Projektleitung und der Prüfer Auftragsumfang, fachliche Einordnung, Handlungsempfehlungen, Anlagen und Freigabe bearbeiten. Sie sind nicht mit fehlenden Laborbefunden oder technischen Fehlern gleichzusetzen.

Die schulbezogenen Fallregeln S01 und S14 wurden als zusätzliche Prüfhinweise ausgegeben, nicht als abschließend geprüfte Sanierungs- oder Entsorgungsentscheidungen. Die fachliche Validität dieser Regeln war nicht Gegenstand der Tests.

## 4. Wiederholung der Tests

1. Den Workflow aus `Schadinsky_Gesamtworkflow_PoC_v1.0.json` importieren, OneDrive-Zugang konfigurieren und die beiden simulierten Projekte bereitstellen (siehe `README.md`).
2. Für beide Projekte zunächst Statusabfrage und Entwurfserstellung mit Originaldaten durchführen. Die Kennzahlen mit Abschnitt 3 vergleichen.
3. Vor jeder Negativprüfung die Originaldateien außerhalb der eingelesenen Quellordner sichern. Pro Test nur die vorgesehene Eingabe ändern. In jedem Quellordner darf pro erwartetem Dateityp nur eine Datei liegen.
4. T03: die Labor-CSV mit Semikolon statt Komma exportieren. T04/T05: aus der ansonsten unveränderten, kommagetrennten Labor-CSV der Schule die Zeile zu P-113 entfernen. T06: in der Labor-CSV des Bürogebäudes die Felder zu P-035 konsistent auf einen qualitativen positiven Befund setzen (insbesondere `wert_roh`, `asbest_befund`; ggf. `faserart`). T07: die Probendaten-XLSX vorübergehend aus dem Ordner `mobiplan` entfernen.
5. Nach jeder Negativprüfung die Originaldateien wiederherstellen. Abschließend T08 und T09 wiederholen und die Ausgaben sichern.

## 5. Bekannte Einschränkungen

| ID | Beobachtung / Grenze | Einordnung und nächster Schritt |
|---|---|---|
| L01 | Bei fehlender Probendatei erscheint „0 eingegangen“, obwohl die Labor-CSV vorliegt; bei nicht lesbarer Labor-CSV werden im Abschnitt Laborergebnisse Nullwerte angezeigt. | Statusanzeige präzisieren: fehlende Zuordenbarkeit bzw. unbekannte Anzahl von tatsächlich fehlenden Befunden unterscheiden. |
| L02 | Beim Parallelprobenkonflikt entstehen mehrere Prüflisteneinträge zum selben Sachverhalt (14 statt der zunächst erwarteten 10 offenen Punkte). | Zusammengehörige Hinweise bündeln, ohne die Zuordnung zu beiden Proben und Fundstellen zu verlieren. |
| L03 | Eine fehlende Probendatei führt zusätzlich zu zwölf Folgefehlermeldungen (sechs Laborzeilen, sechs Proben). | Primärfehler hervorheben und Folgefehler gruppieren. |
| L04 | Eingebaute Regelbasis und numerische Grenzfälle sind nicht fachlich validiert. | Fachprüfung durch Schadinsky, insbesondere Regelquellen, Anwendbarkeit und Vergleichsoperatoren. |
| L05 | Optionaler Lerntabellenbetrieb, weitere Kontext- und Mehrfachauftragsvarianten, Berichtsversionierung sowie weitere Randfälle wurden durch diese neun Prüfpositionen nicht systematisch abgedeckt. | Separate Tests vor einem Pilotbetrieb; kein getesteter KI-Agent im Gesamtworkflow. |
| L06 | Kein unabhängiger Neuimport der bereinigten GitHub-Fassung, keine Produktions-, Last- oder Sicherheitsprüfung und kein Nachweis mit realen Kundendaten. | Einrichtung auf einer zweiten Instanz testen, Formularzugriff absichern, Datenschutz und Betriebskonzept prüfen. |
| L07 | Die HTML-Ausgaben sind Entwürfe mit Platzhaltern; reale Originalanlagen und die abschließende Bearbeitung in Word sind nicht Gegenstand dieser Testreihe. | Dokumentenübernahme und Freigabeprozess im Pilot prüfen. |

Die technischen Anzeigeoptimierungen werden als Vorschläge für die Weiterentwicklung dokumentiert; am getesteten Stand werden dafür zunächst keine weiteren Änderungen vorgenommen.

## 6. Nachweise und Dokumentationsgrundlage

Grundlage sind die am 15.12.2026 durchgeführten manuellen n8n-Läufe und deren im Projektchat bereitgestellte Ausgaben. Die folgenden Originaldateinamen dienen der Zuordnung zu den Testnachweisen; sie sind keine Zusicherung, dass die Dateien bereits im Repository abgelegt sind.

| Test | Nachweis aus dem Testlauf |
|---|---|
| T01 | `Gutachtenentwurf_F00-SIM_UA-417(5).html`, `Pruefliste_F00-SIM_UA-417(5).html` |
| T02 | Statusseiten der abschließenden Läufe (T08/T09) |
| T03 | `Bildschirmfoto 2026-12-15 um 13.26.44.webp` |
| T04 | `Bildschirmfoto 2026-12-15 um 13.29.16.webp` |
| T05 | `Bildschirmfoto 2026-12-15 um 13.30.41.webp` |
| T06 | `Gutachtenentwurf_2026-0043_UA-201(5).html`, `Pruefliste_2026-0043_UA-201(5).html` |
| T07 | `Bildschirmfoto 2026-12-15 um 13.42.35.webp` |
| T08 | `Bildschirmfoto 2026-12-15 um 13.44.28.webp`, `Gutachtenentwurf_2026-0043_UA-201(6).html`, `Pruefliste_2026-0043_UA-201(6).html` |
| T09 | `Bildschirmfoto 2026-12-15 um 13.47.40.webp`, `Gutachtenentwurf_F00-SIM_UA-417(6).html`, `Pruefliste_F00-SIM_UA-417(6).html` |

Weitere Bezugsdokumente: `Schadinsky_Gesamtworkflow_PoC_v1.0.json`, [Workflow-Dokumentation](workflow-dokumentation.md), [Datenvertrag Team-PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Datenvertrag%20Team-PoC.md), [Konzept B2 – Bürozeit der PL senken](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Konzept%20B2%20%E2%80%93%20B%C3%BCrozeit%20der%20PL%20senken.md). Die letzten beiden Notizen dienen der Einordnung in das Projekt; dieses Testprotokoll behauptet keinen vollständigen Abgleich mit deren Inhalten.

## 7. Fazit

Die durchgeführten Tests stützen den technischen Machbarkeitsnachweis für den abgegrenzten Anwendungsfall: Statusabfrage und Entwurfserstellung funktionieren mit vollständigen simulierten Daten, fehlende oder fehlerhafte Eingaben führen zu einer Entwurfssperre, fachliche Widersprüche und nutzungsspezifische Hinweise bleiben sichtbar. Die beiden abschließenden Happy Paths bestätigen die erwarteten Ergebnisse nach Wiederherstellung der Originaldaten. Eine fachliche Freigabe, der betriebswirtschaftliche Nachweis einer konkreten Zeitersparnis und die Produktivreife sind damit nicht nachgewiesen.
