---
typ: recherche
tags: [recherche, kosten, lizenzen, datenschutz, avv, tokenkosten, k1, konzept-b2, stack-a, stack-b, stack-c, mistral, n8n, copilot-studio, langdock, payback]
stand: 2026-12-02
abrufdatum: 2026-12-02
auftrag: "Laufende Lizenz- und Nutzungskosten für K1 (Standardbericht-Entwurf + Klärfall-Agent, Konzept B2) belegen, als Ersatz für Kennung A (600–1.000 €/Monat) in Annahmen & Basiswerte §7"
---

# Recherche Lizenz- und Nutzungskosten K1

> [!important] Lesehinweise
> - Kennungen: **`[C, Listenpreis, Stand TT.MM.JJJJ]`** = Herstellerpreisliste (Stufe C) · **`[E]`** = errechnet · **`[Annahme]`** = Annahme dieser Notiz (vor allem Tokenmengen).
> - Stufe C belegt nur Preise und Merkmale, nie einen Nutzen.
> - Alle Preise netto ohne MwSt. Dollarpreise umgerechnet mit **1 € = 1,0957 $** (EZB-Referenzkurs 27.11.2026, übernommen aus [[Recherche Claude im Betrieb – EU, AVV, Kosten]]).
> - Gilt für den **Dauerbetrieb**. Der Pilot (3 Nutzer, GF 2B 1.4a) ist bei A und B gleich teuer, weil die Fixkosten nicht von der Nutzerzahl abhängen. Bei C wird er billiger.
> - Geprüft am 02.12.2026 ([[Prüfprotokoll]], „Nachprüfung Payback / Lizenzen / Lücken“). Nachgebessert am 02.12.2026: §7 neu (Inferenz, Speicherung und Steuerungsebene getrennt; GF-Bedingungen je Stack), FAQ-Fundstelle in §3, Langdock-Fußnote in §4 C, Hinweis 290 Berichte ≠ 290 h in §1.
> - **Achtung Verwechslung:** „290 Berichte“ in dieser Notiz ist die Untergrenze der Berichtsmenge (320 − 10 %, CFO 1B 3.1). Das ist **nicht** der Nachfragedeckel von 290 h aus [[Problemkosten]] (Blatt W1) bzw. [[Annahmen & Basiswerte]] §7.1. Die Gleichheit der Zahl ist Zufall.

## Kurzfassung
1. **Die Kennung A (600–1.000 €/Monat) ist für keinen Stack belegbar.** Mit Listenpreisen vom 02.12.2026 kostet K1 im Dauerbetrieb **84–95 €/Monat (Stack A)**, **24–239 €/Monat (Stack B, ohne Reasoning-Modell)** und **70–463 €/Monat (Stack C)** `[E]`.
2. **Die Fixkosten bestimmen den Preis, nicht die Token.** Selbst im hohen Fall kosten die Modellaufrufe mit Mistral Large 4 nur rund 10 €/Monat `[E]`. Was teuer wird, sind Plattform und Sitzlizenzen.
3. **Die einzige Konstellation, die das Kostendach von 1.000 € sprengt:** Stack B mit einem **Reasoning-Modell** im hohen Mengenfall. Das sind rund 1.190 €/Monat `[E]`, weil Copilot Studio Reasoning-Token mit 10 Credits je 1.000 Token abrechnet.
4. **Einsetzbarer Wert für den Quantifizierer:** **L = 85 / 190 / 465 €/Monat** (niedrig/mittel/hoch über alle Stacks; Herleitung in §5). Für Stack A allein reicht **85 / 90 / 120 €/Monat**.
5. **Neu und wichtig für den Datenschutz (§7):** Der GF verlangt drei Dinge zusammen: AV-Vertrag, Verarbeitung **und** Speicherung in der EU, kein Training (GF 1B 3.4a). Bei Mistral sind das drei getrennte Ebenen. **Inferenz:** Nur der Endpunkt `api.eu.mistral.ai` sagt einen Ort zu (EU- und EFTA-Rechenzentren), der Standard-Endpunkt nicht [P2]. **Speicherung:** standardmäßig im EWR, je nach Funktion zeitweise auch außerhalb der EU [P15]. **Steuerungsebene** (Konto, Keys, Abrechnung, Analytics) kann außerhalb liegen [P2]. **Training:** Laut DPA (gültig ab 27.07.2026) trainiert Mistral mit Kundendaten, **außer der Kunde widerspricht** [P16]. Für die API gibt es dafür einen Schalter [P17]. Die Angabe „kein Training auf API-Daten“ ([[Tool-Screening Impuls 2]] Q39) ist damit überholt. Ergebnis für Stack A: **erfüllbar, aber nicht ab Werk**. Es braucht den EU-Endpunkt, den Opt-out und den unterschriebenen DPA. Drei Punkte bleiben vertraglich offen (Tabelle in §7.2).

## 1. Mengen aus dem Case
| Größe | Wert | Quelle |
|---|---|---|
| Standardberichte je Jahr | 320, Schwankung ±10 % | CFO 1B 3.1 |
| ähnliche Berichte zusätzlich | ~60, zusammen ~380 | CFO 1B 3.1 |
| Spanne für die Rechnung | 290 / 320 / 380 Berichte im Jahr = 24,2 / 26,7 / 31,7 im Monat (290 = 320 − 10 %; **nicht** der Nachfragedeckel 290 h) | `[E]` aus CFO 1B 3.1 |
| Berichte mit widersprüchlichen Laborwerten | ~1 von 20 | BL 1B 3.3c |
| Klärfälle für den Agenten | 290/20 … 380/20 = 14,5 / 16 / 19 im Jahr = 1,2 / 1,3 / 1,6 im Monat | `[E]` aus CFO 1B 3.1, BL 1B 3.3c |
| Altgutachten digital | ~6.000 (Word/PDF, seit ~2008, meist Kurzberichte; ältere als Scan ohne OCR) | BL 1B 3.1 |
| Textbausteine | ~120 | BL 1B 3.1 |
| Projektleiter | ~9 PL; Blanco als BL dazu | GF 1B 1.8a |
| Pilotteam | Blanco + 1–2 | GF 2B 1.4a |
| Ablage | Altgutachten auf dem Dateiserver im Büro; Vorlagen, Textbausteine, Grenzwerttabelle in SharePoint | CFO 1B 3.2a |
| bestehende Lizenzen | M365 Business Standard, 18 Lizenzen; Power Automate (Basis) enthalten, ungenutzt; kein Copilot, kein Azure | CFO 1B 3.2c–e |

