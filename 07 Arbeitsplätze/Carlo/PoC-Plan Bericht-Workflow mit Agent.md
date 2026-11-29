---
typ: konzept
status: entwurf
stand: 2026-11-28
tags: [phase-3, poc, plan, workflow, agent]
---

# PoC-Plan: Bericht-Workflow mit Agent für Klärfälle

Option 1 (S50) aus [[Schwachstellen]]. Ziel: ein Workflow, ein eng begrenzter Agent, ein Testsatz und die Zahlen, fertig bis 16.12.

## Was wir bauen

**Eingabe:** Labor-PDF, Begehungsnotizen (mobiplan), Plan, Altgutachten. Alles synthetisch.

1. **Workflow (feste Schritte):** Laborwerte lesen, Proben und Räumen zuordnen, mit Grenzwerten vergleichen, Word-Vorlage füllen.
2. **Ampel:** grün = sauber, gelb = prüfen, rot = Klärfall. Im Zweifel rot.
3. **Agent (nur bei roten Klärfällen):** wählt seine Werkzeuge selbst, um die Ursache zu finden (Notizen, Plan, Altgutachten durchsuchen, Parallelprobe vergleichen). Schreibt eine kurze Fallnotiz: was falsch ist, wahrscheinliche Ursache, Optionen mit Folgen für Zeit, Kosten und Risiko.
4. **Mensch:** Die Projektleitung entscheidet und gibt frei. Der Agent verschickt nie etwas.

## Schritte und Termine

| # | Schritt | Fertig bis |
|---|---|---|
| 1 | Testdaten erstellen | 2.12. |
| 2 | Workflow bauen | 5.12. |
| 3 | Agent bauen | 8.12. |
| 4 | Testen und vergleichen V0 / V0+ / V1 | 10.12. |
| 5 | Zahlen rechnen | 12.12. |
| 6 | Folien und Screencast | 15.12. |
| | Abgabe | 16.12. |

### 1. Testdaten erstellen (bis 2.12.)
- Rund 22 synthetische Fälle wie in [[Benchmarks PoC]] geplant: saubere Fälle, Fehlerfälle, Klärfälle (vertauschte Probennummer, widersprüchliche Parallelproben, fehlender Plan).
- Für jeden Fall die richtige Antwort vor dem Bau festhalten, damit wir uns nicht selbst wohlwollend bewerten.

### 2. Workflow bauen (bis 5.12.)
- Entwickeln darf man in Claude ([[Entscheidungslog]] #14). Zielprodukt: n8n Cloud mit EU-Modell.
- Labor-PDF → Tabelle (Probe, Parameter, Wert, Einheit) → Abgleich mit Grenzwert-Excel → Word-Entwurf.

### 3. Agent bauen (bis 8.12.)
- 3 bis 4 Werkzeuge: Notizen durchsuchen, Plan durchsuchen, Altgutachten durchsuchen, Proben vergleichen.
- Regeln: kein Kontakt nach außen, höchstens 5 Treffer, Quellen immer nennen.

### 4. Testen und vergleichen (bis 10.12.)
- Alle Fälle durch V0 (Mensch klärt), V0+ (feste Suche) und V1 (Agent).
- Messen: Werte richtig gelesen, Ampel richtig, Agent findet die Ursache, Kosten je Bericht.
- Ehrliches Ergebnis: Ist V0+ so gut wie der Agent, reicht ein Workflow, und das sagen wir.

### 5. Zahlen rechnen (bis 12.12.)
- Eingesparte Stunden × Stundensatz gegen Entwicklungs- und Betriebskosten, daraus der Payback.
- Abgleich mit den Grenzen der CFO: Pilot ≤ 10 T€, Payback ≤ 12 Monate.

### 6. Folien und Screencast (bis 15.12.)
- Demo eines roten Klärfalls aufnehmen. Probe halten. Abgabe 16.12.

## Risiken
- **Kritischer Pfad sind die Testdaten.** Liegen sie bis 2.12. nicht vor, verschiebt sich alles.
- Wie oft Klärfälle vorkommen, ist unbekannt (Lücke DF25). Im PoC miterheben.

## Offene Frage
- Kann jemand im Team programmieren (Python), oder muss es No-Code sein (n8n)? Davon hängt ab, wie wir bauen. **Stand 28.11.: n8n.**

Siehe auch: [[Bauplan n8n Bericht-Workflow]], [[Bauplan Agent V1 Klärfälle]], [[Plan Schritte 4-6 Test, Business Case, Präsentation]]
