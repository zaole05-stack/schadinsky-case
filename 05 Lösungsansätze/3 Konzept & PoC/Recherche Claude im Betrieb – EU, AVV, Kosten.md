---
typ: recherche
tags: [recherche, claude, datenschutz, avv, eu-verarbeitung, kosten, kostendach, dauerbetrieb, poc]
stand: 2026-11-28
bezug: "Auftragsschritt 3 (PoC) und 4 (Dauerbetrieb)"
---

# Recherche: Claude im Betrieb – EU, AVV, Kosten

Ergänzt [[Tool-Screening Impuls 2]] (dort offen: Trainingszitat Bedrock, Vertex EU, Kostendach). Maßstab sind die [[Leitplanken für KI-Agenten]]: AV-Vertrag, Server in der EU, kein Modelltraining (CFO 2B 1.3b); Lizenzen/API höchstens 1.000 €/Monat mit festem Kostendach (CFO 1C 1.1); im Pilot monatlich kündbar, keine Vorauszahlung (CFO 2B 1.5).

Alle Quellen abgerufen am 28.11.2026. Fast alles zu den Anbietern ist **Stufe C (Herstellerangabe)**. Das reicht für Preise und technische Merkmale, nicht als Beleg, dass etwas rechtlich genügt. Keine Rechtsberatung.

> [!warning] Kurzfassung
> - **Anthropic direkt** scheidet für den Dauerbetrieb aus: keine wählbare EU-Verarbeitung, Speicherung in den USA [3][7]. Dazu Vorauszahlung über Guthaben [10].
> - **Bedrock (EU-Profil)** und **Vertex (Endpunkt `eu`)** sagen EU-Verarbeitung zu [12][17][18]. Vertragspartner und Auftragsverarbeiter ist dann AWS bzw. Google, nicht Anthropic [4].
> - **Hartes Kostendach** gibt es belegt nur bei Anthropic direkt [9]. Bei AWS nur Warnung plus verzögerte Sperre [15][16], bei Google unklar [21].
> - **Kosten** sind kein Engpass: Im Beispiel 0,27 bis 24 € pro Monat, je nach Modell.
> - **Drittlandsbezug** bleibt bei allen drei Wegen ein Thema für den externen Datenschutzberater (GF 2B 1.4b).

## 1. Vergleich der drei Zugangswege

