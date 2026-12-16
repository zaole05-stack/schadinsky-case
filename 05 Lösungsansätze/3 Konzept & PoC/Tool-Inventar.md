---
typ: inventar
tags: [kosten, tools, poc, automatisch]
---

# Tool-Inventar (automatisch erzeugt)

> [!warning] Nicht von Hand bearbeiten
> Diese Datei schreibt `.github/tool-inventar/tool_inventar.py` bei jedem Push neu.
> Zweck: Grundlage der Kostenrechnung im Business Case. Was hier steht, ist im Code oder in einem
> Workflow **nachgewiesen**. Abo-Stufe, Hosting und Nutzungsmenge stehen nicht im Code: die fragt man ab.

## 1 Plattformen

| Plattform | Wer | Dateien |
|---|---|---|
| Langflow | Ole | 2 |
| n8n | Carlo | 2 |
| n8n | Flo | 2 |
| n8n | Jassin | 4 |
| n8n | Ole | 2 |
| n8n | Team (außerhalb 07) | 2 |

## 2 Tools und Modelle (nachgewiesen)

| Tool | Variante / Modell | Anbieter | Kostenart | Wer | Fundstellen |
|---|---|---|---|---|---|
| Claude (Chat-Modell) | claude-sonnet-5 | Anthropic | API, pro Token | Ole | 1 |
| Claude (Chat-Modell) | claude-sonnet-5 | Anthropic | API, pro Token | Team (außerhalb 07) | 1 |
| Claude (Dokument/PDF) | claude-sonnet-5 | Anthropic | API, pro Token | Ole | 1 |
| Claude (Dokument/PDF) | claude-sonnet-5 | Anthropic | API, pro Token | Team (außerhalb 07) | 1 |
| Claude SDK | – | Anthropic | API, pro Token | Ole | 3 |
| Gemini (Chat-Modell) | models/gemini-3.5-flash-lite | Google | API, pro Token (Gratis-Kontingent möglich) | Jassin | 3 |
| Gemini (Chat-Modell) | models/gemini-3.5-flash-lite | Google | API, pro Token (Gratis-Kontingent möglich) | Team (außerhalb 07) | 1 |
| GitHub (Dateien laden) | – | GitHub | kostenlos (Repo) | Flo | 1 |
| GitHub (Dateien laden) | – | GitHub | kostenlos (Repo) | Jassin | 1 |
| Gmail | – | Google | Workspace-Lizenz | Jassin | 3 |
| Langflow (Komponente) | – | Langflow / DataStax | Open Source; Hosting offen | Ole | 3 |
| Microsoft Graph | – | Microsoft 365 | M365-Lizenz | Team (außerhalb 07) | 2 |
| Mistral (Chat-Modell) | magistral-medium-latest | Mistral AI | API, pro Token | Ole | 1 |
| Mistral (Chat-Modell) | magistral-medium-latest | Mistral AI | API, pro Token | Team (außerhalb 07) | 1 |
| Mistral (Chat-Modell) | mistral-large-latest | Mistral AI | API, pro Token | Carlo | 1 |
| Mistral (Chat-Modell) | mistral-large-latest | Mistral AI | API, pro Token | Ole | 1 |
| Mistral (Chat-Modell) | mistral-large-latest | Mistral AI | API, pro Token | Team (außerhalb 07) | 1 |
| Mistral OCR (Dokument lesen) | – | Mistral AI | API, pro Seite | Ole | 1 |
| Mistral OCR (Dokument lesen) | – | Mistral AI | API, pro Seite | Team (außerhalb 07) | 1 |
| OneDrive | – | Microsoft 365 | M365-Lizenz | Ole | 1 |
| OneDrive | – | Microsoft 365 | M365-Lizenz | Team (außerhalb 07) | 2 |
| Outlook | – | Microsoft 365 | M365-Lizenz | Ole | 2 |
| Outlook | – | Microsoft 365 | M365-Lizenz | Team (außerhalb 07) | 1 |
| Tavily (Websuche) | – | Tavily | API, pro Suche (Gratis-Kontingent möglich) | Jassin | 4 |
| Tavily (Websuche) | – | Tavily | API, pro Suche (Gratis-Kontingent möglich) | Team (außerhalb 07) | 1 |
| openpyxl (Excel) | – | Open Source | kostenlos | Elouan | 1 |
| openpyxl (Excel) | – | Open Source | kostenlos | Ole | 2 |
| pytest (Tests) | – | Open Source | kostenlos | Ole | 2 |
| python-docx (Word erzeugen) | – | Open Source | kostenlos | Ole | 2 |

## 3 Je Person

