---
typ: recherche
tags: [recherche, kosten, open-source, open-weight, eigenbetrieb, hardware, gpu, hetzner, ovhcloud, ollama, vllm, docling, n8n, mistral, eu-hosting, poc, team-workflow, business-case, dauerbetrieb]
stand: 2026-12-12
abrufdatum: 2026-12-12
bezug: "Auftragsschritt 3 (PoC betriebswirtschaftlich) und 4 (Dauerbetrieb): Variante C für den Team-Workflow (n8n, Laborwerte → Teilgutachten Asbest ja/nein, nur Berlin)"
vorgabe: "Entscheidungslog #30: im ersten Durchlauf kein US-Hosting"
---

# Recherche: Open-Source-Modelle im Eigenbetrieb (Variante C)

Prüft eine **Variante C**: Statt Mistral über `api.eu.mistral.ai` läuft ein Open-Weight-Modell bei Schadinsky im Büro (Kauf) oder auf einem gemieteten GPU-Server in der EU (Miete). Aufgabe des Modells: Messwerte aus Laborberichten (PDF, meist digital, teils Scan, Tabellen, verschiedene Labore) als JSON auslesen, optional einen kurzen Gutachtentext auf Deutsch schreiben. Der Grenzwertvergleich ist eine Regel und braucht kein Modell.

Grundlage für die API-Seite: [[Recherche Preise je Modell (EU-Hosting)]] (Kurs 1 € = 1,0820 $, 11.12.2026) und [[Recherche Lizenz- und Nutzungskosten K1]] §2 (Tokenmengen). Mengen und CFO-Kriterien: [[Annahmen & Basiswerte]] §7–§8, [[Leitplanken für KI-Agenten]].

> [!important] Lesehinweise
> - **Stufen:** A = wissenschaftlich/amtlich/etablierte Fachpresse · B = Interessenvertretung · C = Hersteller/Händler (nur Preise und technische Merkmale, **nie Beleg für einen Nutzen**).
> - **Kennungen:** `[E]` errechnet · `[Annahme]` Annahme dieser Notiz · `[Annahme K1]` Tokenannahme aus [[Recherche Lizenz- und Nutzungskosten K1]] §2.
> - **Preise:** Apple, Mifcom und Hetzner zeigen Preise **inkl. 19 % MwSt.** Für die Rechnung ist netto umgerechnet (÷ 1,19) `[E]`. OVHcloud-Monatspreise sind netto angegeben (die Seite zeigt brutto daneben).
> - Alle Abrufe am **12.12.2026**, wenn nicht anders vermerkt. Preise für GPUs ändern sich 2026 stark (Speicherknappheit, s. §2.2).
> - Speicherbedarf = Größe der Modelldatei. Dazu kommt Speicher für den Kontext (KV-Cache) und bei Apple der Anteil, den macOS selbst braucht. Wie viel genau, ist hier nicht erhoben `[Annahme: 15–25 % Reserve einplanen]`.

## Kernaussagen

1. **Technisch geht es, und die Modelle sind lizenzrechtlich sauber.** Fünf aktuelle Modellfamilien stehen unter **Apache 2.0** ohne EU-Einschränkung: Mistral Small 4 und Ministral 3 (Mistral, FR), gpt-oss (OpenAI, US), Gemma 4 (Google, US), Qwen4/Qwen3.8 (Alibaba, CN) [O1–O9]. **Llama 4** schließt die multimodalen Modelle für Firmen mit Sitz in der EU aus [O11]. **Teuken-7B** steht unter CC-BY-NC-4.0, also nicht für gewerbliche Nutzung [O10]. Das europäische **EuroLLM-9B** ist Apache 2.0, aber nur Text und klein [O10a].
2. **Für den Workflow reicht ein mittleres Modell mit Bildeingabe.** Qwen4-35B-A3B (Dezember 2026, 36–37 GB in 4-bit), Gemma 4 31B (19–20 GB in 4-bit) oder Ministral 3 14B (9 GB) laufen auf einem **Mac mini mit 64 GB** oder einer 24–32-GB-Karte. Mistral Small 4 (119 B, 4-bit 72–74 GB) und gpt-oss-120b (65 GB) brauchen 96–128 GB [O12][O13]. Ob diese Modelle **deutsche Laborberichte** zuverlässig auslesen, ist **nicht belegt**. Die Studien dazu nutzen ältere Modelle und medizinische Texte (Stufe A, §1.3).
3. **Die Hardware ist 2026 teuer, vor allem Grafikkarten.** Mac mini M5 Pro 64 GB: **3.319 €** brutto. Mac Studio M5 Max 128 GB: **5.859 €** brutto [O20][O21]. RTX 5090 32 GB: rund **7.700 €** nur für die Karte (UVP 2.099 €), Komplettsystem **12.149 €** [O23][O25]. RTX PRO 6000 96 GB: **10.999–14.999 €** nur die Karte [O26].
4. **Miete in der EU:** Hetzner GEX45 (24 GB, **Helsinki/Finnland**) **214 € netto/Monat** + 209 € Einrichtung. GEX63 (96 GB, Helsinki) **999 €/Monat**. Nur GEX131 (96 GB, 1.499 €/Monat) gibt es auch in **Falkenstein (DE)** [O30]. OVHcloud (Gravelines/FR): L4 24 GB **0,75 €/h bzw. 540 €/Monat**, L40S 48 GB **1,40 €/h bzw. 1.008 €/Monat** netto [O32].
5. **Gegen die Mistral-API verliert Variante C deutlich.** Die API kostet für Modell und OCR **13 / 41 / 147 €/Jahr** (niedrig/mittel/hoch) `[E]` aus `[Annahme K1]`. Variante C kostet mit Kauf oder Monatsmiete **3.300–23.300 €/Jahr**, davon die Betreuung `[Annahme]` 1.200–7.200 € (§4). Das ist das **23- bis 160-fache des hohen API-Falls**. Selbst die billigste Form (OVH L4 nur bei Bedarf, 1.350–4.950 €) kostet rund das 9- bis 34-fache.
6. **Gegen die Leitplanken:** Der Datenschutz spricht klar **für** den Eigenbetrieb im Büro (keine Übermittlung, kein Training, kein Dritter, wenn auch n8n lokal läuft). Dagegen stehen „**kein eigener IT-Mitarbeiter**“ und „Technik, Updates, Störungen beim Anbieter“ (GF 1A 1.3, GF 1B 3.2a) sowie die externe Betreuung **≤ 3.000 €/Jahr** (CFO 2B 1.4).
7. **Wirkung auf die CFO-Kriterien:** Variante C erhöht L um rund 3.300–17.100 €/Jahr. Der Payback im Fall „Stack A, ungünstig, ohne Schulung“ steigt von **14,9 auf 18–30 Monate** (Mac mini/Mac Studio/GEX45) `[E]`. Im Asbest-Szenario braucht es dafür **66–396 zusätzliche freigesetzte Stunden** im Jahr (§5).
8. **n8n Cloud kann ein Modell im Büronetz nicht ohne Weiteres erreichen.** Der Ollama-Knoten braucht eine erreichbare Basis-URL und optional einen API-Key [O15]. Zu n8n Cloud sagt die Doku nichts [O15][O16]. `[Annahme]`: Entweder wird der lokale Rechner per Reverse-Proxy oder Tunnel ins Netz gestellt, oder n8n läuft selbst betrieben im selben Netz (Community Edition kostenlos).

