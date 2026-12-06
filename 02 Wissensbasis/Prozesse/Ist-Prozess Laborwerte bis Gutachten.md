---
typ: prozess
status: geprueft
stand: 2026-12-05
tags: [prozess, ist-prozess, labor, grenzwerte, gutachten, poc-grundlage]
quelle: "Volltexte Iteration 1 und 3 (GF, CFO, BL); Prof-Feedback 05.12.2026; Muster KB 25-0815 (Dozent); Case-Intro; OnePager 21.10."
---

# Ist-Prozess: Laborwerte bis Gutachten

**Zweck:** Der heutige Ablauf vom Auftrag bis zum versendeten Kurzbericht, so genau, wie die Quellen es hergeben. Grundlage für die Planung des Soll-Workflows (n8n). Hier steht **kein** Soll und keine Lösung.

**Abgrenzung zu bestehenden Notizen:** [[Dokumentenfluss]] (Abschnitt „Schadstoffbericht“, Schritte 1–9) bleibt die Zählgrundlage für Phase 1. Diese Notiz zerlegt dieselbe Strecke feiner, vor allem zwischen Laborauftrag und Gutachten, und ergänzt Varianten, Übergaben und Lücken. Das Feedback des Professors vom 05.12.2026 ist eingearbeitet und gilt als gesetzt. Schwachstellen stehen nur als Verweis auf [[Schwachstellen]] (S-Nummern), nicht doppelt.

