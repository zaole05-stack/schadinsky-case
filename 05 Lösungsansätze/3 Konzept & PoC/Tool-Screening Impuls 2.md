---
typ: recherche
tags: [poc, werkzeuge, tool-screening, impuls-2, dsgvo, kosten, dauerbetrieb]
stand: 2026-11-26
bezug: "Auftragsschritt 3 (PoC technisch prüfen), Schritt 4 (Dauerbetrieb), GitHub Issue #6, Entscheidungslog #9"
quelle: "Impuls 2 (Prof. Pohland), Herstellerdokumentation, Abruf 26.11.2026"
---

# Tool-Screening Impuls 2

Prüft alle Werkzeuge aus [[Impuls 2 – KI-Agents (Bausteine & Tools)]] gegen die harten Bedingungen der Schadinsky GmbH. Frage: Hält die Wahl „n8n Cloud + EU-Modell“ aus [[Entscheidungslog]] #9 und [[Konzept B2 – Bürozeit der PL senken]] Abschnitt 5?

**Lesehilfe:**
- Preise und Datenschutzangaben der Anbieter sind **Stufe C (Herstellerangabe)**. Sie belegen Merkmale, keinen Nutzen.
- Alle Abrufe am 26.11.2026. Quellenschlüssel `[Qn]` stehen in der Quellentabelle unten.
- `[Annahme]` = eigene Schätzung, nicht belegt.

## 1 Kriterien und Herkunft

| Nr. | Kriterium | Herkunft im Case |
|---|---|---|
| K1 | Ohne IT-Personal betreibbar (Berichtigung PM 26.11.: „ohne eigenen Server“ ist nicht belegt, laut CFO 1A 1.3 gibt es einen Server; entscheidend ist das fehlende IT-Personal) | GF 1A 1.3 („keinen eigenen IT-Mann“), GF 1A 1.4 („Büro ohne IT-Abteilung“) |
| K2 | EU-Datenhaltung, AV-Vertrag nach Art. 28 DSGVO, kein Training auf Kundendaten | GF 1A 1.3, CFO 2B 1.3b, GF 2B 1.4a |
| K3 | Laufende Kosten in € für 5–10 Nutzer bzw. 250–360 Vorgänge/Jahr. Lizenzen ≤ 1.000 €/Monat mit festem Kostendach. Konzeptziel ≤ 600 €/Monat inkl. Modell. Monatlich kündbar, keine Vorauszahlung | CFO 1C 1.1, CFO 2B 1.5, [[Konzept B2 – Bürozeit der PL senken]] Abschnitt 6 |
| K4 | Freigabe durch einen Menschen (HITL), Schreiben nur nach Freigabe | CFO 2B 1.3a, [[Leitplanken für KI-Agenten]] |
| K5 | Anbindung an M365 (Outlook, SharePoint/OneDrive, Word), PDF/CSV lesen | GF 1A 1.3 („keine neue Insel“), CFO 2B 1.3a |
| K6 | Agent-Fähigkeit, nicht nur fester Workflow | Kernaufgabe, Impuls 2 Folie 6 |
| K7 | PoC-Aufbau im Budget ≤ 10 T€ extern bis Mitte Dezember | CFO 1A 1.1, GF 2B 1.4a |

**Zum Kostendach (K3):** Die CFO will eine harte Grenze, keine Warnung (CFO 1C 1.1). Ich werte deshalb nur als „erfüllt“, wenn der Anbieter bei Erreichen des Limits technisch stoppt.

**Keine echte Spannung im Case (berichtigt durch den Projektmanager am 26.11.2026 nach Abgleich mit dem Volltext):** Die beiden Bedingungen gelten für verschiedene Phasen. „Monatlich kündbar, keine Vorauszahlung für Lizenzen“ nennt die CFO für den **Pilotbetrieb** (CFO 2B 1.5). Das „feste Kostendach“ verlangt sie für den **Dauerbetrieb** (CFO 1C 1.1). Folge: Im Pilot darf kein Jahres- oder Vorauszahlungstarif stehen. Im Dauerbetrieb ist eine Vorauszahlung nicht ausgeschlossen, wenn sie ein festes Dach schafft.

## 2 Screening-Tabelle

Zellwerte: **ja** = erfüllt, **nein** = nicht erfüllt, **unklar** = nicht belegbar. In Klammern steht die Quelle.

### 2.1 Pro-Code

