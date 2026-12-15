---
typ: arbeitsplatz
tags: [arbeitsplatz, jassin, ideen, konzepte, entwurf]
besitzer: Jassin
stand: 2026-12-08
---

# Arbeitsplatz Jassin

Hier entwickle ich Ideen und Konzepte, bevor sie ins gemeinsame Projekt gehen. Das Team kann alles lesen und kommentieren.

> [!warning] Status: Entwurf
> Alles hier ist **ungeprüft**. Nichts davon gilt als Ergebnis des Teams, bis es in `05 Lösungsansätze/` übernommen und vom Prüfer gelesen ist.

## Regeln
- **Ideen** liegen in `Ideen/`, ausgearbeitete **Konzepte** in `Konzepte/`, lauffähige Teile in `PoC/`.
- Auch hier gilt: Fakten mit Interview-Code oder Quelldokument. Vermutungen als *Annahme* markieren.
- Agenten nutzen Inhalte von hier nicht als Fakt.

## Meine Aufgabe im Gesamtworkflow
Grenzwerte für Berlin und Brandenburg für alle möglichen Fälle aus verschiedenen Quellen sammeln. Im Gesamtworkflow von Flo ist das der Kasten „Grenzwerte ermitteln und vergleichen · Regelbasierte Prüfung · bei Bedarf Recherche-Agent“.

## Konzepte
| Konzept | Stand | Nächster Schritt |
|---|---|---|
| [[Bauplan Grenzwert-Pfad]] | In n8n gebaut, mit Agent (Gemini Flash Lite + Tavily, kostenlos) 28/28 Tests bestanden (08.12.). Seit 10.12. mit Merkmal-Abfrage, Fallregeln, Warnsignalen, POP und Lernschleife, alles in einem Workflow mit 5 Abschnitten und 3 n8n-Datentabellen, 38/38 bestanden | Mit Ole klären, ob echte Werte oder Testwerte gelten. Einbau in Flos Workflow testen (GitHub-Zugang in n8n). Formular für Blanco mit Basic Auth einmal echt durchspielen. |
| [[JSON-Schnittstelle Grenzwert-Pfad]] | Eingang (inkl. `projekt_id`, `merkmale`), Ausgang (Klärungsfragen, Warnsignale, Fallregeln, POP) und Korrektur-JSON festgelegt (10.12.) | An Flo (Eingang) und Carlo (Ausgang) geben und abstimmen. Korrekturen meldet die PL seit 15.12. selbst im Formular, nicht mehr über Elouan. |
| [[Variante Berlin Schule]] | Exkurs: Kopie des Workflows nur für Berlin und Schulen, Eingang nach Datenvertrag Team-PoC, 14 Schulfälle (Raumluft, Hausstaub, Asbest-Richtlinie, Schulhof, Mengen). 31/31 Tests. Mit Flos F00 gekoppelt (10.12.) | Flo: `merkmale` liefern und Grenzwert-Felder in der Zusammenfassung durchreichen. PCP-Wert SA01 nachlesen. |
| [[Notizen Präsentation Workflow]] | Was für die Präsentation am Workflow optisch aufgeräumt werden kann (15.12.) | Vor der Präsentation umsetzen |
| [[Testfälle Grenzwert-Pfad]] | Ein Testlauf für alle Abschnitte, dazu Flos neue Hülle (flo-1.0). 67/67 in n8n, alle 43 Knoten gelaufen (14.12.) | Mit Flo: `zweck` deklaration, `merkmale` auf die Hülle, Antwortform klären |
| [[Abweichungsfälle Grenzwerte]] | 89 Fälle gesammelt (Tiefenrecherche 10.12., +13 Asbest-Fälle aus LAGA M 23 Anh. 2): Ort, Nutzung, Herkunft, Bauteil, Zweck, Messung, Zeit, Menge, Analyse, Asbest, Innenraum, Teerasphalt, POP. Abgleich mit der Regeltabelle | Entscheiden, welche Fälle in die Regeltabelle kommen. |
| [[Regelwerke und Szenarien Grenzwerte]] | Feedback Dozent (10.12.): Härtegrade H1–H5, Wertarten, Landkarte der Regelwerke, 20 Antragsmöglichkeiten (u. a. abweichende Einstufung § 3 Abs. 3 AVV), Grauzonen, Landesgrenze, Lernschleife, Verfahren zum Abgreifen und Finden unbekannter Fälle (Merkmal-Abfrage, Warnsignale, 7 Suchkanäle) | Merkmal-Abfrage, Warnsignale und Lernweg A in n8n umgesetzt (10.12.). Leseliste F2 abarbeiten. |

## Grundlage
- [[Grenzwerte Berlin Brandenburg – Entscheidungslogik]]: Recherche mit Quellen Q1–Q21

## Übernommen ins Projekt
*noch nichts*
