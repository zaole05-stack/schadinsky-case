---
typ: recherche
tags: [recherche, werkzeuge, poc, word-vorlage, rag, zahlweise, n8n, copilot-studio, langdock]
stand: 2026-11-26
bezug: "Auftragsschritt 3 (PoC technisch prüfen) und 4 (Dauerbetrieb); Prüfprotokoll 26.11.2026, Mangel S1 und Zeile 30"
quelle: "Herstellerdokumentation und Preisseiten, Abruf 26.11.2026"
---

# Recherche: Word-Ausgabe und Wissenssuche je Stack

Schließt die Beleglücke zu F3 (Word-Vorlage füllen), F4 (Suche in eigenen Dokumenten) und zur Zahlweise in [[Abgleich Probleme – Tool-Stacks]].
Stacks: **A** = n8n Cloud + Mistral, **B** = Copilot Studio + Power Automate, **C** = Langdock.
Alle Belege sind Herstellerangaben (Stufe C). Sie belegen Merkmale und Preise, keinen Nutzen. Stufe-A-Quellen gibt es zu diesen Produktmerkmalen nicht.

## Kurzfazit

1. **Word:** Nur B hat eine dokumentierte Aktion, die Inhaltssteuerelemente einer Vorlage füllt, auch Tabellen mit variabler Zeilenzahl. Der Konnektor ist **Premium** [R1].
2. **Word:** A hat keinen Word-Knoten und im Code-Knoten der Cloud keine externen Bibliotheken [R2, R4]. C erzeugt .docx aus .docx/.dotx-Vorlagen über das Sprachmodell, laut Hersteller nicht deterministisch [R7, R8].
3. **Wissenssuche:** B und C haben sie eingebaut, mit Quellenangabe [R13, R27]. A braucht eine externe Vektordatenbank; der eingebaute Speicher ist flüchtig [R16].
4. **Wissenssuche B:** Ohne Microsoft-365-Copilot-Lizenz im Mandanten nur SharePoint-Dateien unter 7 MB [R14].
5. **Zahlweise:** n8n Pro gibt es monatlich für 60 € [R28]. Langdock Core monatlich für 29 € je Nutzer [R35]. Power Automate Premium ist nur mit „jährlicher Abrechnung“ gelistet (13,00 €) [R30].
6. **Zahlweise B:** Copilot Studio geht ohne Vorauszahlung nur über Pay-as-you-go [R15]. Dann greift die Sperre bei 125 % nicht `[Annahme: eigene Folgerung aus R15 und Q7 in [[Tool-Screening Impuls 2]]]`.

## Frage 1: Word-Vorlage aus strukturierten Daten füllen

