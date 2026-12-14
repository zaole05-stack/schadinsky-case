---
typ: recherche
tags: [recherche, kosten, preise, eu-hosting, datenschutz, poc, team-workflow, n8n, claude, gemini, mistral, tavily, github, business-case]
stand: 2026-12-12
abrufdatum: 2026-12-12
bezug: "Auftragsschritt 3 (PoC betriebswirtschaftlich): Kostenrechnung Team-Workflow (Elouan)"
vorgabe: "Nutzer 12.12.2026: im ersten Durchlauf keine Tools, die in den USA gehostet werden"
---

# Recherche: Preise je Modell und EU-Hosting (Team-Workflow n8n)

Grundlage für die Kostenrechnung des Team-Workflows. Welche Tools im Workflow stecken, steht in [[Tool-Inventar]]. Schon belegt und hier nur übernommen: [[Recherche Claude im Betrieb – EU, AVV, Kosten]] (Stand 28.11.) und [[Recherche Lizenz- und Nutzungskosten K1]] (Stand 02.12.).

> [!important] Lesehinweise
> - Alle Anbieterangaben sind **Stufe C (Herstellerangabe)**. Sie belegen Preise und technische Merkmale, nicht ob etwas rechtlich genügt. Abruf aller Quellen am **12.12.2026**, wenn nicht anders angegeben.
> - Preise netto ohne MwSt. Umrechnung: **1 € = 1,0820 $** (EZB-Referenzkurs vom 11.12.2026) [Q33]. Die älteren Notizen rechnen mit 1,0957 $ (27.11.2026). Mit dem neuen Kurs liegen alle Euro-Beträge rund 1,3 % höher.
> - Nur Preise je Einheit. Mengen je Lauf fehlen noch, deshalb hier keine Monatsrechnung.
> - **„Gehostet/verarbeitet in der EU“ ist etwas anderes als „Unternehmen mit Sitz in den USA“.** Die Spalte „Erfüllt Vorgabe“ prüft nur den Ort von Rechnung und Speicherung. Ob ein US-Mutterkonzern trotz EU-Rechenzentrum zugreifen muss (CLOUD Act), ist ein Hinweis für den Datenschutzberater und kein Hosting-Kriterium (siehe [[Recherche Claude im Betrieb – EU, AVV, Kosten]] §3).
> - Kennungen: `[E]` errechnet · `[Annahme]` Annahme dieser Notiz.

## Kernaussagen

1. **Claude Sonnet 5 kostet 2 $ / 10 $ je 1 Mio. Token (Eingabe/Ausgabe).** Das war ursprünglich ein Einführungspreis. Seit 01.09.2026 ist er der Standardpreis, die geplante Erhöhung auf 3 $ / 15 $ fällt weg [Q1]. Über Anthropic direkt gibt es weiter **keine EU-Verarbeitung** ([[Recherche Claude im Betrieb – EU, AVV, Kosten]]).
2. **Der EU-Preis für Claude ist jetzt direkt belegt und keine Annahme mehr:** 2,20 $ / 11,00 $ je 1 Mio. Token, also +10 %. Das gilt für Bedrock in Frankfurt, Irland und Stockholm (AWS-Preisliste) [Q3] und für Vertex AI mit Endpunkt `eu` [Q5]. Sonnet 5 ist auf beiden Wegen für die EU verfügbar [Q2][Q6].
3. **Der Endpunkt `eu` bei Vertex AI ist die strengere EU-Lösung.** Googles EU-Grenze schließt Großbritannien und die Schweiz aus [Q6]. Zur Geografie „EU“ bei Bedrock zählt die Regionstabelle dagegen auch Zürich und London [Q2].
4. **Gemini 3.5 Flash Lite über die Gemini-API (AI Studio) erfüllt die Vorgabe nicht.** Google nennt keinen Ort. Daten dürfen in jedem Land mit Google-Standort zwischengespeichert werden [Q9]. Über **Vertex AI mit Endpunkt `eu`** geht es: 0,33 $ / 2,75 $ statt 0,30 $ / 2,50 $ [Q7][Q6]. Der n8n-Knoten „Google Vertex Chat Model“ hat dafür die Option „EU (Multi-Region)“ [Q10].
5. **Tavily (api.tavily.com) erfüllt die Vorgabe nicht nachweisbar.** Das Unternehmen sitzt in New York, Hosting bei AWS „United States / EU“ ohne Zusage, einige Unterauftragnehmer nur in den USA [Q15][Q16]. Es gibt einen EU-Endpunkt (api.eu.tavily.com, Deutschland/Frankreich), aber nur zur Evaluierung, nicht allgemein verfügbar und ohne Preis [Q14]. **Eine sofort buchbare Websuche-API mit EU-Zusage habe ich nicht gefunden** (siehe §3).
6. **Mistral: Die Preise sind seit 02.12. unverändert** (Large 4: 0,70 $ / 2,10 $; OCR 4.1: 4 $ je 1.000 Seiten; EU +10 %) [Q20]. **Neu und wichtig:** Die n8n-Zugangsdaten für Mistral haben nur das Feld API-Key [Q25]. Ein Feld für den EU-Endpunkt ist nicht dokumentiert. Die n8n-Knoten laufen damit `[Annahme, nicht getestet]` über den globalen Endpunkt, und der sagt keinen Ort zu [Q23]. Wohin `mistral-large-latest` zeigt, ist unklar: Die Doku nennt für Large 4 nur den Alias `mistral-large` [Q21][Q22].
7. **n8n Cloud erfüllt die Vorgabe:** gehostete Pläne in Frankfurt [Q26]. Starter kostet 24 €/Monat (2.500 Ausführungen), Pro 60 €/Monat (10.000), jeweils bei monatlicher Zahlung [Q26]. Selbst betrieben ist die Community Edition kostenlos [Q27]. Ein Server bei Hetzner in Deutschland kostet ab 6,49 €/Monat, verfügbar ab 11,99 € (2 GB RAM) [Q28][Q29].
8. **GitHub.com speichert standardmäßig in den USA** [Q30]. Im Workflow lädt GitHub nur Testsätze. Einfachste Lösung ohne neues Tool: die Testsätze in OneDrive/SharePoint ablegen (M365 ist vorhanden, CFO 1B 3.2c).