## Legende
- `BL 1B 3.4b` usw. = Interview-Code, wörtlich geprüft in `03 Interviews/Iteration 1|3/Volltext/`.
- `Muster KB 25-0815` = Mustergutachten des Dozenten (05.12.2026). **Aufbau und Regeln belastbar, Namen, Daten und Werte erfunden** ([[Muster – Kurzbericht Schadstofferkundung]]).
- `Prof 05.12.` = Feedback von Prof. Pohland an Gruppe 1B am 05.12.2026, mündlich, über das Team weitergegeben. **Gilt als gesetzt** (Vorgabe Nutzer 05.12.2026, [[Entscheidungslog]] #26) und geht als neueste Information älteren Aussagen vor. Inhalt: (1) Verfahren unterscheiden sich, Substanz gegen Luft; mobile Labore; (2) mehrere Labore mit eigenen Formaten und zeitversetzten Befunden; (3) Auftragsdaten aus der bauAV, Kopplung mobiplan–bauAV über Projekt- bzw. Auftrags-ID; (4) Grenzwerte hängen von Ort, Objekt und Nutzung ab, ggf. nur Berlin; (5) Datenschutz bei Kundendaten; (6) Layout wie das Original-Gutachten: Kopf- und Fußzeile, AGB, Word und PDF; (7) Laborergebnisse kommen in drei Formaten: PDF per Mail, CSV oder Excel per Mail, direkt über die bauAV (Nutzer 05.12.2026, „hat uns der Prof gesagt“).
- `Case-Intro` = Folie „Schadinsky“ in `99 Quellen/Case & Vorlesung/Case Schadinsky Intro.pdf`; `OnePager` = `Schadinsky_OnePager 21.10..pdf`.
- **[Annahme]** = unser Schluss, nicht wörtlich belegt. **[Lücke Ln]** = nicht belegt, steht unten in der Lückenliste.
- Mengenbasis: **rund 320 Standardberichte** aus Rahmenverträgen (Kurzberichte), dazu rund 60 gleicher Machart für Gewerbe und Privat, rund 90 Gutachten mit Kataster, rund 45 Entsorgungskonzepte (CFO 1B 3.1). Rund 3.500 Proben im Jahr (BL 1B 3.4a).

## Prozesstabelle

| # | Schritt | Wer | Womit (System, Datei, Format) | Eingang → Ausgang | Dauer / Menge | Übergabe, Wartezeit | Varianten, Stolpersteine |
|---|---|---|---|---|---|---|---|
| 1 | **Auftrag und Projektanlage** | PL (CFO 1C 1.2) | bauAV (CFO 1C 1.2); Auftrag per Mail, bei manchen öffentlichen Auftraggebern auf Papier (BL 1B 1.1c) | Abruf oder Auftrag des Kunden → Projekt in der bauAV mit Projektnummer, z. B. 25-0412 (BL 1B 3.4b). Die bauAV ist die Quelle der Auftragsdaten (Prof 05.12.) | rund 1.000 Einzelaufträge im Jahr, weit über die Hälfte Rahmenvertragsabrufe (BL 1B 1.8a, GF 1B 1.2b); jeder Abruf hat eine eigene Auftragsnummer (CFO 1B 3.1) | – | Die bauAV kennt kein Feld „Berichtstyp“ (CFO 1B 3.1). Die Abruf- oder Bestellnummer des Kunden steht später im Gutachten (BL 1B 3.4b) und kommt laut Lesehilfe mit den Stammdaten aus der bauAV (Muster KB 25-0815). Wie das Feld heißt und ob es sich exportieren lässt: [Lücke L1] |
| 2 | **Vorbereitung, Probenahmeplan** | PL (BL 1B 1.1a; GF 1B 1.4a) | E-Mail, PDF-Plan mit Markierungen, Word-Notiz; Altgutachten über Windows-Suche auf dem Dateiserver (BL 1B 1.1c, 1B 1.2) | Pläne, Baujahr, Umbauten, Altgutachten → Probenahmeplan, Verdachtsliste (BL 1B 1.1a, 1C 1.4) | 4 h aktiv im 24-WE-Projekt (BL 1B 1.1b) | 2–3 Wochen Terminfindung, bis alle Wohnungen zugänglich sind (BL 1B 1.1b) | Fehlende Kundeninfos (Baujahr, Pläne, Vollmacht) (BL 1C 1.3). Zugang nicht organisiert, „Mieter sind nicht da“ → zweite Begehung, 3–4 h (BL 1C 1.3) |
| 3 | **Begehung und Probenahme** | zwei Personen (BL 1B 1.1a); Zusammensetzung offen (Dokumentenfluss DF16; im Muster PL und ein Probenehmer (dieser sachkundig nach TRGS 519 Anlage 3), Muster KB 25-0815 Kap. 3.1, nur Beispiel); Hilfskraft für die Probenahme gibt es (GF 1B 1.4b) | mobiplan (eyeled) auf dem Tablet: Gebäude, Geschoss, Raum, Bauteil, Material, Probennummer, Fotos (JPEG), Probenpunkt auf PDF-Grundriss, Freitext (BL 1C 1.1) | Probenahmeplan, Materialkatalog → Proben, mobiplan-Datensatz (BL 1C 1.1) | 1 Tag, 2 Personen, rund 30 Proben im 24-WE-Projekt (BL 1B 1.1a/b); Kurzbericht meist 3–15 Proben (Muster KB 25-0815, Lesehilfe) | Synchronisation lokal → bauAV; Probendaten und Probennummern gehen über die Schnittstelle in die bauAV (BL 1C 1.1, CFO 2B 1.3a); verknüpft über die Projekt- bzw. Auftrags-ID (Prof 05.12.) | Papier, wenn der Akku leer ist, „im Keller ohne Steckdose öfter vor, als man denkt“ (BL 1B 1.2). Freitext von „Romanen“ bis „s. Foto“ (BL 1C 1.1). Unerwarteter Verbundaufbau → Schichten einzeln oder Zusatzproben, Anruf beim PL (BL 1C 1.4). Parallelproben nur bei wichtigen Materialien (BL 1B 3.5a). Daneben Diensthandys und WhatsApp-Gruppen mit Bauleitern (BL 2B 1.7) |
| 4 | **Laborauftrag** | der PL, der den Auftrag auslöst und später den Bericht erhält (BL 1B 3.4b) | aus der bauAV als PDF per Mail ans Labor (BL 1B 1.1c, 1B 1.1a) | Probenliste → Laborauftrag mit Projektnummer und Probennummern, z. B. 25-0412-P07 (BL 1B 3.4b) | aktiv „kaum“ (BL 1B 1.1b) | – | **Verteilung auf mehrere Labore:** je Parameter ein anderes Labor (A Asbest/KMF, B Chemie; BL 1B 3.4a), im Muster zwei Labore für sechs Proben (Muster KB 25-0815). Ob dafür je Labor ein eigener Auftrag entsteht: [Annahme: ja, weil jedes Labor einen eigenen Prüfbericht schickt]. Wer auslöst, ist geschlossen (PL, BL 1B 3.4b; DF6). Nach welcher Regel Parameterumfang und Express gewählt werden: [Lücke L2]. Parameter vergessen → fällt erst beim Entsorger auf (BL 1A 1.4, 1C 1.3; S08) |
| 5 | **Probenversand** | [Lücke L3] (Kurierauftrag oder Fahrt durch wen) | Kurier oder selbst vorbeigebracht (BL 1B 1.1d) | Proben → Probeneingang im Labor | – | Kurier ins akkreditierte Labor (BL 1B 1.1a) | – |
| 6 | **Analyse im Labor (extern)** | vier regelmäßige akkreditierte Labore: **A** Asbest und KMF rund 50 %, **B** Chemie (PAK, PCB, Schwermetalle) rund 30 %, **C** Ausweich und Express rund 15 %, **D** Spezielles rund 5 % der Proben; zwei bis drei weitere gelegentlich für Sonderfälle wie Raumluftmessungen (BL 1B 3.4a) | Labor-eigene Systeme [nicht Gegenstand] | Proben + Auftrag → Prüfbericht | Standard 5–10 Werktage, Express 1–3 Tage mit 50–100 % Aufpreis, Deklarationsanalysen 2–3 Wochen (BL 1B 1.1d); „meist 1 bis 2 Wochen“ vom Versand bis zum Ergebnis (BL 1B 1.2); rund 3.500 € für 30 Proben (BL 1B 1.8b) | Warten 1–2 Wochen (BL 1B 1.1b) | **Eigenes Labor:** Case-Intro („Schadstofferkundung mit eigenem Labor“) und OnePager („akkreditierte Partnerlabore und eigenes Labor“); Umsatz „vernachlässigbar“ (CFO 2B 1.6), „nicht der Rede wert“ (GF 1B 1.1a). Was es analysiert und ob es einen eigenen Bericht schreibt: [Lücke L4]. **Verfahren je Medium:** Substanzproben (Material) und Luftproben laufen über unterschiedliche Verfahren (Prof 05.12.). **Mobile Labore** sind als Variante zu berücksichtigen (Prof 05.12.); in den Interviews nicht erwähnt. Für die Sanierungsphase belegt: Messinstitute für Freigabemessungen nach Asbestsanierung, „Termin per Telefon, Ergebnis nach ein paar Tagen“ (BL 1B 1.1d) und Sonderlabore für Raumluftmessungen (BL 1B 3.4a). Welche Werte aus mobilen Laboren oder Luftmessungen in welchen Bericht eingehen: [Lücke L5]. Vor Ort gibt es Probenahmepumpen für Raumluftmessungen bei Sanierungen; ein mobiles RFA-Gerät für Blei ist nur ein Wunsch (BL 2B 1.7) |
| 7 | **Laborbericht kommt zurück** | Empfänger: der auslösende PL (BL 1B 3.4b) | **Drei Eingangsformate (Prof 05.12.):** (a) PDF per Mail, (b) CSV oder Excel per Mail, (c) direkt über die bauAV; gemeint ist: das Labor trägt die Werte selbst in die bauAV ein (Nutzer 05.12.2026 als Auslegung der Prof-Aussage). Welches Labor welches Format nutzt, ist für den Workflow egal: alle drei Wege müssen gehen (Nutzer, Soll-Anforderung). Belegt dazu: PDF per Mail an den PL, Labor A zusätzlich im Kundenportal (BL 1B 3.4b); jedes Labor eigenes Format (BL 1A 1.3). **Widerspruch, neueste Information gilt:** A und B könnten Excel oder CSV liefern, „nie konsequent genutzt“ (BL 1A 1.3, 1B 3.4a), und die bauAV hat nur Schnittstellen zu mobiplan und DATEV (CFO, Iteration 1). Welches Labor welches Format nutzt und wie Werte in die bauAV kommen: [Lücke L14] | Prüfbericht mit Labor-Auftragsnummer, Projektnummer als Kundenreferenz, unserer Probennummer, Labornummer je Probe (BL 1B 3.4b); dazu Probenbezeichnung, Verfahren, Ergebnis, bei Chemie Einheit und Bestimmungsgrenze (Muster KB 25-0815, Anlage 1) | mehrere Labore je Projekt (Prof 05.12.), also mehrere Prüfberichte; im Muster zwei Prüfberichte an zwei Tagen (Muster KB 25-0815, Kap. 3.2) | **Zeitversetzt:** Labore haben unterschiedliche Laufzeiten (BL 1B 1.1d) → Befunde eines Projekts kommen zeitversetzt (Prof 05.12.; Muster zeigt es am Beispiel) | **Labor C** lässt die Projektnummer manchmal weg und kürzt auf „P7“ (BL 1B 3.4b). Asbest kommt als Gehaltsklasse („nicht nachgewiesen“, „Spuren“, „ca. 1–5 Ma.-%“), Chemie als Zahl mit Einheit (Muster KB 25-0815; BL 1B 3.5a). Teilbefunde, Nachlieferungen, korrigierte Prüfberichte: [Lücke L6]. Kein Sammelpostfach genannt: Fällt der PL aus, liegt die Mail in seinem Postfach [Annahme; Lücke L7]. Bei Labor A liegt der Bericht zusätzlich im Portal; wer darauf zugreift, ist offen (BL 1B 3.4b) |
| 8 | **Ablage im Projektordner** | PL (BL 1B 3.4b) | Dateiserver im Büro, ein Ordner je Projekt (CFO 1B 3.2a) | PDF aus Mail → Datei im Projektordner | [Lücke L8] | – | Woran der PL merkt, dass **alle** Laborberichte eines Projekts da sind: [Lücke L8]. Dateinamen und Unterordner: [Lücke L8] |
| 9 | **Zuordnung Probe ↔ Raum/Bauteil** | PL (GF 1A 1.1) | mobiplan-Daten (in der bauAV; Export nach Excel, Fotos, PDF-Bericht möglich, BL 1C 1.1) gegen Laborbericht-PDF; Probennummer ist der rote Faden (Muster KB 25-0815, Lesehilfe) | Probennummer im Laborbericht → Raum, Bauteil, Material, Foto aus mobiplan | Teil der 7,5–8 h je Standardbericht; Anteil [Lücke, Dokumentenfluss DF3] | – | Der PL trägt Raum, Bauteil, Material und Foto **aus allen Quellen zusammen** (bauAV, mobiplan, Prüfberichte); laut Nutzer der Hauptgrund für den Zeitaufwand (Nutzer 05.12.2026, Einschätzung). Welche Quelle wofür, bleibt offen (L9 wieder offen, siehe Widerspruch mobiplan→bauAV); je Standardbericht gibt es einen mobiplan-Export (BL 2B 1.5). Vertauschte Proben oder Räume: „Probe 14 … Raum 0.21, im Bericht … 0.12“ (BL 1A 1.4, 1C 1.3; S04). Unklare Probe → Klärfall, Schritt 12 |
| 10 | **Werte übertragen** | PL (GF 1A 1.1) | von Hand aus dem PDF in Tabellen und Word-Bericht (GF 1A 1.1, GF 2B 1.8, CFO 2B 1.1, BL 1A 1.1). **Auch bei CSV, Excel oder Werten in der bauAV tippt der PL alles ab** (Nutzer 05.12.2026; passt zu „nie konsequent genutzt“, BL 1A 1.3) | Laborwerte → Wertetabellen im Bericht (Tab. 1 Probenübersicht, Tab. 2 Ergebnisse; Muster KB 25-0815) | im Standardbericht enthalten, Anteil [DF3] | – | „Abschreiben, kein Prozess“ (GF 1A 1.1). Einheiten verwechselt, mg/kg gegen Massenprozent (BL 1A 1.4). Mehrere Parameter einer Probe aus verschiedenen Laboren gehören zusammen (Muster: P02 Asbest bei A, PAK bei B; S01) |
| 11 | **Grenzwerte zusammentragen und abgleichen** (11a: passenden Beurteilungswert je Probe und Parameter nach Ort, Objekt, Nutzung, Medium heraussuchen, aus „unseren Grenzwerttabellen“ (BL 1A 1.3; es sind mehrere, Nutzer 05.12.2026) und Regelwerken TRGS, LAGA, Vollzugshinweise, SBB-Merkblätter (BL 1B 1.7b); Teilschritt laut Nutzer 05.12.2026. 11b: Wert gegen Beurteilungswert) | PL (GF 1A 1.1) | Grenzwerttabelle in Excel, gepflegt von BL (BL 1A 1.3); verbindliche Fassung in SharePoint, per OneDrive synchronisiert; lokale Kopien bekommen Änderungen nicht mit (CFO 1B 3.2a, BL 1B 3.5b) | Wert je Parameter → Vergleich mit dem Beurteilungswert (BL 1A 1.1; „Markierung aller Überschreitungen“ nennt BL 2B 1.4 als Aufgabe für einen Agenten, also Soll); im Muster Ampel rot/gelb/grün und **Stand der Tabelle im Bericht** (Muster KB 25-0815, Tab. 2, Kap. 3.3) | 5–8 geänderte Zeilen im Jahr, alle paar Jahre ein großer Umbau, z. B. 2023 Ersatzbaustoffverordnung (BL 1B 3.5b) | Änderung per Mail „Grenzwerttabelle neu“ und Montagsrunde (BL 1B 3.5b) | **Grenzwerte hängen von Ort, Objekt und Nutzung ab** (Prof 05.12.). Ort: Projekte nur in Berlin und Brandenburg (GF 1B 1.2d); für den PoC ggf. nur Berlin (Prof 05.12.); dort weitgehend gleiche Schwellen, PAK gefährlich ab 100 mg/kg, in Bayern 1.000 mg/kg (GF 1C 1.4). **Rechtslage dazu (amtlich):** 100 mg/kg OS gilt nach VH 2022 Anl. IV Tab. 1 für alle Abfälle; für mineralische Abfälle gilt zusätzlich Tab. 4 mit PAK16 Bauschutt 20, Boden 30 mg/kg TS. Was über den Beurteilungswert entscheidet (Zweck, mineralisch ja/nein, Abfallart, Bezugsbasis OS/TS, Nutzung beim Boden): [[Grenzwerte Berlin Brandenburg – Entscheidungslogik]]. Einstufung bei Spiegeleinträgen hängt an Vollzugshinweisen der Senatsverwaltung (BL 2B 1.2). Wie die Grenzwerttabelle Objekt und Nutzung abbildet (Spalten, eigene Blätter, Beispiele wie Kita oder Raumluft): [Lücke L10]. Bewertung = Wert gegen Beurteilungswert, Empfehlung zusätzlich nach Vorhaben des Kunden (Muster KB 25-0815). Falle: Asbest nur „Spuren“, aber PAK 2.800 mg/kg → gefährlich wegen PAK (Muster KB 25-0815, P02) |
| 12 | **Klärfall** (Nebenschleife) | PL [Annahme: BL sagt „wir“, BL 2B 1.3]; BL als Ansprechpartner („Matteo, kurze Frage …“, BL 1B 1.7b; Ich-Form in BL 1B 3.3c); Rückfrage beim Probenehmer (BL 1B 3.3b) | mobiplan-Notizen und Fotos, Altgutachten, Telefon zu Kollege und Labor (BL 1B 3.3b/c) | Klärpunkt → Zuordnung, Erklärung, Nachfrage beim Labor, Nachbeprobung, Rückstellprobe oder „ungünstigster Wert“ (BL 2B 1.3, 1B 3.3c) | etwa 4 von 10 Standardberichten mit Klärpunkt, 1 von 10 „echter Kopfzerbrecher“; widersprüchliche Werte bei etwa 1 von 20 (BL 1B 3.3a/c) | Nachanalyse 1 h Organisation plus 2 Wochen Warten (BL 1C 1.3); Schleife „locker zwei bis drei Wochen“ (BL 1B 1.1d) | Regeln für Parallelproben: Asbest positiv gegen „nicht nachgewiesen“ immer klären; Gehaltsklassen nicht unbedingt, dann ungünstigerer Wert; PAK, PCB, Schwermetalle ab rund 50 % Abweichung genauer hinsehen, unter 30 % normal; einer über, einer unter dem Grenzwert immer klären (BL 1B 3.5a). Unklare Probe zuordenbar mit Notizen und Fotos bei 6–7 von 10, mit Notizen allein bei etwa 4 von 10 unklaren Proben (BL 1B 3.3b, Bezug siehe Widerspruch #11). Erklärung in eigenen Unterlagen bei etwa 3 von 10 widersprüchlichen Fällen (BL 1B 3.3c). Nachanalyse = **neuer oder ergänzender Laborbericht**, der später kommt → zurück zu Schritt 7 [abgeleitet] |
| 13 | **Gutachten schreiben** | PL: „Der Projektleiter schreibt“ (BL 2B 1.4) | Word-Vorlage aus SharePoint: Kurzbericht 2019, Kataster 2016 „geflickt“, Entsorgungskonzept 2021, zwei Kundenvarianten für Wohnungsbaugesellschaften 2022 und 2023; rund 120 Textbausteine, teils aus den frühen 2010ern, daneben lokale Kopien (BL 1B 3.1, CFO 1B 3.2a); Pläne aus AutoCAD Lite (BL 1B 1.1c) | Wertetabellen, Fotos, Pläne, Bausteine → Bericht in Word, Ausgabe als Word und PDF (Prof 05.12.); Kap. 5 Bewertung und Kap. 6 Empfehlung sind Urteil des PL (Muster KB 25-0815; BL 1A 1.2) | gut ein Arbeitstag (BL 1B 1.2), 7,5–8 h einschließlich 0,5–1 h Korrektur, ohne Prüfzeit (BL 1B 3.2c); rund 70 % Regelarbeit, 30 % Kopf (BL 1A 1.2) | im 24-WE-Projekt 2–3 Wochen Liegezeit, „weil die Baustellen vorgehen“ (BL 1B 1.1b); Engpass „oft nicht das Labor, sondern unser Schreibtisch“ (BL 1B 1.2) | **Layout:** Deckblatt mit Berichtsnummer, Auftraggeber, Abrufnummer, Bearbeiter, Prüfer, Prüfvermerk; Kopfzeile mit Projekt und Objekt; Fußzeile mit Berichtsnummer, Datum, Seitenzahl und Vervielfältigungsvermerk; Anlagen 1 Laborberichte (Original-PDF), 2 Fotodoku, 3 Grundriss (Muster KB 25-0815). **AGB gehören zum Gutachten** (Prof 05.12.); im Muster nicht enthalten. Wortlaut und Stelle (Anhang, letzte Seite): [Lücke L11]. Layout wie das Original-Gutachten mit Kopf- und Fußzeile (Prof 05.12.). Gutachten trägt Projektnummer, Berichtsnummer und Abruf- oder Bestellnummer des Kunden (BL 1B 3.4b). Copy-and-paste-Reste („Turnhalle“ im Kita-Gutachten, BL 1A 1.4; S05). Veralteter Baustein in lokaler Kopie, vom Kunden gefunden (BL 1B 3.1; S51) |
| 14 | **Vier-Augen-Prüfung und Freigabe** | BL prüft etwa 6 von 10 Standardberichten, den Rest zwei erfahrene Kollegen, „vor allem wenn“ BL auf der Baustelle oder im Urlaub ist (BL 1B 3.2a) | Checkliste „nur im Kopf und als halb gepflegte Word-Datei“ (BL 2B 1.4); Prüfvermerk Bearbeitet → Geprüft → Freigabe und Versand (Muster KB 25-0815) | Entwurf → freigegebener Bericht oder Korrektur an den PL | 20–30 min je Standardbericht, zusätzlich (BL 1B 3.2a/c); etwa 3 von 10 gehen mit Korrekturen zurück, etwa 1 von 10 in eine zweite Runde; geschätzt, nicht gezählt (BL 1B 3.2b) | bis zu einer Woche Liegezeit im 24-WE-Projekt (BL 1B 1.1b); Ausfall BL zwei Wochen → Freigaben stauen sich (BL 1B 1.7a) | Geprüft werden Probennummern gegen Laborbericht und Plan, Werte gegen Grenzwerte, Einstufung, Plausibilität der Empfehlung, Fotos und Pläne, Formales (BL 2B 1.4). Korrekturschleife 10 min bis ein Nachmittag (BL 1B 3.2c) |
| 15 | **Versand an den Kunden** | [Lücke, Dokumentenfluss DF15: BL oder PL] | PDF (BL 1B 1.1c: „alles als PDF raus“); Gutachten liegt als Word und PDF vor (Prof 05.12.); Kanal [Annahme: E-Mail; Lücke L12] | freigegebener Bericht → Kunde; danach Besprechung (BL 1B 1.1a) | – | Durchlauf Probenversand bis Gutachten 3–5 Wochen (BL 1B 1.2) | Ob der Kunde neben PDF auch Word bekommt und über welchen Kanal (Mail, Portal): [Lücke L12]. Öffentliche Auftraggeber: Rechnung über deren Portale (CFO 1C 1.2), für Berichte nicht belegt |
| 16 | **Folgen nach dem Versand** | PL; Assistentin für Laborrechnungen (CFO 1C 1.2) | Excel-Liste und Outlook-Kalender je PL für die 1-Jahres-Frist der Analysen (BL 1B 1.6a); bauAV für Rechnungen | Bericht → Rechnung, Entsorgungsplanung, Frist | rund 1.000 Eingangsrechnungen, vor allem Labore, etwa 5 h je Woche (CFO 1A 1.2) | Rechnungen gehen im Schnitt 3–4 Wochen nach der Feldarbeit raus, „weil sie am Bericht hängen“ (CFO 2B 1.1) | Analyse lief zwei Wochen vor der Entsorgung ab (BL 1B 1.6a; S09). Fehlender Parameter für den Entsorger → Nachanalyse (BL 2B 1.1) |

## Datenschutz entlang des Ablaufs
| Wo | Was belegt oder gesetzt ist |
|---|---|
| Alle Schritte | Datenschutz bei Kundendaten ist zu beachten (Prof 05.12.). Unterlagen aus dem Auftrag sind vertraulich, Weitergabe an Dritte nur mit vorheriger schriftlicher Zustimmung; für personenbezogene Daten wie Mieternamen ein Auftragsverarbeitungsvertrag (CFO 1B 3.3) |
| Schritt 4–7 (Labore) | Labore sind Nachunternehmer, „in den Verträgen ausdrücklich zugelassen“ (CFO 1B 3.3). Was auf dem Laborauftrag außer Projekt- und Probennummer steht (Adresse, Objektname?): [Lücke L13]. Im Muster trägt der Prüfbericht Probenbezeichnung mit Raum, z. B. „Kleber schwarz, Flur“ (Muster KB 25-0815) |
| Schritt 3 | WhatsApp-Gruppen mit Bauleitern, „datenschutzmäßig nicht ideal“ (BL 2B 1.7) |
| Größte Wohnungsbaugesellschaft | personenbezogene Daten nur in EU/EWR, Unterauftragsverarbeiter nur nach Zustimmung (CFO 1B 3.3) |
| Bundes- und Landesobjekte | teils sicherheitsrelevant (GF 1B 1.7a); Bundesobjekte bleiben aus Testdaten komplett draußen (BL 2B 1.5) |

## Ablaufdiagramm

```mermaid
flowchart TD
    A[1 Auftrag/Abruf<br/>Projekt in bauAV, Projekt-/Auftrags-ID] --> B[2 Vorbereitung<br/>Probenahmeplan PDF + Word]
    B --> C[3 Begehung mobiplan<br/>Proben, Fotos, Raum/Bauteil]
    C -->|Sync über Projekt-/Auftrags-ID| BAUAV[(bauAV<br/>Probendaten, Probennr.)]
    C -.->|Akku leer| PAP[Papiernotiz]
    BAUAV --> D[4 Laborauftrag PDF per Mail<br/>je Labor? Annahme]
    D --> V[5 Versand<br/>Kurier oder selbst]
    V --> LA[Labor A<br/>Asbest/KMF ~50 %]
    V --> LB[Labor B<br/>Chemie ~30 %]
    V --> LC[Labor C<br/>Ausweich/Express ~15 %]
    V --> LD[Labor D<br/>Spezielles ~5 %]
    V -.-> LS[Sonderlabore<br/>z. B. Raumluft, eigenes Verfahren]
    C -.->|vor Ort| LM[Mobiles Labor<br/>Prof 05.12.]
    LM -.-> E
    V -.-> LE[eigenes Labor?<br/>Lücke L4]
    LA -->|PDF Mail + Portal<br/>5-10 WT| E[7 Laborberichte beim PL<br/>zeitversetzt, je Labor eigenes Layout<br/>Formate: PDF, CSV/Excel per Mail, bauAV - Prof 05.12.]
    LB -->|PDF Mail<br/>5-10 WT| E
    LC -->|PDF Mail, Express 1-3 Tage<br/>teils ohne Projektnr., 'P7'| E
    LD -->|PDF Mail| E
    LS -.-> E
    E --> F[8 Ablage Projektordner<br/>Dateiserver]
    F --> G{Alle Berichte da?<br/>Annahme A2, Lücke L8}
    G -->|nein, warten oder schon anfangen: A2| E
    G -->|ja| H[9 Zuordnung Probe zu Raum/Bauteil<br/>mobiplan gegen Laborbericht]
    H --> I[10 Werte abtippen<br/>PDF nach Word/Excel]
    I --> J[11 Grenzwertvergleich<br/>Excel-Tabelle SharePoint<br/>nach Ort, Objekt, Nutzung]
    J --> K{Klärpunkt?<br/>~4 von 10}
    K -->|Probe unklar| K1[Notizen/Fotos,<br/>sonst Anruf Probenehmer]
    K -->|Werte widersprüchlich| K2[Altgutachten, Anruf Labor]
    K -->|Parameter fehlt| K3[Nachanalyse<br/>1 h + 2 Wochen]
    K1 --> H
    K2 -->|erklärt oder ungünstigster Wert| L
    K2 -->|Nachbeprobung/Rückstellprobe| K3
    K3 -->|neuer/ergänzender Bericht| E
    K -->|nein| L[13 Gutachten in Word-Vorlage<br/>Kopf/Fuß, AGB, Bausteine<br/>Kap. 5/6 Urteil PL]
    L --> M{14 Vier-Augen-Prüfung<br/>BL oder erfahrener Kollege}
    M -->|~3 von 10 Korrektur| L
    M -->|freigegeben| N[15 Versand PDF, Word<br/>Kanal Mail angenommen<br/>wer: Lücke DF15]
    N --> O[16 Besprechung, Rechnung,<br/>Frist 1 Jahr, Entsorgung]
    KORR[Korrigierter Prüfbericht<br/>vom Labor? Lücke L6] -.-> E
```

Gestrichelt = Nebenweg (Papier bei leerem Akku, Sonderlabore, mobiles Labor) oder nicht belegt (eigenes Labor, korrigierte Prüfberichte; siehe Lücken).

## Stolpersteine

**Belegt**
1. Werte werden von Hand aus PDFs abgetippt (GF 1A 1.1, GF 2B 1.8, CFO 2B 1.1). → S01
2. Jedes Labor hat ein eigenes Format, die Befunde kommen zeitversetzt (BL 1A 1.3; Prof 05.12.); Ergebnisse kommen als PDF, CSV/Excel per Mail oder über die bauAV (Prof 05.12.), ein Projekt kann also mehrere Formate mischen [abgeleitet]. → S02
3. Labor C lässt die Projektnummer weg und kürzt auf „P7“ (BL 1B 3.4b).
4. Probennummern und Räume werden vertauscht (BL 1A 1.4, 1C 1.3). → S04
5. Einheiten verwechselt, mg/kg gegen Massenprozent (BL 1A 1.4).
6. Parameter fehlt im Laborauftrag, fällt erst beim Entsorger auf (BL 1A 1.4, 1C 1.3). → S08
7. Lokale Kopien von Bausteinen und Grenzwerttabelle bekommen Änderungen nicht mit (CFO 1B 3.2a, BL 1B 3.5b, 1B 3.1). → S51
8. mobiplan-Freitext uneinheitlich, „s. Foto“ (BL 1C 1.1); Papier bei leerem Akku (BL 1B 1.2).
9. Klärfälle bei etwa 4 von 10 Standardberichten, „grobe Zahlen“ (BL 1B 3.3a). Klärregeln stehen nirgends schriftlich [abgeleitet aus BL 1B 3.5a, 2B 1.4]. → S50, S52
10. Bericht liegt im 24-WE-Projekt (Kataster, nicht Standardbericht, siehe Widerspruch #10) 2–3 Wochen, weil Baustellen vorgehen (BL 1B 1.1b); Engpass „unser Schreibtisch“ (BL 1B 1.2).
11. Prüf-Checkliste nur im Kopf; Freigaben stauen sich bei Ausfall von BL (BL 2B 1.4, 1B 1.7a). → S06, S07
12. Copy-and-paste-Reste aus alten Berichten (BL 1A 1.4). → S05
13. Laborbericht landet im Postfach des auslösenden PL (BL 1B 3.4b).
14. Grenzwerte hängen von Ort, Objekt und Nutzung ab (Prof 05.12.); ein Vergleich nur nach Parameter reicht also nicht [abgeleitet].
15. Substanz- und Luftproben laufen über verschiedene Verfahren (Prof 05.12.); sie brauchen eigene Beurteilungswerte [abgeleitet].

**Annahme (nicht belegt, im Soll-Workflow prüfen)**
- A1: Bei mehreren Laboren entsteht je Labor ein eigener Laborauftrag.
- A2: Der PL wartet, bis alle Laborberichte eines Projekts da sind, und beginnt erst dann mit dem Bericht. Ebenso möglich: er beginnt mit dem ersten Teilbericht.
- A3: Fällt der PL aus, ist die Mail mit dem Laborbericht für andere nicht sichtbar, weil kein Sammelpostfach genannt ist. Ausnahme: Labor A stellt Berichte auch ins Portal (BL 1B 3.4b).
- A4: Eine Nachanalyse kommt als eigener, späterer Laborbericht zurück und muss demselben Projekt und denselben Proben zugeordnet werden.
- ~~A5~~: gesetzt durch Prof 05.12. (zeitversetzte Befunde), siehe Schritt 7.
- ~~A6~~: gesetzt durch Prof 05.12. (mehrere Labore je Fall), siehe Schritt 7.
- A7 (Vermutung Nutzer 05.12.2026): Der PL prüft die Vollständigkeit, indem er die Laboraufträge einer Projektnummer mit den zurückgekommenen Laborberichten vergleicht. Möglich, weil auf beiden Projekt- und Probennummer stehen (BL 1B 3.4b). Ergänzung Nutzer: kleines Unternehmen, oft weiß es der PL einfach; wahrscheinlich führt er eine Excel-Liste „diese Proben sind ans Labor, die müssen zurückkommen“. Ähnlich belegt ist nur die Excel-Liste je PL für Fristen (BL, Iteration 1, Fristen). Bestätigung offen: L8.

## Grenzen der Quellenlage
- Der Ablauf ist fast nur aus Sicht von BL beschrieben. Die Sicht der PL fehlt. Die Schritte 8–11 lassen sich nur in einer Zeitaufschreibung genau erheben (CFO 1C 1.3).
- Die Anteile für Klärfälle und Prüfrunden sind Schätzungen von BL, „grobe Zahlen“ (BL 1B 3.3, 1B 3.2b). Sie gelten als Schätzung, bis die Baseline gemessen ist.
- Die Prüfung vom 05.12.2026 steht im [[Prüfprotokoll]].

## Lücken
Keine weitere Fragerunde (Nutzer 02.12. und 05.12.2026, [[Entscheidungslog]] #27). Niemand wird mehr gefragt. Jede Lücke bekommt einen Umgang: **Annahme** (wir setzen fest, im Bericht genannt), **Variante** (Workflow fängt alle Fälle ab), **PoC-Messgröße** (im Test erhoben), **Risiko** (im Bericht offen benannt). Klären kann nur noch der Prof im Unterricht. Umgang ist Vorschlag PM, nicht abgestimmt.

| Nr. | Lücke | Warum wichtig für den Soll-Workflow | Umgang ohne Fragerunde |
|---|---|---|---|
| L1 | Abrufnummer kommt aus der bauAV (Muster KB 25-0815, Lesehilfe). Offen: Feldname, exportierbar? | Kopf des Gutachtens; Kopplung bauAV–Bericht | Annahme: Abrufnummer ist ein Feld im bauAV-Export; sonst Eingabe durch PL |
| L2 | Nach welcher Regel werden Parameterumfang und Express gewählt? (Rolle PL geschlossen, DF6; Rest UR7) | Laborauftrag als Eingang; Fehlerquelle B3b | Risiko (B3b); außerhalb des Workflows, Parameterumfang kommt als Eingabe |
| L3 | Wer organisiert den Probenversand? | Rolle, sonst ohne Wirkung | Risiko, ohne Wirkung auf den Workflow; nicht weiter verfolgen |
| L4 | Was analysiert das eigene Labor, gibt es dafür einen eigenen Bericht? | Weiteres Eingangsformat möglich | Variante: eigenes Labor als weiteres Labor-Format behandeln |
| L5 | Mobile Labore gesetzt (Prof 05.12.). Offen: Was messen sie, in welchem Format kommen die Werte, in welchen Bericht gehen sie? | Weiterer Eingang neben den Laborberichten | Variante: mobile Werte wie ein weiteres Format; Inhalt offen als Risiko |
| L6 | Gibt es Teilbefunde, Nachlieferungen oder korrigierte Prüfberichte, und wie sind sie gekennzeichnet? | Versionierung der Werte; Doppelung verhindern | Variante: Nachlieferung und Korrektur erkennen (gleiche Probennummer, neueres Datum), PL entscheidet; Annahme A4 |
| L7 | Gibt es ein Sammelpostfach oder eine Vertretungsregel für Laborberichte? | Eingangskanal für den Workflow | Annahme: Eingang über das Postfach des PL (BL 1B 3.4b); Vertretung als Risiko |
| L8 | Woran erkennt der PL, dass alle Laborberichte da sind? Dateinamen und Unterordner im Projektordner? | Startsignal für den Vergleich | Variante: Workflow vergleicht beauftragte mit eingegangenen Proben (A7) und zeigt, was fehlt |
| L9 | Welche Quelle nutzt der PL wofür (bauAV-Ansicht, mobiplan-Excel, mobiplan-PDF)? Laut Nutzer trägt er aus allen zusammen (05.12.2026). Widerspruch, was von mobiplan in der bauAV ankommt (BL 1C 1.1 gegen BL/CFO Iteration 1). Ein Export je Bericht existiert (BL 2B 1.5) | Zuordnungsquelle | Annahme: mobiplan-Export je Bericht (BL 2B 1.5) als Zuordnungsquelle; Widerspruch als Risiko |
| L10 | Abhängigkeit von Ort, Objekt, Nutzung gesetzt (Prof 05.12.). Offen: Wie bildet die Grenzwerttabelle das ab (Spalten, Blätter)? Neu: Führt sie Tab. 1 (100 mg/kg OS) und Tab. 4 (20/30 mg/kg TS) der VH 2022 getrennt? | Regelwerk des Vergleichs | Annahme: eigene Testtabelle nach VH 2022 mit Tab. 1 (OS) und Tab. 4 (TS) getrennt, mit Stand; Abweichung zu Schadinskys Tabelle als Risiko |
| L11 | AGB gehören dazu (Prof 05.12.). Offen: Wortlaut und Stelle im Gutachten | Layout des Ausgangs | Annahme: AGB als fester Textbaustein am Ende; Wortlaut Platzhalter |
| L12 | Word und PDF gesetzt (Prof 05.12.). Offen: Bekommt der Kunde beides, und über welchen Kanal (Mail angenommen)? | Ausgangsformat | Annahme: Ausgabe Word und PDF, Versand bleibt beim Menschen |
| L13 | Welche Kundendaten stehen auf dem Laborauftrag (Adresse, Objektname)? Datenschutz bei Kundendaten gesetzt (Prof 05.12.) | Datenschutz | Annahme: Kundendaten wie im Muster; Testdaten erfunden (Datenschutz) |
| L14 | Drei Eingangsformate gesetzt (Prof 05.12.). Offen: Welches Labor liefert welches Format, wie gelangen Werte in die bauAV (Import, Hersteller-Schnittstelle)? | Eingang des Workflows | Variante: alle drei Formate abfangen; bauAV-Import als Risiko |
| DF3 | Anteil von Zuordnung, Übertragen und Vergleich an den 7,5–8 h | Nutzen des Workflows | PoC-Messgröße: Zeit je Teilschritt im Test |
| DF15 | Wer versendet den Bericht? | Rolle am Ende | Risiko, außerhalb des Workflows (Versand bleibt beim Menschen) |
| DF16 | Wer geht zur Begehung? | Rolle | Risiko, ohne Wirkung auf den Workflow |
Eingetragen in [[Widersprüche & Datenlücken]] (05.12.2026) als Risiken: L1 = UR20, L2 = UR7, L3–L14 = UR21–UR32.

Siehe auch: [[Dokumentenfluss]], [[Prozess – Schadstoffbericht]], [[Muster – Kurzbericht Schadstofferkundung]], [[Schwachstellen]], [[IT-Systeme & Daten]]
