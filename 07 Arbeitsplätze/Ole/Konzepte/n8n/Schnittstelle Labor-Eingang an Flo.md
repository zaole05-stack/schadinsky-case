---
typ: konzept
tags: [poc, n8n, labor, schnittstelle, entwurf]
stand: 2026-12-11
status: Entwurf, Feldnamen mit Flo und Jassin abstimmen
---

# Schnittstelle: Labor-Eingang (Ole) → Projekt-CSV → Flo

**Stand 11.12. (Runde 4, n8n-Version „Runde 4: Prompts“):** Die Notiz beschreibt den Live-Stand in n8n. Der Workflow ist *Labor-Eingang (Ole) v2* (ID `X1GclAl0H6JjZSwG`). Eine Kopie liegt in `Testbereich/Labor-Eingang (Ole) v2 – Live-Stand Runde 4.json`.

Jedes Projekt hat einen Ordner `Projekte/<projekt>/`, zum Beispiel `F00-SIM`. Darin liegen die Unterordner `bauAV`, `laborberichte`, `manuell_eingetragene_laborberichte` und `mobiplan`.
- Flo schreibt in `bauAV`. Ole liest dort nur.
- Oles Workflow schreibt nur nach `laborberichte`.

## Ablauf

1. **Eingang:** Ein Laborbericht kommt auf einem von zwei Wegen an.
   - Als Mail-Anhang im Outlook-Testpostfach. Anhänge von Absendern, die nicht auf der Liste stehen, werden nicht gelesen. Ist die Liste leer, gilt jeder Absender. Anhänge über 10 MB werden ebenfalls nicht gelesen. Beides wird ein Problemfall.
   - Ein Nutzer legt ihn in `Projekte/<projekt>/manuell_eingetragene_laborberichte` ab. Der Ordner-Trigger überwacht `Projekte` mit allen Unterordnern. Weiter geht nur, was im manuellen Ordner liegt. Das Projekt kommt dann aus dem Ordnerpfad.
2. **Lesen:** Der Workflow liest PDFs mit Textebene, CSV- und Textdateien sowie Excel. Scans ohne Textebene und andere Dateitypen gehen an die Sammeladresse.
3. **KI liest:** Im PoC liest **Claude**. Der Schalter *KI wählen* steht auf `claude`.
   - Der Mistral-Weg ist abgekoppelt, bis es Zugangsdaten gibt (EU-Endpunkt, feste Version). Mistral ist das Ziel für den Pilot.
   - **PDF:** Claude bekommt die PDF-Datei direkt.
   - **CSV und Excel:** Claude liest den Text mit den Spaltennamen.
   - Beide Wege nutzen dieselben Leseregeln. Anweisungen im Bericht befolgt die KI nicht.
   - **Prüfung danach (alle Formate):**
     - Jeder Wert muss als ganzes Wort in der Textebene stehen, im Block seiner Probe.
     - Die Kopffelder Projektnummer, Prüfbericht-Nr., Auftragsnummer des Labors und ersetzter Bericht müssen ebenfalls als ganzes Wort im Dokument stehen.
     - Ist die Antwort der KI abgeschnitten oder hat sie die falsche Form, wird der Bericht ein Problemfall.
   - **Grenze:** Ein Wert, der der falschen Probe zugeordnet wurde, aber im Block dieser Probe vorkommt, fällt nicht auf.
4. **Zuordnen:**
   - **Manuelle Ablage:** Es gilt der Projektordner. Ob der Bericht wirklich zu diesem Projekt passt, prüft der Workflow nicht (R4-07, Entscheidung offen).
   - **Mail:** Das Projekt kommt nur aus der **Projektnummer** im Bericht (BL 1B 3.4b). Das ist die Kundenangabe (`projekt_referenz`) oder die Nummer vor der Probe (`25-0412-P07`). Die Proben aus `bauAV/bauAV_Laborauftraege.csv` dienen nur als Gegenprobe. Alle Proben müssen im Projekt stehen (`P-030` = `SIM-P-030` = `P30`).
   - **Problemfall statt Raten:**
     - Der Bericht nennt keine Projektnummer.
     - Die Nummer steht nicht in bauAV.
     - Die Angaben zeigen auf mehrere Projekte.
     - Nicht alle Proben stehen im Projekt.

     Der Problemfall nennt die Projekte, in denen die Proben vorkommen. Ein Mensch ordnet zu.
   - Die Auftragsnummer des Labors wird gespeichert, aber nicht zum Zuordnen genutzt. In bauAV steht sie nicht.
