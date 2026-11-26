---
typ: recherche
status: entwurf
stand: 2026-11-26
tags: [recherche, tools, marktscan, poc, dauerbetrieb, m365, leitplanken, konversion, beobachtung, kostendach]
quelle: "Externe Recherche 26.11.2026 (Stufen A/B/C je Zeile); Case-Fakten: GF 1A 1.3, GF 1A 1.4, CFO 1A 1.3, CFO 1C 1.1, CFO 2B 1.3a, CFO 2B 1.3b, BL 1A 1.3, BL 2B 1.7"
---

# Tool-Marktscan außerhalb Impuls 2

Recherche-Agent, 26.11.2026. Gesucht wurden Werkzeuge, die **nicht** in [[Impuls 2 – KI-Agents (Bausteine & Tools)]] stehen. Die Impuls-2-Tools prüft [[Tool-Screening Impuls 2]]. Ausgeschlossen sind deshalb unter anderem n8n, Langflow, Make, Zapier, Dify, Flowise, Copilot Studio, Copilot Agent Builder, Microsoft Agent Framework, LangGraph, LlamaIndex, Obsidian, Notion und die Modellfamilien der Folien 24–26.

**Stufen:** A = Beleg (Wissenschaft, amtlich, Fachjournalismus) · B = Interessenvertretung · C = Herstellerangabe (nur Preise, Lizenzen, technische Merkmale, **nie Nutzen**). Alle Abrufe am **26.11.2026**. Preise ohne MwSt.

## Kurzfassung
1. **Die bisherige Wahl hat eine Lücke beim Kostendach.** Die CFO will ein festes Kostendach (CFO 1C 1.1). Azure-Budgets stoppen den Verbrauch nicht, sie melden nur (Stufe C, Microsoft Learn). Zwei Kandidaten setzen ein hartes Limit technisch durch: **Langdock** (Ausgabenlimit in €, Läufe werden blockiert) und **nele.ai** (Credit-Paket je Monat). Beides ist Herstellerangabe.
2. **Langdock (Berlin)** ist der stärkste Ersatzkandidat für „n8n Cloud + separates EU-Modell“: Agenten, Workflows, Freigabeschritt, EU-Hosting auf Azure, DPA, Limits in einem Vertrag. Preis ab 29 €/Nutzer/Monat bei monatlicher Zahlung.
3. **Für die Konversion der Labor-PDFs** ist Azure AI Document Intelligence billig (rund 9–27 € je 1.000 Seiten). Wissenschaftlich belegt ist nur, dass Parser sich **stark unterscheiden**. Der PoC muss an eigenen Laborberichten testen. Zwei Labore könnten CSV liefern, das macht Extraktion dort überflüssig (BL 1A 1.3).
4. **Für Beobachtung und Messung** ist Langfuse der einzige gut passende Spezialkandidat (EU-Region, DPA, ab 29 $/Monat). Langdock und Foundry bringen eigene Protokolle mit. Ob man Langfuse zusätzlich braucht, hängt an der Plattformwahl.
5. **Branchensoftware mit KI** wurde nicht gefunden. Relevant ist nur die amtliche **BMU-Schnittstelle** (XML-Standard des eANV) für Stufe 2.

## Rahmen aus dem Case
| Vorgabe | Beleg |
|---|---|
| Läuft mit bauAV, mobiplan, Office 365, „keine neue Insel“ | GF 1A 1.3 |
| Server in der EU, auch gegenüber öffentlichen AG vertretbar | GF 1A 1.3 |
| „Wir brauchen dafür keinen eigenen IT-Mann“ | GF 1A 1.3 |
| Büro ohne IT-Abteilung | GF 1A 1.4 |
| Lizenzen/API ≤ 1.000 €/Monat, **festes Kostendach**, „Nutzungsabhängige Preise ohne Obergrenze unterschreibe ich nicht“ | CFO 1C 1.1 |
| M365 (Outlook, SharePoint/OneDrive, Teams) „am einfachsten anzubinden“; lesend ja, schreibend nur mit Freigabe; DATEV tabu | CFO 2B 1.3a |
| Nur Anbieter mit AV-Vertrag, Server in der EU, kein Training | CFO 2B 1.3b |
| Laborergebnisse als PDF, jedes Labor eigenes Format | CFO 1A 1.3, BL 1A 1.3 |
| Zwei Labore könnten Excel/CSV liefern | BL 1A 1.3 |
| ZEDAL wird für das eANV genutzt | BL 2B 1.7 |