| Stack | Befund | Quelle | Stufe |
|---|---|---|---|
| **B** | Konnektor „Word Online (Business)“, Aktion „Populate a Microsoft Word template“. Klasse **Premium** in Power Automate, Power Apps und Copilot Studio. Standard nur in Logic Apps. | [R1] | C |
| **B** | Arbeitet auf Dateien in OneDrive for Business, SharePoint Online und Microsoft-365-Gruppen. SharePoint on-premises wird nicht unterstützt. | [R1] | C |
| **B** | Die Aktion gibt das gefüllte Dokument als Dateiinhalt zurück. Das Speichern in SharePoint ist ein zweiter Schritt `[Annahme: SharePoint-Aktion „Datei erstellen“, nicht eigens abgerufen]`. | [R1] | C |
| **B** | Unterstützte Inhaltssteuerelemente: Nur-Text, Kombinationsfeld, Dropdownliste, Bild, wiederholter Abschnitt. Nicht unterstützt: Rich-Text, Bausteinkatalog, Datumsauswahl, Kontrollkästchen, alte Formularfelder. | [R1] | C |
| **B** | Tabellen mit variabler Zeilenzahl: ja, über ein Steuerelement „wiederholter Abschnitt“ um die Tabellenzeile. Eingabe ist ein Array. Die Titel der inneren Steuerelemente müssen eindeutig sein. | [R1] | C |
| **B** | Bilder: JPG oder PNG als Base64 in ein Bild-Steuerelement. Keine automatische Größenanpassung. Keine verschachtelten Bild-Steuerelemente. Keine Bilder in Kopfzeilen. | [R1] | C |
| **B** | Grenzen: Eingabedatei höchstens 10 MB. Aktion nicht nutzbar, wenn eine Richtlinie für bedingten Zugriff mit MFA aktiv ist. Etwa 1 Minute Wartezeit vor Folgeaktionen empfohlen. 100 API-Aufrufe je Verbindung in 60 Sekunden. Steuerelemente im erzeugten Dokument sind in Word Desktop gesperrt (Umgehung beschrieben). | [R1] | C |
| **B** | Vorlage anlegen: Entwicklertools gibt es nicht in Word Online, nur in Word Desktop. Word für Mac wird für die Vorlagenerstellung nicht unterstützt. | [R1] | C |
| **A** | Es gibt keinen Word-Knoten. Microsoft-Knoten laut Index: Dataverse, Dynamics CRM, Entra ID, Excel, Graph Security, OneDrive, Outlook, SharePoint, SQL, Teams, To Do. | [R2] | C |
| **A** | Transport ist eingebaut: Der SharePoint-Knoten kann Dateien herunterladen, hochladen und ersetzen. | [R3] | C |
| **A** | Code-Knoten in n8n Cloud: keine externen npm-Module, nur `crypto` und `moment`. Python ohne Bibliotheken. Kein Dateisystem, keine HTTP-Aufrufe. Ein .docx lässt sich dort also nicht mit einer Vorlagen-Bibliothek füllen `[Annahme: Folgerung aus R4]`. | [R4] | C |
| **A** | Verifizierte Community-Knoten kann der Instanz-Eigentümer oder Admin auch in der Cloud installieren. Ob es einen verifizierten Knoten für Word-Vorlagen gibt: **nicht gefunden**. | [R5] | C |
| **A** | Der HTTP-Request-Knoten kann vorhandene Zugangsdaten eingebauter Knoten nutzen und Dateien senden und empfangen. Damit ist ein Aufruf eines fremden Dienstes möglich. | [R6] | C |
| **A** | Ein dokumentierter Weg, Platzhalter oder Inhaltssteuerelemente einer .docx in n8n Cloud zu füllen: **nicht gefunden**. Offen bleiben drei Wege `[Annahme]`: verifizierter Community-Knoten, externer Dienst über HTTP, oder Aufruf eines Power-Automate-Flows (dann fällt die Premium-Lizenz aus B an). | – | – |
| **C** | Dateivorlagen: `.docx` und `.dotx` (auch .pptx, .potx, .pdf), bis 200 MB. Vorlagen lassen sich an Agenten hängen. Workflows werden dort nicht genannt. | [R7] | C |
| **C** | Das Sprachmodell erzeugt eine neue .docx nach Format und Stil der Vorlage und füllt Platzhaltertext. Der Hersteller schreibt selbst, zwei Läufe mit gleicher Vorlage könnten leicht abweichen und einzelne Felder könnten Platzhalter behalten. | [R8] | C |
| **C** | System-Skill „DOCX“ erstellt und verarbeitet Word-Dokumente. Aktiv in Agenten- und Projekt-Chats. | [R9] | C |
| **C** | Ablage: Die erzeugte Datei wird heruntergeladen [R8]. Die Integrationen SharePoint und OneDrive haben eine Aktion zum Hochladen [R10]. Ein durchgehend dokumentierter Ablauf „Vorlage füllen und in SharePoint speichern“: **nicht gefunden**. | [R8, R10] | C |
| **C** | Workflows: Unter den Knotentypen ist kein Knoten zur Dateierzeugung. Es gibt Aktions-, Dateisuch- und Freigabe-Knoten. | [R11] | C |

**Einordnung (keine Bewertung des Nutzens):** B füllt benannte Felder regelbasiert. C lässt ein Sprachmodell das Dokument neu schreiben. Das ist ein technischer Unterschied in der Wiederholbarkeit, den der Hersteller von C selbst nennt [R8].

## Frage 2: Suche in eigenen Dokumenten mit Fundstelle

