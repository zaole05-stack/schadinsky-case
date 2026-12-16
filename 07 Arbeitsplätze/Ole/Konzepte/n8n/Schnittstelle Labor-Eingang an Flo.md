---
typ: konzept
tags: [poc, n8n, labor, schnittstelle, entwurf]
stand: 2026-12-13
status: Entwurf, folgt dem Datenvertrag Team-PoC (Stand 10.12., noch nicht abgezeichnet)
---

# Schnittstelle: Labor-Eingang (Ole) → Projekt-CSV → Flo

**Stand 13.12. (n8n-Version „Datenvertrag Team-PoC umgesetzt“, `f80316eb`):** Die Notiz beschreibt den Live-Stand in n8n. Der Workflow ist *Labor-Eingang (Ole) v2* (ID `X1GclAl0H6JjZSwG`). Eine Kopie liegt in `Testbereich/Labor-Eingang (Ole) v2 – Live-Stand Runde 4.json`. Der Dateiname ist geblieben, der Inhalt ist der Stand vom 13.12.

Die Feldnamen folgen jetzt [[Datenvertrag Team-PoC]], Abschnitte D (Laborwert), F (Status) und H (Asbest). Der Vertrag ist ein Entwurf. Ändert das Team ihn, ändert sich diese Schnittstelle mit.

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
   - Kommt derselbe Bericht noch einmal (gleiche Prüfberichtsnummer, sonst gleicher Dateiname), werden seine alten Zeilen ersetzt. Die `version` bleibt gleich.
   - Ein Korrekturbericht (`ersetzt_bericht`) ersetzt **alle** Zeilen des alten Berichts. Seine `version` ist um eins höher als die des ersetzten Berichts, mindestens `2`.
   - Jede Zeile mit Wert bekommt `status` = `vollstaendig` oder `klaerung`. Bei `klaerung` steht der Grund in `klaerung_grund`. Der Wert steht trotzdem in der Zeile.
   - Jeder beauftragte Parameter ohne Wert bekommt eine Zeile mit `status` = `ausstehend`. Diese Zeilen werden bei jedem Lauf neu berechnet.
   - Die Datei kann man von Hand bearbeiten, der nächste Lauf liest sie wieder ein.
   - Eine Datei im alten Format (Status `eingetragen`, Spalte `medium`, ohne `version`) stellt der nächste Lauf beim Einlesen um.
   - Kann der Workflow den Projektordner, `bauAV` oder `laborberichte` nicht öffnen oder die bestehende CSV nicht lesen, wird das Projekt gesperrt. Es wird nichts geschrieben, der Bericht wird ein Problemfall.
6. **Problemfälle** (nicht zu 100 % gelesen, kein Projekt, gesperrtes Projekt, Absender oder Größe nicht erlaubt):
   - Claude stuft jedes Problem ein, bewertet die Schwere und schreibt einen Prüfvorschlag in einfacher Sprache. Die KI entscheidet nichts.
   - Drei Arten sind immer mindestens „hoch“, auch wenn die KI ausfällt: Wert steht so nicht im Dokument, Wert fehlt in den gelesenen Werten, Antwort abgeschnitten.
   - Danach geht eine Mail mit Anhang an die Sammeladresse `shadinskytest@outlook.de`. Die Dringlichkeit steht im Betreff.
   - Es wird nichts in die CSV geschrieben.
   - **Ausnahme Klärung:** Fünf Fälle werden trotzdem eingetragen, mit `status` = `klaerung`. Dazu geht ein Hinweis an die Sammeladresse.

     | Fall | `klaerung_grund` |
     |---|---|
     | Probe oder Parameter steht nicht im bauAV-Laborauftrag | `nicht beauftragt` |
     | Einheit passt nicht zum Auftrag | `Einheit mg/l statt mg/kg` |
     | Wert steht schon aus einem anderen Bericht da | `doppelt zu Bericht LB-0417` |
     | Labor hat den Wert nicht bestimmt („n. b.“) | `Wert fehlt` |
     | Asbest-Befund ist nicht eindeutig | `Asbest-Befund unklar` |

     Treffen mehrere Fälle zu, stehen die Gründe mit `; ` getrennt hintereinander. Bei einem doppelten Wert wird nur die neue Zeile zur Klärung, die alte bleibt `vollstaendig`.
7. **Technische Abbrüche** (zum Beispiel ein abgelaufener Zugang): Der Zweig *Fehlermeldung* im selben Workflow schickt eine verständliche Mail an die Sammeladresse. Schlüssel, Adressen, Pfade und IDs sind geschwärzt, die Meldung ist gekürzt. Siehe [[Fehlermeldungen verständlich machen]].

## Ergebnis-CSV in laborberichte (vorläufig)