## 1. Modelle

### 1.1 Tabelle Modelle (Stand 12.12.2026)

Größen in 4-bit/8-bit = Dateigröße der Quantisierung bei Ollama bzw. Unsloth (Stufe C). Parameterzahl aus den Metadaten von Hugging Face (Stufe C).

| Modell | Herkunft | Veröffentlicht | Parameter | Lizenz | EU-Einschränkung? | Bild-/PDF-Eingabe | JSON / Funktionen | Speicher 4-bit | Speicher 8-bit | Quelle · Stufe |
|---|---|---|---|---|---|---|---|---|---|---|
| **Mistral Small 4** (`Mistral-Small-4-119B-2603`) | Mistral AI, FR | 16.03.2026 | 119 Mrd. gesamt, 6 Mrd. aktiv (MoE) | Apache 2.0 | nein | ja (Text + Bild; „document parsing“) | „native function calling and JSON output“ | 72–74 GB (UD-Q4_K_M 73,8 GB; MXFP4 71,8 GB) | 126,5 GB (Q8_0) | [O1][O2][O13] C. Hersteller nennt für den Eigenbetrieb **mindestens 4× H100** (volle Genauigkeit) [O1]. Nicht in der offiziellen Ollama-Bibliothek, nur als GGUF der Community |
| **Ministral 3 14B** (`Ministral-3-14B-Instruct-2512`) | Mistral AI, FR | Dez. 2025 | 14 Mrd. (+ 0,4 Mrd. Bildencoder) | Apache 2.0 | nein | ja | „native function calling and JSON outputting“ | 9,1 GB | 15 GB | [O3][O12] C. Deutsch ausdrücklich genannt. „passt in 24 GB VRAM in FP8“ [O3] |
| **gpt-oss-20b / -120b** | OpenAI, US | 05.08.2025 | 21 Mrd. / 117 Mrd. (5,1 Mrd. aktiv) | Apache 2.0 | nein | **nein** (nur Text, `text-generation`) | Funktionsaufrufe | 20b: 14 GB · 120b: 65 GB (MXFP4 nativ) | 120b Q8: 63,4 GB | [O4][O12][O13] C. „120b auf einer 80-GB-GPU, 20b in 16 GB“ [O4]. Seit Aug. 2025 keine neue Version |
| **Qwen4-35B-A3B** | Alibaba, CN | 03.12.2026 | 35 Mrd., 3 Mrd. aktiv; dazu 20 Mrd. N-Gramm-Einbettung + 2 Mrd. MTP (Datei 57 Mrd.) | Apache 2.0 | nein | ja (Bild + Video) | Chat-Completions-API, Werkzeuge | 36–37 GB | nicht gelistet (FP8-Version vorhanden) | [O5][O12] C. Neuestes offenes Modell der Recherche |
| **Qwen3.8-27B** | Alibaba, CN | 05.08.2026 | 28 Mrd. (dicht) | Apache 2.0 | nein | ja | ja | 18 GB | 30 GB | [O6][O12] C |
| **Gemma 4 31B / 26B-A4B / 12B** | Google, US | 02.04.2026 (31B, 26B), Mai 2026 (12B) | 31 / 26 (3,8 aktiv) / 12 Mrd. | **Apache 2.0** (erstmals, vorher eigene Lizenz) | nein | ja („Document/PDF parsing“, OCR mehrsprachig) | Funktionsaufrufe | 31B: 19–20 GB · 26B: 16–18 GB · 12B: 7–8 GB | 31B: 34 GB · 26B: 28 GB · 12B: 13 GB | [O7][O8][O12] C. 35+ Sprachen unterstützt [O7] |
| *EuroLLM-9B-Instruct-2512* | EU-Konsortium (UTTER) | Jan. 2026 | 9 Mrd. | Apache 2.0 | nein | nein (nur Text) | nicht angegeben | nicht erhoben | nicht erhoben | [O10a] C. Nur als Ausblick: klein, keine Bildeingabe |
| *Teuken-7B-instruct-v0.6* | OpenGPT-X, DE | Juli 2025 | 7 Mrd. | **CC-BY-NC-4.0** | – | nein | – | – | – | [O10] C. **Ausgeschlossen:** nicht kommerziell |
| *Llama 4 Scout/Maverick* | Meta, US | Apr. 2025 | 109 Mrd. (Scout) | Llama 4 Community License | **ja:** Rechte für multimodale Modelle werden Personen und Firmen mit Sitz in der EU **nicht** gewährt | – | – | – | – | [O11] C. **Ausgeschlossen** |

**Gedeckt durch die Vorgabe „kein US-Hosting“:** Im Eigenbetrieb läuft jedes dieser Modelle dort, wo die Hardware steht. Die Herkunft des Herstellers spielt nach GF 1B 3.4a nur eine Nebenrolle. Ob ein chinesisches oder US-Modell bei öffentlichen Auftraggebern trotzdem Fragen auslöst, ist **unklar** (nicht erhoben).

