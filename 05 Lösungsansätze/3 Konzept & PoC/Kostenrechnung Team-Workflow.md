---
typ: business-case
tags: [kosten, business-case, poc, eu-hosting]
stand: 2026-12-14
status: Entwurf, nach Prüfung 14.12. nachgebessert (Prüfprotokoll S1, M1–M5, L1–L5)
---

# Kostenrechnung Team-Workflow (nur EU-Hosting)

Rechenblatt: `Kostenrechnung Team-Workflow.xlsx` (gleicher Ordner). Alle Zahlen sind dort Formeln. Blaue Zellen sind Annahmen und lassen sich ändern. Die Datei wird erst beim Öffnen in Excel berechnet.

Bezug: Auftragsschritt 3 (PoC betriebswirtschaftlich prüfen). Regel: [[Entscheidungslog]] #30, nur EU-gehostete Varianten. Preise: [[Recherche Preise je Modell (EU-Hosting)]], Kurs 1 € = 1,082 $ (EZB 11.12., Q33). Payback-Regeln: [[Annahmen & Basiswerte]] §7.1, §8. Prüfung: [[Prüfprotokoll]] 14.12.

## Kernaussage

**Die Software- und Modellkosten des Team-Workflows sind klein: rund 25–49 € im Monat, 300–590 € im Jahr (E aus A).** Das sind 2,8–4,9 % der laufenden Kosten L. Der Rest von L sind interne Kontrolle und Pflege, externe Betreuung und Schulung (CFO 1B 3.4b–d, CFO 2B 1.4).

**Ob sich der Workflow trägt, entscheiden die Abdeckung k und die gemessene Ersparnis Z_A, nicht die Modellpreise.** Beide misst erst der Pilot. Bei der CFO-Hürde von 30 % hält der ungünstige Fall die 18 Monate auch mit den günstigeren Tools nicht.

**Robust:** Selbst mit 10-mal so vielen Token wie im Fall hoch lägen die Kosten bei rund 270 €/Monat. Das ist gut ein Viertel des Kostendachs (E).

## Was gerechnet ist

| Schritt | KI-Aufruf | Grundlage |
|---|---|---|
| Ole: Labor-Eingang | KI liest Bericht, Mistral OCR für jedes PDF, KI bewertet Problemfälle, KI erklärt Fehler | Flow „Labor-Eingang (Ole) v2“. Er läuft für **jede** Labormail, auch für Projekte außerhalb der 320 Standardberichte (Faktor 1 / 1,5 / 3, A) |
| Flo: bauAV, mobiplan, Prüfung 1 | keiner | Kein KI-Aufruf bekannt, 0 € |
| Jassin: Grenzwerte | Recherche-Agent nur bei fehlendem Tabellenwert | Flow „Jassin – Grenzwerte Berlin Schule1“. Im EU-Ergebnis **ohne Websuche**, siehe offene Punkte |
| Carlo: Klärfall-Agent (S50) | nur, wenn sich Parallelproben widersprechen (10 / 30 / 50 % der Gutachten, A) | `Schadisnky_S50.json` (Stand 08.12.) |
| Carlo: Word-Entwurf | ein Modellaufruf je Gutachten | **kein Flow vorhanden**, reine Annahme |

Modell überall Mistral Large 4 über `api.eu.mistral.ai`. Plattform: n8n Cloud Starter in Frankfurt.

## Ergebnis

| | niedrig | mittel | hoch |
|---|---|---|---|
| Token je Gutachten (Eingabe / Ausgabe) | 27.500 / 6.200 | 124.200 / 23.800 | 698.500 / 117.100 |
| Modell + OCR je Gutachten | 0,04 € | 0,18 € | 0,93 € |
| n8n-Ausführungen pro Monat | 160 | 320 | 667 |
| n8n Cloud Starter (reicht bis 2.500) | 24 € | 24 € | 24 € |
| **Tool-Kosten pro Monat** | **25 €** | **29 €** | **49 €** |
| **pro Jahr** | **301 €** | **347 €** | **586 €** |
| Anteil am Kostendach 1.000 €/Monat (CFO 1C 1.1) | 2,5 % | 2,9 % | 4,9 % |
| im Pilot (3 / 6 / 6 Monate) | 75 € | 173 € | 293 € |