> [!warning] Prämisse im Auftrag geprüft
> „Kein eigener Server“ steht so **nicht** in GF 1A 1.3/1.4. Dort steht „keinen eigenen IT-Mann“ und „Büro ohne IT-Abteilung“. Im Gegenteil: Berichte und Altgutachten liegen „auf dem Server“ (CFO 1A 1.3, BL 1A 1.3). Die richtige Formulierung ist: **kein IT-Personal für Betrieb und Pflege**. Für die Toolwahl ändert das wenig: Selbst gehostete Werkzeuge (Docling, LiteLLM, Langfuse selbst betrieben) scheitern am fehlenden Personal, nicht am fehlenden Server.

## Feld 1: Was in M365 steckt oder dazu passt
| Kandidat | Anbieter, Sitz | Kategorie (Folie 17) | Wofür in Konzept B2 | EU-Hosting / AV | Preis | Aufwand ohne IT | Bewertung |
|---|---|---|---|---|---|---|---|
| **Power Automate** (Premium) | Microsoft, USA | Prozesssteuerung | Schritt 1 Daten holen (SharePoint, Outlook), Schritt 4 Word-Entwurf, Fristen in Stufe 2 | EU Data Boundary, wenn Tenant und Umgebungen in der EU-Region liegen und Rechnungsadresse in der EU (C) | Mit M365-Lizenz nur Standard-Connectoren. Premium 15 $/Nutzer/Monat bei Jahreszahlung, Euro-Preis unklar. Für automatisierte Flows braucht nur der **Besitzer** Premium (C) | gering bis mittel; Klick-Oberfläche, im Haus bekannt `[Annahme]` | **interessant**: läuft im vorhandenen Tenant, keine neue Insel (GF 1A 1.3), ersetzt n8n für die Workflow-Schritte |
| **M365 Copilot Business** + Copilot Chat | Microsoft, USA | KI-Modell, Gedächtnis (Zugriff auf SharePoint) | Stufe 1a Assistent: Recherche in eigenen Dokumenten, E-Mail-Entwürfe | M365 im EU Data Boundary bei Anmeldung in EU/EFTA (C) | Add-on 15,60 € (Aktion bis 31.12.2026, Jahresvertrag) bzw. regulär 18,20 €; monatlich 21,84 €/Nutzer. Copilot Chat in M365-Business-Plänen kostenlos (C) | sehr gering | **bedingt**: deckt den Assistenten (1a) ohne Eigenbau ab, ist aber kein Workflow für Stufe 1b. Nutzen für Fachrecherche **nicht belegt** |
| **Microsoft Foundry Agent Service** (früher Azure AI Foundry) | Microsoft, USA | Prozesssteuerung, KI-Modell, Test und Beobachtung | Klärfall-Agent (S50) mit SharePoint-Werkzeug, Tracing und Evaluation eingebaut | Azure-Regionen in der EU im EU Data Boundary; Modelle mit „Data Zone EU“ werden in der EU verarbeitet (C) | Pro Aufruf: Modell-Token + Werkzeuge. **Kein hartes Kostendach**: Azure-Budgets melden nur, „consumption isn't stopped“ (C) | mittel bis hoch; Azure-Abo, Rechte, Portal | **bedingt**: technisch stark, aber Kostendach der CFO (CFO 1C 1.1) nur mit Zusatzautomatik erfüllbar |
| **Azure OpenAI mit Data Zone EU** | Microsoft, USA | KI-Modell | „EU-Modell über API“ aus Abschnitt 5 | Speicherung im Ressourcen-Land, Verarbeitung innerhalb der EU-Mitgliedstaaten (C) | pro Token, Euro-Preise nicht abgerufen: **unklar** | mittel | **bedingt**: gleiche Kostendach-Lücke wie Foundry |