| Kriterium | Anthropic direkt (Claude API) | Amazon Bedrock, EU-Profil | Google Vertex AI (Agent Platform), Endpunkt `eu` |
|---|---|---|---|
| **AVV** | Ja. DPA ist Teil der Commercial Terms, keine eigene Unterschrift. Vertragspartner im EWR: Anthropic Ireland, Limited. Anthropic ist Auftragsverarbeiter [5][6] | Ja. AWS-DPA ist Teil der Service Terms (Ziffer 1.14.1) [14]. Vertragspartner für Europa: Amazon Web Services EMEA SARL, Luxemburg [13]. Auftragsverarbeiter ist AWS, nicht Anthropic [4] | Ja. Cloud Data Processing Addendum ist Teil des Vertrags, Google ist Auftragsverarbeiter (Ziffer 4.1) [20]. Auftragsverarbeiter ist Google, nicht Anthropic [4]. **Unklar:** Name der Google-Gesellschaft (Seite nur teilweise lesbar) |
| **EU-Verarbeitung** | **Nein.** `inference_geo` kennt nur „global“ und „us“, Workspace nur „us“ [3]. Daten werden in den USA gespeichert [7] | Ja, laut AWS. Anfragen an ein Profil mit Geografie-Bindung bleiben in dieser Geografie [12]. Globale Profile: jede AWS-Region weltweit [11]. Nachweis je Anfrage im CloudTrail-Feld `inferenceRegion` [11]. **Unklar:** welche Claude-Modelle ein `eu`-Profil haben und welche Regionen es umfasst (in der gelesenen Doku nur US-Beispiel) | Ja, laut Google. Endpunkt `eu` schickt Anfragen nur in EU-Regionen [17]; Tabelle zur Datenresidenz zeigt für alle gelisteten Claude-Modelle „EU multi-region“ [18]. Globaler Endpunkt: ohne Zusage [18]. Einzelregion (z. B. `europe-west1`) nur bis Claude Sonnet 4.6 [17] |
| **Training** | Nein, vertraglich: Anthropic darf nicht mit Kundeninhalten trainieren (Commercial Terms, Abschnitt B) [5]; so auch [8] | Nein. Wörtlich: „Amazon Bedrock does not share your content with model providers for any current mode.“ (User Guide, Data retention, Abschnitt „Data retention modes“) [23]. Zusätzlich FAQ, Abschnitt Security: Inhalte werden nicht zur Verbesserung der Basismodelle genutzt [24]. Modellanbieter haben keinen Zugriff auf Prompts [22] | Für Google: nein. Wörtlich: „Google will not use Customer Data to train or fine-tune any AI/ML models“ ohne Erlaubnis des Kunden (Service Specific Terms, Ziffer 18) [19]. **Unklar:** ob das ausdrücklich für Claude gilt. Claude ist ein „Separate Offering“ mit eigenen Bedingungen (Ziffer 19) [19]; die Doku zur Datenhaltung nennt Claude nicht [25] |
| **Speicherdauer** | **Widersprüchlich.** API-Doku: Inhalte werden standardmäßig nicht gespeichert [2]. Privacy Center: Löschung binnen 30 Tagen [26]. Markierte Inhalte bis 2 Jahre [2][26]. Fable-Modelle: 30 Tage Pflicht [2]. Zero Data Retention nur nach Absprache mit dem Vertrieb [2] | Modus `none` = keine Speicherung, je Region einstellbar [23]. Ausnahme Fable 5 bis 5.2: bis 30 Tage bei AWS, mögliche Durchsicht durch AWS-Personal, Modus `aws_review` nötig [23][27]. Ältere und kleinere Modelle (Beispiel Opus 4.8) erlauben `none` [23] | Google speichert Prompts nicht länger als für die Antwort nötig (Ziffer 20 h) [19]. **Unklar:** Sonderregel für Fable-Modelle bei Google; Protokollierung für „Advanced AI“ ist nur für OpenAI-Modelle beschrieben [25] |
| **Kostendach (harter Stopp)** | **Ja.** Eigenes Limit unter dem Stufen-Limit einstellbar; bei Erreichen werden Anfragen abgelehnt (HTTP 400). Stufen-Limit z. B. 500 $ oder 1.000 $ pro Monat, dann Pause bis Monatsende [9] | **Nein, kein Sofort-Stopp.** AWS Budgets warnt; Daten werden nur bis zu dreimal täglich aktualisiert, Mehrkosten vor der Meldung sind möglich [15]. Eine Budget-Aktion kann eine IAM-Sperre setzen [16], aber erst nach dieser Verzögerung | **Unklar.** Normales Budget begrenzt nichts. Ein „spend cap budget“ pausiert Dienste, aber nur „wenn für den Dienst unterstützt“ und mit Verzögerung [21]. Ob Claude-Modelle dazugehören, steht dort nicht |
| **Vorauszahlung** | **Ja.** Abrechnung über vorab gekauftes Guthaben, nicht erstattbar, verfällt nach einem Jahr. Monatsrechnung nur nach Absprache mit dem Vertrieb [10] | Nein. Monatliche Abrechnung nach Verbrauch; Kündigung jederzeit durch Schließen des Kontos (Customer Agreement 5.2 a) [13] | Nein. Abrechnung nach Verbrauch („pay as you go“) [28]. **Unklar:** Kündigungsregel (Vertrag nicht gelesen) |