## 1. Haupttabelle

Preise in US-Dollar wie beim Anbieter. Euro-Werte `[E]` mit 1,0820. „Erfüllt Vorgabe“ meint: Rechnung und Speicherung in der EU sind vom Anbieter zugesagt.

| Tool | genutzt von | Modell / Variante | Listenpreis (Einheit) | EU-Variante (Region / Endpunkt) | EU-Preis | Erfüllt „kein US-Hosting“? | Quelle · Stufe · Abruf |
|---|---|---|---|---|---|---|---|
| **Claude**, Anthropic direkt (n8n-Knoten Anthropic) | Ole | `claude-sonnet-5` | 2 $ Eingabe / 10 $ Ausgabe je 1 Mio. Token (= 1,85 € / 9,24 €) | **nein.** `inference_geo` kennt nur „global“ und „us“ | – | **Nein.** Keine EU-Verarbeitung, Speicherung in den USA | [Q1] C 12.12.; EU-Aussage aus [[Recherche Claude im Betrieb – EU, AVV, Kosten]] [3][7] C 28.11. |
| **Claude über Amazon Bedrock** | (Alternative für Ole) | `anthropic.claude-sonnet-5`, Zugang „Open“ | global: 2 $ / 10 $ (keine Zusage zum Ort) | **ja.** Geografie EU (Profil `eu`), z. B. Quellregion `eu-central-1` Frankfurt. Nur eine Region ohne Profil: `eu-west-1` Irland, `eu-north-1` Stockholm („In-region only“) | **2,20 $ / 11,00 $** (= 2,03 € / 10,17 €), gleich in Frankfurt, Irland, Stockholm | **Ja, mit Einschränkung.** Die Geografie EU umfasst laut Tabelle auch Zürich und London (nicht EU). Strikt EU nur mit Einzelregion Irland oder Stockholm | Preis: [Q3] C 12.12. (Preisliste vom 12.12.2026); Regionen: [Q2] C 12.12.; Zusage Geografie: [Q4] C 12.12. |
| **Claude über Google Vertex AI** | (Alternative für Ole) | Claude Sonnet 5 | global: 2 $ / 10 $ | **ja.** Endpunkt `eu` (EU-Multi-Region) | **2,20 $ / 11,00 $** (= 2,03 € / 10,17 €) | **Ja.** Verarbeitung nur in der EU, ohne Großbritannien und Schweiz | Preis: [Q5] C 12.12. (dritte Preistabelle der Seite, Zuordnung zum Reiter „EU“ aus der Reihenfolge abgeleitet); Verfügbarkeit: [Q6] C 12.12. |
| **Gemini über die Gemini-API (AI Studio)** | Jassin | `gemini-3.5-flash-lite` | Gratis-Kontingent: „Free of charge“; bezahlt: 0,30 $ / 2,50 $ je 1 Mio. Token (= 0,28 € / 2,31 €), Ausgabe inkl. Denk-Token | **nein.** Kein Ort genannt. Daten dürfen „in jedem Land mit Google-Standort“ zwischengespeichert werden | – | **Nein** | Preis: [Q8] C 12.12.; Ort: [Q9] C 12.12. (Bedingungen gültig ab 23.03.2026) |
| **Gemini über Vertex AI** | (Alternative für Jassin) | Gemini 3.5 Flash-Lite | global: 0,30 $ / 2,50 $ | **ja.** Endpunkt `eu`; im n8n-Knoten „Google Vertex Chat Model“ Option „EU (Multi-Region)“ | **0,33 $ / 2,75 $** („Non-global“, = 0,31 € / 2,54 €) | **Ja.** Verarbeitung nur in der EU, ohne Großbritannien und Schweiz | Preis: [Q7] C 12.12.; EU: [Q6] C 12.12.; n8n: [Q10] C 12.12. |
| **Tavily** (Websuche) | Jassin | api.tavily.com, Suche „basic“ = 1 Credit, „advanced“ = 2 Credits | 1.000 Credits/Monat gratis; danach 0,008 $ je Credit (= 0,0074 €) oder 30 $/Monat für 4.000 Credits | **nur in Evaluierung.** api.eu.tavily.com: Programmierschnittstelle in Deutschland, Index in Frankreich. „Not generally available“, nur ausgewählte, vorerst bestehende Kunden | **unklar** (kein Preis genannt) | **Nein** für den Standard-Endpunkt (Ort nicht zugesagt, US-Unterauftragnehmer). EU-Endpunkt: Abfragen in der EU, aber Konto-, Nutzungs- und Abrechnungsdaten bleiben „in shared US systems“ | [Q12][Q13][Q14][Q15][Q16] C 12.12. |
| **Mistral Large** | Ole, Carlo | `mistral-large-latest` (Ziel unklar, siehe §2.4); Large 4 = `mistral-large-4-0`, GA | 0,70 $ / 2,10 $ je 1 Mio. Token (= 0,65 € / 1,94 €), unverändert seit 02.12. | **ja.** `api.eu.mistral.ai`, Rechenzentren in EU- **und EFTA**-Staaten. Nicht dort: Agents, Batch, Files-API | **0,77 $ / 2,31 $** (= 0,71 € / 2,13 €) | **Nur mit EU-Endpunkt.** Der globale Endpunkt sagt keinen Ort zu. **Achtung n8n:** Die Zugangsdaten haben nur das Feld API-Key, ein EU-Endpunkt ist nicht einstellbar dokumentiert | Preis: [Q20][Q21] C 12.12.; EU: [Q23] C 12.12.; n8n: [Q25] C 12.12. |
| **Mistral OCR** | Ole | n8n-Knoten „Mistral AI“ → Document › Extract Text, Modell fest `mistral-ocr-latest` | OCR 4.1: 4 $ je 1.000 Seiten (= 3,70 €); OCR 3: 2 $ (= 1,85 €). Welches davon `mistral-ocr-latest` ist: **unklar** | `api.eu.mistral.ai` mit +10 %. Ob OCR dort angeboten wird, sagt die Doku nicht | **4,40 $** je 1.000 Seiten (OCR 4.1, = 4,07 €) bzw. 2,20 $ (OCR 3) `[E]` aus +10 % | **Nein im aktuellen Aufbau.** Der Knoten geht `[Annahme]` an den globalen Endpunkt. Seine Batch-Option und das Löschen hochgeladener Dateien deuten auf Batch und Files-API hin, und beide gibt es regional nicht | [Q20][Q22][Q23][Q24][Q25] C 12.12. |
| **n8n Cloud** | alle | Starter / Pro | Starter: 24 €/Monat monatlich bzw. 20 € bei jährlicher Zahlung, 2.500 Ausführungen. Pro: 60 € bzw. 50 €, 10.000 Ausführungen; Pro mit 50.000: 145 € bzw. 120,83 € | **ja**, Standard: „servers located in Frankfurt, Germany“ | wie Listenpreis | **Ja** | [Q26] C 12.12.; Betreiber Azure EU: [[Recherche Lizenz- und Nutzungskosten K1]] [P20] C 02.12. |
| **n8n selbst betrieben** | (Alternative) | Community Edition + Hetzner Cloud (DE) | Software: kostenlos. Server: CPX02 (1 vCPU, 1 GB) 6,49 €; CPX12 (1 vCPU, 2 GB) 11,99 €; CPX22 (2 vCPU, 4 GB) 19,99 € (nur Nürnberg); je Monat, inkl. IPv4. Die günstigeren CX-/CAX-Typen (ab 5,99 €) sind derzeit „unavailable“ | Falkenstein / Nürnberg (DE) | wie Listenpreis | **Ja** (Betreiber Hetzner Online GmbH, DE). In der Community Edition fehlen u. a. SSO, Team-Projekte, externe Secrets und Git-Versionierung | [Q27][Q28][Q29] C 12.12. |
| **GitHub** (Testsätze laden) | Flo, Jassin | github.com, kostenlos | 0 € | **nur mit Enterprise:** GHE.com mit Datenresidenz EU (umfasst auch EFTA: Norwegen, Schweiz). Preis dort nicht genannt | **unklar** | **Nein.** github.com speichert standardmäßig in den USA | [Q30] C 12.12. |
| **M365** (Outlook, OneDrive) | Ole | vorhanden (Business Standard, 18 Lizenzen, CFO 1B 3.2c–e) | 0 € zusätzlich | Speicherort folgt der Standard-Geografie des Tenants; feste Zusage über die Product Terms | 0 € zusätzlich | **Vermutlich ja** `[Annahme: Tenant mit Geografie Deutschland/EU]`. Nicht geprüft, ob der Team-PoC den Schadinsky-Tenant oder einen Test-Tenant nutzt ([[Tool-Inventar]] §7) | [Q32] C 12.12. |