### 1.2 Was die Hersteller zu Dokumenten sagen (Stufe C, kein Nutzenbeleg)
- **Gemma 4:** Herstellerwert OmniDocBench 1.5 (mittlere Editierdistanz, kleiner ist besser): 31B 0,131 · 26B-A4B 0,149 · 12B 0,164 [O7]. Selbst gemessen, nicht unabhängig geprüft.
- **Qwen3.8-27B:** nennt OmniDocBench 1.5 in seiner Tabelle [O6]. Welche Spalte zu welchem Modell gehört, war aus der Modellkarte nicht eindeutig lesbar → **unklar**.
- **Mistral Small 4 / Ministral 3:** nennen „document parsing and extraction“ bzw. JSON-Ausgabe als Einsatzzweck, aber keine Dokument-Benchmarks [O1][O2][O3].
- **gpt-oss:** keine Bildeingabe. Scans und Tabellen müssen vorher durch ein OCR-Werkzeug (z. B. Docling, §1.4).

### 1.3 Belege aus der Wissenschaft (Stufe A)

| Aussage | Quelle | Stufe | Abruf |
|---|---|---|---|
| Ein lokal betriebenes Open-Source-Modell (Llama-2-70B) hat 197 deutsche und 202 englische Röntgenbefunde in ein Schema mit 48 Feldern überführt. Alle Ausgaben waren gültig. MCC 0,66 / F1 0,68 für Deutsch, 0,75 / 0,70 für Englisch. Der Unterschied zu zwei menschlichen Lesern lag im Bereich praktischer Gleichwertigkeit. Das Sprachverständnis schwankte nach Sprache und Befund | Woźnicki P. et al. (2025): Automatic structuring of radiology reports with on-premise open-source large language models. Eur Radiol 35(4):2018–2029, doi:10.1007/s00330-024-11074-y [O40] | A | 12.12.2026 (PubMed-Abstract) |
| Eine lokal betriebene Pipeline mit Open-Source-Modellen und RAG hat aus 800 deutschen medizinischen Berichten Daten mit bis zu 90 % Genauigkeit ausgelesen (Vergleich: manuelle Extraktion durch Ärzte und Studierende) | Wang Y., Leutner S., Ingrisch M., Klein C., Hinske L. C., Danhauser K. (2024): Optimizing Data Extraction: Harnessing RAG and LLMs for German Medical Documents. Stud Health Technol Inform 316:949–950 (MIE 2024), doi:10.3233/SHTI240567 [O41] | A (Kurzbeitrag) | 12.12.2026 |
| Docling wandelt PDFs lokal in ein strukturiertes Format um, Tabellenstruktur mit dem Modell TableFormer; MIT-Lizenz, läuft auf üblicher Hardware | Livathinos N., Auer C., Lysak M. et al. (2025): Docling: An Efficient Open-Source Toolkit for AI-driven Document Conversion. AAAI-25 Workshop, arXiv:2501.17887 [O42]; Auer C. et al. (2024): Docling Technical Report, arXiv:2408.09869 (**Preprint**) [O43] | A (Workshop) / A mit Vermerk Preprint | 12.12.2026 |

**Nicht belegt:** Eine Studie, die **aktuelle** Open-Weight-Modelle (2026) beim Auslesen **deutscher Laborberichte** (Schadstoffe, Tabellen verschiedener Labore) prüft, habe ich nicht gefunden. Die Studien oben nutzen ältere Modelle und medizinische Texte. Sie zeigen nur, dass lokale Modelle strukturiert auslesen **können**, nicht wie gut die hier genannten Modelle bei Schadinsky-Berichten sind. Das muss der Benchmark im PoC zeigen ([[Benchmarks PoC]]).

### 1.4 Werkzeuge

| Werkzeug | Zweck | Lizenz | Stand | Merkmal für den Workflow | Quelle · Stufe |
|---|---|---|---|---|---|
| **Ollama** | Modelle lokal betreiben (Mac, Linux, Windows) | MIT | v0.40.22 vom 05.12.2026 | JSON-Schema über das Feld `format` erzwingbar, auch bei Bildmodellen [O14] | [O14][O17] C |
| **vLLM** | Modellserver für NVIDIA-GPUs (Durchsatz) | Apache 2.0 | v0.35.0 vom 08.12.2026 | JSON-Schema über `structured_outputs` bzw. `response_format: json_schema` [O18] | [O17][O18] C |
| **llama.cpp** | GGUF-Modelle auf CPU/GPU/Mac (Grundlage für Community-Quantisierungen, z. B. Mistral Small 4) | MIT | v1.1.1 vom 04.12.2026 | – | [O17] C |
| **Docling** | PDF → strukturierter Text, Tabellenstruktur, OCR für Scans, Ausgabe JSON/Markdown | MIT (Modelle eigene Lizenzen) | v2.158.0 vom 10.12.2026 | läuft lokal und offline; Bildmodell GraniteDocling (Apache 2.0, 258 Mio. Parameter) einbindbar | [O17][O19][O42] C/A |

**n8n und Ollama:**
- Es gibt den Knoten **„Ollama Chat Model“** mit Zugangsdaten **Basis-URL** (Standard `http://localhost:11434`) und optionalem **API-Key** (Bearer-Token für einen Proxy) [O15].
- Die n8n-Doku behandelt nur selbst betriebene Installationen (Docker, gleiches Netz). **Zu n8n Cloud sagt sie nichts** [O15][O16].
- Eine JSON-Option zeigt die Doku des Knotens nicht [O16]. `[Annahme, testen]`: JSON-Schema per HTTP-Request-Knoten an die Ollama-API (`format`) oder über einen Strukturierungs-Parser in n8n.
- **Folge `[Annahme]`:** n8n Cloud (Frankfurt) erreicht `localhost` im Schadinsky-Büro nicht. Dafür müsste der Rechner aus dem Internet erreichbar sein (Reverse-Proxy mit TLS und Schlüssel oder Tunnel). Das ist ein zusätzliches Sicherheitsthema. Einfacher: **n8n Community Edition auf demselben Rechner** (kostenlos, [[Recherche Preise je Modell (EU-Hosting)]] Q27). Dann entfallen 24–60 €/Monat für n8n Cloud, es fehlen aber SSO, Team-Projekte und Git-Versionierung (ebd.).

## 2. Hardware kaufen

### 2.1 Tabelle Kauf

