# Baustein "Gutachtenentwurf" (Carlo), Stand 14.12.2026

Letzter Baustein des Gesamtworkflows. Aus den geprüften Daten (Auftrag, Proben, Laborwerte, Grenzwertvergleich) entstehen ein Gutachtenentwurf und eine interne Prüfliste, beide als Word-Datei zum Download.

Der Baustein trifft keine fachliche Entscheidung. Er formt vorhandene Daten in ein Dokument. Deshalb ist hier ein **Workflow** richtig und kein Agent: Der Lösungsweg steht vorher fest.

- n8n-Workflow: "Schadinsky - Gutachtenentwurf (Baustein Carlo)", ID `qIOEoZTZMxkljDDN`
- Export zum Import in n8n: `Schadinsky-Gutachtenentwurf.json`
- Fachlicher Bauplan: `../Baustein-Gutachtenentwurf-Bauplan.md`
- Eingabeformat für das Team: `../Eingabeformat-Gutachtenentwurf.md`

## 1. Aufbau

```
Workflow starten --> Rohdaten einsetzen --> K1 Berichtsdaten aufbereiten
                                                 |
                      +--------------------------+--------------------------+
                      v                                                     v
          K2 Gutachten HTML bauen                              K4 Pruefliste HTML bauen
                      |                                                     |
          K3 Gutachten als Datei                                K5 Pruefliste als Datei
                      |                                                     |
                      +------------> Beide Dateien sammeln <----------------+
                                              |
                                     Als ZIP herunterladen
```

- **Rohdaten einsetzen** (Set): Hier wird das JSON des Vorgängerknotens eingefügt. Im Gesamtworkflow hängt K1 direkt hinter dem Ausgang "Plausibel" der Prüfung 2.
- **K1** normalisiert die Eingabe und erzeugt die Lückenliste. Keine Bewertung, keine Einstufung.
- **K2** baut das Gutachten als HTML, **K4** die Prüfliste.
- **K3/K5** schreiben je eine Datei mit der Endung `.doc`. Word öffnet und editiert sie. Kein echtes .docx, weil die n8n-Cloud keine npm-Module im Code-Knoten erlaubt.
- **ZIP**: beide Dateien zusammen zum Download.

Code der drei Knoten liegt zusätzlich als `../k1.js`, `../k2.js`, `../k4.js`.

## 2. Eingabe

Ein Item. Entweder mit dem Block `gutachten` (Jassins Format) oder ohne (altes Format). K1 erkennt beides.

Kein Feld ist Pflicht. Fehlt ein Feld, entsteht im Dokument eine gelb markierte Lücke. Der Workflow bricht nie ab.

Felder und Beispiel: siehe `../Eingabeformat-Gutachtenentwurf.md`, Beispieldaten in `../testdaten/`.

## 3. Aufbau des Gutachtens

Folgt dem Mustergutachten 25-0815, also Schadinskys eigener Kurzberichtsvorlage:

Deckblatt mit Prüfvermerk, Inhalt, Abkürzungen, Kapitel 1 bis 7 (3.1 bis 3.4, Tabelle 1 bis 3), Unterschriften, Anlagenverzeichnis, Anlage 1 bis 3.

Die Prüfliste ist eine eigene Datei. Sie enthält die offenen Messwerte, die Auffälligkeiten bei Parallelproben, die fehlenden Felder, die Klärfragen an den Projektleiter und die Annahmen zu den Beurteilungswerten.

## 4. Was der Entwurf bewusst nicht tut

- Keine fachliche Bewertung und keine Handlungsempfehlung. Beides bleibt als Gerüst leer.
- Kein Vorschlag für einen Abfallschlüssel (AVV). Die Einstufung ist eine Fachentscheidung.
- Prüfer und Berichtsdatum bleiben leer, weil sie erst bei der Vier-Augen-Prüfung und der Freigabe entstehen. Ist das Berichtsdatum leer, steht dort "Entwurf vom <Erzeugungsdatum>".
- Fotos, Grundriss und Laborberichte sind sichtbare Platzhalter, die der Projektleiter füllt.
- Keine Datenschutzerklärung im Dokument. Datenschutz gehört auf die Betriebsebene, nicht ins Gutachten.

