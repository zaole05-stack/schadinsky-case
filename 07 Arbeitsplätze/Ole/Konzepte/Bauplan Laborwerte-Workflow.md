---
typ: konzept
tags: [arbeitsplatz, ole, poc, bauplan, laborwerte]
stand: 2026-12-02
status: entwurf, ungeprüft
---

# Bauplan Laborwerte-Workflow (PoC, Stufe B „Muss + Soll“)

> **Für ausführende Agenten:** Pflicht-Skill superpowers:subagent-driven-development (empfohlen) oder superpowers:executing-plans. Jeder Schritt hat eine Checkbox (`- [ ]`).

**Ziel:** Aus einem Laborbericht, dem mobiplan-Export, dem Laborauftrag und den Objektdaten entsteht ein Berichtsentwurf als Word-Datei. Jeder Wert hat eine Ampel und eine Fundstelle. Dazu kommt ein Prüfblatt mit allen gelben und roten Stellen.

**Aufbau:** Die KI macht nur einen Schritt: Sie liest den Laborbericht und gibt die Werte als JSON zurück (in Langflow). Alles danach ist fester Python-Code ohne KI: Werte normalisieren, Proben zuordnen, Grenzwerte und Parallelproben vergleichen, Formales prüfen, Vorschläge aus Regeltabellen, Word-Ausgabe. Ein getrennter Auswerter vergleicht das Ergebnis mit dem Soll.

**Werkzeuge:** Python 3.12 (eigene venv), `python-docx`, `pytest`, sonst nur Standardbibliothek. Langflow mit einem Lesemodell, das **nicht** Claude ist (Vorschlag: Mistral über `api.eu.mistral.ai`, wie im Team-Stack).

**Vorgabe:** [[Oles Lösungsansatz]] §4.4. Regeln für Ampel und Parallelproben: [[Benchmarks PoC]] v5.1, §4 und Messgrößen T1–T15. Testformat: [[Testsätze]].

## Feste Vorgaben für alle Aufgaben

- Nur erfundene Daten. `99 Quellen/` wird nicht angefasst.
- **Das Lesemodell ist nicht Claude.** Claude hat die Testdokumente erzeugt ([[Benchmarks PoC]] Regel 6, Prüfprotokoll M5).
- **Wer baut, öffnet nie** `Testsätze/Bericht-Klärfälle/soll/` oder `Testsätze/generator/`. Er sieht nur die Kennzahlen des Auswerters.
- Die KI liest nur. Zuordnen, Vergleichen und Prüfen macht fester Code.
- Die Ampel wird nur hochgestuft (grün → gelb → rot), nie herab. Im Zweifel rot (Ampel: BL 1A 1.5).
- Jedes Ergebnis nennt den Stand der Grenzwerttabelle (GF 1B 3.2b, BL 1B 3.5b). Ohne Stand: roter Hinweis `GRENZWERTE_OHNE_STAND`.
- Parallelproben nach BL 1B 3.5a, umgesetzt wie in [[Benchmarks PoC]] §4:
  - Abweichung = (höherer − niedrigerer Wert) ÷ niedrigerer Wert `[gesetzt]`.
  - Rot ab 50 %, gelb von 30 bis unter 50 %.
  - Die Spanne zählt nur, wenn beide Werte ≥ 3 × Bestimmungsgrenze sind `[Annahme]`.
- Reihenfolge der Gründe bei Parallelproben: `PARALLEL_WIDERSPRUCH`, dann `PARALLEL_GRENZWERT`, dann `PARALLEL_SPANNE`, dann `PARALLEL_GRENZBEREICH`. Der erste Grund mit der höchsten Farbe bleibt stehen `[gesetzt]`.
- Befund heißt: Wert **größer als** der Grenzwert. Gleich dem Grenzwert ist kein Befund (wie im Generator).
- Kopf-Teil bleibt beim Menschen. Diese vier Felder stehen leer und markiert im Entwurf: `[PL füllt: Probenahmestrategie]`, `[PL füllt: Grenzfälle]`, `[PL füllt: Handlungsempfehlung]`, `[PL füllt: Sanierungskonzept]`.
- Code liegt in `07 Arbeitsplätze/Ole/PoC/`. Tests laufen aus diesem Ordner mit `.venv/Scripts/python -m pytest`.
- Commits ohne Claude-Co-Autor-Zeile (CLAUDE.md). Push nur nach OK von Ole.
- Termine: Testseite bis 04.12., Bau 05.–09.12., Messlauf 10.–11.12., Abgabe 16.12.

## Worauf die Prüfung achten soll

