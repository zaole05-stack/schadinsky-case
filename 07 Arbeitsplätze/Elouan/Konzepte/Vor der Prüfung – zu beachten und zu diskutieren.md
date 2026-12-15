---
typ: arbeitsnotiz
status: entwurf
stand: 2026-12-15
tags: [poc, workflow, dauerbetrieb, sicherheit, offene-punkte]
---

# Vor der Prüfung: zu beachten und zu diskutieren

Punkte, die das Team vor der Abgabe und vor einem Pilot mit echten Daten klären oder im Bericht offen nennen sollte. Entwurf von Elouan, ungeprüft.

Gefunden am 15.12.2026 im Workflow „Schadinsky · Projektassistenz“ (Flos Export v1.0, 71 Knoten), bei der Frage, wie mehrere Projektleiter den Workflow nutzen.

## 1. Das Formular hat keinen Zugangsschutz

**Was:** Der Formular-Auslöser „Projektassistenz“ ist ohne Passwort eingestellt. Wer den Link kennt, kann die Projektliste aus OneDrive sehen, den Stand eines Projekts prüfen und Entwürfe als ZIP herunterladen.

**Warum wichtig:** Mit Testdaten ist das unkritisch. Mit echten Kundendaten wäre es ein Datenschutzproblem. Unterlagen aus Aufträgen sind vertraulich, Weitergabe an Dritte nur mit schriftlicher Zustimmung (CFO 1B 3.3). Ein Datenschutzvorfall ist für den GF ein Grund, den Pilot abzubrechen (GF 1B 3.1a).

**Vorschlag:** Vor dem Pilot einen Zugangsschutz am Formular einrichten, z. B. ein Passwort am Formular-Auslöser. Das kostet nichts extra. In den Eckpunkten zum Dauerbetrieb nennen.

**Zuständig:** Flo (Workflow), zu diskutieren im Team.

## 2. Der Workflow hält nicht fest, welcher PL ihn nutzt

**Was:** Das Formular fragt nur nach Aktion und Schadstoff. Als Bearbeiter steht im Entwurf, was in den Projektdaten steht. Wer den Entwurf tatsächlich erzeugt hat und wann, wird nirgends gespeichert.

**Warum wichtig:** Bei einem Fehler im Bericht muss nachvollziehbar sein, wer den Entwurf erzeugt und geprüft hat. Das Vier-Augen-Prinzip mit Prüfvermerk (Bearbeitet → Geprüft → Freigabe, Muster KB 25-0815) setzt das voraus. Auch die interne Kontrolle (CFO 1B 3.4c) braucht es.

**Vorschlag:** Den Namen des PL im Formular abfragen oder über die Anmeldung erfassen und mit Datum im Entwurf und in einem Protokoll ablegen.

**Zuständig:** Flo (Workflow), zu diskutieren im Team.

## 3. Oles Mistral-Modell ist abgeschaltet

**Was:** In Oles Labor-Eingang (v2, Live-Stand Runde 4) steht für den Mistral-Weg das Modell `magistral-medium-latest` (Knoten „Mistral“ und „Mistral (Erklärung)“). Laut Mistral-Doku ist Magistral Medium 1.2 (`magistral-medium-2509`, Alias `magistral-medium-latest`) seit 22.05.2026 veraltet und seit **31.07.2026 abgeschaltet**. Als Ersatz nennt Mistral „Mistral Medium 3.5“ (docs.mistral.ai/models, abgerufen 15.12.2026, Stufe C).

**Warum wichtig:** Schaltet jemand den Schalter *KI wählen* auf Mistral, schlägt der Lauf fehl. Für die Kostenrechnung ist die Mistral-Variante deshalb mit Mistral Large 4 gerechnet (0,70 $ / 2,10 $ je 1 Mio. Token, EU-Endpunkt +10 %, Modellseite abgerufen 15.12.2026).

**Vorschlag:** Modellname auf eine feste, aktuelle Version umstellen, z. B. `mistral-large-4-0`, oder auf Mistral Medium 3.5. Eine feste Version statt `-latest` verlangen auch die Benchmarks (Benchmarks PoC §2a).

**Zuständig:** Ole, nur auf seinen Wunsch. Zu diskutieren im Team.

## 4. Die KI in den Flows läuft so wie gebaut nicht in der EU

**Was:**
- Ole nutzt Claude Sonnet 5 direkt bei Anthropic (n8n-Knoten Anthropic). Dort gibt es keine Verarbeitung in der EU.
- Jassin nutzt Gemini 3.5 Flash Lite über AI Studio. Google nennt dort keinen Ort.
- Jassin nutzt außerdem Tavily für die Websuche. Tavily sitzt in den USA, die EU-Version ist nur in der Erprobung.