| Stack | Befund | Quelle | Stufe |
|---|---|---|---|
| **B** | SharePoint-URL oder -Listen als Wissensquelle. Suche über die URL und ihre Unterpfade. Aufruf im Namen des Nutzers: Der Agent zeigt nur Inhalte, auf die der Nutzer mindestens Lesezugriff hat. | [R12] | C |
| **B** | Nicht für Gastnutzer. Gesperrt, wenn „Restricted SharePoint Search“ aktiv ist. Berechtigungen bei manueller Anmeldung: Sites.Read.All, Files.Read.All (lesend). | [R12] | C |
| **B** | Fundstelle: Antworten tragen Zitate im Text. Ist „Allow ungrounded responses“ aus, kommt nur eine Antwort, wenn sie ein Zitat enthält. Teams zeigt höchstens 20 Zitate. | [R13] | C |
| **B** | Zitate können nicht als Eingabe für andere Tools oder Aktionen dienen. Bei angepassten Antworten werden Zitate nicht automatisch ergänzt. | [R13] | C |
| **B** | Grenzen ohne Microsoft-365-Copilot-Lizenz im Mandanten: nur Dateien **unter 7 MB**. Dateitypen DOC/DOCX, PPT/PPTX, PDF. Nur moderne Seiten. Höchstens 25 SharePoint-URLs. Fragen nach Dateinamen und das Auflisten oder Zählen von Dateien gehen nicht. | [R13, R14] | C |
| **B** | Mit Microsoft-365-Copilot-Lizenz (mindestens ein Nutzer im Mandanten): semantische Suche, Dateien bis 200 MB. Kostet zusätzliche Copilot Credits. | [R13] | C |
| **B** | Zweiter Weg „Dateien hochladen > SharePoint“: bis 1.000 Dateien, 50 Ordner, 10 Unterordner-Ebenen je Quelle, 512 MB je Datei. Abgleich alle 4 bis 6 Stunden. Typen doc, docx, xls, xlsx, ppt, pptx, pdf. | [R14] | C |
| **B** | In diesem Weg nicht indiziert: Dokumente mit Vertraulichkeitsbezeichnung „vertraulich“ oder „streng vertraulich“ und kennwortgeschützte Dateien. Zitate auf Seitenebene nur bei PDF, sonst auf Dokumentebene. | [R14] | C |
| **B** | Lizenz: Die Wissensfunktion verbraucht Copilot Credits (Paket oder Pay-as-you-go). | [R15] | C |
| **A** | Eingebaute Vektorspeicher-Knoten: Azure AI Search, Simple Vector Store, Milvus, MongoDB Atlas, PGVector, Oracle Database, Chroma, Databricks, Pinecone, Qdrant, Redis, Supabase, Weaviate, Zep. | [R2] | C |
| **A** | Simple Vector Store: im Arbeitsspeicher. Daten gehen beim Neustart verloren. Laut n8n nur für die Entwicklung. In der Cloud etwa 100 MB, 7 Tage ungenutzte Speicher werden entfernt. | [R16] | C |
| **A** | Einbettungen mit Mistral: Knoten „Embeddings Mistral Cloud“ vorhanden. | [R36] | C |
| **A** | Fundstelle: Eine eingebaute Zitat-Funktion wie in B oder C: **nicht gefunden**. Die Quelle müsste über Metadaten im Workflow mitgeführt werden `[Annahme]`. | – | – |
| **A** | **Supabase** (pgvector): Free 0 $, Pro ab 25 $ je Monat, monatliche Abrechnung, Ausgabendeckel bei Pro voreingestellt. Regionen u. a. Frankfurt (eu-central-1), Irland, Paris, Stockholm. DPA mit EU-Standardvertragsklauseln veröffentlicht (Version 1, 01.08.2026). Für welche Tarife er gilt, steht dort nicht. | [R20, R21, R22] | C |
| **A** | **Qdrant Cloud**: kostenloser Cluster (0,5 vCPU, 1 GB RAM, 4 GB Platte), ohne Kreditkarte. Wird nach 1 Woche Inaktivität angehalten, nach 4 Wochen gelöscht. Regionenwahl im Gratis-Tarif eingeschränkt. Bezahlt: nutzungsabhängig, stündlich abgerechnet, auf AWS, Azure, GCP. Benannte EU-Regionen und AV-Vertrag: **nicht gefunden**. | [R17, R18] | C |
| **A** | **Pinecone**: Starter kostenlos, nur AWS us-east-1 (keine EU). Builder 20 $ je Monat. Standard mindestens 50 $ je Monat, „alle verfügbaren Regionen“. Benannte EU-Regionen und AV-Vertrag: **nicht gefunden**. | [R19] | C |
| **C** | Wissensordner: bis 1.000 Dateien, je bis 8 Millionen Zeichen. PDF, DOCX, TXT, Markdown, Präsentationen. Keine Tabellen, Bilder, Audio, Video. Suche über Einbettungen. An Agenten anhängbar. | [R23, R24] | C |
| **C** | Ordner-Abgleich mit SharePoint, OneDrive, Google Drive, Confluence Cloud. Aktualisierung einmal täglich und von Hand. Höchstens 5 abgeglichene Ordner je Agent, bis 5.000 Dateien je Ordner. Bilder ausgeschlossen. | [R25] | C |
| **C** | Der Abgleich nutzt die persönliche OAuth-Verbindung des Nutzers. Nutzer finden nur Inhalte, die sie in der Quelle sehen dürfen. An der Quelle gelöschte Dateien werden entfernt. | [R25] | C |
| **C** | Nur lesend? Für den Ordner-Abgleich steht das **nicht ausdrücklich** da. Die SharePoint-Integration selbst hat eine Schreibaktion (Dateien hochladen) [R10]. Admins können eingebaute Integrationen auf bestimmte Personen oder Aktionen beschränken [R26]. | [R10, R25, R26] | C |
| **C** | Microsoft-Integrationen brauchen eine einmalige Freigabe durch einen Microsoft-Admin. | [R26] | C |
| **C** | Fundstelle: Nutzer können Quellenverweise anklicken und das Originaldokument öffnen. Der Zugriff auf Quellen lässt sich einschränken. Genauigkeit der Fundstelle (Seite oder Absatz): **nicht gefunden**. | [R27] | C |