1. **Zahl mit Punkt:** „4.800“ heißt 4800. „1.5“ oder „1.25“ ist mehrdeutig und wird rot (`WERT_UNLESBAR`), nie grün. Test in Aufgabe 3.
2. **Wert genau am Grenzwert:** 100 bei Grenzwert 100 ist kein Befund und grün. Test in Aufgabe 4.
3. **Doppelter Wert:** Dieselbe Probe mit demselben Parameter steht zweimal im Bericht (Wiederholungsmessung). Beide Werte werden rot (`DOPPELT`), keiner wird still gewählt. Test in Aufgabe 4.
4. **Parallelprobe ohne Partner:** „Parallelprobe zu“ nennt eine Probe, die keinen Wert hat. Das Programm stürzt nicht ab, das Paar wird nicht verglichen, B7 meldet den fehlenden Wert. Test in Aufgabe 4.
5. **Lesemodell liefert Müll:** Das JSON ist kaputt oder leer. Das Programm stürzt nicht ab. Jeder beauftragte Wert wird rot (`PROBE_FEHLT`). Test in Aufgabe 9.

---

## Dateien

```
07 Arbeitsplätze/Ole/
  Konzepte/Testsätze/generator/erzeuge_testsaetze.py   ändern (Aufgabe 1, Testseite)
  Konzepte/Testsätze/auswerter/auswerte.py             neu    (Aufgabe 2, Testseite)
  Konzepte/Testsätze/auswerter/test_auswerte.py        neu
  PoC/
    .gitignore                 .venv/ und ausgabe/
    requirements.txt           python-docx, pytest
    laborwerte/
      modell.py                Datentypen, Ampel hochstufen
      einlesen.py              mobiplan, Auftrag, Grenzwerte, Objektdaten, gelesenes JSON
      werte.py                 Rohtext → Wertart und Zahl
      ampel.py                 B1: Grenzwert und Parallelproben
      zuordnung.py             B2: Probe → Raum, Kurzform „P7“, Probenliste
      formal.py                B4 Kopfteil, B7 Vollständigkeit
      vorschlaege.py           B3 Abfallschlüssel, B5 Textbausteine
      ausgabe.py               Ergebnis-JSON, Word-Entwurf, Prüfblatt
      lesen.py                 Referenzleser (ohne KI) und Langflow-Leser
      lauf.py                  ein Fall von Anfang bis Ende, Kommandozeile
    regeln/abfallschluessel.csv, regeln/textbausteine.csv
    langflow/Laborwerte lesen.json
    tests/test_<modul>.py      je Modul eine Testdatei
```

---

## Teil A: Testseite (vor dem Bau, nicht vom Bauenden)

„Erst der Benchmark, dann der Bau“ ([[Benchmarks PoC]] Regel 1). Aufgaben 1 und 2 macht ein anderer Agent als der Bauende. Danach sind Testsatz und Auswerter eingefroren. Änderungen danach kommen mit Datum in [[Testsätze]].

### Aufgabe 1: Testsatz auf Stufe B erweitern

**Dateien:** ändern `Konzepte/Testsätze/generator/erzeuge_testsaetze.py`. Danach neu erzeugen. `Konzepte/Testsätze/Testsätze.md` um Abschnitt „Erweiterung Stufe B (03.12.)“ ergänzen.

**Schnittstellen:**
- Erzeugt: `grenzwerte.csv` mit erster Zeile `# Stand: <Datum>`.
- Erzeugt: `soll/Fxx.json` mit den bisherigen Feldern und drei neuen Listen:
  - `"hinweise": [{"code": str, "ort": str}]`
  - `"abfall": [{"probe": str, "avv": str|null, "ampel": str}]`
  - `"bausteine": [{"probe": str, "parameter": str}]` (nur, ob es einen Vorschlag gibt)
- Ort-Format: `"P-115/Asbest"` für Werte, `"P-114"` für Proben, `"kopfteil"` oder `"laborbericht"` für den Kopf.

- [ ] **Schritt 1:** Grundcodes auf BL 1B 3.5a umstellen. Ein Paar über und unter dem Grenzwert bekommt `PARALLEL_GRENZWERT`, auch wenn die Spanne groß ist. F08 (4.800 gegen 38 mg/kg) wechselt deshalb von `PARALLEL_SPANNE` auf `PARALLEL_GRENZWERT`.
- [ ] **Schritt 2:** Fälle so ergänzen, dass jeder dieser Codes mindestens einmal im Soll steht:
  - Klärfälle: `PARALLEL_SPANNE` (Faktor ≥ 2, beide unter dem Grenzwert), `PARALLEL_GRENZBEREICH` (rund 45 %), Asbest-Paar mit verschiedenen Gehaltsklassen (grün).
  - Zuordnung: `PROBE_UNBEKANNT`, `PROBE_KURZFORM` (Labor C, „P7“, BL 1B 3.4b).
  - Vollständigkeit und Kopf: `PROBE_FEHLT`, `NICHT_BEAUFTRAGT`, `FOTO_FEHLT`, `KOPF_WIDERSPRUCH` (fremder Objektname im Kopfteil), `DOPPELT`, `WERT_UNLESBAR`.
  - Abfall: ein Spiegeleintrag (gelb).
  - Ein Fall ganz ohne Fehler, für den Fehlalarm (T4).