Alle Werte E aus A. Nur die 320 Gutachten im Jahr sind genannt (G, CFO 1B 3.1).

**Fixkosten dominieren:** n8n macht 49–96 % der Tool-Kosten aus. Starter reicht bis rund 94 Ausführungen je Gutachten (2.500 ÷ 26,7).

## Wirkung auf L und Payback

| | günstig | ungünstig | ungünstig ohne Schulung | Ausblick: Claude EU + Datenbank |
|---|---|---|---|---|
| L bisher (§7.2: Stack A / C / A / C) | 11.310 € | 22.062,50 € | 12.922,50 € | 22.062,50 € |
| L neu | 10.591 € | 17.068 € | 12.068 € | 17.964 € |
| Unterschied | −719 € | −4.994 € | −854 € | −4.098 € |
| Tool-Anteil an L neu | 2,8 % | 3,4 % | 4,9 % | 8,2 % |

Die Spalte „Ausblick“ ist das ungünstigste EU-Ende. Sie nimmt Claude Sonnet 5 über Vertex EU statt Mistral und eine Datenbank für die Ablage mit 25 €/Monat an (A). Diese Spalte gehört nicht zum Ergebnis, zeigt aber den Spielraum.

**Payback in Monaten** (Regeln §7.1 / §8.3), Auswahl:

| k | Z_A | günstig bisher → neu | ungünstig bisher → neu | ungünstig o. S. bisher → neu | Ausblick |
|---|---|---|---|---|---|
| 0,5 | 30 % | 32,8 → 30,1 | kein → kein | 102,7 → 77,5 | kein |
| 0,5 | 50 % | 12,6 → 12,2 | 70,0 → 30,5 | 20,8 → 19,5 | 33,9 |
| 0,5 | 70 % | 7,8 → 7,6 | 19,0 → **14,0** | 11,6 → 11,1 | 14,7 |
| 0,6 | 70 % | 6,2 → 6,1 | 12,6 → **10,2** | 8,8 → 8,6 | 10,6 |
| 0,7 | 30 % | 16,7 → 16,0 | kein → 57,4 | 30,5 → 27,8 | 70,9 |
| 0,7 | 50 % | 7,8 → 7,6 | 19,0 → **14,0** | 11,6 → 11,1 | 14,7 |
| 1 (V) | 30 % | 9,6 → 9,4 | 29,9 → 19,2 | 14,9 → 14,2 | 20,5 |

**Ab welchem k sich der Betrieb von Monat 1 an selbst trägt** (Nettonutzen ≥ 0, CFO 2B 1.4), bei Z_A = 30 %:

| | günstig | ungünstig | ungünstig o. S. | Ausblick |
|---|---|---|---|---|
| L bisher | 0,29 | 0,71 | 0,42 | 0,71 |
| L neu | 0,27 | **0,55** | 0,39 | 0,58 |

**Lesart:**
- **Der günstige Fall ändert sich kaum.** Wo er unter 18 Monaten liegt, verschiebt er sich um weniger als 1 Monat.
- **Der ungünstige Fall wird besser**, weil dort bisher der teure Stack C (465 €/Monat) stand. Er bleibt aber deutlich schlechter als „ohne Schulung“, zum Beispiel 30,5 gegen 19,5 Monate bei k = 0,5 / 50 %. Den Abstand machen die 5.000 € Schulung.
- **Diese Urteile ändern sich:**
  - **Kostendeckung ab Monat 1 im ungünstigen Fall:** bisher erst ab k ≥ 0,71, also nicht in der Spanne 0,125–0,7. Jetzt ab k ≥ 0,55, also **in** der Spanne.
  - **18 Monate im ungünstigen Fall:** k = 0,5 / 70 % und k = 0,7 / 50 % kommen jetzt mit 14,0 Monaten darunter.
  - **12 Monate:** k = 0,6 / 70 % liegt jetzt mit 10,2 Monaten darunter.
  - Auch in der Ausblick-Spalte halten diese Fälle (14,7 / 14,7 / 10,6 Monate).
