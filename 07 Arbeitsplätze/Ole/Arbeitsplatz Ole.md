---
typ: arbeitsplatz
tags: [arbeitsplatz, ole, ideen, konzepte, entwurf]
besitzer: Ole
stand: 2026-11-28
---

# Arbeitsplatz Ole

Hier entwickle ich Ideen und Konzepte, bevor sie ins gemeinsame Projekt gehen. Das Team kann alles lesen und kommentieren.

> [!warning] Status: Entwurf
> Alles hier ist **ungeprüft**. Nichts davon gilt als Ergebnis des Teams, bis es in `05 Lösungsansätze/` übernommen und vom Prüfer gelesen ist.

## Regeln
- **Ideen** liegen in `Ideen/`, ausgearbeitete **Konzepte** in `Konzepte/`.
- Auch hier gilt: Fakten mit Interview-Code oder Quelldokument. Vermutungen als *Annahme* markieren.
- **Übernahme ins Projekt:** Ist eine Idee reif, prüft sie der Projektmanager gegen die [[Leitplanken für KI-Agenten]] und die Prüffragen. Danach wandert sie nach `05 Lösungsansätze/1 Ideen` oder `3 Konzept & PoC`. Hier bleibt nur ein Link.
- Agenten nutzen Inhalte von hier nicht als Fakt.

## Ideen
*noch keine*

## Konzepte
| Konzept | Stand | Nächster Schritt |
|---|---|---|
| [[Oles Lösungsansatz]] | Entwurf: Bericht als Workflow, Stufe A Gegenleser, Stufe B Vorausfüller. Weicht von der Teamlinie ab (V0+, V1, A9 ruhen; [[Entscheidungslog]] #16–#18). Mit der Gruppe nicht abgestimmt | Prüfer und Personas (GF, CFO, BL) einholen; Abweichung mit der Gruppe klären; Antworten aus Runde 3 einarbeiten |
| [[Testsätze]] (`Konzepte/Testsätze/`) | Erfundene Fälle für zwei Agent-Bausteine (Klärfälle, SBB-Nachforderung). Vom Prüfer geprüft: 3 schwere Mängel ([[Prüfprotokoll]], Abschnitt „Testsätze Oles Lösungsansatz“). Ruhen, weil der Agent-Baustein zurückgestellt ist | Für den Workflow fehlen die Fallgruppen N, F und X |

## Übernommen ins Projekt
*noch nichts*

## Herkunft
Der Bereich lag bis 28.11.2026 unter `05 Lösungsansätze/Oles Lösungsansatz/` und ist am selben Tag hierher verschoben worden. Ältere Pfadangaben im [[Prüfprotokoll]] meinen diesen Ordner.

## PoC-Dateien (Stand 05.12.2026)
- `PoC/Laborwerte-Workflow erklärt.html`: Erklärseite zum Laborwerte-Workflow
- `PoC/laborwerte/`: Python-Durchstich (lesen, lauf, schritte)
- `PoC/langflow/`: Langflow-Flow (`Laborwerte-Workflow.json`) und Bauskript; seit [[Entscheidungslog]] #24 abgelöst durch den gemeinsamen n8n-PoC