| Gerät | Preis brutto (netto `[E]`) | Speicher für Modelle | Welche Modelle passen (aus §1.1, ohne Reserve) | Leistungsaufnahme | Quelle · Stufe · Abruf |
|---|---|---|---|---|---|
| **(a) Mac mini M5 Pro**, 18-Core CPU, 20-Core GPU, **64 GB**, 512 GB SSD | 2.219 € + 1.100 € für 64 GB = **3.319 €** `[E]` (**2.789 €**) | 64 GB gemeinsamer Arbeitsspeicher (Teil davon für macOS) | Qwen4-35B-A3B 4-bit (37 GB), Gemma 4 31B 8-bit (34 GB), Qwen3.8-27B 8-bit (30 GB), gpt-oss-20b, Ministral 3 14B. **Nicht:** gpt-oss-120b, Mistral Small 4 | Leerlauf **6 W**, maximal **145 W** (Apple-Messung M5 Pro, 64 GB, 8 TB); maximal dauerhaft 155 W laut Datenblatt | Preis: Apple Store DE, Konfigurator [O20] C 12.12.; Strom: [O22a][O22c] C 12.12. |
| **(b) Mac Studio M5 Max**, 18-Core CPU, 40-Core GPU, **128 GB**, 512 GB SSD | ab 3.659 € (mit 48 GB) + 2.200 € für 128 GB = **5.859 €** `[E]` (**4.924 €**) | 128 GB gemeinsamer Arbeitsspeicher | zusätzlich Mistral Small 4 4-bit (72–74 GB) und gpt-oss-120b (65 GB) | Leerlauf **7 W**, maximal **200 W** (Apple-Messung für M5 Max **36 GB**; für 128 GB nicht angegeben `[Annahme: gleich]`); Datenblatt max. 480 W (gilt für M5 Ultra) | Preis: [O21] C 12.12.; Strom: [O22b][O22d] C 12.12. |
| **(c1) Grafikkarte RTX 5090**, 32 GB GDDR7 | UVP NVIDIA **2.099 €**; Handel **rund 7.700 €** (24.11.2026), 5.249 € (10.09.), ~5.300 € (16.09.) | 32 GB VRAM | Gemma 4 31B 4-bit, Gemma 26B-A4B 8-bit (28 GB, knapp), Qwen3.8-27B 4-bit, gpt-oss-20b, Ministral 3 14B 8-bit. **Nicht** ganz: Qwen4-35B-A3B 4-bit (37 GB) | **575 W** Grafikleistung, Systemnetzteil 1.000 W empfohlen | Preis: Netzwelt (Birkmann, 24.11.2026) [O23], PCGH (Zander, 10.09.2026) [O24], ComputerBase (16.09.2026) [O24a] A (Fachpresse, nennt Geizhals); UVP und Leistung: [O22e] C |
| **(c2) Komplettsystem** Mifcom „Workstation Core Ultra 7 270K Plus – RTX 5090“, 64 GB DDR5, Netzteil 1.200 W | **12.149 €** (**10.209 €**) | 32 GB VRAM + 64 GB RAM | wie (c1) | Leerlauf **unklar**; `[Annahme]` 80 W Leerlauf, 775 W unter Last (575 W Karte + rund 200 W System) | [O25] C 12.12. („InStock“, Lieferzeit 4–6 Werktage). Geizhals direkt war wegen Bot-Schutz nicht lesbar |
| **(d) RTX PRO 6000 Blackwell**, 96 GB GDDR7 (nur Karte) | **10.999–14.999 €** im deutschen Handel (Juni 2026); NVIDIA-Shop 13.250 $ netto; Marktstart Mai 2025: 10.815 € | 96 GB VRAM | alle Modelle aus §1.1, auch Mistral Small 4 4-bit und gpt-oss-120b | **600 W** (Workstation Edition), 300 W (Max-Q) | PCGH (Bauduin, 14.06.2026) [O26] A (Fachpresse). Komplettsystem-Preis: **unklar** |

Eine Profikarte mit **48 GB** (z. B. RTX PRO 5000) habe ich nicht erhoben.

### 2.2 Warum Grafikkarten so teuer sind
Die Fachpresse nennt den Bedarf von KI-Rechenzentren an GDDR7-Speicher und hohe RAM-Preise als Grund [O24][O26]. Die RTX 5090 kostet im Handel mehr als das Dreifache der UVP [O23]. **Folge für Schadinsky:** Ein Apple-Gerät ist 2026 der günstigste Weg zu 64–128 GB Modellspeicher. Die Apple-Preise sind Listenpreise und schwanken nicht mit dem Markt (Stufe C).

### 2.3 Strompreis

| Aussage | Quelle | Stufe | Abruf |
|---|---|---|---|
| Nicht-Haushaltskunden zahlten im 1. Halbjahr 2026 im Mittel **17,64 ct/kWh**, ohne MwSt. und andere abziehbare Steuern, vorläufig | Destatis (30.09.2026): Pressemitteilung Nr. 345, „Strom- und Gaspreise für Haushalte im 1. Halbjahr 2026 gesunken“, https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/09/PD26_345_61243.html [O27] | A | 12.12.2026 |
| Verbrauchsklasse **20–500 MWh/Jahr: 23,66 ct/kWh** (vorläufig, ohne MwSt.) | ebd. [O27] | A | 12.12.2026 |
| Eine Klasse unter 20 MWh nennt die Pressemitteilung nicht | ebd. [O27] | A | 12.12.2026 |

**Gerechnet wird mit 23,66 ct/kWh** `[Annahme]`. Ein kleines Büro liegt vermutlich unter 20 MWh. Kleine Abnehmer zahlen eher mehr, deshalb die höhere der beiden Zahlen. Den BDEW-Strompreisbericht (Stufe B, Interessenvertretung) habe ich abgerufen, aber nicht lesen können (PDF ohne Textebene im Werkzeug).

## 3. Hardware mieten (DE/EU)

