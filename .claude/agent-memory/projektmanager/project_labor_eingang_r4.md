---
name: project-labor-eingang-r4
description: Stand von Oles n8n-Workflow „Labor-Eingang (Ole) v2“ nach Analyse Runde 4 (11.12.2026) – was umgesetzt, was nie gelaufen, was Ole entscheiden muss
metadata:
  type: project
---

Oles n8n-Workflow „Labor-Eingang (Ole) v2“ (ID `X1GclAl0H6JjZSwG`) wurde am 10./11.12.2026 analysiert (Runde 4) und von einer Opus-Sitzung umgebaut. Live-Version danach: `732c4a42` („Runde 4: Kommentar-Nummern“). Auftragszettel und Protokoll: `07 Arbeitsplätze/Ole/Konzepte/n8n/Analyse Labor-Eingang v2 – Runde 4 (10.12. abends).md` (Abschnitt 9 Umsetzung, Abschnitt 10 meine Gegenprüfung).

Stand 11.12.: nur per Unit-Test und Repo-Live-Vergleich geprüft. Kein Lauf in n8n seit Nr. 28 (10.12.), Workflow inaktiv, nichts committet. Durchlauftest (7 Fälle) nicht gefahren, Soll-Dateien leer.

**Why:** Ohne Durchlauf gibt es zur Abgabe am 16.12. keine Kennzahl für den PoC. Der PDF-Weg (einziger belegt funktionierender Weg) wurde auf `simplify: false` umgestellt, ohne Lauf.

**How to apply:** Bei Fragen zum Workflow zuerst prüfen, ob inzwischen ein Lauf existiert (`search_workflow_executions`). Erster Lauf muss Fall A sein. Offene Entscheidungen von Ole: R4-07 (Gegenprobe manuelle Ablage), R4-10 (Filter „ungelesen“), Altdateien löschen, Commit. Der Baustein ist ein Workflow mit KI-Extraktion, kein Agent, siehe [[project-workflow-erlaubt]]. Mistral ist geparkt (kein Zugang); Schalter „KI wählen“ nicht auf `mistral` stellen.
