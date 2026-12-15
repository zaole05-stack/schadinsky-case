---
typ: konzept
tags: [schnittstelle, json, n8n, grenzwerte, flo, carlo, elouan, jassin, entwurf]
stand: 2026-12-10
bezug: "[[Bauplan Grenzwert-Pfad]] · [[Regelwerke und Szenarien Grenzwerte]]"
---

# JSON-Schnittstelle Grenzwert-Pfad (für Flo, Carlo)

**Wozu:** Damit beim Zusammenbauen der Workflows nichts kollidiert. Alles geht als JSON hinein und als JSON heraus. Ein Item ist eine Messung, wie heute in Flos Workflow. Die bisherigen Felder bleiben unverändert, es kommen nur Felder dazu.

Stand in n8n (10.12.2026): **ein Workflow** „Jassin – Grenzwerte ermitteln und vergleichen“ und drei Datentabellen. Der Workflow ist in fünf beschriftete Abschnitte gegliedert. Er hat drei Eingänge:

| Eingang | Wer | Abschnitt | Zweck |
|---|---|---|---|
| *Aufruf aus Flos Workflow* (Execute Workflow) | Flo | 1–3 | Grenzwerte, Fallregeln, Klärungsfragen, Warnsignale, POP, bei Bedarf Recherche-Agent |
| Formular *PL meldet Korrektur* | Projektleitung | 4 | Korrektur der PL als Kandidat speichern |
| Formular *Blanco öffnet das Formular* | Blanco | 5 | Kandidaten bestätigen → gelernte Regeln |

> [!note] Änderung 15.12.2026: Korrekturen kommen nicht mehr von Elouan
> Elouan macht seit 12.12. die Kostenrechnung, eine UI für Korrekturen gibt es nicht (Rückfrage bei Elouan, 15.12.). Deshalb meldet die PL ihre Korrektur jetzt selbst in einem n8n-Formular und sieht die Antwort auf der Abschlussseite. Neue Kandidaten (Korrektur, Agent-Vorschlag, kein Grenzwert) meldet der Workflow **per Mail an Blanco** mit Link zu seinem Formular. Der Mail-Knoten ist ausgeschaltet, bis ein Gmail-Konto verbunden und Blancos Adresse eingetragen ist.
> Nur in der Test-Version gibt es noch das Feld `aktion: "korrektur"` am Eingang, damit die Testfälle laufen.

Flo muss nichts ändern: Messungen werden bewertet.

| Datentabelle | Inhalt |
|---|---|
| `gw_regeln` | gelernte und neue Regeln (ersetzen oder ergänzen die eingebaute Regeltabelle, gleiche `regel_id` ersetzt) |
| `gw_kandidaten` | Korrekturen der PL, Agent-Vorschläge, fehlende Grenzwerte, Status offen / bestaetigt / projekt / verworfen |
| `gw_faelle` | schon gesehene Fall-Kombinationen (für das Warnsignal `FALL_NEU`) |

## 1 Eingang (von Flo, je Messung ein Item)

| Feld | Pflicht | Beispiel | Hinweis |
|---|---|---|---|
| `probe`, `parameter`, `ergebnis_roh`, `einheit`, `Material`, `Bauteil`, `Raum`, `Notiz`, `seite` | ja (wie heute) | `"PAK (EPA 16)"`, `"4.800"` | `Notiz` wird nach Warn-Stichwörtern durchsucht |
| `objekt_adresse` oder `bundesland` | ja | `"Lindenhofweg 12, Berlin"` / `"BE"` | |
| `projekt_id` | **neu, ja** | `"123456"` | auch `auftrag_id` oder `case_id` werden gelesen. Nötig für Korrekturen und die Lernschleife |
| `merkmale` | **neu, optional** | siehe unten | Objekt je Projekt, an jede Messung gehängt. Fehlende Felder = unbekannt |
| `zweck`, `bezug`, `flaechennutzung`, `analyse_datum` | optional | `"abfall"`, `"TS"`, `"2026-11-03"` | |

**`merkmale`** (alle optional; leer, `null` oder `"unbekannt"` = unbekannt):