- Trenner ist das Komma. Felder mit Komma stehen in Anführungszeichen (`"3,1"`).
- Ein Feld, das mit `=`, `+`, `@` oder `-` (ohne Zahl danach) beginnt, bekommt ein Hochkomma davor. So liest Excel es nicht als Formel. Beim Wiedereinlesen nimmt der Workflow das Hochkomma wieder ab.
- **In der Datei stehen 11 Spalten** (Stand 14.12. abends, `Testbereich/Code/zuordnen.js`, in n8n eingespielt als Version `3bb1e5a9`, noch kein Lauf damit; Dateien aus älteren Läufen haben 8 Spalten): `projekt_id, pruefbericht_nr, labor_auftragsnummer, probe, parameter_code, wert_roh, asbest_befund, datei, einheit, status, klaerung_grund`. Die ersten 8 gelten seit dem 14.12. (Vorgabe Ole). `einheit`, `status` und `klaerung_grund` stehen dahinter, damit nichts verrutscht. Ohne sie wurde beim nächsten Lauf jede Zeile mit Wert wieder `vollstaendig`, und eine offene Klärung ging verloren.
- Die volle Zeile mit 33 Spalten (Kopfzeile und Feldtabelle unten) gibt es nur noch als `csv_voll` im Ausgang des Knotens *Zuordnen und eintragen*. Sie wird nicht gespeichert. **`version` steht nicht in der Datei:** Nach dem Wiedereinlesen weiß der Workflow nicht mehr, welche Fassung eines Berichts eine Zeile trägt.
- In der vollen Zeile sind die ersten 21 Spalten seit dem 09.12. gleich, Spalte 22 ist `status`. Spalte 23 hieß bis zum 13.12. `medium` und heißt jetzt `medium_labor`. Die vier Spalten ab `version` stehen hinten.
- **Wer die CSV liest, muss drei Dinge umstellen:** Spaltenname `medium_labor` statt `medium`, Statuswert `vollstaendig` statt `eingetragen`, neuer Statuswert `klaerung`.
- Tokenzahl und Modell der KI stehen **nicht** in der CSV. Sie laufen nur im Workflow mit, für die Kostenmessung im Durchlauftest.

```csv
projekt_id,pruefbericht_nr,labor,labor_auftragsnummer,laborauftrag_id,probe_id,probe,labornummer,parameter,parameter_code,wert_roh,einheit,wert_art,wert_zahl,seite,im_laborauftrag,quelle,datei,eingang,eingetragen_am,ki,status,medium_labor,bezug,bg,faserart,gehaltsklasse,pruefbericht_datum,material,version,asbest_befund,verfahren_labor,klaerung_grund
F00-SIM,LB-0417,Prüflabor Muster (erfunden),2026-0417,SIM-LA-B,SIM-P-034,P-034,L26006,PAK (EPA 16),pak_16,"3,1",mg/kg,zahl,3.1,3,ja,mail,laborbericht_F00.pdf,2026-12-09T10:15:00Z,2026-12-09T10:16:02Z,claude,vollstaendig,,,,,,,,1,,,
```

Die Beispielzeile folgt dem Testbericht F00: PAK für P-034 steht auf Seite 3 mit der Labornummer L26006. Der Bericht nennt kein Medium, keinen Bezug und kein Tagesdatum (nur „November 2026“ als Prüfzeitraum). Darum sind `medium_labor` und `bezug` leer. Bei `pruefbericht_datum` hängt es davon ab, was die KI aus dem Kopf liest: leer oder „November 2026“. Die Zeile ist von Hand geschrieben, kein Ergebnis eines Laufs.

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
| **Ab hier nach Datenvertrag** | | |
| `status` | Ole | `vollstaendig`, `ausstehend` (beauftragt, noch kein Wert) oder `klaerung` (Wert steht da, ein Mensch muss prüfen) |
| `medium_labor` | Ole (aus dem Bericht) | nur `feststoff`, `eluat` oder `luft`. Leer, wenn der Bericht kein Medium nennt. Es wird nichts aus der Einheit abgeleitet |
| `bezug` | Ole (aus dem Bericht) | `TS` (Trockensubstanz, auch für „TM“), `OS` (Originalsubstanz) oder leer. Steht der Bezug hinter der Einheit („mg/kg TS“), wird er von dort übernommen |
| `bg` | Ole | Bestimmungsgrenze, wenn der Bericht sie nennt. **Seit 15.12. (Vorgabe Ole, Flos Muster):** in der Datei als Text mit Einheit und Bezug, z. B. `100 mg/kg OS`, Zahl in der Schreibweise des Berichts. Weicht vom Datenvertrag ab (dort Zahl). Intern bleibt `bg` eine Zahl |
| `faserart` | Ole | nur bei Asbest: Faserart in der Schreibweise des Berichts (`Chrysotil`, `Aktinolit`). Mehrere mit Komma getrennt |
| `gehaltsklasse` | Ole | nur bei Asbest: Gehaltsklasse aus dem Wert (`Spuren`, `ca. 1–5 Ma.-%`) |
| `pruefbericht_datum` | Ole (Kopf des Berichts) | Datum als `JJJJ-MM-TT`. Ist es kein eindeutiger Tag („November 2026“), bleibt es wie im Bericht |
| `material` | Ole (aus dem Bericht) | Material der Probe, zum Beispiel Putz oder Estrich. Auch „Staub“ und „Wasser“ landen hier, weil der Vertrag sie nicht als Medium kennt |
| `version` | Ole | `1` beim ersten Bericht, Korrekturbericht eine höher. Zeilen mit `ausstehend` haben keine Version |
| `asbest_befund` | Ole | nur bei Asbest: `nachgewiesen`, `nicht_nachgewiesen` oder `unklar`. `unklar` führt immer zu `status` = `klaerung` (GF 1B 3.1a) |
| `verfahren_labor` | Ole (aus dem Bericht) | Prüfverfahren, zum Beispiel `REM/EDX`. Nur, wenn es wörtlich im Bericht steht |
| `klaerung_grund` | Ole | Grund der Klärung, siehe Tabelle oben. Sonst leer |