**Was das für die Vorgaben heißt**
- „Server in der EU“ (CFO 2B 1.3b) erfüllt Anthropic direkt nicht. Für den PoC mit anonymisierten Daten (BL 2B 1.5) ist das eine andere Lage als für echte Daten im Dauerbetrieb.
- „Festes Kostendach“ (CFO 1C 1.1) ist bei Bedrock und Vertex nicht durch den Anbieter gesichert. Ersatz: Der eigene Workflow zählt Aufrufe und stoppt selbst. Das ist dann unsere Technik, keine Zusage des Anbieters. Bei den Beträgen aus Abschnitt 2 ist das Risiko klein, aber die Regel aus dem Tool-Screening („erfüllt nur bei technischem Stopp“) ist damit formal nicht erfüllt.
- „Keine Vorauszahlung“ (CFO 2B 1.5) verletzt Anthropic direkt dem Wortlaut nach. **Unklar:** Mindestbetrag für Guthaben (in [10] nicht genannt).
- Das stärkste Modell (Fable 5.2) bringt auf jedem Weg eine 30-Tage-Speicherung mit [2][23]. Wer „keine Speicherung“ will, nimmt ein Modell darunter.

## 2. Kostenbeispiel

**Preise (Listenpreis Anthropic, US-Dollar je 1 Mio. Token, Stand 28.11.2026)** [1]

| Modell | Eingabe | Ausgabe | Bemerkung |
|---|---|---|---|
| Claude Haiku 5.5 | 0,10 $ | 0,50 $ | günstigstes PDF-fähiges Modell; gilt bis 100.000 Token je Anfrage |
| Claude Sonnet 5.5 | 2 $ | 10 $ | |
| Claude Opus 5.5 | 4 $ | 20 $ | stärkstes Modell ohne Pflicht-Speicherung |
| Claude Fable 5.2 | 8 $ | 40 $ | stärkstes Modell; 30 Tage Speicherung Pflicht [2] |

Bedrock und Vertex haben eigene Preislisten [1]. **Unklar:** Die Preistabellen für Claude auf den Seiten von AWS und Google ließen sich nicht auslesen (Tabellen werden nachgeladen). Belegt ist nur: Regionale Endpunkte bei Bedrock und Multi-Region-Endpunkte bei Google kosten 10 % mehr als globale [1][17]. `[Annahme]` Basispreis dort = Listenpreis Anthropic.

**So rechnet Claude ein PDF ab** [29]: Jede Seite wird als Text **und** als Bild gelesen. Text: meist 1.500 bis 3.000 Token je Seite. Bild: höchstens 1.568 Token je Seite. Keine Zusatzgebühr für PDF. Gerechnet wird mit dem oberen Wert: 3.000 + 1.568 = **4.568 Token je Seite**.

**Mengen**
- 250 Standardberichte pro Jahr `[Arbeitsannahme des Teams]`
- je Bericht 6 + 2 = 8 Seiten, zwei Durchläufe: 16 Seiten → 250 × 16 = **4.000 Seiten pro Jahr**
- Aufrufe: 250 × 2 PDFs × 2 Durchläufe = 1.000 pro Jahr `[Annahme: ein Aufruf je PDF]`
- Anweisungstext: 2.000 Token je Aufruf `[Annahme]`
- Ausgabe (Tabelle mit Fundstelle): 3.000 Token je Aufruf `[Annahme]`, ohne Denk-Token

**Rechenweg**
- Eingabe: 4.000 × 4.568 = 18.272.000, plus 1.000 × 2.000 = 2.000.000 → **20,272 Mio. Token**
- Ausgabe: 1.000 × 3.000 = **3,0 Mio. Token**
- Größter Einzelaufruf: 6 × 4.568 + 2.000 = 29.408 Token, also unter 100.000 (Haiku-Grundpreis gilt)
- Wechselkurs: 1 € = 1,0957 $ (EZB-Referenzkurs vom 27.11.2026) [30]

