---
typ: konzept
tags: [arbeitsplatz, jassin, poc, grenzwerte, n8n, berlin, schule, variante, datenvertrag, flo, entwurf]
besitzer: Jassin
stand: 2026-12-10
status: entwurf, ungeprüft
bezug: "[[Bauplan Grenzwert-Pfad]] · [[JSON-Schnittstelle Grenzwert-Pfad]] · [[Datenvertrag Team-PoC]] · [[Feedback Prof 10.12.]]"
---

# Variante Berlin Schule (Exkurs)

> [!warning] Entwurf, ungeprüft
> Eigene Variante neben dem Hauptworkflow, der unverändert bleibt. Werte stammen aus [[Grenzwerte Berlin Brandenburg – Entscheidungslogik]] und [[Abweichungsfälle Grenzwerte]]. Testdaten sind erfunden (F00 von Ole/Flo).

**Kurz gesagt**
1. In n8n gibt es jetzt zwei Grenzwert-Workflows: **„Jassin – Grenzwerte ermitteln und vergleichen“** (alle Fälle, BE/BB) und die Kopie **„Jassin – Grenzwerte Berlin Schule“** (nur Berlin, nur Schulgebäude).
2. Die Variante nimmt Flos JSON nach dem [[Datenvertrag Team-PoC]] an (`wert_roh`, `material`, `zweck`, `probenart` …). Alte Feldnamen gehen weiter.
3. Für Schulen kommen 14 Fälle dazu: Raumluft (PCB, PCP), Hausstaub (Schule 100, mit Kleinkindern 10 mg BaP/kg), Asbest-Richtlinie, Schulhof-Boden, Berliner Mengenschwellen, Vorgaben des Schulträgers, widersprüchliche Parallelproben.
4. Gekoppelt mit Flos F00-Workflow (Grundschule am Lindenhof): läuft durch. Ohne Projektangaben entstehen **drei Fragen an die PL**. Mit Antworten sind 7 von 9 Messungen eindeutig. Das Paar P-031/P-032 bleibt zur Klärung, weil sich die Parallelproben widersprechen.
5. Was Flo noch ändern muss, steht in Abschnitt 4.

## 1 Was in der Variante fest ist

| Festgelegt | Wert | Grund |
|---|---|---|
| Bundesland | nur `BE`. Brandenburger Adresse → `Prüfung erforderlich`, Hinweis „gilt nur für Berlin“ | Prof 10.12. ([[Feedback Prof 10.12.]]) |
| `nutzung` | Schule (`kita_schule`) | Variante. Liefert Flo etwas anderes, gibt es die Warnung `VARIANTE` |
| `bauwerksart` | Gebäude | Variante |
| `zielanlage_land` | BE | Annahme: Entsorgung in Berlin. Brandenburger Anlagen sind nicht abgebildet |
| Brandenburg-Fallregeln | entfernt (F02, F03, F13, F14) | gelten nur über den BB-Erlass zu LAGA M 23 |
| F16 (Parkett) | ersetzt durch S06 | Schule und Kita getrennt |

## 2 Alle Möglichkeiten im Schulfall

| Nr. | Fall | Wirkung | Merkmal (Frage an PL) | Quelle | Test |
|---|---|---|---|---|---|
| S01 | Schwach gebundener Asbest (Leichtbauplatte, Spritzasbest, Baufatherm, Sokalit, Neptunit) in genutzter Schule | Hinweis: Dringlichkeit nach Formblatt, Raumnutzung Kinder/Jugendliche = 25 Punkte | `gebaeude_in_nutzung` | VV TB Bln Anhang 16 (Q16) | S13, S14 |
| S03 | PCB im Material, Schule genutzt | Hinweis: Raumluft messen | `gebaeude_in_nutzung` | VV TB Bln Anl. A 3.2/1 (Q16) | S06 |
| S04 | PCB-Befund bei Abbruch, Umbau, Sanierung | Hinweis: vorher getrennt ausbauen | `massnahme` | Q16 | – |
| S05 | PCP im Holz über 50 mg/kg, Schule genutzt | Hinweis: Raumluft messen | `gebaeude_in_nutzung` | PCP-Richtlinie (Q16, Q19) | S25 |
| S06 | Teer-Parkettkleber, Schule genutzt | Hinweis: Hausstaub auf BaP prüfen | `gebaeude_in_nutzung` | PAK-Hinweise (Q26), Empfehlung H4 | S04 |
| SI01/SI02 | **Hausstaub BaP** | Wert: **100 mg/kg** (Schule), **10 mg/kg**, wenn Kleinkinder regelmäßig dort sind. Unbekannt und Ergebnis hängt daran → `Prüfung erforderlich` + Frage | `kleinkinder_regelmaessig` | PAK-Hinweise 3a/3b (Q26), H4 | S21–S24 |
| SI03/SI04 | **Raumluft PCB gesamt** | Wert: 300 ng/m³ (mittelfristig sanieren), 3.000 ng/m³ (unverzüglich; Berlin unabhängig von der Aufenthaltsdauer) | – | Q16 | S15–S17 |
| SI05 | Raumluft PCB 118 | Wert: 10 ng/m³ | – | Q16 | S20 |
| SI06 | **Raumluft PCP** | Wert: 1 µg/m³ Jahresmittel, Hinweis Einzelmessung | – | Q16, Q19 | S18, S19 |
| SA01 | PCP im Material (Abfall) | Wert: 2.500 mg/kg OS (HP 14). Vom Recherche-Agenten mit Zitat gefunden, **von Hand nachlesen** | – | VH 2022 Tab. 1 (Q1) | S25 |
| S11 | Boden Schulhof | Prüfwert je Flächennutzung, Schulhof in der Regel Kinderspielfläche [Annahme] | `flaechennutzung_boden` | BBodSchV (Q21) | S26, S27 |
| S12/S13 | Über 20 t gefährlich / über 500 m³ nicht gefährlich | Hinweis: Ingenieurbüro vorab, Einzelentsorgungsnachweis | `menge_t`, `menge_m3` | Merkblatt 4 und 2 (Q2) | S28 |
| S14 | Eigene Vorgaben des Schulträgers | Hinweis: anwenden und als Korrektur erfassen | `vorgaben_schultraeger` | [abgeleitet], nicht recherchiert | S31 |
| H | Parallelproben Asbest widersprechen sich | `Prüfung erforderlich`, `status = klaerung`, Grund „Parallelprobe widersprüchlich“ | – | Datenvertrag H, BL 1B 3.5a | S02, S03 |
| H | Asbest-Schreibweisen („positiv – Aktinolit“, „n. n. – geprüft“, Zeilenumbruch) | werden richtig gelesen. Gilt jetzt auch im Hauptworkflow | – | Datenvertrag H | S10–S12 |

