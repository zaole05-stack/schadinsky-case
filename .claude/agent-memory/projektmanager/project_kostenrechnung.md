---
name: project-kostenrechnung
description: Stand Kostenrechnung Team-Workflow und Empfehlungsschreiben (15.12. abends): CFO-Werte vs. eigene Schätzung, Payback mittel 31/16/8 Monate, Go-Schwellen
metadata:
  type: project
---

15.12.2026 abends: Kostenrechnung neu gebaut (`05 Lösungsansätze/3 Konzept & PoC/Kostenrechnung Team-Workflow.md` + `.xlsx`, Bauskript `07 Arbeitsplätze/Elouan/Konzepte/kostenrechnung_build.py`, nachrechnen mit Python-Paket `formulas`, kein LibreOffice). Zwei Sichten nebeneinander: CFO-Werte (200 Pilot-h, Betreuung 3.000 €, Schulung und Weiterentwicklung 5.000 €) und eigene Schätzung. Ersparnis 0,7 / 1,5 / 2,2 h je Bericht → 224 / 480 / 704 h. Payback mittel: 31 Monate (CFO), 16 ohne Schulung, 6,9 eigen (Notiz §6 nennt noch 8, veraltet); günstig 8; vorsichtig nie. Go-Schwellen mittel/CFO: 1,8 h für 18 Monate, 2,1 h für 12; 1,5 h nur bei Schulung ≤ ~1.100 €. Pilot 3 Monate.

Empfehlungsschreiben `06 Abgabe/Bericht/Empfehlungsschreiben an Schadinsky – Entwurf 1.md` (rund 9.700 Zeichen): Pilot ja, Dauerbetrieb erst nach Messung; im Pilot Workflow ohne Agent (Agent erst beim Ausbau). Geprüft von Prüfer, CFO-Persona und Codex (alle Hauptzahlen bestätigt), Mängel eingearbeitet.

**Why:** Elouan macht seit 12.12. die Kostenrechnung; Abgabe 16.12. Regel mit Elouan vereinbart: Hauptrechnung mit CFO-Obergrenzen, eigene Schätzung daneben.
**How to apply:** Offen: UR45 (Agent/Workflow) im Log schließen; Richtlinien-PDF nicht im Vault („1 Seite“ vs. 10.000 Zeichen klären); Anhänge Kapitel Dauerbetrieb und Annahmen §8.4 nur mit Hinweis „Zahlen überholt“; EU-Anbieter für den Pilot nicht entschieden. Codex-CLI liegt unter `/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex` (nicht im PATH).
