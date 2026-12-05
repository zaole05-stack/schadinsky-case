---
typ: übersicht
tags: [start, moc]
stand: 2026-11-08
---

# Case Schadinsky – Start

> [!important] Was wir wirklich liefern müssen
> Nicht „das Unternehmen optimieren“, sondern: **2–3 Einsatzbereiche für KI-Agenten** finden, **ein** Szenario im **Proof of Concept** prüfen (betriebswirtschaftlich + technisch) und die **Eckpunkte für den Dauerbetrieb** skizzieren. → [[Kernaufgabe]]

## Nächste Termine
| Datum | Was |
|---|---|
| **16.12.2026** | Deadline Abgabe |
| **17.12. (Do) / 18.12. (Fr)** | Teilprüfung 1: Empfehlungen (I+K1 Do, I+K2 Fr) |
| **21.1./28.1. (Do) bzw. 22.1./29.1. (Fr)** | Teilprüfung 2: Reflexionsgespräch |

Details: [[Meilensteine & Termine]]

## Vorgehen des Teams
**Verstehen → Probleme → Lösungsideen → Prüfen.** Wir starten nicht mit einer Lösung. Wöchentliche Fragerunden (≤ 15 Fragen, Gruppe **1B**). Agenten-Team: Projektmanager, Analyst, Fragen-Agent, Recherche, Quantifizierer, Prüfer (`.claude/agents/`).

## Das Unternehmen in 30 Sekunden
Ingenieurbüro für Gebäudeschadstoffe in Berlin, gegründet 1997, 17–18 Mitarbeitende, 1,79 Mio. € Umsatz (2025). **Engpass ist laut GF Kapazität, nicht Nachfrage**: geschätzt 10–15 % der Anfragen werden abgelehnt, nicht nur aus Kapazitätsgründen (GF 1C 1.3); Projektleiter verbringen grob 40–50 % ihrer Zeit im Büro (GF 1C 1.1). Beides ist nicht gemessen. Die Rendite sinkt (14 % → 11 %); als Ursache nennen GF und CFO die Personalkosten (GF 1B 1.6a, CFO 2B 1.5). → [[Schadinsky GmbH – Profil]], [[Kennzahlen & Finanzen]]

## Navigation
**01 Auftrag & Projekt:** [[Kernaufgabe]] · [[Meilensteine & Termine]] · [[Vorgehensmodell]] · [[Projektplan]] · [[Entscheidungslog]] · [[Teamrollen]]

**02 Wissensbasis** (Phase Verstehen)
- Unternehmen: [[Schadinsky GmbH – Profil]] · [[Kennzahlen & Finanzen]] · [[Leistungen & Kundengruppen]] · [[Personal & Kapazität]]
- Personen: [[Ernie Schadinsky]] · [[Gisela von Alexingen]] · [[Matteo Blanco]]
- Prozesse: [[Dokumentenfluss]] · [[Prozess – Projekt End-to-End]] · [[Prozess – Schadstoffbericht]] · [[Prozess – Abfallmanagement & Entsorgung]] · [[Prozess – Angebot bis Zahlung]] · [[Ist-Prozess Laborwerte bis Gutachten]] · Muster des Dozenten: [[Muster – Kurzbericht Schadstofferkundung]] · [[Muster – Auftrag an Entsorger]]
- IT & Daten: [[IT-Systeme & Daten]]
- Extern: [[Business Network & Akteure]] · [[Nachweisverfahren – 3 Szenarien]] · [[Praxisbeispiel EPS-Dämmung mit HBCD]] · [[Marktdaten Abfall & Bau]] · [[Behörden, Register & Schnittstellen]] · [[Berliner Vorgaben Bauabfall (Merkblätter 2 & 4)]] · [[Leitfaden Rückbau- und Entsorgungskonzept]] · [[Pohland & Kühl 2025 – Abfallmanagement am Bau]] · [[EU AI Act – Einordnung PoC]]
- Methodik: [[KI-Agent vs. Chatbot vs. Workflow]] · [[Business Benefit & AI Benefit Matrix]] · [[Enterprise AI Playbook (Stanford 2026)]] · [[Impuls 1 – Analyse & Ansatzpunkte]] · [[Impuls 2 – KI-Agents (Bausteine & Tools)]] · [[Impuls 3 – Einbettung KI-Agent]] · [[Checkliste für KI-Agenten]] · [[KI-Governance & EU AI Act]]
- Nachschlagen: [[Glossar]] · [[Quellenverzeichnis]]

**03 Interviews**
- Iteration 1: [[Interview Iteration 1 – Ernie Schadinsky]] · [[Interview Iteration 1 – Gisela von Alexingen]] · [[Interview Iteration 1 – Matteo Blanco]]
- Iteration 2: [[Fragen 1B – Teamentwurf]] · [[Fragen 1B – Entwurf]] (Runde 2 verpasst, keine Daten)
- [[Fragenregister]]

**04 Probleme:** [[Schwachstellen]] · [[Problemnetz]] · [[Widersprüche & Datenlücken]] · [[Offene Fragen Iteration 2]]

**05 Lösungsansätze:** 1 Ideen: [[Kandidaten Einsatzbereiche]] · 2 Auswahl: [[Leitplanken für KI-Agenten]] · [[Bewertungsmatrix]] · [[Annahme Standardberichte pro Jahr]] · 3 Konzept & PoC: [[Konzept B2 – Bürozeit der PL senken]] (Entwurf) · [[Baustein – Wissensbasis mit Pflege-Agent]] (Entwurf, dynamischer Baustein) · 4 Dauerbetrieb: [[Prüfraster Dauerbetrieb]] (Entwurf)

**06 Abgabe:** Bericht · Folien TP 1 · Vorbereitung TP 2 (*noch leer*)

**07 Arbeitsplätze** (Entwürfe, ungeprüft): [[Arbeitsplatz Elouan]] · [[Arbeitsplatz Ole]]

## Kernbefunde aus Iteration 1
1. **Kapazitätsengpass bei Projektleitern (W1) ist das meistgenannte Problem.** Als Folge ist er gut belegt, als Ursache kaum: Seine Wirkungen auf Fehler, Wissen und Rendite sind abgeleitet oder unbelegt (→ [[Problemnetz]], [[Prüfprotokoll]]).
2. **Berichte entstehen durch Abschreiben** (B1): ca. 1 Arbeitstag je Standardbericht, davon ~70 % Regelarbeit.
3. **Abfallmanagement ist der größte Schmerz** mit einstelligem Deckungsbeitrag; Nachforderungen der SBB bei jedem 5. Einzelnachweis.
4. **Klare Leitplanken**: Agent darf zuarbeiten, nicht entscheiden. Alles, was das Haus verlässt, braucht menschliche Freigabe.
5. **Harte Wirtschaftlichkeitsgrenzen**: Pilot ≤ 10 T€ extern, Betrieb ≤ 20–30 T€/Jahr, Payback ≤ 12 (max. 18) Monate, Baseline-Messung Pflicht.