## 2. Details je Baustein

### 2.1 Claude Sonnet 5 (Ole)
- **Listenpreis Anthropic:** 2 $ / 10 $; Cache-Schreiben (5 Min.) 2,50 $; Cache-Treffer 0,20 $; Batch 1 $ / 5 $ [Q1]. Fußnote 3 der Preisseite: Die geplante Erhöhung zum 01.09.2026 entfällt [Q1].
- **Tokenizer:** Ab den Claude-4.7-Modellen entstehen für denselben Text etwa 30 % mehr Token [Q1]. Bei der Mengenschätzung beachten. `[Annahme]`: Sonnet 5 gehört dazu, weil es nach 4.7 erschienen ist. Die Seite nennt das Modell an dieser Stelle nicht ausdrücklich.
- **Bedrock:** Sonnet 5 ist für alle Bedrock-Kunden offen [Q2]. Laut AWS-Preisliste für `eu-central-1` (veröffentlicht 12.12.2026): Eingabe „Standard“ 2,20 $, „Standard, Global“ 2,00 $; Ausgabe 11,00 $ bzw. 10,00 $; Cache-Treffer 0,22 $ bzw. 0,20 $ [Q3]. Für `eu-west-1` und `eu-north-1` gelten dieselben Werte [Q3]. Abrechnung über den AWS Marketplace.
- **Was „EU“ bei Bedrock heißt:** Anfragen an ein Geografie-Profil bleiben in dieser Geografie [Q4]. Die Tabelle in [Q2] zählt zur Geografie EU aber auch `eu-central-2` (Zürich) und `eu-west-2` (London). Wer wörtlich „EU“ braucht (GF 1B 3.4a), nimmt die Einzelregion Irland oder Stockholm („In-region only“) oder Vertex `eu`. Frankfurt ist nur mit Profil zu haben [Q2].
- **n8n:** Der Knoten „AWS Bedrock Chat Model“ listet Modelle und Inferenzprofile. Eine Profil-ID lässt sich per Ausdruck eintragen [Q11]. Wo man die Region setzt, steht dort nicht (vermutlich in den AWS-Zugangsdaten, `[Annahme]`).
- **Vertex AI:** EU-Multi-Region-Preis 2,20 $ / 11,00 $; Batch 1,10 $ / 5,50 $ [Q5]. Die Zuordnung der Tabelle zum Reiter „EU“ habe ich aus der Reihenfolge der Reiter auf der Seite abgeleitet (Global → US → EU). Sie passt zu den +10 %, die Anthropic nennt [Q1].
- Datenschutz (AVV, Training, Speicherdauer, Kostendach) je Zugangsweg: unverändert wie in [[Recherche Claude im Betrieb – EU, AVV, Kosten]] §1.

