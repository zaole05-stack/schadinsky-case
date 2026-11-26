---
typ: analyse
tags: [phase-3, agent, workflow, rag, einsatzbereiche, k1]
stand: 2026-11-25
status: entwurf
---

# Agent oder Workflow je Einsatzbereich

Stand 25.11.2026. Technische Einordnung von EB1–EB3 aus [[Ansatzpunkte W1]] durch `berater-ki` (simuliert, **keine Quelle**) mit Zweitmeinung von Codex ([[Codex-Agent-oder-Workflow-20261125-185023]], 🟡). Belege vom Projektmanager stichprobenartig im Volltext geprüft (BL 1B 1.2, BL 2B 1.5, GF 2B 1.7: stimmen). Maßstab: [[KI-Agent vs. Chatbot vs. Workflow]], „ein Agent lohnt sich erst, wenn der Lösungsweg vorher nicht feststeht“. Werkzeuge und Abbruchregeln sind **Vorschläge**.

## Ergebnis
| Bereich | Urteil | Agent-Anteil | Woran er hängt |
|---|---|---|---|
| **EB1 Bericht** (K1, Stufe 1b) | **Workflow mit Agent-Baustein** | schmal, abgeleitet: interne Klärung widersprüchlicher Werte und fehlender Unterlagen (S50) | Anteil der **intern recherchierbaren** Klärfälle und deren **zusätzliche** Ersparnis gegenüber „Workflow markiert rot, Mensch klärt“ (DF25) |
| **EB2 Recherche** (Stufe 1a) | **kein Agent, RAG** | nicht belegt | Anteil mehrstufiger Recherchen; Recherchezeit nie beziffert |
| **EB3 Entsorgeranfragen** (Stufe 2) | **Workflow mit Agent-Baustein** | besser belegt als EB1: Suchstrategie ändern bei Absagen, zurückgezogenen Angeboten, Zusatzparametern (BL 1B 1.3, BL 1B 1.1d) | Anteil der Fraktionen, bei denen die Suchstrategie wirklich wechselt; Anteil unbekannter Entsorger (DF24) |

**Beide Agent-Bausteine sind Abweichungsfälle, kein Normalablauf** ([[Schwachstellen]], Muster 6). Der stärkste belegte Agent-Fall im Case, die SBB-Nachforderung (S14), liegt außerhalb von EB1–EB3.

## EB1 – Teilschritte
| Teilschritt | Typ | Weg fest? / Beleg |
|---|---|---|
| Laborwerte aus PDF übernehmen, Probe und Raum zuordnen | Workflow mit KI-Extraktion | ja; Labore bekannt, je eigenes Layout, zwei könnten CSV liefern (BL 1A 1.3) |
| Abgleich Probennummer, Raum, Plan, Einheiten, Grenzwerte, Alter, Vollständigkeit; Ampel | Workflow | ja; „locker abfangen“ (BL 1A 1.4, BL 2B 1.4); Ampel im Zweifel rot (BL 1A 1.5) |
| Checkliste B10 und Grenzwerttabelle pflegen | ohne KI | BL 2B 1.4 |
| Textbausteine und Altgutachten finden, Passung prüfen | RAG | heute Windows-Suche, „meistens fragt man dann doch einen Kollegen“ (BL 1B 1.2) |
| Entwurf in der Word-Vorlage, jeder Wert mit Quelle | Workflow | BL 1A 1.5 |
| **Klärfälle:** widersprüchliche Parallelproben. Fehlende Pläne oder Parameter erkennt eine feste Regel; im PoC sind sie Regelfehler, kein Agent-Fall ([[Benchmarks PoC]] Abschnitt 5, Stand 26.11.) | **Agent, bedingt** | Testfälle BL 2B 1.5; Grenzfälle „uneindeutige Laborwerte, Worst-Case-Annahme ja oder nein“ (GF 2B 1.7). Optionen nennt BL für Entsorgungsnachweise (BL 2B 1.3), **Übertragung auf den Bericht abgeleitet**. Materialtrennung gehört nicht zur Berichtsklärung |
| Bewertung, Einstufung, Empfehlung, Freigabe, Signatur | Mensch | GF 2B 1.3, BL 2B 1.4 |