## 5. Änderungen am 14.12.2026

### Aufbau an das Mustergutachten angepasst
K1, K2 und K4 neu, K3, K5 und der ZIP-Teil unverändert. Neue optionale Eingabefelder: `kopf` mit 31 Feldern, `labore[]`, je Probe `geschoss`, `probenart`, `bilder`, je Messwert `verfahren`, `bemerkung`, `bestimmungsgrenze`.

### Jassins Format eingebunden
1. K1 liest `$json.gutachten`, mit Rückfall auf das alte Format.
2. `einheit` mit dem Wert "-" wird wie leer behandelt.
3. ISO-Datum wird zu TT.MM.JJJJ (Begehung, Laborbericht, Stand der Bewertungstabelle, Labore). Ein Wert wie "07/2025" bleibt unverändert.
4. Leeres Berichtsdatum wird zu "Entwurf vom <Datum>". `kopf.projektleiter` wird als Bearbeiter übernommen.
5. `grenzwert_quelle` und `grenzwert_bezug` stehen als Fußnote unter Tabelle 2, nicht als eigene Spalte, weil die Tabelle sonst zu breit wird.
6. `faserart` und `gehaltsklasse` ergänzen das Ergebnis, wenn sie dort noch nicht stehen.
7. `klaerung_grund`, `klaerung` und ein `status` ungleich "vollstaendig" kommen in die Prüfliste, ebenso `grenzwert_hinweis` als Annahme.
8. Maskierte Zeichen wie `&gt;` werden zurückgewandelt.

## 6. Tests

| Fall | Daten | Ergebnis |
|---|---|---|
| T2 | leeres Item | läuft durch, alle Felder als gelbe Lücken |
| T7 | Mustergutachten 25-0815, sechs Proben, altes Format | läuft durch, Tabelle 1 und 2 enthalten die Werte des Musters |
| T8 | Jassins Beispiel 2026-0043, Block `gutachten` | läuft durch, Klärfall und Annahme erscheinen in der Prüfliste |
| Stresstest | 28 Proben, 52 Messwerte, 15 Schadstoffe | fehlerfrei |

Nachgeprüft am 14.12.2026: Der Code im Live-Workflow ist identisch mit den Dateien in diesem Ordner. Drei Ausführungen erfolgreich. In der Ausgabe geprüft: Datumsformat, keine Einheit "-", keine maskierten Zeichen, "Entwurf vom", Prüferlücke, Fußnote mit der Grenzwertquelle, Prüflisteneinträge.

## 7. Offene Punkte

1. Das Format des Felds `klaerung` ist geraten. Mit Jassins echten Daten gegenprüfen.
2. K1 verarbeitet nur das erste Item pro Lauf. Mehrere Projekte in einem Lauf ergeben nur ein Gutachten.
3. Kopf- und Fußzeile mit "Seite x von y" und Logo sind nicht umgesetzt. In HTML für Word fragil, bewusst zurückgestellt. Das Inhaltsverzeichnis hat keine Seitenzahlen.
4. Die Darstellung wurde nur in LibreOffice geprüft. Dort läuft Tabelle 2 über den rechten Rand. In Word noch zu prüfen.
5. Feste Textbausteine aus dem Muster (Anzeigefrist sieben Tage, Asbest ab 0,1 Ma.-%, CLP-Einstufung) sind nicht gegen die Regelwerke geprüft. Matteo sollte sie gegenlesen.
6. Berichtsnummer, Abrufnummer, Baujahr und Bearbeiter liefert Flo später als simulierte Spalten. Bis dahin bleiben sie gelb.
7. Flos zwei Knoten, die die Proben zusammenfassen und den Berichtsentwurf bauen, überschneiden sich mit Jassins Block. Ob sie entfallen, ist zu dritt zu klären.
