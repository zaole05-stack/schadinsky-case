---
typ: analyse
status: entwurf
stand: 2026-11-26
verantwortlich: projektmanager
tags: [phase-3, werkzeuge, stack, poc, dauerbetrieb, schwachstellen, leitplanken]
quelle: "Schwachstellen S01–S50, Problemkosten 1b, Tool-Screening Impuls 2, Tool-Marktscan außerhalb Impuls 2, Leitplanken, Konzept B2 Abschnitt 3, 5, 6"
---

# Abgleich Probleme – Tool-Stacks

Stand 26.11.2026, Projektmanager, Version 2. Gleicht die Schwachstellen aus [[Schwachstellen]] mit den Werkzeugen aus [[Tool-Screening Impuls 2]] und [[Tool-Marktscan außerhalb Impuls 2]] ab. Bezug: Auftragsschritt 3 (PoC technisch prüfen) und 4 (Dauerbetrieb), [Issue #6](https://github.com/zaole05-stack/schadinsky-case/issues/6).

> [!warning] Status
> Entwurf, Version 2. Vom Prüfer am 26.11.2026 geprüft ([[Prüfprotokoll]]: 3 schwere, 7 mittlere, 9 leichte Mängel). Diese Fassung arbeitet die Mängel ein. **Nachprüfung am 26.11.2026:** kein schwerer Mangel mehr, 4 mittlere, 16 leichte; die mittleren und die wichtigsten leichten sind hier eingearbeitet, noch nicht erneut geprüft. `berater-ki` nicht befragt. Kein Stack wurde gebaut oder getestet.
> - Tool-Merkmale sind Herstellerangaben (Stufe C) aus den beiden Recherche-Notizen.
> - `[PM, nicht belegt]` und `[PM]` = eigene Einschätzung des Projektmanagers ohne Quelle. `[E]` = errechnet. `[Annahme]` = gesetzter Wert.
> - Word-Ausgabe, Wissenssuche und Zahlweise stammen aus [[Recherche Word-Ausgabe und Wissenssuche je Stack]] (26.11., Kürzel R1–R36, alles Stufe C). Stichprobe des PM an den Herstellerseiten: R1 (Premium, MFA, 10 MB, Rich-Text) und R14 (7 MB, 25 URLs) stimmen. „Dokumentiert“ heißt nicht „getestet“.

## 0 Vier Ebenen: Entwicklung, Test, Pilot, Zielprodukt
Absprache mit dem Nutzer, 26.11.2026 ([[Entscheidungslog]] #14). Zum Entwickeln und Testen dürfen andere Werkzeuge genutzt werden als im Zielprodukt, zum Beispiel Claude. **Die Bewertungen ab Abschnitt 3 gelten für Pilot und Zielprodukt.** Wo sich beide unterscheiden, steht es dabei.

| Ebene | Was dort läuft | Was gilt |
|---|---|---|
| Entwicklung | Womit das Team baut: Claude, Codex, Skripte | freie Wahl. Keine Kundendaten |
| Test (PoC) | Was die Testfälle verarbeitet | Mit erfundenen Daten freie Wahl. Mit echten Vorgängen, auch anonymisierten, nur Werkzeuge mit AV-Vertrag und EU-Server (GF 2B 1.4a; „Datenschutz geklärt, bevor echte Daten fließen“, CFO 2B 1.5) |
| Pilot | 20–30 echte Vorgänge bei Schadinsky (CFO 1A 1.4) | AV-Vertrag und EU-Server (GF 2B 1.4a), monatlich kündbar, keine Vorauszahlung für Lizenzen (CFO 2B 1.5), keine Eingriffe in bauAV und DATEV (GF 2B 1.4a), Bundesobjekte bleiben draußen (BL 2B 1.5) |
| Zielprodukt (Dauerbetrieb) | Was bei Schadinsky dauerhaft läuft | alle [[Leitplanken für KI-Agenten]]: EU, AV-Vertrag, kein Training (CFO 2B 1.3b), festes Kostendach (CFO 1C 1.1), kein IT-Personal (GF 1A 1.3) |

**Was sich aus dem Test auf das Zielprodukt übertragen lässt** `[PM, nicht belegt]`:

| Unabhängig vom Werkzeug | Abhängig vom Werkzeug (nicht übertragbar) |
|---|---|
| Ablauf und Reihenfolge der Schritte | Lesequalität bei Labor-PDFs |
| feste Prüfregeln (Nummern, Einheiten, Grenzwerte) | Ampel dort, wo der Agent „unsicher ist“ (BL 1A 1.5) |
| Aufbau des Vergleichs „Mensch klärt“ gegen „Agent klärt“ | Zuverlässigkeit des Agent-Bausteins |
| Datenstruktur und Testfälle | Wirkung der Prompts. Derselbe Prompt verhält sich je Modell anders |
| | Qualität der Fundstellen im Assistenten (Go-Kriterium für Stufe 1a in Konzept B2) |
| | Kosten je Bericht, Word-Ausgabe, Freigabe-Schritt |
| | gemessene Zeitersparnis, soweit sie an der Qualität des Entwurfs hängt |
| | Aufbau und Pflege ohne Entwickler (K1 des Screenings, GF 1A 1.3) |

**Zwei Risiken:**
- Die CFO verlangt ≥ 30 % weniger Bearbeitungszeit, gemessen an echten Vorgängen (CFO 2B 1.5). Eine Messung mit einem Testmodell belegt diesen Wert nicht für das Zielmodell.
- Entwicklung mit Claude, Codex und Skripten ist Pro-Code. Das Screening schließt Pro-Code für das Zielprodukt aus (K1, GF 1A 1.3). Die Übertragung in n8n oder Power Automate kostet eigene Zeit und ist im Zeitplan nicht eingerechnet.

**Folge:** Der PoC prüft Auftragsschritt 3 nur für das Werkzeug, auf dem die werkzeugabhängigen Punkte gelaufen sind. Darum gilt als feste Bedingung, nicht als „falls Zeit bleibt“: dieselben 5–10 Testfälle laufen einmal auf dem Zielprodukt (Qualität, Kosten je Bericht, Word-Ausgabe).

**Offen:** Wird im PoC etwas Lauffähiges gebaut oder die Machbarkeit auf dem Papier geprüft ([Issue #1](https://github.com/zaole05-stack/schadinsky-case/issues/1))? Davon hängt ab, wie viel Testwerkzeug nötig ist.

## 1 Was Werkzeuge überhaupt lösen können
| Typ im Register | Anzahl | Folge für die Toolwahl |
|---|---|---|
| ohne KI | 27 | **Kein Stack löst sie.** Organisation, Vertrag, Gewohnheit (z. B. S06 Checkliste, S07 Prüferkreis, S20 Vollmacht, S33 Zeiterfassung) |
| Workflow | 20 | brauchen feste Abläufe, Extraktion, Regeln, Erinnerungen |
| Agent | 3 | S50, S14, S10: Abweichungsfälle, Häufigkeit offen (DF24, DF25) |

Die Toolwahl betrifft **höchstens 23 von 50** Schwachstellen. Abschnitt 2 ordnet davon **18** einer Fähigkeit zu. Die übrigen fünf Workflow-Zeilen:

| Zeile | Warum nicht zugeordnet |
|---|---|
| S17 (eANV abtippen) | Anbindung offen: Ob ZEDAL einen Import anbietet, ist eine Datenlücke ([[Widersprüche & Datenlücken]]) |
| S46 (doppelte Eingaben bauAV) | im Pilot ausgeschlossen (GF 2B 1.4a). Im Dauerbetrieb offen, hängt an der Schnittstelle des Herstellers (CFO 1A 1.3) |
| S21 (fehlende Kundeninfos, zweite Begehung) | liegt in keinem Cluster ([[Problemkosten]]) und in keiner Stufe von Konzept B2 `[PM, nicht belegt]` |
| S41 (Ausschreibungsformalien) | wie S21 `[PM, nicht belegt]` |
| S42 (Angebote in der bauAV) | wie S46, läuft in der bauAV `[PM, nicht belegt]` |

Der Agent-Teil ist der kleinste. S06 (Checkliste, ohne KI) ist Voraussetzung für S04, S05 und die Ampel: Ohne sie nützt kein Stack.

## 2 Welche Fähigkeit welches Problem braucht
| Nr. | Fähigkeit | Schwachstellen | Problem-ID | Stufe in Konzept B2 |
|---|---|---|---|---|
| F1 | Tabellen und Text aus PDF lesen | S01, S11, S16 | B1, C2, C4, B5, E1 | 1b, 2 |
| F2 | Regelprüfung und Abgleich (Nummern, Einheiten, Grenzwerte, Mengen, Formalien) | S04, S05, S08, S12, S13, S19, S44 | B3a, B3b, E1, E2, B11, E4 | 1b, 2. S44 in keiner Stufe |
| F3 | Entwurf in der **eigenen Word-Vorlage**, Wert mit Quelle (BL 1A 1.5) | S03 | B1 | 1b |
| F4 | Suche in eigenen Dokumenten mit Fundstelle (RAG) | S24, S26, S15, Bausteine in S03 | A3-Wissen, C3 | 1a. S15 dort `[PM, nicht belegt]`, im Register liegt es im Cluster Entsorgung |
| F5 | Agent-Baustein: offener Weg, mehrere Quellen, Limit, Übergabe | S50, S10, S14 | B1/E2, B5, E1 | S50: 1b. S10: 2. **S14 außerhalb der Stufen** und außerhalb EB1–EB3 ([[Agent oder Workflow je Einsatzbereich]]) |
| F6 | Freigabe durch Menschen vor jedem Versand, Entwurf in Outlook | alle mit Außenkontakt | – | 1b, 2 |
| F7 | Fristen und Erinnerungen | S09, Nachfassen in S10 | B6, B5 | 2 |
| F8 | hartes Kostendach, Protokoll je Lauf | Leitplanke (CFO 1C 1.1), Messung (CFO 1A 1.4) | – | alle |

S18, S47 und S48 sind im Register „ohne KI“ und stecken in den 27: Werkzeuggrenzen im eANV, DATEV tabu (CFO 2B 1.3a), Vertrag mit dem bauAV-Hersteller.

## 3 Die Stacks
Stack A und Copilot Studio (Stack B) haben das K.-o.-Screening bestanden (K1 ohne IT-Personal, K2 EU/AV/kein Training). **Power Automate und Langdock stammen aus dem Marktscan und sind nicht gegen K1–K7 geprüft.** Für Langdock ist K2 nur als „die meisten Modelle“ in der EU belegt. Das Screening selbst sagt: „Kein weiteres Werkzeug erfüllt K1 und K2 belegt.“

| | **Stack A: n8n + Mistral** | **Stack B: Microsoft** | **Stack C: Langdock** |
|---|---|---|---|
| Orchestrierung | n8n Cloud Pro | Copilot Studio + Power Automate Premium | Langdock Workflows + Agenten |
| Modell | Mistral (La Plateforme) | Azure OpenAI in der EU Data Boundary | über Langdock, je Modell EU prüfen |
| Gedächtnis | SharePoint/OneDrive, **wenn** die Berichte dort liegen (Widerspruch #7) | wie A | wie A |
| Neue Verträge | 2 (n8n, Mistral) | 0 neue Anbieter, neue Produkte | 1 |
| Screening K1–K7 | bestanden | Copilot Studio bestanden, Power Automate nicht geprüft | nicht geprüft, K2 offen |

**Kosten im Pilot (3 Nutzer), je Monat:**

| | Stack A | Stack B | Stack C |
|---|---|---|---|
| Plattform | n8n Pro 60 € bei monatlicher Zahlung, 50 € bei jährlicher [R28] | Kapazitätspaket 173,30 €, vorab bezahlt [R15, R33] | 3 × 29 € = 87 € bei monatlicher Zahlung [R35] |
| dazu | Modell mit Limit ≤ 500 €. Vektorspeicher für F4, z. B. Supabase Pro ab 25 $ [R20] | 1 × Power Automate Premium 13,00 €, nur mit jährlicher Abrechnung gelistet [R30] | Modell mit Limit `[E]` |
| nicht eingerechnet | Langfuse (ab 29 $), Weg für die Word-Ausgabe | M365-Copilot-Lizenz, falls für F4 nötig | – |
| Vorauszahlung | nein bei monatlicher Zahlung | ja beim Paket. Ohne Vorauszahlung nur Pay-as-you-go (0,01 $ je Credit, braucht Azure-Abo) [R15, R32] | nein |

Alle drei liegen im Pilot unter dem Planwert von 600 €/Monat, wenn das Modell-Limit passend gesetzt wird `[E]`. Der Planwert stammt aus Konzept B2 Abschnitt 6 und meint den Dauerbetrieb.

**Was sich im Dauerbetrieb ändert:**
- Stack C rechnet je Nutzer. Bei 5–10 Nutzern (Screening K3) sind es 145–290 € `[E]` vor Modellkosten.
- Credits bei Stack B: 250–500 Berichte im Jahr × 300–500 Credits `[Annahme aus dem Screening]` = 75.000–250.000 Credits im Jahr, also 6.250–20.833 je Monat `[E]`. Das Paket hat 25.000 je Monat.

## 4 Abgleich Fähigkeit × Stack
| Fähigkeit | Stack A | Stack B | Stack C |
|---|---|---|---|
| F1 PDF lesen | Modellaufruf; Qualität an Labortabellen ungetestet | AI Builder im Flow oder Document Intelligence; ungetestet | unklar `[PM, nicht belegt]` |
| F2 Regeln | ja `[PM, nicht belegt]` | ja `[PM, nicht belegt]` | ja `[PM, nicht belegt]` |
| **F3 Word-Vorlage** | **kein dokumentierter Weg gefunden.** Kein Word-Knoten [R2]. Im Code-Knoten der Cloud keine externen Bibliotheken [R4]. Offen bleiben drei Wege `[Annahme der Recherche]`: verifizierter Community-Knoten [R5], externer Dienst über HTTP [R6], Aufruf eines Power-Automate-Flows (dann fällt die Premium-Lizenz aus B an) | **dokumentiert, nicht getestet.** Aktion „Populate a Microsoft Word template“ füllt benannte Felder nach festen Regeln, auch Tabellen mit variabler Zeilenzahl. Konnektor ist Premium. Grenzen: Vorlage muss in SharePoint Online oder OneDrive liegen, 10 MB, kein Rich-Text-Feld, **nicht nutzbar bei aktiver MFA-Richtlinie für bedingten Zugriff**. Die Felder im erzeugten Dokument sind in Word Desktop gesperrt, eine Umgehung ist beschrieben; das zählt, weil der PL den Entwurf bearbeiten soll [R1] | **nur über das Sprachmodell.** Es schreibt das Dokument nach der Vorlage neu. Laut Hersteller können zwei Läufe abweichen und Platzhalter stehen bleiben [R7, R8]. In Workflows kein Knoten zur Dateierzeugung [R11] |
| **F4 RAG** | **externer Baustein nötig.** Der eingebaute Speicher ist flüchtig und laut n8n nur für die Entwicklung [R16]. Supabase: Region Frankfurt, AV-Vertrag veröffentlicht [R21, R22]. Eingebaute Fundstelle: nicht gefunden | **eingebaut, mit Zitaten** [R12, R13]. Ohne M365-Copilot-Lizenz im Mandanten nur Dateien unter 7 MB, höchstens 25 SharePoint-URLs [R14]. Zweiter Weg „Dateien hochladen > SharePoint“: bis 512 MB je Datei, 1.000 Dateien, Abgleich alle 4 bis 6 Stunden [R14]; ob dieser Weg eine M365-Copilot-Lizenz braucht, ist nicht geklärt. Zitate lassen sich nicht an andere Aktionen weitergeben [R13] | **eingebaut, mit Quellenverweis** [R27]. Ordner-Abgleich mit SharePoint einmal täglich, höchstens 5 Ordner je Agent [R25]. Ob der Abgleich nur liest, steht nicht ausdrücklich da. Genauigkeit der Fundstelle: nicht gefunden |
| F5 Agent | KI-Agent-Knoten | generative Orchestrierung | Agenten |
| F6 Freigabe | ausgereift, auch per Outlook/Teams | Konnektor noch **Preview** | Freigabe-Knoten in Workflows dokumentiert [R11] |
| F7 Fristen | ja `[PM, nicht belegt]` | ja `[PM, nicht belegt]` | ja `[PM, nicht belegt]` |
| F8 Kostendach | hart über Mistral-Limit; n8n Festpreis | hart: Sperre bei 125 % ohne Pay-as-you-go | hart in € je Workspace, Workflow, Agent |
| F8 Protokoll je Lauf | nicht bewertet; Langfuse als Ergänzung möglich | nicht bewertet | eigene Protokolle laut Marktscan |
| Pilot: keine Vorauszahlung (CFO 2B 1.5) | erfüllt: monatlich 60 € [R28]. Kündigung zum Ende des Monats, für Pro `[Annahme]` | **Kollision:** Paket vorab, Premium nur jährlich gelistet. Pay-as-you-go geht ohne Vorauszahlung, dann greift die Sperre bei 125 % aber nicht `[Annahme der Recherche aus R15 und Screening Q7]`. „Keine Vorauszahlung“ und „hartes Kostendach“ gibt es bei B also nicht zusammen | erfüllt, monatlich [R35]. Kündigungsfrist nicht gefunden |
| „Keine neue Insel“ (GF 1A 1.3) | neue Plattform | im Tenant | neue Plattform |
| EU-Auflagen | n8n in Frankfurt, Mistral standardmäßig EU. Sub-Prozessoren von n8n nicht geprüft | Flex Routing aus, Bing aus, kein Claude; Power Platform braucht EU-Region **und** EU-Rechnungsadresse | „die meisten Modelle“ in der EU, je Modell prüfen |

F3 und F4 tragen die Wahl für Stufe 1 `[PM]`. Nach der Recherche ist F3 (Stufe 1b) als feste, regelbasierte Funktion nur bei Stack B dokumentiert. F4 (Stufe 1a) ist bei B und C eingebaut. Getestet ist nichts.

## 5 Welcher Stack zu welchem Problembereich
| Bereich | Kritische Fähigkeit | Stand | Grund |
|---|---|---|---|
| **Stufe 1a Assistent** (S24, S26; A3 + C3 Rang 4). Kommt laut [[Entscheidungslog]] #12 zuerst | F4 RAG | **B oder C** | Bei beiden eingebaut und mit Fundstelle. A braucht eine externe Vektordatenbank und führt die Fundstelle selbst mit. Alles hängt am Ablageort (Widerspruch #7). Alternative ohne Eigenbau: M365 Copilot Business (21,84 €/Nutzer monatlich), dann aber kein Agent |
| **Cluster a, Stufe 1b Bericht** (S01, S03–S05, S50; B1 Rang 1, 2.000–4.000 h) | F3 Word, F1 Extraktion | **B nach Dokumentation vorn, Hürden offen** | B: einziger dokumentierter Weg, der die eigene Vorlage nach festen Regeln füllt. Hürden: MFA-Richtlinie, Ablageort, Freigabe in Preview, Vorauszahlung. A: Freigabe ausgereift, aber kein dokumentierter Word-Weg in der Cloud. C: Word nur über das Sprachmodell, passt schlecht zu „Wert mit Quelle“ in der eigenen Vorlage (BL 1A 1.5) `[PM, nicht belegt]` |
| **Cluster Entsorgung, Stufe 2** (S10, S11, S16, S09, S19, S13) | F5, F6, F7, Outlook | A oder B, kein klarer Unterschied | E-Mail-lastig; Outlook-Anbindung haben beide. A hat die reifere Freigabe |
| S14 (SBB-Nachforderung) | F5 | außerhalb der Stufen | nicht in EB1–EB3 |
| eANV, bauAV (S17, S46, S42) | Schnittstelle | im Pilot keiner, im Dauerbetrieb offen | Import und Hersteller-Schnittstelle ungeklärt |

## 6 Was zusammenpasst und was nicht
**Passt:**
- **Stack B in sich:** ein Anbieter, ein Tenant, Outlook und SharePoint über eigene Konnektoren. Document Intelligence oder AI Builder ohne neuen Anbieter. Ob ein Azure-Abo besteht, ist offen.
- **n8n + Mistral:** einzige belegte Kombination aus offener Orchestrierung und hartem Modell-Limit innerhalb der Werkzeuge aus Impuls 2.
- **Langdock allein:** Orchestrierung, Modell, Freigabe und Limit in einem Vertrag.
- **CSV-Lieferung der zwei Labore** (BL 1A 1.3) passt zu jedem Stack und spart F1 dort ganz.

**Passt nicht (im Zielprodukt, siehe Abschnitt 0):**
- **n8n + Azure OpenAI:** kein hartes Kostendach, Budgets melden nur.
- **Foundry Agent Service** in jeder Kombination: gleiche Lücke.
- **Copilot Studio + Claude:** derzeit außerhalb der EU Data Boundary. Microsoft hat eine Änderung zum 09.12.2026 angekündigt (Screening Q10), also vor der Abgabe. Dann neu prüfen.
- **n8n + Copilot Studio**, **n8n + Langdock:** zwei Orchestrierungen, doppelte Verträge, kein Zusatznutzen `[PM, nicht belegt]`.
- **Langfuse** zu Stack C: vermutlich doppelt (Marktscan, dort als Annahme). Zu Stack B ungeklärt `[PM, nicht belegt]`. Zu Stack A sinnvoll.
- **Document Intelligence zu Stack A oder C:** eigenes Azure-Abo als weiterer Vertrag, falls keines besteht. Menge läge unter der Freigrenze: 2.500–5.000 Seiten im Jahr `[Annahme 10 Seiten je Bericht]` = 208–417 Seiten je Monat `[E]`, frei sind 500.
- **Power Automate + Modell per HTTP ohne Agent-Plattform:** deckt die Workflow-Zeilen ohne Agent-Baustein, vermutlich am billigsten `[PM, nicht belegt, kein Kostenvergleich]`. Erfüllt den Auftrag nicht: Prüffrage 2 des Projektmanagers verlangt einen Agenten ([[KI-Agent vs. Chatbot vs. Workflow]]).

## 7 Bewertung
- **Nach der Dokumentation liegt Stack B bei Stufe 1b vorn, bei Stufe 1a gleichauf mit Stack C. Entschieden ist nichts.** Die Word-Vorlage ist nur bei B als feste Funktion dokumentiert. Die Wissenssuche ist bei B und C eingebaut. Bei Stack A ist kein dokumentierter Word-Weg in der Cloud gefunden, drei Wege sind offen (Abschnitt 4). Der Vergleich misst die Tiefe der Hersteller-Dokumentation, nicht die Eignung. Getestet ist keiner der drei.
- **Stack B hat dafür drei Hürden, die nur die Firma klären kann:** aktive MFA-Richtlinie (sperrt die Word-Aktion), M365-Copilot-Lizenz (sonst 7-MB-Grenze bei der Suche über SharePoint-URL; der Weg über hochgeladene Dateien ist ungeklärt), Ablageort der Vorlagen (lokaler Server geht nicht). Dazu ein Zielkonflikt bei der CFO: ohne Vorauszahlung kein hartes Kostendach.
- **Was das Screening für Stack A anführt:** EU-Speicherung ausdrücklich genannt, Preis klar, HITL-Freigabe ausgereift, passt zum Plan in Konzept B2. Nur die Freigabe ist ein funktionaler Grund. Die Word-Lücke nennt das Screening selbst als Bedingung, und es führt Copilot Studio als gleichwertige Alternative.
- **Stack A ist deshalb eine Vorgabe, kein Ergebnis dieses Abgleichs** ([[Entscheidungslog]] #9: „n8n Cloud + EU-Modell“). In Abschnitt 5 liegt A in keinem Bereich allein vorn.
- **Für Stack B fehlen Angaben aus der Firma:** M365-Plan, Tenant-Standort, Copilot-Lizenzen, Azure-Abo. Dafür gibt es den Entwurf 1B R2 3.7, er ist nicht freigegeben und fragt nicht nach dem Tenant-Standort (Abschnitt 8, Zeile 2). Dazu der Ablageort (1B R2 3.2) und die Vorauszahlung, die im Pilot gegen CFO 2B 1.5 steht.
- **Stack C passt zu Stufe 1a, nicht zu Stufe 1b** `[PM]`. Wissenssuche mit Quellenverweis ist eingebaut, Zahlung monatlich. Die Word-Ausgabe läuft aber über das Sprachmodell und ist laut Hersteller nicht wiederholgenau. Nicht gescreent, EU je Modell offen.
- **Stack A erfüllt die Pilotbedingung der CFO beim Preis** (60 € monatlich [R28]). Die monatliche Kündigung für Pro ist Annahme. Seine Stärke bleibt die Freigabe, seine Schwäche Stufe 1.
- **Der Ablageort ist für den PoC weniger kritisch als für den Dauerbetrieb** `[PM, nicht belegt]`. Pilotdaten müssen ohnehin anonymisiert und Bundesobjekte entfernt werden (BL 2B 1.5). Die 20–30 Vorgänge könnten in eine eigene Pilot-Bibliothek. Im Dauerbetrieb braucht jeder Cloud-Stack einen Weg zum lokalen Server.

**Empfehlung** `[PM]`:
1. Fokus auf zwei Kombinationen: n8n + Mistral und den Microsoft-Stack. Langdock bleibt als dritte offen, bis seine drei Punkte geklärt sind.
2. Zwei technische Tests, bevor irgendetwas gebaut wird. Zuerst für Stufe 1a (kommt laut #12 zuerst): dieselben Fragen an dieselben Dokumente, Fundstelle prüfen, in Copilot Studio und Langdock. Dann für Stufe 1b: eine Word-Vorlage mit Tabelle füllen, in Power Automate und in n8n Cloud über die drei offenen Wege. Findet sich in n8n kein Weg, fällt Stack A für Stufe 1b weg.
3. Die Firmenangaben für Stack B in Runde 3 erfragen: M365-Plan, MFA-Richtlinie, Copilot-Lizenzen, Azure-Abo. Ohne sie bleibt B eine Vermutung.
4. PoC-Werkzeug und Zielprodukt gleichsetzen, soweit es um die werkzeugabhängigen Punkte aus Abschnitt 0 geht. Wird doch auf einem anderen Werkzeug getestet, gilt der Gegenlauf mit 5–10 Testfällen als feste Bedingung.
5. Bis Punkt 2 und 3 geklärt sind, bleibt Stack A die Arbeitsvorgabe aus #9. Ein PoC auf A belegt nichts für B.

**Gegenposition:** Für die Firma wäre ein reiner Workflow vermutlich das billigste Mittel für den größten Teil der Stunden `[PM, nicht belegt]`. Für 20 der 23 Zeilen reicht ein Workflow, und die Häufigkeit der drei Agent-Fälle ist nicht bekannt. Der Agent-Baustein (S50) muss seinen Zusatznutzen im A/B-Vergleich erst zeigen ([[Agent oder Workflow je Einsatzbereich]]).

## 8 Offen
| # | Offen | Entscheidet über | Wo klären |
|---|---|---|---|
| 1 | Word-Vorlage füllen: Weg in n8n Cloud (nicht gefunden), Praxistest in Power Automate | Stack für Stufe 1b | technischer Test |
| 2 | M365-Plan, Tenant-Standort, MFA-Richtlinie für bedingten Zugriff, Copilot-Lizenzen, Azure-Abo | Stack B überhaupt | Entwurf 1B R2 3.7 in [[Fragen 1B – Fassung 1]] (26.11., ohne Tenant-Standort). **Noch nicht freigegeben:** Der Entwurf steht bei 15 + 2 Fragen, Versand bis 28.11. Vorschlag PM: 3.7 statt 3.6. Der Nutzer entscheidet |
| 3 | Ablageort der Berichte (Widerspruch #7) | F4 und Dauerbetrieb | 1B R2 3.2 |
| 4 | Extraktionsqualität an echten Labor-PDFs je Stack | F1 | PoC, 5–10 Berichte |
| 5 | n8n Pro: Kündigung für Pro, Verhalten bei „Capped“. Power Automate Premium monatlich. Laufzeit des Copilot-Credit-Pakets. Kostendach bei Pay-as-you-go | Pilot-Leitplanke, Kostendach | Anbieter (A 3.1 ist beim Preis beantwortet: 60 €) |
| 6 | Fundstelle in n8n selbst mitführen; AV-Vertrag und EU-Region bei Qdrant und Pinecone | Stufe 1a mit Stack A | technischer Test, Anbieter |
| 7 | Langdock: Abgleich nur lesend, Genauigkeit der Fundstelle, EU je Modell, Screening gegen K1–K7 | Stack C | Anbieter |
| 8 | Häufigkeit der Klärfälle (DF25) | ob F5 in Stufe 1b gebraucht wird | 1B R3 3.5 |
| 9 | Anteil unbekannter Entsorger (DF24) | ob F5 in Stufe 2 gebraucht wird | in Runde 3 nicht gefragt |
| 10 | Copilot Studio als gleichwertige Alternative im [[Entscheidungslog]] führen (Vorschlag des Screenings, ändert #9) | Stand von Stack B | Nutzer |

Siehe auch: [[Tool-Screening Impuls 2]], [[Tool-Marktscan außerhalb Impuls 2]], [[Konzept B2 – Bürozeit der PL senken]], [[Agent oder Workflow je Einsatzbereich]], [[Leitplanken für KI-Agenten]], [[Schwachstellen]], [[Problemkosten]], [[Prüfprotokoll]]
