> **Kopie zum Nachlesen.** Original: [`05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/README.md`](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Gesamtworkflow/README.md) · erstellt von Flo
> In der Kopie sind nur die Verweise an GitHub angepasst, der Inhalt ist unverändert.
> Zurück zur [Übersicht](README.md).
>
> Beschreibt den Workflow-Teil **Zuordnen, Entwurf, Statusseite** im Stand PoC v1.0 vom 15.12. Dieser Stand läuft ohne KI-Schlüssel und ohne Agent. Lesen (KI), Bewerten und Recherche-Agent kamen im Gesamtstand vom 16.12. dazu, siehe [test-gesamtkette-1612.md](test-gesamtkette-1612.md) und [test-bewertung-agent-1512.md](test-bewertung-agent-1512.md).

# Schadinsky – Projektassistenz und Teilgutachten Asbest

**Proof of Concept (PoC) · Version 1.0 · Stand: 15.12.2026**

Der n8n-Workflow unterstützt die Projektleitung bei der Zusammenführung von Auftrags-, Proben- und Labordaten, der Abfrage des Bearbeitungsstands sowie der Erstellung eines editierbaren Teilgutachtenentwurfs mit interner Prüfliste. Die fachliche Bewertung und Freigabe bleiben Aufgabe qualifizierter Fachpersonen.

## 1. Geltungsbereich

- Asbest in Materialproben aus Gebäuden in Berlin, mit abfallbezogener Deklaration als Untersuchungszweck.
- Unterschiedliche Gebäudenutzungen; schulbezogene Fallregeln werden nur bei dokumentierter Schulnutzung berücksichtigt.
- Ausschließlich simulierte Testdaten im PoC. Keine produktive Nutzung oder automatische Gutachtenfreigabe.
- Der getestete Basisbetrieb benötigt weder einen KI-API-Key noch Lerntabellen. Weitere Stoffe sind nicht Bestandteil des nachgewiesenen PoC-Umfangs.

## 2. Voraussetzungen und Einrichtung

1. Eine n8n-Instanz verwenden, die die im Export enthaltenen Node-Typen und Versionen unterstützt (u. a. Forms, Code, Extract from File, Microsoft OneDrive, Data Table und Compression).
2. Den finalen Workflow `Schadinsky_Gesamtworkflow_PoC_v1.0.json` in n8n importieren.
3. Ein Microsoft-OneDrive-OAuth2-Konto in n8n einrichten und in allen vier folgenden Nodes auswählen:
   - `OneDrive Projekte`
   - `OneDrive Ordnerinhalte`
   - `OneDrive Download`
   - `OneDrive Ergebnis`
4. Die simulierten Projektordner wie unten dargestellt in OneDrive ablegen.
5. In der Node `Einstellungen` den Wurzelpfad prüfen und bei Bedarf anpassen.
6. Den Workflow speichern und zunächst im manuellen Testmodus (Execute Workflow) ausführen.

Der Workflow ist im Export deaktiviert. Vor einer Veröffentlichung muss insbesondere der Formularzugriff abgesichert werden. Die GitHub-Fassung enthält keine Zuordnung zu den persönlichen OneDrive-Credentials und keine instanzbezogenen Export-Metadaten. Die vier OneDrive-Nodes müssen nach dem Import mit dem eigenen Konto verbunden werden. Die funktionalen Node-Parameter und Verbindungen entsprechen dem getesteten Export; die bereinigte Fassung wurde noch nicht erneut in n8n importiert. Eine unabhängige Neuinstallation auf einer anderen n8n-Instanz ist noch nicht nachgewiesen.

## 3. OneDrive-Ablage

Beispiel für einen Projektordner:

```text
Projekte/
└── 2026-0043/
    ├── bauAV/
    │   ├── Auftragsdaten.xlsx
    │   └── Laborauftraege.csv
    ├── mobiplan/
    │   └── Probendaten.xlsx
    ├── laborberichte/
    │   └── laborwerte.csv
    └── 04_Ergebnisse/
        └── Asbest/
            └── UA-201/
```

Für `F00-SIM` gilt dieselbe Struktur mit dem Untersuchungsauftrag `UA-417`. Die Dateinamen der Eingaben sind Beispiele; der Workflow wählt je Ordner und Dateiendung genau eine passende Datei aus. Mehrere Kandidaten, fehlende Dateien und unerwartete Formate werden gemeldet. Sicherungskopien deshalb außerhalb der eingelesenen Quellordner ablegen.