Für alle Pro-Code-Frameworks gilt gleich:
- **K1:** nein. Man braucht Code, Hosting und einen Entwickler. Das verstößt gegen GF 1A 1.3 und 1.4.
- **K2 und K3:** hängen vom gewählten Hosting und Modell ab. Die Frameworks selbst kosten nichts `[Annahme: Open-Source-Lizenz, Lizenz nicht je Framework geprüft]`.
- **K5:** M365 nur über eigene Graph-API-Anbindung.

| Werkzeug | K1 | K2 | K3 | K4 HITL | K5 | K6 | K7 | MCP |
|---|---|---|---|---|---|---|---|---|
| LangGraph | nein | unklar. LangSmith hat eine EU-Region, aber keine EU-Vertragsgesellschaft [Q24] | unklar. Deployment-Run 0,005 $ im Plus-Plan [Q24] | ja, Interrupts [Q24] | nur per Eigenbau | ja | unklar, eher nein `[Annahme]` | ja `[nicht gegengelesen]` |
| OpenAI Agents SDK | nein | hängt vom Modell ab | Framework frei `[Annahme]` | ja, `needs_approval` [Q31] | nur per Eigenbau | ja | unklar, eher nein `[Annahme]` | ja `[nicht gegengelesen]` |
| Claude Agent SDK | nein | hängt vom Modell ab. Es gelten die Commercial Terms von Anthropic [Q29] | unklar | ja, `canUseTool` [Q28] | nur per Eigenbau | ja | unklar, eher nein `[Annahme]` | ja [Q29] |
| Google ADK | nein | hängt vom Modell ab | Framework frei `[Annahme]` | ja, `require_confirmation` [Q27] | nur per Eigenbau | ja | unklar, eher nein `[Annahme]` | ja `[nicht gegengelesen]` |
| Microsoft Agent Framework | nein | hängt vom Modell ab (Azure EU möglich, [Q32]) | Framework frei `[Annahme]` | ja, `approval_mode="always_require"` [Q26] | nur per Eigenbau | ja | unklar, eher nein `[Annahme]` | ja `[nicht gegengelesen]` |
| CrewAI | nein | hängt vom Modell ab | unklar | ja, `human_input=True` [Q30] | nur per Eigenbau | ja | unklar, eher nein `[Annahme]` | ja `[nicht gegengelesen]` |
| LlamaIndex | nein | hängt vom Modell ab | unklar | unklar (nicht geprüft) | nur per Eigenbau | ja | unklar, eher nein `[Annahme]` | ja `[nicht gegengelesen]` |
| Pydantic AI | nein | hängt vom Modell ab | Framework frei `[Annahme]` | ja, `requires_approval=True`, Deferred Tools [Q25] | nur per Eigenbau | ja | unklar, eher nein `[Annahme]` | ja `[nicht gegengelesen]` |
| FastAPI / OpenAPI | – | – | – | – | – | **nein** | – | – |

**FastAPI und OpenAPI:** Das sind keine Agenten-Plattformen. FastAPI ist ein Web-Framework, OpenAPI eine Beschreibung für Schnittstellen. Beide sind Bausteine für Werkzeuge (Baustein B, Folie 13). Sie fallen aus dem Screening.

### 2.2 Low-Code

