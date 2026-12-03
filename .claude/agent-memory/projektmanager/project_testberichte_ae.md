---
name: testberichte-ae
description: Prüfbericht-Varianten A–E (Ole, mit Gemini erzeugt) in 07 Arbeitsplätze/Ole/PoC-Test; noch ohne Soll-Werte
metadata:
  type: project
---

Ole hat am 03.12.2026 fünf Prüfberichte (Varianten A–E) hochgeladen, erzeugt mit Gemini. Liegen in `07 Arbeitsplätze/Ole/PoC-Test/` (Commit a615125). Ziel: Claude kann als Leser testen, ohne eigene Dateien zu lesen; Ole will sie mit den Claude-K-Fällen mischen.

**Why:** Regel 6 in Benchmarks PoC: das Modell, das Testfälle erzeugt hat, liest sie nicht.

**How to apply:** Jeder Fall braucht `erzeugt_von` (Claude / Gemini); Gemini ist für A–E als Leser ausgeschlossen, Claude für die K-Fälle. Ergebnisse getrennt nach Herkunft auswerten. Soll-Werte für A–E fehlen noch; sie müssen von Ole kommen (Gemini-Tabelle, von Ole gegen das PDF geprüft), nie von Claude abgelesen. Excel-Vorlage angeboten, Ole: „nicht jetzt“ (03.12.) — nicht erneut drängen, erst wenn er es aufgreift oder der Messlauf (10.–11.12.) näher rückt.
