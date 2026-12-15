---
typ: konzept
tags: [arbeitsplatz, jassin, poc, grenzwerte, n8n, test, flo, datenvertrag]
besitzer: Jassin
stand: 2026-12-14
status: entwurf, ungeprüft
bezug: "[[Bauplan Grenzwert-Pfad]] · [[JSON-Schnittstelle Grenzwert-Pfad]] · [[Variante Berlin Schule]] · [[Datenvertrag Team-PoC]]"
---

# Testfälle Grenzwert-Pfad

> [!warning] Testdaten sind erfunden
> Die Testdaten sind erfunden bzw. simuliert. Flos Hülle stammt aus seinem Export vom 14.12.2026 (Projekt 2026-0043, `datenstatus: simuliert`).

**Kurz gesagt**
1. Ein Klick auf **„Testlauf starten“** schickt alle Arten von Eingaben auf einmal los. Der Schalter „Was soll passieren?“ verteilt sie auf die Abschnitte.
2. **Testlauf in n8n am 14.12.2026:** 66 von 66 Fällen bestanden, beim zweiten Lauf 67 von 67 (dann zählt auch Fall 60, die Lernschleife).
3. **Alle 43 Knoten sind mindestens einmal gelaufen, ohne Fehler.** Dafür braucht es drei Läufe: Testlauf, Aufruf wie von Flo, Formular.
4. Flos neues Format (eine Hülle je Projekt) läuft jetzt durch. Davor wäre es **gar nicht** bewertet worden.

## 1 Was der Testlauf schickt (`TEST = 'alles'` im Knoten „Testfälle“)

| Gruppe | Eingabe | Läuft durch | Soll |
|---|---|---|---|
| A | 46 Einzelmessungen (Fälle 01–25, 40–51, 60) | Abschnitt 1 und 3 | je Fall Bewertung und Status, siehe Knoten |
| B1 | Flos Hülle wie heute: `zweck: kataster`, keine Merkmale | Abschnitt 1 und 3 | 6 × Prüfung erforderlich, Grund „kein Grenzwert“ (Datenvertrag: Kataster wird nicht nach Abfallrecht verglichen) |
| B2 | Hülle mit `zweck: deklaration` und Projektmerkmalen | Abschnitt 1 und 3 | P-031, P-033 Befund. Die anderen 4 Kein Befund |
| B3 | wie B2, aber P-035 „positiv – Aktinolit“ (Parallelprobe zu P-034) | Abschnitt 1 und 3 | P-034/P-035 Klärung „Parallelprobe widersprüchlich“ |
| B4 | `deklaration` ohne Merkmale | Abschnitt 1 und 3 | „nachgewiesen“ bleibt Befund, „nicht nachgewiesen“ wird Prüfung erforderlich mit Frage |
| B | jede Hülle | Ausgabe | Hülle kommt mit allen Feldern von Flo zurück, dazu `grenzwerte` (Zählung) |
| C | Fall 30 PCP (`MIT_AGENT = 'einer'`) | Abschnitt 2 | Agent-Vorschlag oder „fehlt“ |
| D1 | Korrektur gültig | Abschnitt 4 | `ok: true`, Kandidat gespeichert |
| D2 | Korrektur ungültig | Abschnitt 4 | `ok: false` mit 4 Fehlern |
| E | Kandidaten bestätigen ohne Formular | Abschnitt 5 | D1 wird Regel. Fall 60 besteht ab dem zweiten Lauf |

Andere Werte für `TEST`: `grenzwerte` (nur A), `flo` (nur B), `korrektur` (nur D), `bestaetigen` (nur E). Ohne Zugangsdaten für Gemini/Tavily wird Fall 30 einfach „fehlt“. Der Lauf bricht nicht ab.

## 2 Was der Testlauf nicht erreicht, und wie es trotzdem geprüft wurde

| Knoten | Warum nicht im Testlauf | Geprüft durch |
|---|---|---|
| Aufruf aus Flos Workflow | ist ein eigener Eingang | Flos echtes JSON über diesen Eingang geschickt, plus ein erfundener Stoff (Xylomethan-Q) |
| Fälle merken, Kandidaten merken | im Testlauf wird absichtlich nichts gespeichert | gleicher Lauf: 4 neue Fälle, 1 Kandidat gespeichert |
| Blanco öffnet das Formular, Kandidaten prüfen, Fertig | braucht einen Menschen im Formular | Test-Formular in n8n ausgefüllt bis „Gespeichert“ |

Danach habe ich die drei Datentabellen wieder geleert.

## 3 Was Flos echtes JSON heute ergibt