| Schlüssel | Typ | Werte |
|---|---|---|
| `baubeginn_vor_1993` | ja_nein | `"ja"` / `"nein"` |
| `massnahme` | auswahl | `abbruch`, `sanierung`, `umbau`, `neubau` |
| `vornutzung` | mehrfach (Liste) | `keine`, `tankstelle`, `kfz_werkstatt`, `industrie_gewerbe_wgk2`, `militaer`, `bahn`, `landwirtschaft`, `brand`, `havarie`, `altlast` |
| `asbest_erkundung` | auswahl | `ja_geordnet`, `nein`, `asbestsaniert` |
| `sichtbare_asbestteile` | ja_nein | |
| `zielanlage_land` | auswahl | `BE`, `BB`, `anderes`, `unbekannt` |
| `entsorgungsweg` | auswahl | `deponie`, `recycling`, `einbau`, `verfuellung`, `verbrennung`, `unbekannt` |
| `einbauort_wasserschutzgebiet` | ja_nein | |
| `menge_m3` | zahl | `8` |
| `bauwerksart` | auswahl | `gebaeude`, `strasse`, `bruecke_ingenieurbau`, `gleis` |
| `strasse_hohe_last` | ja_nein | |
| `nutzung` | auswahl | `wohnen`, `kita_schule`, `buero_gewerbe`, `industrie`, `sonstiges` |
| `entsorgung_datum` | datum | `"2027-03-01"` (Stichtag für Werte mit Datum, sonst heute) |

```json
{ "projekt_id": "123456", "probe": "P-02", "parameter": "Asbest", "ergebnis_roh": "Spuren", "einheit": "–",
  "Material": "Fliesenkleber", "Bauteil": "Wand", "Raum": "1.02", "Notiz": "", "objekt_adresse": "Lindenhofweg 12, Berlin",
  "merkmale": { "baubeginn_vor_1993": "ja", "vornutzung": ["keine"], "massnahme": "abbruch" } }
```

## 2 Ausgang (an Prüfung 2, Elouans Klärungsliste, Carlos Gutachten)

Alle Eingangsfelder bleiben, dazu kommen:

| Feld | Typ | Inhalt |
|---|---|---|
| `Grenzwert`, `Einheit`, `bewertung` | wie bisher | `bewertung`: `Befund` / `Kein Befund` / `Prüfung erforderlich` |
| `grenzwert_bezug`, `grenzwert_quelle`, `grenzwert_stand`, `grenzwert_status`, `grenzwert_hinweis`, `grenzwerte_angewendet`, `grenzwert_fall`, `grenzwert_vorschlag` | wie bisher | siehe [[Bauplan Grenzwert-Pfad]] |
| `projekt_id` | Text | durchgereicht |
| `grenzwert_stichtag` | Datum | Datum, für das die Werte gelten |
| `grenzwert_klaerung` | Liste | **Fragen an die PL** (→ Elouans Klärungsliste). Gleiche `frage_id` in mehreren Messungen = **eine** Frage |
| `grenzwert_merkmale_fehlend` | Liste | nur die Merkmal-Schlüssel, z. B. `["vornutzung"]` |
| `grenzwert_fallregeln` | Liste | angewendete Fallregeln: `id`, `fall`, `titel`, `haerte`, `wirkung`, `quelle`, `bestaetigt` |
| `grenzwert_warnungen` | Liste | `code` (`STICHWORT`, `KNAPP_AN_SCHWELLE`, `STUFE_WECHSELT`, `ANALYSE_ALT`, `FALL_NEU`), `fall`, `text`. Ändern die Bewertung nicht |
| `grenzwert_zusatz` | Liste | weitere Zwecke, heute POP: `zweck`, `regel`, `ergebnis`, `grenzwert`, `wirkung`, `quelle`. Ändert die Bewertung nicht |

**Klärungsfrage:**
```json
{ "frage_id": "merkmal:vornutzung", "merkmal": "vornutzung",
  "frage": "Gab es auf dem Grundstück oder im Gebäude eine dieser Vornutzungen? (mehrere möglich)",
  "typ": "mehrfach", "optionen": ["keine", "tankstelle", "…"],
  "grund": "F06 Vornutzung mit wassergefährdenden Stoffen (Fall H1, VH 2022 Anl. III Tab. 2 Nr. 149, 163)" }
```