### 2.2 Gemini 3.5 Flash Lite (Jassin)
- **Gemini-API (AI Studio):** Gratis-Kontingent „Free of charge“; bezahlt 0,30 $ / 2,50 $ [Q8]. Im Gratis-Kontingent gilt „Used to improve our products: Yes“, bezahlt „No“ [Q8].
- **Sonderregel EWR:** Für Nutzer in EWR, Schweiz und Großbritannien gelten die Datenregeln der bezahlten Dienste auch für AI Studio und das Gratis-Kontingent. Kein Training, aber Protokolle für eine begrenzte Zeit zur Missbrauchserkennung [Q9]. Wer eine Anwendung für Nutzer im EWR bereitstellt, darf nur bezahlte Dienste nutzen [Q9]. Der AV-Vertrag (Google als Auftragsverarbeiter) gilt nur für bezahlte Dienste [Q9].
- **Ort:** Die Bedingungen nennen keine Region. Prompts und Antworten dürfen in jedem Land mit Google-Standort vorübergehend gespeichert werden [Q9]. → **Die Vorgabe ist nicht erfüllt**, auch nicht im bezahlten Tarif.
- **Vertex AI:** 0,30 $ / 2,50 $ global, 0,33 $ / 2,75 $ „Non-global“ [Q7]. Gemini 3.5 Flash-Lite hat EU-Multi-Region [Q6]. **Unklar:** Die Zeilen „Non-global“ tragen ein Sternchen, die Fußnote dazu spricht von 50 % Gutschrift als Aktionspreis auf ausgewählte Modelle [Q7]. Ob das für diese Zeile gilt, ist nicht eindeutig. Gerechnet wird mit dem Listenpreis ohne Aktion.
- **Gratis-Kontingent bei Vertex:** nicht erhoben (**unklar**).
- **Umstieg in n8n:** Knoten „Google Vertex Chat Model“, Region „EU (Multi-Region)“, Anmeldung mit Service-Account [Q10]. Dafür braucht es ein Google-Cloud-Projekt mit Abrechnung (`[Annahme]`, nicht geprüft).

### 2.3 Tavily und EU-Alternativen (Jassin)
- **Tavily Standard:** AlphaAI Technologies Inc. d/b/a Tavily, New York [Q15]. Hosting bei AWS „United States / EU“. MongoDB und Elastic Cloud als Unterauftragnehmer nur in den USA [Q16]. Übermittlung an US-Dienstleister über Standardvertragsklauseln [Q15]. Teile der Abfragen dürfen zur Verbesserung genutzt werden, außer der Vertrag sagt etwas anderes. Abfragen können an fremde Suchindizes gehen, z. B. Google [Q15]. Einen AVV gibt es nur auf Anfrage [Q16].
- **Tavily EU:** api.eu.tavily.com; Programmierschnittstelle in Deutschland, eigener Index in Frankreich. Abfragen ohne Speicherung nur auf Wunsch. Nur in der Evaluierung, „not generally available“, kein Starttermin, kein Preis [Q14].
- **Alternativen, geprüft:**

