---
name: projekt-stand
description: Stand des Case Schadinsky pro Datum – Phase, Fragerunden, Präsentationen, offene Entscheidungen
metadata:
  type: project
---

Stand 2026-11-26 (Benchmarks, spät): **Benchmarks PoC Version 2 geschrieben** (Log #16), Nutzer hat V0+ freigegeben. 22 Fälle (5 N, 8 F, 6 K, 3 X), 6 verdeckt. A9 (findet V0+ die Fundstelle?) entscheidet die Agent-Frage. **Nachprüfung durch Prüfer offen.** L11 erledigt (DF25, „Agent oder Workflow" Z53). Der folgende Absatz beschreibt den Stand davor.

Stand 2026-11-26 (Benchmarks, abends): Benchmarks PoC V1 **geprüft, V2 nicht geschrieben** (Nutzungslimit). Prüfprotokoll Abschnitt „Benchmarks PoC": 3 schwer (A/B trägt Agent-Aussage nicht → dritte Variante V0+ mit fester Suche; Ampel/Befund trennen, T1 auch an K; K.-o./Rang widersprüchlich), 9 mittel, 13 leicht. Belege von mir im Volltext bestätigt. Geplanter V2-Zuschnitt: Ausgabeschema + Auswerter, T6/T10 nur als S1/S4, T11-K.-o. aus Monatsdach (22,56 € A / 19,53 € B bei 500 Berichten), 12 € nur Rang, Abschnitt 8 teilen (PoC misst / Pilotschwellen), A5/A7 nur Beobachtung, Gruppe K neu (HBCD und Jahresfrist raus, Parameter/Plan fehlt → F), X verdeckt. Nutzer-Entscheidungen offen: V0+ ja/nein, Stufe 1a prüfen, wer baut Testsatz, echte anonymisierte Unterlagen anfragen (BL 2B 1.5, 1B 1.8b: angeboten, nie angefragt). L11 offen: DF25 und „Agent oder Workflow" Z53 sprechen noch von Erhebung an Testfällen. Codex-CLI nicht installiert.

Stand 2026-11-26 (Benchmarks, vormittags): `05 Lösungsansätze/3 Konzept & PoC/Benchmarks PoC.md` Version 1 (Entscheidungslog #15), **ungeprüft**, Schwellen sind PM-Vorschläge. Nutzer-Entscheidungen: Benchmarks vor dem Bau, wirtschaftliche Kennzahlen gerechnet aus Testergebnissen, Umfang erst breit (Varianten × Stacks × Modelle), **Stichtag 05.12.** zum Kürzen, Testsatz/Schwellen bis 30.11. Testsatz 24 erfundene Fälle (8 N, 8 F, 6 K, 2 X), 6 verdeckt. „Fünf bauen“ ist Annahme des Nutzers, keine Zusagen. Offen: Schwellen bestätigen, wer baut Testsatz, Prüfer + berater-ki + Personas BL/CFO.

Stand 2026-11-26 (Tools): `05 Lösungsansätze/3 Konzept & PoC/Abgleich Probleme – Tool-Stacks.md` **Version 2** nach Prüfer (3 schwer, 7 mittel, 9 leicht eingearbeitet, Nachprüfung offen). Drei Stacks: A n8n+Mistral, B Copilot Studio+Power Automate, C Langdock. Befund nach Recherche (`Recherche Word-Ausgabe und Wissenssuche je Stack.md`, Stufe C, Stichprobe R1/R14 bestätigt): **B bei Stufe 1 nach Dokumentation vorn, nichts getestet.** Word-Vorlage regelbasiert nur in Power Automate (Premium; gesperrt bei MFA-Richtlinie; Vorlage muss in SharePoint Online/OneDrive liegen). n8n Cloud: kein dokumentierter Word-Weg. Langdock: Word nur über das Modell, nicht wiederholgenau; RAG eingebaut. Copilot Studio RAG: 7-MB-Grenze ohne M365-Copilot-Lizenz. n8n Pro monatlich 60 €. B: ohne Vorauszahlung (PAYG) kein hartes Kostendach. A bleibt Arbeitsvorgabe aus Log #9 bis Word-Test + Firmenangaben. **M365-Frage (Plan, Tenant, Copilot, Azure) steht NICHT in Runde 3** (mein Fehler: Grep-Treffer in der Begründungsspalte von R2 3.6 falsch gelesen); DF24 auch nicht, DF25 = 1B R3 3.5. Entscheidungslog #14 (Ebenen). Lehre: Grep-Treffer immer in der Zeile lesen, bevor ich „steht drin“ sage.

Absprache Nutzer 2026-11-26: **Entwicklungs- und Testwerkzeuge ≠ Zielprodukt.** Zum Bauen und Testen darf anderes genutzt werden (z. B. Claude). Leitplanken (EU, AV, Kostendach) gelten für das Zielprodukt. Bei Tool-Aussagen immer sagen, welche Ebene gemeint ist; Messwerte aus dem Test nur dann aufs Zielprodukt übertragen, wenn sie dort gegengeprüft sind.

Stand 2026-11-26: **Phase 3 läuft.** Agent-Frage geklärt (`05 Lösungsansätze/3 Konzept & PoC/Agent oder Workflow je Einsatzbereich.md`): EB1 und EB3 Workflow mit Agent-Baustein, EB2 RAG ohne Agent. K1 nur haltbar als „Workflow + Agent-Baustein“ mit A/B-Messung im PoC („Workflow + Mensch klärt“ gegen „Workflow + Agent“). Offene Nutzerfrage: K1 mit Messung oder EB3 prüfen? Konzept B2 Version 3 (Entscheidungslog #12): Assistent zuerst als Stufe 1a, Bericht 1b = PoC; bindende Berichtsmenge 242–360.

Stand 2026-11-25 (nachts, Team): **Einflüsse & Blockaden analysiert und geprüft** (`04 Probleme/Einflüsse & Blockaden.md`, Prüfprotokoll Teil A + B, Recherche `02 Wissensbasis/Extern/Externe Einflüsse – Recherche 2026-11-25.md`). **`04 Probleme/Problemnetz V2.md`** erstellt (N5 heißt dort **E7**), altes `Problemnetz.md` bis zur Freigabe maßgeblich. **Wartet auf Nutzer:** V2 maßgeblich ja/nein (dann E7 in CLAUDE.md, 39/58 überall nachziehen), D4→W1 auf u, Fragentausch Runde 3 (E7-Anteil gegen B3b). Lehre: Deutungen von Agenten erst nach dem Prüfer melden, nicht nur Zitate gegenlesen.

Stand 2026-11-25 (spät, Team): **Strategievergleich W1 fertig** (#13): GF-Viertel = Zielwert, nicht Pflicht. Alle drei Fassungen kommen auf den Bericht (~600–1.400 h bei 30 %). Offen: Nachbesserungen B2 (Freigabe-h raus, Laborlayout = Workflow), EB2 = Workflow, Problemkosten Z. 426; Runde-3-Frage „wer prüft, Anteil PL-h“ fehlt. Nutzer will lange Analysen mit Neben-/Folgeeffekten und Engpässen, offen gesammelt mit Kennung.

Stand 2026-11-25: Tor 1 freigegeben (Entscheidungslog #10, #11). Nutzer sagte: „autonom weiter, bei Fragen Codex“ — Richtungsfragen an Codex. Push nur mit Nutzer-OK (jedes Mal fragen). Team arbeitet parallel → vor Arbeit pullen.

Stand 2026-11-21: Szenario K1 gewählt (Entscheidungslog #6). Kein Gemini ohne ausdrückliche Freigabe.

**Why:** Abgabe 16.12.; ab 25.11. nur drei Wochen für Phase 3 und 4.
**How to apply:** Phase 3 straff halten, nächstes Ziel Tor 2. Runde-3-Fragen (Versand durch Nutzer bis 28.11.) liefern Berichtsmenge und Prüfzeit; DF25 (Klärfälle) und DF24 (unbekannte Entsorger) fehlen dort. Siehe [[dozent-zahlen-endgueltig]].
