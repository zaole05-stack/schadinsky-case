---
name: projekt-stand
description: Stand des Case Schadinsky pro Datum – Phase, Fragerunden, Präsentationen, offene Entscheidungen
metadata:
  type: project
---

Stand 2026-11-26 (Tools): `05 Lösungsansätze/3 Konzept & PoC/Abgleich Probleme – Tool-Stacks.md` (Entwurf, ungeprüft). Drei Stacks: A n8n+Mistral, B Copilot Studio+Power Automate, C Langdock. Befund: A hat Lücken bei Word-Vorlage und RAG, B fehlen Firmenangaben (M365-Plan, Tenant, Ablageort). Empfehlung PoC mit A, wenn Word-Test besteht. Offen: Prüfer und berater-ki noch nicht drüber.

Absprache Nutzer 2026-11-26: **Entwicklungs- und Testwerkzeuge ≠ Zielprodukt.** Zum Bauen und Testen darf anderes genutzt werden (z. B. Claude). Leitplanken (EU, AV, Kostendach) gelten für das Zielprodukt. Bei Tool-Aussagen immer sagen, welche Ebene gemeint ist; Messwerte aus dem Test nur dann aufs Zielprodukt übertragen, wenn sie dort gegengeprüft sind.

Stand 2026-11-26: **Phase 3 läuft.** Agent-Frage geklärt (`05 Lösungsansätze/3 Konzept & PoC/Agent oder Workflow je Einsatzbereich.md`): EB1 und EB3 Workflow mit Agent-Baustein, EB2 RAG ohne Agent. K1 nur haltbar als „Workflow + Agent-Baustein“ mit A/B-Messung im PoC („Workflow + Mensch klärt“ gegen „Workflow + Agent“). Offene Nutzerfrage: K1 mit Messung oder EB3 prüfen? Konzept B2 Version 3 (Entscheidungslog #12): Assistent zuerst als Stufe 1a, Bericht 1b = PoC; bindende Berichtsmenge 242–360.

Stand 2026-11-25 (nachts, Team): **Einflüsse & Blockaden analysiert und geprüft** (`04 Probleme/Einflüsse & Blockaden.md`, Prüfprotokoll Teil A + B, Recherche `02 Wissensbasis/Extern/Externe Einflüsse – Recherche 2026-11-25.md`). **`04 Probleme/Problemnetz V2.md`** erstellt (N5 heißt dort **E7**), altes `Problemnetz.md` bis zur Freigabe maßgeblich. **Wartet auf Nutzer:** V2 maßgeblich ja/nein (dann E7 in CLAUDE.md, 39/58 überall nachziehen), D4→W1 auf u, Fragentausch Runde 3 (E7-Anteil gegen B3b). Lehre: Deutungen von Agenten erst nach dem Prüfer melden, nicht nur Zitate gegenlesen.

Stand 2026-11-25 (spät, Team): **Strategievergleich W1 fertig** (#13): GF-Viertel = Zielwert, nicht Pflicht. Alle drei Fassungen kommen auf den Bericht (~600–1.400 h bei 30 %). Offen: Nachbesserungen B2 (Freigabe-h raus, Laborlayout = Workflow), EB2 = Workflow, Problemkosten Z. 426; Runde-3-Frage „wer prüft, Anteil PL-h“ fehlt. Nutzer will lange Analysen mit Neben-/Folgeeffekten und Engpässen, offen gesammelt mit Kennung.

Stand 2026-11-25: Tor 1 freigegeben (Entscheidungslog #10, #11). Nutzer sagte: „autonom weiter, bei Fragen Codex“ — Richtungsfragen an Codex. Push nur mit Nutzer-OK (jedes Mal fragen). Team arbeitet parallel → vor Arbeit pullen.

Stand 2026-11-21: Szenario K1 gewählt (Entscheidungslog #6). Kein Gemini ohne ausdrückliche Freigabe.

**Why:** Abgabe 16.12.; ab 25.11. nur drei Wochen für Phase 3 und 4.
**How to apply:** Phase 3 straff halten, nächstes Ziel Tor 2. Runde-3-Fragen (Versand durch Nutzer bis 28.11.) liefern Berichtsmenge und Prüfzeit; DF25 (Klärfälle) und DF24 (unbekannte Entsorger) fehlen dort. Siehe [[dozent-zahlen-endgueltig]].