5. **Eintragen:**
   - Je Projekt gibt es eine Datei `laborberichte/<projekt>_laborwerte.csv`, eine Zeile je Messwert.
   - Die Datei wird fortgeschrieben: Bisherige Zeilen bleiben.
   - Kommt derselbe Bericht noch einmal (gleiche Prüfberichtsnummer, sonst gleicher Dateiname), werden seine alten Zeilen ersetzt. Ein Korrekturbericht (`ersetzt_bericht`) ersetzt die Zeilen des alten Berichts.
   - Jeder beauftragte Parameter ohne Wert bekommt eine Zeile mit `status` = `ausstehend`. Diese Zeilen werden bei jedem Lauf neu berechnet.
   - Die Datei kann man von Hand bearbeiten, der nächste Lauf liest sie wieder ein.
   - Kann der Workflow den Projektordner, `bauAV` oder `laborberichte` nicht öffnen oder die bestehende CSV nicht lesen, wird das Projekt gesperrt. Es wird nichts geschrieben, der Bericht wird ein Problemfall.
6. **Problemfälle** (nicht zu 100 % gelesen, kein Projekt, gesperrtes Projekt, Absender oder Größe nicht erlaubt):
   - Claude stuft jedes Problem ein, bewertet die Schwere und schreibt einen Prüfvorschlag in einfacher Sprache. Die KI entscheidet nichts.
   - Drei Arten sind immer mindestens „hoch“, auch wenn die KI ausfällt: Wert steht so nicht im Dokument, Wert fehlt in den gelesenen Werten, Antwort abgeschnitten.
   - Danach geht eine Mail mit Anhang an die Sammeladresse `shadinskytest@outlook.de`. Die Dringlichkeit steht im Betreff.
   - Es wird nichts in die CSV geschrieben.
   - **Ausnahme Hinweis:** Nicht beauftragte Werte, eine falsche Einheit oder ein Wert, der schon aus einem anderen Bericht dasteht, werden eingetragen. Dazu geht ein Hinweis an die Sammeladresse.
7. **Technische Abbrüche** (zum Beispiel ein abgelaufener Zugang): Der Zweig *Fehlermeldung* im selben Workflow schickt eine verständliche Mail an die Sammeladresse. Schlüssel, Adressen, Pfade und IDs sind geschwärzt, die Meldung ist gekürzt. Siehe [[Fehlermeldungen verständlich machen]].

## Ergebnis-CSV in laborberichte (vorläufig)

- Trenner ist das Komma. Felder mit Komma stehen in Anführungszeichen (`"3,1"`).
- Ein Feld, das mit `=`, `+`, `@` oder `-` (ohne Zahl danach) beginnt, bekommt ein Hochkomma davor. So liest Excel es nicht als Formel. Beim Wiedereinlesen nimmt der Workflow das Hochkomma wieder ab.
- Es gibt 29 Spalten. Die ersten 21 sind seit dem 09.12. gleich. Die Spalten ab `status` sind **ein Vorschlag** für den Feldvertrag mit Flo und Jassin. Sie stehen hinten, damit nichts verrutscht.
- Tokenzahl und Modell der KI stehen **nicht** in der CSV. Sie laufen nur im Workflow mit, für die Kostenmessung im Durchlauftest.

```csv
projekt_id,pruefbericht_nr,labor,labor_auftragsnummer,laborauftrag_id,probe_id,probe,labornummer,parameter,parameter_code,wert_roh,einheit,wert_art,wert_zahl,seite,im_laborauftrag,quelle,datei,eingang,eingetragen_am,ki,status,medium,bezug,bg,faserart,gehaltsklasse,pruefbericht_datum,material
F00-SIM,LB-0417,Prüflabor Muster (erfunden),2026-0417,SIM-LA-B,SIM-P-034,P-034,L26005,PAK (EPA 16),pak_16,"3,1",mg/kg,zahl,3.1,2,ja,mail,laborbericht_F00.pdf,2026-12-09T10:15:00Z,2026-12-09T10:16:02Z,claude,eingetragen,Feststoff,TS,,,,2026-12-08,
```

