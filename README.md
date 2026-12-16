# Case Schadinsky – Gruppe 1B

Arbeitsordner der Gruppe 1B für den Case Schadinsky im Modul IuK-Management (HWR Berlin, WS 26/27, Prof. Dr. Sven Pohland).

**Wer nur das Ergebnis lesen will:** Das Empfehlungsschreiben liegt in [`06 Abgabe/Bericht/`](<06 Abgabe/Bericht>). Die Belege dazu (Rechnungen, Testprotokolle, Workflow-Beschreibung) liegen GitHub-lesbar in [`06 Abgabe/Nachlesen/`](<06 Abgabe/Nachlesen/README.md>).

## Worum es geht

Die Schadinsky GmbH ist ein Berliner Ingenieurbüro für Gebäudeschadstoffe. Der Case ist fiktiv. Den Auftrag gibt der Dozent vor:

1. 2–3 Einsatzbereiche für KI-Agenten bei Schadinsky finden.
2. Ein Szenario begründet auswählen.
3. Dieses Szenario per Proof of Concept (PoC) betriebswirtschaftlich und technisch prüfen.
4. Eckpunkte für den Dauerbetrieb skizzieren.

Wortlaut und Abgrenzung: [`01 Auftrag & Projekt/Kernaufgabe.md`](<01 Auftrag & Projekt/Kernaufgabe.md>).

## Unser Ergebnis in Kürze

- **Gewählt:** der Schadstoffbericht, genauer das Teilgutachten Asbest in Berlin. Begründung und Rangliste der Probleme: [`04 Probleme/Problemkosten.md`](<04 Probleme/Problemkosten.md>).
- **PoC:** ein n8n-Workflow vom Laborbericht bis zum Gutachtenentwurf mit Prüfliste. KI liest die Laborwerte. Den Rest erledigen feste Regeln. Der Projektleiter bewertet fachlich und gibt frei.
- **Workflow, kein Agent:** Wo der Lösungsweg feststeht, ist ein Workflow billiger und besser prüfbar. Agenten lohnen sich erst bei späteren Erweiterungen.
- **Empfehlung:** ein Ja in Stufen. Erst ein dreimonatiger Pilot, der Dauerbetrieb erst nach gemessenem Nutzen.
- **Einschränkung:** Alle Tests liefen mit erfundenen Daten. Alle Ersparnisse sind geschätzt, nicht gemessen.

## Wie wir vorgegangen sind

**Verstehen → Probleme → Lösungsideen → Prüfen.** Wir haben nicht mit einer Lösung angefangen. Grundlage sind die Interviewrunden (Iteration 1–4) mit drei Personen der Schadinsky GmbH:

| Kürzel | Person | Rolle |
|---|---|---|
| GF | Ernie Schadinsky | Geschäftsführer |
| CFO | Gisela von Alexingen | Finanzen, Prokuristin |
| BL | Matteo Blanco | Fachingenieur Schadstoffmanagement |

Jede Tatsache im Ordner ist mit einem **Interview-Code** belegt. Beispiel `CFO 1B 3.1`: Person CFO, gefragt von Gruppe 1B, Runde 3, Frage 1. Antworten anderer Gruppen nutzen wir auch. Widersprechen sich Aussagen, gilt die neueste.

## Was wo liegt

Die Ordner folgen dem Vorgehen.

