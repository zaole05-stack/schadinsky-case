---
typ: konzept
tags: [poc, n8n, datenvertrag, schnittstelle, team]
status: Entwurf, Abzeichnen durch Ole, Flo, Jassin offen
stand: 2026-12-10
quellen:
  - "[[Schnittstelle Labor-Eingang an Flo]] (Oles CSV, 21 Spalten)"
  - "Jassin: 07 Arbeitsplätze/Jassin/PoC/n8n/code/kern.js"
  - "[[Reales Vorbild – NovaBiotec]]: Probenahmeprotokoll Feststoffproben, Auftragsformular Labor (novabiotec.de)"
  - "[[Analyse Team-PoC (10.12.)]]"
---

# Datenvertrag Team-PoC

**Regel: Ein Datensatz ist eine Messung**, also eine Probe, ein Parameter und ein Laborwert. Alle Stränge nutzen dieselben Feldnamen: klein geschrieben, mit Unterstrich, ohne Umlaute. Übergeben wird JSON (Array von Datensätzen). Als Speicher darf jeder Strang eine CSV mit denselben Spaltennamen nutzen.

Die Felder zur Probenahme folgen dem echten Probenahmeprotokoll für Feststoffproben des Vorbilds NovaBiotec. Felder, die neu dazukommen, sind mit **neu** markiert.

## Wer füllt was
```
Flo (bauAV + mobiplan) ── Projekt, Probe, Auftrag ──┐
                                                    ├─► Flo führt zusammen ─► Jassin ergänzt Grenzwert ─► Carlo (Ergebnisprotokoll)
Ole (Laborbericht) ────── Laborwert ────────────────┘                                            └─► Elouan (Klärungsliste)
```
Schlüssel für das Zusammenführen: `projekt_id` + `probe_id` + `parameter_code`. Ole ordnet `P-034` aus dem Bericht schon heute `SIM-P-034` zu.