## Feld 2: Europäische Agenten- und KI-Plattformen
| Kandidat | Anbieter, Sitz | Kategorie | Wofür in Konzept B2 | EU-Hosting / AV | Preis | Aufwand ohne IT | Bewertung |
|---|---|---|---|---|---|---|---|
| **Langdock** (Chat, Agenten, Workflows, API) | Langdock GmbH, Berlin | Prozesssteuerung, KI-Modell (Zugang zu 40+ Modellen), Leitplanken | ganze Stufe 1: Workflow-Schritte, Klärfall-Agent, Assistent 1a; Freigabeschritt (Human in the Loop) vor Außenwirkung | Cloud auf Microsoft Azure, Server in der EU; „die meisten Modelle“ in der EU konfigurierbar; DPA; ISO 27001, SOC 2 Typ II; kein Training (C) | Core 29 €/Nutzer/Monat monatlich, 23,20 € jährlich; Work 39/31,20 €. Core enthält 2.500 Workflow-Läufe/Monat. Modellkosten pro Token in €. **Workspace-Ausgabenlimit in € mit hartem Stopp**, Limit je Workflow, Agenten mit „Block usage“ (C) | gering bis mittel; Low-Code-Oberfläche `[Annahme]` | **interessant**: einziger Kandidat, der Orchestrierung, EU-Modell, Freigabe und hartes Kostendach in **einem** Vertrag bündelt |
| **nele.ai** | GAL Digital GmbH, Hungen (Mittelhessen) | KI-Modell (GPT, Claude, Gemini gebündelt), Gedächtnis (Wissensdatenbank) | Stufe 1a Assistent, Textbausteine | „Sämtliche Daten … auf Servern innerhalb der EU“; ISO 27001; AVV auf der Preisseite nicht genannt (C) | Credits je Organisation, kein Preis je Nutzer; ab 10 €/Monat für 1.000 Credits; monatlich kündbar (C) | sehr gering | **bedingt**: Credit-Modell passt genau zum Kostendach, aber **keine Agenten- oder Workflow-Funktion** auf der Preisseite belegt |
| **IONOS AI Model Hub** | IONOS, Deutschland (Sitz nicht geprüft) | KI-Modell, Konversion (OCR-Modell) | EU-Modell über API für n8n; Embeddings für den Wissensspeicher | „in Deutschland gehostet“, kein Training (C); AV-Vertrag nicht geprüft | z. B. gpt-oss-120b 0,15/0,65 €, Mistral Small 0,10/0,30 € je 1 Mio. Token (Ein-/Ausgabe); Ausgabenlimit nicht genannt (C) | mittel; OpenAI-kompatible API | **bedingt**: sehr günstig, aber nur offene Modelle und kein belegtes Kostendach |
| **STACKIT AI Model Serving** | Schwarz Digits Cloud GmbH & Co. KG, Bad Friedrichshall | KI-Modell | wie IONOS | Region „EU01“; Daten „weder gespeichert noch zum Training“ verwendet (C) | z. B. gpt-oss-120b, Llama 3.3 70B je 0,45/0,65 € je 1 Mio. Token (C) | mittel | **bedingt**: deutscher Konzern als Anbieter, aber gleiche Grenzen wie IONOS |

## Feld 3: Konversion (Labor-PDF/CSV in strukturierte Daten)
| Kandidat | Anbieter, Sitz | Kategorie | Wofür in Konzept B2 | EU-Hosting / AV | Preis | Aufwand ohne IT | Bewertung |
|---|---|---|---|---|---|---|---|
| **Azure AI Document Intelligence** | Microsoft, USA | Konversion | Schritt 1: Laborwerte, Tabellen, Probennummern aus PDF; eigenes Modell je Labor-Layout | Azure-Region in der EU wählbar (EU Data Boundary, C) | Westeuropa: Layout/Prebuilt 8,98 €, Custom Extraction 26,93 €, Read 1,35 € je 1.000 Seiten; 500 Seiten/Monat frei (C, Azure-Preis-API) | mittel; Training je Layout | **interessant**: Kosten vernachlässigbar. Bei 250–500 Berichten mit je ~10 Laborseiten `[Annahme]` 2.500–5.000 Seiten/Jahr = **rund 22–135 €/Jahr** `[E]` |
| **AI Builder** (Dokumentverarbeitung in Power Automate) | Microsoft, USA | Konversion | wie oben, direkt im Flow | wie Power Automate (C) | 5.000 AI-Builder-Credits/Monat in Power Automate Premium enthalten (C); Verbrauch je Seite nicht geprüft | gering | **bedingt**: nur sinnvoll, wenn Power Automate gewählt wird |
| **Docling** | IBM Research (Open Source, MIT) | Konversion | Schritt 1: PDF in Markdown/JSON mit Tabellenstruktur | läuft lokal, keine Datenweitergabe | kostenlos | **hoch**: Python-Installation und Betrieb | **nicht** für den Pilot: braucht IT-Betrieb (GF 1A 1.3) |
| **CSV-Lieferung der Labore** | – (organisatorisch) | Konversion ohne KI | Schritt 1 für zwei Labore | – | 0 € | gering | **interessant**: billigstes Mittel, das reicht (Konzept B2, Abschnitt 3). Schon im Konzept genannt |

