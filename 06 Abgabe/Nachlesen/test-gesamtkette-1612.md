> **Kopie zum Nachlesen.** Original: [`07 Arbeitsplätze/Ole/Konzepte/n8n/Testbereich/Testergebnisse 2026-12-16/Testprotokoll 16.12. – Gesamttest.md`](../../07%20Arbeitspl%C3%A4tze/Ole/Konzepte/n8n/Testbereich/Testergebnisse%202026-12-16/Testprotokoll%2016.12.%20%E2%80%93%20Gesamttest.md) · erstellt von Ole
> In der Kopie sind nur die Verweise an GitHub angepasst, der Inhalt ist unverändert. Testpostfach, Instanz-Adresse oder lokale Pfade sind unkenntlich gemacht (1 Stellen).
> Zurück zur [Übersicht](README.md).
>
> Protokoll vom Abgabetag. **Vom Prüfer des Teams noch nicht gegengelesen.** Alle Daten sind erfunden.

# Testprotokoll 16.12. – Labor-Eingang und Gesamt-Workflow

Alle Daten sind simuliert (Projekt 2026-0047, Dateien `SIM_…`). Uhrzeiten in Berliner Zeit.

## Ergebnis auf einen Blick

| Test | Was geprüft wird | Ergebnis |
|---|---|---|
| Lokale Tests Labor-Eingang (`alle_tests.js`) | Code aller Knoten von Oles Flow | 18 Testdateien grün, 1 übersprungen (veraltet) |
| Abgleich lokal ↔ Live-Export | Ist der Code in n8n derselbe wie lokal? | alle Knoten gleich |
| Durchlauftest-Auswerter (`test_auswerter.js`) | Auswertung der Durchlauf-Fälle | 47 von 47 ok, 0 Fehler |
| Lauf 87 – Bahn A (Laborbericht → `laborwerte.csv`) | Eingang, Zuordnung, Flo-Format | bestanden |
| Lauf 88 – Selbstauslösung | Schleifenschutz | bestanden (verworfen, wie gewollt) |
| Lauf 89 – Bahn B (Formular → Entwurf) | Asbestformat, Bewertung, ZIP | bestanden |
| Lauf 90 – Korrektur der PL → Mail an Blanco | Kandidat speichern, Versand über Outlook | bestanden, Mail angekommen |

## Stand der Workflows

| Workflow | n8n-Id | Version | Datei im Repo |
|---|---|---|---|
| Labor-Eingang (Ole) v2 | `X1GclAl0H6JjZSwG` | `e28e2dd0` | `Testbereich/Labor-Eingang (Ole) v2 – Live-Stand Runde 4.json` |
| GESAMT WORKFLOW | `rUnuWzTBSfafcom2` | `a1513163` | `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_GESAMT_WORKFLOW_Stand_2026-12-16.json` |

Beide Workflows sind nach den Tests ausgeschaltet. Sie laufen nie gleichzeitig.

## 1 Lokale Tests

Befehl im Ordner `Testbereich/Code`:

```
node alle_tests.js "../Labor-Eingang (Ole) v2 – Live-Stand Runde 4.json"
```

- Grün: test_bewertung, test_bg, test_direkt, test_eingang, test_excel, test_faserart, test_fehler, test_flo_format, test_ordner, test_problem, test_prompts, test_seite, test_umbau, test_vergleich, test_werte, test_werte_pdf, test_zuordnen, test_auswerter.
- Übersprungen: `test_b.js`. Er sucht `../parser.js`, die es nicht mehr gibt.
- Abgleich mit dem Live-Export: alle 23 geprüften Code-Knoten, Prompts und Schemas sind gleich.
- Volle Ausgabe: [alle_tests.txt](../../07%20Arbeitspl%C3%A4tze/Ole/Konzepte/n8n/Testbereich/Testergebnisse%202026-12-16/alle_tests.txt) und [test_auswerter.txt](../../07%20Arbeitspl%C3%A4tze/Ole/Konzepte/n8n/Testbereich/Testergebnisse%202026-12-16/test_auswerter.txt) in diesem Ordner.

Neu am 16.12.: `test_seite.js`. CSV- und Excel-Berichte bekommen in `laborwerte.csv` die Seite 1. PDFs ohne Seitenangabe bleiben leer. Echte Seiten bleiben, wie sie sind. Der Test war zuerst rot, nach der Änderung grün.

