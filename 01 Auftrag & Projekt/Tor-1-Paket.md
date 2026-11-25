---
typ: projekt
tags: [tor, phase-2, phase-3]
stand: 2026-11-25
---

# Tor 1 – Problem → Idee

**Ziel des Projekts:** 2–3 Einsatzbereiche für KI-Agenten bei der Schadinsky GmbH finden, ein Szenario per PoC betriebswirtschaftlich und technisch prüfen, Eckpunkte für den Dauerbetrieb skizzieren ([[Kernaufgabe]]). Abgabe 16.12.2026.

**Prüffrage:** Ist das Problem echt, belegt und das richtige? Konkret: Sind die drei Einsatzbereiche aus der Problemanalyse sauber hergeleitet und belegt, sodass Phase 3 (Agent oder Workflow je Bereich, Szenario-Bestätigung) darauf aufbauen kann?

## Ergebnis der Phase
- **Kern:** `04 Probleme/Ansatzpunkte W1.md`: Rückwärtsanalyse ab W1, Gewichtung (Stunden + Belegstärke), drei Einsatzbereiche
  - **EB1 Bericht erstellen und prüfen** (B1, B3a, B10; = K1): 600–1.399 PL-h bei 30 %, ab 167 Berichten/Jahr
  - **EB2 Vorschriften- und Wissensrecherche** (C3, D3 → A3 → A2; neu C3 → B2, abgeleitet): Recherche nicht beziffert
  - **EB3 Entsorgeranfragen und Angebotsvergleich** (B5): 108–225 h bei 30 %
- Grundlagen: `04 Probleme/Problemnetz.md` (39 Probleme, 58 Pfeile), `04 Probleme/Schwachstellen.md` (S01–S50, Agent nur bei 3 Zeilen: S50, S10, S14), `04 Probleme/Problemkosten.md`, `05 Lösungsansätze/2 Auswahl/Leitplanken für KI-Agenten.md`
- Prüfungen: `01 Auftrag & Projekt/Prüfprotokoll.md` (oberster Abschnitt 25.11.: 2 schwer, 6 mittel, 7 leicht, eingearbeitet; Nachprüfung der Überarbeitung fehlt). Codex-Urteil zur Schwelle: `04 Probleme/Codex-Frage Schwelle-20261125-174349.md` (🟢 Option B)
- Entscheidungen: `01 Auftrag & Projekt/Entscheidungslog.md` #6 (K1 als PoC-Szenario, 21.11.), #8 (Cluster-Analyse), #10 (diese Analyse), #11 (Tor 1); parallel #9 Konzept B2 (Team)

## Verworfene Alternativen
- Cluster nach Prozessbereich (#8): vermischte Kausalität und Prozessnähe
- 400-h-Schwelle schon beim Finden (Option A): Doppelmaßstab, EB2 hätte sie auch nicht bestanden
- AP2 „Vor dem Absenden prüfen“ übergreifend: Stunden nur von der Nachweis-Seite → Nachweis-Vorprüfung nur Befund/Baustein
- B7 Ausschreibungen: GF-Priorität 3, Angebote nie autonom (GF 2B 1.3), Menge Annahme
- AP5 Messen: ohne KI, nur Voraussetzung
- Nachweis- und Fristenüberwachung als eigener Bereich: echtes, belegtes Problem (BL 1B 1.6a), Stunden nur Fehlerzeit, K1 hat Vorrang (#6)

## Rollen-Reviews (GF, CFO, BL, simuliert)
Alle drei: „anpassen“. Übernommen in `Ansatzpunkte W1.md` Abschnitt 10: Zuverlässigkeit als K.-o. (GF 1A 1.4); Go-Kriterien ≥ 30 % und ≥ 400 h getrennt vom 30-%-Vergleichsszenario (CFO 2B 1.5, nach Codex R1); Kapazitätssicht offen bis zum Beleg (CFO 1A 1.4); EB1 netto: Gesamtzeit vorher minus nachher, inkl. Prüfung (nach Codex R1); GF-Rangfolge EB1 vor EB3, EB2 als Stufe 1 (GF 2B 1.1, 2B 1.5); SBB-Gründe vermeidbar/nicht vermeidbar (BL 1B 1.6a). Nicht übernommen: €-Spalten (gehören in die Auswahl).

## Annahmen (markiert)
- Ann.2 Berichtsmenge 250–500/Jahr (trägt EB1) · Ann.3 Fraktionen (EB3) · Ann.8 Einarbeitung (EB2) · Ann.15/16 Fehleranteile
- 30 % als Vergleichsszenario für alle Bereiche (Teamregel, nicht Vorgabe)
- Pfeil C3 → B2 abgeleitet (GF 1C 1.2 Nr. 6, GF 2B 1.8 Nr. 5); W1 → A6 abgeleitet, schwach
- Bürostunden verkürzen die Startzeit (GF 1C 1.3) – offen; Terminfindung als Rest-Blocker
- Ob BL-Stunden als PL-Stunden zählen – offen (CFO)
- Agent-Anteil: beleggestützte Hypothesen für EB1 (S50 Klärfälle, Übertragung auf den Bericht abgeleitet) und EB3 (S10 Entsorgeranfragen); EB2 RAG, Agenteneignung offen. Häufigkeit und Typentscheidung → Phase 3