| Modell | Rechnung pro Jahr | $ pro Jahr | € pro Jahr | **€ pro Monat** (Anthropic direkt) | **€ pro Monat** (Bedrock EU / Vertex `eu`, +10 % `[Annahme Basispreis]`) |
|---|---|---|---|---|---|
| Haiku 5.5 (günstigstes) | 20,272 × 0,10 + 3 × 0,50 | 3,53 | 3,22 | **0,27** | **0,30** |
| Opus 5.5 | 20,272 × 4 + 3 × 20 | 141,09 | 128,77 | **10,73** | **11,80** |
| Fable 5.2 (stärkstes) | 20,272 × 8 + 3 × 40 | 282,18 | 257,53 | **21,46** | **23,61** |

Gegenrechnung: 282,176 $ ÷ 1,0957 = 257,53 €; ÷ 12 = 21,46 €; × 1,1 = 23,61 €. Stimmt.

**Einordnung**
- Selbst mit dem stärksten Modell liegt das Beispiel bei rund 2 % der Grenze von 1.000 €/Monat (CFO 1C 1.1). Ein Faktor 10 für mehr Vorgänge, Wiederholungen und Denk-Token ergäbe rund 236 €/Monat (23,61 × 10).
- Nicht enthalten: Umsatzsteuer, Kosten der Cloud-Umgebung drumherum (Speicher, Protokolle), Einrichtung und Betreuung.
- Die Token je Seite sind eine Spanne des Herstellers [29]. Echte Laborberichte mit dichten Tabellen müssen im PoC gezählt werden.

## 3. Reicht „Server in der EU + AVV“ bei einem US-Anbieter?

Kurz: **Es ist die nötige Grundlage, beseitigt den Drittlandsbezug aber nicht von selbst.**

| Aussage | Quelle | Stufe |
|---|---|---|
| Der Angemessenheitsbeschluss zum EU-US Data Privacy Framework (Durchführungsbeschluss (EU) 2023/1795 vom 10.07.2023) erlaubt Übermittlungen an teilnehmende US-Unternehmen | [31] | A |
| Gegen das abweisende Urteil des EuG (T-553/23, 03.09.2025) wurde Ende Oktober 2025 Rechtsmittel zum EuGH eingelegt | [32] | A |
| Aktenzeichen C-703/25 P, Bekanntmachung im Amtsblatt C/2025/6610 | [33] | A (nur Titel im Suchtreffer gelesen, Seite selbst nicht abrufbar) |
| **Stand Ende 2026: unklar.** Kein Urteil und keine Schlussanträge gefunden. Die Datenbank des Gerichtshofs war nicht auslesbar; nur Kanzlei- und Beraterblogs nennen das Verfahren „anhängig“ (keine zulässige Quelle) | gesucht: curia.europa.eu, EUR-Lex, Websuche | nicht belegt |
| Die Anbieter selbst sehen Übermittlungen vor: Anthropics DPA nennt keinen Verarbeitungsort und stützt sich auf Standardvertragsklauseln [6]; Googles Addendum erlaubt Verarbeitung in jedem Land mit Google-Standort, soweit keine Ortszusage greift (Ziffer 10.1) [20]; AWS bindet Standardvertragsklauseln ein (Ziffer 1.14.3) [14] | [6][14][20] | C |
| Ob die Zugriffsmöglichkeit einer US-Konzernmutter oder von US-Behörden auf EU-Server eine Übermittlung ist oder die Zuverlässigkeit des Auftragsverarbeiters berührt: **nicht gegengelesen.** Einschlägig wären der DSK-Beschluss zu Zugriffsmöglichkeiten öffentlicher Stellen von Drittländern (2023) [34] und die EDSA-Stellungnahme 22/2024 zu Auftragsverarbeitern [35]. Beide PDFs waren technisch nicht lesbar | [34][35] | A, Inhalt offen |
| **Unklar:** ob Anthropic, AWS und Google aktuell unter dem Data Privacy Framework zertifiziert sind (Liste auf dataprivacyframework.gov nicht auslesbar) | gesucht: dataprivacyframework.gov | nicht belegt |