## 2 Läufe im Gesamt-Workflow

Läufe 87 bis 89 liefen mit Version `82311848`. Lauf 90 lief mit `a1513163`. Dazwischen hat sich nur der Knoten „Mail an Blanco“ geändert, nicht Bahn A oder B.

### Lauf 87 – Bahn A (15:29–15:30, Auslöser: neue Datei im Ordner)

- Eingang: Laborberichte für 2026-0047 (PDF `SIM_LA-47-A.pdf` und CSV `SIM_LA-47-C.csv`).
- `laborwerte.csv` hat danach 6 Zeilen, P-071 bis P-076.
- P-075 und P-076 (aus der CSV) haben Seite 1. P-071 bis P-074 (aus dem PDF) behalten Seite 2.
- `laborwerte.csv` gespeichert (1.631 Byte), Format wie Flos Vorlage.

### Lauf 88 – Schleifenschutz (15:30)

- Das Speichern von `laborwerte.csv` hat den Ordner-Auslöser noch einmal gestartet.
- Der Flow hat die eigene Datei erkannt und nichts getan. So ist es gewollt.

### Lauf 89 – Bahn B (15:30–15:31, Formular „Teilgutachtenentwurf erstellen“, Asbest, 2026-0047)

- „Asbestformat prüfen“: nichts fehlt, kein Konflikt. Vorher meldete der Knoten „Seite fehlt“ und „Ungültige Fundstelle“.
- Auftrag UA-207, 6 von 6 Befunden zugeordnet, `bewertbar: true`.
- Entwurf und Prüfliste als ZIP erstellt, zusätzlich in OneDrive unter `04_Ergebnisse/Asbest/UA-207` abgelegt.

Bewertungen im Entwurf (Vergleichswert 1.000 mg/kg OS, Regeltabelle):

| Probe | Laborergebnis | Bewertung | Grund |
|---|---|---|---|
| P-071 | nicht nachgewiesen | Kein Befund | – |
| P-072 | 250 mg/kg, Chrysotil | Kein Befund | unter 1.000 |
| P-073 | nicht nachgewiesen | Kein Befund | – |
| P-074 | 600 mg/kg, Chrysotil | Kein Befund | unter 1.000 |
| P-075 | nicht nachgewiesen | Prüfung erforderlich | P-076 ist Parallelprobe zu P-075 |
| P-076 | nachgewiesen (Amosit) | Prüfung erforderlich | für sich allein „Befund“, aber Widerspruch zur Parallelprobe P-075 |

P-075 und P-076 stehen deshalb als „Klärung“ in der Prüfliste. Das ist gewollt: Bei zwei widersprüchlichen Ergebnissen entscheidet ein Mensch.

Für die Präsentation: P-072 und P-074 enthalten Asbest, liegen aber unter dem Vergleichswert. Deshalb steht dort „Kein Befund“.

### Lauf 90 – Korrektur der PL und Mail an Blanco (15:38, manueller Lauf über das Formular „PL meldet Korrektur“)

- Eingabe: Testkorrektur „TEST Ole“, 2026-0047, P-074, „Kein Befund“ → „Prüfung erforderlich“, Begründung „Testeintrag … Bitte ablehnen.“
- „Korrektur prüfen“: gültig. Kandidat `K-20261216-4zz7ur` mit Status „offen“ in der Tabelle gw_kandidaten gespeichert.
- „Mail an Blanco“ (seit 16.12. über Outlook statt Gmail) hat gesendet. Die Mail „Grenzwerte: 1 neuer Kandidat zur Prüfung“ kam um 15:38 bei `[Testpostfach]` an.

## Offene Punkte

- Der Testkandidat `K-20261216-4zz7ur` steht noch in gw_kandidaten. Vor der Vorführung im Formular „Grenzwert-Kandidaten prüfen“ ablehnen.
- Die Läufe 85 und 90 stehen auf „waiting“. Das ist harmlos, sie können in n8n gelöscht werden.
- Im Gesamt-Workflow fehlt noch die Zeitzone Europe/Berlin.
- Die Mail an Blanco geht im PoC an die Testadresse, nicht an eine echte Adresse.
- Seite 1 bei CSV und Excel ist eine Festlegung von Ole (16.12.), keine echte Seitenzahl. Die Dateien haben keine Seiten.