**Sitzlizenzen:** Bei Stack A und B braucht der PL **keinen** eigenen Platz in der KI-Plattform. Er bekommt den Entwurf als Word-Datei in SharePoint oder Outlook (M365 ist vorhanden, CFO 1B 3.2c). Sitze fallen nur bei Stack C an, sobald ein PL den Klärfall-Agenten im Langdock-Chat nutzt: 3 (Pilotteam) bis 10 (9 PL + Blanco), im hohen Fall 11 mit der CFO als Admin `[Annahme]`.

## 2. Token je Bericht `[Annahme]`
Im Vault gibt es **keine** Seitenzahl je Laborbericht. Alle Werte dieser Tabelle sind deshalb Annahmen. Sie sind so gewählt, dass der hohe Fall großzügig ist.

| Baustein | niedrig | mittel | hoch |
|---|---|---|---|
| Seiten Laborbericht + Auftrag (mobiplan) | 5 | 8 | 15 |
| Token je Seite (Tabellen nach OCR) | 1.500 | 2.000 | 3.000 |
| Anweisung, Grenzwerttabelle, Textbausteine | 10.000 | 20.000 | 40.000 |
| Auszüge aus Altgutachten (Suche) | 4.000 | 8.000 | 16.000 |
| **Input je Durchlauf** | 21.500 | 44.000 | 101.000 |
| Durchläufe je Bericht (Entwurf, Prüfung, Korrektur) | 1 | 2 | 3 |
| Output je Durchlauf (inkl. Reasoning) | 3.000 | 4.000 | 10.000 |
| **Je Bericht: Input / Output** | 21.500 / 3.000 | 88.000 / 8.000 | 303.000 / 30.000 |
| Klärfall-Agent: Läufe je Fall × Input / Output je Lauf | 3 × 30.000 / 3.000 | 6 × 60.000 / 5.000 | 10 × 100.000 / 10.000 |
| **Summe im Monat: Input / Output** `[E]` | 0,63 Mio. / 0,08 Mio. | 2,83 Mio. / 0,25 Mio. | 11,18 Mio. / 1,11 Mio. |

Rechenweg Monatssumme: Berichte im Monat × Token je Bericht + Klärfälle im Monat × Läufe × Token je Lauf. Beispiel mittel, Input: 26,67 × 88.000 + 1,333 × 6 × 60.000 = 2.346.667 + 480.000 = 2,83 Mio. `[E]`.

**Zum Vergleich:** [[Recherche Claude im Betrieb – EU, AVV, Kosten]] rechnet mit 4.568 Token je PDF-Seite, wenn das PDF als Bild an Claude geht. Hier wird zuerst OCR gemacht, dann Text gesendet. Deshalb liegen die Werte je Seite niedriger.

## 3. Listenpreise (Stand 02.12.2026, sofern nicht anders angegeben)
| Posten | Preis | Kennung | Quelle |
|---|---|---|---|
| n8n Cloud Pro | 60 €/Monat bei monatlicher Zahlung; 50 € bei jährlicher. 10.000 Ausführungen im Monat, Hosting Frankfurt | `[C, Listenpreis, Stand 26.11.2026 / 02.12.2026]` | [P5], [P6] |
| Supabase Pro (Vektorspeicher) | ab 25 $/Monat = 22,82 € | `[C, Listenpreis, Stand 26.11.2026]` | [P7] |
| Mistral Large 4 | 0,70 $ Input / 2,10 $ Output je 1 Mio. Token (global) | `[C, Listenpreis, Stand 02.12.2026]` | [P1] |
| Mistral EU-Endpunkt | ×1,1 → 0,77 $ / 2,31 $ | `[C, Listenpreis, Stand 02.12.2026]` | [P1], [P2] |
| Mistral OCR 4.1 | 4 $ je 1.000 Seiten; EU 4,40 $ | `[C, Listenpreis, Stand 02.12.2026]` | [P1] |
| Mistral Embed | 0,10 $ je 1 Mio. Token; EU 0,11 $ | `[C, Listenpreis, Stand 02.12.2026]` | [P1] |
| Copilot Studio, Kapazitätspaket | 173,30 €/Monat für 25.000 Credits, vorab | `[C, Listenpreis, Stand 26.11.2026]` | [P8] |
| Copilot Studio, Pay-as-you-go | 0,01 $ je Credit, Azure-Abo nötig | `[C, Listenpreis, Stand 26.11.2026]` | [P9] |
| Copilot-Credit-Sätze | Inhaltsverarbeitung 8 Credits je Seite; Prompt-Tool Standard 1,5 Credits je 1.000 Token; Reasoning (Premium) 10 Credits je 1.000 Token; Agent-Aktion 5; generative Antwort 2; Agent-Flow 13 je 100 Aktionen | `[C, Listenpreis, Stand 02.12.2026]` (Seite aktualisiert 24.11.2026) | [P3] |
| Power Automate Premium | 13,00 € je Nutzer und Monat, nur jährliche Abrechnung gelistet | `[C, Listenpreis, Stand 26.11.2026]` | [P10] |
| Document Intelligence (Westeuropa) | 1,35–26,93 € je 1.000 Seiten je nach Modell; 500 Seiten/Monat frei | `[C, Listenpreis, Stand 26.11.2026]` | [P11] |
| Langdock Core / Work | 29 € / 39 € je Nutzer und Monat bei monatlicher Zahlung; jährlich 23,20 € / 31,20 €. Core enthält 2.500 Workflow-Läufe im Monat | `[C, Listenpreis, Stand 02.12.2026]` | [P12] |
| Langdock, Modelle in Workflows | API-Preis: Mistral Large 4 (EU) 0,71 € / 2,12 €; Claude Sonnet 5.5 (EU) 2,02 € / 10,11 € je 1 Mio. Token | `[C, Listenpreis, Stand 02.12.2026]` | [P4] |