- [ ] **Schritt 3:** Neu erzeugen: `py -3.12 Konzepte/Testsätze/generator/erzeuge_testsaetze.py`. Erwartet: keine Fehlermeldung, je Fall ein `soll/Fxx.json` mit `hinweise`, `abfall`, `bausteine`.
- [ ] **Schritt 4:** In [[Testsätze]] eine Tabelle Fall × Code ergänzen. Commit `test: Testsatz Bericht-Klärfälle auf Stufe B erweitert`.

### Aufgabe 2: Auswerter

**Dateien:** neu `Konzepte/Testsätze/auswerter/auswerte.py` und `test_auswerte.py`.

**Schnittstellen:**
- Erzeugt: `vergleiche(ergebnis: dict, soll: dict) -> dict` mit diesen Schlüsseln:
  - `t1_falsch_gruen: int`, `t3_richtig: int`, `t3_ausgelassen: int`, `t3_erfunden: int`, `t5_fundstelle_falsch: int`
  - `t13_klaerfall_rot: bool|None` (`None`, wenn das Soll keinen Klärfall hat)
  - `t15_falsch_zugeordnet: int`, `hinweise_gefunden: int`, `hinweise_soll: int`, `t4_fehlalarm: int`
- Erzeugt: `vergleiche_laeufe(ergebnisse: list[dict]) -> int` (T7, Felder, die zwischen Läufen abweichen).
- Erzeugt: Kommandozeile `python auswerte.py <ergebnisordner> <sollordner>`. Sie schreibt `auswertung.md` mit einer Zeile je Fall und Lauf und einer Summenzeile.
- Zahlen werden vor dem Vergleich normalisiert („4.800“ = „4800“, „0,5“ = 0.5). Die Fundstelle stimmt, wenn Dokument und Seite stimmen.

- [ ] **Schritt 1:** Tests schreiben mit kleinen Hand-Dicts, nicht mit echten Soll-Dateien:
  - `test_falsch_gruen_zaehlt_gruen_gegen_rot`: Ergebnis grün, Soll rot → `t1_falsch_gruen == 1`.
  - `test_gelb_gegen_rot_zaehlt_nicht`: Ergebnis gelb, Soll rot → 0.
  - `test_falsch_gruen_bei_falschem_wert`: Ampel grün, Wert „8,3“ statt „8,2“ → 1.
  - `test_ausgelassen_und_erfunden_getrennt`: Ein Soll-Wert fehlt, ein fremder Wert ist da → `t3_ausgelassen == 1`, `t3_erfunden == 1`.
  - `test_tausenderpunkt_gleich`: „4.800“ gegen „4800“ zählt als richtig.
  - `test_hinweis_braucht_code_und_ort`: Richtiger Code am falschen Ort zählt nicht.
  - `test_t7_zaehlt_abweichende_ampel`: Zwei Läufe, eine Ampel anders → 1.
- [ ] **Schritt 2:** `py -3.12 -m pytest Konzepte/Testsätze/auswerter -v` → FAIL (Modul fehlt).
- [ ] **Schritt 3:** `auswerte.py` schreiben. Schlüssel eines Werts ist `(probe, parameter)`. Ein Doppel im Soll wird mit Seite unterschieden.
- [ ] **Schritt 4:** Tests → PASS. Probelauf: `soll/` gegen sich selbst. Erwartet: T1 = 0, alles richtig. Dann ein Soll mit einer Ampel auf grün → T1 = 1.
- [ ] **Schritt 5:** Commit `test: Auswerter für den Laborwerte-PoC`.

---

## Teil B: Bau

### Aufgabe 3: Umgebung, Datentypen, Einlesen, Normalisieren

**Dateien:**
- neu `PoC/.gitignore`, `PoC/requirements.txt`
- neu `laborwerte/modell.py`, `einlesen.py`, `werte.py`
- neu `tests/test_einlesen.py`, `tests/test_werte.py`