### Carlo
- **n8n**: `07 Arbeitsplätze/Carlo/Schadinsky-Gutachtenentwurf.json`; `07 Arbeitsplätze/Carlo/s50/Schadisnky_S50.json`
- Mistral (Chat-Modell) · mistral-large-latest · Mistral AI: `07 Arbeitsplätze/Carlo/s50/Schadisnky_S50.json`

### Elouan
- openpyxl (Excel) · – · Open Source: `07 Arbeitsplätze/Elouan/Konzepte/kostenrechnung_build.py`

### Flo
- **n8n**: `07 Arbeitsplätze/Jassin/PoC/n8n/Vorlage – Schadinsky - F00 - erster Durchlauf (Flo).json`; `07 Arbeitsplätze/Ole/Konzepte/n8n/Flo – Eingang Laborwerte (Stub).json`
- GitHub (Dateien laden) · – · GitHub: `07 Arbeitsplätze/Jassin/PoC/n8n/Vorlage – Schadinsky - F00 - erster Durchlauf (Flo).json`

### Jassin
- **n8n**: `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte Berlin Schule.json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen (Anwendung).json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen.json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Schadinsky – F00 – mit Grenzwert-Pfad (Jassin).json`
- Gemini (Chat-Modell) · models/gemini-3.5-flash-lite · Google: `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte Berlin Schule.json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen (Anwendung).json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen.json`
- GitHub (Dateien laden) · – · GitHub: `07 Arbeitsplätze/Jassin/PoC/n8n/Schadinsky – F00 – mit Grenzwert-Pfad (Jassin).json`
- Gmail · – · Google: `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte Berlin Schule.json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen (Anwendung).json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen.json`
- Tavily (Websuche) · – · Tavily: `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte Berlin Schule.json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen (Anwendung).json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen.json`; `07 Arbeitsplätze/Jassin/PoC/n8n/bauen.py`

### Ole
- **Langflow**: `07 Arbeitsplätze/Ole/PoC-Test/TEST Laborwerte Langflow.json`; `07 Arbeitsplätze/Ole/PoC/langflow/Laborwerte-Workflow.json`
- **n8n**: `07 Arbeitsplätze/Ole/Konzepte/n8n/Labor-Eingang (Ole).json`; `07 Arbeitsplätze/Ole/Konzepte/n8n/Testbereich/Labor-Eingang (Ole) v2 – Live-Stand Runde 4.json`
- Claude (Chat-Modell) · claude-sonnet-5 · Anthropic: `07 Arbeitsplätze/Ole/Konzepte/n8n/Testbereich/Labor-Eingang (Ole) v2 – Live-Stand Runde 4.json`
- Claude (Dokument/PDF) · claude-sonnet-5 · Anthropic: `07 Arbeitsplätze/Ole/Konzepte/n8n/Testbereich/Labor-Eingang (Ole) v2 – Live-Stand Runde 4.json`
- Claude SDK · – · Anthropic: `07 Arbeitsplätze/Ole/PoC/laborwerte/lesen.py`; `07 Arbeitsplätze/Ole/PoC/langflow/Laborwerte-Workflow.json`; `07 Arbeitsplätze/Ole/PoC/langflow/baue_flow.py`
- Langflow (Komponente) · – · Langflow / DataStax: `07 Arbeitsplätze/Ole/PoC-Test/TEST Laborwerte Langflow.json`; `07 Arbeitsplätze/Ole/PoC/langflow/Laborwerte-Workflow.json`; `07 Arbeitsplätze/Ole/PoC/langflow/baue_flow.py`
- Mistral (Chat-Modell) · magistral-medium-latest · Mistral AI: `07 Arbeitsplätze/Ole/Konzepte/n8n/Testbereich/Labor-Eingang (Ole) v2 – Live-Stand Runde 4.json`
- Mistral (Chat-Modell) · mistral-large-latest · Mistral AI: `07 Arbeitsplätze/Ole/Konzepte/n8n/Testbereich/Labor-Eingang (Ole) v2 – Live-Stand Runde 4.json`
- Mistral OCR (Dokument lesen) · – · Mistral AI: `07 Arbeitsplätze/Ole/Konzepte/n8n/Testbereich/Labor-Eingang (Ole) v2 – Live-Stand Runde 4.json`
- OneDrive · – · Microsoft 365: `07 Arbeitsplätze/Ole/Konzepte/n8n/Testbereich/Labor-Eingang (Ole) v2 – Live-Stand Runde 4.json`
- Outlook · – · Microsoft 365: `07 Arbeitsplätze/Ole/Konzepte/n8n/Labor-Eingang (Ole).json`; `07 Arbeitsplätze/Ole/Konzepte/n8n/Testbereich/Labor-Eingang (Ole) v2 – Live-Stand Runde 4.json`
- openpyxl (Excel) · – · Open Source: `07 Arbeitsplätze/Ole/Konzepte/n8n/Durchlauftest/gemini/py/H4_XL-2026-3015.py`; `07 Arbeitsplätze/Ole/Konzepte/n8n/Durchlauftest/gemini/py/H5_XL-2026-4190.py`
- pytest (Tests) · – · Open Source: `07 Arbeitsplätze/Ole/PoC/tests/test_lesen_ausgabe_lauf.py`; `07 Arbeitsplätze/Ole/PoC/tests/test_werte_einlesen.py`
- python-docx (Word erzeugen) · – · Open Source: `07 Arbeitsplätze/Ole/PoC/laborwerte/ausgabe.py`; `07 Arbeitsplätze/Ole/PoC/tests/test_lesen_ausgabe_lauf.py`