**Rückweg „Angaben ergänzt“:** Elouans UI schreibt die Antwort ins Projekt (`merkmale.vornutzung = ["keine"]`), Flo hängt `merkmale` wieder an die Messungen, der Grenzwert-Pfad läuft neu.

**Regel für alle:** `Prüfung erforderlich` mit `grenzwert_klaerung` heißt: Mit der Antwort entscheidet sich das Ergebnis. Nie als „Kein Befund“ ins Gutachten übernehmen.

## 3 Korrektur (Formular „PL meldet Korrektur“)

Die PL füllt im Formular aus: Name, Projektnummer, Probe, Parameter, Material, Messwert, Einheit, Bundesland, Materialklasse, Bewertung im Entwurf, richtige Bewertung, Begründung, „Gilt für“ (nur dieses Projekt / allgemein), optional neuer Grenzwert mit Fundstelle. Der Knoten *Formular in Korrektur umwandeln* macht daraus dieses JSON:

| Feld | Pflicht | Inhalt |
|---|---|---|
| `aktion` | ja | `"korrektur"` |
| `projekt_id` | ja | |
| `person` | ja | wer korrigiert |
| `messung` | ja | das Ausgabe-Item des Grenzwert-Pfads, unverändert |
| `bewertung_neu` | ja | `Befund` / `Kein Befund` / `Prüfung erforderlich` |
| `grund` | ja | mindestens 10 Zeichen |
| `geltung` | ja | `projekt` (nur dieses Projekt) oder `allgemein` (Vorschlag) |
| `quelle` | ja bei neuem Wert | Fundstelle oder `"Erfahrung"` |
| `grenzwert_neu`, `einheit_neu`, `bezug_neu` | optional | nur mit Fundstelle |
| `merkmale_relevant` | optional | Merkmale, die für die Regel zählen, z. B. `["vornutzung"]` |

**Antwort an die PL** (Abschlussseite im Formular): „Korrektur gespeichert … liegt jetzt bei Herrn Blanco“ oder „Nicht gespeichert“ mit der Liste, was fehlt.

## 4 Was aus einer Korrektur wird

1. Kandidat in `gw_kandidaten` (Status `offen`).
2. Blanco sieht höchstens 10 Kandidaten im Formular, gleiche Korrekturen zusammengefasst und nach Häufigkeit geordnet.
3. **bestätigen** oder **nur für dieses Projekt** → Regel in `gw_regeln`:
   - Korrektur → Fallregel **H5 (Erfahrung)**. Sie hebt höchstens auf `Prüfung erforderlich`, senkt nie und gibt den Grund als Hinweis aus.
   - Agent-Vorschlag → Grenzwertregel mit Fundstelle. Ist der Parameter neu, wird er gleich mit angelegt. Beim nächsten Mal braucht es dann keinen Agenten mehr.
4. Der nächste Lauf des Grenzwert-Pfads lädt `gw_regeln` und wendet sie an.

## 5 Getestet (10.12.2026, n8n)

- Testlauf Grenzwert-Pfad: 38 von 38 bestanden (25 alte, 12 neue für Merkmale, Fallregeln, Klärung, Warnsignale, POP, 1 Lernschleife).
- Zusammengelegter Workflow (5 Abschnitte): 37 von 37 ohne gelernte Regel, 38 von 38 mit gelernter Regel.
- Lernschleife durchgängig über den Eingang: Korrektur → Kandidat → Bestätigung (Testlauf) → Regel `E-…` → nächster Lauf setzt „Prüfung erforderlich“ mit Hinweis `ERFAHRUNG`. Testdaten danach gelöscht.
- Echter Aufruf (wie aus Flos Workflow) mit 3 Messungen ohne Merkmale: Klärungsfragen, POP-Zusatz und Warnsignale stehen im JSON, Fall-Signaturen werden gespeichert.
- **Nicht getestet:** Formular in der Blanco-Ansicht (nur der Testweg), Einbau in Flos F00-Kopie (GitHub-Zugang fehlt).