**Schnittstellen (Erzeugt, alle in `modell.py`):**
```python
@dataclass(frozen=True)
class Probe:  probe: str; raum: str; bauteil: str; material: str; parallel_zu: str | None; foto: str | None; notiz: str
@dataclass(frozen=True)
class Grenzwert:  parameter: str; grenzwert: float | None; einheit: str; befund_bei_nachweis: bool
@dataclass(frozen=True)
class Grenzwerttabelle:  zeilen: dict[str, Grenzwert]; stand: str | None
@dataclass(frozen=True)
class Kopf:  objekt: str | None; auftrag: str | None; labor: str | None; bestimmungsgrenzen: dict[str, float]
@dataclass(frozen=True)
class GelesenerWert:  probe: str; parameter: str; roh: str; einheit: str; seite: int; dokument: str
@dataclass
class Wert:  probe: str; parameter: str; roh: str; wert_art: str; zahl: float | None; gehaltsklasse: str | None
             einheit: str; seite: int; dokument: str; raum: str | None = None
             datenampel: str = "gruen"; befundmarke: bool = False; grundcode: str | None = None
@dataclass(frozen=True)
class Hinweis:  code: str; ort: str; ampel: str; text: str
FARBEN = ("gruen", "gelb", "rot")
def hebe(w: Wert, farbe: str, code: str) -> None   # nur hochstufen; bei gleicher Farbe bleibt der alte Code
```
- `wert_art` ist einer von `zahl`, `kleiner_bg`, `negativ`, `positiv`, `unlesbar`.
- `einlesen.py`:
  - `lade_mobiplan(p: Path) -> list[Probe]`
  - `lade_auftrag(p: Path) -> list[tuple[str, str]]`
  - `lade_grenzwerte(p: Path) -> Grenzwerttabelle`
  - `lade_objektdaten(p: Path) -> dict[str, str]`
  - `lade_gelesen(p: Path) -> tuple[Kopf, list[GelesenerWert]]`
- `werte.py`: `normalisiere(g: GelesenerWert) -> Wert`.

- [ ] **Schritt 1:** Umgebung anlegen.
  - Im Ordner `PoC`: `py -3.12 -m venv .venv`, dann `.venv/Scripts/python -m pip install python-docx pytest`.
  - Prüfen: `.venv/Scripts/python -c "import docx, pytest; print('ok')"` → `ok`.
- [ ] **Schritt 2:** Tests schreiben.
  - `test_kopfzeile_erfunden_wird_uebersprungen`: Die Zeile „ERFUNDENE TESTUNTERLAGE …“ steht nicht in den Daten.
  - `test_mobiplan_parallele`: Zeile `2.11;Boden;Parkettkleber;P-113;P-112;IMG_113.jpg;…` → `parallel_zu == "P-112"`. Leeres Feld → `None`.
  - `test_grenzwerte_stand`: Mit `# Stand: 2026-11-15` → `stand == "2026-11-15"`. Ohne die Zeile → `None`. `Asbest;nachgewiesen = Befund;–` → `grenzwert is None`, `befund_bei_nachweis is True`.
  - `test_bom_und_umlaute`: CSV mit UTF-8-BOM liest „Fußboden“ richtig.
  - `test_normalisiere` (parametrisiert):

    | roh | wert_art | zahl |
    |---|---|---|
    | „8,2“ | zahl | 8.2 |
    | „4.800“ | zahl | 4800.0 |
    | „< 0,5“ | kleiner_bg | 0.5 |
    | „nicht nachgewiesen“ | negativ | None |
    | „n. n.“ | negativ | None |
    | „nachgewiesen“ | positiv | None |
    | „ca. 1–5 Ma.-%“ | positiv | None, `gehaltsklasse == "ca. 1–5 Ma.-%"` |
    | „1.5“ | unlesbar | None |
    | „1.25“ | unlesbar | None |
    | „“ | unlesbar | None |
  - `test_unlesbar_ist_rot`: `normalisiere(...)` bei „1.5“ → `datenampel == "rot"`, `grundcode == "WERT_UNLESBAR"`.
  - `test_hebe_nie_herab`: rot, dann `hebe(w, "gruen", …)` → bleibt rot mit altem Code.
- [ ] **Schritt 3:** Tests laufen lassen → FAIL.
- [ ] **Schritt 4:** Code schreiben.
  - Ein Punkt gilt nur als Tausenderpunkt, wenn danach genau drei Ziffern folgen und noch eine Ziffer davor steht. Jeder andere Punkt → `unlesbar`.
  - CSV mit `encoding="utf-8-sig"`, Trenner `;`.
- [ ] **Schritt 5:** Tests → PASS.
- [ ] **Schritt 6:** Commit `feat: Datentypen, Einlesen, Normalisieren`.

### Aufgabe 4: B1 Grenzwertvergleich und Parallelproben

**Dateien:** neu `laborwerte/ampel.py`, `tests/test_ampel.py`.

