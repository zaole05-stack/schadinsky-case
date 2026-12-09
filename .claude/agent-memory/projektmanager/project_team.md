---
name: team-besetzung
description: Team Gruppe 1B ab 05.12.2026: Carlo, Elouan, Ole (Nutzer), Flo; Paketvorschlag P1–P4 für n8n-PoC
metadata:
  type: project
---

Team: **Carlo, Elouan, Ole (Nutzer), Flo** – vier Personen (Ole, 05.12.2026). Vorschlag PM im [[Projektplan]] Grobplan: P1 Laborwerte Carlo, P2 Grenzwerte Elouan, P3 Ausgabe + Zusammenbau Ole, P4 Bericht Flo – nur Vorschlag, Team verteilt selbst.

**Why:** Ole will erst grob verteilen, Details klärt jedes Paket danach selbst.
**How to apply:** Nicht im Detail vorplanen, bevor Verteilung bestätigt ist; n8n-/JS-Erfahrung der Personen unbekannt.

Stand 08.12.2026: Ole ist selbst für den Bereich „Laborberichte bekommen/sammeln“ zuständig (Eingang Laborbericht, Abgleich mit Laborauftrag und mobiplan). Sein n8n-Flow „Schadinsky - F00 - erster Durchlauf“ lädt die Testsätze aus `07 Arbeitsplätze/Ole/Konzepte/Testsätze/Bericht-Klärfälle/` per GitHub-Knoten; diese Testsätze darf ich für Prüfungen des Flows nutzen.

Stand 08.12.2026 (Oles Teamnachricht + Diagramm „Schadinsky-Gesamtworkflow.drawio.pdf“): Team jetzt **fünf** Personen, dazu Jassin. Ole: Laborberichte aus mehreren Laboren → einheitliches JSON, Zwischenergebnisse speichern, Labor-Auftragsnummer ↔ Projektnummer aus bauAV zuordnen. Flo: bauAV + mobiplan → JSON (nicht Vergleich; Oles frühere Aussage „Flo macht Vergleich“ überholt). Jassin: Grenzwerte Berlin/Brandenburg. Carlo: Gutachtenentwurf (laut Text auch 3er-Vergleich; im Diagramm liegt der Vergleich bei Jassin – Widerspruch offen). Elouan: UI (Anfordern, Zuordnung klären, Klärungsliste).

Stand 09.12.2026 (Flo im Team-Chat): Flo übernimmt Zusammenführen/Speicher **und Prüfung 1**. Umgang mit zeitversetzt eingehenden Laborberichten sieht Flo bei Ole; Abstimmung Ole–Flo offen. Output JSON → Jassin ergänzt Grenzwerte und vergleicht → Carlo zieht daraus das Gutachten (damit Vergleich bei Jassin, wie im Diagramm). Oles Entscheidungen: Problemberichte (nicht 100 % gelesen / nicht zugeordnet) per Mail an eine Sammeladresse; Zuordnung Labor-Auftragsnr → Projektnr macht Ole über Liste von Flo.