| Werkzeug | K1 | K2 | K3 | K4 HITL | K5 | K6 | K7 | MCP |
|---|---|---|---|---|---|---|---|---|
| **n8n Cloud** | ja, gehostet [Q1] | ja. Daten in Frankfurt [Q1]. AV-Vertrag mit SCCs in den Terms [Q2]. Kein Training (AI Terms §1.3) [Q3] | teilweise. Pro 50 €/Monat bei jährlicher Zahlung, 10.000 Ausführungen [Q1]. Monatspreis nicht gelistet. Das Kostendach muss der Modellanbieter liefern | ja, Freigabe für Tool-Aufrufe, auch per Outlook oder Teams [Q1, Q4] | teilweise. Outlook-, OneDrive-, SharePoint- und Excel-Nodes, PDF und CSV lesen [Q5]. **Kein Word-Node**, DOCX nur über Umweg `[Annahme: Graph-API]` | ja, KI-Agent-Knoten (Impuls 2, Folie 33) | ja `[Annahme: Pro-Lizenz (eine Instanz, nicht je Nutzer) für die Pilotmonate + Aufbau durch Externe]` | ja (Impuls 2, Folie 33) |
| n8n selbst gehostet | **nein**, eigener Server nötig | ja, liegt beim Betreiber. n8n ist dann kein Auftragsverarbeiter [Q2] | Community Edition kostenlos, Business 667 €/Monat [Q1] | ja [Q4] | wie n8n Cloud | ja | unklar | ja |
| **Copilot Studio** | ja, SaaS im M365-Tenant [Q6] | ja, mit Auflagen. Region Deutschland bzw. EU, Azure OpenAI innerhalb der EU Data Boundary [Q8, Q9]. Kein Training [Q8]. **Aber:** Flex Routing ist standardmäßig an und muss aus [Q8]. Bing läuft in den USA [Q8]. Claude ist derzeit von der EU Data Boundary ausgenommen [Q10] | ja. Kapazitätspaket 173,30 €/Monat für 25.000 Credits, vorab bezahlt [Q6]. Bei 125 % werden die Agents blockiert, wenn kein Pay-as-you-go verknüpft ist [Q7]. Verbrauch je Bericht unklar `[Annahme: 300–500 Credits]` | ja, Konnektor „Human in the loop“ (Preview) mit mehrstufiger Freigabe [Q11] | ja, native Konnektoren für Outlook und SharePoint [Q7, Q11]. Word `[Annahme: über Power-Automate-Konnektor, nicht geprüft]` | ja, generative Orchestrierung [Q7] | ja `[Annahme]` | ja `[nicht gegengelesen]` |
| Dify | ja (Cloud) [Q15] | **nein**, Hosting auf AWS in den USA [Q16] | Professional 590 $/Jahr [Q15] | unklar | unklar | ja | unklar | ja `[nicht gegengelesen]` |
| Langflow | **nein**. Die gehostete Variante bei DataStax ist eingestellt, es bleibt nur Selbst-Hosting [Q17] | liegt beim Betreiber | kostenlos (MIT, Folie 33) | unklar | unklar | ja | unklar | ja (Folie 33) |
| Flowise | **nein**, das Produkt wird eingestellt [Q18]. Workday hat es 2025 übernommen [Q19] | unklar | Starter 35 $, Pro 65 $/Monat [Q18] | ja [Q18] | unklar | ja | – | unklar |

### 2.3 No-Code

| Werkzeug | K1 | K2 | K3 | K4 HITL | K5 | K6 | K7 | MCP |
|---|---|---|---|---|---|---|---|---|
| Zapier Agents | ja | **nein**. Daten auf AWS in den USA, keine reine EU-Speicherung [Q14] | unklar | unklar | ja `[nicht gegengelesen]` | ja | unklar | ja `[nicht gegengelesen]` |
| Make AI Agents | ja | unklar. Die EU-Datenzone garantiert keine EU-Verarbeitung. OpenAI-Modelle laufen über die USA, die meisten Claude-Modelle in Europa [Q13]. AV-Vertrag unklar | teilweise. Ohne Credits stoppen Szenarien, außer bei Auto-Kauf [Q13]. Preise auf der Herstellerseite nicht ladbar, also unklar | unklar | unklar | ja | unklar | unklar |
| Lindy | ja | unklar, keine Angaben zu Datenresidenz und AV-Vertrag [Q20] | Team 29,99 $/Sitz/Monat [Q20] | unklar | unklar | ja | unklar | unklar |
| Gemini Enterprise | ja | unklar. EU-Residenz laut Suchauszug nur in Standard und Plus, Seite nicht ladbar [Q21] | unklar, laut Suchauszug 21–30 $/Sitz/Monat [Q21] | unklar | unklar, SharePoint-Konnektor laut Suchauszug [Q21] | ja | unklar | unklar |
| Copilot Agent Builder | ja | wie M365 | über M365-Copilot-Lizenz oder Pay-as-you-go [Q12] | **nein** | nur Wissen aus SharePoint, keine Aktionen zu externen Diensten [Q12] | **nein**, nur deklarativ [Q12] | – | unklar |
| GPTs (ChatGPT Business) | ja | **nein**. EU-Datenresidenz nur für Enterprise, Edu und API [Q23]. Kein Training standardmäßig [Q22] | 20 $/Nutzer/Monat bei jährlicher Zahlung, 25 $ monatlich [Q22] | **nein** `[Annahme: kein Freigabe-Workflow]` | nein | eingeschränkt | – | unklar |