**Schnittstellen:**
- Nutzt: `Wert`, `Probe`, `Grenzwerttabelle`, `hebe` (Aufgabe 3).
- Erzeugt:
  - Konstanten `SPANNE_ROT = 0.5`, `SPANNE_GELB = 0.3`, `BG_FAKTOR = 3`.
  - `pruefe_grenzwert(w: Wert, gw: Grenzwerttabelle) -> None`: setzt `befundmarke`.
    - Parameter fehlt in der Tabelle → rot `PARAMETER_OHNE_GRENZWERT`.
    - Einheit weicht ab → rot `EINHEIT_ABWEICHEND`.
  - `pruefe_doppelte(werte: list[Wert]) -> None` → rot `DOPPELT`.
  - `pruefe_parallelen(werte: list[Wert], proben: list[Probe], gw: Grenzwerttabelle, bg: dict[str, float]) -> None`.

- [ ] **Schritt 1:** Tests schreiben.
  - `test_ueber_grenzwert_befund`: PAK 120, Grenzwert 100 → `befundmarke`, grün.
  - `test_gleich_grenzwert_kein_befund`: PAK 100 → kein Befund, grün.
  - `test_kleiner_bg_kein_befund`: „< 0,5“ → kein Befund, grün.
  - `test_asbest_positiv_befund`: positiv → `befundmarke`.
  - `test_einheit_falsch_rot`: µg/kg gegen mg/kg → rot `EINHEIT_ABWEICHEND`.
  - `test_widerspruch_asbest`: P-031 positiv, P-032 negativ, parallel → beide rot `PARALLEL_WIDERSPRUCH`.
  - `test_gehaltsklassen_kein_klaerfall`: „Spuren“ gegen „ca. 1–5 Ma.-%“ → beide grün, beide Befund.
  - `test_grenzwert_vor_spanne`: 4800 gegen 38, Grenzwert 100 → beide rot `PARALLEL_GRENZWERT`.
  - `test_spanne_rot`: 40 gegen 80, BG 0,5 → rot `PARALLEL_SPANNE`.
  - `test_grenzbereich_gelb`: 50 gegen 72,5 (45 %) → gelb `PARALLEL_GRENZBEREICH`.
  - `test_unter_30_gruen`: 50 gegen 60 (20 %) → grün.
  - `test_nahe_bg_keine_spanne`: 1,0 gegen 3,0, BG 0,5 (1,0 < 3 × BG) → grün.
  - `test_partner_ohne_wert`: „Parallelprobe zu“ P-999 ohne Wert → kein Fehler, Werte unverändert.
  - `test_doppelt_rot`: zweimal P-112/PAK → beide rot `DOPPELT`.
- [ ] **Schritt 2:** Tests → FAIL.
- [ ] **Schritt 3:** Code schreiben.
  - Paare bildet nur die Spalte „Parallelprobe zu“, je Parameter.
  - Fehlt die Bestimmungsgrenze für einen Parameter, wird die Spanne trotzdem geprüft (im Zweifel prüfen).
- [ ] **Schritt 4:** Tests → PASS.
- [ ] **Schritt 5:** Commit `feat: B1 Grenzwert- und Parallelproben-Regeln`.

### Aufgabe 5: B2 Zuordnung und Probenliste

**Dateien:** neu `laborwerte/zuordnung.py`, `tests/test_zuordnung.py`.

**Schnittstellen:**
- Nutzt: `Wert`, `Probe`, `Hinweis`, `hebe`.
- Erzeugt:
  - `ordne_zu(werte: list[Wert], proben: list[Probe]) -> list[Hinweis]`: setzt `raum`. Bei eindeutiger Kurzform auch `probe` auf die volle Nummer.
  - `probenliste(proben: list[Probe]) -> list[dict[str, str]]`: Spalten Raum, Bauteil, Material, Probe, Parallelprobe zu, Foto. Sortiert nach Raum, dann Probe.

- [ ] **Schritt 1:** Tests schreiben.
  - `test_exakt`: P-112 → Raum 2.11, grün.
  - `test_kurzform_eindeutig`: „P7“ und nur P-007 im mobiplan → `probe == "P-007"`, gelb `PROBE_KURZFORM`, Hinweis Ort „P-007“.
  - `test_kurzform_mehrdeutig`: „P7“ bei P-007 und P-0007 (beide ergeben 7) → rot `PROBE_UNBEKANNT`, `raum is None`. P-107 zählt nicht als Treffer.
  - `test_unbekannt`: P-999 → rot `PROBE_UNBEKANNT`.
  - `test_probenliste_sortiert`: Reihenfolge 2.03, 2.05, 2.11 (P-112, P-113).
- [ ] **Schritt 2:** Tests → FAIL.
- [ ] **Schritt 3:** Code schreiben.
  - Kurzform: Erst exakter Vergleich. Sonst die Ziffern nach dem letzten „P“ ohne führende Nullen vergleichen.
  - Genau ein Treffer → zuordnen, gelb. Sonst rot.
  - Eine falsche Zuordnung ist schlimmer als keine (T15).
- [ ] **Schritt 4:** Tests → PASS.
- [ ] **Schritt 5:** Commit `feat: B2 Probenzuordnung und Probenliste`.