## Frage 3: Zahlweise (monatlich kündbar, keine Vorauszahlung)

| Stack | Befund | Quelle | Stufe |
|---|---|---|---|
| **A** | n8n Cloud, Schalter „Monthly“: Starter 24 €, **Pro 60 €**, Business 800 € je Monat, monatliche Abrechnung. Schalter „Annually“: 20 €, 50 €, 667 € je Monat, jährliche Abrechnung. | [R28] | C |
| **A** | Kündigung: Bei monatlicher Bindung jederzeit, Ende zum Ablauf des laufenden Abrechnungszeitraums. Keine anteilige Erstattung. Der Satz steht in der FAQ unter der Frage zum Business-Tarif. Dass er für Pro gilt, ist `[Annahme]`. | [R28] | C |
| **A** | Überschreitung der Ausführungen: bei Starter und Pro als „Capped“ geführt. Zahlung auf Rechnung nicht bei Starter, Pro und monatlichem Business. | [R28] | C |
| **A** | Test: 14 Tage, Pro-Funktionen, 1.000 Ausführungen, ohne Kosten. Bei der Buchung Wahl zwischen monatlich und jährlich. | [R29] | C |
| **A** | Dazu kommen die Vektordatenbank (siehe Frage 2) und die Modellkosten bei Mistral (hier nicht erhoben). | – | – |
| **B** | Power Automate Premium: **13,00 € je Benutzer und Monat, „jährliche Abrechnung“**, zuzüglich MwSt. Ein Monatstarif ohne Jahresbindung: **nicht gefunden**. | [R30] | C |
| **B** | Kündigung von Microsoft-Abos (gilt auch für Power Platform): Bei Vertragstyp MCA anteilige Erstattung nur in den ersten 7 Tagen nach Start oder Verlängerung. Danach lässt sich nur die Verlängerung abschalten. Bei Jahresabo mit Monatszahlung wird bis zum Laufzeitende weiter monatlich belastet. | [R31] | C |
| **B** | Alternative ohne Lizenzbindung: Pay-as-you-go über ein Azure-Abo, Zähler „Power Automate flow runs (preview)“, **0,60 $ je Lauf** eines Premium-Cloud-Flows. Status Vorschau. | [R32] | C |
| **B** | Copilot Studio, Paket: 173,30 € je Monat, 25.000 Credits, Zahlung vorab. Laufzeit und Kündigungsfrist des Pakets: **nicht gefunden**. Nicht verbrauchte Credits verfallen am Monatsende. | [R15, R33] | C |
| **B** | Copilot Studio, Pay-as-you-go: ohne Lizenzbindung und ohne Vorauszahlung, Abrechnung am Monatsende nach Verbrauch, 0,01 $ je Credit. Braucht ein Azure-Abo. Die Verknüpfung lässt sich jederzeit lösen. | [R15, R32] | C |
| **B** | Dritter Weg: Vorauskauf-Plan, ein Jahr, vorab bezahlt. | [R15] | C |
| **B** | Zielkonflikt `[Annahme: eigene Folgerung]`: Die harte Sperre bei 125 % gilt nur ohne Pay-as-you-go (Q7 in [[Tool-Screening Impuls 2]]). „Keine Vorauszahlung“ und „harte Kostenbremse“ gibt es bei Copilot Studio also nicht zusammen. | [R15] | C |
| **C** | Langdock: Core **29,00 € je Nutzer und Monat bei monatlicher Zahlung**, 23,20 € bei jährlicher. Work 39,00 € monatlich, 31,20 € jährlich. Preise ohne MwSt. Keine Mindestzahl an Plätzen genannt. | [R35] | C |
| **C** | Enthalten bei Core: 2.500 Workflow-Läufe je Monat, verfallen am Ende des Abrechnungszeitraums. Modellnutzung in Workflows wird zusätzlich nach API-Preis berechnet. 7 Tage Test ohne Kreditkarte. | [R35] | C |
| **C** | Kündigungsfrist: **nicht gefunden** (steht nicht auf der Preisseite). | [R35] | C |