| Alternative | Preis | EU-Zusage | Erfüllt Vorgabe? | Quelle |
|---|---|---|---|---|
| Linkup | 0,005–0,006 $ je Suche (= 0,0046–0,0055 €); 4.000 Abfragen gratis | Infrastruktur in USA, EU, Kanada, Asien-Pazifik. „Local query processing is not guaranteed“. Garantiert nur mit Enterprise-Vertrag. AVV auf Anfrage | **Nur mit Enterprise-Vertrag** (Preis individuell, **unklar**). Sitz des Unternehmens: in der gelesenen Doku nicht genannt | [Q17][Q18] C 12.12. |
| SearXNG selbst betrieben (z. B. auf dem Hetzner-Server neben n8n) | Software kostenlos; Server siehe n8n selbst betrieben | Der eigene Server läuft in der EU. SearXNG ist aber eine Metasuche über „bis zu 261 Suchdienste“ [Q19]. Die Abfragen gehen also an diese Dienste weiter | **Unklar.** Hängt davon ab, welche Suchdienste man einschaltet. Mit US-Suchdiensten nicht erfüllt `[Annahme]`. Ob eine JSON-Schnittstelle vorhanden ist: nicht gelesen | [Q19] C 12.12. |
| Tavily EU | kein Preis | ja, mit US-Kontodaten | erst nach Freigabe durch Tavily | [Q14] C 12.12. |

- **Nicht belegt:** Eine allgemein buchbare Websuche-API mit fester EU-Zusage zum Listenpreis habe ich nicht gefunden. Ein Anbieter mit „European infrastructure“ (websearchapi.ai) ist eine Gesellschaft in England und Wales und sagt nur „Europe“ zu, nicht „EU“. Deshalb nicht aufgenommen.
- **Fachlicher Hinweis:** Die Websuche liefert im Grenzwert-Pfad Grenzwerte aus dem Netz. Ob sie im ersten Durchlauf nötig ist oder ob eine gepflegte Grenzwerttabelle reicht (SharePoint, CFO 1B 3.2a), ist eine Frage an das Konzept und keine Preisfrage.

### 2.4 Mistral (Ole, Carlo)
- **Preise unverändert seit 02.12.:** Large 4 0,70 $ / 2,10 $, Cache 0,07 $; OCR 4.1 4 $ je 1.000 Seiten; OCR 3 2 $; regional +10 % [Q20]. Vergleich: [[Recherche Lizenz- und Nutzungskosten K1]] §3.
- **`mistral-large-latest`:** Die Modellseite von Large 4 nennt die ID `mistral-large-4-0`, den Alias `mistral-large` und die Version v26.10 [Q21]. Die Übersicht nennt `mistral-large-latest` gar nicht [Q22]. Wohin der Alias zeigt (Large 4 oder Large 3 `mistral-large-2512`), ist **unklar**. Prüfen mit `GET /v1/models` und dem Team-Schlüssel, oder im n8n-Knoten gleich `mistral-large-4-0` eintragen.
- **`mistral-ocr-latest`:** Der n8n-Knoten verlangt genau dieses Modell [Q24]. Die Übersicht nennt den Alias nicht und auch keine API-ID für OCR 4.1 oder OCR 3 [Q22]. → Preis je Seite **2 $ oder 4 $** (EU 2,20 $ oder 4,40 $). Für die Rechnung den höheren Wert nehmen.
- **EU-Endpunkt in n8n:** Die Zugangsdaten „Mistral Cloud“ haben nur das Feld API-Key [Q25]. Eine Basis-URL für `api.eu.mistral.ai` ist nicht dokumentiert. `[Annahme, im PoC zu testen]`: Für die EU-Zusage braucht es einen HTTP-Request-Knoten mit `https://api.eu.mistral.ai`, den n8n selbst als Ausweg nennt [Q24].
- **OCR-Knoten:** Er bietet eine Batch-Option und das Löschen hochgeladener Dateien in der Mistral Cloud [Q24]. Batch und Files-API gibt es auf dem EU-Endpunkt nicht [Q23]. Für EU also ohne Batch und `[Annahme]` mit Dokument als Base64 oder URL im OCR-Aufruf, nicht über die Files-API.
- **Weiter gültig (nicht neu geprüft):** Training nur nach Opt-out, ZDR nur auf Antrag, Steuerungsebene nicht regional ([[Recherche Lizenz- und Nutzungskosten K1]] §7).