### Aufgabe 6: B4 Kopfteil und B7 Vollständigkeit

**Dateien:** neu `laborwerte/formal.py`, `tests/test_formal.py`.

**Schnittstellen:**
- Nutzt: `Kopf`, `Wert`, `Probe`, `Hinweis`, `hebe`.
- Erzeugt:
  - `pruefe_kopf(kopf: Kopf, objektdaten: dict[str, str], kopfteil_text: str) -> list[Hinweis]`
  - `pruefe_vollstaendigkeit(werte: list[Wert], auftrag: list[tuple[str, str]], proben: list[Probe], fotoordner: Path | None) -> list[Hinweis]`
  - `kopffelder(objektdaten: dict[str, str]) -> dict[str, str]`: Objekt, Adresse, Auftragsnummer aus den Objektdaten. Datum, Auftraggeber, Berichtsnummer und Abrufnummer als `[PL füllt: …]`.
- Formale Hinweise ändern die Ampel der Werte nicht. Ausnahme: `NICHT_BEAUFTRAGT` stuft den Wert auf gelb.

- [ ] **Schritt 1:** Tests schreiben.
  - `test_kopf_passt`: Objekt und Auftrag gleich (Groß-/Kleinschreibung und doppelte Leerzeichen egal) → keine Hinweise.
  - `test_auftrag_falsch`: Laborbericht 2026-0403, Objektdaten 2026-0402 → rot `KOPF_WIDERSPRUCH`, Ort „laborbericht“.
  - `test_fremder_objektname_im_kopfteil`: Kopfteil nennt ein anderes Objekt → rot `KOPF_WIDERSPRUCH`, Ort „kopfteil“.
  - `test_probe_fehlt`: Auftrag P-115/Asbest ohne Wert → rot `PROBE_FEHLT`, Ort „P-115/Asbest“.
  - `test_nicht_beauftragt`: Wert P-114/PAK ohne Auftrag → gelb `NICHT_BEAUFTRAGT`, Wert gelb.
  - `test_foto_fehlt_name`: Probe ohne Fotoname → rot `FOTO_FEHLT`, Ort „P-114“.
  - `test_foto_fehlt_datei`: Fotoordner angegeben, Datei fehlt → rot `FOTO_FEHLT`.
  - `test_ohne_fotoordner_nur_name`: kein Ordner, Name da → kein Hinweis.
- [ ] **Schritt 2:** Tests → FAIL.
- [ ] **Schritt 3:** Code schreiben.
- [ ] **Schritt 4:** Tests → PASS.
- [ ] **Schritt 5:** Commit `feat: B4 Kopfteil und B7 Vollständigkeit`.

### Aufgabe 7: B3 Abfallschlüssel und B5 Textbausteine (Soll)

**Dateien:**
- neu `laborwerte/vorschlaege.py`, `regeln/abfallschluessel.csv`, `regeln/textbausteine.csv`
- neu `tests/test_vorschlaege.py`

**Schnittstellen:**
- Nutzt: `Wert`, `Probe`.
- Erzeugt:
  - `lade_abfallregeln(p: Path) -> list[dict]` mit Spalten `Material;Parameter;AVV;eindeutig`.
  - `schlage_abfall_vor(werte: list[Wert], proben: list[Probe], regeln: list[dict]) -> list[dict]` mit Einträgen `{"probe", "avv", "ampel", "text"}`.
  - `lade_bausteine(p: Path) -> list[dict]` mit Spalten `Parameter;Befund;Text`.
  - `schlage_bausteine_vor(werte: list[Wert], bausteine: list[dict]) -> list[dict]` mit Einträgen `{"probe", "parameter", "text", "ampel": "gelb"}`.

- [ ] **Schritt 1:** Regeltabellen anlegen. Jede Datei bekommt die Kopfzeile `# erfunden/ungeprüft – fachlich prüfen lassen (BL-Persona, Prüfer)`. Inhalt der Abfalltabelle:

  | Material / Parameter | AVV | eindeutig |
  |---|---|---|
  | Asbest positiv, jedes Material | 17 06 05* | ja |
  | PCB-Befund | 17 09 02* | ja |
  | PAK-Befund, Parkettkleber | 17 09 03* oder 17 09 04 (Spiegeleintrag) | nein |

  Die AVV-Nummern vor der Abgabe gegen die amtliche AVV-Anlage prüfen lassen (Recherche).
- [ ] **Schritt 2:** Tests schreiben.
  - `test_asbest_eindeutig_gruen`: Asbest-Befund → AVV 17 06 05*, grün.
  - `test_spiegeleintrag_gelb`: PAK-Befund im Parkettkleber → gelb, `avv` nennt beide Nummern.
  - `test_ohne_regel_gelb`: Befund ohne passende Regel → gelb, `avv is None`, Text „kein Vorschlag“.
  - `test_kein_befund_kein_abfall`: grüner Wert ohne Befund → kein Eintrag.
  - `test_baustein_immer_gelb`: Jeder Vorschlag ist gelb.
  - `test_baustein_nur_bei_befund`: Kein Befund → kein Vorschlag.