**Agent-Baustein:** Die Regelstufe setzt das Flag. Der Agent sucht intern nach einer Erklärung (Probenzuordnung, mobiplan-Notizen, Pläne, Altgutachten); welche Quelle er als Nächstes öffnet, hängt vom letzten Fund ab. Er legt dem PL Optionen mit Belegen vor. Abbruch nach höchstens sechs Durchläufen, bei fehlendem Fortschritt oder nötiger Einstufung; nichts verlässt das Haus ohne Freigabe (GF 1A 1.2, CFO 2B 1.3a).

## EB3 – Teilschritte
| Teilschritt | Typ | Weg fest? / Beleg |
|---|---|---|
| Anfrage vorbereiten (Schlüssel, Menge, Analysen) | Workflow | BL 1B 1.3 |
| Bekannte Entsorger anfragen | Workflow | BL kennt sie und fragt „gezielt“ an (BL 1B 1.3) |
| Rückläufe erfassen, Fristen, Nachfassen als Erinnerung; nächster Anbieter aus fester Liste | Workflow | Absagequote allein macht den Weg nicht offen (Codex) |
| Angebote aus PDFs extrahieren, Preisspiegel | Workflow mit KI-Extraktion | BL 1A 1.3, BL 1B 1.1c |
| **Suchstrategie ändern:** unter drei Angeboten, Zusatzparameter der Anlage, Angebot zurückgezogen | **Agent, bedingt** | BL 1B 1.3 („fängt alles von vorne an“), BL 1B 1.1d. Dass neue Entsorger gesucht werden, ist **abgeleitet** (so auch S10) |
| Vergabeempfehlung, Preise, Vergabe | Mensch | GF 2B 1.3; „Entscheiden tut der Bauherr“ (BL 1B 1.3) |

**Hinweis:** Codex stuft „Absagen und Schweigen“ als Workflow ein, solange nur der nächste Anbieter angeschrieben wird. Das ist enger als die Zeile S10 im Register („Agent“). Register bei Gelegenheit nachziehen.

## Gesamtfrage: K1 oder EB3 als PoC?
- **EB3 hat den klareren Agent-Fall, K1 den Business Case.** EB3 allein (B5) bräuchte 53–111 % Ersparnis für 400 h ([[Konzept B2 – Bürozeit der PL senken]], Stufe 2); der GF setzt Berichte vor Abfallmanagement (GF 2B 1.1).
- **K1 als reines Agent-Szenario ist nicht haltbar**, als „Workflow plus Agent-Baustein, dessen Zusatznutzen der PoC misst“ schon (berater-ki und Codex einig).
- **Bedingungen dafür:** (1) Workflow ehrlich als Workflow benennen, (2) Agent auf Klärfälle begrenzen mit Limit und Übergabe, (3) im PoC an denselben Klärfällen **„Workflow + Mensch klärt“ gegen „Workflow + Agent“** messen (Gesamtzeit, Fehler, Prüfaufwand, CFO 1A 1.4). **Seit 26.11. überholt:** Dazu kommt als dritte Variante „Workflow mit fester Suche“ (V0+). Erst der Vergleich V0+ gegen Agent beantwortet die Agent-Frage, und Zeit misst der PoC nicht ([[Benchmarks PoC]] Abschnitt 3 und 7, Log #16, #17), (4) Zuverlässigkeit als K.-o. (GF 1A 1.4).
- **Stärkste Gegenposition:** Die Klärfälle sind bei K1 nicht gezählt (DF25), die schweren sind „immer rot“ und gehen an den Menschen. Übrig bleibt ein Rechercheassistent mit Optionsliste, dessen Gewinn gegenüber „rot, PL klärt“ nicht belegt ist.

## Offen
- Klärfälle je 20 Standardberichte, davon intern recherchierbar (DF25): BL. Die erfundenen Testfälle im PoC liefern diese Häufigkeit nicht ([[Benchmarks PoC]] Abschnitt 5, Stand 26.11.); sie kommt nur aus Frage 1B R3 3.5 oder aus echten Vorgängen (BL 2B 1.5).
- Anteil unbekannter Entsorger und Strategiewechsel je Fraktion (DF24): BL.
- Zahl der Labore (1B R3 3.4), Berichtsmenge (bauAV-Auszug, CFO).
- Methodik-Zeile „unbekannte Laborlayouts = Agent“ nicht in die Abgabe (nicht belegt, BL 1A 1.3).