| Quelle | Format | Inhalt |
| --- | --- | --- |
| bauAV | XLSX | Auftragskopf und Projektmerkmale |
| bauAV | CSV | Laboraufträge und erwartete Untersuchungen (Sollpositionen) |
| mobiPlan | XLSX | Proben, Entnahmestellen und Probenmerkmale |
| Laborberichte | CSV | Konsolidierte Laborbefunde (Schnittstelle zum vorgelagerten Laborbaustein) |

CSV-Dateien müssen UTF-8-kodiert und kommagetrennt sein. Semikolons als Trennzeichen werden im aktuellen Stand nicht automatisch erkannt. Die erste Tabellenzeile enthält die Spaltenüberschriften. Der Labor-Datenvertrag verlangt 27 Pflichtspalten; die vollständigen Feldlisten und optionalen Spalten sind in `Spalten und Projekt prüfen` hinterlegt. Die Schnittstellen sind auf die simulierten Exporte abgestimmt und müssen vor einem Pilotbetrieb mit echten Exporten abgeglichen werden.

## 4. Konfiguration

In der Node `Einstellungen`:

| Variable | Standard | Bedeutung |
| --- | --- | --- |
| `wurzel` | `'Projekte'` | Wurzelordner im eigenen OneDrive |
| `lerntabellen` | `false` | Optionale, bestätigte Erfahrungshinweise aus n8n-Datentabellen lesen |
| `archiv` | `true` | Ergebnis-ZIP zusätzlich in OneDrive ablegen |
| `warnTage` | `14` | Hinweis bei älteren Exporten bzw. Labor-Eingängen; keine automatische Verwerfung |

Bei aktivem Archiv den passenden Ergebnisordner `04_Ergebnisse/Asbest/<Auftrag-ID>/` vorab anlegen. Mit `archiv = false` erfolgt nur die direkte ZIP-Ausgabe. Wenn die Archivierung nicht bestätigt wird, gibt der Workflow weiterhin das ZIP zum lokalen Sichern aus. Die erfolgreiche Archivierung in einer neuen Umgebung ist separat zu prüfen.

## 5. Bedienung

### Statusabfrage

1. Workflow ausführen und im Startformular **Bearbeitungsstand abrufen** sowie **Asbest** auswählen.
2. Projekt auswählen; bei mehreren Untersuchungsaufträgen zusätzlich den gewünschten Auftrag auswählen.
3. Statusseite prüfen: formale Vollständigkeit, Laborergebnisse, vorläufige Regelbewertung, zusätzlicher fachlicher Prüfbedarf, Probendetails, Bearbeitungsstand sowie Quellen und Aktualität.

Die Statusabfrage erzeugt keinen Gutachtenentwurf und verändert die Quelldateien nicht. Auch bei ausstehenden Laborbefunden können bereits formal zugeordnete Ergebnisse angezeigt werden.

### Teilgutachtenentwurf

1. Workflow erneut ausführen und **Teilgutachtenentwurf erstellen** sowie **Asbest** auswählen.
2. Projekt und gegebenenfalls Untersuchungsauftrag auswählen.
3. Wenn erforderlich, belegte Kontextangaben ergänzen oder offen lassen. Die Antworten gelten nur für diesen Lauf und verändern die Exporte nicht.
4. Bei formal vollständigen Daten und eingehaltenem Geltungsbereich das ZIP herunterladen. Bei formalen Datenkonflikten oder unvollständiger Zuordnung wird die Entwurferstellung gesperrt.
5. ZIP entpacken und beide HTML-Dateien getrennt öffnen:
   - `Gutachtenentwurf_<Projekt-ID>_<Auftrag-ID>.html`
   - `Pruefliste_<Projekt-ID>_<Auftrag-ID>.html`
6. In Word oder LibreOffice bearbeiten und bei Bedarf als DOCX speichern. Gelb markierte Felder fachlich ergänzen, Anlagen beifügen und die interne Prüfliste abarbeiten. Die Prüfliste ist nicht für den Auftraggeber bestimmt.

Formale Vollständigkeit ist nicht gleich fachliche Freigabe. Bei fachlich offenen Bewertungen, etwa widersprüchlichen Parallelproben, kann ein ausdrücklich ungeprüfter Entwurf erstellt werden, sofern die formalen und technischen Voraussetzungen erfüllt sind.