**Widerspruch in der Mistral-Quelle:** Die FAQ steht **nicht** auf der Doku-Preisseite [P1], sondern auf der Produkt-Preisseite https://mistral.ai/pricing, Abschnitt „Frequently asked questions“, Frage „How is API pricing calculated?“ [P14]. Dort steht als Beispiel: Mistral Large kostet 0,5 $ je Mio. Token Input und 1,5 $ Output. Die Tabelle der Doku nennt 0,70 $ / 2,10 $ für Large 4 [P1]. Gerechnet wird mit der Tabelle, also dem höheren Wert. Die FAQ nennt keine Version. Dieselbe Seite empfiehlt in einer anderen FAQ ausdrücklich Large 4 [P14]. Dass das Beispiel ein älteres Modell meint, ist eine `[Annahme]`. Für die Rechnung ändert das wenig: Mit 0,5 / 1,5 $ läge Stack A im hohen Fall um rund 3 € niedriger `[E]`.

## 4. Rechenweg je Stack (€/Monat)

### Stack A – n8n Cloud Pro + Mistral (EU-Endpunkt) + Supabase
| Posten | niedrig | mittel | hoch | Kennung |
|---|---|---|---|---|
| n8n Pro, monatlich | 60,00 | 60,00 | 60,00 | `[C, Listenpreis]` |
| Supabase Pro | 22,82 | 22,82 | 22,82 | `[C, Listenpreis]` → `[E]` |
| Mistral Large 4 EU: Input-Mio. × 0,77 $ + Output-Mio. × 2,31 $, ÷ 1,0957 | 0,62 | 2,52 | 10,19 | `[E]` |
| OCR 4.1 EU: Seiten im Monat (121 / 213 / 475) × 4,40 $/1.000 ÷ 1,0957 | 0,49 | 0,86 | 1,91 | `[E]` |
| **Summe** | **83,92** | **86,19** | **94,92** | `[E]` |

- Sitzlizenzen: keine. n8n Pro wird je Instanz abgerechnet, nicht je PL.
- Ausführungen: rund 30–60 Workflow-Läufe im Monat `[E]` liegen weit unter 10.000.
- Empfindlichkeit: Mit einem stärkeren Modell auf dem Preisniveau von Claude Sonnet 5.5 (2,02 € / 10,11 €, Langdock-Preis als Maßstab [P4]) steigt der hohe Fall auf rund **118 €** `[E]`.

### Stack B – Copilot Studio + Power Automate (EU Data Boundary)
Credits je Bericht = Seiten × 8 + Token × 1,5/1.000 + Flow-Aktionen × 13/100 + Agent-Aktionen × 5 + generative Antworten × 2. Für die Aktionen gilt `[Annahme]`: 30 / 60 / 100 Flow-Aktionen, 3 / 6 / 10 Agent-Aktionen und 2 / 4 / 6 Antworten. Beim Klärfall gilt dieselbe Formel ohne Seiten.

| Posten | niedrig | mittel | hoch | Kennung |
|---|---|---|---|---|
| Credits je Bericht (Standardmodell) | 100 | 254 | 694 | `[E]` |
| Credits je Klärfall | 170 | 627 | 1.720 | `[E]` |
| **Credits im Monat** | **2.613** | **7.604** | **24.716** | `[E]` |
| Variante Pay-as-you-go: Credits × 0,01 $ ÷ 1,0957 | 23,85 | 69,40 | 225,57 | `[E]` |
| Variante Paket (deckt bis 25.000 Credits) | 173,30 | 173,30 | 173,30 | `[C, Listenpreis]` |
| Power Automate Premium (Cloud-Flow für Auslöser und Dateiablage) | 0 | 13,00 | 13,00 | `[Annahme]` zur Anzahl, Preis `[C]` |
| **Summe Pay-as-you-go** | **23,85** | **82,40** | **238,57** | `[E]` |
| **Summe Paket** | **173,30** | **186,30** | **186,30** | `[E]` |
| Empfindlichkeit **Reasoning-Modell** (10 Credits/1.000 Token): Credits im Monat 8.663 / 33.784 / 129.152 | 79 | 321 | **1.192** | `[E]`, Pay-as-you-go inkl. 13 € PA |

- Im hohen Fall liegt das Paket mit 24.716 von 25.000 Credits knapp an der Grenze. Ab 125 % sperrt Microsoft die Agenten [P3].
- Pay-as-you-go setzt ein Azure-Abo voraus. Das gibt es heute nicht (CFO 1B 3.2e). Es kostet für sich nichts, ist aber ein **weiterer Vertrag** `[Annahme: kein Grundpreis, nicht geprüft]`.
- Sitzlizenzen: keine für den Agenten. Eine M365-Copilot-Lizenz würde Nutzung durch Mitarbeiter von den Credits befreien. Das gilt nicht für autonom ausgelöste Flows [P3]. Den Preis dieser Lizenz hat die Notiz **nicht** erhoben.