- **Diese Urteile bleiben:** Bei Z_A = 30 % hält Szenario A im ungünstigen Fall weder 12 noch 18 Monate, solange k ≤ 0,7. Auch die 400-h-Schwellen bleiben, denn sie hängen nicht von den Kosten ab.
- **Probe:** Die Spalten „bisher“ ergeben genau §7.2, §8.3 und §8.4. Das sind 11.310 / 22.062,50 / 12.922,50 €, 12,6 / 70,0 / 20,8 Monate und die Kostendeckung ab k ≥ 0,29 / 0,71 / 0,42.

## Ausblick: andere Modelle (nicht im Ergebnis, Log #30)

| Variante | €/Monat (niedrig / mittel / hoch) | zulässig für echte Daten? |
|---|---|---|
| Claude Sonnet 5 über Vertex AI EU statt Mistral | 27 / 38 / 98 | ja (EU) |
| dazu eine Datenbank für die Ablage | 52 / 63 / 123 | ja (EU), Anbieter offen |
| Teststand heute: Claude direkt, Gemini AI Studio, Tavily | 27 / 37 / 85 | **nein**, US-Hosting (GF 1B 3.4b) |

Bei Claude ist das PDF-Lesen als Text-Token gerechnet. Liest Claude PDFs als Bild, wird es teurer. Auch die EU-Variante mit Claude bleibt unter 10 % des Kostendachs. Das Modell kann also nach Qualität gewählt werden, nicht nach Preis.

## Was angenommen ist (nicht gemessen)

Alle Mengen außer den 320 Gutachten sind Annahmen (A), siehe Blatt „Annahmen“. Großen Einfluss haben (gelb markiert, im Pilot zu messen):
- Laborberichte je Gutachten (1 / 2 / 3), Seiten je Laborbericht (3 / 4 / 5) und Laborberichte aus anderen Projekten (Faktor 1 / 1,5 / 3)
- Anteil der Laborberichte als PDF, alle laufen durch die OCR (70 / 90 / 100 %)
- Lücken je Gutachten für Jassins Agent (0 / 1 / 3)
- Anteil der Gutachten mit widersprüchlichen Parallelproben (10 / 30 / 50 %)
- Token für Carlos Word-Entwurf: Dafür gibt es keinen Flow
- n8n-Ausführungen je Gutachten (6 / 12 / 25)

Nicht abgebildet:
- `autoFix`-Wiederholungen von Ausgabe-Parsern
- Bild-Token beim PDF-Lesen durch Claude (nur im Ausblick relevant)

Für die Messung im Pilot: In n8n bei jedem Modellaufruf `usage` (Token) und die Ausführungen protokollieren. Das ist die Grundlage, die die CFO verlangt (CFO 1A 1.4, CFO 2B 1.2).

## Offene Punkte

- **Im EU-Ergebnis steckt kaum noch ein Agent** (Prüffrage 2).
  - Ohne Websuche ist Jassins Schritt ein einzelner Modellaufruf.
  - Carlos Klärfall-Agent ist der einzige echte Agent, und er läuft nur bei widersprüchlichen Parallelproben.
  - Die Rechnung ist trotzdem eher zu hoch, weil Jassins Token weiter mit Suchtreffern angesetzt sind.
  - Das Team muss entscheiden: Tavily EU anfragen, die Websuche begründet ausnehmen oder sie weglassen. Für die Ausnahme spricht: Im Code geprüft gehen nur Parameter, Material, Materialklasse und Bundesland hinaus, keine Projektdaten.