## 6. Referenzfälle für die Vorführung

| Kennzahl | 2026-0043 – Bürogebäude | F00-SIM – Schule |
| --- | ---: | ---: |
| Erwartete / zugeordnete Laborbefunde | 6 / 6 | 6 / 6 |
| Asbest nachgewiesen | 2 | 3 |
| Asbest nicht nachgewiesen | 4 | 3 |
| Offene Regelbewertungen | 0 | 0 |
| Proben mit Fallregelhinweisen | 0 | 3 |
| Offene Punkte der internen Prüfliste | 9 | 11 |

Beim Schulprojekt wird für P-113 der zusätzliche Hinweis S01 angezeigt; S14 betrifft P-031, P-113 und P-110. Beide Regeln sind vorläufige Prüfhinweise, keine automatisch freigegebenen fachlichen Entscheidungen.

Am 15.12.2026 wurden die beiden vollständigen Referenzfälle, die überarbeitete Statusseite, fehlerhaftes CSV-Format, ausstehende Laborbefunde (Status und Entwurfssperre), widersprüchliche Parallelproben sowie eine fehlende Probendatei mit simulierten Daten getestet. Die abschließenden Durchläufe mit wiederhergestellten Originaltestdaten waren erfolgreich.

## 7. Grenzen und offene Punkte

- Fachliche Validierung der Regelbasis, Quellen und Grenzwertlogik durch Schadinsky erforderlich. Qualitative Nachweise sind nicht mit numerischen Grenzwertüberschreitungen gleichzusetzen.
- Die optionalen Lerntabellen (`gw_regeln`, `gw_faelle`) sind deaktiviert und nicht Bestandteil der erfolgreichen Referenztests. In diesem Export ist kein KI-Agent integriert.
- Die Prüfliste kann bei widersprüchlichen Parallelproben mehrere Einträge für denselben Konflikt enthalten. Bei fehlenden Quelldateien können Folgefehlermeldungen sowie missverständliche Nullwerte erscheinen.
- Mehrfachaufträge, Berichtskorrekturketten, numerische Grenzfälle, optionale Lerntabellen, abgesicherter Formularzugriff und Wiederanlauf in einer unabhängigen n8n-Instanz sind durch die dokumentierten Tests nicht vollständig abgedeckt.
- Keine automatische fachliche Entscheidung über Sanierungsmaßnahmen, Abfalleinstufung oder Freigabe; kein automatischer Versand an Kunden.

## 8. Workflow-Struktur

Die neun nummerierten Abschnitte im n8n-Editor dokumentieren die Verarbeitung vom Startformular über OneDrive, Tabellenimport, Vereinheitlichung, Prüfung 1 und Regelbewertung bis zur Statusseite bzw. Erstellung und Ausgabe des Gutachtenpakets. Die Laborberichtsextraktion erfolgt vorgelagert; der Gesamtworkflow liest deren konsolidierte CSV ein.

Die JSON-Datei enthält 71 Nodes (62 funktionale Nodes und neun Sticky Notes). Der finale Export wurde statisch auf JSON-Gültigkeit, JavaScript-Syntax sowie vollständige Node-Verbindungen geprüft. Diese Prüfung und die simulierten Funktionstests sind kein Nachweis der Eignung für den Produktivbetrieb.

## 9. Einordnung in die Projektdokumentation

- [Konzept B2 – Bürozeit der PL senken](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Konzept%20B2%20%E2%80%93%20B%C3%BCrozeit%20der%20PL%20senken.md) – übergeordnetes Konzept.
- [Datenvertrag Team-PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Datenvertrag%20Team-PoC.md) – bestehender Datenvertrag; für die tatsächlich akzeptierten Spalten des Gesamtworkflows ist die Node `Spalten und Projekt prüfen` maßgeblich.
- [Entscheidungsvorlage Asbest-Regel](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Entscheidungsvorlage%20Asbest-Regel.md) – fachliche Entscheidungsgrundlage, deren Abgleich mit der Implementierung noch aussteht.
- Technische Quellen: finaler n8n-Export vom 15.12.2026 sowie die simulierten Statusabfragen, Gutachtenentwürfe und internen Prüflisten der Testläufe vom selben Tag.

Die verlinkten Konzeptnotizen wurden für diese README nicht inhaltlich erneut geprüft.