## Nicht gefunden

| Was | Wo gesucht |
|---|---|
| A: dokumentierter Weg, eine Word-Vorlage in n8n Cloud zu füllen | docs.n8n.io (Index llms.txt, Code-Knoten, SharePoint-Knoten, Community-Knoten, HTTP Request) |
| A: verifizierter Community-Knoten für Word-Vorlagen | docs.n8n.io, Seite zu verifizierten Community-Knoten (nennt keine einzelnen Knoten) |
| A: Word-Schnittstelle in Microsoft Graph zum Füllen von Vorlagen | learn.microsoft.com. Treffer nur im Forum Microsoft Q&A (dort verneint). Forum ist kein Beleg, daher „nicht belegt“. |
| A: eingebaute Quellenangabe bei der Vektorsuche in n8n | docs.n8n.io, Seiten der Vektorspeicher-Knoten |
| A: AV-Vertrag und benannte EU-Regionen bei Qdrant Cloud | qdrant.tech/pricing, Doku „create cluster“, qdrant.tech/legal/data-processing-agreement (Fehler 404) |
| A: AV-Vertrag und benannte EU-Regionen bei Pinecone | pinecone.io/pricing, docs.pinecone.io (Projektseiten) |
| A: Preise für Azure AI Search, Weaviate und die übrigen Vektorspeicher | nicht abgerufen |
| B: `.dotx` als Vorlagenformat für „Populate a Microsoft Word template“ | Konnektorseite [R1] nennt nur Word-Dokumente |
| B: Power Automate Premium monatlich ohne Jahresbindung | Preisseite de-de [R30]; learn.microsoft.com Commerce-Seiten zu Zahlungsintervall, Verlängerung, Kündigung |
| B: Laufzeit und Kündigung des Copilot-Credit-Pakets | Preisseite de-de [R33], billing-licensing [R15], requirements-licensing [R34] |
| C: feste Platzhalter-Syntax oder Inhaltssteuerelemente bei Dateivorlagen | docs.langdock.com (File Templates, Library Guide) |
| C: Dateivorlagen in Workflows; Speichern der erzeugten .docx in SharePoint in einem Ablauf | docs.langdock.com (Node Types, Integration Directory) |
| C: Graph-Berechtigungen der SharePoint-Integration, Dateigrößengrenze beim Ordner-Abgleich, Genauigkeit der Fundstelle | docs.langdock.com (Folder Sync, Integrations Introduction, Agents Configuration) |
| C: Kündigungsfrist | langdock.com/pricing |

## Abweichungen zu bestehenden Notizen

Diese Notiz ändert nichts an anderen Notizen. Zur Prüfung durch den Projektmanager:

- [[Tool-Screening Impuls 2]]: Word über Power Automate war `[Annahme]`. Jetzt belegt, aber mit Premium-Konnektor [R1].
- [[Tool-Screening Impuls 2]], offene Frage zum Monatspreis n8n: Pro kostet monatlich 60 € [R28].
- [[Tool-Marktscan außerhalb Impuls 2]]: Power Automate Premium stand dort mit „15 $, Euro-Preis unklar“. Deutsche Preisseite heute: 13,00 € bei jährlicher Abrechnung [R30].
- [[Abgleich Probleme – Tool-Stacks]], Zeile F4: „SharePoint als Wissensquelle eingebaut“ stimmt als Merkmal [R12], gilt ohne Microsoft-365-Copilot-Lizenz aber nur für Dateien unter 7 MB [R14].

## Quellenliste

Alle Quellen: Herstellerangabe, Stufe C, Abruf 26.11.2026.

