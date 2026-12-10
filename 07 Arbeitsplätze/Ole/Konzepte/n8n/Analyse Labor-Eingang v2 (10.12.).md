---
typ: analyse
tags: [poc, n8n, labor-eingang, pruefung]
stand: 2026-12-10
aktualisiert: 2026-12-10 (Umsetzung)
---

# Analyse Labor-Eingang (Ole) v2, Stand 10.12.2026

> [!info] Grundlagen der Analyse
> - **Live-Workflow in n8n:** ID `X1GclAl0H6JjZSwG`, 50 Knoten, Lauf 25 vom 09.12.
> - **Gegengelesen:** Prüfer (Vault-Abgleich) und die Persona BL Matteo Blanco (Fachsicht, simuliert). Die Technik-Sicht ist abgebrochen. Die Code-Befunde hat der Projektmanager selbst am Live-Code geprüft.
> - **Kennzeichnung:** Aussagen mit `[simuliert]` sind keine Quelle. Sie zeigen nur, wo nachgemessen werden muss.
> - **Lokale JSON-Dateien veraltet:** `Labor-Eingang (Ole).json` und `Testbereich/Code/Labor-Eingang (Ole) v2.sdk.ts` sind nicht der Live-Stand.

## Kurzurteil
- **Richtung stimmt:** KI liest, Code prüft gegen den Originaltext, Zuordnung über bauAV-Proben, Problemfälle gehen an einen Menschen. Das ist der richtige Kern und passt zu BL 1A 1.4/1.5 und GF 2B 1.4a.
- **Drei Dinge fehlen für den Durchstich am 11.12.:**
  1. **Nie durchgelaufen:** Die Ordner-IDs sind Platzhalter, deshalb ist der Weg Projektordner → CSV noch nie gelaufen.
  2. **Prüfung lässt gefährliche Fehler durch:** Sie meldet harmlose Abweichungen, lässt aber fachlich gefährliche Fehler still passieren.
  3. **Datenformat zu schmal:** Medium, Bezug und Bestimmungsgrenze (BG) fehlen. Ohne sie kann Jassin nicht richtig vergleichen.
