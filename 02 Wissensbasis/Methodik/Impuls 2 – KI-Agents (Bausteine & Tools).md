---
typ: methodik
tags: [methodik, agent, vorlesung, tools, architektur]
quelle: "Pohland, IuK@WI WS26/27, Impuls 2: KI-Agents (38 Folien)"
quelldateien:
  - "[[99 Quellen/Case & Vorlesung/IuK@WI WS2627_Impuls2.pdf]]"
stand: 2026-11-21
---

# Impuls 2 – KI-Agents (Bausteine & Tools)

Die Abgrenzung Chatbot / Workflow / Agent (Folie 5) steht schon in [[KI-Agent vs. Chatbot vs. Workflow]]. Hier steht der Rest der Vorlesung.

## Vorauswahl: Lohnt sich ein Agent? (Folie 6)
Entscheidungsbaum „in Anlehnung an Hubspot Media 2025“. Wir prüfen jeden Kandidaten Frage für Frage:

| # | Frage | Bei NEIN |
|---|---|---|
| 1 | Ist die Aufgabe repetitiv und zeitaufwendig? | nicht sinnvoll |
| 2 | Basiert sie auf strukturierten Daten? | eher LLM-Prompt / Chatbot |
| 3 | Gibt es Entscheidungen, ändert sich der Ablauf? | eher Workflow |
| 4 | Sind **90 % Genauigkeit** akzeptabel? | menschliche Kontrolle nötig, noch nicht reif für Agenten-Automatisierung |
| 5 | Gibt es **klare Erfolgskennzahlen**? | (weiter mit Kosten-/Nutzenbetrachtung) |

Alle JA → ideal für einen Agenten, danach detaillierte Kosten-/Nutzenbetrachtung.

> [!warning] Konflikt mit den Leitplanken
> Bei Schadinsky ist 90 % Genauigkeit für Außenwirkung **nicht** akzeptabel: alles, was das Haus verlässt, braucht menschliche Freigabe (→ [[Leitplanken für KI-Agenten]]). Nach Frage 4 landen wir also bei „menschliche Kontrolle nötig“. Das ist kein K.-o., aber wir müssen in der Präsentation erklären, warum der Agent trotzdem lohnt: Er bereitet vor, der Mensch gibt frei.

## Rolle des KI-Tools im Prozess (Folie 8)
- **User Support:** Mensch führt, KI hilft punktuell (z. B. Chatbot als Sparringspartner)
- **Process Support:** Agent übernimmt Teilschritte
- **Process Lead:** Agent auf Metaebene, hohe Autonomie, meist Multi-Agent

## Autonomiestufen (Folie 9, Rietsche, Universität St. Gallen)
| Level | Name | Bedeutung |
|---|---|---|
| 1 | Tool | Mensch steuert, KI schlägt vor |
| 2 | Assistant | KI erledigt Routine, eskaliert Komplexes |
| 3 | Partner | KI und Mensch arbeiten gemeinsam an allen Aufgaben |
| 4 | Autonomous | KI erledigt Ende-zu-Ende, Mensch überwacht |
| 5 | Fully Independent | ohne menschliche Aufsicht |

Wegen der Freigabepflicht (GF 2B 1.3) ist bei Schadinsky höchstens **Level 2–3** realistisch [Deutung].

## Anatomie eines Agenten: vier Bausteine (Folien 11–15)
| Baustein | Bild | Was zu klären ist |
|---|---|---|
| **A Modell** | Gehirn | Tool-Calling hält Schema ein? Reasoning für verzweigte Fälle? Kontextfenster, Latenz, Kosten je Vorgang statt Listenpreis. **Datenschutz:** EU-Hosting, keine Nutzung als Trainingsdaten, US- oder China-Zugriff |
| **B Werkzeuge** | Hände | Funktionen mit Name, Beschreibung, festem Eingabeschema. Direkt oder über Zwischenschicht? MCP als herstellerunabhängiger Standard |
| **C Memory** | Gedächtnis | Kurzzeit (laufender Vorgang), Arbeitsspeicher (Zwischenstände), Langzeit (Vorgeschichte). Verweis auf RAG |
| **D Schleifen & Leitplanken** | Spielregeln | Rechte, Zeit- und Budgetlimits, z. B. „höchstens sechs Durchläufe“ |

**Gefahren laut Folie 15:** unklarer Scope · falsche Auskunft („besser nachfragen als schätzen“) · Prompt Injection · zu weite Rechte (schreiben erst nach Freigabe) · Endlosschleifen · personenbezogene Daten (maskieren, protokollieren) · stiller Ausfall (auch Vorgänge ohne Ergebnis sind relevant).

