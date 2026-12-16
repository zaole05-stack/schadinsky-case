---
typ: arbeitsnotiz
status: entwurf
stand: 2026-12-16
tags: [poc, workflow, dauerbetrieb, sicherheit, offene-punkte, abgabe, empfehlungsschreiben, asbest]
---

# Vor der Prüfung: zu beachten und zu diskutieren

Punkte, die das Team vor der Abgabe und vor einem Pilot mit echten Daten klären oder im Bericht offen nennen sollte. Entwurf von Elouan, ungeprüft.

- **Punkte 1–5** gefunden am 15.12.2026 im Workflow „Schadinsky · Projektassistenz“ (Flos Export v1.0, 71 Knoten), bei der Frage, wie mehrere Projektleiter den Workflow nutzen.
- **Punkte 6–14** ergänzt am 16.12.2026 aus der [[Pilotempfehlung – Diskussion mit Codex (16.12.)]] und beim Schreiben von [[Empfehlungsschreiben an Schadinsky – Entwurf 2]].

## Kurzliste: Was vor der Abgabe noch geprüft werden muss

„Vor der Abgabe“ heißt vor dem Hochladen des Schreibens am 16.12., „vor TP 1“ vor der Präsentation am 17./18.12.

| # | Punkt | Bis wann | Wer | Erledigt |
|---|---|---|---|---|
| 6 | Asbest unter 0,1 % mit Nachweis steht grün: Regel entscheiden, Abschnitt 3 des Schreibens danach ausrichten | vor der Abgabe | Team (Jassin, Carlo) | ☐ |
| 7 | Abgabefassung festlegen, Anhang „Nachlesen“ angleichen (`herkunft-der-zahlen.md`) | vor der Abgabe | Team, Ole | ☐ |
| 8 | Zeichen zählen, Prüfer-Lauf auf die Abgabefassung | vor der Abgabe | Elouan | ☐ |
| 9 | Kostenrechnung: Messdesign §4 und Payback-Zeile §6 angleichen | vor der Abgabe, wenn der Anhang mitgeht | Elouan, Ole | ☐ |
| 10 | Mindestmenge für TP 1 vorbereiten | vor TP 1 | Team | ☐ |
| 11 | Entscheidungsregel nach dem Pilot wählen | vor TP 1 | Team | ☐ |
| 12 | Aufräumen vor der Vorführung (Testkandidat, Zeitzone, Testadresse) | vor TP 1 | Ole | ☐ |
| 13 | Funde aus dem Code mit Testfällen prüfen | vor einem Pilot | Ole | ☐ |
| 14 | Wartung ohne das Team klären | TP 2 | Team | ☐ |
| 1–5 | Zugangsschutz, Protokoll der Nutzer, Mistral-Modell, EU-Hosting, Projektordner | vor einem Pilot; 1, 4 und 5 stehen in Entwurf 2 als Startbedingung | Flo, Ole, Jassin | ☐ |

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

## 6. Asbest unter 0,1 % mit Nachweis steht grün als „Kein Befund“

**Was:**
- Im Gesamttest vom 16.12. (Lauf 89) stehen P-072 (Chrysotil 250 mg/kg) und P-074 (Chrysotil 600 mg/kg) als „Kein Befund“ im Entwurf, grün hinterlegt.
- Grund: Die Regel prüft nur den Abfallwert 1.000 mg/kg, also 0,1 Ma.-% (Export 16.12., Knoten „Asbest-Prüfungen (Flo)“ und „K2 Gutachten HTML bauen“).
- Die Schreibweisen „Spuren“ und „< 0,1 %“ behandelt der Code richtig. Sie werden „Prüfung erforderlich“, wie der [[Datenvertrag Team-PoC]] verlangt. Für eine Zahl unter 0,1 % mit Nachweis fehlt eine Regel.
- Das Testprotokoll erklärt die Bewertung nur mit dem Vergleichswert und wertet sie nicht als Fehler (`06 Abgabe/Nachlesen/test-gesamtkette-1612.md`).

**Warum wichtig:**
- Im Muster gilt „jeder Nachweis = asbesthaltig nach GefStoffV/TRGS 519, abfallrechtlich gefährlich ab 0,1 Ma.-%“. Die Ampel zeigt Rot bei jedem Nachweis ([[Muster – Kurzbericht Schadstofferkundung]]).
- Für den GF ist Zuverlässigkeit ein K.-o.-Kriterium: „Ein falscher Grenzwert im Bericht kostet mehr als jede Ersparnis“ (GF 1A 1.4).
- Entwurf 2 nennt das als Fehler und macht die Korrektur zur Startbedingung. Das passt nur, wenn das Team die Regel so sieht.
- Die GF-Sicht (simuliert, keine Quelle) würde in TP 1 als Erstes fragen, wer das entschieden hat und ob Herr Blanco es kennt.

