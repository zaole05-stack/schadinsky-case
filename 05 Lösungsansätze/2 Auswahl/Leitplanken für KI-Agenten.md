---
typ: analyse
tags: [leitplanken, anforderungen, budget, datenschutz, autonomie, business-case]
quelle: "GF 1A 1.2, 1A 1.3, 1B 1.6a, 2B 1.3, 2B 1.4; CFO 1A 1.1, 1A 1.4, 1C 1.1, 2B 1.3, 2B 1.4, 2B 1.5; BL 1A 1.5, 2B 1.4"
quelldateien:
  - "[[99 Quellen/Interviews Iteration 1/Iteration1_R1_Schadinsky.docx]]"
  - "[[99 Quellen/Interviews Iteration 1/Iteration1_R2_Alexingen.docx]]"
  - "[[99 Quellen/Interviews Iteration 1/Iteration1_R3_Blanco.docx]]"
---

# Leitplanken für KI-Agenten

Alle harten Vorgaben der drei Ansprechpartner an einem Ort. **Jeder Vorschlag muss gegen diese Liste geprüft werden.**

## 1. Autonomie: Was darf der Agent?
| Darf selbstständig (GF 1A 1.2, BL 2B 1.4) | Nur mit menschlicher Freigabe | Nie autonom (GF 2B 1.3) |
|---|---|---|
| Daten zusammentragen | alles, was das Haus verlässt **und** eine fachliche Aussage enthält | fachliche Bewertung, Einstufung, AVV-Schlüssel in Grenzfällen, Handlungsempfehlung |
| Laborwerte übernehmen + Plausibilität prüfen | alles mit Geld | Unterschriften und **Signaturen im eANV** |
| Entwürfe für Berichte und Angebote | jede Behördenkommunikation | Freigaben auf der Baustelle (z. B. nach Asbestsanierung) |
| Fristen überwachen (Analysen 1 Jahr) | schreibender Zugriff auf Systeme (CFO 2B 1.3a) | Preise, Angebote, Vergabeempfehlungen, Verträge |
| Erinnerungen, Ablage | | kritische Kundengespräche, Reklamationen, Schlüsselkunden |
| Abgleiche, Grenzwertvergleich, Vollständigkeit, Mengenbilanz | | Beurteilung der Repräsentativität der Probenahme |

**Grundsatz:** „Da steht am Ende ein Mensch mit seinem Namen drunter – und der haftet.“ (GF 1A 1.2)

## 2. Daten & Systeme
- **Integration statt Insel:** läuft mit bauAV, mobiplan, Office 365 (GF 1A 1.3). Ergebnis in der **eigenen Word-Vorlage** (BL 1A 1.5).
- **DATEV tabu**, nur Exporte (CFO 2B 1.3a). **Keine Eingriffe in bauAV oder DATEV während des Piloten** (GF 2B 1.4a).
- **Datenschutz:** AV-Vertrag, **Server in der EU**, keine Nutzung zum Modelltraining (CFO 2B 1.3b). Vertretbar auch gegenüber öffentlichen AG (GF 1A 1.3). Verträge öffentlicher AG zur Drittverarbeitung prüfen (GF 2B 1.4b).
- **Pilotdaten:** echt, aber anonymisiert. **Bundesobjekte komplett raus** (BL 2B 1.5).
- **Kein eigener IT-Mitarbeiter nötig** (GF 1A 1.3).

## 3. Qualität & Bedienung (BL 1A 1.5)
- Jeder Wert mit Quelle verknüpft
- Ampel für Sicherheit
- **Prüfen deutlich schneller als Schreiben**
- Lernen aus Korrekturen
- **Fehlerquote darf nicht steigen**, Haftungsrisiko darf nicht steigen (CFO 2B 1.5, GF 1B 1.5b)
- Zuverlässigkeit ist **K.-o.-Kriterium** (GF 1A 1.4)

## 4. Budget
| Posten | Grenze | Quelle |
|---|---|---|
| Pilot extern (Beratung, Einrichtung, Lizenzen) | **≤ 10.000 €**, Obergrenze, nicht Startwert | CFO 1A 1.1, GF 1B 1.6a |
| Pilot intern | ≤ 1 Tag/Woche je Beteiligtem (≈ 12 T€ bei 6 Monaten) | CFO 1A 1.1, GF 2B 1.4a |
| Dauerbetrieb gesamt | **20–30 T€/Jahr** | CFO 2B 1.4 |
| davon Lizenzen/API | ≤ 12 T€ (**≤ 1.000 €/Monat**, festes Kostendach) | CFO 1C 1.1 |
| davon externe Betreuung | ≤ 3 T€ | CFO 2B 1.4 |
| davon interne Kontrolle | ~5 T€ (5 % eines PL) | CFO 2B 1.4 |
| davon Schulung/Weiterentwicklung | ≤ 5 T€ | CFO 2B 1.4 |
| Vertrag | monatlich kündbar, keine Vorauszahlung | CFO 2B 1.5 |

## 5. Wirtschaftlichkeit: Go-Kriterien Dauerbetrieb (CFO 2B 1.5)
- [ ] **≥ 30 % weniger Bearbeitungszeit** im Pilotprozess, an echten Vorgängen
- [ ] Hochgerechnet **≥ 400 freigesetzte PL-Stunden/Jahr**
- [ ] Keine höhere Fehlerquote, keine zusätzlichen Haftungsrisiken
- [ ] **Amortisation ≤ 12 Monate** (Ziel), max. 18
- [ ] Laufende Kosten **ab Monat 1** durch Nutzen gedeckt
- [ ] Baseline an **20–30 Vorgängen** gemessen, inklusive Prüfzeit (CFO 1A 1.4)
- [ ] Freigesetzte Stunden landen nachweislich in **zusätzlichen Aufträgen** (Kapazitätssicht)

## 6. Pilot-Rahmen (GF 2B 1.4a, CFO 2B 1.5)
- **Ein** Anwendungsfall, kleines Team (Blanco + 1–2)
- Laufzeit: **GF ≤ 3 Monate vs. CFO 6 Monate** → [[Widersprüche & Datenlücken]]
- **Parallelbetrieb:** nichts geht ungeprüft an Kunden oder Behörden
- Erfolgs- und Abbruchkriterien **vorher schriftlich**
- Datenschutz geklärt, bevor echte Daten fließen
- Nur **ein internes Projekt zur Zeit** (GF 1B 1.6a)
- Stufenweise mit Entscheidung nach jeder Stufe (GF 2B 1.5)

## 7. Zustimmung zur Einführung (GF 2B 1.4b)
GF (entscheidet) · CFO (Budget, Verträge, Datenschutz) · Blanco (fachliche Freigabe) · externer Datenschutzberater · die PL (Akzeptanz: „wenn die Leute nicht mitziehen, ist das Ding tot“)

> [!tip] Konsequenz für die Architektur
> Die Vorgaben ergeben fast zwangsläufig ein **Eskalationsmodell mit Freigabe am Ausgang**: Der Agent arbeitet intern autonom, alles Externe geht über einen Menschen. Laut Stanford-Playbook schneiden Eskalationsmodelle deutlich besser ab als Freigabemodelle (71 % vs. 30 % Median-Produktivitätsgewinn), **aber** dort prüft der Mensch nur Ausnahmen. Bei Schadinsky muss jeder Bericht freigegeben werden. → [[Enterprise AI Playbook (Stanford 2026)]]
