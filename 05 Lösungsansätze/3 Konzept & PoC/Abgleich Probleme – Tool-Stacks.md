---
typ: analyse
status: entwurf
stand: 2026-11-26
verantwortlich: projektmanager
tags: [phase-3, werkzeuge, stack, poc, dauerbetrieb, schwachstellen, leitplanken]
quelle: "Schwachstellen S01–S50, Problemkosten 1b, Tool-Screening Impuls 2, Tool-Marktscan außerhalb Impuls 2, Leitplanken, Konzept B2 Abschnitt 5"
---

# Abgleich Probleme – Tool-Stacks

Stand 26.11.2026, Projektmanager. Gleicht die Schwachstellen aus [[Schwachstellen]] mit den Werkzeugen aus [[Tool-Screening Impuls 2]] und [[Tool-Marktscan außerhalb Impuls 2]] ab. Bezug: Auftragsschritt 3 (PoC technisch prüfen) und 4 (Dauerbetrieb), [Issue #6](https://github.com/zaole05-stack/schadinsky-case/issues/6).

> [!warning] Status
> Entwurf. **Nicht vom Prüfer geprüft, `berater-ki` nicht befragt.** Alle Tool-Merkmale sind Herstellerangaben (Stufe C) aus den beiden Recherche-Notizen. `[PM, nicht belegt]` = eigene Einschätzung ohne Quelle, vor der Abgabe gegenlesen. Kein Stack wurde gebaut oder getestet.

## 0 Drei Ebenen: Entwicklung, Test, Zielprodukt
Absprache mit dem Nutzer, 26.11.2026. **Alle Bewertungen ab Abschnitt 3 gelten für das Zielprodukt.** Zum Entwickeln und Testen dürfen andere Werkzeuge genutzt werden, zum Beispiel Claude.

| Ebene | Was dort läuft | Was gilt |
|---|---|---|
| Entwicklung | Womit das Team baut: Claude, Codex, Skripte | freie Wahl, solange keine echten Firmendaten hineingehen |
| Test (PoC) | Was die Testfälle verarbeitet | frei für alles, was nicht vom Werkzeug abhängt |
| Zielprodukt | Was bei Schadinsky dauerhaft läuft | alle [[Leitplanken für KI-Agenten]]: EU, AV-Vertrag, kein Training (CFO 2B 1.3b), festes Kostendach (CFO 1C 1.1), kein IT-Personal (GF 1A 1.3) |

**Was sich aus dem Test auf das Zielprodukt übertragen lässt** `[PM, nicht belegt]`:

| Unabhängig vom Werkzeug (frei testbar) | Abhängig vom Werkzeug (nicht übertragbar) |
|---|---|
| Ablauf und Reihenfolge der Schritte | Lesequalität bei Labor-PDFs |
| Prüfregeln und Ampellogik | Zuverlässigkeit des Agent-Bausteins |
| Aufbau des Vergleichs „Mensch klärt“ gegen „Agent klärt“ | Kosten je Bericht |
| Prompts und Datenstruktur, wenn modellneutral geschrieben | Word-Ausgabe und Freigabe-Schritt |
| | gemessene Zeitersparnis, soweit sie an der Qualität des Entwurfs hängt |

**Risiko:** Die CFO verlangt ≥ 30 % weniger Bearbeitungszeit, gemessen an echten Vorgängen (CFO 2B 1.5). Eine Messung mit einem Testmodell belegt diesen Wert nicht für das Zielmodell.

**Vorschlag:**
- Entwickeln und Logik testen mit dem Testwerkzeug.
- Am Ende dieselben 5–10 Testfälle einmal auf dem Zielmodell laufen lassen (Qualität, Kosten je Bericht).
- Fehlt die Zeit: im Bericht als Einschränkung nennen und als erste Aufgabe des Piloten einplanen.
- Wird die Logik zuerst in Code gebaut, kostet die Übertragung in n8n oder Power Automate eigene Zeit. Sie ist im Zeitplan nicht eingerechnet.

**Offen:** Wird im PoC etwas Lauffähiges gebaut oder die Machbarkeit auf dem Papier geprüft ([Issue #1](https://github.com/zaole05-stack/schadinsky-case/issues/1))? Davon hängt ab, wie viel Testwerkzeug nötig ist.

## 1 Was Werkzeuge überhaupt lösen können
| Typ im Register | Anzahl | Folge für die Toolwahl |
|---|---|---|
| ohne KI | 27 | **Kein Stack löst sie.** Organisation, Vertrag, Gewohnheit (z. B. S06 Checkliste, S07 Prüferkreis, S20 Vollmacht, S33 Zeiterfassung) |
| Workflow | 20 | brauchen feste Abläufe, Extraktion, Regeln, Erinnerungen |
| Agent | 3 | S50, S14, S10: Abweichungsfälle, Häufigkeit zum Teil offen (DF24, DF25) |

Die Toolwahl entscheidet also über 23 von 50 Schwachstellen, und der Agent-Teil ist der kleinste. S06 (Checkliste) ist Voraussetzung für S04, S05 und die Ampel: Ohne sie nützt kein Stack.

## 2 Welche Fähigkeit welches Problem braucht
| Nr. | Fähigkeit | Schwachstellen | Problem-ID | Stufe in Konzept B2 |
|---|---|---|---|---|
| F1 | Tabellen und Text aus PDF lesen | S01, S11, S16 | B1, C4, B5, E1 | 1b, 2 |
| F2 | Regelprüfung und Abgleich (Nummern, Einheiten, Grenzwerte, Mengen, Formalien) | S04, S05, S08, S12, S13, S19, S44 | B3a, B3b, E1, B11, E4 | 1b, 2 |
| F3 | Entwurf in der **eigenen Word-Vorlage**, Wert mit Quelle (BL 1A 1.5) | S03 | B1 | 1b |
| F4 | Suche in eigenen Dokumenten mit Fundstelle (RAG) | S24, S26, S15, Bausteine in S03 | A3-Wissen, C3 | 1a |
| F5 | Agent-Baustein: offener Weg, mehrere Quellen, Limit, Übergabe | S50, S14, S10 | B1/E2, E1, B5 | 1b, 2 |
| F6 | Freigabe durch Menschen vor jedem Versand, Entwurf in Outlook | alle mit Außenkontakt | – | 1b, 2 |
| F7 | Fristen und Erinnerungen | S09, Nachfassen in S10 | B6, B5 | 2 |
| F8 | hartes Kostendach, Protokoll je Lauf | Leitplanke (CFO 1C 1.1), Messung (CFO 1A 1.4) | – | alle |

Nicht lösbar mit den geprüften Werkzeugen: S17 und S18 (eANV/ZEDAL, keine öffentliche Schnittstelle gefunden), S46 und S48 (bauAV im Pilot tabu, GF 2B 1.4a), S47 (DATEV tabu, CFO 2B 1.3a).

## 3 Die Stacks
Nur Werkzeuge, die das K.-o.-Screening überstanden haben (K1 ohne IT-Personal, K2 EU/AV/kein Training).

| | **Stack A: n8n + Mistral** | **Stack B: Microsoft** | **Stack C: Langdock** |
|---|---|---|---|
| Orchestrierung | n8n Cloud Pro | Copilot Studio + Power Automate Premium | Langdock Workflows + Agenten |
| Modell | Mistral (La Plateforme) | Azure OpenAI in der EU Data Boundary | über Langdock, je Modell EU prüfen |
| Gedächtnis | SharePoint/OneDrive | SharePoint/OneDrive | SharePoint/OneDrive |
| Neue Verträge | 2 (n8n, Mistral) | 0 neue Anbieter, neue Produkte | 1 |
| Kosten/Monat, Pilot | n8n 50 € (nur Jahrespreis gelistet) + Modell mit Limit ≤ 500 € | 173,30 € Paket + 1 × Premium (15 $) | 3 × 29 € = 87 € + Modell mit Limit `[E]` |

Alle drei liegen unter dem Planwert von 600 €/Monat. Credits bei Stack B: 250–360 Berichte × 300–500 Credits `[Annahme aus dem Screening]` = 6.250–15.000 Credits/Monat `[E]`, das Paket hat 25.000.

## 4 Abgleich Fähigkeit × Stack
| Fähigkeit | Stack A | Stack B | Stack C |
|---|---|---|---|
| F1 PDF lesen | Modellaufruf; Qualität an Labortabellen ungetestet | AI Builder im Flow oder Document Intelligence; ungetestet | Modell liest PDF; Tabellenqualität unklar |
| F2 Regeln | ja | ja | ja `[PM, nicht belegt]` |
| **F3 Word-Vorlage** | **Lücke:** kein Word-Node, nur Umweg | vermutlich über Power-Automate-Konnektor, **nicht geprüft** | unklar |
| **F4 RAG** | **Lücke:** braucht einen Vektorspeicher als weiteren Baustein `[PM, nicht belegt]` | SharePoint als Wissensquelle eingebaut | Wissensablage vorhanden, SharePoint-Zugriff nur lesend unklar |
| F5 Agent | KI-Agent-Knoten | generative Orchestrierung | Agenten |
| F6 Freigabe | ausgereift, auch per Outlook/Teams | Konnektor noch **Preview** | nur aus Suchauszug belegt |
| F7 Fristen | ja | ja | ja `[PM, nicht belegt]` |
| F8 Kostendach | hart über Mistral-Limit; n8n Festpreis | hart: Sperre bei 125 % ohne Pay-as-you-go | hart in € je Workspace, Workflow, Agent |
| Pilot: keine Vorauszahlung (CFO 2B 1.5) | unklar, nur Jahrespreis gelistet | **Kollision:** Paket vorab bezahlt | erfüllt, monatlich |
| „Keine neue Insel“ (GF 1A 1.3) | neue Plattform | im Tenant | neue Plattform |
| EU-Auflagen | Frankfurt, klar | Flex Routing aus, Bing aus, kein Claude; Power Platform braucht EU-Region **und** EU-Rechnungsadresse | „die meisten Modelle“ in der EU, je Modell prüfen |

## 5 Welcher Stack zu welchem Problembereich
| Bereich | Kritische Fähigkeit | Passt am besten | Grund |
|---|---|---|---|
| **Cluster a, Stufe 1b Bericht** (S01, S03–S05, S50; B1 Rang 1, 2.000–4.000 h) | F3 Word, F1 Extraktion | offen zwischen A und B | A hat Freigabe und Datenstandort klar, aber die Word-Lücke trifft genau das Kernprodukt. B hat Word und SharePoint vermutlich im Haus, aber Preview-Freigabe und Vorauszahlung |
| **Stufe 1a Assistent** (S24, S26; A3 + C3 Rang 4) | F4 RAG | B oder C | A braucht dafür einen Zusatzbaustein. Alternativ M365 Copilot Business (21,84 €/Nutzer monatlich), dann ohne Eigenbau, aber kein Agent |
| **Cluster Entsorgung, Stufe 2** (S10, S14, S11, S16, S09, S19, S13) | F5, F6, F7, Outlook | A oder B, kein klarer Unterschied | E-Mail-lastig; Outlook-Anbindung haben beide. A hat die reifere Freigabe |
| eANV, bauAV, DATEV (S17, S18, S46–S48) | Schnittstelle | keiner | fehlt oder tabu |

## 6 Was zusammenpasst und was nicht
**Passt:**
- **Stack B in sich:** ein Anbieter, ein Tenant, Word, SharePoint, Outlook. Document Intelligence oder AI Builder ohne neuen Vertrag.
- **n8n + Mistral:** einzige belegte Kombination aus offener Orchestrierung und hartem Modell-Limit.
- **Langdock allein:** Orchestrierung, Modell, Freigabe und Limit in einem Vertrag.
- **CSV-Lieferung der zwei Labore** (BL 1A 1.3) passt zu jedem Stack und spart F1 dort ganz.

**Passt nicht (im Zielprodukt, siehe Abschnitt 0):**
- **n8n + Azure OpenAI:** kein hartes Kostendach, Budgets melden nur.
- **Foundry Agent Service** in jeder Kombination: gleiche Lücke.
- **Copilot Studio + Claude:** derzeit außerhalb der EU Data Boundary.
- **n8n + Copilot Studio**, **n8n + Langdock:** zwei Orchestrierungen, doppelte Verträge, kein Zusatznutzen.
- **Langfuse** zu Stack B oder C: doppelt, deren Protokolle reichen vermutlich. Nur zu Stack A sinnvoll.
- **Document Intelligence zu Stack A oder C:** eigenes Azure-Abo als dritter Vertrag. Menge läge unter der Freigrenze: 2.500–5.000 Seiten/Jahr `[Annahme 10 Seiten je Bericht]` = 208–417 Seiten/Monat `[E]`, frei sind 500.
- **Power Automate + Modell per HTTP ohne Agent-Plattform:** billigster Weg für die 20 Workflow-Zeilen, aber ohne Agent-Baustein. Erfüllt den Auftrag nicht (Prüffrage 2).

## 7 Bewertung
- **Die Wahl „n8n + Mistral“ aus dem Screening ist funktional schwächer begründet als dort dargestellt.** Ihre Gründe sind Datenstandort, Preis-Klarheit und „passt zum Plan“. Bei den zwei Fähigkeiten, an denen Stufe 1 hängt (Word-Vorlage für 1b, RAG für 1a), hat Stack A die Lücken, Stack B nicht.
- **Für Stack B fehlen drei Tatsachen aus der Firma:** M365-Plan und Tenant-Standort, Ablageort der Berichte (lokaler Server oder SharePoint, Widerspruch #7), Bereitschaft zur Vorauszahlung im Pilot. Ohne sie ist B nicht wählbar.
- **Der Ablageort ist für den PoC weniger kritisch als für den Dauerbetrieb.** Pilotdaten müssen ohnehin anonymisiert und Bundesobjekte entfernt werden (BL 2B 1.5). Die 20–30 Vorgänge können in eine eigene Pilot-Bibliothek. Im Dauerbetrieb braucht jeder Cloud-Stack einen Weg zum lokalen Server `[PM, nicht belegt]`.
- **Empfehlung:** PoC mit Stack A wie geplant (Entscheidungslog #9), **wenn** der Word-Test als erster Schritt besteht. Stack B als Dauerbetriebs-Variante in Schritt 4 ausarbeiten, nicht als verworfen führen. Stack C als Rückfall, falls Word in A scheitert und die Firmenangaben für B fehlen.
- **Gegenposition:** Für die Firma wäre ein reiner Workflow in Power Automate das billigste Mittel für den größten Teil der Stunden. Der Agent-Baustein (S50) muss seinen Zusatznutzen im A/B-Vergleich erst zeigen ([[Agent oder Workflow je Einsatzbereich]]).

## 8 Offen
| # | Offen | Entscheidet über | Wo klären |
|---|---|---|---|
| 1 | Word-Vorlage füllen in n8n und in Power Automate | Stack für Stufe 1b | technischer Test, `recherche` |
| 2 | M365-Plan, Tenant-Standort, Copilot-Lizenzen, Azure-Abo | Stack B überhaupt | Zusatzfrage im Entwurf Runde 3 ([[Fragen 1B – Fassung 1]]), noch nicht verschickt |
| 3 | Ablageort der Berichte (Widerspruch #7) | F4 und Dauerbetrieb | 1B R2 3.2 |
| 4 | Extraktionsqualität an echten Labor-PDFs je Stack | F1 | PoC, 5–10 Berichte |
| 5 | n8n Pro und Copilot-Studio-Paket monatlich ohne Vorauszahlung | Pilot-Leitplanke | Anbieter |
| 6 | Vektorspeicher für RAG in n8n: welcher, EU, Preis | Stufe 1a mit Stack A | `recherche` |
| 7 | Langdock: SharePoint nur lesend, Word-Ausgabe, EU je Modell | Stack C | Anbieter |
| 8 | Häufigkeit der Klärfälle (DF25), Anteil unbekannter Entsorger (DF24) | ob F5 überhaupt gebraucht wird | BL |

Siehe auch: [[Tool-Screening Impuls 2]], [[Tool-Marktscan außerhalb Impuls 2]], [[Konzept B2 – Bürozeit der PL senken]], [[Agent oder Workflow je Einsatzbereich]], [[Leitplanken für KI-Agenten]], [[Schwachstellen]], [[Problemkosten]]