| Ordner | Phase | Was drin ist | Gute Einstiege |
|---|---|---|---|
| [`00 Start`](<00 Start>) | – | Einstiegsseite mit Navigation, Quellenverzeichnis | [`Start.md`](<00 Start/Start.md>) |
| [`01 Auftrag & Projekt`](<01 Auftrag & Projekt>) | – | Auftrag, Termine, Projektplan, Entscheidungen, Prüfprotokoll, Feedback des Dozenten | [`Kernaufgabe.md`](<01 Auftrag & Projekt/Kernaufgabe.md>), [`Entscheidungslog.md`](<01 Auftrag & Projekt/Entscheidungslog.md>) |
| [`02 Wissensbasis`](<02 Wissensbasis>) | Verstehen | Unternehmen, Personen, Prozesse, IT, Recht und Markt, Vorlesungsinhalte, Glossar | [`Dokumentenfluss.md`](<02 Wissensbasis/Prozesse/Dokumentenfluss.md>), [`KI-Agent vs. Chatbot vs. Workflow.md`](<02 Wissensbasis/Methodik/KI-Agent vs. Chatbot vs. Workflow.md>), [`Glossar.md`](<02 Wissensbasis/Glossar/Glossar.md>) |
| [`03 Interviews`](<03 Interviews>) | Verstehen | je Runde: Fragen, Zusammenfassungen, wörtliche Antworten in `Volltext/` | [`Fragenregister.md`](<03 Interviews/Fragenregister.md>) |
| [`04 Probleme`](<04 Probleme>) | Probleme | Schwachstellen, Problemnetz, Problemkosten in Stunden und Euro, Datenlücken | [`Problemkosten.md`](<04 Probleme/Problemkosten.md>), [`Schwachstellen.md`](<04 Probleme/Schwachstellen.md>) |
| [`05 Lösungsansätze`](<05 Lösungsansätze>) | Ideen, Prüfen | nach Reife: `1 Ideen`, `2 Auswahl`, `3 Konzept & PoC`, `4 Dauerbetrieb` | [`Leitplanken für KI-Agenten.md`](<05 Lösungsansätze/2 Auswahl/Leitplanken für KI-Agenten.md>), [`Gesamtworkflow – Überblick.md`](<05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow – Überblick.md>), [`Kostenrechnung Team-Workflow.md`](<05 Lösungsansätze/3 Konzept & PoC/Kostenrechnung Team-Workflow.md>) |
| [`06 Abgabe`](<06 Abgabe>) | Abgabe | Empfehlungsschreiben, Belege zum Nachlesen, Folien und Video für TP 1, Vorbereitung TP 2 | [`Nachlesen/README.md`](<06 Abgabe/Nachlesen/README.md>) |
| [`07 Arbeitsplätze`](<07 Arbeitsplätze>) | – | eigene Ordner von Carlo, Elouan, Jassin und Ole: Entwürfe und PoC-Bausteine, **ungeprüft** | je Ordner die `Arbeitsplatz ….md` oder `README.md` |
| [`99 Quellen`](<99 Quellen>) | – | Originaldateien: Case-Unterlagen, Vorlesung, Interviews, Recht, Branchenberichte. **Nicht verändern.** | – |

### Der PoC-Workflow

Der zusammengesetzte n8n-Workflow liegt in [`05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/`](<05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow>):

- `README.md`: Geltungsbereich, Einrichtung, Bedienung
- `*.json`: Workflow-Export zum Import in n8n
- `Testdaten/`, `Testprotokoll.md`: erfundene Testfälle und Ergebnisse
- `Beispieloutputs/`: Bildschirmfotos und Entwürfe aus Testläufen

Die Einzelbausteine (Labor-Eingang, Auftragsdaten, Grenzwerte, Gutachtenentwurf) liegen in den Arbeitsplätzen in `07`. Wer welchen Teil gebaut hat, steht in [`06 Abgabe/Nachlesen/workflow-ueberblick.md`](<06 Abgabe/Nachlesen/workflow-ueberblick.md>).

## Hinweise zum Lesen

- **Obsidian-Vault.** Die Notizen sind für [Obsidian](https://obsidian.md) geschrieben. Verweise in doppelten eckigen Klammern (`[[Notiz]]`) funktionieren auf GitHub nicht. Am bequemsten ist es, den Ordner in Obsidian als Vault zu öffnen. Für GitHub gedacht ist nur `06 Abgabe/Nachlesen/`.
- **Status im Kopf der Notiz.** Viele Notizen tragen oben `status` und `stand`. „Entwurf“ heißt: nicht geprüft.
- **Kennungen bei Zahlen.** G = von Schadinsky genannt, E = daraus errechnet, A = unsere Annahme, C = Herstellerangabe.
- **Simulierte Aussagen sind keine Quelle.** Was als `[simuliert]` markiert ist, stammt von unseren KI-Personas und diente nur zur Vorbereitung.
- **HTML-Dateien** (Problemnetz, Ist-Plan, Beispielentwürfe) zeigt GitHub nur als Quelltext. Zum Ansehen herunterladen und im Browser öffnen.

## Arbeiten mit KI-Agenten

Wir haben mit Claude Code und einem Team aus Agenten gearbeitet. Ihre Rollen sind in [`.claude/agents/`](<.claude/agents>) beschrieben: Projektmanager, Analyst, Fragen-Agent, Recherche, Quantifizierer, Prüfer, dazu Personas von GF, CFO und BL und zwei Berater. Die Agenten haben zugearbeitet. Entschieden und verschickt hat das Team. Regeln für die Agenten stehen in [`CLAUDE.md`](CLAUDE.md) und [`AGENTS.md`](AGENTS.md).

## Termine

| Datum | Was |
|---|---|
| 16.12.2026 | Abgabe Empfehlungsschreiben |
| 17./18.12.2026 | Teilprüfung 1: Präsentation der Empfehlung |
| Januar 2027 | Teilprüfung 2: Reflexionsgespräch |