## A Projekt (Flo, aus bauAV)
| Feld | Typ | Pflicht | Beispiel | Wofür |
|---|---|---|---|---|
| `projekt_id` | Text | ja | `F00-SIM` | Schlüssel |
| `auftragsnummer` | Text | ja | `2026-0417` | Kopf des Ergebnisprotokolls |
| `auftraggeber` | Text | nein | (in F00 nicht angegeben) | Kopf |
| `objekt_name` | Text | ja | `Grundschule am Lindenhof, Haus B` | Kopf |
| `objekt_adresse` | Text | ja | `Lindenhofweg 12, Berlin` | Jassin leitet daraus das Bundesland ab |
| `bundesland` | `BE` | nein | `BE` | Jassin. Im PoC nur Berlin (Log #29) |

## B Probe (Flo, aus mobiplan; Felder nach dem Probenahmeprotokoll)
| Feld | Typ | Pflicht | Werte / Beispiel | Wofür |
|---|---|---|---|---|
| `probe_id` | Text | ja | `SIM-P-034` | Schlüssel |
| `zweck` **neu** | Liste | ja | `deklaration` · `kataster` · `status_quo` · `quellensuche` · `boden` | Jassin wählt den Maßstab (siehe unten) |
| `probenart` **neu** | Liste | ja | `material` · `kontakt` · `staub` · `wisch` · `raumluft` | Medium. Nur `material` wird gegen Feststoffwerte verglichen |
| `probentyp` **neu** | Liste | nein | `einzel` · `misch` · `sammel` | Protokoll; Anzahl der Einzelproben in `anzahl_teilproben` |
| `material` | Text | ja | `Fugenmasse` | Jassin: Materialklasse und Abfallart. **Klein geschrieben** (heute bei Flo/mobiplan `Material`) |
| `bauteil` | Text | ja | `Fuge` | Ergebnisprotokoll |
| `geschoss` **neu** | Text | nein | `1. OG` | Protokoll: Stelle = Bauteil, Geschoss, Raum, Lage |
| `raum` | Text | ja | `1.08` | Ergebnisprotokoll |
| `lage` | Text | nein | `Fenster Hofseite` | heute mobiplan `Notiz` |
| `probenahme_datum` **neu** | Datum ISO | ja | `2026-11-20` | Analysen gelten 1 Jahr (amtlich) |
| `probenehmer` **neu** | Text | nein | `PL (erfunden)` | Protokoll |
| `verfahren` **neu** | Text | nein | `LAGA PN 98` | Pflicht bei `deklaration` (Nachforderungsgrund SBB) |
| `parallelprobe_zu` | Text | nein | `P-031` | aus mobiplan |
| `foto` | Text | nein | `IMG_034.jpg` | Ergebnisprotokoll |
| `flaechennutzung` | Text | nur bei `boden` | `Kinderspielflaeche` | Jassin, BBodSchV |

## C Laborauftrag (Flo, aus bauAV)
| Feld | Typ | Pflicht | Beispiel | Wofür |
|---|---|---|---|---|
| `laborauftrag_id` | Text | ja | `SIM-LA-B` | Ole: Zuordnung |
| `parameter_code` | Text | ja | `pak_16` | Schlüssel. Liste der Codes führt Jassin (Regeltabelle) |
| `gewuenschtes_ergebnisdatum` **neu** | Datum ISO | nein | `2026-12-04` | Elouan: Frist in der Klärungsliste; Feld aus dem Auftragsformular |

## D Laborwert (Ole, aus dem Laborbericht)
| Feld | Typ | Pflicht | Werte / Beispiel | Wofür |
|---|---|---|---|---|
| `pruefbericht_nr` | Text | ja | `LB-0417` | Nachweis |
| `pruefbericht_datum` **neu** | Datum ISO | ja | `2026-12-02` | Alter der Analyse; neuerer Bericht ersetzt älteren |
| `version` **neu** | Zahl | ja | `1` | Korrekturbericht = `2`. Es gilt die höchste Version |
| `labor` | Text | ja | `Prüflabor Muster (erfunden)` | mehrere Labore |
| `labornummer` | Text | ja | `L26006` | Zuordnung, wie im Protokoll |
| `parameter` | Text | ja | `PAK (EPA 16)` | wörtlich wie im Bericht |
| `wert_roh` | Text | ja | `3,1` | wörtlich. **Jassin liest heute `ergebnis_roh` → umbenennen** |
| `einheit` | Text | ja | `mg/kg` | |
| `bezug` **neu** | `OS`/`TS`/leer | ja | `TS` | Jassin rechnet heute aus `einheit` nach. Leer = nicht angegeben |
| `medium_labor` **neu** | Liste | ja | `feststoff` · `eluat` · `luft` | verhindert Eluat- gegen Feststoffwert |
| `bg` **neu** | Zahl | nein | `0.5` | Bestimmungsgrenze getrennt von `wert_zahl` |
| `wert_art` | Liste | ja | `zahl` · `kleiner_bg` · `nn` · `positiv` · `negativ` | |
| `wert_zahl` | Zahl (Punkt) | bei `zahl` | `3.1` | |
| `seite` | Zahl | ja | `3` | Fundstelle im Bericht |
| `im_laborauftrag` | `ja`/`nein` | ja | `ja` | |
| `quelle`, `datei`, `eingang`, `eingetragen_am`, `ki` | | ja | wie Oles Entwurf | Nachweis |

## E Bewertung (Jassin ergänzt)
| Feld | Beispiel | Hinweis |
|---|---|---|
| `grenzwert`, `grenzwert_einheit` | `100`, `mg/kg` | **Jassin gibt heute `Grenzwert` und `Einheit` aus → umbenennen.** Sonst kollidiert `Einheit` mit der Laboreinheit `einheit` |
| `grenzwert_bezug` | `OS` | wie heute |
| `grenzwert_quelle` | `VH 2022 Anl. IV Tab. 1 (Q1, Stand …)` | heute schon Fundstelle + Quelle + Stand in einem Text. **Muss bis ins Ergebnisprotokoll durchgereicht werden**; Flos Zusammenfassung darf sie nicht verlieren |
| `grenzwert_stand` | Stand der Regeltabelle | Leitplanken §8: Der Stand der freigegebenen Grenzwerttabelle steht in jedem Entwurf (BL 1B 3.5b) |
| `bewertung` | `Kein Befund` · `Befund` · `Prüfung erforderlich` | wie heute |
| `grenzwert_status`, `grenzwert_hinweis`, `grenzwert_luecke` | `regel`, `KEINE_REGEL: …` | wie heute |

## F Status (wer zuletzt schreibt)
| Feld | Werte |
|---|---|
| `status` **neu** | `vollstaendig` · `ausstehend` (beauftragt, noch kein Wert) · `klaerung` (geht an Elouans Liste) |
| `klaerung_grund` **neu** | Text, z. B. `nicht beauftragt`, `Wert fehlt`, `kein Grenzwert` |

## G Projektstatus für „Zwischenstand per Klick“ (neu, Prof 10.12.)
Der PL soll den Stand eines Projekts mit einem Klick sehen (Prof 10.12.). Ein Datensatz je Projekt; der Rest wird aus F abgeleitet.

| Feld | Typ | Wer füllt | Beispiel |
|---|---|---|---|
| `begehung_datum` | Datum ISO | Flo (mobiplan) | `2026-11-20` |
| `laborauftrag_versandt_datum` | Datum ISO | Flo (bauAV) | `2026-11-21` |
| `proben_beauftragt` | Zahl | abgeleitet: Anzahl Messungen in C | `5` |
| `proben_ausstehend` | Zahl | abgeleitet: `status = ausstehend` | `2` |
| `proben_klaerung` | Zahl | abgeleitet: `status = klaerung` | `1` |
| `letzter_laborbericht_datum` | Datum ISO | abgeleitet aus D | `2026-12-02` |
| `teilgutachten_entwurf` | `nein`/`ja` | Carlo | `nein` |

**Anzeige** `[Vorschlag]`: Begehung ✓ → Proben im Labor ✓ → Laborberichte 3 von 5 → 1 Klärung offen → Entwurf ausstehend. Das ist ein fester Lesezugriff auf diese Felder, also **Workflow, kein Agent**.

## H PoC-Umfang: Teilgutachten Asbest, nur Berlin (Log #29)
- **Bewertet wird nur** `parameter_code = asbest` bei `probenart = material` und `medium_labor = feststoff`. Andere Parameter liest Ole trotzdem mit (kein Mehraufwand); sie bekommen keine Bewertung und erscheinen nicht im Teilgutachten.
- **`bundesland` nur `BE`.** Brandenburg fällt für PoC und Pilot weg (Prof 10.12.).
- **Asbest-Befund wird kein Zahlenvergleich.** Neue Felder in D:

| Feld | Typ | Beispiel | Wofür |
|---|---|---|---|
| `asbest_befund` **neu** | `nachgewiesen` · `nicht_nachgewiesen` · `unklar` | `nachgewiesen` | Kern des Teilgutachtens |
| `faserart` **neu** | Text, wörtlich | `Chrysotil`, `Aktinolit` | Ergebnisprotokoll |
| `gehaltsklasse` **neu** | Text, wörtlich | `Spuren`, `ca. 1–5 Ma.-%` | Schwelle 0,1 M.-% |
| `verfahren_labor` **neu** | Text | `REM/EDX` | Nachweis |

**Bewertungsregel:**
| Befund | Bewertung | Beleg |
|---|---|---|
| `nachgewiesen`, Gehalt ≥ 0,1 M.-% oder ohne Gehaltsangabe | `Befund` (gefährlicher Abfall) | VH 2022 Anl. IV Tab. 1; TRGS 519 Nr. 18 ([[Grenzwerte Berlin Brandenburg – Entscheidungslogik]]) |
| `nicht_nachgewiesen` | `Kein Befund` | dto. |
| „Spuren“ oder „< 0,1 %“ | `Prüfung erforderlich` | Wertung steht in LAGA M 23, Volltext nicht gelesen (Entscheidungslogik, offene Punkte Nr. 4) |
| Parallelproben: einmal positiv, einmal nicht nachgewiesen | `status = klaerung`, Grund `Parallelprobe widersprüchlich` | BL 1B 3.5a: „immer widersprüchlich, wird geklärt“ |
| Text nicht eindeutig lesbar | `unklar` → `status = klaerung` | Abbruchkriterium „null stille Fehler“ (GF 1B 3.1a) |

> [!warning] Schreibweisen in den Testberichten
> Die Testberichte schreiben den Befund verschieden: „nicht↵nachgewiesen“ (Zeilenumbruch), „n. n. – geprüft“, „positiv – Aktinolit“, „nachgewiesen (Chrysotil)“. **Ole** prüft heute „nachgewiesen“ als Teilstring, also wird „nicht nachgewiesen“ zum Befund. **Jassin** erkennt nur exakte Wörter (`kern.js` Z. 33–34); Zusätze wie „– Aktinolit“ fallen durch. Beides muss vor dem Durchstich behoben werden: zuerst auf „nicht“/„n. n.“ prüfen, dann auf „nachgewiesen“/„positiv“, Zusatz in `faserart`.

## Zweck → Maßstab bei Jassin
| `zweck` | Jassin-Zweck heute | Folge |
|---|---|---|
| `deklaration` | `abfall` | Vergleich mit der Regeltabelle (VH, DepV …) |
| `boden` | `boden` | BBodSchV, braucht `flaechennutzung` |
| `kataster`, `status_quo`, `quellensuche` | keiner | kein Grenzwertvergleich nach Abfallrecht; Ergebnis `KEINE_REGEL`, Bewertung durch PL |

> [!warning] Kürzel nicht übernehmen
> Im echten Protokoll steht „MP“ für Materialprobe **und** für Mischprobe. Deshalb gelten oben ausgeschriebene Werte statt Kürzel.

## Beispiel (F00, Probe P-034, erfundene Testdaten)
```json
{
  "projekt_id": "F00-SIM", "auftragsnummer": "2026-0417",
  "objekt_name": "Grundschule am Lindenhof, Haus B", "objekt_adresse": "Lindenhofweg 12, Berlin", "bundesland": "BE",
  "probe_id": "SIM-P-034", "zweck": "deklaration", "probenart": "material", "probentyp": "einzel",
  "material": "Fugenmasse", "bauteil": "Fuge", "raum": "1.08", "lage": "Fenster Hofseite", "foto": "IMG_034.jpg",
  "laborauftrag_id": "SIM-LA-B", "parameter_code": "pak_16",
  "pruefbericht_nr": "LB-0417", "version": 1, "labor": "Prüflabor Muster (erfunden)", "labornummer": "L26006",
  "parameter": "PAK (EPA 16)", "wert_roh": "3,1", "einheit": "mg/kg", "bezug": "", "medium_labor": "feststoff",
  "wert_art": "zahl", "wert_zahl": 3.1, "seite": 3, "im_laborauftrag": "ja",
  "status": "vollstaendig"
}
```
`zweck`, `probentyp`, `probenahme_datum` und `pruefbericht_datum` stehen nicht in den F00-Testdaten. Für den Durchstich setzt Flo `zweck` je Projekt (F00: `deklaration`) [Annahme].

> [!note] Kleine Abweichung in Oles Beispielzeile
> Im F00-Bericht steht PAK für P-034 auf **Seite 3 mit Labornummer L26006**. L26005 ist der PCB-Wert derselben Probe. Die Beispielzeile in [[Schnittstelle Labor-Eingang an Flo]] nennt Seite 2 und L26005.

## Änderungen je Person
| Person | Muss ändern |
|---|---|
| Ole | Spalten `pruefbericht_datum`, `version`, `bezug`, `medium_labor`, `bg` ergänzen |
| Flo | Felder A–C liefern, `Material` → `material`, `Notiz` → `lage`; `zweck` und `probenart` je Probe; `grenzwert_fundstelle` in der Zusammenfassung behalten |
| Jassin | `ergebnis_roh` → `wert_roh`, `Material` → `material`, Ausgabe `Grenzwert`/`Einheit` → `grenzwert`/`grenzwert_einheit`; `zweck` nach Tabelle oben abbilden; `bezug` und `medium_labor` vor der Einheit auswerten |
| Carlo | Ergebnisprotokoll nur aus diesen Feldern bauen |
| Elouan | Klärungsliste aus `status = klaerung` + `klaerung_grund` |

## Abzeichnen
| Person | OK am | Anmerkung |
|---|---|---|
| Ole | | |
| Flo | | |
| Jassin | | |

Siehe auch: [[Analyse Team-PoC (10.12.)]], [[Reales Vorbild – NovaBiotec]], [[Leitplanken für KI-Agenten]]