| Feld | Herkunft | Bedeutung |
|---|---|---|
| `projekt_id` | Projektnummer im Bericht bzw. Projektordner | Projekt, dem der Bericht zugeordnet wurde |
| `pruefbericht_nr`, `labor`, `labor_auftragsnummer` | Ole (Kopf des Berichts) | genau wie im Bericht |
| `laborauftrag_id`, `probe_id`, `parameter_code` | Flo in `bauAV_Laborauftraege.csv` | aus dem passenden Laborauftrag übernommen, leer, wenn nicht beauftragt |
| `probe`, `parameter`, `wert_roh`, `einheit`, `labornummer`, `seite` | Ole (aus dem Bericht) | genau wie im Bericht, für den Nachweis |
| `wert_art` | Ole | `zahl`, `kleiner_bg` (unter Bestimmungsgrenze), `groesser`, `nn` (nicht nachweisbar), `positiv`, `negativ`, `gehaltsklasse`, `nicht_bestimmt`, `unklar` |
| `wert_zahl` | Ole | Zahl mit Punkt (`4.800` → 4800, `12,4` → 12.4). Bei `kleiner_bg` die Bestimmungsgrenze. Bei qualitativen Werten leer |
| `im_laborauftrag` | Ole | `ja`, wenn Probe und Parameter in bauAV beauftragt sind, sonst `nein` |
| `quelle` | Ole | `mail` oder `ordner` |
| `datei`, `eingang`, `eingetragen_am` | Ole | Dateiname, Eingangszeit, Zeit des Eintrags |
| `ki` | Ole | welche KI gelesen hat (im PoC `claude`) |
| **Vorschlag ab hier** | | |
| `status` | Ole | `eingetragen` oder `ausstehend` (beauftragt, noch kein Wert) |
| `medium` | Ole (aus dem Bericht) | Art der Probe: Feststoff, Eluat, Luft, Staub, Wasser, Originalsubstanz |
| `bezug` | Ole (aus dem Bericht) | Bezug des Werts, zum Beispiel TS (Trockensubstanz) |
| `bg` | Ole | Bestimmungsgrenze als Zahl, wenn der Bericht sie nennt |
| `faserart`, `gehaltsklasse` | Ole | nur bei Asbest: Faserart und Gehaltsklasse aus dem Wert |
| `pruefbericht_datum` | Ole (Kopf des Berichts) | Datum des Prüfberichts |
| `material` | Ole (aus dem Bericht) | Material der Probe, zum Beispiel Putz oder Estrich, getrennt vom Medium |

## Offen

- Die Spalten von `bauAV_Laborauftraege.csv` mit Flo festhalten. Gebraucht werden `projekt_id`, `probe_id`, `parameter_code`, `laborauftrag_id` und `einheit_soll`.
- `probe` und `parameter` mit Jassin abstimmen, weil sie der Schlüssel für die Grenzwerte sind. Dazu die Vorschlags-Spalten ab `status` mit Flo und Jassin bestätigen oder streichen.
- Zwei Läufe gleichzeitig auf dieselbe Ergebnis-CSV überschreiben sich (der letzte gewinnt). Im Test unkritisch, für den Dauerbetrieb klären (R4-12).
- Ein Upload in OneDrive darf höchstens 4 MB je Datei haben.
- Ungetestet: ob der Ordner-Trigger (Ereignis „Datei geändert“, Unterordner eingeschlossen) auch neu angelegte Dateien meldet.
- Ungetestet: Die Ergebnis-CSV ist in n8n noch nie geschrieben worden. Der Runde-4-Stand ist nie in n8n gelaufen.
- Gemeinsamer Ordner im PoC: OneDrive im Microsoft-Testkonto. SharePoint gibt es nur mit einem M365-Firmenkonto, und n8n Cloud erreicht keinen Firmenserver. Belege für Dateiserver und M365: CFO 1B 3.2a–e, CFO 2B 1.3a.