## Tool-Auswahl
**PoC-Tools = Produktiv-Tools?** (Folie 18)
- Dafür: Einstellungen übernehmen, Know-how nutzen, hohe Aussagekraft des PoC, Schwächen kennen.
- Dagegen: kleines PoC-Budget, geringere Anforderungen an Sicherheit, keine Produktivdaten, weniger Komplexität, Out-of-the-box-Lösungen.

**Modelloffenheit** (Folien 22–26): Closed-weight (GPT, Claude, Gemini; Daten verlassen das Haus) · Open-weight (Llama, Mistral, Qwen, gpt-oss; eigener Betrieb, Datenhoheit, eigene Hardware nötig) · Open Source nach OSI (OLMo, Apertus; meist unter Frontier-Niveau).

**Lernmaterial, Tipp auf Folie 2:** deeplearning.ai (teilweise gratis) und zwei YouTube-Beispiele für Agenten mit n8n. Das ist kein Werkzeug, aber nützlich für den PoC-Aufbau.

**Werkzeuge für Baustein B** (Folie 13): MCP als herstellerunabhängiger Standard. Eigene Funktionen: LangGraph, LlamaIndex, Pydantic AI, OpenAI Agents SDK, FastAPI, OpenAPI. Low-/No-Code: n8n, Langflow, Make, Zapier.

**Tool-Kategorien** (Folie 17): KI-Modelle · Prozesssteuerung · Gedächtnis · Leitplanken · Test und Beobachtung · Betrieb · Konversion. Steckbriefe gibt es nur für Prozesssteuerung und Gedächtnis.

**Modellwahl, Tipp der Folien 20–21:** Arena.ai (Vergleichsranking von Modellen). Modelllisten Folie 24 (closed: GPT, Claude, Gemini, Grok, Muse Spark, Nova), Folie 25 (open-weight: Llama, DeepSeek, Qwen, Mistral, Gemma, gpt-oss, Kimi, GLM), Folie 26 (Open Source: OLMo, Pythia, Amber, Apertus, SmolLM, Nemotron als Grenzfall).

**Coding-Tiefe** (Folien 28–31):
| Ansatz | Beispiele | Einstieg | Anbieterbindung |
|---|---|---|---|
| Pro-Code | LangGraph, OpenAI Agents SDK, Claude Agent SDK, Google ADK, Microsoft Agent Framework, CrewAI | Tage bis Wochen | gering |
| Low-Code | n8n, Copilot Studio, Dify, Langflow, Flowise | Stunden bis Tage | mittel |
| No-Code | Zapier Agents, Make AI Agents, Lindy, Gemini Enterprise, Copilot Agent Builder, GPTs | sehr schnell | hoch |

**Tool-Steckbriefe** (Folien 33–36, Stand 11/2026, **Herstellerangaben = Stufe C**):
| Tool | Rolle | Kosten laut Folie |
|---|---|---|
| n8n (Berlin) | Orchestrierung, KI-Agent-Knoten, MCP, Freigabe durch Menschen | Community Edition kostenlos (selbst gehostet). Cloud Starter 20 €, Pro 50 € pro Monat. Business 667 €/Monat (Self-Hosting). Preise bei jährlicher Zahlung, Abrechnung je Workflow-Ausführung |
| Langflow (IBM) | Agentenlogik modellieren, als API oder MCP-Server | Open Source (MIT), kostenlos |
| Obsidian | lokales Langzeitgedächtnis in Markdown | App kostenlos, Commercial-Lizenz 50 $/Jahr |
| Notion | Team-Gedächtnis in der Cloud, API und MCP | Business 20 $ pro Person/Monat |

> [!note] Abgleich mit dem Budget [Deutung]
> Lizenzgrenze ≤ 1.000 €/Monat (→ [[Leitplanken für KI-Agenten]]). n8n Business mit 667 €/Monat läge darunter, ließe aber wenig Spielraum für Modellkosten. Die Community Edition kostet nichts, braucht aber eigenen Betrieb, und Schadinsky ist ein „Büro ohne IT-Abteilung“ (GF 1A 1.4). Die Preise sind in Euro (Folie 33, per Textauszug aus dem PDF geprüft am 26.11.2026).

## Architekturfrage (Folie 38)
**Cascading Functionality** (ein Agent, viele Funktionen) gegen **Multi-Agent** (Orchestrator verteilt an Spezialagenten). Für einen PoC mit 10 T€ spricht vieles für einen Agenten mit mehreren Werkzeugen [Deutung].

Siehe auch: [[KI-Agent vs. Chatbot vs. Workflow]], [[Impuls 1 – Analyse & Ansatzpunkte]], [[Impuls 3 – Einbettung KI-Agent]], [[Kandidaten Einsatzbereiche]]