| Anbieter / Typ | GPU, VRAM | Standort | Preis netto `[E]` (Anzeige brutto) | Einrichtung | Abrechnung | Leistung (Anbieter) | Quelle · Stufe · Abruf |
|---|---|---|---|---|---|---|---|
| **Hetzner GEX45** | RTX PRO 4000 Blackwell SFF, **24 GB**; 64 GB RAM | **nur Helsinki (FI)** | **214,00 €/Monat** (254,66 €); stündlich 0,343 € (0,4081 €) | **209,00 €** (248,71 €) | monatlich oder stündlich | Leerlauf 39 W, max. 188 W | [O30] C 12.12. |
| **Hetzner GEX63** | RTX PRO 6000 Blackwell Max-Q, **96 GB**; 128 GB RAM | **nur Helsinki (FI)** | **999,00 €/Monat** (1.188,81 €) | **999,00 €** | monatlich oder stündlich | 62 W / 456 W | [O30] C 12.12. |
| **Hetzner GEX131** | RTX PRO 6000 Blackwell Max-Q, **96 GB**; ab 256 GB RAM | **Falkenstein (DE)** oder Helsinki | ab **1.499,00 €/Monat** (1.783,81 €) | **1.499,00 €** | monatlich oder stündlich | 115 W / 575 W | [O30] C 12.12. |
| **OVHcloud l4-90** (Public Cloud) | 1× L4, **24 GB** | Gravelines (FR), GRA11 | **0,75 €/h** bzw. **540 €/Monat** | keine angegeben | stündlich oder Monatspreis | nicht angegeben | [O32] C 12.12. |
| **OVHcloud l40s-90** | 1× L40S, **48 GB** | Gravelines (FR), GRA11 | **1,40 €/h** bzw. **1.008 €/Monat** | keine angegeben | stündlich oder Monatspreis | nicht angegeben | [O32] C 12.12. |
| Scaleway (FR) | – | – | **unklar**: Preisseite gab HTTP 403 zurück | – | – | – | [O33] nicht lesbar |
| IONOS (DE) | – | – | nicht erhoben | – | – | – | – |

- **Hetzner** ist die Hetzner Online GmbH, Gunzenhausen (DE) [O31]. Einen AV-Vertrag schließt man selbst im Kundenkonto ab (Vorlage, Häkchen, keine eigene Fassung) [O31a]. **Achtung:** Bis auf GEX131 stehen die GPU-Server in **Finnland**. Das ist EU, aber nicht Deutschland.
- **OVHcloud** rechnet stündlich ab. `[Annahme]`: Wird der Server nur für die Läufe gestartet (rund 30–60 Läufe im Monat, K1 §4 A), sinken die Kosten stark. Das braucht aber eine Start-Stopp-Steuerung und Wartezeit beim Hochfahren.
- Das **Kostendach von 1.000 €/Monat** (CFO 1C 1.1): GEX45 und L4 liegen darunter. GEX63 liegt mit 999 € genau an der Grenze. GEX131 und L40S (Monatspreis) liegen darüber.

## 4. Vergleich Variante C gegen Mistral EU-API (€/Jahr, netto)

### 4.1 API-Seite (nur Modell und OCR, Rest von Stack A unverändert)

Tokenmengen aus [[Recherche Lizenz- und Nutzungskosten K1]] §2 `[Annahme K1]`, Preise aus [[Recherche Preise je Modell (EU-Hosting)]] (Large 4 EU 0,77 $ / 2,31 $ je 1 Mio. Token; OCR 4.1 EU 4,40 $ je 1.000 Seiten; 1 € = 1,0820 $).

| | niedrig | mittel | hoch |
|---|---|---|---|
| Token im Monat Input / Output `[Annahme K1]` | 0,63 / 0,08 Mio. | 2,83 / 0,25 Mio. | 11,18 / 1,11 Mio. |
| Seiten OCR im Monat `[Annahme K1]` | 121 | 213 | 475 |
| Mistral Large 4 EU, €/Monat `[E]` | 0,62 | 2,55 | 10,33 |
| OCR 4.1 EU, €/Monat `[E]` | 0,49 | 0,87 | 1,93 |
| **API gesamt, €/Jahr** `[E]` | **13** | **41** | **147** |

Die Mengen gelten für den **ganzen Kurzbericht** (Szenario V). Im Asbest-Umfang (Szenario A) wären sie kleiner. Die API wird dann noch billiger.

### 4.2 Variante C je Option

Rechenregeln:
- Kauf: Nettopreis ÷ 3 Jahre (lineare Abschreibung, Vorgabe des PM).
- Strom bei 23,66 ct/kWh: „Grundfall“ = Leerlauf rund um die Uhr + **200 h/Jahr Volllast** `[Annahme]`; „Obergrenze“ = Volllast rund um die Uhr.
- Miete: 12 Monate + Einrichtung, über 3 Jahre verteilt.
- **Betreuung `[Annahme]`:** Updates von Betriebssystem, Ollama/vLLM und Modell, Überwachung, Datensicherung, Störungen. Kauf im Büro **2–6 h/Monat**, Mietserver **1–4 h/Monat** (Hardware beim Anbieter). Satz **100 €/h** extern `[Annahme]`; im Vault ist kein Satz für ein IT-Systemhaus belegt. Ergibt **2.400–7.200 €/Jahr** (Kauf) bzw. **1.200–4.800 €/Jahr** (Miete). Einmalige Einrichtung `[Annahme]` 16–40 h = 1.600–4.000 €, **nicht** in der Tabelle (gehört in I).

| Option | Hardware/Miete €/Jahr `[E]` | Strom €/Jahr `[E]` (Grundfall · Obergrenze) | Betreuung €/Jahr `[Annahme]` | **Summe €/Jahr** `[E]` | Faktor gegen API mittel (41 €) |
|---|---|---|---|---|---|
| **Mistral EU-API** (Vergleich) | – | – | 0 zusätzlich | **13 / 41 / 147** | 1 |
| (a) Mac mini 64 GB, Kauf | 930 (2.789 ÷ 3) | 19 · 301 (82 · 1.270 kWh) | 2.400–7.200 | **3.349–8.430** | rund 80–205 |
| (b) Mac Studio 128 GB, Kauf | 1.641 (4.924 ÷ 3) | 24 · 415 (101 · 1.752 kWh) | 2.400–7.200 | **4.065–9.256** | rund 100–225 |
| (c2) Workstation RTX 5090, Kauf | 3.403 (10.209 ÷ 3) | 202 · 1.606 `[Annahme Leistung]` | 2.400–7.200 | **6.006–12.209** | rund 145–300 |
| (d) RTX PRO 6000, nur Karte | 3.081–4.201 (9.243–12.604 ÷ 3) | **unklar** (Rest-System fehlt) | 2.400–7.200 | **> 5.500**, Rest **unklar** | – |
| Hetzner GEX45 (24 GB), Miete | 2.638 (2.568 + 209 ÷ 3) | im Preis | 1.200–4.800 | **3.838–7.438** | rund 95–180 |
| Hetzner GEX63 (96 GB), Miete | 12.321 | im Preis | 1.200–4.800 | **13.521–17.121** | rund 330–420 |
| Hetzner GEX131 (96 GB, DE), Miete | 18.488 | im Preis | 1.200–4.800 | **19.688–23.288** | rund 480–570 |
| OVHcloud L4 (24 GB), 24/7 | 6.480 | im Preis | 1.200–4.800 | **7.680–11.280** | rund 190–275 |
| OVHcloud L4, nur bei Bedarf | 150 (200 h × 0,75 € `[Annahme]`) | im Preis | 1.200–4.800 | **1.350–4.950** | rund 33–120 |

