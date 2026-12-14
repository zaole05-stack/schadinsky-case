---
name: team-besetzung
description: Team Gruppe 1B: Carlo, Elouan, Ole, Flo, Jassin; Rollen im n8n-PoC, Elouan seit 12.12. Kostenrechnung statt UI
metadata:
  type: project
---

Team: **Carlo, Elouan, Ole, Flo, Jassin.** Die Sitzung führen je nach Person Ole oder Elouan, deshalb immer prüfen, wer gerade schreibt.

**Why:** Ole will erst grob verteilen, Details klärt jedes Paket danach selbst.
**How to apply:** Nicht im Detail vorplanen, bevor Verteilung bestätigt ist; n8n-/JS-Erfahrung der Personen unbekannt.

Stand 08.12.2026: Ole ist selbst für den Bereich „Laborberichte bekommen/sammeln“ zuständig (Eingang Laborbericht, Abgleich mit Laborauftrag und mobiplan). Sein n8n-Flow „Schadinsky - F00 - erster Durchlauf“ lädt die Testsätze aus `07 Arbeitsplätze/Ole/Konzepte/Testsätze/Bericht-Klärfälle/` per GitHub-Knoten; diese Testsätze darf ich für Prüfungen des Flows nutzen.

Stand 08.12.2026 (Oles Teamnachricht + Diagramm „Schadinsky-Gesamtworkflow.drawio.pdf“): Team jetzt **fünf** Personen, dazu Jassin. Ole: Laborberichte aus mehreren Laboren → einheitliches JSON, Zwischenergebnisse speichern, Labor-Auftragsnummer ↔ Projektnummer aus bauAV zuordnen. Flo: bauAV + mobiplan → JSON (nicht Vergleich; Oles frühere Aussage „Flo macht Vergleich“ überholt). Jassin: Grenzwerte Berlin/Brandenburg. Carlo: Gutachtenentwurf (laut Text auch 3er-Vergleich; im Diagramm liegt der Vergleich bei Jassin – Widerspruch offen). Elouan: UI (Anfordern, Zuordnung klären, Klärungsliste).

Stand 09.12.2026 (Flo im Team-Chat): Flo übernimmt Zusammenführen/Speicher **und Prüfung 1**. Umgang mit zeitversetzt eingehenden Laborberichten sieht Flo bei Ole; Abstimmung Ole–Flo offen. Output JSON → Jassin ergänzt Grenzwerte und vergleicht → Carlo zieht daraus das Gutachten (damit Vergleich bei Jassin, wie im Diagramm). Oles Entscheidungen: Problemberichte (nicht 100 % gelesen / nicht zugeordnet) per Mail an eine Sammeladresse; Zuordnung Labor-Auftragsnr → Projektnr macht Ole über Liste von Flo.

Elouans UI im Detail (Diagramm 08.12.): Gutachten anfordern (Projekt-/Auftrags-ID), Zuordnung klären (Prüfung 1 → Widerspruch, Korrektur speichern), Klärungsliste bearbeiten (Prüfung 2 → unklar, Angaben ergänzt), Download Word/PDF. Vorschlag P1–P4 im Projektplan damit überholt.

Stand 14.12.2026 (Team-Chat): **Flo fällt Mi 16.12. (Abgabetag) komplett aus.** Modelle: Ole Claude Sonnet 5 + Mistral Large per Schalter; Jassin Gemini 3.5 Flash Lite (nur zum Testen, gratis) + Tavily, Agent bekommt laut Code nur Parameter, Material, Materialklasse, Bundesland. Flo führt Jassins und seinen Flow zusammen. Carlo: Gutachten als Word im Format von Pohlands Beispiel.

Stand 12.12.2026 (Elouan): Elouan macht **nicht mehr die UI**, sondern die **Kostenrechnung**. Team hat sich für einen Workflow entschieden (n8n, mehrere Tools/KIs). Tool-Erfassung über Scanner `.github/tool-inventar/tool_inventar.py` → `05 Lösungsansätze/3 Konzept & PoC/Tool-Inventar.md` (GitHub Action bei Push). Abfrage per Nachricht an alle läuft parallel, Antworten offen.