### 2.4 Gedächtnis

| Werkzeug | K1 | K2 | K3 | K5 | Bemerkung |
|---|---|---|---|---|---|
| Obsidian | ja, lokale Dateien | ja, lokal | Kommerzielle Lizenz seit 20.02.2025 freiwillig [Q43]. Folie 33 ist damit veraltet | nein, keine Teamablage in M365 | Einzelplatz-Werkzeug, keine Teamlösung |
| Notion | ja | nur im Enterprise-Plan EU-Residenz [Q44]. Training unklar | Enterprise-Preis nicht veröffentlicht. Business 20 $ (Folie 33) ohne EU-Residenz | nein, eine neue Insel | widerspricht GF 1A 1.3 |
| **SharePoint/OneDrive (M365)** | ja, schon im Haus | ja `[Annahme: Tenant in der EU, nicht im Case belegt]` | keine Zusatzkosten `[Annahme]` | ja | Gegenposition hält. Offen ist der Ablageort: Word-Dateien liegen laut CFO 1A 1.3 und BL auf einem lokalen Server (Widerspruch #7) |

### 2.5 Modellfamilien

Die Modellwahl entscheidet bei n8n über K2 und das harte Kostendach.

| Familie | EU-Verarbeitung | AV-Vertrag / kein Training | Hartes Kostendach | Bemerkung |
|---|---|---|---|---|
| GPT über Azure (Data Zone EU) | ja, in EU/EFTA [Q32] | ja, Microsoft-Produktbedingungen `[nicht gegengelesen]` | **nein**. Budgets stoppen den Verbrauch nicht [Q33]. Ein Stopp geht nur über eigene Automatisierung | in Copilot Studio über das Kapazitätspaket gedeckelt |
| Claude über Bedrock (EU) | ja, EU-Inferenzprofil mit Frankfurt [Q35] | Modellanbieter sehen keine Prompts [Q34]. Trainingsaussage nicht direkt zitiert | unklar | – |
| Claude über Vertex EU | unklar, im Suchauszug nur in der US-Tabelle [Q36] | unklar | unklar | – |
| Gemini über Vertex EU | ja, EU-Multi-Region [Q36] | `[nicht gegengelesen]` | unklar | – |
| Mistral (La Plateforme) | ja, standardmäßig EU [Q37] | ja, AV-Vertrag nach Art. 28 [Q38], kein Training auf API-Daten [Q39] | **ja**. Monatliches Ausgabenlimit je Workspace sperrt den API-Zugang [Q40] | passt am besten zu CFO 1C 1.1. Tokenpreise nicht abgerufen |
| Open-weight über EU-Hoster (Beispiel STACKIT) | ja, Deutschland [Q41] | außer Abrechnungsdaten keine Kundendaten erhoben [Q42]. AV-Vertrag `[nicht gegengelesen]` | unklar | 0,45 € / 0,65 € je Mio. Ein-/Ausgabe-Tokens, GPT-OSS 20B 0,15 € / 0,25 € [Q41]. OpenAI-kompatible API, also in n8n nutzbar `[Annahme]` |

**Arena.ai (Folien 20–21)** ist kein Werkzeug, sondern eine Methode zur Modellwahl. Sie stützt sich auf paarweise Präferenzurteile aus Crowdsourcing [A1]. Die Rangliste ist verzerrt, weil Anbieter privat vorab testen und ungleich viele Daten bekommen [A2]. Für den PoC zählt deshalb ein eigener Test mit 5–10 echten Berichten mehr als ein Arena-Platz `[Annahme]`.

## 3 K.o.-Liste

| Werkzeug | Grund (ein Satz) |
|---|---|
| alle acht Pro-Code-Frameworks | Sie brauchen Entwickler, Hosting und Wartung, was GF 1A 1.3 und 1.4 ausschließen. |
| FastAPI / OpenAPI | Das sind Bausteine für Schnittstellen und keine Agenten-Plattformen. |
| n8n selbst gehostet | Eigener Betrieb (Updates, Sicherheit, Sicherung) braucht IT-Personal, das widerspricht GF 1A 1.3 („keinen eigenen IT-Mann“). |
| Langflow | Die gehostete Variante ist eingestellt [Q17], es bleibt nur Selbst-Hosting. |
| Flowise | Der Anbieter stellt das Produkt ein [Q18]. |
| Dify | Die Cloud-Daten liegen in den USA [Q16]. |
| Zapier Agents | Die Cloud-Daten liegen in den USA [Q14]. |
| GPTs (ChatGPT Business) | Keine EU-Datenresidenz im Business-Plan [Q23] und kein Freigabe-Workflow. |
| Copilot Agent Builder | Er kann keine Aktionen ausführen und ist damit kein Agent [Q12]. |
| Lindy | EU-Datenhaltung und AV-Vertrag sind nicht belegt [Q20]. |
| Gemini Enterprise | EU-Option, Preis und M365-Anbindung bleiben unklar [Q21]. Der Kern ist Google Workspace, also eine neue Insel neben M365. |
| Notion | EU-Residenz gibt es nur im Enterprise-Plan [Q44], und es wäre eine neue Insel neben M365. |
| Obsidian | Es ist ein Einzelplatz-Werkzeug ohne Teamablage in M365. |

**Knapp verfehlt: Make AI Agents.** Das harte Credit-Limit spricht für Make [Q13]. AV-Vertrag, Preis und HITL sind aber unklar, und OpenAI-Modelle laufen über die USA. Make kommt nur in Frage, wenn der Anbieter diese drei Punkte schriftlich klärt.

## 4 Shortlist

### 4.1 n8n Cloud Pro + Mistral (EU)

**Vorteile**
- Daten in Frankfurt, AV-Vertrag, kein Training (Stufe C) [Q1–Q3].
- Hartes Kostendach über das Ausgabenlimit von Mistral [Q40]. Die n8n-Lizenz ist ein Festpreis [Q1].
- Freigabe auch per Outlook oder Teams [Q4].
- Liegt im Plan aus Konzept B2: n8n ≤ 50 €, Modell ≤ 500 €.

**Nachteile**
- Kein Word-Node. Der Berichtsentwurf in der Word-Vorlage braucht einen Umweg [Q5].
- Monatspreis nicht gelistet [Q1]. Ob monatlich kündbar, ist unklar (CFO 2B 1.5). **Auch der Jahrespreis von 50 €/Monat ist eine Vorauszahlung** und kollidiert damit genauso mit „keine Vorauszahlung für Lizenzen“ (CFO 2B 1.5) wie das Kapazitätspaket von Copilot Studio (Ergänzung Projektmanager, 26.11.2026).
- Eine zweite Plattform neben M365, also mehr „Insel“ als Copilot Studio (GF 1A 1.3).
- Aufbau und Pflege brauchen Externe (Frage GF 1B 3.4 offen).
- Mit Azure OpenAI statt Mistral fällt das harte Dach weg [Q33].

### 4.2 Copilot Studio mit Kapazitätspaket

**Vorteile**
- Hartes Kostendach ist eingebaut: Sperre bei 125 % ohne Pay-as-you-go [Q7].
- Läuft im vorhandenen M365-Tenant, mit nativen Outlook- und SharePoint-Konnektoren. Das passt zu GF 1A 1.3 („keine neue Insel“) und CFO 2B 1.3a.
- Azure OpenAI innerhalb der EU Data Boundary [Q9]. Kein Training [Q8].
- 173,30 €/Monat liegt unter dem Ziel von 600 € [Q6].

**Nachteile**
- Der Credit-Verbrauch je Bericht ist schwer zu planen (8 Credits je Seite, Reasoning je 1.000 Tokens) [Q7].
- Flex Routing muss aus [Q8]. Claude ist bis auf Weiteres nicht in der EU Data Boundary [Q10].
- Das Paket wird vorab bezahlt [Q6]. Das kollidiert mit „keine Vorauszahlung“ (CFO 2B 1.5).
- Microsoft-Bindung. Wer baut, braucht Wissen in der Power Platform.
- HITL-Konnektor ist noch Preview [Q11].

### 4.3 Kein dritter Platz

Kein weiteres Werkzeug erfüllt K1 und K2 belegt. Make wäre der dritte Kandidat, wenn der Anbieter die Fragen aus Abschnitt 3 klärt.

## 5 Empfehlung und Gegenposition

**Hält Entscheidung #9?**
- **Teilweise.** n8n selbst gehostet und Pro-Code sind zu Recht verworfen (K1).
- Copilot Studio wurde **ohne tragfähige Begründung** verworfen. In #9 steht nur das Stichwort. Copilot Studio erfüllt K1 bis K6 mindestens so gut wie n8n Cloud. Beim Kostendach und bei M365 ist es sogar stärker.
- „EU-Modell“ ist zu unscharf. Nur Mistral liefert belegt ein hartes Ausgabenlimit [Q40]. Azure OpenAI tut das nicht [Q33].

**Empfehlung für den PoC:**
- **n8n Cloud Pro + Mistral** bleibt erste Wahl. Das Modell im Konzept wird von „EU-Modell“ auf „Mistral mit Ausgabenlimit“ präzisiert.
- Gründe: Die EU-Speicherung ist ausdrücklich genannt, der Preis ist klar, die HITL-Freigabe ist ausgereift, und der Plan in Konzept B2 Abschnitt 6 passt ohne Änderung.
- Bedingung: Der Word-Umweg wird im PoC als erstes technisch geprüft.
- **Copilot Studio** wird im Entscheidungslog als gleichwertige Alternative eingetragen, nicht als verworfen.

**Stärkste Gegenposition:**
- Copilot Studio ist die bessere Dauerlösung.
- Es läuft dort, wo Berichte, Vorlagen und E-Mails ohnehin liegen (CFO 2B 1.3a).
- Es schafft keine neue Plattform (GF 1A 1.3) und hat das harte Kostendach eingebaut (CFO 1C 1.1).
- Die Firma braucht ohnehin einen Externen. Ein Power-Platform-Dienstleister ist im M365-Umfeld leichter zu finden als ein n8n-Spezialist `[Annahme, nicht belegt]`.
- Wenn die Firma bereits M365-Copilot-Lizenzen hat, kippt die Abwägung zu Copilot Studio. Das ist im Case nicht belegt.

## 6 Offene Punkte

**Fragen an die Firma**
1. Gibt es Microsoft-365-Copilot-Lizenzen oder ein Azure-Abo? Welcher M365-Plan, und liegt der Tenant in der EU?
2. Wo liegen die Word-Berichte heute: SharePoint oder lokaler Server (Widerspruch #7)? Ohne M365-Ablage verlieren beide Kandidaten ihren Anschluss.
3. ~~Was gilt, wenn ein hartes Kostendach nur mit Vorauszahlung geht (CFO 1C 1.1 gegen CFO 2B 1.5)?~~ Entfällt: Kein Widerspruch, die Bedingungen gelten für Pilot (2B 1.5) und Dauerbetrieb (1C 1.1) getrennt (Projektmanager, 26.11.2026). Stattdessen bei den Anbietern klären: Gibt es n8n Pro und das Copilot-Studio-Paket monatlich ohne Vorauszahlung für den Pilot?
4. Wer baut und pflegt die Abläufe (Frage GF 1B 3.4)? Wie viele externe Tage sind im PoC-Budget von 10 T€?

**Fragen an Anbieter**
5. n8n: Gibt es Pro auch mit monatlicher Zahlung? Was passiert beim Überschreiten der 10.000 Ausführungen? Das ist nur aus dem Forum bekannt, also nicht belegt. Welche Sub-Prozessoren gibt es (n8n.io/legal/sub-processors, nicht geprüft)?
6. Microsoft: Ist das Kapazitätspaket monatlich kündbar? Wie viele Credits braucht ein typischer Bericht (Schätzer oder PoC)? Lässt sich Flex Routing dauerhaft abschalten?
7. Mistral: Tokenpreise für das gewählte Modell (nicht abgerufen). Kann der Pilot mit 500 €/Monat gedeckelt werden?
8. Make: AV-Vertrag, Preise in €, Freigabe-Funktion.

**Nicht belegt bzw. nicht gegengelesen**
- MCP-Unterstützung bei den meisten Werkzeugen. Belegt sind nur n8n, Langflow und Notion (Folie 33) sowie das Claude Agent SDK [Q29].
- HITL bei LlamaIndex, Dify, Make, Lindy und Gemini Enterprise.
- Lizenzen der Pro-Code-Frameworks.
- Word-Ausgabe bei beiden Kandidaten.

**Lernmaterial für den PoC-Aufbau (Folie 2)**
- deeplearning.ai, teilweise kostenlos.
- Die zwei YouTube-Beispiele zu Agenten mit n8n aus Impuls 2.
- Das ist Lernhilfe, keine Quelle für Aussagen.

## 7 Quellen

Alle Abrufe am 26.11.2026.

| Schlüssel | Aussage | Quelle | Stufe |
|---|---|---|---|
| Q1 | n8n-Preise, Frankfurt-Hosting, HITL in den Plänen, Business nur selbst gehostet | n8n GmbH, Pricing, https://n8n.io/pricing | C |
| Q2 | AV-Vertrag mit SCCs in den Terms. Bei Selbst-Hosting kein Auftragsverarbeiter | n8n, Privacy, https://docs.n8n.io/privacy-and-security/privacy/ | C |
| Q3 | Kein Training auf Kundeninhalten (§1.3), aggregierte Nutzung erlaubt (§1.4) | n8n, AI Terms (Stand 06.07.2026), https://n8n.io/legal/ai-terms | C |
| Q4 | Freigabe von Tool-Aufrufen per Slack, Gmail, Teams, Outlook, Telegram, Chat | n8n Docs, https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/ | C |
| Q5 | Nodes Outlook, OneDrive, SharePoint, Excel. Extract From File: PDF, CSV, XLSX, kein DOCX | n8n Docs, Integrations, https://docs.n8n.io/integrations/builtin/ | C |
| Q6 | Kapazitätspaket 173,30 €/Monat, 25.000 Credits, vorab bezahlt | Microsoft, Copilot Studio Preise, https://www.microsoft.com/de-de/microsoft-365-copilot/pricing/copilot-studio | C |
| Q7 | Credit-Sätze, Sperre bei 125 %, Limits je Agent | Microsoft Learn (Stand 24.11.2026), https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management | C |
| Q8 | Regionen Deutschland/EU, Bing in den USA, Flex Routing, kein Training | Microsoft Learn (Stand 16.11.2026), https://learn.microsoft.com/microsoft-copilot-studio/data-location | C |
| Q9 | Azure OpenAI innerhalb der EU Data Boundary | Microsoft Learn (Stand 10.11.2026), https://learn.microsoft.com/power-platform/admin/geographical-availability-copilot | C |
| Q10 | Claude von der EU Data Boundary ausgenommen, Änderung zum 09.12.2026 angekündigt | Microsoft Learn (Stand 20.11.2026), https://learn.microsoft.com/microsoft-copilot-studio/connect-to-ai-subprocessor | C |
| Q11 | Konnektor „Human in the loop“, Request for Information | Microsoft Learn, https://learn.microsoft.com/microsoft-copilot-studio/flows-advanced-approvals | C |
| Q12 | Agent Builder nur deklarativ, keine Aktionen zu externen Diensten | Microsoft Learn (Stand 12.11.2026), https://learn.microsoft.com/microsoft-365-copilot/extensibility/agent-builder | C |
| Q13 | Datenzonen ohne EU-Garantie, OpenAI über USA, Stopp ohne Credits | Make, Help Center (Stand 31.08.2026), https://help.make.com/ai-providers-and-data-zones-in-make | C |
| Q14 | Daten auf AWS in den USA, DPF, AV-Vertrag in den ToS | Zapier, Data Privacy, https://zapier.com/legal/data-privacy | C |
| Q15 | Dify-Preise | Dify, Pricing, https://dify.ai/pricing | C |
| Q16 | Hosting auf AWS in den USA | Dify, User Agreement, https://docs.dify.ai/policies/agreement | C |
| Q17 | DataStax Langflow aus Astra entfernt | DataStax, Changelog, https://docs.datastax.com/en/langflow/changelog.html | C |
| Q18 | Flowise-Preise, „sunsetting“ | FlowiseAI, https://flowiseai.com | C |
| Q19 | Übernahme durch Workday am 14.08.2025 | Workday, Pressemitteilung, 14.08.2025 | C |
| Q20 | Lindy-Preise, keine Angaben zur Datenresidenz | Lindy, https://docs.lindy.ai/pricing | C |
| Q21 | Preise und EU-Residenz nur aus Suchauszügen, Herstellerseite nicht ladbar | Google Cloud, Gemini Enterprise (nicht gegengelesen) | C, unklar |
| Q22 | ChatGPT-Business-Preise, kein Training standardmäßig | OpenAI Help Center, https://help.openai.com/en/articles/8792828 | C |
| Q23 | EU-Datenresidenz nur für Enterprise, Edu, API | OpenAI, https://openai.com/index/introducing-data-residency-in-europe/ | C |
| Q24 | LangSmith EU-Region, keine EU-Vertragsgesellschaft, Preise | LangChain, https://docs.langchain.com/langsmith/regions-faq | C |
| Q25 | Pydantic AI: Freigabe über Deferred Tools | Pydantic, https://pydantic.dev/docs/ai/deferred-tools | C |
| Q26 | Agent Framework: Tool-Freigabe | Microsoft Learn, https://learn.microsoft.com/agent-framework/agents/tools/tool-approval | C |
| Q27 | ADK: Tool-Bestätigung | Google, https://adk.dev/tools-custom/confirmation | C |
| Q28 | Claude Agent SDK: Freigabe über `canUseTool` | Anthropic, https://code.claude.com/docs/en/agent-sdk/permissions | C |
| Q29 | Claude Agent SDK: MCP, Commercial Terms | Anthropic, https://code.claude.com/docs/en/agent-sdk/overview | C |
| Q30 | CrewAI: `human_input=True` | CrewAI, https://docs.crewai.com/learn/human-input-on-execution | C |
| Q31 | OpenAI Agents SDK: `needs_approval`, Lauf pausiert bis zur Freigabe | OpenAI, https://openai.github.io/openai-agents-python/human_in_the_loop/ | C |
| Q32 | Azure OpenAI Data Zone EU, Verarbeitung in EU/EFTA | Microsoft Learn, https://learn.microsoft.com/azure/ai-foundry/openai/how-to/deployment-types | C |
| Q33 | Azure-Budgets stoppen den Verbrauch nicht | Microsoft Learn, https://learn.microsoft.com/azure/cost-management-billing/costs/tutorial-acm-create-budgets | C |
| Q34 | Bedrock: Modellanbieter ohne Zugriff auf Prompts | AWS, https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html | C |
| Q35 | Bedrock EU-Inferenzprofil mit Frankfurt | AWS News Blog, Cross-Region Inference EU (genaue URL nachzutragen) | C |
| Q36 | Vertex-Datenresidenz, Gemini EU-Multi-Region | Google Cloud, https://cloud.google.com/vertex-ai/generative-ai/docs/learn/data-residency | C |
| Q37 | Mistral standardmäßig EU-Hosting | Mistral AI, Help Center, https://help.mistral.ai | C |
| Q38 | Mistral als Auftragsverarbeiter nach Art. 28 | Mistral AI, DPA, https://legal.mistral.ai/terms/data-processing-addendum | C |
| Q39 | Kein Training auf API-Daten | Mistral AI, https://help.mistral.ai/en/articles/156194 | C |
| Q40 | Monatliches Ausgabenlimit sperrt API-Zugang | Mistral AI, https://docs.mistral.ai/admin/workspaces/usage-limits | C |
| Q41 | STACKIT Model Serving: Region EU01, Tokenpreise, OpenAI-kompatibel | STACKIT, https://www.stackit.de/de/produkt/stackit-ai-model-serving/ | C |
| Q42 | Außer Abrechnungsdaten keine Kundendaten erhoben | STACKIT, Leistungsschein, https://www.stackit.de/de/agb/leistungsscheine/stackit-model-serving | C |
| Q43 | Kommerzielle Lizenz seit 20.02.2025 optional | Obsidian, https://obsidian.md/blog/free-for-work/ | C |
| Q44 | EU-Datenresidenz nur im Enterprise-Plan | Notion, https://www.notion.com/help/data-residency | C |
| A1 | Arena-Rangliste aus paarweisen Präferenzurteilen | Chiang, W.-L. et al. (2024): Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference, arXiv:2403.04132 | A |
| A2 | Verzerrungen der Arena durch privates Testen und ungleichen Datenzugang | Singh, S. et al. (2025): The Leaderboard Illusion, arXiv:2504.20879 (NeurIPS 2025) | A |
| A3 | Pflichten des Auftragsverarbeiters | Verordnung (EU) 2016/679 (DSGVO), Art. 28 | A |
| A4 | Angemessenheitsbeschluss zum EU-US Data Privacy Framework | Durchführungsbeschluss (EU) 2023/1795 | A |
| A5 | EuG weist Klage gegen das DPF ab (T-553/23), Rechtsmittel unklar | Euronews, 03.09.2025 | A |

Verwandt: [[Konzept B2 – Bürozeit der PL senken]] · [[Leitplanken für KI-Agenten]] · [[Entscheidungslog]] · [[Impuls 2 – KI-Agents (Bausteine & Tools)]] · [[Widersprüche & Datenlücken]]