**Nicht abgebildet:** Asbest in der Raumluft (Fasern/m³, Erfolgskontrolle < 500 F/m³), PCB6 in der Raumluft (nur PCB gesamt), die Punktzahl des Asbest-Formblatts selbst, UBA-Richtwerte RW I/II je Stoff.

## 3 Testergebnis (10.12.2026, n8n)

| Lauf | Ergebnis |
|---|---|
| Testlauf Variante (31 Fälle, F00 + Schulfälle) | **31 von 31** |
| Testlauf Hauptworkflow nach den Änderungen am Kern | **37 von 37** (Fall 60 ohne gelernte Regel übersprungen) |
| Flos F00 → Variante, ohne Projektangaben | läuft durch. 1 Befund, 8 × `Prüfung erforderlich`. Drei Fragen: Vornutzung, Schule genutzt?, Vorgaben des Schulträgers |
| Gleiche JSON mit Antworten (`vornutzung: keine`, `gebaeude_in_nutzung: ja`, `vorgaben_schultraeger: nein`) | 6 × Kein Befund, 1 × Befund (P-034 PCB 86 mg/kg + Hinweis Raumluft), 2 × Klärung (P-031/P-032 widersprüchlich). Hinweis Hausstaub bei P-033 |

## 4 Kopplung mit Flo: was auffällt

Getestet mit der Kopie **„Schadinsky – F00 – Berlin Schule (Jassin)“**. Sie entspricht Flos F00-Workflow, nur lesen Code-Knoten die F00-Dateien statt GitHub, und der Grenzwert-Knoten ruft die Variante auf. Flos Original ist unverändert.

| Punkt | Heute bei Flo | Folge | Vorschlag |
|---|---|---|---|
| `merkmale` fehlt | nicht geliefert | Fast jede Messung `Prüfung erforderlich`, drei Fragen je Projekt | Flo hängt `merkmale` je Projekt an (aus bauAV oder Klärungsliste) |
| Feldnamen | alte Namen (`ergebnis_roh`, `Material`, `Probe` doppelt), `zweck: abfall` | Variante übersetzt beides | nach Datenvertrag umstellen, eilt nicht |
| Zusammenfassung je Probe | übernimmt nur `bewertung` und `Grenzwert` (`testgrenzwert`) | **Klärungsfragen, Hinweise, Warnungen, Quelle und Status gehen verloren**, bevor Carlo und Elouan sie sehen | `grenzwert_quelle`, `grenzwert_hinweis`, `grenzwert_klaerung`, `grenzwert_warnungen`, `status`, `klaerung_grund` durchreichen (Datenvertrag E/F) |
| Berichtsentwurf | Quelle „Regeltabelle BE/BB“ | Text passt nicht zur Variante | Quelle aus `grenzwert_quelle` nehmen |
| `Parallelprobe zu`, `Notiz` | kommen an | gut | – |

## 5 Wie gebaut

- `PoC/regeln/variante_berlin_schule.json`: alles, was die Variante anders macht (Länder, feste Merkmale, Regeln, Fallregeln, Fragen, Quellen).
- `python bauen.py --variante berlin_schule` baut daraus „Jassin – Grenzwerte Berlin Schule.json“. Gleicher Kern, gleiche Lernschleife und gleiche Datentabellen wie der Hauptworkflow.
- Neu im Workflow: „Flos JSON übersetzen (Datenvertrag)“ hinter dem Eingang. Die Ausgabe ergänzt `grenzwert`, `grenzwert_einheit`, `status`, `klaerung_grund` (Datenvertrag E/F).
- Neu im gemeinsamen Kern: Raumluft-Einheiten (ng/m³, µg/m³), Regeln mit Merkmal-Bedingung, Bedingungen `zweck` und `wert_ueber`, Hinweis-Regeln dürfen fragen, Länder aus der Regeltabelle, robuste Asbest-Texte, POP nicht für Raumluft und Boden.

## 6 Offene Punkte

1. **Team-Entscheidung #29:** Der PoC bewertet nur Asbest. Die Variante zeigt, was im Schulfall alles dazukommt, und gehört deshalb eher in den Ausblick.
2. SA01 (PCP 2.500 mg/kg) von Hand in VH 2022 Tab. 1 nachlesen.
3. „Schulhof = Kinderspielfläche“ ist eine Annahme. Die PL bestätigt sie je Projekt.
4. Vorgaben der Schulträger (Bezirksämter) sind nicht recherchiert.
5. Lokales Repo ist 9 Commits hinter GitHub. Den Datenvertrag habe ich von `origin/main` gelesen, nicht gemergt.
