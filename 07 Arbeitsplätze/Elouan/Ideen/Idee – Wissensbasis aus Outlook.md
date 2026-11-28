---
typ: idee
tags: [arbeitsplatz, elouan, idee, wissensbasis, outlook, entwurf]
besitzer: Elouan
stand: 2026-11-28
status: rohidee
---

# Idee – Wissensbasis aus Outlook

Zurück: [[Arbeitsplatz Elouan]] · Weiter: [[Baustein – Wissensbasis mit Pflege-Agent]]

## Idee
Aus den Outlook-Postfächern entsteht mit Claude eine Wissensbasis. Die PL finden Antworten selbst und fragen seltener bei Ernie und Blanco nach.

## Problem (geklärt im Grill-Gespräch 28.11.)
**Hebel:** Wissen und Prüfkriterien stecken in 3–4 Köpfen. Ziel: Die Köpfe werden seltener unterbrochen, die PL bleiben bei Fragen nicht stehen.

| Glied | Einstufung | Beleg |
|---|---|---|
| Wissen an 4 Köpfen (GF, Abfall-Kollege, Blanco, CFO) | belegt | S28 |
| ~10 Rückfragen am Tag an Blanco | belegt | BL 1B 1.7b |
| Prüfkriterien nur „im Kopf und als halb gepflegte Word-Datei“ | belegt | Volltext BL It. 1 Z. 465 |
| Freigabe: 3 h Arbeit, bis zu einer Woche Durchlauf | belegt | Volltext BL It. 1 Z. 139 |
| Fehlende Wissensbasis → Schatten-KI als Ersatz-Nachschlagewerk | belegt | C3 → A4, BL 1B 1.7b |
| GF will, dass der Laden in 5 Jahren nicht mehr an ihm hängt (GF ist 57) | belegt | GF 1B 1.5a |
| PL warten auf Antworten und verlieren Zeit | **abgeleitet**, Gegenerklärung: Aufgabenwechsel | – |
| Unterbrechung kostet mehr als die Antwortzeit (Wiedereinstieg) | **unbelegt**, Recherche offen | – |
| Schatten-KI „steigt drastisch“ | **unbelegt** | – |

**Nicht Teil des Hebels:**
- Die Freigabe selbst. Sie bleibt Pflicht wegen Haftung und Vier-Augen-Prinzip (GF 1A 1.2, BL 1A 1.5).
- Korrekturschleifen durch Abschreibfehler. Die entstehen aus Probennummern, Copy-and-paste und Einheiten (B3a), nicht aus fehlendem Wissen.
- „Digitales Gehirn für spätere Agenten“. Das ist ein Ermöglicher und gehört in den Stufenplan bzw. Dauerbetrieb, nicht in die Problembegründung.

**Geld für die CFO** kommt nur von der Seite der Köpfe (Rückfragezeit). Wartezeit ist keine Arbeitszeit.

**Kernrisiko:** CRM (S25) und Word-Checkliste sind schon gescheitert. Vermutlich hatte niemand Zeit, sie zu pflegen (W1, abgeleitet). Das Konzept muss erklären, warum die Wissensbasis nicht genauso scheitert.

## Was schon geklärt ist
- **Datenschutz:** Claude Team hat einen AVV, speichert aber in den USA. Die Leitplanke „Server in der EU“ (GF 2B 1.4a, CFO 2B 1.3b) erfüllt nur AWS Bedrock mit `eu.`-Profil. → [[Claude Team – AVV und Datenstandort]] (noch ungeprüft)
- **Einordnung im Register:** S24 Workflow/RAG, S25 ohne KI → [[Schwachstellen]]
- **Nutzen:** A3 + C3, erreichbar 115–230 h/Jahr → [[Problemkosten]] (Rang 4). Das CFO-Kriterium verlangt ≥ 400 h.

## Offene Punkte
1. Welcher Schritt ist echt agentisch? Sonst ist es ein Workflow (Prüffrage 2).
2. Wie kommt die Lücke von 115–230 h auf ≥ 400 h zu? (Prüffrage 4)
3. Wie viele Vorgänge pro Monat? Nötig für die Kosten (≤ 1.000 €/Monat).
4. Wer baut bis 16.12. die Anbindung an Microsoft 365?
5. Postfächer enthalten Personalthemen („absolut tabu“, CFO 2B 1.3b) und Bundesobjekte (BL 2B 1.5). Wie werden sie ausgefiltert?