Alle 6 Asbest-Messungen werden **Prüfung erforderlich**, Grund „kein Grenzwert“. Das liegt nicht am Workflow, sondern an den Daten:
- **`zweck: kataster`:** Laut Datenvertrag wird ein Kataster nicht nach Abfallrecht verglichen, die PL bewertet. Für den PoC (Asbest ja/nein) sollte Flo `deklaration` schicken. Sonst muss das Team entscheiden, dass die Asbest-Regel auch für Kataster gilt ([[Entscheidungsvorlage Asbest-Regel]]).
- **Keine `merkmale`:** Mit `deklaration`, aber ohne Merkmale bleibt „nachgewiesen“ Befund, „nicht nachgewiesen“ wird Prüfung erforderlich mit Frage an die PL (Fall B4). Flo kann die Merkmale einmal auf die Hülle legen (`merkmale: {...}`), sie gelten dann für alle Messungen.
- **Parallelprobe:** `parallelprobe_zu` zeigt auf `probe_id` (SIM-P-034), `probe` heißt aber P-034. Beides wird jetzt erkannt.

## 4 Was dafür im Workflow geändert wurde (14.12.)

- **Messungen sammeln:** packt Flos Hülle aus und übersetzt die Feldnamen nach dem Datenvertrag (`wert_roh`, `material`, `bauteil`, `raum`, `lage`, `probe_id`, `parallelprobe_zu`, `zweck`). Das gilt jetzt in **beiden** Workflows, nicht nur in der Schul-Variante.
- **Ausgabe (JSON):** dieselbe Hülle geht zurück, mit `grenzwert`, `grenzwert_einheit`, `status`, `klaerung_grund` je Messung und `grenzwerte` als Zählung. Einzelne Messungen gehen wie bisher als einzelne Items zurück. Parallelproben werden nur im selben Projekt verglichen.
- **Klärungsgrund:** Ein leerer `klaerung_grund` von Ole zählt nicht mehr als gesetzt. „Kein Grenzwert“ steht vor „Angaben fehlen“.
- **Testauswertung:** prüft auch Hüllen und den Klärungsgrund.

## 5 Ausgabe für Carlo (Block `gutachten`, seit 14.12.)

Jede Hülle bekommt zusätzlich den Block **`gutachten`** in Carlos Eingabeformat (Baustein Gutachtenentwurf). Carlo liest `{{ $json.gutachten }}`. Alles andere bleibt für Flo und Elouan daneben stehen. Ein Beispiel aus n8n steht in `PoC/n8n/beispiel_ausgabe_flo.json`.

| Carlo will | kommt aus |
|---|---|
| `fall` | `projekt_id` |
| `status` | fest „Entwurf zur fachlichen Prüfung“ |
| `quellen.laborbericht` / `probendaten` / `testregeln` | `datei` der Messungen / Flos `quellen.proben.name` / Name und Stand der Regeltabelle |
| `offene_messungen` | alle Messungen mit „Prüfung erforderlich“, dazu `grund` und `klaerung` (Fragen an die PL) |
| `proben[]` mit `raum`, `bauteil`, `material`, `foto`, `notiz`, `parallelprobe_zu`, `geschoss`, `probenart` | Flos Proben. `notiz` = `lage`. `parallelprobe_zu` als Probennummer (P-034), nicht als `probe_id` |
| `messungen[]` mit `ergebnis`, `einheit`, `testgrenzwert`, `bewertung`, `labornummer`, `seite`, `verfahren`, `bestimmungsgrenze` | `wert_roh`, Grenzwert + Einheit, `verfahren_labor`, `bg` |
| `kopf` | nur sichere Felder: objekt, adresse, auftraggeber, begehung_datum, labor, laborbericht_datum, **grenzwert_stand** |
| `labore[]` | je Labor aus den Messungen: Parameter, Proben, Verfahren, Prüfbericht, Datum |

**Mehr als Carlo verlangt (Hybrid):** Jede Messung trägt außerdem `grenzwert_quelle`, `grenzwert_bezug`, `grenzwert_hinweis`, `status`, `klaerung_grund`, `klaerung`, `warnungen`, `faserart` und `gehaltsklasse`. **Carlo muss seinen Eingang dafür anpassen:** die Quelle je Wert in Tabelle 2 und die Klärungsfragen in die Prüfliste.

**Nicht gefüllt:** berichtsnummer, abrufnummer, lage, baujahr, bearbeiter, pruefer, berichtsdatum und die übrigen Kopffelder. Dafür liefert Flo heute nichts Sicheres. Bei Carlo werden das gelbe Lücken. Carlos Beispieldatei mit allen 31 Kopffeldern (T7_Muster_25-0815.json) liegt nicht im Repo.

**Folge für Flo:** Seine Knoten „Messungen je Probe zusammenfassen“ und „Berichtsentwurf erstellen“ machen dasselbe und verlieren dabei Quelle und Klärung. Sie können entfallen.

## 6 Offene Punkte
1. Mit Flo klären: `zweck` für den PoC auf `deklaration` setzen und `merkmale` auf die Hülle legen.
2. Erwartet Flos Workflow die Hülle zurück oder einzelne Items? Heute geht die Hülle zurück.
3. Mit Carlo: liest er `gutachten`, und übernimmt er Quelle und Klärung je Messung? Fehlen ihm Kopffelder, die Flo liefern kann?
4. Die Asbest-Regel des Teams (zwei Ampeln, „Spuren“) ist noch nicht entschieden. Danach müssen die Fälle 17, 18 und B neu bewertet werden.