### 2.5 n8n
- **Cloud-Tarife (EUR):** Starter 24 € monatlich / 240 € jährlich (2.500 Ausführungen). Pro 60 € / 600 € (10.000) bzw. 145 € / 1.450 € (50.000). Business 667 €/Monat bei jährlicher Zahlung, laut Seite „Self-hosted only“ [Q26]. Starter und Pro sind gedeckelt, ohne Mehrkosten bei Überschreitung [Q26]. Das passt zum geforderten festen Kostendach (CFO 1C 1.1).
- **Ort:** „For hosted plans, data is stored within the EU, on servers located in Frankfurt, Germany“ [Q26]. Ausführungsprotokolle: Starter 7 Tage, Pro 30 Tage [Q26].
- **Selbst betrieben:** Community Edition kostenlos [Q27]. Hetzner, Standort Deutschland: CPX12 11,99 €/Monat, CPX22 19,99 €/Monat [Q28]. Welche Größe n8n braucht, ist `[Annahme]`: 2 GB RAM für einen kleinen PoC. Nicht enthalten: Arbeitszeit für Updates, Backups und Sicherheit. Bei 11,99 € gegen 24 € spart der Eigenbetrieb rund 12 € im Monat. Das wiegt die Betreuung kaum auf `[E]`.

### 2.6 GitHub (Flo, Jassin)
- github.com speichert standardmäßig in den USA [Q30]. Datenresidenz EU gibt es nur über GHE.com mit dem Enterprise-Plan. Die EU-Region umfasst dort auch Azure-Regionen in Norwegen und der Schweiz [Q30].
- Im Workflow lädt der GitHub-Knoten nur **Testsätze** (anonymisiert, BL 2B 1.5). Sobald echte Laborberichte durchlaufen, darf GitHub nicht im Datenweg liegen.
- **EU-Alternativen:** (a) Ablage in OneDrive/SharePoint, ohne neues Tool, M365 vorhanden. (b) Codeberg e.V., gemeinnütziger Verein aus Berlin [Q31]. Serverstandort und Regeln für private Repos stehen auf der gelesenen Seite nicht (**unklar**).

## 3. Empfehlung für den ersten Durchlauf (Vorgabe: kein US-Hosting)

| Baustein | Variante, die die Vorgabe erfüllt | Preis je Einheit | Was zu ändern ist |
|---|---|---|---|
| Plattform | **n8n Cloud Starter** (Frankfurt). Pro erst ab 2.500 Ausführungen im Monat | 24 €/Monat | nichts, wenn schon Cloud. Selbst betrieben bei Hetzner geht auch (ab 11,99 €), kostet aber Betreuung |
| Hauptmodell (Lesen, Entwurf) | **Mistral Large 4 über `api.eu.mistral.ai`** | 0,77 $ / 2,31 $ je 1 Mio. Token | Modell fest auf `mistral-large-4-0`; EU-Endpunkt per HTTP-Request-Knoten `[Annahme, testen]`; Training abschalten (K1 §7.3) |
| Claude (wenn Qualität nötig) | **Vertex AI Endpunkt `eu`** (strikt EU) oder **Bedrock Irland/Stockholm** (Einzelregion). Nicht Anthropic direkt, nicht Bedrock-Profil `eu` wegen Zürich/London | 2,20 $ / 11,00 $ je 1 Mio. Token | Google-Cloud- oder AWS-Konto; n8n-Knoten Vertex bzw. Bedrock statt Anthropic |
| Gemini (Jassin) | **Vertex AI, Region „EU (Multi-Region)“** | 0,33 $ / 2,75 $ je 1 Mio. Token | Knoten „Google Vertex Chat Model“ statt Gemini-API-Knoten; Service-Account. Oder den Schritt mit Mistral über den EU-Endpunkt rechnen |
| OCR | **Mistral OCR über `api.eu.mistral.ai`**, ohne Batch und ohne Files-API | 4,40 $ je 1.000 Seiten (Obergrenze, falls OCR 4.1) | n8n-Knoten „Mistral AI“ durch HTTP-Request ersetzen `[Annahme, testen]`. Prüfen, ob OCR auf dem EU-Endpunkt verfügbar ist (`/v1/models`) |
| Websuche | **im ersten Durchlauf weglassen**. Grenzwerte aus einer gepflegten Tabelle (SharePoint) statt aus dem Netz | 0 € | Tavily-Knoten entfernen. Später Tavily EU (Evaluierung anfragen) oder Linkup Enterprise prüfen |
| Testsätze | **OneDrive/SharePoint** (M365) statt GitHub | 0 € zusätzlich | GitHub-Knoten durch OneDrive-Knoten ersetzen |
| E-Mail, Ablage | Outlook, OneDrive (M365) | 0 € zusätzlich | klären, welcher Tenant im PoC genutzt wird |

**Kürzester Weg zur Vorgabe:** n8n Cloud + Mistral (EU-Endpunkt) für Chat und OCR + M365. Dann kommen Google Cloud und AWS als neue Verträge gar nicht erst dazu. Claude oder Gemini über Vertex `eu` nur, wenn der Benchmark mit Mistral nicht reicht ([[Benchmarks PoC]]).

## 4. Unklar

