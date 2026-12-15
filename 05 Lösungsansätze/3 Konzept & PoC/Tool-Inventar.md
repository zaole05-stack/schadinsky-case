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
| n8n | Jassin | 5 |
| n8n | Ole | 2 |
| n8n | Team (außerhalb 07) | 1 |

## 2 Tools und Modelle (nachgewiesen)

| Tool | Variante / Modell | Anbieter | Kostenart | Wer | Fundstellen |
|---|---|---|---|---|---|
| Claude (Chat-Modell) | claude-sonnet-5 | Anthropic | API, pro Token | Ole | 1 |
| Claude (Dokument/PDF) | claude-sonnet-5 | Anthropic | API, pro Token | Ole | 1 |
| Claude SDK | – | Anthropic | API, pro Token | Ole | 3 |
| Gemini (Chat-Modell) | models/gemini-3.5-flash-lite | Google | API, pro Token (Gratis-Kontingent möglich) | Jassin | 4 |
| GitHub (Dateien laden) | – | GitHub | kostenlos (Repo) | Flo | 1 |
| GitHub (Dateien laden) | – | GitHub | kostenlos (Repo) | Jassin | 1 |
| Gmail | – | Google | Workspace-Lizenz | Jassin | 4 |
| Langflow (Komponente) | – | Langflow / DataStax | Open Source; Hosting offen | Ole | 3 |
| Microsoft Graph | – | Microsoft 365 | M365-Lizenz | Team (außerhalb 07) | 1 |
| Mistral (Chat-Modell) | magistral-medium-latest | Mistral AI | API, pro Token | Ole | 1 |
| Mistral (Chat-Modell) | mistral-large-latest | Mistral AI | API, pro Token | Carlo | 1 |
| Mistral (Chat-Modell) | mistral-large-latest | Mistral AI | API, pro Token | Ole | 1 |
| Mistral OCR (Dokument lesen) | – | Mistral AI | API, pro Seite | Ole | 1 |
| OneDrive | – | Microsoft 365 | M365-Lizenz | Ole | 1 |
| OneDrive | – | Microsoft 365 | M365-Lizenz | Team (außerhalb 07) | 1 |
| Outlook | – | Microsoft 365 | M365-Lizenz | Ole | 2 |
| Tavily (Websuche) | – | Tavily | API, pro Suche (Gratis-Kontingent möglich) | Jassin | 5 |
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
- **n8n**: `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte Berlin Schule.json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen (Anwendung).json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen.json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Schadinsky – F00 – mit Grenzwert-Pfad (Jassin).json`; `07 Arbeitsplätze/Jassin/PoC/n8n/export/Jassin – Grenzwerte ermitteln und vergleichen (n8n-Export 15.12.2026).json`
- Gemini (Chat-Modell) · models/gemini-3.5-flash-lite · Google: `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte Berlin Schule.json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen (Anwendung).json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen.json`; `07 Arbeitsplätze/Jassin/PoC/n8n/export/Jassin – Grenzwerte ermitteln und vergleichen (n8n-Export 15.12.2026).json`
- GitHub (Dateien laden) · – · GitHub: `07 Arbeitsplätze/Jassin/PoC/n8n/Schadinsky – F00 – mit Grenzwert-Pfad (Jassin).json`
- Gmail · – · Google: `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte Berlin Schule.json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen (Anwendung).json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen.json`; `07 Arbeitsplätze/Jassin/PoC/n8n/export/Jassin – Grenzwerte ermitteln und vergleichen (n8n-Export 15.12.2026).json`
- Tavily (Websuche) · – · Tavily: `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte Berlin Schule.json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen (Anwendung).json`; `07 Arbeitsplätze/Jassin/PoC/n8n/Jassin – Grenzwerte ermitteln und vergleichen.json`; `07 Arbeitsplätze/Jassin/PoC/n8n/bauen.py`; `07 Arbeitsplätze/Jassin/PoC/n8n/export/Jassin – Grenzwerte ermitteln und vergleichen (n8n-Export 15.12.2026).json`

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
- **n8n**: `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_Gesamtworkflow_PoC_v1.0.json`
- Microsoft Graph · – · Microsoft 365: `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_Gesamtworkflow_PoC_v1.0.json`
- OneDrive · – · Microsoft 365: `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_Gesamtworkflow_PoC_v1.0.json`

## 4 Unbekannte Knoten (Katalog ergänzen)

Keine. Jeder gefundene Knoten ist im Katalog zugeordnet.

## 5 Nur in Notizen erwähnt (keine Nutzung belegt)

Anzahl Erwähnungen in den Notizen der Arbeitsplätze. Hinweis, wo man nachfragen sollte, kein Nachweis.

| Begriff | Carlo | Elouan | Jassin | Ole |
|---|---|---|---|---|
| Azure |  |  |  | 9 |
| Claude | 2 | 4 |  | 77 |
| Copilot |  |  |  | 10 |
| Gemini |  |  | 16 | 2 |
| Langflow |  |  |  | 30 |
| Mistral | 22 |  | 1 | 40 |
| OpenAI / GPT |  |  |  | 10 |
| Power Automate |  |  |  | 31 |
| Tavily |  |  | 13 |  |
| n8n Cloud | 6 |  |  | 8 |

## 6 Aus Chats (Claude Code / Codex)

Stellen, an denen in den KI-Sitzungen über ein Tool gesprochen wurde. Gesammelt von
`chat_sammler.py` auf dem Rechner jeder Person. **Erwähnt heißt nicht genutzt**:
Nutzer-Aussagen wiegen mehr als KI-Antworten.

Zählung je Person: Nutzer / KI

| Begriff | Elouan |
|---|---|
| ChatGPT | 0 / 1 |
| Claude-Modell / API | 0 / 7 |
| Copilot | 0 / 1 |
| Gemini | 1 / 6 |
| Langflow | 0 / 3 |
| Microsoft 365 | 0 / 5 |
| Mistral | 2 / 13 |
| Ollama | 0 / 1 |
| OpenAI / GPT | 1 / 3 |
| Tavily | 1 / 7 |
| n8n Tarif/Hosting | 0 / 9 |

### Elouan: letzte Aussagen

- 2026-12-14 · claude · Mistral: „prüfe pnukt 2 ob man mistral deckeln kann“
- 2026-12-14 · claude · Gemini, Mistral, OpenAI / GPT, Tavily: „ich bei n8n eigentlich den workflow teilen @⁨Flo⁩ [12.12.26, 13:35:31] Jassin: hab nur einen ageneten aktuell gemini weils einfach kostenlos ist nur für die veranschaulichung am ende kann man das modell wechseln auf irge“


## 7 Was der Scanner nicht sieht (abfragen)

- n8n: Cloud oder selbst gehostet, welcher Tarif (Starter/Pro), Anzahl Ausführungen pro Monat
- KI-Modelle: eigener API-Schlüssel oder Gratis-Kontingent, Tokens pro Lauf
- Tools außerhalb des Repos (z. B. ChatGPT im Browser, lokale Skripte, die nicht hochgeladen sind)
- Microsoft 365: bei Schadinsky vorhanden oder Test-Tenant des Teams