## Feld 4: Leitplanken, Test und Beobachtung
| Kandidat | Anbieter, Sitz | Kategorie | Wofür in Konzept B2 | EU-Hosting / AV | Preis | Aufwand ohne IT | Bewertung |
|---|---|---|---|---|---|---|---|
| **Langfuse** (Cloud) | Langfuse, seit Jan. 2026 Teil von ClickHouse Inc., USA | Test und Beobachtung | Abschnitt 8: Kosten je Lauf, Spuren jedes Agentenschritts, Prüfer-Korrekturen als Annotation, Testdatensätze (20–30 Vorgänge) | EU-Region wählbar; DPA auf allen Cloud-Plänen (C) | Hobby 0 $ (50.000 Einheiten, 2 Nutzer, 30 Tage); Core 29 $/Monat (C) | gering bis mittel; Anbindung je Plattform | **interessant** für n8n- oder Eigenbau-Variante; überflüssig bei Langdock/Foundry, wenn deren Protokolle reichen |
| **Azure AI Content Safety – Prompt Shields** | Microsoft, USA | Leitplanken | Schutz vor Prompt Injection aus Labor-PDFs und E-Mails (Konzept B2, Abschnitt 5 D) | Azure-Region (C) | 0,34 € je 1.000 Text-Datensätze (C, Preis-API) | mittel | **bedingt**: Dokumentprüfung ist standardmäßig aus; Modelle „primarily trained and evaluated on English content“ (C). Für deutsche Laborberichte ungeprüft |
| **LiteLLM Proxy** (Budget-Gateway) | BerriAI, USA (Open Source) | Leitplanken, Betrieb | hartes Kostendach vor einem beliebigen Modell-API | selbst gehostet | kostenlos, braucht Datenbank | **hoch** | **nicht**: Selbstbetrieb widerspricht GF 1A 1.3 |
| **Eingebaute Limits der Plattform** (Langdock-Ausgabenlimit, Foundry-Tracing) | siehe Feld 1 und 2 | Leitplanken, Beobachtung | Kostendach, Protokoll | siehe dort | im Plattformpreis | gering | **interessant**: kein zusätzliches Werkzeug nötig |

**Wissenschaftlicher Hintergrund zu den Leitplanken (Stufe A):** Agenten mit Werkzeugen sind für indirekte Prompt Injection anfällig. Im Benchmark InjecAgent folgte ein ReAct-Agent auf GPT-4 eingeschleusten Anweisungen in **24 %** der Fälle (Zhan et al. 2024, ACL Findings). Das stützt die Leitplanke „schreiben erst nach Freigabe“ ([[Leitplanken für KI-Agenten]]) stärker als jedes Filterwerkzeug.

## Feld 5: Weitere n8n-Alternativen
| Kandidat | Anbieter, Sitz | Kategorie | Wofür | EU-Hosting / AV | Preis | Aufwand | Bewertung |
|---|---|---|---|---|---|---|---|
| **Power Automate** | siehe Feld 1 | Prozesssteuerung | Workflow-Teil von Stufe 1 und 2 | siehe Feld 1 | siehe Feld 1 | gering bis mittel | **interessant**, weil im Tenant |
| **Langdock Workflows** | siehe Feld 2 | Prozesssteuerung | Workflow plus Agent in einem Werkzeug | siehe Feld 2 | Core: 2.500 Läufe/Monat inklusive (C) | gering bis mittel | **interessant** |
| **Activepieces** | Activepieces, Sitz auf der Preisseite nicht genannt | Prozesssteuerung | wie n8n | EU-Cloud in Frankfurt (C) | Plus 20 $/Monat (10.000 Credits), Team 200 $/Monat (C); Freigabe-Schritt auf der Preisseite nicht genannt | gering | **nicht**: kein Vorteil gegenüber n8n, Sitz und AV unklar |