1. **`mistral-large-latest` und `mistral-ocr-latest`:** In der Doku steht nicht, auf welche Version die Aliasse zeigen. Prüfen mit `GET /v1/models`.
2. **EU-Endpunkt in den n8n-Knoten für Mistral:** nicht dokumentiert. Der HTTP-Request-Knoten als Ausweg ist ungetestet. Ob OCR auf `api.eu.mistral.ai` angeboten wird, steht nicht in der Doku.
3. **Tavily EU:** Preis, Verfügbarkeit und AVV unbekannt. Konto- und Abrechnungsdaten bleiben in den USA.
4. **Linkup:** Preis des Enterprise-Vertrags mit EU-Zusage; Sitz des Unternehmens.
5. **Vertex:** Bedeutung des Sternchens bei „Non-global“ (Aktionspreis?); Gratis-Kontingent bzw. Startguthaben; Zuordnung der Claude-Preistabelle zum Reiter EU nur aus der Reihenfolge abgeleitet.
6. **Bedrock:** genaue Zielregionen des EU-Profils laut AWS-Doku (die AWS-Seite nennt nur ein US-Beispiel). Die Angabe Zürich/London stammt aus der Anthropic-Tabelle [Q2]. Wo der n8n-Bedrock-Knoten die Region setzt.
7. **GitHub Enterprise mit EU-Datenresidenz:** Preis nicht erhoben. Codeberg: Serverstandort und Regeln für private Repos.
8. **M365:** welcher Tenant im Team-PoC genutzt wird und in welcher Geografie er angelegt ist.
9. **SearXNG:** JSON-Schnittstelle und Wahl der Suchdienste nicht geprüft.

## Quellen

