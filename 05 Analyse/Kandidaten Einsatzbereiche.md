---
typ: analyse
status: entwurf
tags: [analyse, kandidaten, einsatzbereiche, poc, business-case]
quelle: "Interviews R1–R3, Problemnetz, Vorgehensmodell"
quelldateien:
  - "[[99 Quellen/Case & Vorlesung/IuKWI_WS2627 Vorgehensmodell.pdf]]"
  - "[[99 Quellen/Interviews Iteration 1/Iteration1_R1_Schadinsky.docx]]"
  - "[[99 Quellen/Interviews Iteration 1/Iteration1_R2_Alexingen.docx]]"
  - "[[99 Quellen/Interviews Iteration 1/Iteration1_R3_Blanco.docx]]"
  - "[[99 Quellen/Team-Artefakte/Problemnetz Schadinsky.html]]"
---

# Kandidaten Einsatzbereiche

> [!warning] Entwurf, keine Empfehlung
> Erste Sammlung für die Teamdiskussion. Alle Stundenzahlen sind **Hochrechnungen aus Interview-Zahlen**.
>
> **Vorgabe des Dozenten (Stand 21.11.2026):** Die Zahlen aus den Interviews sind richtig und gelten als **endgültig**. Annahmen nur dort, wo eine Zahl ganz fehlt.

## Prüffrage des Dozenten
„Ein Agent lohnt sich erst, wenn der Lösungsweg vorher nicht feststeht. Steht er fest, ist ein klassischer Workflow billiger, schneller und leichter zu testen.“ → [[KI-Agent vs. Chatbot vs. Workflow]]

Viele Wünsche aus den Interviews sind **regelbasiert** (Fristenwarnung, Mengenbilanz, Grenzwertvergleich). Das sind Workflow-Aufgaben. Jeder Kandidat muss zeigen, **wo der Agent selbst entscheiden muss, welche Schritte nötig sind**.

## Übersicht
| | K1 Bericht-Agent | K2 Entsorgungs-Agent | K3 Wissensassistent | K4 Anfrage- & Angebots-Agent |
|---|---|---|---|---|
| Problem-IDs | B1, B3, B10, C2, C4 | B5, B6, B11, E1, E2, F1 | C3, A2, A3, A4 | B2, B7, B9, D4 |
| Kette | 1 Bürozeit, Kreis R1 | 4 Entsorgungs-Schleife | 2 Wissen, Kreis R2 | 1, 3 |
| GF-Priorität (2B 1.1) | **1** | 2 | Stufe 1 im Stufenplan | 3 |
| Volumen | ~1.000 Aufträge, Anteil Standardberichte **unbekannt** | 40–50 Projekte, ~100 EN, ~700 BGS | täglich (~10 Fragen/Tag an Blanco) | ~1.400 Angebote |
| Agent-Charakter | mittel: Extraktion aus uneinheitlichen PDFs, Abgleich, Entwurf, Ampel. Viel davon ist Workflow | **hoch**: E-Mails, Absagen, uneinheitliche Angebote, Nachforderungen mit mehreren Handlungsoptionen | **gering**: im Kern ein Chatbot mit Quellen (RAG) | mittel |
| Daten | mobiplan (gut), Labor-PDF (heterogen, 2 Labore CSV), Grenzwerte Excel, Word-Vorlage | E-Mails, gescannte PDFs (schlecht), eANV/ZEDAL (keine Agent-Signatur) | Altgutachten, Regelwerke, Lehrgangsunterlagen | bauAV, E-Mail |
| Haftung | Bewertung bleibt beim PL | Vergabe, Signatur, Behörden bleiben beim Menschen | Risiko veralteter Grenzwerte | Preise bleiben beim Menschen |
| PoC-Testdaten | **vorhanden**: 15–20 Standardberichte (BL 2B 1.5) | 1 sauberer Fall + Problemfälle | leicht zu bauen | nicht besprochen |

## Grobe Hochrechnung gegen die 400-h-Hürde (eigene Rechnung, Annahmen markiert)
**K1 Bericht:** Standardbericht ≈ 8 h (BL 1B 1.2). GF-Ziel halbieren → 4 h gespart je Bericht. Für 400 h braucht es **≥ 100 Standardberichte pro Jahr**. Bei ~1.000 Aufträgen mit über der Hälfte Abrufen ist das plausibel, **aber die Zahl fehlt**. Abzüglich Prüfzeit (CFO 1A 1.4).

**K2 Entsorgung:** aus dem Beispielprojekt: Anfragen ≈ 1,5 h je Fraktion (12 h / 8), EN ≈ 3,3 h je Nachweis (10 h / 3). Bei ~100 EN → ~330 h/Jahr für Nachweise. Fraktionszahl pro Jahr **unbekannt** (Annahme 40–50 Projekte × ~8 = 320–400 Fraktionen → 480–600 h Anfragen). Gesamt ~800–930 h, davon 30 % ≈ **240–280 h**. **Unter 400 h.** Dazu kommen aber vermiedene Kosten: Nachanalysen 10–15 T€/Jahr (CFO 2B 1.1), Fehlwürfe, Containermiete. Die passen nicht in die Kapazitätssicht, aber in die Kostensicht.

**K3 Wissen:** Nutzen schwer messbar (Rückfragen an Blanco, Einarbeitungszeit). Die CFO-Methode greift schlecht.

> [!question] Challenge an das Team
> - **K1** hat die beste Datenlage und GF-Priorität, ist aber zu großen Teilen ein Workflow (Extraktion + Regelabgleich + Template). Wo ist die Agent-Entscheidung? Kandidat: Zuordnung bei inkonsistenten Probennummern, Auswahl passender Textbausteine aus Altgutachten, Ampelbewertung.
> - **K2** ist der klarste Agent-Fall (offener Lösungsweg, viele Akteure), verfehlt aber nach grober Rechnung die 400-h-Hürde. Lässt sich der Nutzen über vermiedene Nachforderungen belegen?
> - **K3** ist nach Dozenten-Definition eher Chatbot. Als Baustein von K1/K2 sinnvoll, als eigenes Szenario riskant.
> - **Nicht-KI-Hebel zuerst?** Projektzeiterfassung (C1), Abschlagsrechnung nach Feldarbeit (B4), CSV-Export der Labore (C4) kosten fast nichts. Das gehört als Empfehlung in den Bericht, auch wenn es kein Agent ist.

## Mögliche Kombination
**K1 + Vorprüfung aus K2** als ein PoC „Prüf- und Entwurfs-Agent“: Gleiche Datenbasis (Labor + mobiplan), adressiert B3, das laut Problemnetz **beide** Ketten verbindet (Befund 3). Risiko: Der GF will einen Ausschnitt aus **einem** Bereich (GF 2B 1.1).

Siehe auch: [[Leitplanken für KI-Agenten]], [[Problemnetz]], [[Business Benefit & AI Benefit Matrix]]