**So entsteht `asbest_befund`:**

| Wert im Bericht | `wert_art` | `asbest_befund` |
|---|---|---|
| „nicht nachgewiesen“, „kein Asbest nachgewiesen“, „negativ“, „n. n.“ | `negativ` oder `nn` | `nicht_nachgewiesen` |
| „nachgewiesen“, „positiv (Chrysotil)“, „Spuren“ | `positiv` | `nachgewiesen` |
| „ca. 1–5 Ma.-%“ | `gehaltsklasse` | `nachgewiesen` |
| eine Zahl mit Einheit („1200 F/m³“), „< 0,1“ mit Einheit „Ma.-%“, „n. b.“ | `zahl`, `kleiner_bg`, `nicht_bestimmt` | `unklar` |

Ein Wert, den der Workflow gar nicht einordnen kann (zum Beispiel „fraglich“ oder eine Zahl ohne Einheit), kommt nicht in die CSV. Dann wird der ganze Bericht ein Problemfall, wie in Schritt 6 beschrieben.

Ob „Spuren“ ein Befund ist, entscheidet nicht dieser Workflow. Das bewertet der Grenzwert-Strang (Jassin) anhand von `gehaltsklasse`.

## Offen

- Die Spalten von `bauAV_Laborauftraege.csv` mit Flo festhalten. Gebraucht werden `projekt_id`, `probe_id`, `parameter_code`, `laborauftrag_id` und `einheit_soll`.
- `probe` und `parameter` mit Jassin abstimmen, weil sie der Schlüssel für die Grenzwerte sind.
- **Datenvertrag abzeichnen** (Ole, Flo, Jassin). Bis dahin ist diese Schnittstelle ein Entwurf.
- **Offen gegenüber dem Vertrag, Entscheidung im Team:**
  - `wert_art` hat vier Werte, die der Vertrag nicht nennt: `groesser`, `gehaltsklasse`, `nicht_bestimmt`, `unklar`. In den Vertrag aufnehmen oder hier abbilden?
  - `medium_labor`, `bezug` und `pruefbericht_datum` sind laut Vertrag Pflicht. Nennt der Bericht sie nicht, bleiben sie leer. Es gibt dafür keine Klärung. Der Testbericht F00 nennt keines der drei.
  - Asbest als Zahl (zum Beispiel Fasern je m³ bei Luftmessungen) wird `asbest_befund` = `unklar` und damit eine Klärung. Im PoC-Umfang (Material, Feststoff) kommt das nicht vor.
  - Ein Korrekturbericht ersetzt alle Zeilen des alten Berichts. Korrigiert er nur einen Teil, fehlen danach die übrigen Werte. Der Vertrag sagt nur „es gilt die höchste Version“.
  - Widersprüchliche Parallelproben (`parallelprobe_zu`) prüft dieser Workflow nicht. Das Feld kommt aus mobiplan (Flo), das Oles Workflow nicht liest.
  - Jassins `kern.js` liest noch `ergebnis_roh` statt `wert_roh` und wertet `asbest_befund` nicht aus.
- Zwei Läufe gleichzeitig auf dieselbe Ergebnis-CSV überschreiben sich (der letzte gewinnt). Im Test unkritisch, für den Dauerbetrieb klären (R4-12).
- Ein Upload in OneDrive darf höchstens 4 MB je Datei haben.
- Ungetestet: ob der Ordner-Trigger (Ereignis „Datei geändert“, Unterordner eingeschlossen) auch neu angelegte Dateien meldet.
- Ungetestet: Die Ergebnis-CSV ist in n8n noch nie geschrieben worden. Weder der Runde-4-Stand noch der Stand vom 13.12. ist in n8n gelaufen. Geprüft ist nur der Code der Knoten mit den Tests in `Testbereich/Code`. Ob die KI das neue Feld `verfahren` füllt, zeigt erst ein Lauf.
- Gemeinsamer Ordner im PoC: OneDrive im Microsoft-Testkonto. SharePoint gibt es nur mit einem M365-Firmenkonto, und n8n Cloud erreicht keinen Firmenserver. Belege für Dateiserver und M365: CFO 1B 3.2a–e, CFO 2B 1.3a.
