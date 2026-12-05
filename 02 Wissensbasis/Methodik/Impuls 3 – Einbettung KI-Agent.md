---
typ: methodik
tags: [methodik, agent, vorlesung, architektur, integration, mcp, verankerung]
quelle: "Pohland, IuK@WI WS26/27, Impuls 3: Einbettung KI-Agent (22 Folien)"
quelldateien:
  - "[[99 Quellen/Case & Vorlesung/IuK@WI WS2627_Impuls3.pdf]]"
stand: 2026-12-05
---

# Impuls 3 – Einbettung KI-Agent

Fünf Blöcke: Agent-Loop, Agentic Workflows, Prozesskoordination, Integration, Verankerung einer KI-Initiative. Für uns wichtig in **Schritt 3 (PoC-Architektur)** und **Schritt 4 (Dauerbetrieb)**.

## 1 Agent-Loop (Folien 2–5)
Bausteine, danach geht es in den Loop:
- **A Wahrnehmung:** Eingaben (Text, APIs, Sensordaten, Nutzeranfragen)
- **B Gedächtnis:** kurzzeitig (Gesprächsverlauf), langzeitig (Vektordatenbank)
- **C Planung & Reasoning:** Ziele in Teilschritte zerlegen, Strategie wählen (ReAct, Chain-of-Thought)
- **D Aktionen & Werkzeuge:** API-Aufrufe, Code, Websuche, Datenbanken

Zwei Denkmuster:
- **Chain-of-Thought:** zerlegen → ausformulieren → verketten → Antwort, **ohne Werkzeugaufruf**.
- **ReAct:** Thought → Action (Werkzeug) → Observation → Wiederholung bis zum Ziel → Antwort.

→ Für die Frage „Agent oder Workflow“ `[eigene Einordnung]`: Auf der Folie sind CoT und ReAct beide Strategien *des Agenten*. Für uns zählt die Leitfrage aus [[KI-Agent vs. Chatbot vs. Workflow]]: Steht der Lösungsweg vorher fest? Beim Laborwerte-PoC ja (PDF lesen → Werte prüfen → Ampel → Entwurf). Der LLM-Schritt dort ist Extraktion, kein Denkmuster eines Agenten. Werkzeugwahl im Loop (ReAct) wäre erst bei offenen Klärfällen nötig.

## 2 Agentic Workflows (Folien 6–8)
- **Abgrenzungsfrage:** *Cascading Functionality* (ein Agent mit Funktionalität 1…n) **vs. Multi-Agent** (Orchestrator mit Agent 1…n, je eine Funktionalität).
- **Fünf Grundmuster** (Folie 8, Quellen: Anthropic; Rietsche, IWI-HSG). Die Folie ist ein Bild und hier nicht ausgelesen. **Lücke:** Inhalt bitte von der Folie übertragen. Vermutlich die fünf Muster aus Anthropic „Building effective agents“ (Prompt Chaining, Routing, Parallelization, Orchestrator-Workers, Evaluator-Optimizer) `[Annahme, nicht gegen die Folie geprüft]`.

## 3 Prozesskoordination: Wo sitzt die Steuerung? (Folien 9–13)
| Option | Bild | Wirkung |
|---|---|---|
| 1 **lokal** | z. B. Claude steuert Input, Action, Output | nur ein kleiner Prozessausschnitt wird unterstützt |
| 2 **sequentiell** | S1 → S2 → S3, Output ist Input des nächsten („Handover“) | breiter unterstützt, **Gesamtblick fehlt** |
| 3 **global** | Metalayer, **z. B. n8n** | eigener Layer mit Sicht auf den Gesamtprozess und Steuerung |

→ Unser PoC (Laborwerte-Workflow in n8n) nutzt n8n als Werkzeug, deckt aber nur den Ausschnitt Laborwert → Grenzwertvergleich → Entwurf ab. Fachlich ist das **Option 1 (lokal)**, technisch auf der Plattform von Option 3 `[eigene Einordnung]`. **Gegenposition (Prüfer 05.12.):** Der Ablauf zieht Daten aus vier Systemen und läuft in n8n als Metaschicht, also eher Option 2 oder 3. Für den Bericht Ein- und Ausgaben und Systemübergaben des PoC auflisten und die Option daran begründen.

