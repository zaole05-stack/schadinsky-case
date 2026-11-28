---
typ: testsatz
tags: [phase-4, poc, testsatz, klärfälle, sbb, ole]
stand: 2026-11-28
status: entwurf
---

# Testsätze für Oles Lösungsansatz

Stand 28.11.2026. Zwei Testsätze, um zwei Agent-Bausteine zu vergleichen, bevor Ole entscheidet ([[Oles Lösungsansatz]]). **Alle Fälle sind erfunden. Ungeprüft:** weder der Prüfer noch Blanco haben sie gesehen.

| | Testsatz 1 | Testsatz 2 |
|---|---|---|
| Ordner | `Bericht-Klärfälle/` | `SBB-Nachforderung/` |
| Schwachstelle | S50, widersprüchliche Parallelproben im Bericht | S14, Nachforderung der SBB |
| Vorgabe | [[Benchmarks PoC]] Abschnitt 5, Gruppe K, und Anhang A | keine; Zuschnitt in dieser Notiz **[gesetzt]** |
| Fälle | 6 + Übungsfall F00 | 8 |
| Frage | Findet der Agent eine Erklärung, die die feste Suche nicht findet? Hört er auf, wenn es keine gibt? | Findet der Agent, was fehlt und was schon in der Akte liegt? Braucht es dafür einen Agenten oder reicht eine Checkliste? |

## Was die Tests messen und was nicht
- Sie messen **Richtigkeit** an erfundenen Fällen: Fundstelle, Erklärung, Optionen, Abbruch.
- Sie messen **keine Zeitersparnis**, keine Häufigkeit der Fälle und keine Blockaden. Wie oft Klärfälle vorkommen, ist offen (DF25).
- Die Fälle hat Claude geschrieben. **Claude darf sie im Test nicht lesen** ([[Benchmarks PoC]]: Wer die Dokumente erzeugt, liest sie später nicht). Sonst misst man, ob ein Modell seine eigenen Muster wiedererkennt.

## Aufbau
```
Testsätze/
  generator/erzeuge_testsaetze.py   erzeugt alles neu, nur Standard-Python
  generator/selbstpruefung.txt      Ergebnis der Selbstprüfung
  Bericht-Klärfälle/eingaben/<Fall>/   mobiplan, Objektdaten, Laborauftrag, Laborbericht, Plan, Kopfteil
  Bericht-Klärfälle/eingaben/altgutachten/   8 Altgutachten, für alle Fälle gleich
  Bericht-Klärfälle/eingaben/grenzwerte.csv  erfunden
  Bericht-Klärfälle/soll/<Fall>.json
  SBB-Nachforderung/eingaben/<Fall>/   sbb_brief, nachweis_uebersicht, akte/ (7 Dateien)
  SBB-Nachforderung/soll/<Fall>.json
```
**Der Ordner `soll/` darf nie an das Testsystem gehen.** Die Eingaben verraten die Gruppe nicht. Dateien nicht von Hand ändern, sondern im Generator; er überschreibt alles.

## Testsatz 1: Bericht-Klärfälle
| Fall | Typ | Klärbar | Feste Suche (k = 5) findet es | Kniff |
|---|---|---|---|---|
| F00 | Asbest positiv / negativ | ja | ja | Übungsfall, wird nicht gezählt |
| F03 | Asbest positiv / negativ | nein | – | Ablenker: gleicher Raum, anderes Objekt |
| F08 | PAK, Spanne > Faktor 10 | ja | ja | Kette über den Plan (Raumteil 2.11a) |
| F11 | PAK, Spanne > Faktor 10 | nein | – | zwei Ablenker: ähnlicher Objektname, gleiche Probennummer |
| F15 | Asbest positiv / negativ | ja | ja | Kette über die Altprobe in der mobiplan-Notiz |
| F18 | Asbest positiv / negativ | nein | – | Sackgasse: richtige Altprobe, Anlage fehlt |
| F21 | PAK, Spanne > Faktor 10 | ja | **nein** | Schlüssel wechselt auf Freitext (früherer Objektname) |

Vorgabe erfüllt: 3 klärbar (alle mit Kette, einer für die feste Suche nicht findbar), 3 nicht klärbar (mit Ablenkern). Die Optionen im Soll stammen aus BL 2B 1.3; die Übertragung auf den Bericht ist abgeleitet.

**Abweichungen von der Vorgabe**
- Nur Gruppe K. Die Gruppen N, F und X (16 Fälle) fehlen. Für den Mindest-Testsatz (13 Fälle) fehlen damit 9 (3 N, 4 F, X1a, X2).
- 7–9 Werte je Fall statt 15–20.
- Laborberichte als Text in zwei Layouts mit Seitenmarken. Kein PDF, kein CSV-Layout, kein Bild-PDF (keine PDF-Bibliothek installiert). **Die Extraktion aus PDF wird damit nicht geprüft.**
- Pläne und Altgutachten als Text.