- **Typ:** Workflow mit KI-Extraktion, kein Agent. Der Lösungsweg steht vorher fest. Im Bericht muss das genau so stehen (Log #19 erlaubt das Ergebnis „Workflow“).

## Umsetzung (Stand 10.12., live in n8n)
Der Code liegt lokal in `Testbereich/Code/` und ist in den Live-Workflow übernommen. Tests laufen mit `node test_*.js` und ergeben alle `FEHLER: 0`. Ausnahme ist `test_b.js`, das schon vorher kaputt war, weil `parser.js` fehlt.

| Punkt | Stand | Wo | Test |
|---|---|---|---|
| S1 „nicht nachgewiesen“ | ✅ behoben | Werte prüfen | test_werte, test_werte_pdf |
| S2 vertauschte Probe | ✅ behoben: Wert im Block der Probe, direkt hinter seinem Parameter. Grenze: Im Matrix-Layout (Variante D) fällt eine Vertauschung innerhalb einer Probenzeile nicht auf. | Werte prüfen | test_werte_pdf |
| S3 Teilstring | ✅ behoben (Ganzwort-Vergleich) | Werte prüfen | test_werte |
| S4 Zahlformat | ✅ behoben: Ist das Format mehrdeutig, wird der Wert zum Problem. | Werte prüfen | test_werte |
| S5 Einheit | ✅ geprüft gegen das Dokument und gegen `einheit_soll` aus bauAV | Werte prüfen, Zuordnen | test_werte, test_zuordnen |
| S6 Soll-Ist | ✅ Zeilen mit `status = ausstehend`, bei jedem Lauf neu berechnet | Zuordnen | test_zuordnen |
| S7 nicht beauftragt | ✅ Hinweis-Mail, der Wert wird trotzdem eingetragen | Zuordnen, Problemfall | test_zuordnen |
| S8 Korrektur, Dublette | ✅ `ersetzt_bericht` ersetzt alte Zeilen, sonst Hinweis bei einer Dublette | Zuordnen | test_zuordnen |
| D1, D3 Überschreiben | ✅ Das Projekt wird gesperrt, wenn die alte CSV fehlerhaft, mit `;` gespeichert oder groß und leer ist. Dann kommt eine Problem-Mail statt Speichern. | Zuordnen, Dateien wählen | test_zuordnen |
| D2 parallele Läufe | ❌ offen | – | – |
| D4 gleichnamige Anhänge | ✅ `datei_id` (Mail-ID + Anhang bzw. OneDrive-ID) | Anhänge, Ordner-Datei, Text vereinheitlichen | test_eingang |
| Fehlalarme (Chrysotil, Gehaltsklasse, `>`, `n. b.`, `< BG`, KMF-Index, Leerzeichen, Zeilenumbruch im PDF) | ✅ behoben | Werte prüfen | test_werte, test_werte_pdf (Varianten A–E, F00) |
| Beifang | ✅ Bilder, AGB, Rechnung, Logo werden vor der KI aussortiert. Eine Absender-Liste fehlt noch. | Anhänge aufteilen | test_eingang |
| Format: Medium, Bezug, BG, Faserart, Gehaltsklasse, Prüfbericht-Datum | ✅ im KI-Schema, im Prompt und als neue CSV-Spalten am Ende. **Vorschlag**, Feldvertrag offen. | KI liest Bericht, Claude liest PDF, Zuordnen | test_zuordnen |
| PCB 6/7, P7/P07/25-0412-P07, Kandidatenliste | ✅ behoben | Zuordnen | test_zuordnen |
| Zuordnung über `labor_auftragsnummer` | ❌ nicht möglich: bauAV hat keine Spalte dafür (Flo) | – | – |
| B1, B2 inaktiv, Ordner-IDs | ❌ Ole: IDs eintragen, aktivieren | Trigger, Projekte-Ordner lesen | – |
| B3 Fehlerzweig | ❌ offen: `errorWorkflow` auf einen eigenen Workflow setzen oder Fehlerzweig auslagern | Einstellungen | – |
| B4 Problem-Mail hängt an OneDrive | ❌ bewusst so gelassen: Problemfälle laufen weiter über Zuordnen → „Projekt gefunden?“ | Verbindungen | – |
| B5 „ungelesen“ | ❌ offen: Nach der Verarbeitung als gelesen markieren oder verschieben. Das braucht einen Outlook-Knoten mit Oles Zugang. | Outlook | – |
| B6 maxTokens | ✅ 16000 | Claude liest PDF | – |
| Mistral EU | ❌ OCR-Knoten ohne Credential, EU-Endpunkt ungeprüft (#14) | Mistral OCR | – |

## 1. Stille Fehler: ein falscher Wert kommt ohne Meldung durch
Diese Fehler sind am gefährlichsten. Es muss null davon geben (GF 1B 3.1a als Abbruchgrund).

| # | Fehler | Beleg im Code | Beispiel |
|---|---|---|---|
| S1 | **„nachgewiesen“ steckt in „nicht nachgewiesen“** | „Werte prüfen“: `z.includes(wert_roh)` | KI liest „nachgewiesen“, im PDF steht „P-031 … nicht nachgewiesen“. Die Prüfung besteht, Asbest ist falsch positiv. |
| S2 | **Vertauschte Probe** wird nicht erkannt (Block-Layout) | Zweiter Zweig: Parameter + Wert in einer Zeile, Probe *irgendwo* im Text | Wert von P-105 bei P-101 eingetragen: Die Prüfung besteht. |
| S3 | **Teilstring-Treffer** bei Zahl und Probe | `includes` | „3,1“ ⊂ „13,1“, „28“ ⊂ „28.11.“, „P-3“ ⊂ „P-30“ |
| S4 | **Faktor 1.000** bei englischem Zahlformat | `zahl()` entfernt alle Punkte, Regex `\d{1,3}(\.\d{3})*` | „3.100“ (gemeint 3,1) wird zu 3100. „0.5“ landet dagegen korrekt bei `unklar`. Bei PCB entscheidet das über gefährlichen Abfall (50 mg/kg, Grenzwerte BE/BB Tab. 1a). |
| S5 | **Einheit ungeprüft** | Nur der Wert wird gegen den Text geprüft | mg/kg statt Ma.-% oder µg statt mg (BL 1A 1.4) |
| S6 | **Fehlende Werte fallen nicht auf** | `im_laborauftrag` gibt es nur je *gelieferter* Messung, ein Abgleich gegen den bauAV-Auftrag fehlt | Ein beauftragter Parameter fehlt, der Status bleibt „gelesen“. Genau das fällt heute erst beim Entsorger auf (BL 1A 1.4). |
| S7 | **Werte ohne Auftrag ohne Meldung** | `im_laborauftrag: nein` erzeugt keine Problemmeldung | Wert einer fremden Probe landet still im Projekt |
| S8 | **Korrekturbericht = Dublette** | Ersetzt wird nur bei gleicher `pruefbericht_nr` | Ein korrigierter Bericht mit neuer Nummer: alter und neuer Wert stehen nebeneinander (UR24: Der neueste gilt) |

**Abhilfe:**
- Vergleich auf **ganze Zellen** statt Teilstrings, also Token mit Wortgrenzen: `(^|\s)wert($|\s)`.
- „nicht nachgewiesen“ zuerst prüfen und ausschließen.
- Probe, Parameter und Wert müssen **im selben Block** stehen.
- Die Einheit mitprüfen.
- **Soll-Ist gegen den bauAV-Auftrag:** fehlende Werte als `ausstehend` eintragen, unbeauftragte Werte melden.

## 2. Datenverlust in der Projekt-CSV
| # | Risiko | Beleg |
|---|---|---|
| D1 | Laden der alten CSV scheitert still, dann überschreibt der Lauf alle früheren Werte des Projekts | „Listen laden“ und „CSV lesen“ haben `onError: continueRegularOutput` und `alwaysOutputData`. `bisher` ist dann leer, gespeichert wird trotzdem. `[Annahme: Upload ersetzt die Datei]` |
| D2 | Zwei Läufe gleichzeitig (Mail und Ordner), der zweite überschreibt den ersten | Kein Sperrmechanismus |
| D3 | Von Hand in deutschem Excel bearbeitet und mit `;` und ANSI gespeichert, dann erkennt der nächste Lauf die Zeilen nicht mehr | CSV-Trenner Komma. Die Notiz an Flo sagt „Datei kann von Hand bearbeitet werden“. |
| D4 | Zwei Anhänge mit gleichem Namen (zweimal „Pruefbericht.pdf“) werden zu einem verschmolzen | „Text vereinheitlichen“ gruppiert nach Dateiname |

**Abhilfe:**
- Scheitert das Lesen einer *vorhandenen* Datei, bricht der Lauf ab. Der Lauf schreibt nur, wenn die Datei sicher fehlt.
- Statt der CSV eine n8n-Datentabelle als Speicher, mit CSV nur als Export. Das ist zu prüfen mit Flo, der den Speicher verantwortet.
- Gruppieren nach Mail-ID + Dateiname.

## 3. Fehlalarme: lästig und teuer für den Business Case
Jede Problem-Mail heißt Handarbeit. Steigt die Quote der Problemfälle, sinkt die Ersparnis gegen null (Benchmarks §9a: Ersparnis = 5,6 h × Abdeckung − p).
- **Lauf 25:** Ein Bericht hat 3 Meldungen ausgelöst, davon mindestens eine Fehlalarm. „nachgewiesen (Chrysotil)“ wird zweimal gemeldet, als „steht nicht im Dokument“ und als „nicht lesbar“. Ob „1.150“ ein echter Lesefehler oder ein Fehlalarm ist, bleibt ohne das PDF offen.
- **Asbest-Angaben:**
  - Gehaltsklassen („Spuren“, „ca. 1–5 Ma.-%“) und Faserart sind normal (Ist-Prozess Schritt 7), werden aber zu `unklar`.
  - Labor A liefert bei rund 50 % der Berichte Asbest (BL 1B 3.4a). Das sind viele Fehlalarme `[abgeleitet]`.
- **Weitere Werte, die zu `unklar` werden:**
  - `>x`, `n. b.`, `< BG` ohne Zahl,
  - Excel-Zahlen (Typ number statt Text),
  - KMF-Index „KI 28“: Das ist ein Index, keine Konzentration `[simuliert BL]`.
- **Leerzeichen-Varianten:** „< 0,5“ und „<0,5“ lösen ebenfalls Fehlalarme aus.
- **Beifang:** Signaturbilder, AGB-PDFs und Rechnungen lösen je eine Problem-Mail und einen KI-Aufruf aus. Rund 1.000 Laborrechnungen im Jahr (CFO 1A 1.2) laufen in dasselbe Postfach. Es gibt keine Absender-Liste und keinen Dateifilter.

**Abhilfe:**
- `wertArt` erweitern: Gehaltsklasse, Faserart als eigenes Feld, `>`, `n. b.`.
- Leerzeichen vor dem Vergleich entfernen.
- Nicht-Berichte vor dem KI-Aufruf aussortieren, über Absender und Dateiname.
- Die **Problemquote messen.**

## 4. Datenformat reicht nicht für Grenzwertvergleich und Gutachten
**Fehlende Felder:**
- **Medium:** Feststoff, Eluat oder Luft. Der Prof hat Luft gegen Substanz ausdrücklich genannt (Log #24).
- **Bezug:** OS oder TS (Grenzwerte BE/BB, Frage 3).
- **BG als Zahl:** Die Parallelproben-Regel braucht sie (BL 1B 3.5a).
- **Faserart, Gehaltsklasse.**
- **Prüfbericht-Datum** (1-Jahres-Frist, BL 1B 1.6a) und Version bzw. „ersetzt“.

**Weitere Lücken:**
- PCB6 und PCB7 müssen getrennt bleiben. `passtParameter` vergleicht nur das Präfix vor „_“, deshalb passt `pcb_6` auch auf „PCB (Summe 7)“.
- **Feldnamen-Konflikt:** Jassin erwartet `ergebnis_roh` (`07 Arbeitsplätze/Jassin/Konzepte/Bauplan Grenzwert-Pfad.md`, Schnittstelle), Ole liefert `wert_roh`.
- **Formatfrage:** Der Grobplan sagt JSON (Projektplan, Strategie), Ole schreibt CSV.

## 5. Zuordnung zum Projekt
- **Ungenutzte Angaben:** `labor_auftragsnummer` und `projekt_referenz` werden ausgelesen, aber nicht genutzt. Der Prof setzt die Kopplung über Projekt- bzw. Auftrags-ID (Log #24, #26). Du hattest am 09.12. die Liste Labor-Auftragsnr → Projekt mit Flo vereinbart.
- **Nummernformat passt nicht:** `norm` entfernt nur `SIM-`. Das echte Format ist `25-0412-P07`, Labor C kürzt auf „P7“ (BL 1B 3.4b). „P7“, „P07“ und „25-0412-P07“ passen nicht zueinander.
- **Mehrdeutigkeit:** Gleiche Probennummern in mehreren Projekten werden richtig als Problem gemeldet, aber ohne Kandidatenliste.
- **Ablageort:** Die Projektordner liegen laut CFO 1B 3.2a auf dem Dateiserver im Büro, der Flow setzt OneDrive voraus. Im Bericht muss das als `[Annahme]` stehen.

## 6. Betrieb und Aufbau
| # | Befund | Beleg |
|---|---|---|
| B1 | Workflow inaktiv, die Trigger fragen nie ab | `active=false` |
| B2 | Ordner-IDs sind Platzhalter, Lauf 25 bricht in „Projekte-Ordner lesen“ ab (400) | Trigger und „Projekte-Ordner lesen“ |
| B3 | Der Fehlerzweig ist tot. Ein Error Trigger im selben Workflow feuert nur, wenn `errorWorkflow` gesetzt ist, und nie bei manuellen Läufen. Der Satz „Die Meldung geht nie verloren“ stimmt nicht. Außerdem nutzt der Zweig denselben Outlook-Zugang, der ausfallen kann. | Einstellungen ohne `errorWorkflow` |
| B4 | Problem-Mails hängen an OneDrive. Problemfälle laufen erst durch die OneDrive-Kette und werden dann geteilt. Fällt OneDrive aus, kommt auch keine Problem-Mail. | Verbindungen |
| B5 | Outlook-Filter „ungelesen“: Öffnet ein Mensch die Mail vor dem Abruf, geht sie verloren. Verarbeitete Mails werden nicht markiert oder verschoben, Doppelverarbeitung ist möglich. | `readStatus: unread` |
| B6 | `maxTokens 8192` kann bei großen Berichten mit vielen Proben die JSON-Antwort abschneiden. Dann ist sie ungültig oder unvollständig. | „Claude liest PDF“ |
| B7 | OCR-Weg nur für PDFs mit Textebene. Scans werden vorher abgefangen. | „Problemfall aufbereiten“ |
| B8 | Die OneDrive-Kette liest bei jedem Lauf alle Projektordner. Das skaliert schlecht über viele Projekte. | Kette „Projekte-Ordner lesen“ … „CSV lesen“ |
| B9 | Testdateien (`Testlaborbericht_F01.pdf`, `bauAV_Laborauftraege.csv`) fehlen im Repo. Kein Lauf ist nachstellbar. Vorhandene `laborauftrag_F*.csv` haben das alte Format `Probe;Parameter`. | Repo |

## 7. Leitplanken und Datenschutz
- **Freigabe:** eingehalten. Nichts geht nach außen, Mails nur an das interne Testpostfach.
- **Schreibzugriff:** Der Flow schreibt ohne Freigabe in Projektordner. Das Team muss festlegen, ob das „Ablage“ ist oder „schreibender Systemzugriff“ (CFO 2B 1.3a).
- **Datenschutz:**
  - Claude als Leser ist im PoC zulässig (Log #14, GF 1B 3.4b).
  - Für den Pilot gilt nur Mistral über `api.eu.mistral.ai` mit fester Version, nicht `mistral-large-latest` (Benchmarks §2a). Welcher Endpunkt im Knoten „Mistral OCR“ steht, ist nicht erkennbar. Bitte prüfen.
  - Log #14 verlangt, dass 5–10 Fälle einmal auf dem Zielprodukt laufen.
- **Regel 6 (Benchmarks §2a):** Das Modell, das Testdokumente erzeugt hat, soll sie nicht lesen. Wer hat `Testlaborbericht_F01.pdf` erzeugt? Falls Claude: im Bericht als Einschränkung nennen.

## 8. Was der Flow für Messung und Business Case liefert
- **Schon da:** Laufzeit, Status je Bericht, Problemgründe, Zahl der Messungen, Modell.
- **Fehlt:**
  - Soll-Vergleich: Wie viele Werte stimmen, fehlen oder sind erfunden? Das braucht ein abgetipptes Soll je Testbericht.
  - Token und Kosten je Bericht.
  - Problemquote und Fehlalarme je Bericht.
  - Zeit, die ein Mensch je Problem-Mail braucht.
  - Endpunkt je Lauf.
- **Folge:** Ohne diese Zahlen lässt sich der Business Case gegen die CFO-Kriterien (≥ 30 %, ≥ 400 PL-h, Payback ≤ 12 Monate) nicht rechnen.

## 9. Reihenfolge bis zum Durchstich am 11.12.
1. **Lauffähig machen:** Ordner-IDs eintragen, bauAV-Beispiel-CSV und Testbericht ins Repo, ein Lauf bis zur CSV.
2. **Stille Fehler S1–S4 schließen:** ganze Zellen vergleichen, „nicht nachgewiesen“ zuerst, Probe im selben Block, Zahlformat. Je Fehler einen Testfall in `Testbereich/Code/test_*.js`.
3. **Mit Flo und Jassin einen Feldvertrag festlegen:** `wert_roh` oder `ergebnis_roh`, CSV oder JSON, dazu die Felder Medium, Bezug und BG.
4. **D1 verhindern:** Lesefehler darf nicht zum Überschreiben führen.
5. **Soll-Ist gegen den bauAV-Auftrag einbauen:** fehlende Werte als `ausstehend`. Der Durchstich verlangt „ausstehend“ (Projektplan, 11.12.).

Später: Fehler-Workflow auslagern (B3), Beifang-Filter, Mistral-EU-Lauf mit 5–10 Fällen, Messfelder.

## Gegenpositionen für TP 1
- „Ihr prüft, ob der Wert *irgendwo* steht, nicht ob er zur Probe gehört.“ → S2 schließen und einen Testfall mit vertauschten Proben zeigen.
- „Wenn jeder Asbestbericht ein Problemfall ist, spart ihr nichts.“ → Gehaltsklassen einbauen und die Problemquote messen.
- „Wo ist der Agent?“ → Diesen Teil offen als Workflow benennen. Der Agent-Anteil muss anderswo begründet werden, etwa bei Jassins Recherche oder in der Klärung.

## 10. Nachtrag 10.12. nachmittags: zweite Analyse am Live-Stand
Grundlage: Live-Workflow `X1GclAl0H6JjZSwG` und Lauf 28 (10.12., Testbericht F01).

| # | Befund | Beleg | Stand |
|---|---|---|---|
| N1 | Falsches Projekt ohne Alarm: Die Projektnummer vor der Probe wurde verworfen (`25-0412-P07` → `P7`), danach gewann die Mehrheit der Proben. `projekt_referenz` blieb ungenutzt. | Code `findeProjekt` | umgesetzt |
| N2 | „0.125“ wurde in einem Dokument mit deutschen Kommas zu 125 (Faktor 1.000). | Nachrechnung mit dem Live-Code | umgesetzt |
| N3 | Bestimmungsgrenze mit Einheit („0,5 mg/kg“) ging verloren, `bg` blieb leer. | Lauf 28, PAK und PCB | umgesetzt |
| N4 | Im Feld `medium` stand das Material („Floor-Flex-Platte“). | Lauf 28 | umgesetzt |
| N5 | „KI bewertet Problem“ bricht ab: „Mistral (Bewertung)“ hat keine Zugangsdaten. Die Mail kommt mit Dringlichkeit „unklar“. | Lauf 28 | **offen (Ole)** |
| N6 | Ließ die KI eine Probe aus, fiel das nicht auf. | Code, Testsätze A, C, D | umgesetzt |

**Was geändert wurde (lokal in `Testbereich/Code/` und im Live-Workflow, Version „Zuordnung strenger, Vollständigkeit“):**
- **Werte prüfen:** Führende Null vor dem Punkt ist nie ein Tausender. BG wird ohne Einheit gelesen. Neues Feld `material`, `medium` nur noch Feststoff, Eluat, Luft, Staub, Wasser. Probennummern im Dokument, die in der KI-Antwort fehlen, erzeugen einen Problemfall.
- **Zuordnen und eintragen:** Zuerst zählen Projektnummer vor der Probe und `projekt_referenz`. Sonst müssen alle Proben des Berichts in einem Projekt stehen. Bei gleichen Probennummern in mehreren Projekten entscheidet, wo alle Werte beauftragt sind. Alles andere geht mit Kandidatenliste an die Sammeladresse. Neue Spalte `material` am Ende der CSV.
- **Claude liest PDF, KI liest Bericht:** Feld `material`, feste Auswahl für `medium`, Satz „Lass keine Probe und keinen Parameter aus“.
- **Tests:** 16 neue Fälle, alle `test_*.js` ohne Fehler (außer `test_b.js`, dem fehlt schon vorher `parser.js`). Die Testsätze A, C und D hatten Proben ausgelassen (PR-07, S-05, B-02, B-05) und sind ergänzt.

**Folgen, die man kennen muss:**
- Ein Bericht mit einer Probe, die in keinem bauAV-Auftrag steht, wird nicht mehr eingetragen, sondern geht komplett zum Menschen. Das ist strenger als vorher (vorher: Eintrag mit „nein“).
- „n. a.“ (Variante A, PR-07) gilt als nicht eindeutig und geht zum Menschen.
- Die Ergebnis-CSV hat eine Spalte mehr. Flo und Jassin müssen das wissen (Feldvertrag).
- Erwähnt ein Bericht fremde Probennummern im Fließtext (z. B. Verweis auf einen alten Bericht), gibt es einen Problemfall. Fehlalarm-Quote noch nicht gemessen.

**Weiter offen:**
- N5 Zugangsdaten für „Mistral (Bewertung)“ eintragen oder den Knoten abhängen.
- Die Änderungen sind nur mit Tests geprüft, nicht mit einem echten Lauf in n8n.
- „Ergebnis-CSV speichern“ ist noch nie gelaufen. Es fehlt ein Testbericht, dessen Proben in einer bauAV-Datei stehen. Danach zweiter Lauf, um das Ersetzen der Datei zu prüfen.
- D2 (parallele Läufe), B3 (Fehler-Workflow), B5 („ungelesen“) wie oben.

## 11. Nachtrag 10.12. abends: Zuordnung nur mit Projektnummer
**Anlass:** Frage von Ole, woher der Flow den Projektordner kennt, wenn Labor-Auftragsnummer und Projektnummer verschieden sind.

**Beleg (`BL 1B 3.4b`):** Der Laborbericht trägt die eigene Auftragsnummer des Labors, unsere Projektnummer als Kundenreferenz, unsere Probennummer und die Labornummer je Probe. Labor C lässt die Projektnummer manchmal weg und kürzt die Probe zu „P7“.

**Regel jetzt (Entscheidung Ole, lokal und im Live-Workflow, Version „Zuordnung nur mit Projektnummer“):**
1. Die Projektnummer im Bericht (`projekt_referenz`) oder vor der Probe (`25-0412-P07`) bestimmt das Projekt.
2. Alle Proben des Berichts müssen in diesem Projekt stehen. Sonst Problem-Mail.
3. Ohne Projektnummer wird nicht zugeordnet. Die Problem-Mail nennt die Auftragsnummer des Labors und die Projekte, in denen die Proben vorkommen.
4. Manuell im Projektordner abgelegte Berichte nehmen das Projekt aus dem Ordner. Das ist der Weg, wie ein Mensch den Problemfall löst.

**Verworfen:**
- Zuordnung über Proben und Parameter ohne Projektnummer (Stand Abschnitt 10).
- „Einziges Projekt, das noch auf die Werte wartet, gewinnt“ (Zwischenstand vom Nachmittag, nie live).
- Vergleich der Auftragsnummer des Labors mit `laborauftrag_id` aus bauAV: Das sind verschiedene Nummern.

**Folgen:**
- Jeder Bericht von Labor C ohne Projektnummer ist Handarbeit. Die Quote ist nicht gemessen und gehört in den Business Case.
- Der Testbericht F01 nennt keine Projektnummer. Er wird jetzt ein Problemfall. Für den Lauf bis zur CSV braucht es einen Testbericht mit Projektnummer.
- Die Auftragsnummer des Labors wird gespeichert, aber nicht genutzt. Idee für den Dauerbetrieb: beim ersten zugeordneten Bericht merken, zu welchem Projekt sie gehört.

**Weitere offene Punkte aus dem Gespräch:**
- Das Original-PDF aus der Mail wird nicht im Projektordner abgelegt.
- Kein Knoten markiert die Mail als gelesen.
- Der Ordner-Auslöser steht auf „Datei geändert“, nicht „Datei erstellt“. Ob ein neuer Upload sicher auslöst, ist ungetestet. Es ist OneDrive, nicht SharePoint.
- Jeder Lauf öffnet alle Projektordner. Bei vielen Projekten braucht es eine zentrale Liste oder einen Eingangsordner.