- [ ] **Schritt 3:** Tests → FAIL.
- [ ] **Schritt 4:** Code schreiben.
- [ ] **Schritt 5:** Tests → PASS.
- [ ] **Schritt 6:** Commit `feat: B3 Abfallschlüssel und B5 Textbausteine als Vorschlag`.

### Aufgabe 8: Ergebnis-JSON, Word-Entwurf, Prüfblatt

**Dateien:** neu `laborwerte/ausgabe.py`, `tests/test_ausgabe.py`.

**Schnittstellen:**
- Nutzt: alle Typen; `probenliste`, `kopffelder`, die Vorschlagslisten.
- Erzeugt:
  - `ergebnis_dict(fall: str, werte: list[Wert], hinweise: list[Hinweis], abfall: list[dict], bausteine: list[dict], stand: str | None) -> dict`
    - Felder wie im Soll: `fall`, `werte[...]` mit `probe, parameter, wert, wert_art, einheit, raum, datenampel, befundmarke, grundcode, quelle{dokument, seite}`.
    - Dazu `hinweise[{code, ort, ampel, text}]`, `abfall`, `bausteine`, `grenzwerte_stand`.
    - `wert` ist der Rohtext ohne „<“, so wie im Laborbericht.
  - `schreibe_entwurf_docx(ergebnis: dict, kopf: dict[str, str], probenliste: list[dict], pfad: Path) -> None`
  - `schreibe_pruefblatt_docx(ergebnis: dict, pfad: Path) -> None`

- [ ] **Schritt 1:** Tests schreiben. Sie öffnen die Datei mit `docx.Document`.
  - `test_ergebnis_hat_sollfelder`: Alle Soll-Schlüssel sind da. `grenzwerte_stand` ist gesetzt.
  - `test_entwurf_abschnitte`: Überschriften in dieser Reihenfolge: „Angaben zum Objekt“, „Probenahme“, „Probenliste“, „Ergebnisse und Bewertung“, „Abfallrechtliche Einstufung“, „Bewertung und Empfehlung“.
  - `test_vier_menschenfelder`: Die vier `[PL füllt: …]`-Texte stehen im Dokument.
  - `test_ergebnistabelle`: eine Zeile je Wert plus Kopfzeile. Spalten Probe, Raum, Parameter, Ergebnis, Einheit, Grenzwert, Ampel, Fundstelle. Fundstelle als „laborbericht_F08.txt, S. 2“.
  - `test_stand_im_entwurf`: „Grenzwerttabelle Stand: 2026-11-15“ steht im Dokument.
  - `test_pruefblatt_nur_gelb_rot`: Das Prüfblatt listet jede gelbe und rote Stelle und jeden Hinweis, keinen grünen Wert. Rot steht oben.
- [ ] **Schritt 2:** Tests → FAIL.
- [ ] **Schritt 3:** Code schreiben. Die Ampel-Zelle bekommt Text und Hintergrundfarbe. Der Text allein muss reichen, auch im Schwarz-Weiß-Druck.
- [ ] **Schritt 4:** Tests → PASS. Eine Beispieldatei in Word öffnen und ansehen.
- [ ] **Schritt 5:** Commit `feat: Word-Entwurf und Prüfblatt`.

### Aufgabe 9: Lesen und Gesamtlauf

**Dateien:**
- neu `laborwerte/lesen.py`, `laborwerte/lauf.py`, `langflow/Laborwerte lesen.json`
- neu `tests/test_lesen.py`, `tests/test_lauf.py`

**Schnittstellen:**
- Erzeugt in `lesen.py`:
  - `class LeseFehler(Exception)`
  - `lies_referenz(laborbericht: Path) -> tuple[Kopf, list[GelesenerWert]]`: fester Parser für die Text-Layouts, ohne KI. Nur für Probeläufe, nie gemessen.
  - `lies_langflow(text: str, dokument: str, url: str, api_key: str | None, timeout: int = 120) -> tuple[Kopf, list[GelesenerWert]]`: POST an `<url>` (Langflow `/api/v1/run/<flow_id>`). Das Ergebnis-JSON wird mit denselben Feldern wie bei `lade_gelesen` geprüft.
- Erzeugt in `lauf.py`:
  - `verarbeite_fall(fallordner: Path, gemeinsam: Path, gelesen: tuple[Kopf, list[GelesenerWert]] | None, regeln: Path, ausgabe: Path) -> dict`
  - Kommandozeile `python -m laborwerte.lauf --fall F08 --leser referenz|langflow --lauf 1`. Sie schreibt `ausgabe/lauf<n>/<Fall>.json`, `…_entwurf.docx` und `…_pruefblatt.docx`.