**Was die Tabelle nicht enthält:**
- n8n und Supabase bleiben in beiden Varianten gleich. Läuft n8n selbst betrieben auf dem Mac, **spart** Variante C (a)/(b) die n8n-Cloud-Gebühr von 288–720 €/Jahr ([[Recherche Preise je Modell (EU-Hosting)]] §2.5). Das ändert das Ergebnis nicht.
- Kein Ersatzgerät, keine Redundanz. Fällt das Gerät aus, schreibt der PL wieder von Hand. Wie lange eine Reparatur bei Apple oder Mifcom dauert: **unklar**.
- Durchsatz: Wie lange ein Bericht mit 44.000–101.000 Token Eingabe auf dem Mac mini braucht, ist **nicht erhoben**. `[Annahme]`: Für 30–60 Läufe im Monat reicht jedes Gerät, solange ein Lauf ein paar Minuten dauern darf.

## 5. Bewertung gegen Leitplanken und CFO-Kriterien

### 5.1 Leitplanken ([[Leitplanken für KI-Agenten]])

| Leitplanke | Variante C Kauf (Büro) | Variante C Miete (Hetzner/OVH) | Mistral EU-API |
|---|---|---|---|
| AVV (GF 1B 3.4a) | entfällt fürs Modell, solange alles im Büro bleibt `[Annahme, Datenschutzberater]` | nötig; Hetzner: Vorlage im Kundenkonto [O31a]; OVH nicht geprüft | nötig; DPA mit Opt-out ([[Recherche Lizenz- und Nutzungskosten K1]] §7) |
| Verarbeitung und Speicherung in der EU | **ja**, im eigenen Büro | **ja** (FI, DE, FR) | ja, nur mit `api.eu.mistral.ai`; Steuerungsebene nicht regional (K1 §7) |
| Kein Training mit Eingaben | **ja**, technisch ausgeschlossen | ja (Server gemietet, Modell eigenes) `[Annahme]` | nur nach Opt-out (K1 §7) |
| Zustimmung der Auftraggeber (CFO 1B 3.3: Cloud-Dienst = Dritter) | **entfällt**, wenn auch n8n im Büro läuft `[Annahme]`. Mit n8n Cloud bleibt n8n ein Dritter | nötig (Hetzner/OVH = Dritte) | nötig |
| „Kein eigener IT-Mitarbeiter“ (GF 1A 1.3, GF 1B 3.2a) | **Konflikt.** Updates, Störungen und Sicherheit liegen bei Schadinsky oder einem Dienstleister | **teilweise Konflikt.** Hardware beim Anbieter, Software (OS, Modellserver) beim Kunden (dedizierter Server, `[Annahme]`) | erfüllt |
| „Technik, Updates, Störungen: beim Anbieter“ (GF 1B 3.2a) | nicht erfüllt | nur Hardware | erfüllt |
| Externe Betreuung ≤ 3.000 €/Jahr (CFO 2B 1.4) | **gerissen** bei mehr als 2,5 h/Monat à 100 € `[Annahme]` | gerissen ab 2,5 h/Monat | erfüllt (Betreuung unverändert) |
| Lizenzen ≤ 1.000 €/Monat (CFO 1C 1.1) | ja (AfA 78–137 €/Monat bei Mac) | GEX45 ja, GEX63 an der Grenze, GEX131 nein | ja |
| Vertrag monatlich kündbar, keine Vorauszahlung (CFO 2B 1.5) | **nein:** Kauf ist Vorauszahlung | ja, monatlich (Einrichtungsgebühr einmalig) | ja |
| „Lieber 80 % Leistung mit ruhigem Gewissen“ (GF 1B 3.4b) | spricht für C, wenn die Qualität reicht | wie links | EU-Endpunkt erfüllt das ebenfalls |

### 5.2 CFO-Kriterien

**Pilotbudget ≤ 10.000 € extern** (CFO 1A 1.1):
- Mac mini (2.789 € netto) nimmt **28 %** des Budgets, Mac Studio (4.924 €) **49 %** `[E]`. Die übrigen bekannten Posten (Datenschutzberater 600–900 €, Lizenzen 255–720 €, [[Annahmen & Basiswerte]] §8.4) passen noch hinein. Für Einrichtung und Beratung blieben 5.391–6.334 € (Mac mini) bzw. 3.256–4.199 € (Mac Studio) statt 8.180–9.123 € `[E]` (10.000 − Gerät − bekannte Posten 877–1.820 €).
- Workstation RTX 5090 (10.209 € netto) **sprengt** das Budget allein.
- Hetzner GEX45 im Pilot (3 bzw. 6 Monate): 851 bzw. 1.493 € inkl. Einrichtung `[E]`.

**Payback und laufende Kosten** (Rechnung wie [[Annahmen & Basiswerte]] §7.1 / §8.4, korrigiertes I; ΔL = Summe aus §4.2 minus API niedrig 13 €) `[E]`:

| Option (Spanne aus §4.2) | ΔL €/Jahr | Payback „Stack A, ungünstig, ohne Schulung“ (heute 14,9 Monate) | Payback „günstig“ (heute 9,6) | zusätzlich nötige freigesetzte h/Jahr (q = 0,6–0,7) |
|---|---|---|---|---|
| Mac mini | 3.336–8.417 | **18,2–27,7** | 11,0–13,9 | 66–195 |
| Mac Studio | 4.052–9.243 | **19,1–30,2** | 11,3–14,5 | 80–214 |
| Workstation RTX 5090 | 5.993–12.196 | **22,2–45,1** | 12,3–17,4 | 119–282 |
| Hetzner GEX45 | 3.825–7.425 | **18,8–25,1** | 11,2–13,2 | 76–172 |
| Hetzner GEX63 | 13.508–17.108 | **57,8–251** | 19,0–25,7 | 268–396 |