## Feld 6: Branchensoftware
| Kandidat | Anbieter, Sitz | Kategorie | Wofür | EU / AV | Preis | Aufwand | Bewertung |
|---|---|---|---|---|---|---|---|
| **BMU-Schnittstelle** (XML-Standard des eANV), Doku V1.04, Stand 2025 | BMUKN; erstellt von Consist ITU, Hamburg | Konversion (Datenformat) | Stufe 2: Vorprüfung von Nachweisen und Begleitscheinen (E1, B11) auf Basis des amtlichen Formats | amtlich, kein Anbieter | 0 € | mittel; Fachwissen nötig | **interessant** für Stufe 2, nicht für den PoC. **Stufe A** |
| **ZEDAL** (eANV-Portal) | Zedal GmbH | Betrieb (Fremdsystem) | Stufe 2: Nachweisdaten lesen | nicht geprüft | nicht auf der Startseite genannt | – | **bedingt**: schon im Einsatz (BL 2B 1.7). Öffentliche API-Dokumentation **nicht gefunden**. Signatur bleibt beim Menschen (GF 2B 1.3) |
| **Eurofins Grenzwert Navi** | Eurofins Umwelt (Labor) | Konversion, Leitplanken (Regelprüfung) | Schritt 2 Grenzwertvergleich mit Ampel, ohne KI | nicht geprüft | 4 Wochen Testlizenz kostenlos; Preis unklar (C, nur Suchauszug, Seite gab 403) | gering | **bedingt**: nur relevant, wenn ein Labor Eurofins ist und XML liefert. Zeigt, dass der Grenzwertvergleich ein **Workflow ohne KI** ist |
| **MAQSIMA TMS SK** (Schadstoffkataster) | MAQSIMA GmbH, Sulzbach (Saar) | Gedächtnis (Kataster) | – | Entwicklung und Hosting in Deutschland (C) | nicht genannt | – | **nicht**: Kataster für Gebäudebetreiber, keine KI, keine Schnittstellen genannt |

Nicht gefunden: Gutachter-Software für Schadstoffberichte mit KI oder Labor-Import. Ob bauAV oder mobiplan solche Funktionen haben, ist eine Frage an die Hersteller, nicht an das Netz.

## Top-Liste: Was ergänzt oder ersetzt n8n Cloud + EU-Modell + M365?
| Rang | Kandidat | Ersetzt / ergänzt | Begründung |
|---|---|---|---|
| 1 | **Langdock** | **ersetzt** n8n Cloud und den separaten Modellvertrag | Einziger Kandidat mit hartem Kostendach in €, Freigabeschritt, EU-Hosting, DPA und Sitz in Deutschland in einem Vertrag. Erfüllt CFO 1C 1.1 und CFO 2B 1.3b mit einem Anbieter statt zwei. Monatlich zahlbar (CFO 2B 1.5). Schätzung Pilot: 3 Nutzer × 29 € = 87 €/Monat plus Modellkosten mit Limit `[E]`. **Achtung:** Welche Modelle wirklich in der EU laufen, ist je Modell zu prüfen („die meisten“) |
| 2 | **Azure AI Document Intelligence** | **ergänzt** jede Variante | Konversion der Labor-PDFs zu Kosten unter 150 €/Jahr `[E]`. Bleibt im Microsoft-Vertrag, den es schon gibt |
| 3 | **Power Automate Premium** | **ersetzt** n8n nur für den Workflow-Teil | Keine neue Insel (GF 1A 1.3). Eine Premium-Lizenz für den Flow-Besitzer reicht für automatisierte Flows. Schwäche: Agent-Teil und Kostendach für das Modell bleiben offen |
| 4 | **Langfuse** | **ergänzt** die n8n-Variante | Liefert die Messung, die Abschnitt 8 braucht (Kosten je Vorgang, Korrekturen, Testdatensätze). Bei Langdock vermutlich verzichtbar `[Annahme]` |
| 5 | **M365 Copilot Business** | **ergänzt** Stufe 1a | Assistent ohne Eigenbau auf den vorhandenen SharePoint-Daten. Nur sinnvoll, wenn die Ablage geklärt ist (1B R2 3.2) |