**Folge für das Konzept:** EU-Endpunkt und AVV sind Mindestbedingung. Die Bewertung des Restrisikos (US-Mutter, laufendes EuGH-Verfahren) gehört zum externen Datenschutzberater, der ohnehin zustimmen muss (GF 2B 1.4b). Dazu kommen die Verträge der öffentlichen Auftraggeber zur Drittverarbeitung (GF 2B 1.4b). Fällt der Angemessenheitsbeschluss, bleiben die Standardvertragsklauseln als Auffangnetz; ob sie dann genügen, ist eine Rechtsfrage.

## 4. Wie zuverlässig lesen Sprachmodelle Zahlen aus PDF-Tabellen?

Gesucht zuerst in der Fachliteratur-Suche, dann im Web (arXiv, ACL). **Gelesen wurden nur die Kurzfassungen (Abstracts).** Die meisten Arbeiten sind Vorabdrucke ohne bestätigte Begutachtung.

| Aussage | Quelle | Stufe |
|---|---|---|
| Tabellen-Extraktion aus PDF bleibt schwierig; Verfahren verallgemeinern schlecht auf uneinheitliche Dokumente (Benchmark über 86.000 Seiten, auch mit Sprach-Bild-Modellen) | [36] | A (mit DOI bei ACM) |
| Bei Finanzdokumenten sind Zahlenwerte und Einheiten die fehleranfälligsten Angaben; gute Texterkennung heißt nicht, dass die Zahlen stimmen (13 Systeme, 9.481 geprüfte Fakten) | [37] | A (Vorabdruck) |
| Spitzenmodelle, darunter Claude 4.5 Opus und Sonnet, sind bei PDF-zu-JSON mit breiten Schemata unzuverlässig; bei 369 Feldern lieferte kein Modell eine gültige Ausgabe | [38] | A (Vorabdruck) |
| Modelle halten das Ausgabeformat fast immer ein, aber die Werte stimmen seltener: bester Wert 83,0 % bei Text, 67,2 % bei Bild-Quellen | [39] | A (Vorabdruck) |
| Offene Sprach-Bild-Modelle erreichen bei Text- und Tabellenaufgaben in französischen Finanzdokumenten 85 bis 90 % | [40] | A (Vorabdruck) |
| Tabellen als Bild sind für Modelle schwerer als Tabellen als Text | [41] | A (Vorabdruck) |
| Feste Regeln plus Sprachmodell als Rückfall waren bei Tabellen-PDFs am genauesten (bis 0,99 bis 1,00 exakte Treffer); getestet nur mit kleinen lokalen Modellen an Studienbescheinigungen | [42] | A (Vorabdruck) |

**Nichts gefunden:** eine unabhängige Messung der aktuellen Claude-Modelle (Haiku 5.5, Opus 5.5, Fable 5.2) und eine Studie zu Laborberichten der Schadstoffanalytik. Die Trefferquoten oben gelten für andere Modelle und Dokumentarten und lassen sich nicht übertragen.

**Folge für den PoC:** Die Literatur stützt drei Entwurfsentscheidungen: schmales Schema (wenige Felder je Aufruf) [38], Zahl und Einheit einzeln gegen die Fundstelle prüfen [37] (passt zu „jeder Wert mit Quelle verknüpft“, BL 1A 1.5), und feste Regeln für den Abgleich [42]. Die eigene Fehlerquote muss an den Testsätzen gemessen werden.

## 5. Offene Punkte