Rechenweg Beispiel Mac mini, untere Grenze: L = 12.922,50 + 3.336 = 16.258,50 €; DB 31.104 €; netto 14.845,50 €; Payback 22.500 ÷ (14.845,50 ÷ 12) = 18,2 Monate. Zusätzliche Stunden: 3.336 ÷ (72 € × 0,6) = 77 h bzw. ÷ (72 × 0,7) = 66 h.

**Lesart [Deutung]:**
- Im ungünstigen Fall mit Stack A reißt **jede** Option die 18 Monate, ab Mac mini mit wenig Betreuung knapp (18,2).
- Im Asbest-Szenario A ist schon ohne Variante C Menge knapp ([[Annahmen & Basiswerte]] §8.7). 66–396 zusätzliche Stunden machen das schwerer.
- Variante C lohnt sich wirtschaftlich nicht. Sie hat einen **Datenschutz-Vorteil**: kein Dritter, wenn n8n mitläuft. Das kann ein Argument sein, wenn ein Auftraggeber die Zustimmung verweigert (CFO 1B 3.3) oder die größte Wohnungsbaugesellschaft ihre Unterauftragnehmer-Klausel streng auslegt. Dann ist C eine **Rückfallebene**, kein Standard.

## 6. Unklare Punkte

1. **Qualität:** Wie gut die Modelle aus §1.1 deutsche Laborberichte verschiedener Labore auslesen, ist nicht belegt (§1.3). Nur ein Benchmark im PoC mit denselben Testsätzen wie für Mistral zeigt das.
2. **n8n Cloud ↔ lokales Modell:** Die Doku sagt nichts dazu. Ob n8n Cloud eine Basis-URL im Internet mit API-Key ansprechen darf und wie man das absichert, ist ungetestet.
3. **Mac-Speicher:** Wie viel der 64/128 GB macOS der GPU tatsächlich überlässt, ist hier nicht erhoben. Bei 64 GB kann Qwen4-35B-A3B (37 GB) mit großem Kontext knapp werden.
4. **Stromaufnahme Mac Studio 128 GB** und **Workstation RTX 5090** im Leerlauf: nicht angegeben bzw. nicht gefunden. Gerechnet mit Annahmen.
5. **GPU-Preise:** Geizhals war wegen Bot-Schutz nicht direkt lesbar. Die Werte stammen aus der Fachpresse (24.11. und Sept. 2026). Ein Komplettsystem mit RTX PRO 6000 ist nicht erhoben.
6. **Scaleway und IONOS:** Preise nicht lesbar bzw. nicht erhoben.
7. **Betreuungsaufwand und Stundensatz:** reine Annahmen (2–6 h/Monat, 100 €/h). Ob das IT-Systemhaus von Schadinsky (CFO 1B 3.2c) so etwas anbietet und zu welchem Satz, ist offen.
8. **Durchsatz:** Zeit je Bericht auf Mac mini, Mac Studio, GEX45 nicht gemessen.
9. **Mistral Small 4 lokal:** Der Hersteller nennt 4× H100 als Mindestausstattung. Die 4-bit-Fassungen (72–74 GB) stammen von der Community. Wie viel Qualität die Quantisierung kostet, ist nicht belegt.
10. **Datenschutz bei Kauf:** Ob für ein Modell im eigenen Büro wirklich kein AVV und keine Zustimmung der Auftraggeber nötig ist, muss der Datenschutzberater bestätigen (GF 1B 3.5).
11. **Herkunft der Modelle** (CN/US) gegenüber öffentlichen Auftraggebern: nicht geprüft.
12. **OVHcloud:** AVV und Mindestlaufzeit des Monatspreises nicht geprüft.

## Quellen

Alle Abrufe am 12.12.2026, wenn nicht anders angegeben.

**Modelle (Stufe C)**
- [O1] Mistral AI (16.03.2026): Mistral Small 4 (Ankündigung). https://mistral.ai/news/mistral-small-4/
- [O2] Mistral AI: Modellkarte Mistral-Small-4-119B-2603. https://huggingface.co/mistralai/Mistral-Small-4-119B-2603
- [O3] Mistral AI: Modellkarte Ministral-3-14B-Instruct-2512. https://huggingface.co/mistralai/Ministral-3-14B-Instruct-2512
- [O4] OpenAI: Modellkarte gpt-oss-20b (und gpt-oss-120b). https://huggingface.co/openai/gpt-oss-20b
- [O5] Qwen/Alibaba: Modellkarte Qwen4-35B-A3B (angelegt 03.12.2026, Update 07.12.2026). https://huggingface.co/Qwen/Qwen4-35B-A3B
- [O6] Qwen/Alibaba: Modellkarte Qwen3.8-27B. https://huggingface.co/Qwen/Qwen3.8-27B
- [O7] Google DeepMind: Modellkarte gemma-4-31B-it (inkl. Benchmarktabelle). https://huggingface.co/google/gemma-4-31B-it
- [O8] Google (02.04.2026): Gemma 4: Byte for byte, the most capable open models. https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/
- [O9] Hugging Face API, Lizenz- und Parametermetadaten der Modelle aus §1.1. https://huggingface.co/api/models/<id>
- [O10] OpenGPT-X: Modellkarte Teuken-7B-instruct-v0.6 (Lizenz cc-by-nc-4.0). https://huggingface.co/openGPT-X/Teuken-7B-instruct-v0.6
- [O10a] UTTER-Projekt: Modellkarte EuroLLM-9B-Instruct-2512. https://huggingface.co/utter-project/EuroLLM-9B-Instruct-2512
- [O11] Meta: Llama 4 Acceptable Use Policy (EU-Klausel). https://dev.meta.ai/llama/llama4/use-policy/
- [O12] Ollama: Modellbibliothek, Tags und Größen für qwen4, gemma4, gpt-oss, ministral-3, qwen3.8, mistral-small3.2. https://ollama.com/library/<modell>/tags
- [O13] Unsloth: GGUF-Dateien Mistral-Small-4-119B-2603 und gpt-oss-120b (Dateigrößen). https://huggingface.co/unsloth/Mistral-Small-4-119B-2603-GGUF