**Was die bisherige Wahl infrage stellt:**
- **Kostendach:** Abschnitt 5 von [[Konzept B2 – Bürozeit der PL senken]] verlangt, dass „der Anbieter technisch durchsetzt“. Bei Azure ist das nachweislich nicht der Fall (Stufe C, Microsoft Learn). Bei n8n Cloud plus EU-Modell-API hängt es am Modellanbieter; IONOS und STACKIT nennen kein Limit. Langdock und nele.ai nennen eines.
- **Zwei Verträge statt einem:** n8n plus Modellanbieter heißt zwei AV-Verträge, zwei Rechnungen, zwei Prüfungen durch den Datenschutzberater (GF 2B 1.4b).
- **„Keine neue Insel“:** Power Automate läuft im vorhandenen Tenant. n8n ist ein weiteres System. Ob das für GF zählt, ist offen.

## Stärkste Gegenposition: Man braucht nichts davon
- Der größte Teil von Stufe 1 ist **Workflow** ([[Agent oder Workflow je Einsatzbereich]]). Grenzwertvergleich, Einheiten, Probennummern sind Regeln. Dafür reichen n8n oder Power Automate mit einem einzigen Modellaufruf für die Extraktion.
- Zwei Labore könnten **CSV** liefern (BL 1A 1.3). Bei diesen entfällt Konversion ganz. Erst die Zahl der Labore (1B R3 3.4) zeigt, ob ein Extraktionsdienst nötig ist.
- **Beobachtung** im Pilot leisten auch die Ausführungsprotokolle der Orchestrierung plus eine Excel-Liste mit Zeit je Vorgang. Die CFO misst Gesamtzeit und Fehler (CFO 1A 1.4), keine Token-Spuren.
- **Das Kostendach** lässt sich auch organisatorisch lösen: Prepaid-Guthaben beim Modellanbieter oder ein Paket mit festen Credits. Dann braucht man kein Spezialwerkzeug.
- Jedes zusätzliche Werkzeug ist ein weiterer AV-Vertrag und eine weitere Prüfung vor echten Daten (GF 2B 1.4b). Für einen Pilot mit ≤ 10 T€ (CFO 1A 1.1) wiegt das schwer.