1. Preislisten für Claude bei AWS (EU-Region) und Google (`eu`) von Hand nachsehen.
2. Welche Claude-Modelle haben in Bedrock ein `eu`-Profil, und welche Regionen umfasst es? (Schließt Q35 aus dem Tool-Screening noch nicht ganz.)
3. Gilt Googles Trainingsverbot ausdrücklich für Claude? Welche Google-Gesellschaft ist Vertragspartner?
4. Unterstützt Googles „spend cap budget“ die Claude-Modelle?
5. Widerspruch bei Anthropic zur Speicherdauer (nicht gespeichert gegen 30 Tage) [2][26].
6. Stand C-703/25 P beim EuGH; Zertifizierung der drei Anbieter im Data Privacy Framework.
7. DSK-Beschluss [34] und EDSA-Stellungnahme [35] gegenlesen.
8. Mindestbetrag für Guthaben bei Anthropic.

## 6. Quellen

Abrufdatum für alle: 28.11.2026.

| Nr. | Titel | Herausgeber | URL | Stufe |
|---|---|---|---|---|
| 1 | Pricing | Anthropic | https://platform.claude.com/docs/en/about-claude/pricing | C |
| 2 | API and data retention | Anthropic | https://platform.claude.com/docs/en/manage-claude/api-and-data-retention | C |
| 3 | Data residency | Anthropic | https://platform.claude.com/docs/en/manage-claude/data-residency | C |
| 4 | API and data retention (Abschnitt zu Cloud-Anbietern als Auftragsverarbeiter) | Anthropic | wie [2] | C |
| 5 | Commercial Terms of Service (gültig ab 17.06.2025) | Anthropic | https://www.anthropic.com/legal/commercial-terms | C |
| 6 | Data Processing Addendum (gültig ab 24.02.2025) | Anthropic | https://www.anthropic.com/legal/data-processing-addendum | C |
| 7 | Where are your servers located? | Anthropic Privacy Center | https://privacy.claude.com/en/articles/7996890-where-are-your-servers-located-do-you-host-your-models-on-eu-servers | C |
| 8 | Is my data used for model training? | Anthropic Privacy Center | https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training | C |
| 9 | Rate limits (Spend limits) | Anthropic | https://platform.claude.com/docs/en/api/rate-limits | C |
| 10 | How do I pay for my Claude API usage? | Anthropic Support | https://support.claude.com/en/articles/8977456-how-do-i-pay-for-my-claude-api-usage | C |
| 11 | Cross-Region inference (User Guide) | Amazon Web Services | https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html | C |
| 12 | Geographic cross-Region inference (User Guide) | Amazon Web Services | https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html | C |
| 13 | AWS Customer Agreement | Amazon Web Services | https://aws.amazon.com/agreement/ | C |
| 14 | AWS Service Terms (Ziffer 1.14) | Amazon Web Services | https://aws.amazon.com/service-terms/ | C |
| 15 | Managing your costs with AWS Budgets | Amazon Web Services | https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html | C |
| 16 | Configuring budget actions | Amazon Web Services | https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-controls.html | C |
| 17 | Claude Models on Google Cloud (Google managed) | Anthropic | https://platform.claude.com/docs/en/build-with-claude/claude-on-vertex-ai | C |
| 18 | Data residency (Generative AI) | Google Cloud | https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/data-residency | C |
| 19 | Service Specific Terms (Ziffern 16, 18, 19, 20) | Google Cloud | https://cloud.google.com/terms/service-terms | C |
| 20 | Cloud Data Processing Addendum | Google Cloud | https://cloud.google.com/terms/data-processing-addendum | C |
| 21 | Create, edit, or delete budgets and budget alerts | Google Cloud | https://docs.cloud.google.com/billing/docs/how-to/budgets | C |
| 22 | Data protection (User Guide) | Amazon Web Services | https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html | C |
| 23 | Data retention (User Guide) | Amazon Web Services | https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html | C |
| 24 | Amazon Bedrock FAQs (Security) | Amazon Web Services | https://aws.amazon.com/bedrock/faqs/ | C |
| 25 | Agent Platform and zero data retention | Google Cloud | https://docs.cloud.google.com/vertex-ai/generative-ai/docs/data-governance | C |
| 26 | How long do you store my organization's data? | Anthropic Privacy Center | https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data | C |
| 27 | Amazon Bedrock abuse detection | Amazon Web Services | https://docs.aws.amazon.com/bedrock/latest/userguide/abuse-detection.html | C |
| 28 | Anthropic Claude models (Partner models) | Google Cloud | https://docs.cloud.google.com/vertex-ai/generative-ai/docs/partner-models/claude | C |
| 29 | PDF support | Anthropic | https://platform.claude.com/docs/en/build-with-claude/pdf-support | C |
| 30 | Euro foreign exchange reference rates, US dollar | Europäische Zentralbank | https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html | A |
| 31 | EU-US data transfers (Angemessenheitsbeschluss (EU) 2023/1795) | Europäische Kommission | https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/eu-us-data-transfers_en | A |
| 32 | Krempl, S. (30.10.2025): Bericht zum Rechtsmittel gegen das EuG-Urteil zum Data Privacy Framework | heise online | https://heise.de/-10965203 | A |
| 33 | Rechtssache C-703/25 P, Amtsblatt C/2025/6610 | EUR-Lex | https://eur-lex.europa.eu/eli/C/2025/6610/oj | A (nicht im Volltext gelesen) |
| 34 | Beschluss zu Zugriffsmöglichkeiten öffentlicher Stellen von Drittländern (2023) | Datenschutzkonferenz | https://www.datenschutzkonferenz-online.de/media/dskb/20230206_DSK_Beschluss_Extraterritoriale_Zugriffe.pdf | A (nicht lesbar, Inhalt offen) |
| 35 | Opinion 22/2024 on certain obligations following from the reliance on processor(s) and sub-processor(s), 09.10.2024 | Europäischer Datenschutzausschuss | https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-222024-certain-obligations-following_en | A (nur Titelseite gelesen) |
| 36 | Soric, M. et al. (2025): Benchmarking Table Extraction from Heterogeneous Scientific PDF Documents | arXiv 2511.16134, DOI 10.1145/3770855.3817462 | https://arxiv.org/abs/2511.16134 | A |
| 37 | He, Y. et al. (2025): FinCriticalED: A Visual Benchmark for Financial Fact-Level OCR | arXiv 2511.14998 | https://arxiv.org/abs/2511.14998 | A (Vorabdruck) |
| 38 | Ferguson, N. et al. (2026): ExtractBench | arXiv 2602.12247 | https://arxiv.org/abs/2602.12247 | A (Vorabdruck, Autoren aus einem Unternehmen) |
| 39 | Singh, A. K. et al. (2026): The Structured Output Benchmark | arXiv 2604.25359 | https://arxiv.org/abs/2604.25359 | A (Vorabdruck) |
| 40 | Mouilleron, V. et al. (2026): When Tables Go Crazy | arXiv 2602.10384 | https://arxiv.org/abs/2602.10384 | A (Vorabdruck) |
| 41 | Kim, Y. et al. (2024): TableVQA-Bench | arXiv 2404.19205 | https://arxiv.org/abs/2404.19205 | A (Vorabdruck) |
| 42 | Al Hilmi, M. A. et al. (2026): Tabular PDF Information Extraction with Local LLMs and Layout-Aware Parsing | arXiv 2604.00003 | https://arxiv.org/abs/2604.00003 | A (Vorabdruck) |

**Hinweis zur Lesart:** Die Seiten wurden über ein Abrufwerkzeug gelesen, das lange Seiten kürzt. Die beiden wörtlichen Zitate in Abschnitt 1 stammen aus [23] (Rohtext gelesen) und [19] (vom Werkzeug wiedergegeben). Vor Übernahme in den Bericht einmal auf der Seite gegenlesen.
