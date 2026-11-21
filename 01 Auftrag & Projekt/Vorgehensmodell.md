---
typ: methodik
tags: [vorgehensmodell, projektplan]
quelle: "99 Quellen/Case & Vorlesung/IuKWI_WS2627 Vorgehensmodell.pdf"
quelldateien:
  - "[[99 Quellen/Case & Vorlesung/IuKWI_WS2627 Vorgehensmodell.pdf]]"
---

# Vorgehensmodell & Projektplan

## Warum
- Wenig Zeit bis Dezember → Schritte und Termine früh festlegen, sonst fehlt Zeit für den PoC.
- Teilaufgaben bauen aufeinander auf: Output eines Schritts = Input des nächsten.
- BWL- und Technik-Perspektive werden getrennt geprüft, müssen am Ende zusammenpassen.
- Klare Zuständigkeiten vermeiden Doppelarbeit.

## Schema je Schritt
`Input (Was wird benötigt?) → Schritt (Was wird getan?) → Output (Was liefert er?)` + Spalte „Abhängig von“.

Beispiel des Dozenten (nur Ausschnitt, das vollständige Modell erarbeitet jedes Team selbst):
| Input | Schritt | Output | Abhängig von |
|---|---|---|---|
| Infos zur Fa. Schadinsky | 1 Einsatzbereiche identifizieren | 2–3 Einsatzbereiche | – |
| Einsatzbereiche, Bewertungskriterien | 2 Szenario auswählen | begründetes Szenario | 1 |
| Gewähltes Szenario | 3 PoC durchführen | Ergebnis BWL + technische Umsetzbarkeit | 2 |

## Vorgehensmodell in 5 Schritten (rückwärts vom Ergebnis planen)
1. **Ziel und Rahmen klären** (Scope): Auftrag, Ergebnisse, Termine; Betrachtungs- vs. Gestaltungsbereich
2. **Arbeitsschritte sammeln**: alle inhaltlichen Schritte und Zwischenergebnisse
3. **Input und Output festlegen**: so konkret wie möglich
4. **Abhängigkeiten klären**: Welcher Output ist Input wofür? Was läuft parallel?
5. **Straffen und validieren**: Redundanzen raus, Konsistenz sichern

Prüffragen: Ist jeder Schritt mit Input und Output beschrieben? Führt jeder Output in einen weiteren Schritt oder ein End-Ergebnis?

## Projektplan in 5 Schritten
- **A** Meilensteine setzen (Phaseneinteilung)
- **B** Aktivitäten aus den Vorgehensschritten herleiten
- **C** Termine setzen: Dauer, Start/Ende, parallelisieren, kritischer Pfad
- **D** Verantwortlichkeiten: „EINE Nase“ je Aktivität
- **E** Validieren: effektiv, effizient, realistisch, resilient?

Commitment: Jede „Nase“ muss 100 % hinter dem Plan stehen.

## Unser Vorgehensmodell (Entwurf, im Team ausfüllen)
| # | Input | Schritt | Output | Abhängig | Verantwortlich |
|---|---|---|---|---|---|
| 1 | Interviews It. 1, Case-Folien | Problemanalyse | [[Problemnetz]] | – | |
| 2 | Problemnetz, Leitplanken | Einsatzbereiche ableiten | [[Kandidaten Einsatzbereiche]] | 1 | |
| 3 | Kandidaten, Kriterien GF/CFO | Bewertung & Auswahl | gewähltes Szenario | 2 | |
| 4 | Szenario | Baseline definieren (20–30 Vorgänge) | Messkonzept | 3 | |
| 5 | Szenario, anonymisierte Testdaten | PoC technisch | Prototyp + Testergebnis | 3 | |
| 6 | Baseline, PoC-Ergebnis | PoC betriebswirtschaftlich | Business Case | 4, 5 | |
| 7 | 5, 6 | Eckpunkte Dauerbetrieb | Empfehlung | 5, 6 | |
| 8 | alles | Abgabe 16.12. / TP 1 | Präsentation | 7 | |

Siehe auch: [[Kernaufgabe]], [[Teamrollen]], [[Meilensteine & Termine]]