| Nr. | Aussage, für die die Quelle steht | Quelle (Herausgeber, Jahr, Titel, URL) | Stufe | Abruf |
|---|---|---|---|---|
| Q1 | Sonnet 5: 2 $ / 10 $, Einführungspreis wurde Standard; regionale Endpunkte +10 %; Tokenizer +30 % | Anthropic (2026), Pricing, https://platform.claude.com/docs/en/about-claude/pricing | C | 12.12.2026 |
| Q2 | Sonnet 5 auf Bedrock offen; Regionstabelle mit Geografie EU inkl. Zürich, London; „In-region only“ Irland, Stockholm; regional +10 % | Anthropic (2026), Claude in Amazon Bedrock (bedrock-mantle), https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock | C | 12.12.2026 |
| Q3 | Bedrock-Preise Sonnet 5 in eu-central-1, eu-west-1, eu-north-1: global 2,00 / 10,00 $, regional 2,20 / 11,00 $ | Amazon Web Services (2026), AWS Price List API, Angebot AmazonBedrockFoundationModels, z. B. https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonBedrockFoundationModels/current/eu-central-1/index.json (veröffentlicht 12.12.2026) | C | 12.12.2026 |
| Q4 | Anfragen an Geografie-Profile bleiben in der Geografie | Amazon Web Services (2026), Geographic cross-Region inference, https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html | C | 12.12.2026 |
| Q5 | Claude Sonnet 5 auf Vertex: global 2,00 / 10,00 $; Multi-Region 2,20 / 11,00 $ | Google Cloud (2026), Partner Models Pricing, https://cloud.google.com/model-garden/partner-models/pricing | C | 12.12.2026 |
| Q6 | EU-Multi-Region für Claude Sonnet 5 und Gemini 3.5 Flash-Lite; EU-Grenze ohne UK und Schweiz | Google Cloud (2026), Data residency (Generative AI), https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/data-residency | C | 12.12.2026 |
| Q7 | Gemini 3.5 Flash-Lite auf Vertex: global 0,30 / 2,50 $, Non-global 0,33 / 2,75 $ | Google Cloud (2026), Gemini platform pricing, https://cloud.google.com/vertex-ai/generative-ai/pricing | C | 12.12.2026 |
| Q8 | Gemini-API: Gratis-Kontingent, bezahlt 0,30 / 2,50 $; Training gratis ja, bezahlt nein | Google (2026), Gemini API pricing, https://aistudio.google.com/docs/pricing | C | 12.12.2026 |
| Q9 | Gemini-API: keine Region; Zwischenspeicherung in jedem Land mit Google-Standort; Sonderregel EWR; AVV nur bezahlt | Google (2026), Gemini API Additional Terms of Service (gültig ab 23.03.2026), https://aistudio.google.com/docs/terms | C | 12.12.2026 |
| Q10 | n8n-Knoten Google Vertex Chat Model mit Region „EU (Multi-Region)“ | n8n (2026), Google Vertex Chat Model node, https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.lmchatgooglevertex/ | C | 12.12.2026 |
| Q11 | n8n-Knoten AWS Bedrock Chat Model mit Inferenzprofilen | n8n (2026), AWS Bedrock Chat Model node, https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.lmchatawsbedrock/ | C | 12.12.2026 |
| Q12 | Tavily: 1.000 Credits gratis; 0,008 $ je Credit; 30 $ für 4.000 Credits | Tavily (2026), Pricing, https://www.tavily.com/pricing | C | 12.12.2026 |
| Q13 | Suche basic 1 Credit, advanced 2 Credits | Tavily (2026), API Credits, https://docs.tavily.com/documentation/api-credits | C | 12.12.2026 |
| Q14 | Tavily EU: api.eu.tavily.com, DE/FR, nur Evaluierung, US-Kontodaten | Tavily (2026), Tavily EU, https://www.tavily.com/eu | C | 12.12.2026 |
| Q15 | Sitz New York; Übermittlung in die USA; Nutzung von Abfragen | Tavily (2025), Privacy Policy (zuletzt aktualisiert 24.11.2025), https://www.tavily.com/privacy | C | 12.12.2026 |
| Q16 | Hosting AWS „United States / EU“; Unterauftragnehmer; AVV auf Anfrage | Tavily (2026), Trust Center, https://trust.tavily.com | C | 12.12.2026 |
| Q17 | Linkup: 0,005–0,006 $ je Suche; 4.000 gratis | Linkup (2026), Pricing, https://www.linkup.so/pricing | C | 12.12.2026 |
| Q18 | Linkup: Verarbeitung in USA/EU/CA/APAC, lokal nur mit Enterprise; AVV auf Anfrage | Linkup (2026), Data processing & privacy, https://docs.linkup.so/pages/security-and-privacy/data-processing-privacy | C | 12.12.2026 |
| Q19 | SearXNG: Metasuche über bis zu 261 Dienste, selbst betreibbar | SearXNG (2026), Dokumentation, https://docs.searxng.org/ | C | 12.12.2026 |
| Q20 | Mistral Large 4 0,70 / 2,10 $; OCR 4.1 4 $, OCR 3 2 $ je 1.000 Seiten; regional +10 % | Mistral AI (2026), Pricing, https://docs.mistral.ai/inference/pricing | C | 12.12.2026 |
| Q21 | Large 4: ID `mistral-large-4-0`, Alias `mistral-large`, v26.10, GA | Mistral AI (2026), Mistral Large 4, https://docs.mistral.ai/models/mistral-large-4-0 | C | 12.12.2026 |
| Q22 | Modellübersicht ohne `mistral-large-latest`; OCR-IDs | Mistral AI (2026), Models, https://docs.mistral.ai/getting-started/models/ | C | 12.12.2026 |
| Q23 | EU-Endpunkt: EU- und EFTA-Rechenzentren; ohne Agents, Batch, Files; 1,1-fach; Steuerungsebene nicht regional | Mistral AI (2026), Regional inference, https://docs.mistral.ai/inference/regional-inference | C | 12.12.2026 |
| Q24 | n8n-Knoten Mistral AI: Extract Text, Modell `mistral-ocr-latest`, Batch-Option, HTTP-Request als Ausweg | n8n (2026), Mistral AI node, https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.mistralai/ | C | 12.12.2026 |
| Q25 | Zugangsdaten Mistral Cloud: nur API-Key | n8n (2026), Mistral Cloud credentials, https://docs.n8n.io/integrations/builtin/credentials/mistral/ | C | 12.12.2026 |
| Q26 | n8n-Tarife (Starter 24/240 €, Pro 60/600 € bzw. 145/1.450 €), Frankfurt, gedeckelt | n8n (2026), Pricing, https://n8n.io/pricing/ (Preise aus den auf der Seite eingebetteten Tarifdaten gelesen) | C | 12.12.2026 |
| Q27 | Community Edition kostenlos; fehlende Funktionen | n8n (2026), Community edition features, https://docs.n8n.io/hosting/community-edition-features/ | C | 12.12.2026 |
| Q28 | Hetzner Regular Performance: CPX02 6,49 €, CPX12 11,99 €, CPX22 19,99 € (inkl. IPv4, DE) | Hetzner Online (2026), Regular Performance, https://www.hetzner.com/cloud/regular-performance | C | 12.12.2026 |
| Q29 | Hetzner Cost-Optimized ab 5,99 €, derzeit nicht verfügbar | Hetzner Online (2026), Cost-Optimized, https://www.hetzner.com/cloud/cost-optimized | C | 12.12.2026 |
| Q30 | github.com speichert standardmäßig in den USA; GHE.com-Datenresidenz EU inkl. EFTA | GitHub (2026), About GitHub Enterprise Cloud with data residency, https://docs.github.com/en/enterprise-cloud@latest/admin/data-residency/about-github-enterprise-cloud-with-data-residency | C | 12.12.2026 |
| Q31 | Codeberg e.V., gemeinnützig, Berlin | Codeberg (2026), What is Codeberg?, https://docs.codeberg.org/getting-started/what-is-codeberg/ | C | 12.12.2026 |
| Q32 | M365: Speicherort nach Standard-Geografie des Tenants, Zusage über die Product Terms | Microsoft (2026), What is Microsoft 365 Data Residency? (aktualisiert 24.11.2026), https://learn.microsoft.com/en-us/microsoft-365/enterprise/m365-dr-overview | C | 12.12.2026 |
| Q33 | 1 € = 1,0820 $ am 11.12.2026 | Europäische Zentralbank (2026), Euro foreign exchange reference rates, https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml | A | 12.12.2026 |

**Hinweis zur Lesart:** Die meisten Seiten wurden über ein Abrufwerkzeug gelesen, das lange Seiten zusammenfasst. Die Preise aus [Q3], [Q5], [Q7] und [Q26] habe ich direkt aus dem Quelltext bzw. den Preisdaten gelesen. Vor Übernahme in den Bericht die übrigen Zahlen einmal auf der Seite gegenlesen.

Verknüpft: [[Tool-Inventar]] · [[Recherche Claude im Betrieb – EU, AVV, Kosten]] · [[Recherche Lizenz- und Nutzungskosten K1]] · [[Leitplanken für KI-Agenten]] · [[Benchmarks PoC]]