**Werkzeuge (Stufe C)**
- [O14] Ollama: Structured outputs. https://docs.ollama.com/capabilities/structured-outputs
- [O15] n8n: Ollama credentials. https://docs.n8n.io/integrations/builtin/credentials/ollama/
- [O16] n8n: Ollama Chat Model node und Common issues. https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.lmchatollama/
- [O17] GitHub-API: Lizenz und letzte Version von ollama/ollama, vllm-project/vllm, ggml-org/llama.cpp, docling-project/docling. https://api.github.com/repos/<repo>
- [O18] vLLM: Structured Outputs. https://docs.vllm.ai/en/latest/features/structured_outputs.html
- [O19] Docling-Projekt: README. https://github.com/docling-project/docling

**Hardware (Stufe C, Fachpresse Stufe A)**
- [O20] Apple Store DE: Mac mini kaufen, Konfigurator M5 Pro 18-Core CPU/20-Core GPU (2.219 €; 48 GB +660 €; 64 GB +1.100 €). https://www.apple.com/de/shop/buy-mac/mac-mini
- [O21] Apple Store DE: Mac Studio kaufen, Konfigurator M5 Max 18-Core CPU/40-Core GPU (ab 3.659 € mit 48 GB; 64 GB +440 €; 128 GB +2.200 €). https://www.apple.com/de/shop/buy-mac/mac-studio
- [O22a] Apple: Mac mini – Technische Daten (max. Dauerleistung 155 W). https://www.apple.com/de/mac-mini/specs/
- [O22b] Apple: Mac Studio – Technische Daten (max. Dauerleistung 480 W). https://www.apple.com/de/mac-studio/specs/
- [O22c] Apple Support 103253: Mac mini power consumption and thermal output. https://support.apple.com/103253
- [O22d] Apple Support 102027: Mac Studio power consumption and thermal output. https://support.apple.com/102027
- [O22e] NVIDIA: GeForce RTX 5090 (575 W, Systemnetzteil 1.000 W, 32 GB). https://www.nvidia.com/de-de/geforce/graphics-cards/50-series/rtx-5090/
- [O23] Birkmann, Y. (24.11.2026): RTX 5090 wieder lieferbar … Netzwelt. https://www.netzwelt.de/news/261186-rtx-5090-lieferbar-rueckzugs-geruechten-fuellen-lager-preise-bedeutet.html — Stufe A (Fachpresse)
- [O24] Zander, M. (10.09.2026): Geforce RTX 5090 nicht unter 5.200 Euro erhältlich. PC Games Hardware. https://www.pcgameshardware.de/Geforce-RTX-5090-Grafikkarte-281029/News/Preis-klettert-ueber-5000-Euro-1553400/ — Stufe A (Fachpresse)
- [O24a] Vecellio del Monego, F. (16.09.2026): GeForce RTX 5090 €: Steigende Preise und knappe Lager speisen EOL-Gerüchte. ComputerBase. https://www.computerbase.de/news/grafikkarten/geforce-rtx-5090-euro-steigende-preise-und-knappe-lager-speisen-eol-geruechte.99437/ — Stufe A (Fachpresse)
- [O25] Mifcom: Workstation – Core Ultra 7 270K Plus – RTX 5090 (12.149 €, InStock). https://www.mifcom.de/workstation-core-ultra-7-270k-plus-rtx-5090-id229
- [O26] Bauduin, S. (14.06.2026): RTX Pro 6000: Nvidia macht Profi-GPU jetzt 55 Prozent teurer. PC Games Hardware. https://www.pcgameshardware.de/Grafikkarten-Grafikkarte-97980/News/RTX-Pro-6000-Preis-13250-US-Dollar-1545247/ — Stufe A (Fachpresse)

**Strom (Stufe A)**
- [O27] Statistisches Bundesamt (30.09.2026): Pressemitteilung Nr. 345. https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/09/PD26_345_61243.html
- [O28] BDEW: Strompreisanalyse 10/2026 — Stufe B (Interessenvertretung), **abgerufen, aber nicht lesbar**. https://www.bdew.de/media/documents/BDEW_Strompreisanalyse_102026_1.pdf

**Miete (Stufe C)**
- [O30] Hetzner: GPU-Server (GEX45, GEX63, GEX131, GEX430), Preise, Standorte, Leistungsaufnahme. https://www.hetzner.com/de/dedicated-rootserver/matrix-gpu/
- [O31] Hetzner: Impressum/Rechtliches (Hetzner Online GmbH, Gunzenhausen). https://www.hetzner.com/de/legal/data-processing-agreement
- [O31a] Hetzner Docs: Datenschutz bei Hetzner (AV-Vertrag im Kundenkonto). https://docs.hetzner.com/de/general/company-and-policy/data-protection-at-hetzner/
- [O32] OVHcloud: Public Cloud Preise (l4-90, l40s-90, Region GRA11). https://www.ovhcloud.com/de/public-cloud/prices/
- [O33] Scaleway: GPU-Preise (HTTP 403, nicht lesbar). https://www.scaleway.com/en/pricing/gpu/

**Wissenschaft (Stufe A)**
- [O40] Woźnicki P., Laqua C., Fiku I., et al. (2025): Automatic structuring of radiology reports with on-premise open-source large language models. European Radiology 35(4):2018–2029. doi:10.1007/s00330-024-11074-y. PMID 39390261
- [O41] Wang Y., Leutner S., Ingrisch M., Klein C., Hinske L. C., Danhauser K. (2024): Optimizing Data Extraction: Harnessing RAG and LLMs for German Medical Documents. Studies in Health Technology and Informatics 316:949–950. doi:10.3233/SHTI240567
- [O42] Livathinos N., Auer C., Lysak M., et al. (2025): Docling: An Efficient Open-Source Toolkit for AI-driven Document Conversion. AAAI-25 Workshop on Open-Source AI for Mainstream Use. arXiv:2501.17887
- [O43] Auer C., et al. (2024): Docling Technical Report. arXiv:2408.09869 — **Preprint**

**Aus dem Vault übernommen:** [[Recherche Preise je Modell (EU-Hosting)]] (Mistral-Preise, n8n, Kurs), [[Recherche Lizenz- und Nutzungskosten K1]] §2 (Tokenmengen, Seiten), [[Annahmen & Basiswerte]] §7–§8 (L, I, DB, q, Payback), [[Leitplanken für KI-Agenten]] (GF/CFO-Vorgaben), [[IT-Systeme & Daten]].