### Team (außerhalb 07)
- **n8n**: `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_GESAMT_WORKFLOW_Stand_2026-12-16.json`; `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_Gesamtworkflow_PoC_v1.0.json`
- Claude (Chat-Modell) · claude-sonnet-5 · Anthropic: `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_GESAMT_WORKFLOW_Stand_2026-12-16.json`
- Claude (Dokument/PDF) · claude-sonnet-5 · Anthropic: `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_GESAMT_WORKFLOW_Stand_2026-12-16.json`
- Gemini (Chat-Modell) · models/gemini-3.5-flash-lite · Google: `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_GESAMT_WORKFLOW_Stand_2026-12-16.json`
- Microsoft Graph · – · Microsoft 365: `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_GESAMT_WORKFLOW_Stand_2026-12-16.json`; `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_Gesamtworkflow_PoC_v1.0.json`
- Mistral (Chat-Modell) · magistral-medium-latest · Mistral AI: `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_GESAMT_WORKFLOW_Stand_2026-12-16.json`
- Mistral (Chat-Modell) · mistral-large-latest · Mistral AI: `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_GESAMT_WORKFLOW_Stand_2026-12-16.json`
- Mistral OCR (Dokument lesen) · – · Mistral AI: `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_GESAMT_WORKFLOW_Stand_2026-12-16.json`
- OneDrive · – · Microsoft 365: `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_GESAMT_WORKFLOW_Stand_2026-12-16.json`; `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_Gesamtworkflow_PoC_v1.0.json`
- Outlook · – · Microsoft 365: `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_GESAMT_WORKFLOW_Stand_2026-12-16.json`
- Tavily (Websuche) · – · Tavily: `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_GESAMT_WORKFLOW_Stand_2026-12-16.json`

## 4 Unbekannte Knoten (Katalog ergänzen)

Keine. Jeder gefundene Knoten ist im Katalog zugeordnet.

## 5 Nur in Notizen erwähnt (keine Nutzung belegt)

Anzahl Erwähnungen in den Notizen der Arbeitsplätze. Hinweis, wo man nachfragen sollte, kein Nachweis.

| Begriff | Carlo | Elouan | Jassin | Ole |
|---|---|---|---|---|
| Azure |  |  |  | 9 |
| Claude | 2 | 6 |  | 77 |
| Copilot |  |  |  | 10 |
| Gemini |  | 2 | 15 | 2 |
| Langflow |  |  |  | 30 |
| Mistral | 22 | 14 | 1 | 40 |
| OpenAI / GPT |  |  |  | 10 |
| Power Automate |  |  |  | 31 |
| Tavily |  | 3 | 12 |  |
| n8n Cloud | 6 |  |  | 8 |

## 6 Aus Chats (Claude Code / Codex)

Stellen, an denen in den KI-Sitzungen über ein Tool gesprochen wurde. Gesammelt von
`chat_sammler.py` auf dem Rechner jeder Person. **Erwähnt heißt nicht genutzt**:
Nutzer-Aussagen wiegen mehr als KI-Antworten.

Zählung je Person: Nutzer / KI

| Begriff | Elouan | Ole |
|---|---|---|
| Azure |  | 6 / 32 |
| ChatGPT | 0 / 1 | 3 / 14 |
| Claude-Modell / API | 0 / 7 | 52 / 113 |
| Copilot | 0 / 1 | 14 / 56 |
| Docker |  | 1 / 5 |
| Gemini | 1 / 6 | 148 / 253 |
| Google Drive |  | 0 / 2 |
| Langflow | 0 / 3 | 29 / 169 |
| Microsoft 365 | 0 / 5 | 191 / 1124 |
| Mistral | 2 / 13 | 152 / 348 |
| Ollama | 0 / 1 | 0 / 2 |
| OpenAI / GPT | 1 / 3 | 13 / 28 |
| Perplexity |  | 0 / 2 |
| Power Automate |  | 23 / 68 |
| Tavily | 1 / 7 | 7 / 19 |
| Zapier |  | 1 / 3 |
| n8n Tarif/Hosting | 0 / 9 | 61 / 75 |