Quelle: [[Recherche Preise je Modell (EU-Hosting)]], Stand 12.12.2026.

**Warum wichtig:** Die Kostenrechnung rechnet nur mit EU-Hosting (Entscheidungslog #30). Der GF verlangt Verarbeitung und Speicherung in der EU. Eine große Wohnungsbaugesellschaft erlaubt personenbezogene Daten nur in EU/EWR (CFO 1B 3.3). Mit Testdaten ist das egal, im Pilot nicht.

**Vorschlag:**
- Claude über Amazon Bedrock (Irland oder Stockholm) oder über Vertex AI mit Endpunkt `eu`.
- Gemini über Vertex AI mit „EU (Multi-Region)“.
- Beides kostet rund 10 % mehr, bei diesen Mengen nur Cent-Beträge.
- Für Tavily gibt es keine buchbare EU-Alternative. Klären, ob die Websuche im Pilot nötig ist oder ob die gepflegte Grenzwerttabelle reicht.

**Kosten zum Vergleich (E aus A, Listenpreise mit EU-Hosting):**
- Ole und Jassin zusammen mit den Modellen aus dem Workflow: rund 1–9 €/Monat (mittel rund 3 €).
- Mit Mistral (OCR 4.1 + Large 4): rund 0,50–4 €/Monat (mittel rund 1,60 €).
- Grundlage: Oles Durchlauftest (rund 4.100 Token ein und 2.800 aus je Laborbericht, 7 kleine Testfälle) und 320–960 Laborberichte im Jahr. Jassins Agent läuft nur bei Lücken, angenommen 10–60 im Jahr.

**Zuständig:** Ole und Jassin, nur auf ihren Wunsch. Zu diskutieren im Team.

## 5. Die Projektordner liegen heute nicht in OneDrive

**Was:**
- Flos Workflow liest die Projekte aus OneDrive: Ordner `/Projekte/<Projekt>/` mit den Unterordnern `bauAV`, `mobiplan` und `laborberichte`, über Microsoft Graph `/me/drive`.
- Oles Labor-Eingang legt die Labor-CSV dort ab.
- Bei Schadinsky liegen die Projektordner mit den fertigen Gutachten heute aber **auf dem Dateiserver im Büro**, ein Ordner je Projekt. Altgutachten liegen ebenso dort, ältere Jahrgänge teils nur als Scan.
- Nur Word-Vorlagen, Textbausteine und Grenzwerttabelle sind 2024 in eine SharePoint-Bibliothek umgezogen und werden per OneDrive synchronisiert. Die CFO sagt: „Wir sind mitten im Umzug“ (CFO 1B 3.2a).

**Warum wichtig:**
- Ohne Projektordner in OneDrive oder SharePoint findet der Workflow im Pilot keine Projekte, und jeder Aufruf endet bei „Daten fehlen“.
- `/me/drive` ist das OneDrive **eines** Kontos. Für rund 9 PL braucht es eine gemeinsame Ablage, z. B. eine SharePoint-Bibliothek, auf die der Workflow über ein Dienstkonto zugreift.
- Wer Microsoft 365 bei Schadinsky verwaltet, ist nicht belegt. Die Lizenzen kommen über ein IT-Systemhaus (CFO 1B 3.2d), eine IT-Abteilung gibt es nicht (GF 1A 1.4).

**Vorschlag:**
- Für den Pilot nur die Pilotprojekte (Berlin) in eine gemeinsame SharePoint-Bibliothek legen, mit fester Ordnerstruktur.
- Im Workflow statt `/me/drive` diese Bibliothek ansprechen.
- Den Aufwand als einmaligen Posten der Einführung nennen; er ist **nicht beziffert**.
- Klären, ob der laufende Umzug vom Dateiserver nach SharePoint (CFO 1B 3.2a) das ohnehin vorsieht.

**Zuständig:** Flo (Workflow), Ole (Ablage der CSV), zu diskutieren im Team.

## Hintergrund: Kosten bei mehreren Nutzern

Laut n8n-Preisseite enthalten alle Tarife unbegrenzt viele Nutzer. Abgerechnet wird nach Workflow-Läufen (Starter: 2.500 Läufe im Monat, 5 gleichzeitige Läufe, höchstens 5 Minuten je Lauf). Herstellerangabe, Stufe C, abgerufen am 15.12.2026 auf n8n.io/pricing. Die PL brauchen kein n8n-Konto, sie nutzen das Formular im Browser. Die Kosten bleiben bei rund 24 €/Monat, unabhängig von der Zahl der PL (rund 9 PL, [[Personal & Kapazität]]).