- **Festes Kostendach (CFO 1C 1.1):** Die CFO sagt: „Nutzungsabhängige Preise ohne Obergrenze unterschreibe ich nicht.“
  - n8n Starter ist gedeckelt (Q26).
  - **Mistral lässt sich laut Herstellerangabe hart deckeln** (Stufe C, geprüft 14.12.):
    - **Ausgabelimit** für Organisation, Workspace, Nutzer oder einzelnen API-Key, Zeitraum frei wählbar (z. B. Kalendermonat). Ist es erreicht, schlagen Anfragen mit HTTP 402 fehl, bis das Limit zurückgesetzt oder erhöht wird. Eine reine Warnung ohne Stopp gibt es nicht. E-Mail bei 90 % und 100 %. Setzen darf nur die Rolle Admin. [M1]
    - **Prepaid-Guthaben** ist für Pay-as-you-go Pflicht. Ohne automatisches Aufladen ist es eine zweite Obergrenze. Es kann aber „slightly below zero“ gehen, weil die Abrechnung kurz nachläuft. [M2]
    - **Vorschlag:** ein eigener Workspace bzw. API-Key für den Workflow mit Monatslimit, z. B. 50 € (rund das Doppelte des Falls hoch, 24,80 €/Monat für Modell und OCR), dazu Guthaben ohne automatisches Aufladen. Dann gilt höchstens: 24 € n8n + 50 € Mistral.
    - **Nicht dokumentiert, im PoC testen:** ob das Limit auch für `api.eu.mistral.ai` greift. Die Abrechnung läuft laut Mistral nicht regional („does not make the Mistral control plane regional“). Das spricht dafür, ist aber kein Beleg. [M3] Offen ist auch, wie weit gleichzeitige Anfragen das Limit überschreiten können.
    - **Folge für den Workflow:** Bei 402 bricht jeder KI-Schritt ab, auch Oles „KI erklärt Fehler“. Der Flow braucht dafür einen Weg ohne KI: Meldung an die Sammeladresse, Bearbeitung von Hand.
    - Quellen (Mistral AI 2026, Herstellerangabe, Stufe C, ohne Datum, Abruf 14.12.2026): [M1] https://docs.mistral.ai/admin/billing-usage/limits.md und https://docs.mistral.ai/admin/workspaces/usage-limits.md · [M2] https://docs.mistral.ai/admin/billing-usage/billing.md · [M3] https://docs.mistral.ai/inference/regional-inference
- **EU-Bedingungen:**
  - Der Mistral-EU-Endpunkt umfasst auch EFTA-Rechenzentren.
  - Mistral trainiert nur dann nicht mit den Daten, wenn man widerspricht (Opt-out). Gefordert ist „kein Training“ (GF 1B 3.4a).
  - Für Mistral und n8n braucht es je einen AV-Vertrag. Die Prüfung durch den Datenschutzberater (600–900 €, GF 1B 3.5) steckt schon im Pilotbudget (§8.4) und wird hier nicht doppelt gezählt.
- **Technik ungetestet:**
  - Den EU-Endpunkt erreicht man in n8n vermutlich nur über einen HTTP-Request-Knoten (Preis-Recherche §2.4).
  - Ob die OCR auf dem EU-Endpunkt verfügbar ist, ist offen.
- **Nicht gerechnet:**
  - Arbeitszeit für den Umbau auf EU-Endpunkte (intern oder extern)
  - Zeit von Blanco und PL im PoC (Lücke, §8.4)
  - eine Datenbank für Flos Ablage (nur im Ausblick mit 25 €/Monat)
- **§8.4 nicht nachgezogen:** Die Lizenzen im Pilot (bisher 255–720 €) und der Restposten „Einrichtung und Beratung extern“ stehen dort noch mit Stack A. Neu wären 75–293 €. Die Einführungskosten I ändern sich nicht, weil der Posten im Budget von ≤ 10.000 € steckt.