**Vorschlag:**
- Die [[Entscheidungsvorlage Asbest-Regel]] entscheiden (offen seit 11.12., UR33): zwei Aussagen, A „asbesthaltig“ (rot bei jedem Nachweis) und B „Gehalt ≥ 0,1 %“ (darunter gelb, der PL stuft ein).
- Vor der Abgabe reicht die Entscheidung. Umbauen kann man den Workflow danach.
- In TP 1 P-072 und P-074 nicht als richtig vorführen, sondern selbst als gefundenen Fehler mit Startbedingung nennen. P-075/P-076 (widersprüchliche Parallelproben erkannt) als Stärke zeigen.
- Ungeprüft ist noch, wie LAGA M 23 „Spuren“ und „< 0,1 M.-%“ wertet.

**Zuständig:** Jassin (Regeln), Carlo (Entwurf), im Team entscheiden. Vor der Abgabe.

## 7. Welche Fassung geht raus, und passt der Anhang dazu?

**Was:**
- In `06 Abgabe/Bericht/` liegen [[Empfehlungsschreiben an Schadinsky – Entwurf 1]] und [[Empfehlungsschreiben an Schadinsky – Entwurf 2]]. Entwurf 2 setzt das Ja in Stufen aus der Pilotempfehlung um.
- `06 Abgabe/Nachlesen/herkunft-der-zahlen.md` beschreibt eine „Fassung der Abgabe vom 16.12.2026“ mit anderer Gliederung: „Abschnitt 2: Tests“ mit 9 von 9 Prüfpunkten, 13 von 13 Fällen, Agent höchstens dreimal und 90 Tagen. Diese Fassung liegt nicht im Repo.
- Die neuen Zahlen aus Entwurf 2 (560 h, 3,5 h, 2,5 h, 28.800 €, 176 Bausteine) fehlen dort. Ihre Herkunft steht in der Arbeitsnotiz von Entwurf 2.
- Laut README im Ordner Nachlesen ist das Testprotokoll vom 16.12. noch nicht gegengelesen. `dauerbetrieb.md` rechnet mit älteren Zahlen, `workflow-ueberblick.md` ist in zwei Punkten überholt.

**Warum wichtig:** Schreiben und Anhang werden zusammen gelesen. Abschnittsnummern und Zahlen müssen übereinstimmen.

**Vorschlag:**
- Das Team legt die Abgabefassung fest.
- Danach `herkunft-der-zahlen.md` an deren Gliederung anpassen.
- Den Link im Schreiben prüfen. Er zeigt auf den Ordner Nachlesen im Zweig main.

**Zuständig:** Ole (Nachlesen), Elouan (Schreiben). Vor der Abgabe.

## 8. Zeichenzahl und Prüfung des Schreibens

**Was:**
- Entwurf 2 hat 9.622 Zeichen als reiner Text mit Leerzeichen und 9.933 mit Markdown-Zeichen. Entwurf 1 hat 9.828 und 10.007.
- Ob mit oder ohne Leerzeichen gezählt wird und ob Anhänge mitzählen, ist offen ([[Feedback Prof 10.12.md|Feedback Prof 10.12.]]).
- Entwurf 2 und die Pilotempfehlung hat der Prüfer nicht gesehen.

**Vorschlag:** Nach jeder Änderung neu zählen, von der Überschrift bis „Zum Nachlesen“. Vor dem Hochladen ein Prüfer-Lauf auf die Abgabefassung: Zahlen gegen die Kostenrechnung, Interview-Codes gegen den Volltext.

**Zuständig:** Elouan. Vor der Abgabe.

## 9. Die Kostenrechnung passt nicht mehr ganz zum Schreiben

**Was:**
- [[Kostenrechnung Team-Workflow]] §4 sagt: „Der PL schreibt seinen Bericht wie immer und vergleicht ihn mit dem Entwurf.“ Entwurf 2 sagt: zwei Wochen vergleichen, danach arbeitet der PL vom Entwurf aus, gemessen wird ab Woche 3.
- §6, Zeile „Payback ≤ 12 Monate, mit eigener Schätzung“, nennt im mittleren Fall 8 Monate. §5 und die Nachrechnung ergeben 6,9: 6.832 € ÷ (22.464 € − 10.630 €) × 12.
- Beides steht auch in der Kopie `06 Abgabe/Nachlesen/kostenrechnung.md`.

**Warum wichtig:** Nur wer vom Entwurf aus arbeitet, erzeugt eine Nachher-Zeit. Die CFO will die Prüfung jedes Entwurfs in der Nachher-Messung (CFO 1B 3.4c). Der GF bricht ab, wenn das Prüfen nach sechs Wochen Eingewöhnung länger dauert als das Selberschreiben (GF 1B 3.1a).

**Vorschlag:** §4 und §6 angleichen, danach die Kopie im Ordner Nachlesen. Prüfen, ob die Pilotstunden (200 h laut CFO, 56–116 h eigene Schätzung) gleich bleiben.

**Zuständig:** Elouan (Kostenrechnung), Ole (Kopie). Vor der Abgabe, wenn der Anhang mitgeht.