**Fazit der Gegenposition:** Sie trägt für Konversion und Beobachtung. Sie trägt **nicht** beim Kostendach: Dort braucht die bisherige Wahl einen Nachweis, den es noch nicht gibt (Issue #6).

## Belegtabelle
| Aussage | Quelle (Autor, Jahr, Titel, URL) | Stufe | Abruf |
|---|---|---|---|
| Langdock: Core 29 €/Nutzer/Monat monatlich, 23,20 € jährlich; 2.500 Workflow-Läufe; Modellpreise in € | Langdock GmbH, 2026, Pricing, https://www.langdock.com/pricing | C | 26.11.2026 |
| Langdock GmbH, Greifswalder Str. 212, 10405 Berlin | Langdock GmbH, Impressum, https://www.langdock.com/imprint | C | 26.11.2026 |
| Langdock: Azure, Server in der EU, DPA, ISO 27001, SOC 2 Typ II, kein Training | Langdock GmbH, Security, https://www.langdock.com/security | C | 26.11.2026 |
| Langdock: Workspace-Ausgabenlimit in € (Standard 500 €), harter Stopp; Limit je Workflow | Langdock Docs, Spend limits, https://docs.langdock.com/en/admin/manage-workflows/spend-limits | C | 26.11.2026 |
| Langdock: Agentenlimit mit „Block usage“ oder Modellwechsel | Langdock Docs, Agent limits, https://docs.langdock.com/en/admin/manage-agents/agent-limits | C | 26.11.2026 |
| Langdock: Human-in-the-Loop-Freigabe in Workflows | Langdock Docs, Human in the loop, https://docs.langdock.com/product/workflows/human-in-the-loop (nur Suchauszug) | C | 26.11.2026 |
| nele.ai: Credits ab 10 €/Monat, EU-Server, ISO 27001, monatlich kündbar, GAL Digital GmbH, Hungen | GAL Digital GmbH, Preise, https://nele.ai/preise | C | 26.11.2026 |
| IONOS AI Model Hub: Modellpreise, Hosting in Deutschland, kein Training | IONOS, AI Model Hub, https://cloud.ionos.de/managed/ai-model-hub | C | 26.11.2026 |
| STACKIT AI Model Serving: Modellpreise, Region EU01, keine Speicherung/kein Training | Schwarz Digits Cloud, https://stackit.com/de/produkte/data-ai/stackit-ai-model-serving | C | 26.11.2026 |
| Power Automate Premium 15 $/Nutzer/Monat; Process 150 $/Flow/Monat | Microsoft, Power Automate pricing, https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing | C | 26.11.2026 |
| M365-Lizenzen: nur Standard-Connectoren; automatisierte Flows: nur Besitzer braucht Premium | Microsoft Learn, 2026-11-10, Power Automate licensing FAQ, https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/faqs | C | 26.11.2026 |
| Premium enthält 5.000 AI-Builder-Credits/Monat | Microsoft Learn, 2026-09-22, Types of Power Automate licenses, https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types | C | 26.11.2026 |
| Copilot Business 15,60 € (Aktion) / 18,20 € jährlich, 21,84 € monatlich; Copilot Chat kostenlos | Microsoft, Preise M365 Copilot, https://www.microsoft.com/de-de/microsoft-365-copilot/pricing | C | 26.11.2026 |
| EU Data Boundary: M365 bei EU-Anmeldung; Power Platform nur bei EU-Region **und** EU-Rechnungsadresse | Microsoft Learn, 2026-07-21, What is the EU Data Boundary?, https://learn.microsoft.com/en-us/privacy/eudb/eu-data-boundary-learn | C | 26.11.2026 |
| Azure-Budgets: „Resources aren't affected, and your consumption isn't stopped“; Auswertung alle 24 h | Microsoft Learn, 2025-06-26, Create and manage budgets, https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets | C | 26.11.2026 |
| Data Zone EU: Verarbeitung innerhalb der EU-Mitgliedstaaten | Microsoft Learn, Deployment types, https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/deployment-types (nur Suchauszug) | C | 26.11.2026 |
| Foundry Agent Service: Prompt-Agenten ohne Code, Tracing, Evaluation, Kosten je Aufruf | Microsoft Learn, 2026-10-26, What is Microsoft Foundry Agent Service?, https://learn.microsoft.com/en-us/azure/foundry/agents/overview | C | 26.11.2026 |
| Document Intelligence Westeuropa: 8,98 € / 26,93 € / 1,35 € je 1.000 Seiten | Microsoft, Azure Retail Prices API (currencyCode=EUR, westeurope), https://prices.azure.com/api/retail/prices | C | 26.11.2026 |
| Document Intelligence: 500 Seiten/Monat frei | Microsoft, Preise, https://azure.microsoft.com/de-de/pricing/details/ai-document-intelligence/ | C | 26.11.2026 |
| Prompt Shields: Dokumentangriffe standardmäßig aus; vorwiegend auf Englisch trainiert | Microsoft Learn, 2026-08-28, Prompt Shields, https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection | C | 26.11.2026 |
| Content Safety: 0,34 € je 1.000 Text-Datensätze | Azure Retail Prices API, wie oben | C | 26.11.2026 |
| Langfuse: Hobby 0 $, Core 29 $/Monat; EU-Region; DPA auf allen Cloud-Plänen | Langfuse, Pricing, https://langfuse.com/pricing | C | 26.11.2026 |
| ClickHouse übernimmt Langfuse (Jan. 2026), Kern bleibt MIT | Ghoshal, 2026, InfoWorld, https://www.infoworld.com/article/4118621/clickhouse-buys-langfuse-as-data-platforms-race-to-own-the-ai-feedback-loop.html (nur Suchauszug) | A (Fachjournalismus) | 26.11.2026 |
| LiteLLM: Budgets nur mit Datenbank wirksam | BerriAI, LiteLLM Docs, https://docs.litellm.ai/docs/proxy/users (nur Suchauszug) | C | 26.11.2026 |
| Activepieces: Preise, EU-Cloud Frankfurt | Activepieces, Pricing, https://www.activepieces.com/pricing | C | 26.11.2026 |
| Docling: Open Source (MIT), Tabellenstruktur mit TableFormer | Auer et al. (IBM Research), 2024, Docling Technical Report, arXiv:2408.09869, https://arxiv.org/abs/2408.09869 | C (Bericht der Entwickler, nicht begutachtet) | 26.11.2026 |
| 21 PDF-Parser an 451 Tabellen: „significant performance disparities“; LLM-Bewertung korreliert mit Mensch r = 0,93 | Horn, Keuper, 2026, Beyond String Matching: Semantic Evaluation of PDF Table Extraction, arXiv:2603.18652, https://arxiv.org/abs/2603.18652 | A (Preprint, noch nicht begutachtet) | 26.11.2026 |
| Werkzeug-Agenten folgen eingeschleusten Anweisungen; ReAct-GPT-4 in 24 % der Fälle | Zhan, Liang, Ying, Kang, 2024, InjecAgent, ACL 2024 Findings, https://arxiv.org/abs/2403.02691 | A | 26.11.2026 |
| BMU-Schnittstelle V1.04, Anpassung 2025, für das BMUKN, Consist ITU, 19.06.2025 | BMUKN, 2025, Dokumentation der BMU-Schnittstelle, https://www.bundesumweltministerium.de/fileadmin/Daten_BMU/Download_PDF/Abfallwirtschaft/abfall_schnittstelle_dokumentation_bf.pdf | A (amtlich) | 26.11.2026 |
| MAQSIMA TMS SK: Kataster-Modul, MAQSIMA GmbH, Sulzbach, Hosting in Deutschland | MAQSIMA, https://www.maqsima.de/en/schadstoffkataster | C | 26.11.2026 |
| Eurofins Grenzwert Navi: XML-Import, Excel-Export, Ampel, Testlizenz | Eurofins Umwelt, https://www.eurofins.com/de-de/eurofins-umwelt/services/grenzwert-navi/ (Seite 403, nur Suchauszug) | C | 26.11.2026 |

## Unklar geblieben
- **Langdock:** Welche Modelle tatsächlich in der EU laufen; Subunternehmer; ob Chat- und Agentennutzung im Sitzpreis steckt oder über Token abgerechnet wird; ob Workflows aus SharePoint und Outlook lesen können, ohne Schreibrechte zu bekommen.
- **Power Automate:** Euro-Preis von Premium; ob der HTTP-Aufruf eines externen Modells ein Premium-Connector ist (Community-Angaben ja, offizielle Seite nicht gefunden) `[Annahme: premium]`; AI-Builder-Credits je Seite.
- **Welcher M365-Plan** bei Schadinsky läuft. Copilot Business setzt einen M365-Business-Plan voraus. Im Case steht nur „Office 365“ (GF 1A 1.3).
- **Azure OpenAI Data Zone EU:** Euro-Preise je Token nicht abgerufen.
- **nele.ai:** AV-Vertrag, Agentenfunktionen.
- **IONOS, STACKIT:** AV-Vertrag, Ausgabenlimit.
- **ZEDAL:** Schnittstelle zu Fremdsoftware, Preise.
- **Nutzen jedes Werkzeugs:** Für keinen Kandidaten gibt es einen Beleg der Stufe A, dass er bei einem Gutachterbüro Zeit spart. Das muss der PoC selbst messen.
- **US-Mutterkonzerne** (Microsoft, ClickHouse): Ob das gegenüber öffentlichen AG vertretbar ist (GF 1A 1.3), entscheidet der Datenschutzberater (GF 2B 1.4b), nicht diese Recherche.

Siehe auch: [[Konzept B2 – Bürozeit der PL senken]], [[Agent oder Workflow je Einsatzbereich]], [[Leitplanken für KI-Agenten]], [[Impuls 2 – KI-Agents (Bausteine & Tools)]], [[Tool-Screening Impuls 2]]