### Elouan: letzte Aussagen

- 2026-12-14 · claude · Mistral: „prüfe pnukt 2 ob man mistral deckeln kann“
- 2026-12-14 · claude · Gemini, Mistral, OpenAI / GPT, Tavily: „ich bei n8n eigentlich den workflow teilen @⁨Flo⁩ [12.12.26, 13:35:31] Jassin: hab nur einen ageneten aktuell gemini weils einfach kostenlos ist nur für die veranschaulichung am ende kann man das modell wechseln auf irge“

### Ole: letzte Aussagen

- 2026-12-16 · claude · Gemini, Microsoft 365, Mistral, Tavily: „all existing credentials fit, and I created the data tables. - Ole still has to enter three things: the Gemini credential, the Tavily Header Auth, and Basic Auth on the 3 forms. - He also had to switch on „Av“
- 2026-12-16 · claude · Gemini, Microsoft 365, Tavily: „rsion `dc0a107c`). - I created the data tables gw_regeln, gw_kandidaten, gw_faelle. - Ole entered the Gemini credential. The test run of GESAMT then went: - Bahn A (Lauf 82) passed. - Bahn B (Lauf 86) b“
- 2026-12-16 · claude · Microsoft 365: „kannst du bei jassin die gmail anbindung auf outlook stellen“
- 2026-12-16 · claude · Gemini, Microsoft 365, Mistral: „sen, Zuordnen und eintragen / / „KI liest und prüft“ / Wie lesen?, Claude liest PDF, Claude-Antwort lesen, Mistral OCR, OCR-Text übernehmen, KI liest Bericht, KI-Modell wählen, Claude, Mistral, Werte prüfen / / „Pr“
- 2026-12-16 · claude · Microsoft 365: „_content id="5033"> ewusst nicht drin * Gesamt-Workflow: Die Änderungen von heute (Seite 1, Blanco-Mail über Outlook) gibt es nur in n8n. Im Repo liegt `Schadinsky_Gesamtworkflow_PoC_v1.0.json` aus dem PR des Teams, und“
- 2026-12-16 · claude · Gemini, Microsoft 365, Mistral, Tavily: „y show collapsed. **Jassin's GESAMT WORKFLOW** - 168 nodes, 18 stickies, no nodeGroups. - Triggers: Outlook: neue Mail, Ordner: neue Datei, Ablauf gestoppt, Projektassistenz, Blanco öffnet das Formular, PL meld“
- 2026-12-16 · claude · Gemini, Microsoft 365, Tavily: „`). I created the data tables gw_regeln, gw_kandidaten, gw_faelle. **This session** 1. Ole entered the Gemini credential („habe es eingetragen“). I ran the test run he approved earlier („Ja, Testlauf starten“): pu“
- 2026-12-15 · codex · Gemini, Microsoft 365: „n-Workflow „Labor-Eingang (Ole) v2“, ID `X1GclAl0H6JjZSwG`. - Ole hat sich mit meinem Prompt Testdaten von Gemini erzeugen lassen und 17 Dateien aus Downloads geschickt. Ich habe sie geprüft (5 Dubletten; für 4 Berich“
- 2026-12-15 · codex · Gemini, Microsoft 365, Mistral: „ingang (Ole) v2“ (ID `X1GclAl0H6JjZSwG`). - Letzte Bitte: „gib mir einen prompt dass ich mir testdaten von gemini erstellen lassen kann“. Ich habe den Prompt geliefert. 2. Key Technical Concepts: - n8n-Workflow mi“
- 2026-12-15 · codex · Gemini: „@"C:\Users\zaole\Downloads\gemini-code-1797254804370.html" @"C:\Users\zaole\Downloads\gemini-code-1797254795723.html" @"C:\Users\zaole\Do“


## 7 Was der Scanner nicht sieht (abfragen)

- n8n: Cloud oder selbst gehostet, welcher Tarif (Starter/Pro), Anzahl Ausführungen pro Monat
- KI-Modelle: eigener API-Schlüssel oder Gratis-Kontingent, Tokens pro Lauf
- Tools außerhalb des Repos (z. B. ChatGPT im Browser, lokale Skripte, die nicht hochgeladen sind)
- Microsoft 365: bei Schadinsky vorhanden oder Test-Tenant des Teams