### Stack C – Langdock (Workflows + Agenten)
| Posten | niedrig | mittel | hoch | Kennung |
|---|---|---|---|---|
| Sitze | 3 × Core jährlich 23,20 = 69,60 | 10 × Core monatlich 29 = 290,00 | 11 × Work monatlich 39 = 429,00 | `[C, Listenpreis]`, Anzahl `[Annahme]` nach GF 2B 1.4a / GF 1B 1.8a |
| Modell in Workflows | Mistral Large 4 EU: 0,62 | Mistral Large 4 EU: 2,54 | Claude Sonnet 5.5 EU: 33,79 | `[E]` |
| Altgutachten-Suche | im Sitz enthalten (Ordner-Sync bis 5.000 Dateien je Ordner, 5 Ordner je Agent) | wie links | wie links | `[C]` laut [[Recherche Word-Ausgabe und Wissenssuche je Stack]] |
| **Summe** | **70,22** | **292,54** | **462,79** | `[E]` |

- Die Sitze sind der Kostentreiber. Wenn nur das Pilotteam den Klärfall-Agenten im Chat nutzt und die übrigen PL ihren Entwurf in SharePoint bekommen, bleibt C beim niedrigen Wert.
- 2.500 Workflow-Läufe (Core) reichen für 30–60 Läufe im Monat `[E]`.
- Eigene API-Schlüssel (BYOK) senken den Sitzpreis [P4]. Um wie viel, steht dort nicht.
- **Prüfung der Fußnote (Prüfprotokoll #24):** Die Preisseite sagt wörtlich, Workflows verlangen einen aktiven Core- oder Work-Plan „for all users“. Außerdem gilt laut Seite ein Plan für den ganzen Workspace [P12]. Einen günstigeren Sitz ohne Workflows (Gratis- oder Chat-Stufe) gibt es nicht, nur Core, Work und Enterprise [P12]. **Folge für die Sitzzahl:** Jede Person im Workspace zahlt den vollen Sitz. Das ist in allen drei Fällen schon so gerechnet: 3 / 10 / 11 Sitze, alle mit Core oder Work, ohne gemischte Sitze. **Die Spanne bleibt.** Sie gilt aber nur unter einer Bedingung: Die PL, die keinen Sitz haben, sind **gar nicht** im Workspace. Sie bekommen den Entwurf nur über SharePoint oder Outlook. Ob ein Langdock-Workflow ohne Nutzer im Workspace aus Postfach oder SharePoint ausgelöst werden kann, ist hier **nicht geprüft**.
- **Neu gefunden, Empfindlichkeit:** Core enthält „Governance“ (Compliance und Zugriffsrechte) nur **bis 01.01.2027**. Work enthält sie ohne Frist [P12]. Der Dauerbetrieb beginnt nach dem Piloten, also 2027. Braucht Schadinsky Zugriffsrechte, etwa für Altgutachten mit Objektdaten, dann ist Work nötig. Niedrig wäre dann 3 × 31,20 + 0,62 = **94,22 €**, mittel 10 × 39 + 2,54 = **392,54 €**, hoch unverändert **462,79 €** `[E]`. Ob Schadinsky diese Funktion braucht, ist eine `[Annahme]`. Deshalb bleibt sie außerhalb der Grundspanne.

## 5. Einsetzbare Spanne für den Quantifizierer
| | niedrig | mittel | hoch | Grundlage |
|---|---|---|---|---|
| **Stack A** (Leitstack laut [[Entscheidungslog]] #9) | 85 | 90 | 120 | §4 A, gerundet; hoch mit Modell auf Sonnet-Niveau |
| **Stack B** | 25 | 190 | 240 | §4 B; mittel = Paket (ohne Azure-Abo), hoch = Pay-as-you-go |
| **Stack C** | 70 | 295 | 465 | §4 C |
| **über alle Stacks** | **85** | **190** | **465** | niedrig = A (Leitstack). B mit Pay-as-you-go wäre mit 25 € billiger, braucht aber ein Azure-Abo (CFO 1B 3.2e). Mittel = B mit Paket, hoch = C |

- **L im Jahr:** 1.020 / 2.280 / 5.580 € statt bisher 7.200–12.000 € `[E]`.
- Einmalkosten (§6) gehören nicht in L, sondern in die Investition I.
- Stack C mit Work-Plan (Governance ab 2027, §4 C): 95 / 395 / 465 €/Monat. Die Spanne über alle Stacks ändert sich dadurch nicht, weil niedrig = A, mittel = B und hoch = C mit Work schon so gerechnet ist.
- Die Datenschutzbedingungen (§7) ändern an den Spannen nichts. Sie kosten bei A rund 1 €/Monat (EU-Aufschlag). Bei B und C ist der Aufschlag 0 €, solange die Standardmodelle bzw. EU-Modelle genutzt werden.
- Der Puffer zum Kostendach (1.000 €, CFO 1C 1.1) ist in allen Fällen groß. Ausnahme ist nur Stack B mit Reasoning-Modell.

## 6. Einmalig: Altgutachten einlesen `[Annahme]` zu Seiten und Scananteil
| | niedrig | mittel | hoch |
|---|---|---|---|
| Seiten je Altgutachten | 8 | 12 | 20 |
| Seiten gesamt (6.000 × …) | 48.000 | 72.000 | 120.000 |
| Token (600 je Seite) | 28,8 Mio. | 43,2 Mio. | 72,0 Mio. |
| Mistral Embed EU (0,11 $/Mio.) | 2,89 € | 4,34 € | 7,23 € |
| Anteil Scans ohne OCR | 10 % | 25 % | 40 % |
| Scanseiten | 4.800 | 18.000 | 48.000 |
| OCR mit Mistral OCR 4.1 EU (4,40 $/1.000) | 19,28 € | 72,28 € | 192,75 € |
| OCR mit Document Intelligence (1,35–8,98 €/1.000) | 6–43 € | 24–162 € | 65–431 € |
| **Summe einmalig (Stack A)** | **rund 22 €** | **rund 77 €** | **rund 200 €** |

- Alle Beträge `[E]`. Die Arbeitszeit für das Einlesen ist nicht enthalten. Sie wiegt schwerer als die Gebühren.
- Stack C: Kosten für das Indexieren nennt die Preisseite nicht, nur Grenzen. Ob Langdock Scans selbst per OCR liest: **nicht belegt**.
- Stack B: Altgutachten müssten vom Dateiserver nach SharePoint, oder ein Gateway ist nötig. Ohne M365-Copilot-Lizenz durchsucht die SharePoint-Wissensquelle nur Dateien unter 7 MB ([[Recherche Word-Ausgabe und Wissenssuche je Stack]]). Gebühren für das Indexieren: **nicht belegt**.
- Laufend kommen 24–32 neue Berichte im Monat dazu. Das kostet unter 0,10 € im Monat für Embeddings `[E]`.

## 7. Datenschutz-Bedingungen: was erfüllt ist, was offen ist, was es kostet
Maßstab ist die Bedingung des GF: **Auftragsverarbeitungsvertrag, Verarbeitung und Speicherung in der EU, kein Training mit den Eingaben. „Fehlt eins davon, ist das Thema durch“** (GF 1B 3.4a). Dazu kommt der Zustimmungsvorbehalt der Rahmenverträge. Die größte Wohnungsbaugesellschaft verlangt für personenbezogene Daten **EU/EWR** und Unterauftragsverarbeiter nur nach Zustimmung (CFO 1B 3.3). CFO 1B 3.3 ist neuer als CFO 2B 1.3b und ersetzt es hier.

Alle Anbieterangaben in diesem Abschnitt sind **Stufe C**: Sie belegen, was der Anbieter zusagt. Ob er es einhält, belegen sie nicht. Abruf aller Quellen: 02.12.2026.

### 7.1 Drei Ebenen, die man trennen muss
| Ebene | Was dazu gehört | Wo die Bedingung des GF greift |
|---|---|---|
| **Inferenz** | Das Modell verarbeitet Prompt und Antwort. Das ist der Rechenschritt. | „Verarbeitung in der EU“ |
| **Speicherung und Aufbewahrung** | Was nach der Antwort liegen bleibt: Logs von Prompt und Antwort, hochgeladene Dateien, Ausführungsprotokolle des Workflows, Vektorspeicher mit Altgutachten | „Speicherung in der EU“; Training hängt daran, ob etwas aufbewahrt wird |
| **Steuerungsebene** | Konto, API-Schlüssel, Abrechnung, Rechteverwaltung, Nutzungsstatistik, Metadaten | Enthält in der Regel keine Berichtsinhalte, kann aber Namen der Nutzer enthalten. Vertraglich klären, nicht ausschließen |

Die alte Fassung dieser Notiz hat nur die Inferenz belegt (Prüfprotokoll #22). P2 deckt **nur** den Ort der Inferenz ab. P2 sagt außerdem selbst, dass die Steuerungsebene nicht regional ist und dass die Aufbewahrung ein eigener Schalter ist (ZDR) [P2].

### 7.2 Bedingung des GF × Stack
Lesart: **erfüllt** = laut Anbieter ab Werk so · **erfüllbar** = mit Einstellung oder Unterschrift, die Schadinsky selbst vornehmen kann · **offen** = Quelle sagt nichts oder es braucht eine Zusage des Anbieters · **nicht erfüllt** = laut Quelle nicht so.

| Bedingung | Stack A: Mistral | Stack A: n8n Cloud | Stack A: Supabase | Stack B: Copilot Studio | Stack C: Langdock |
|---|---|---|---|---|---|
| **AV-Vertrag** | **offen.** Es gibt einen DPA. Er „forms part of“ dem Vertrag mit Mistral [P16]. Ob er bei Pay-as-you-go ohne eigene Unterschrift gilt, sagt die Quelle nicht. Der DPA erlaubt Übermittlung in jedes Land mit angemessenem Schutzniveau [P16] | **erfüllbar.** Vorunterschriebener DPA zum Gegenzeichnen (DocuSign) [P21] | **erfüllt.** DPA ist Teil der Nutzungsbedingungen und gilt ab Vertragsschluss [P24] | **offen.** Bei Microsoft läuft das über den Microsoft-DPA in den Produktbedingungen. Für Copilot Studio hier **nicht** gegen die Primärquelle geprüft. Lizenzbezug über das Systemhaus (CFO 1B 3.2d) | **offen.** Ein DPA steht in den Rechtsdokumenten [P28]. Für welche Pläne er gilt, steht dort nicht |
| **Verarbeitung (Inferenz) in der EU** | **erfüllbar** nur über `api.eu.mistral.ai`: Rechenzentren in EU- **und EFTA**-Staaten [P2]. Der Standard-Endpunkt sagt **keinen** Ort zu → dort **nicht erfüllt** [P2]. Nutzt ein Ablauf eine Funktion, die regional fehlt (Agents, Batch, Files, andere Werkzeuge als Function Calling), entfällt die Zusage [P2] | **erfüllt.** Hardware und Daten liegen „currently“ in der EU, auf Azure [P20]. Die Stadt Frankfurt nennt nur die Preisseite [P6], nicht die Sicherheitsseite | **erfüllbar.** Region je Projekt wählbar, später nicht änderbar. Eine konkrete Region wählen (Frankfurt `eu-central-1`), nicht die allgemeine „Europe“-Region. London und Zürich liegen nicht in der EU [P23]. Supabase darf Daten aber dort verarbeiten, wo es oder Unterauftragnehmer Einrichtungen haben [P24] | **erfüllbar.** EU Data Boundary gilt, wenn die Rechnungsadresse in EU/EFTA liegt und alle Umgebungen in einer EU-Region angelegt sind [P26]. Für Umgebungen in Europa/Deutschland läuft Azure OpenAI in der EU Data Boundary [P27]. **Zwei Schalter:** „Move data across regions“ aus lassen. „Flex routing“ ausschalten: Es verlegt die Inferenz bei Lastspitzen aus der EU Data Boundary und ist bei Mandanten ab 25.03.2026 voreingestellt [P27]. Manche Modelle verarbeiten laut Microsoft auch bei gesperrtem Datenfluss außerhalb der Region [P27] | **erfüllbar.** Server in der EU, Azure. Die Anwendung und „most models (configurable)“ laufen in der EU [P28]. Das EU-Kennzeichen je Modell ist auf [P4] nur als Bild zu sehen (Prüfprotokoll #25). Also nur Modelle mit EU-Kennzeichen wählen |
| **Speicherung in der EU** | **offen.** Daten liegen standardmäßig im **EWR**. Je nach Funktion werden sie zeitweise auch außerhalb der EU übermittelt, an Unterauftragnehmer mit Standardvertragsklauseln [P15]. Wie lange Prompts und Antworten ohne ZDR aufbewahrt werden, steht weder im DPA noch in der Hilfe [P16], [P19]. Mit **ZDR** werden Ein- und Ausgaben der zustandslosen Endpunkte (Chat, Embeddings, OCR) nicht gespeichert. ZDR gibt es nur auf Antrag. Mistral prüft den Antrag und kann ihn ablehnen [P18], [P19] | **erfüllt (EU), Inhalt beachten.** Ausführungsprotokolle enthalten die Daten des Laufs. Pro bewahrt sie bis 30 Tage bzw. 25.000 Läufe auf. Speichern ist abschaltbar [P22] | **erfüllbar.** Datenbank und Backups liegen in der gewählten Region [P24]. Metadaten, Systemlogs und Support-Fälle können woanders verarbeitet werden [P24] | **weitgehend erfüllt.** Kundendaten bleiben in der gewählten Geografie (Deutschland: Berlin/Frankfurt; Europa: Niederlande/Irland) [P25]. Ausnahmen: globale Dienste wie Entra ID; Name, Beschreibung und Logo des Agenten liegen global; Gesprächsprotokolle liegen in der Region des Exchange-Postfachs [P25]. Pseudonymisierte Teildaten liegen zum Teil außerhalb der EU Data Boundary [P27] | **erfüllt laut Anbieter.** Server in der EU [P28]. Ob die Modellanbieter hinter Langdock Prompts aufbewahren, steht dort nicht |
| **Steuerungsebene** | **offen.** Konto, Keys, Abrechnung, Rechteverwaltung und Nutzungsstatistik können außerhalb der EU liegen [P2] | nicht geprüft | **offen**, siehe Metadaten [P24] | **offen.** Entra ID und das Admin Center können Daten global speichern [P25] | nicht geprüft |
| **Kein Training** | **erfüllbar, nicht ab Werk.** Laut DPA darf Mistral mit Kundendaten trainieren, außer der Kunde hat widersprochen [P16]. Für Studio und API gibt es dafür einen eigenen Schalter: Admin-Panel › Privacy [P17]. **Ausnahme:** Bei Labs- und Public-Preview-Modellen greift der Widerspruch nicht [P17b]. Auch Daten aus Daumen hoch/runter dürfen ins Training [P17b], [P16] | entfällt (kein Modellanbieter) | entfällt | **erfüllt** für Azure-OpenAI-Modelle: Microsoft nutzt die Daten nicht zum Training seiner Basismodelle [P27]. Für andere Modelle in Copilot Studio nicht geprüft | **erfüllt laut Anbieter.** Kundendaten werden nie zum Training genutzt [P28]. Die Modellanbieter dahinter nennt die Seite nicht |
| **Gesamt** | **erfüllbar mit drei Schritten**, zwei Punkte offen | erfüllbar | erfüllbar | erfüllbar mit zwei Schaltern, AVV offen | erfüllbar, AVV und Modellanbieter offen |

### 7.3 Was für Stack A vertraglich zu klären ist
Bevor der Pilot mit echten Daten startet (GF 1B 3.4b), muss Schadinsky fünf Dinge erledigen:
1. **DPA mit Mistral abschließen.** Klären, ob der DPA bei Pay-as-you-go automatisch gilt oder unterschrieben werden muss [P16].
2. **Training abschalten** im Admin-Panel unter Privacy [P17]. Das Abschalten dokumentieren. Keine Labs- oder Preview-Modelle nutzen [P17b]. Die Feedback-Knöpfe nicht nutzen.
3. **Nur `api.eu.mistral.ai`** nutzen und das je Aufruf protokollieren. Die Mistral-Doku empfiehlt das selbst [P2]. Keine Agents-, Batch- oder Files-API; die Agentenschleife läuft in n8n (§4 A).
4. **ZDR beantragen** für Chat, Embeddings und OCR [P18]. Ohne ZDR ist die Aufbewahrungsdauer nicht belegt. Dann ist „Speicherung in der EU“ nur durch „standardmäßig EWR“ gedeckt, mit Ausnahmen [P15].
5. **Schriftlich bei Mistral nachfragen:** Liegen gespeicherte Inhalte in der **EU** und nicht nur im EWR? Gilt das auch für Unterauftragnehmer? Der EU-Endpunkt umfasst auch **EFTA**-Rechenzentren [P2]. Dazu gehört die Schweiz, die nicht im EWR liegt. Der GF verlangt wörtlich „EU“ (GF 1B 3.4a). Die größte Wohnungsbaugesellschaft verlangt EU/EWR (CFO 1B 3.3). Ob der GF EWR oder Schweiz mitmeint, ist eine Frage an den Case, nicht an den Anbieter.

Für n8n: DPA gegenzeichnen [P21]. Speichern erfolgreicher Läufe auf „Do not save“ stellen oder bewusst bei 30 Tagen lassen [P22]. Für Supabase: Region `eu-central-1` fest wählen [P23].

### 7.4 Was die Bedingungen am Preis ändern
| Stack | Folge für den Preis | Kennung |
|---|---|---|
| **A, Mistral** | EU-Endpunkt: +10 % auf Token- und Cachepreise [P2], absolut unter 1,10 €/Monat `[E]`. Auf dem EU-Endpunkt gibt es kein Batch (−50 %) [P2]. Opt-out und ZDR kosten laut Quellen nichts; ZDR gibt es auf Pay-as-you-go [P18]. Ein höherer Tarif ist nicht nötig | `[C]`, `[E]` |
| **A, n8n** | Laut Sicherheitsseite ist der Standort für alle Cloud-Tarife die EU [P20]. Ein teurerer Tarif ist für den Standort nicht nötig. Business kostet 667 €/Monat bei jährlicher Zahlung [P6] und wäre nur für SSO und Ähnliches nötig | `[C]` |
| **A, Supabase** | Ob die Wahl einer EU-Region den Preis ändert, ist hier **nicht geprüft** | – |
| **B** | Die Credit-Sätze gelten für alle Modelle in Copilot Studio [P3]. Mehrkosten nur bei Reasoning-Modellen (10 statt 1,5 Credits je 1.000 Token). Wer Flex Routing und den Datenfluss zwischen Regionen sperrt, verliert bei Engpässen ggf. Funktionen, zahlt aber nicht mehr [P27]. Auch mit Pay-as-you-go sperrt ein Monatslimit je Agent den Agenten; Agent-Flows erfasst es nicht [P3] | `[C]` |
| **C** | Modelle mit EU-Kennzeichen kosten auf der Preisseite nicht mehr (Mistral Large 4 EU 0,71 € ≈ Mistral-Listenpreis 0,70 $) [P4]. Ein höherer Tarif für den EU-Standort ist nicht erkennbar. Zugriffsrechte (Governance) gibt es in Core nur bis 01.01.2027 (§4 C) | `[C]` |

### 7.5 Verhältnis zu [[Tool-Screening Impuls 2]] (Q37, Q39)
Für [[Widersprüche & Datenlücken]]; diese Notiz ändert die anderen Notizen nicht.
- **Q37 „standardmäßig EU-Hosting“ und P2 „kein Ort zugesagt“ widersprechen sich in der Sache nicht.** Q37 betrifft die **Speicherung**. Die aktuelle Hilfeseite sagt dazu: Daten liegen standardmäßig im EWR [P15]. P2 betrifft die **Inferenz** auf dem Standard-Endpunkt [P2]. Beides kann zugleich stimmen. Als aktueller Sachstand gilt die neuere Herstellerdoku (P2, Abruf 02.12.2026). Die Dozentenregel „neueste Angabe gilt“ betrifft nur Aussagen im Case und entscheidet hier nichts. Für Konzept B2 folgt daraus: `api.eu.mistral.ai` festschreiben. Grund ist GF 1B 3.4a, der „Verarbeitung **und** Speicherung“ verlangt.
- **Q39 „kein Training auf API-Daten“ ist überholt.** Der DPA (gültig ab 27.07.2026) erlaubt Training, solange der Kunde nicht widerspricht [P16]. Die Hilfe beschreibt den Opt-out für die API [P17]. Der Link aus Q39 (help.mistral.ai/en/articles/156194) liefert am 02.12.2026 „404 Not Found“. Aktueller Sachstand ist die neuere Herstellerdoku: **Training ist bei Mistral nur nach Opt-out ausgeschlossen.**

## 8. Offene Punkte
1. **Seiten je Laborbericht und je Altgutachten:** keine Angabe im Case. Das ist die größte Unsicherheit bei den Token, aber für den Preis wenig wichtig. Mögliche Frage an BL.
2. **Anteil der Scans** unter den 6.000 Altgutachten: unbekannt (BL 1B 3.1 sagt nur „ältere“).
3. **Mistral EU-Endpunkt:** Ob OCR 4.1 und Embed dort verfügbar sind, zeigt nur der Aufruf `models.list` [P2]. Nicht geprüft.
4. **Copilot Studio:** Kosten der Wissensindexierung; Preis der M365-Copilot-Lizenz; ob ein Azure-Abo einen Grundpreis hat; ob Power Automate Premium für die Flows wirklich nötig ist.
5. **Langdock:** AV-Vertrag (für welche Pläne?) und Kündigungsfrist von Core; OCR für Scans; Höhe des BYOK-Rabatts; ob Workflows ohne Nutzer im Workspace auslösbar sind (§4 C); ob Schadinsky ab 2027 die Governance aus Work braucht; welche Modellanbieter Prompts verarbeiten und aufbewahren. Mindestsitze: laut Preisseite keine, Staffel ab 1 Sitz [P12].
6. **Wechselkurs:** Die Dollarpreise hängen am Kurs vom 27.11.2026. Bei ±10 % Kursänderung ändert sich Stack A im hohen Fall um höchstens 3,50 € `[E]`, weil nur Supabase, Modell und OCR in Dollar abgerechnet werden.
7. **Credits je Bericht (Stack B)** sind aus Annahmen zusammengesetzt. Microsoft bietet einen Schätzer [P3]. Belastbar wird es erst mit einem Probelauf im PoC.
8. **Datenschutz Stack A (§7.3):** DPA Mistral bei Pay-as-you-go; Aufbewahrungsdauer ohne ZDR; ob ZDR genehmigt wird; EU statt EWR/EFTA bei Speicherung und Inferenz; Ort der Steuerungsebene. Alles schriftlich bei Mistral zu klären, nicht im Case.
9. **Datenschutz Stack B:** Microsoft-DPA für Copilot Studio gegen die Produktbedingungen prüfen; Einstellung „Flex routing“ im bestehenden Mandanten prüfen; welche Modelle trotz Sperre außerhalb der Region rechnen [P27].

## Quellen
| # | Quelle | Stufe | Abruf |
|---|---|---|---|
| P1 | Mistral AI (2026), Pricing, https://docs.mistral.ai/inference/pricing | C | 02.12.2026 |
| P2 | Mistral AI (2026), Regional inference, https://docs.mistral.ai/inference/regional-inference | C | 02.12.2026 |
| P3 | Microsoft (2026), Billing rates and management – Copilot Studio (aktualisiert 24.11.2026), https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management | C | 02.12.2026 |
| P4 | Langdock (2026), AI models in Langdock, https://langdock.com/models | C | 02.12.2026 |
| P5 | n8n (2026), Pricing, https://n8n.io/pricing (60 € monatlich: R28 in [[Recherche Word-Ausgabe und Wissenssuche je Stack]]) | C | 26.11.2026 |
| P6 | n8n (2026), Pricing, https://n8n.io/pricing, Abruf mit Standort DE: 20 / 50 / 667 € bei jährlicher Zahlung | C | 02.12.2026 |
| P7 | Supabase (2026), Pricing, https://supabase.com/pricing (R20 in [[Recherche Word-Ausgabe und Wissenssuche je Stack]]) | C | 26.11.2026 |
| P8 | Microsoft (2026), Copilot Studio Preise, https://www.microsoft.com/de-de/microsoft-365-copilot/pricing/copilot-studio (Q6 in [[Tool-Screening Impuls 2]]) | C | 26.11.2026 |
| P9 | Microsoft (2026), Pay-as-you-go meters, https://learn.microsoft.com/en-us/power-platform/admin/pay-as-you-go-meters (R32 in [[Recherche Word-Ausgabe und Wissenssuche je Stack]]) | C | 26.11.2026 |
| P10 | Microsoft (2026), Power Automate Preise (R30 in [[Recherche Word-Ausgabe und Wissenssuche je Stack]]) | C | 26.11.2026 |
| P11 | Microsoft (2026), Azure Retail Prices API / Document Intelligence Preise (in [[Tool-Marktscan außerhalb Impuls 2]]) | C | 26.11.2026 |
| P12 | Langdock (2026), Pricing, https://langdock.com/pricing (Fußnote 3: Workflows require an active Core or Work plan „for all users“; „One plan for your whole workspace“; Governance in Core „until January 1, 2027“) | C | 02.12.2026 |
| P13 | EZB, Euro-Referenzkurs USD 27.11.2026: 1,0957 (übernommen aus [[Recherche Claude im Betrieb – EU, AVV, Kosten]]) | A | 28.11.2026 |
| P14 | Mistral AI (2026), Pricing (Produktseite), https://mistral.ai/pricing, Abschnitt „Frequently asked questions“, Frage „How is API pricing calculated?“ (Beispiel Mistral Large 0,5 $ / 1,5 $ je Mio. Token) | C | 02.12.2026 |
| P15 | Mistral AI (2026), Help Center: Where do you store my data or my Organization's data?, https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data | C | 02.12.2026 |
| P16 | Mistral AI (2026), Data Processing Addendum, gültig ab 27.07.2026, https://legal.mistral.ai/terms/data-processing-addendum | C | 02.12.2026 |
| P17 | Mistral AI (2026), Help Center: Can I opt out of my input or output data being used for training?, https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training | C | 02.12.2026 |
| P17b | Mistral AI (2026), Help Center: Do you use my user data to train your Artificial Intelligence models?, https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models | C | 02.12.2026 |
| P18 | Mistral AI (2026), Zero data retention, https://docs.mistral.ai/admin/monitor-comply/zero-data-retention | C | 02.12.2026 |
| P19 | Mistral AI (2026), Help Center: Can I activate Zero Data Retention (ZDR)?, https://help.mistral.ai/en/articles/347612-can-i-activate-zero-data-retention-zdr; dazu How long do you store my data?, https://help.mistral.ai/en/articles/347628-how-long-do-you-store-my-data (keine Frist für API-Inhalte genannt) | C | 02.12.2026 |
| P20 | n8n (2026), Security, https://n8n.io/legal/security/ („currently hosted in the European Union“, Microsoft Azure) | C | 02.12.2026 |
| P21 | n8n (2026), Data Processing Agreement, https://n8n.io/legal/data-processing-agreement/ | C | 02.12.2026 |
| P22 | n8n (2026), Cloud data management, https://docs.n8n.io/manage-cloud/cloud-data-management/ | C | 02.12.2026 |
| P23 | Supabase (2026), Available regions, https://supabase.com/docs/guides/platform/regions | C | 02.12.2026 |
| P24 | Supabase (2026), Data Processing Addendum, Abschnitt 6.1, https://supabase.com/legal/dpa | C | 02.12.2026 |
| P25 | Microsoft (2026), Data locations in Copilot Studio (ms.date 16.11.2026), https://learn.microsoft.com/en-us/microsoft-copilot-studio/data-location | C | 02.12.2026 |
| P26 | Microsoft (2026), Geographic data residency in Copilot Studio, Abschnitt EU Data Boundary, https://learn.microsoft.com/en-us/microsoft-copilot-studio/geo-data-residency | C | 02.12.2026 |
| P27 | Microsoft (2026), Move data across regions for Copilots, AI agents, and generative AI features (ms.date 10.11.2026), https://learn.microsoft.com/en-us/power-platform/admin/geographical-availability-copilot | C | 02.12.2026 |
| P28 | Langdock (2026), Security, https://langdock.com/security | C | 02.12.2026 |

Verknüpft: [[Annahmen & Basiswerte]] §7 · [[Konzept B2 – Bürozeit der PL senken]] §6 · [[Abgleich Probleme – Tool-Stacks]] · [[Leitplanken für KI-Agenten]] · [[Benchmarks PoC]] (T11a)