## 4 Integrationskonzept (Folien 14–19)
- **Ebenen der Integration:** Syntax → Semantik → Pragmatik.
- **1:1-Integration** (klassische Schnittstellen, hart verdrahtet) vs. **Hub-Modell** (zentrale Drehscheibe, EAI oder **MCP**).
- **MCP (Model Context Protocol):** offenes Protokoll, 2024 von Anthropic veröffentlicht, heute betreut von der Agentic AI Foundation der Linux Foundation. Legt fest, wie eine KI-Anwendung Werkzeuge und Daten anderer Systeme findet und nutzt. MCP-Server je System: **beschreiben** (Fähigkeiten), **annehmen**, **übersetzen** (ruft bestehende API im Rahmen der Berechtigungen), **antworten**. Das Bestandssystem (auf der Folie: CRM) und seine API bleiben unverändert.
- **Rechnung:** 3 Anwendungen × 4 Systeme = 12 Einzelschnittstellen (m × n) vs. 3 Clients + 4 Server = 7 Implementierungen (m + n).

| Kriterium | 1:1 | MCP |
|---|---|---|
| Wartung | API-Änderung trifft jede Anbindung | Änderung nur im MCP-Server |
| Wechsel von Modell/App | Schnittstellen neu entwickeln | vorhandene Server weiter nutzbar |
| Steuerung und Sicherheit | über viele Einzellösungen verteilt | zentral steuerbar |
| Geeignet für | wenige, stabile, transaktionale Abläufe | viele Werkzeuge, KI-Agenten, wechselnde Modelle |

→ Bei Schadinsky: Der PoC nutzt vier Quellen (bauAV, mobiplan, Laborberichte, Grenzwerttabelle; [[Muster – Kurzbericht Schadstofferkundung]]), im PoC als Exporte bzw. Dateien. Dafür reicht 1:1. Für den Dauerbetrieb mit Live-Anbindung von bauAV, mobiplan, SharePoint (Grenzwerttabelle) und mehreren Laboren ist die m+n-Rechnung das Argument für MCP oder einen Hub. Ob bauAV eine API hat: [[bauAV – Schnittstellen für KI]]. Wechselnde Modelle sind bei uns real (Leser austauschbar bauen, [[Benchmarks PoC]]) `[eigene Einordnung]`.

## 5 Verankerung einer KI-Initiative (Folien 20–22)
„The artist formerly known as PMO“: **zentrale Koordination, dezentrale Umsetzung.** Label z. B. Innovation Center, Center of Excellence, Task Force, Competence Team. Kernideen: zentrale Einheit koordiniert, Know-how im Kernteam, auf mehrere Jahre angelegt, Innovationscharakter, dezentrale Umsetzung, Innovationspush bei nötiger dezentraler Akzeptanz.

**Vier Organisationsformen** (Folie 22): Linie / Stabsstelle · Center of Excellence · Task Force · Programm. Details stehen nur im Bild der Folie. **Lücke:** Merkmale je Form von der Folie übertragen.

→ Bei Schadinsky (17–18 Mitarbeitende laut One-Pager, kein eigener IT-Mitarbeiter, GF 1B 3.2a): ein CoE ist zu groß. Naheliegend ist eine **Linienlösung**: Blanco fachlich, CFO kaufmännisch, Anbieter technisch (GF 1B 3.2a, [[Leitplanken für KI-Agenten]] §8). Das muss im Bericht gegen die vier Formen begründet werden `[eigene Einordnung]`.

Siehe auch: [[Impuls 2 – KI-Agents (Bausteine & Tools)]], [[Checkliste für KI-Agenten]], [[KI-Governance & EU AI Act]], [[Prüfraster Dauerbetrieb]]