- Reihenfolge in `verarbeite_fall`:
  0. Grenzwerttabelle laden; ohne Stand → Hinweis rot `GRENZWERTE_OHNE_STAND`, Ort „grenzwerte“
  1. normalisieren
  2. `ordne_zu`
  3. `pruefe_doppelte`
  4. `pruefe_grenzwert`
  5. `pruefe_parallelen`
  6. `pruefe_kopf`
  7. `pruefe_vollstaendigkeit`
  8. Vorschläge
  9. Ausgabe

- [ ] **Schritt 1:** Langflow-Flow bauen:
  - Eingabe ist der Text des Laborberichts.
  - Prompt: „Übernimm jede Ergebniszeile wörtlich, rechne nichts um, bewerte nichts.“
  - Lesemodell: Mistral, **nicht Claude**.
  - Structured Output mit dem Schema `{kopf: {objekt, auftrag, labor, bestimmungsgrenzen}, werte: [{probe, parameter, roh, einheit, seite}]}`.
  - Als JSON nach `langflow/` exportieren. API-Schlüssel nur als Umgebungsvariable, nie in der Datei.
- [ ] **Schritt 2:** Tests schreiben.
  - `test_referenz_f08`: `lies_referenz` liefert für F08 acht Werte, P-112/PAK mit roh „4.800“ auf Seite 2. Das sind Eingaben, nicht das Soll.
  - `test_langflow_kaputtes_json`: `urllib` wird gemockt und liefert „kein json“ → `LeseFehler`.
  - `test_lauf_bei_lesefehler`: `gelesen=None` → kein Absturz. Jeder beauftragte Wert steht als rot `PROBE_FEHLT` in den Hinweisen.
  - `test_lauf_ende_zu_ende`: F08 mit dem Referenzleser → drei Dateien entstehen, JSON hat `grenzwerte_stand`.
- [ ] **Schritt 3:** Tests → FAIL.
- [ ] **Schritt 4:** Code schreiben. Nur `urllib.request`, keine weitere Bibliothek.
- [ ] **Schritt 5:** Tests → PASS. Dann alle Tests: `.venv/Scripts/python -m pytest -v` → alles grün.
- [ ] **Schritt 6:** Probelauf mit dem Referenzleser über alle Fälle. Dann der Auswerter (Aufgabe 2).
  - Erwartet: T1 = 0.
  - Der Bauende sieht nur `auswertung.md`. Abweichungen meldet er als Kennzahl, er schaut nicht ins Soll.
- [ ] **Schritt 7:** Commit `feat: Lesen über Langflow und Gesamtlauf`.

---

## Teil C: Messen (10.–11.12.)

### Aufgabe 10: Messlauf und Ergebnis

**Dateien:** `PoC/ausgabe/` (nicht im Git). Neu `Konzepte/PoC-Ergebnis Laborwerte-Workflow.md`.

- [ ] **Schritt 1:** Drei Läufe mit `--leser langflow` über alle Fälle außer F00. Laufzeit je Fall notieren (T12). Die Kosten je Lauf aus dem Verbrauch des Anbieters ablesen (T11, nur Beobachtung, Log #14).
- [ ] **Schritt 2:** Auswerter über die drei Läufe, dazu `vergleiche_laeufe` (T7).
- [ ] **Schritt 3:** Ergebnisnotiz schreiben:
  - Tabelle T1, T3, T4, T5, T7, T12, T13, T15, Hinweise gefunden/Soll.
  - K.-o.: T1 = 0 und T15 = 0 über alle Läufe.
  - Grenzen offen nennen:
    - kein PDF und kein Bild, nur Text
    - kein Betriebs-Stack (Power Automate) getestet
    - Zeitersparnis nicht gemessen; die Schwelle 27–32 % misst erst der Pilot
    - Testdaten und Bauender sind beide Claude, nur das Lesemodell ist unabhängig
- [ ] **Schritt 4:** Prüfer und Persona Blanco auf die Ergebnisnotiz ansetzen (Projektmanager). Commit `docs: Ergebnis PoC Laborwerte-Workflow`.

---

## Nicht in diesem Plan

- **B6 Fotos:** nur Konzept. Bilder in der Word-Aktion von Power Automate sind nicht recherchiert.
- **Recherche zum Betriebs-Stack:**
  - EU-Verarbeitung des KI-Bausteins
  - Preis des KI-Guthabens
  - Zugriff eines Cloud-Flows auf den Dateiserver
- **Neue Vergleichsseite.**

Diese Punkte stehen offen in [[Oles Lösungsansatz]] §5.