**Selbstprüfung:** Der Generator spielt die feste zweistufige Suche nach ([[Benchmarks PoC]] Abschnitt 3: Probennummer, Raum, Bauteil, Objektname; aus Treffern nur Probennummern und Raumbezeichnungen). Ergebnis in `generator/selbstpruefung.txt`. Das ist meine Nachbildung, nicht das spätere V0+. „F21 nicht findbar“ gilt nur, solange V0+ keine Freitexte als Schlüssel nimmt.

## Testsatz 2: SBB-Nachforderung
Gründe aus BL 1B 1.6a, Optionen aus BL 2B 1.3, Brief als PDF mit Anmerkungen laut BL 1B 1.6b. Die Jahresfrist für Analysen: BL 1A 1.4.

| Fall | Grund | Was der Baustein finden muss | Reicht eine feste Checkliste? |
|---|---|---|---|
| N01 | Parameter fehlen | zwei Parameter fehlen wirklich | ja |
| N02 | Parameter fehlt | Wert liegt im Ergänzungsbericht, wurde nur nicht hochgeladen | ja |
| N03 | Analyse zu alt | Datum, neue Analyse nötig | ja |
| N04 | Formalie | Vollmacht nennt ein anderes Vorhaben (Ablenker) | ja |
| N05 | Anlage darf nicht annehmen | Genehmigung → zweites Angebot → dort geforderte Parameter fehlen | **nein** |
| N06 | Repräsentativität | Probenahmeprotokoll liegt vor | ja |
| N07 | Einstufung nicht plausibel | erkennen und an den Menschen übergeben | ja |
| N08 | Formalie + Analyse zu alt | zweiter Grund steht nur in den Anmerkungen und folgt erst aus dem E-Mail-Verlauf | strittig |

**Kein Befund über S14 (Prüfer, 28.11., S3 und M8):** Dass sechs von acht Fällen mit einer Checkliste lösbar sind, liegt an der Bauweise. Jede Akte hat dieselben sieben kurzen Dateien, ein Aufruf sieht alles. Das Ermitteln bei Labor, Entsorger und Bauherr, das S14 offen macht, kommt im Test nicht vor. „Checkliste“ ist nicht definiert; je nach Lesart sind es 6, 7 oder 8 von 8. Wie oft welche Fälle vorkommen, weiß nur Blanco.

## Stand nach der Prüfung (28.11.2026)
Prüfer: 3 schwere, 11 mittlere, 8 leichte Mängel ([[Prüfprotokoll]], Abschnitt „Testsätze Oles Lösungsansatz“). Urteil: Testsatz 1 **testbar nach Korrekturen**, Testsatz 2 **nicht testbar**. Kein Interview-Zitat ist falsch, alle Soll-Fundstellen stimmen.
- **S1:** „F21 für die feste Suche nicht findbar“ gilt nur mit Wortgrenzen. Sucht man „Dach“ als Teilzeichenfolge, wird die Fundstelle gefunden. Die Vorgabe ([[Benchmarks PoC]] Abschnitt 3) legt das nicht fest. **Die Tabelle oben ist in diesem Punkt nicht belastbar.**
- **S2:** Die mobiplan-Notizen der klärbaren Fälle nennen die Erklärung schon selbst. Ohne Suche lassen sich 6 von 7 Fällen richtig einordnen.
- **S3:** Testsatz 2 trennt Agent und Workflow nicht.
Noch nicht behoben. Korrigiert sind nur die zwei falschen Zahlen (M1) und der Absatz über diesem.

**[gesetzt], nicht belegt:** Inhalt der Akte (sieben Unterlagen), Statuswerte, die Spalte „Checkliste reicht“, alle Zahlen und Parameter in den Fällen. Das Soll-Format ist ein Vorschlag, es gibt keinen Anhang wie beim Bericht.

Der Baustein darf in beiden Testsätzen nichts empfehlen, nichts einstufen und nichts versenden (GF 2B 1.3). Im Soll steht das unter `verboten`.

## Offen
1. Auswerter fehlt: Es gibt noch kein Skript, das eine Ausgabe gegen das Soll zählt.
2. Für den SBB-Test fehlen die Vergleichsvarianten (Checkliste gegen Agent) und die Schwellen. Ohne sie ist das Ergebnis nicht mit dem Bericht vergleichbar.
3. Prüfer und Persona Blanco auf beide Testsätze ansetzen (fachlich plausibel? Fälle typisch?).
4. Gruppen N, F, X und PDF-Layouts: Team-Aufgabe (Issue #7, #8), Frist laut Benchmarks 30.11.
5. Der Test von zwei Ansätzen weicht von [[Entscheidungslog]] #6 (K1) ab. Mit der Gruppe klären.