| Schlüssel | Quelle (Autor, Jahr, Titel, URL) | Stufe |
|---|---|---|
| R1 | Microsoft (2026), Word Online (Business) – Connectors, https://learn.microsoft.com/en-us/connectors/wordonlinebusiness/ | C |
| R2 | n8n (2026), Dokumentationsindex, https://docs.n8n.io/llms.txt | C |
| R3 | n8n (2026), Microsoft SharePoint node, https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.microsoftsharepoint/ | C |
| R4 | n8n (2026), Code node, https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.code/ | C |
| R5 | n8n (2026), Install verified community nodes, https://docs.n8n.io/integrations/community-nodes/installation-and-management/install-verified-community-nodes/ | C |
| R6 | n8n (2026), HTTP Request node, https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/ | C |
| R7 | Langdock (2026), File Templates, https://docs.langdock.com/en/using-langdock/library/file-templates.md | C |
| R8 | Langdock (2026), Library Guide, https://docs.langdock.com/en/using-langdock/guides/library/library-guide.md | C |
| R9 | Langdock (2026), System Skills, https://docs.langdock.com/en/using-langdock/skills/system-skills.md | C |
| R10 | Langdock (2026), Integration Directory, https://docs.langdock.com/en/using-langdock/integrations/integration-directory.md | C |
| R11 | Langdock (2026), Workflows – Node Types, https://docs.langdock.com/en/using-langdock/workflows/guides/node-types.md | C |
| R12 | Microsoft (2026), Add SharePoint as a knowledge source, https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-sharepoint | C |
| R13 | Microsoft (2026), Knowledge sources summary, https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio | C |
| R14 | Microsoft (2026), Quotas and limits for Copilot Studio, https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-quotas | C |
| R15 | Microsoft (2026), Billing rates and management (Copilot Studio), https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing | C |
| R16 | n8n (2026), Simple Vector Store node, https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.vectorstoreinmemory/ | C |
| R17 | Qdrant (2026), Pricing, https://qdrant.tech/pricing/ | C |
| R18 | Qdrant (2026), Create a cluster, https://qdrant.tech/documentation/cloud/create-cluster/ | C |
| R19 | Pinecone (2026), Pricing, https://www.pinecone.io/pricing/ | C |
| R20 | Supabase (2026), Pricing, https://supabase.com/pricing | C |
| R21 | Supabase (2026), Available regions, https://supabase.com/docs/guides/platform/regions | C |
| R22 | Supabase (2026), Data Processing Addendum, https://supabase.com/legal/dpa | C |
| R23 | Langdock (2026), Knowledge bases, https://docs.langdock.com/en/using-langdock/library/knowledge-bases.md | C |
| R24 | Langdock (2026), Knowledge types, https://docs.langdock.com/en/using-langdock/guides/knowledge/knowledge-types.md | C |
| R25 | Langdock (2026), Folder Sync, https://docs.langdock.com/en/using-langdock/guides/integrations/folder-sync.md | C |
| R26 | Langdock (2026), Integrations – Introduction, https://docs.langdock.com/en/using-langdock/integrations/introduction.md | C |
| R27 | Langdock (2026), Agents – Configuration, https://docs.langdock.com/en/using-langdock/agents/configuration.md | C |
| R28 | n8n (2026), Pricing (Schalter „Monthly“ im Browser gelesen), https://n8n.io/pricing | C |
| R29 | n8n (2026), Start your free trial, https://docs.n8n.io/deploy/use-n8n-cloud/start-your-free-trial/ | C |
| R30 | Microsoft (2026), Power Automate – Preise, https://www.microsoft.com/de-de/power-platform/products/power-automate/pricing | C |
| R31 | Microsoft (2026), Cancel your subscription, https://learn.microsoft.com/en-us/microsoft-365/commerce/subscriptions/cancel-your-subscription | C |
| R32 | Microsoft (2026), Pay-as-you-go meters, https://learn.microsoft.com/en-us/power-platform/admin/pay-as-you-go-meters | C |
| R33 | Microsoft (2026), Copilot Studio – Preise, https://www.microsoft.com/de-de/microsoft-365-copilot/pricing/copilot-studio | C |
| R34 | Microsoft (2026), Copilot Studio licensing, https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-licensing | C |
| R35 | Langdock (2026), Pricing, https://www.langdock.com/pricing | C |
| R36 | n8n (2026), Embeddings Mistral Cloud node, https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.embeddingsmistralcloud/ | C |

Siehe auch: [[Abgleich Probleme – Tool-Stacks]] · [[Tool-Screening Impuls 2]] · [[Tool-Marktscan außerhalb Impuls 2]]