## 10. Wie viele Berichte passen?

**Was:**
- Die Rechnung tut so, als lägen alle 320 Berichte in Berlin und hätten einen Asbest-Teil. Gezählt hat das niemand ([[Widersprüche & Datenlücken]] UA24, UA25).
- Für 18 Monate Payback braucht es mit den Obergrenzen der CFO rund 563 freie Stunden im Jahr (E). Das sind 1,8 h je Bericht, wenn alle 320 passen, und 3,5 h, wenn nur 160 passen.

**Warum wichtig:** Das ist in Entwurf 2 das Hauptargument, warum wir den Dauerbetrieb heute nicht empfehlen. In TP 1 kommt wahrscheinlich die Frage: „Wie viele sind es denn?“

**Vorschlag:** Offen sagen, dass die Zahl fehlt, und Stufe 0 (zählen) als ersten Schritt zeigen. Keine neue Zahlenfrage an Schadinsky. Für TP 1 die Rechnung am Beispiel vorbereiten (Tabelle in der Pilotempfehlung).

**Zuständig:** Team. Vor TP 1.

## 11. Entscheidungsregel nach dem Pilot

**Was:** Die Kostenrechnung entscheidet mit drei Zonen um 1,8 h (§5b). Codex schlägt vor, dass die untere 95-%-Grenze der gemessenen Ersparnis die Schwelle erreichen muss. Die strengere Regel verhindert ein falsches Go, macht ein Go aber seltener. Entwurf 2 sagt nur: Bleibt es unsicher, wird der Dauerbetrieb zurückgestellt.

**Vorschlag:** Im Team eine Regel wählen, bevor TP 1 danach fragt. Die Grenzen sollen aus der Streuung der Baseline folgen und vor dem Live-Pilot unterschrieben werden.

**Zuständig:** Team. Vor TP 1.

## 12. Aufräumen vor der Vorführung

**Was** (aus dem Testprotokoll vom 16.12.):
- Der Testkandidat `K-20261216-4zz7ur` steht noch in der Tabelle gw_kandidaten. Vor der Vorführung im Formular „Grenzwert-Kandidaten prüfen“ ablehnen.
- Im Gesamt-Workflow fehlt die Zeitzone Europe/Berlin.
- Die Läufe 85 und 90 stehen auf „waiting“. Das ist harmlos, sie können gelöscht werden.
- Die Mail an Blanco geht an die Testadresse.

**Zuständig:** Ole. Vor TP 1.

## 13. Funde aus dem Code ohne Testlauf

**Was:** Codex hat beim Lesen des Exports zwei Punkte gemeldet:
- Korrekturberichte eines Labors, also eine neue Version desselben Berichts, könnten gesperrt werden.
- CSV und Excel gehen heute auch an die KI („Wie lesen?“), statt fest zugeordnet zu werden.

Beides ist nur gelesen, nicht durch einen Lauf geprüft.

**Warum wichtig:** Labor A und B könnten CSV oder Excel liefern (BL 1B 3.4a). Mit fester Spaltenzuordnung braucht es dafür keine KI. Entwurf 2 empfiehlt, das schon für den Pilot anzufragen.

**Vorschlag:** Vor einem Pilot je einen Testfall: Korrekturbericht eines Labors und CSV von Labor A.

**Zuständig:** Ole, nur auf seinen Wunsch. Vor einem Pilot.

## 14. Wartung ohne das Team

**Was:** Der Gesamt-Workflow hat 176 Knoten, 61 davon mit eigenem Code (Export 16.12.). Schadinsky hat keine IT-Abteilung (GF 1A 1.4). Die CFO setzt für externe Betreuung höchstens 3.000 € im Jahr an (CFO 2B 1.4), unsere eigene Schätzung 800 € (8 h × 100 €, A).

**Warum wichtig:** Bei 61 Code-Knoten sind 8 Stunden im Jahr wahrscheinlich zu knapp (Einschätzung, A). Ohne gesicherte Wartung gibt es keinen Dauerbetrieb (Entwurf 2, Stufe 4).

**Vorschlag:** In den Eckpunkten zum Dauerbetrieb: Übergabe an einen Dienstleister, der Wiederherstellung und Updates ohne uns vorführt. Testsuite und Doku mitgeben. Für TP 2 vorbereiten.

**Zuständig:** Team. Für TP 2.

## Hintergrund: Kosten bei mehreren Nutzern

Laut n8n-Preisseite enthalten alle Tarife unbegrenzt viele Nutzer. Abgerechnet wird nach Workflow-Läufen (Starter: 2.500 Läufe im Monat, 5 gleichzeitige Läufe, höchstens 5 Minuten je Lauf). Herstellerangabe, Stufe C, abgerufen am 15.12.2026 auf n8n.io/pricing. Die PL brauchen kein n8n-Konto, sie nutzen das Formular im Browser. Die Kosten bleiben bei rund 24 €/Monat, unabhängig von der Zahl der PL (rund 9 PL, [[Personal & Kapazität]]).
