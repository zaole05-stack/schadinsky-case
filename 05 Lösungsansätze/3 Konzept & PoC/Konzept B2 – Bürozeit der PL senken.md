---
typ: konzept
status: entwurf
stand: 2026-11-25
version: 3
tags: [konzept, b2, w1, stufenplan, poc, dauerbetrieb, tools, budget]
quelle: "Problemnetz, Problemkosten, Ursachen-Cluster, Leitplanken, Annahmen & Basiswerte, Impuls 1, Impuls 2, Volltexte Iteration 1"
quelldateien:
  - "[[99 Quellen/Case & Vorlesung/IuKWI_WS2627_Impuls1.pdf]]"
  - "[[99 Quellen/Case & Vorlesung/IuK@WI WS2627_Impuls2.pdf]]"
---

# Konzept B2 – Bürozeit der Projektleiter senken

> [!warning] Entwurf, Version 3 (25.11.2026, Projektmanager)
> Version 3 gleicht das Konzept an [[Ansatzpunkte W1]] an (Tor 1 freigegeben, [[Entscheidungslog]] #10, #11; Abgleich: [[Abgleich Konzept B2 – EB1–EB3]]). Geändert: Freigabestunde nur als Bedingung, Assistent als Teil von Stufe 1 (Nutzer 25.11.), Agent-Fälle auf S50 begrenzt, Go-Kriterien getrennt vom 30-%-Szenario, Verweise. Version 3 ist noch nicht geprüft.
>
> Version 1 erarbeitet am 25.11.2026 vom Nutzer mit dem Projektmanager (grill-me, [[Entscheidungslog]] #9). Am selben Tag vom Prüfer geprüft (3 schwere, 8 mittlere, 14 leichte Mängel, siehe [[Prüfprotokoll]]) und von den Personas GF, CFO und BL kommentiert (alle drei: „Zustimmung unter Bedingungen“, simuliert, **keine Quelle**). Version 2 setzt die Mängel um. Zwei Änderungen an früheren Entscheidungen (Abschnitt 3, Stufe 0, und Abschnitt 8, Baseline) hat der Nutzer am 25.11.2026 bestätigt.
>
> Alle Stunden sind Hochrechnungen aus [[Problemkosten]], gemessen ist nichts (CFO 1C 1.3). Tool-Preise sind Herstellerangaben (Stufe C, Impuls 2). **Phase 2 ist abgeschlossen**, was Register und Kennzeichnung betrifft: Schwachstellen-Register S01–S50 und Dokumentenfluss sind geprüft, kein schwerer Mangel offen ([[Prüfprotokoll]], Prüfung des Schwachstellen-Registers; [Issue #5](https://github.com/zaole05-stack/schadinsky-case/issues/5)). Offen ist nur, ob [[Problemkosten]] die neue Zeile S50 abdeckt. Die Problem-IDs im Konzept stammen aus dem [[Problemnetz]]; der Abgleich mit den S-Nummern des Registers steht noch aus.

## 1. Worum es geht
**B2 „PL-Zeit in Büro & Verwaltung“** ist der Rahmen, über den viele kleine Probleme auf den Kapazitätsengpass **W1** wirken. In B2 münden sieben Pfeile ([[Problemnetz]]):

| Auslöser | Was passiert | PL-h/Jahr heute | Quelle |
|---|---|---|---|
| B1 | Bericht entsteht durch Abschreiben (gut 1 Arbeitstag je Standardbericht, 70 % Regelarbeit) | 2.000–4.000 | BL 1B 1.2, BL 1A 1.2; Menge Ann.2 |
| B3a | Berichtsfehler: Probennummern, Copy-and-paste, Einheiten; 1–3 h je Korrekturschleife | 294–662 | BL 1A 1.4, BL 1C 1.3; Anteil Ann.15 |
| B3b + E1 | fehlende Parameter im Laborauftrag, Behörden-Pingpong | 294–828 | BL 1A 1.4, BL 1C 1.3; Anteil Ann.16 |
| B5 | Entsorger-Angebote von Hand (12 h für 8 Fraktionen) | 360–750 | BL 1B 1.8b; Menge Ann.3 |
| B7 | Ausschreibungen (2–3 Tage je Angebot, 25–30 % Zuschlag) | 160–960 | GF 1B 1.2c; Menge Ann.9 |
| B9 | Telefonate, Missverständnisse ausräumen | nicht beziffert | GF 1C 1.2 |

Dazu kommt die **Freigabe** (A3-Freigabe, 250–750 h, Ann.17). Sie muss mit beschleunigt werden, sonst wandert der Engpass nur weiter. Ihre Stunden zählen für W1 **nur als Bedingung**: Für Freigabe- und Rückfragestunden gibt es keinen belegten Pfeil zu B2, und BL ist kein Projektleiter (GF 1B 1.8a, BL 2B 1.4). Ob die CFO seine Stunden anrechnet, ist offen ([[Ansatzpunkte W1]]). Eine Prüfzeit, die gleich bleibt, kürzt sich in der Rechnung heraus (Gesamtzeit vorher minus nachher).

**Ganz abschaffen lässt sich B2 nicht.** Bewertung, Beurteilung und Freigabe gehören zur Leistung (BL 1A 1.2: 30 % „Kopf“; GF 1A 1.2). A1 Fachkräftemangel bleibt als Rest-Blocker für jede Lösung (GF 1B 1.2a). B7 ist in [[Ansatzpunkte W1]] nicht gewählt, B9 gilt dort als nicht beeinflussbar (Erklären gehört zur Leistung). Sie stehen hier nur als spätere Kleinmaßnahmen.

## 2. Ziel und Maßstab
| Größe | Wert | Quelle |
|---|---|---|
| **Gesamtziel** | Bürozeit um **ein Viertel** senken = **1.472–2.070 PL-h/Jahr** | GF 1C 1.1, [[Problemkosten]] Blatt B2 |
| **Zustimmungsschwelle GF für Stufe 1** | Standardbericht „heute einen Arbeitstag und danach einen halben“ = 50 % | GF 2B 1.2 |
| Go-Kriterien für den Dauerbetrieb (zwei eigenständige Werte) | ≥ 30 % gemessene Nettoersparnis im Pilotprozess inkl. Prüfzeit **und** ≥ 400 PL-h/Jahr. Die CFO nennt sie für den Dauerbetrieb; dass wir sie **je Stufe** anwenden, ist unsere Deutung. Die 30 % in den Tabellen unten sind nur ein Vergleichsszenario | CFO 2B 1.5, CFO 1A 1.4 |
| Wirtschaftlich | Payback ≤ 12 Monate (Grenze 18), laufende Kosten ab Monat 1 gedeckt | CFO 1A 1.1, CFO 2B 1.4 |
| Prüfstein für W1 | Startzeit neuer Aufträge: heute frühestens nach sechs Wochen, der Kunde will nach drei | GF 1C 1.3 |

**Wohin die Zeit geht:** Im Business Case zählen frei gewordene Stunden nur, wenn sie **nachweislich in zusätzlichen Aufträgen** landen (CFO 1A 1.4, CFO 2B 1.5). Mehr Zeit auf der Baustelle (GF 1B 1.2a) ist ein **Soft Benefit** (Impuls 1, Leitsatz 4) und steht nicht in der Rechnung. Für die PL heißt das: weniger Abtippen, mehr Facharbeit, nicht weniger Arbeit insgesamt.

## 3. Aufbau: Stufenplan auf einer Plattform
Der GF will „lieber drei kleine Schritte, die funktionieren, als ein großer Wurf“ (GF 2B 1.5) und nur ein internes Projekt zur Zeit (GF 1B 1.6a). Deshalb: **eine** technische Basis, darauf **nacheinander** Stufen, nach jeder Stufe Go/No-Go.

Jeder Auslöser bekommt das **billigste Mittel, das reicht**. Entscheidungsbaum aus Impuls 2 (Folie 6): Steht der Lösungsweg fest, reicht ein Workflow oder eine Maßnahme ohne KI. Ein Agent nur dort, wo der Weg offen ist.

| Stufe | Auslöser | Mittel | Agent-Anteil |
|---|---|---|---|
| **1 Bericht** (= PoC, K1) mit Vorarbeit, **Wissensspeicher und Assistent** | B1, B3a, B10; C3 (Vorschriften-Recherche); A3-Freigabe nur als Bedingung | Workflow + **Agent für Klärfälle** (S50) + Assistent mit Quellenangabe (RAG) | schmal, Häufigkeit offen (1B R3 3.5) |
| **2 Abfallmanagement** mit Vorarbeit | B5, B3b + E1, B6, B11 | **Agent** für Entsorger-Korrespondenz, Workflows für Fristen und Mengen | beleggestützt (S10), Häufigkeit offen |
| **3 Erweiterungen** | B9, B7 | Kleinmaßnahmen ohne KI | keiner |
| **4 bauAV-Anbindung** | C5 (Ursache unter B1) | Schnittstelle | keiner |

**Warum der Bericht im PoC und der Assistent in Stufe 1:** Der GF nennt zwei Reihenfolgen. Nach Hebel stehen die Schadstoffberichte auf Rang 1, der PoC soll ein Ausschnitt aus einem Bereich sein (GF 2B 1.1). Als Zwischenziele nennt er zuerst einen internen Assistenten (Recherche mit Quellenangabe, Textbausteine, E-Mail-Entwürfe), dann den Berichtsentwurf (GF 2B 1.5). Beides stammt aus derselben Iteration und beantwortet verschiedene Fragen. **Entscheidung (Nutzer, 25.11.2026):** Der Assistent kommt zuerst, aber **als Teil von Stufe 1**, nicht als eigenes Projekt davor. Er nutzt denselben Wissensspeicher wie die Textbausteine des Berichts. Der PoC prüft den Bericht (K1, [[Entscheidungslog]] #6), weil nur er eine Zahlenbasis hat und weil ein reiner Assistent Frage und Antwort ist (RAG), kein Agent ([[KI-Agent vs. Chatbot vs. Workflow]]). Ein internes Projekt zur Zeit (GF 1B 1.6a) bleibt gewahrt. Danach folgt der GF-Reihenfolge (GF 2B 1.5): Abfallmanagement, dann bauAV.

> [!important] Änderung gegenüber Version 1: keine parallele Stufe 0
> Version 1 sah vier Sofortmaßnahmen ohne KI **neben** Stufe 1 vor (Entscheidung des Nutzers). Prüfer und GF-Persona halten das für einen Verstoß gegen „ein internes Projekt zur Zeit“ (GF 1B 1.6a). Die Begründung „kein IT-Projekt“ ist nicht belegt, und Blanco wäre im Pilot und zugleich bei den Checklisten gebunden (GF 2B 1.4a). **Deshalb, vom Nutzer am 25.11.2026 bestätigt:** Die zwei Checklisten werden **Vorarbeit** der Stufe, zu der sie gehören. Kunden-Merkblatt und Ausschreibungs-Bibliothek kommen in Stufe 3.

### Stufe 1: Bericht (PoC)
**Vorarbeit, abgeschlossen vor der Baseline:** eine **schriftliche Prüf-Checkliste** (B10). Heute gibt es sie „nur im Kopf und als halb gepflegte Word-Datei“ (BL 2B 1.4). Sie ist die Regelgrundlage der Ampel. Weil sie vor der Baseline fertig ist, misst der Pilot nur die Wirkung der Lösung. Dazu kommt eine einzige gepflegte Grenzwerttabelle mit Datum, das im Bericht steht (BL 1A 1.3). Aufwand rund 2–3 Tage BL `[Annahme]`.

**Ablauf:**
1. **Daten holen (Workflow):** mobiplan-Export, Labor-PDF, Grenzwert-Excel. Zwei Labore *könnten* Excel oder CSV liefern, das wird bisher nicht genutzt (BL 1A 1.3). Ein Umstieg dort spart Extraktion.
2. **Regelprüfungen (Workflow):** Probennummer, Raum und Plan über alle drei Quellen; Grenzwerte, Einheiten (mg/kg gegen Massenprozent), Alter der Analysen, Vollständigkeit von Fotos und Plänen. Laut Blanco „könnte eine automatische Vorprüfung“ das „locker abfangen“ (BL 1A 1.4, BL 2B 1.4). **Ampel regelbasiert, im Zweifel rot.**
3. **Klärfälle (Agent):** Nur hier ist der Lösungsweg offen. Der Agent wählt seine Schritte selbst, der PL entscheidet:
   - **Widersprüchliche Werte oder fehlende Unterlagen** (S50, beleggestützte Hypothese; die Handlungsoptionen nennt BL für Entsorgungsnachweise, die Übertragung auf den Bericht ist abgeleitet): in Altgutachten, Plänen und mobiplan-Notizen nach einer Erklärung suchen, eine Verwechslung prüfen und dem PL die Handlungswege mit Belegen vorlegen: beim Labor nachfragen, Rückstellprobe nachanalysieren, mit dem ungünstigsten Wert rechnen, Materialien trennen (BL 2B 1.3). Eine Rückfrage an das Labor geht nur nach Freigabe raus.
   - **Nicht als Agent geführt:** Ein unbekanntes Laborlayout zu lesen ist im Register ein **Workflow** (S01, bekannte und endliche Layouts). Als Agent-Fall trägt es nur, wenn neue Labore häufig sind (1B R3 3.4).
3a. **Assistent (RAG):** Vorschriften-Recherche mit Quellenangabe (heute: „Jeder sucht für sich“, GF 2B 1.8 Nr. 5; „eine echte Schnitzeljagd“, GF 1C 1.2 Nr. 6) und Textbausteine (GF 2B 1.5 Nr. 1). Dass die Bausteine aus Altgutachten kommen, ist **unsere Ableitung**. Risiko: Copy-and-paste aus alten Berichten ist heute selbst eine Fehlerquelle (zweimal „Turnhalle“ im Kita-Gutachten, BL 1A 1.4). Deshalb prüft der Assistent, ob ein Baustein zum Objekt passt, und markiert übernommene Stellen. Grundlage ist derselbe Wissensspeicher wie im Bericht.

**Reihenfolge in Stufe 1** (Entscheidung Nutzer 25.11.: Assistent zuerst):
- **1a Wissensspeicher und Assistent:** Gutachten, Vorlagen, Prüfregeln und Vollzugshilfen im Speicher, Recherche mit Quellenangabe. Go für 1b, wenn die Quellenangaben in einer Stichprobe stimmen und die PL den Assistenten nutzen `[Vorschlag]`. **Keine Stunden angerechnet**: Die Recherchezeit ist nie genannt worden.
- **1b Bericht (PoC, K1):** Workflow, Klärfälle, Entwurf, Freigabe wie oben. Nur 1b wird gegen die Go-Kriterien der CFO gemessen.
- Beide laufen im **selben** Pilot, mit denselben Beteiligten und demselben Rahmen (≤ 10 T€ extern, ≤ 1 Tag pro Woche, GF 2B 1.4a, CFO 1A 1.1). Ob das als **ein** internes Projekt gilt (GF 1B 1.6a), ist offen (Abschnitt 9). Aufwand für 1a: Befüllen und Pflege des Speichers, **nicht beziffert** `[Annahme: in den Einführungskosten unten nicht enthalten]`.
4. **Entwurf** in der **eigenen Word-Vorlage**, jeder Wert mit Quelle verknüpft (BL 1A 1.5).
5. **Freigabe:** Der PL schreibt die Bewertung, der Prüfer gibt frei (BL 2B 1.4). Nichts geht ungeprüft an Kunden oder Behörden (GF 2B 1.4a).

> [!question] Ehrliche Einordnung des Agent-Anteils
> Der größte Teil von Stufe 1 ist Workflow, und das ist nach Impuls 2 richtig so. Der Agent wird gebraucht, wenn Klärfälle häufig sind. **Wie oft sie vorkommen, wissen wir nicht** (Fragen 1B R3 3.4 und 3.5). Sind sie selten, ist Stufe 1 ein Workflow mit KI-Extraktion. Dann liegt der eigentliche Agent-Fall in Stufe 2. Das müssen wir in TP 1 offen sagen.

**Regeln für die Freigabe** (gegen den Stau beim Prüfen):
- **Grün gilt nur für den Datenteil.** Bewertung, Handlungsempfehlung, Repräsentativität und Grenzfälle wie Spiegeleinträge sind „Kopf“ und werden immer ganz gelesen (BL 1A 1.2).
- **Immer rot:** widersprüchliche Parallelproben und Grenzfälle der Einstufung `[Deutung aus BL 1A 1.2, BL 2B 1.5]`. Grenzwertzeilen werden immer geprüft, weil ein falscher Grenzwert „mehr als jede Ersparnis“ kostet (GF 1A 1.4).
- **Im Pilot:** grüne Werte stichprobenartig gegenprüfen `[Vorschlag]`.
- Der Prüfer schaut sonst gezielt auf Rot und Gelb. Jeder Wert führt per Klick zur Quelle.
- **Fester zweiter Prüfer** neben Blanco. Das Vier-Augen-Prinzip erlaubt „ich oder ein erfahrener Kollege“ (BL 2B 1.4), und ein Ausfall von Blanco staut heute die Freigaben (BL 1B 1.7a). Vorschlag: Blanco schlägt vor, der GF bestätigt.

Autonomie: Level 2 „Assistant“ (Impuls 2, Folie 9).

**Wirkung** ([[Ansatzpunkte W1]], EB1):
- **600–1.399 h bei 30 %** (250–500 Berichte, inkl. B3a, ohne Freigabe). Mit der Freigabestunde als Bedingung: 675–1.624 h ([[Problemkosten]] 4a).
- Beim Planwert 51,25 % (Annahme L3), der nur auf B1 gilt, weil der Prüfanteil schon abgezogen ist: **1.025–2.050 h** ([[Problemkosten]] 4b).
- Bindende Berichtsmenge siehe Abschnitt 6: **242–360 Berichte** (mit Freigabestunde 215–320), nicht 167.

### Stufe 2: Abfallmanagement
**Vorarbeit:** eine **Pflichtfeld-Checkliste für den Laborauftrag** (B3b), damit nichts fehlt, was erst beim Entsorger auffällt (BL 1A 1.4). **Grenze:** Viele zusätzliche Parameter verlangt erst die Genehmigung der jeweiligen Anlage (BL 1B 1.1d). Die Checkliste fängt das nur zum Teil ab.

Der klarste Agent-Fall im Case ([[Bewertungsmatrix]]): E-Mails, uneinheitliche Angebote, Nachforderungen mit mehreren Handlungswegen (BL 2B 1.3).
- **Agent:** Anfragen mit Abfallschlüssel, Menge und Analysen vorbereiten und nach Freigabe versenden, Absagen und Nachfragen verfolgen, den Preisspiegel füllen (B5; 5–8 Anfragen je Fraktion, BL 1B 1.3).
- **Workflow:** Fristenwarnung für Analysen, die bald ein Jahr alt werden (B6; ein Schadensfall im letzten Jahr, BL 1B 1.6a), Mengenabgleich der Begleitscheine (B11), Vorprüfung des Nachweises vor der SBB (E1).
- **Bleibt beim Menschen:** Entsorgungsweg, Einstufung, AVV-Schlüssel in Grenzfällen, Vergabeempfehlung, Preise, Signatur im eANV, jede Behördenkommunikation (GF 2B 1.3, BL 1A 1.2). „Entscheiden tut der Bauherr“ (BL 1B 1.3).

**Wirkung:** 319–647 h bei 30 % (alter Cluster Entsorgung, [[Problemkosten]] 4a). Davon B5 allein 108–225 h, der Rest ist Nachweis-Vorprüfung mit vorläufigen Zahlen ([[Ansatzpunkte W1]] Abschnitt 6). Für die Go-Kriterien zählt die gemessene Ersparnis. Mit Nachweis-Vorprüfung wären 400 h bei 1.063–2.157 Prozessstunden mit 19–38 % erreichbar `[E: 400 ÷ (647/0,3) bis 400 ÷ (319/0,3)]`. **B5 allein** (360–750 Prozessstunden) bräuchte 53–111 % Ersparnis, also praktisch nicht erreichbar `[E: 400 ÷ 750 bis 400 ÷ 360]`. **Als eigenes Projekt trägt sich die Entsorgung nicht:** K2 erreicht in Fall A keinen Payback, in Fall B 16,5 Monate ([[Annahmen & Basiswerte]] §4). Stufe 2 bekommt deshalb nur ein Go, wenn eine eigene Rechnung auf der schon bezahlten Plattform aufgeht.

### Stufe 3: Erweiterungen
- **Kunden-Merkblatt und Auftrags-Checkliste** (B9, Rest des Blocks FB): erklärt Ablauf und Zweck, fragt Baujahr, Pläne, Vollmacht und Zugang vorher ab (BL 1C 1.3).
- **Ausschreibungs-Bibliothek** (B7). Referenzen und Nachweise sind Arbeit der Verwaltung (CFO 1A 1.2, B8), nicht PL-Zeit. Der GF beteiligt sich nur gezielt an Ausschreibungen (GF 1B 1.2c). Niedrige Priorität.

### Stufe 4: bauAV-Anbindung
Erst nach den Piloten, weil im Pilot nicht in bauAV eingegriffen wird (GF 2B 1.4a). Behebt Medienbrüche an der Quelle (C5). Nicht beziffert.

## 4. Reicht das für das Viertel?
Eine Summe über die Stufen ist nicht zulässig: Die Cluster überschneiden sich (Regelaufwand der Nachweise gegen B3b + E1), und ihre Obergrenzen gelten nicht gleichzeitig ([[Problemkosten]] 4a). Deshalb wird jede Stufe einzeln gegen das Ziel gestellt.

| Stufe | bei 30 % | Anteil am Ziel (1.472–2.070 h) |
|---|---|---|
| 1 Bericht | 600–1.399 h (mit Freigabestunde 675–1.624 h) | 29–95 % (33–110 %) |
| 1 Bericht, Planwert 51,25 % auf B1 | 1.025–2.050 h | 50–139 % |
| 2 Abfallmanagement (alter Cluster, mit Nachweis-Vorprüfung, vorläufig) | 319–647 h | 15–44 % |
| davon nur B5 (EB3) | 108–225 h | 5–15 % |

**Aussage für die Entscheidungsvorlage:** Stufe 1 allein erreicht das Viertel bei 30 % nicht, mit Freigabestunde nur im oberen Bereich. Mit Stufe 2 ist es nur möglich, wenn die Nachweis-Vorprüfung (B3b, E1, B6, B11) mitzählt; deren Zahlen sind vorläufig ([[Ansatzpunkte W1]] Abschnitt 6). B5 allein reicht nicht. **Gesichert ist es nicht, und belegen lässt es sich erst mit der Baseline** (Abschnitt 8). Es hängt an der Berichtsmenge, an der Ersparnis im Pilot und daran, ob die Prüfzeit wirklich sinkt.

## 5. Werkzeuge
| Baustein (Impuls 2, Folien 11–15) | Wahl | Begründung |
|---|---|---|
| Orchestrierung | **n8n Cloud** | Low-Code, Einstieg in Stunden bis Tagen; Freigabe-Knoten für Menschen; MCP; laut Folie 20 € (Starter) bis 50 € (Pro) pro Monat bei jährlicher Zahlung, abgerechnet je Workflow-Ausführung (Impuls 2, Folie 33). Kein eigener Betrieb nötig, denn es gibt „keinen eigenen IT-Mann“ (GF 1A 1.3). **EU-Hosting, AV-Vertrag und Preis in € prüfen** |
| A Modell | **EU-gehostetes Sprachmodell über API** | EU-Server, AV-Vertrag, kein Training mit den Daten (CFO 2B 1.3b). Das Kostendach muss **der Anbieter technisch durchsetzen**, eine Warnmail reicht nicht: „Nutzungsabhängige Preise ohne Obergrenze unterschreibe ich nicht“ (CFO 1C 1.1). Auswahl: [Issue #6](https://github.com/zaole05-stack/schadinsky-case/issues/6) |
| B Werkzeuge | mobiplan-Export, Labor-PDF/CSV, Grenzwert-Excel, Word-Vorlage, Outlook (nur Projektpostfächer `[Vorschlag]`) | nur lesend; schreiben erst nach Freigabe (CFO 2B 1.3a). DATEV dauerhaft tabu (CFO 2B 1.3a), bauAV im Pilot tabu (GF 2B 1.4a) |
| C Gedächtnis | **Microsoft 365** (SharePoint/OneDrive) für Altgutachten, Textbausteine, Prüfregeln, Vollzugshilfen (Wissensspeicher für Assistent und Bericht) | schon im Einsatz (GF 1A 1.3), kein weiteres Werkzeug. Ablageort noch widersprüchlich (1B R2 3.2). Pflege: Vollzugshilfen und Grenzwerte mit Datum, veraltete Stände raus (Risiko veralteter Grenzwerte, BL 1B 1.7b); Pflege durch den KI-Paten |
| D Leitplanken | in n8n | höchstens sechs Durchläufe je Vorgang, Budgetlimit, Schreibrechte erst nach Freigabe, Schutz vor Prompt Injection aus PDFs und E-Mails, Meldung bei Vorgängen ohne Ergebnis (Impuls 2, Folie 15). Pilotdaten anonymisiert, Bundesobjekte komplett raus (BL 2B 1.5) |

Architektur: **eine Plattform, je Stufe ein Agent mit mehreren Werkzeugen** (Cascading Functionality), kein Multi-Agent-System (Impuls 2, Folie 38). Wer die n8n-Abläufe baut und pflegt, ist offen: im Pilot extern (aus den 10 T€), danach externe Betreuung (≤ 3 T€/Jahr) und KI-Pate. Frage GF 1B 3.4.

## 6. Budget und Payback
### Laufende Kosten: ein Kostendach für das ganze Programm
| Posten | CFO-Grenze | Plan `[Annahme]` |
|---|---|---|
| Lizenzen und API | ≤ 1.000 €/Monat (CFO 1C 1.1) | **≤ 600 €/Monat** (n8n ≤ 50, Modell ≤ 500, Rest Puffer) = 7,2 T€/Jahr |
| Externe Betreuung | ≤ 3 T€/Jahr (CFO 2B 1.4) | 3 T€ |
| Interne Kontrolle | ~5 T€/Jahr (CFO 2B 1.4) | 5 T€ |
| Schulung, Weiterentwicklung | ≤ 5 T€/Jahr (CFO 2B 1.4) | 5 T€ |
| **Gesamt** | 20–30 T€/Jahr, nur wenn der Pilot den Nutzen belegt (CFO 2B 1.4) | **20,2 T€/Jahr** |

- **Spielraum, kein freies Budget:** Unter den Obergrenzen bleiben rund 400 €/Monat Lizenzen und bis zu ~10 T€/Jahr. Das ist **kein freigegebenes Geld**. Ob es für Lösungen zu W2 und W3 genutzt wird, entscheidet die CFO.
- **Mengengerüst Modell:** 500 €/Monat bei 250 Berichten/Jahr sind rund 24 € je Bericht `[E aus Ann.2]`. Die tatsächlichen Kosten je Vorgang sind offen (Issue #6).

### Einführung: je Pilot eine eigene Freigabe
- Die CFO nennt ≤ 10 T€ extern für **einen** Pilot (CFO 1A 1.1). Das gilt für Stufe 1. Stufe 2 braucht ein eigenes Go mit eigener Rechnung. Das Kostendach oben betrifft nur die laufenden Kosten.
- **Lizenzen im Pilot zählen zu den 10 T€:** 1.800 € bei 3 Monaten, 3.600 € bei 6 Monaten.
- **Interne Pilotzeit:** In [[Annahmen & Basiswerte]] stecken 12.480–18.720 € interne Zeit (Fall B / Fall A; die CFO rechnet mit 1 PL-Tag pro Woche, CFO 1A 1.1). Nennt der GF bis zu drei Beteiligte mit je einem Tag pro Woche (GF 2B 1.4a), sind es bei 6 Monaten 37.440 € `[E: 3 × 26 Wochen × 8 h × 60 €/h]`. Widerspruch, geklärt durch Frage GF 1B 3.2.
- Vorarbeit Prüf-Checkliste: 2–3 Tage BL = 960–1.440 € intern `[E aus Annahme]`.

### Payback Stufe 1
Formel aus [[Annahmen & Basiswerte]] §0: nötige Stunden = (L + I × 12/Monate) ÷ Wert je Stunde. Je Standardbericht werden bei 30 % **2,4 h** frei (30 % von 8 h). Mit der Freigabestunde als Bedingung sind es 2,7 h ([[Problemkosten]] 4a).

| Fall | Wert/h | L laufend | I Einführung | Payback ≤ 12 Monate | ≤ 18 Monate |
|---|---|---|---|---|---|
| **Fall A** (CFO ungünstig) | 68 € | 30.000 € | 28.720 € | 864 h = **360 Berichte** (320) | 723 h = **302 Berichte** (268) |
| **Planfall** (eigene Kosten, ungünstiger Satz) | 68 € | 20.200 € | 28.720 € | 719 h = **300 Berichte** (267) | 579 h = **242 Berichte** (215) |
| **Fall B** (günstig) | 76 € | 20.000 € | 22.480 € | 559 h = **233 Berichte** (208) | 460 h = **192 Berichte** (171) |
| Kostensicht (Planfall) | 60 € | 20.200 € | 28.720 € | 815 h = 340 Berichte (302) | 656 h = 274 Berichte (243) |

In Klammern: mit Freigabestunde (2,7 h je Bericht). Gerundet wird auf (nötige Mindestmenge).

**Lesart** (Stufe 1 bringt 600 h bei 250 Berichten, 1.200–1.399 h bei 500; ohne Freigabestunde):
- Bei **250 Berichten** hält nur Fall B beide Grenzen. Der Planfall hält 18 Monate, aber nicht 12. **Fall A verfehlt auch die absolute Grenze von 18 Monaten.**
- Ab **rund 360 Berichten** hält Stufe 1 in jedem Fall 12 Monate (mit Freigabestunde ab 320).
- Bei 3 Beteiligten im Pilot (I ≈ 47 T€) braucht der Planfall für 12 Monate 995 h, also rund 415 Berichte (mit Freigabestunde 369).
- Payback netto ab Start des Dauerbetriebs (Definition offen, L8, Frage 1B R2 3.5). Der Wert 68 €/h gilt nur für Stunden in zusätzlichen Aufträgen (CFO 1A 1.4).

**Folge:** Die Berichtsmenge (1B R2 3.1) entscheidet über Go oder No-Go. Hält der ungünstige Fall die 18 Monate nicht, wird das ein schriftliches Abbruchkriterium.

## 7. Wünsche der Beteiligten
| Wer | Wunsch | Wie das Konzept ihn erfüllt |
|---|---|---|
| BL | Jeder Wert mit Quelle, Ampel, „Prüfen deutlich schneller als Schreiben“, eigene Word-Vorlage, Lernen aus Korrekturen (BL 1A 1.5) | Stufe 1 Schritte 2–4, Freigaberegeln, Abschnitt 8 |
| BL | Seine Zeit ist knapp, heute rund 10 Rückfragen am Tag (BL 1B 1.7b) | Seine Zeit und die des zweiten Prüfers stehen als interne Pilotkosten in der Rechnung, nicht „neben dem Tagesgeschäft“ |
| PL | Werkzeug muss „wirklich Arbeit abnehmen“, erfahrene PL haben „ihre bewährten Vorlagen“ (GF 1B 1.7b); „wenn die Leute nicht mitziehen, ist das Ding tot“ (GF 2B 1.4b) | Ihre Vorlagen und Textbausteine sind die Grundlage. Ein skeptischer erfahrener PL im Pilotteam (Blanco + 1–2, GF 2B 1.4a) |
| PL | keine Kontrolle, keine Mehrbelastung (Vorlesungsbeispiel, Impuls 1, nicht aus dem Case) | Messung nur zusammengefasst, nie je Person, kein dauerhaftes Eintippen |
| GF | stufenweise, ein Projekt zur Zeit, Haftung beim Menschen, kein IT-Mitarbeiter, ehrliche Aussage (GF 2B 1.5, GF 1B 1.6a, GF 1A 1.2, GF 1A 1.3) | Stufenplan ohne Parallelprojekt, Freigabe am Ausgang, n8n Cloud, Abschnitt 4 |
| GF | Datenschutzberater und Prüfung der Verträge öffentlicher AG vor dem Einsatz (GF 2B 1.4b) | Voraussetzung vor echten Daten (Abschnitt 9) |
| CFO | Kostendach, monatlich kündbar, keine Vorauszahlung, EU-Server, AV-Vertrag, Baseline (CFO 1C 1.1, CFO 2B 1.5, CFO 2B 1.3b, CFO 1A 1.4) | Abschnitte 5, 6 und 8 |

## 8. Messen und Optimieren
**Baseline für B2 als Ganzes:** Drei, vier PL schreiben **vier Wochen lang ihre Zeiten je Arbeitsschritt** auf. Das ist der Vorschlag der CFO selbst (CFO 1C 1.3, CFO 2B 1.2). Ohne Baseline gibt sie „keine Empfehlung für den Dauerbetrieb“ (CFO 2B 1.2). Ausgewertet wird nur zusammengefasst, nie je Person. Erst damit wird das Viertel messbar.

> [!important] Änderung gegenüber Version 1
> Der Nutzer hatte „nur Pilotvorgänge“ gewählt. Prüfer (M8) und CFO zeigen: Damit lässt sich das Viertel der Bürozeit nicht messen. Die vierwöchige Aufschreibung bleibt freiwillig, zeitlich begrenzt und anonym, ist also keine allgemeine Zeiterfassung. **Vom Nutzer am 25.11.2026 bestätigt.** Die App für die gesetzliche Arbeitszeiterfassung (GF 2B 1.8) erfasst keine Arbeitsschritte `[Deutung]`.

**Baseline je Stufe:**
- Stufe 1a: **Recherchezeit** als eigene Kategorie in der vierwöchigen Aufschreibung (je PL und Woche), damit der Assistent später gemessen werden kann.
- Stufe 1b: **mindestens 20 Standardberichte**, vorher und nachher, je Vorgang pseudonymisiert, mit Prüfzeit, Korrekturschleifen und Nacharbeitsquote (CFO 1A 1.4, CFO 2B 1.5).
- Testdaten: 15–20 vollständige Standardberichte plus unvollständige und widersprüchliche Fälle, zusammen „die 20 bis 30 Vorgänge, die Frau von Alexingen für die Messung haben möchte“ (BL 2B 1.5). Für Stufe 1 zählen nur die Berichtsfälle.
- Zeitbedarf: 3–4 von 9 PL schreiben rund 7–19 Standardberichte im Monat `[E aus Ann.2]`. 20 Berichte brauchen also 1–3 Monate. Das muss in den Zeitplan.

**Nachweis der Kapazitätssicht** (sonst rechnet die CFO nur die Kostensicht, CFO 1A 1.4):
- abgelehnte Anfragen und Abwehrangebote vorher und nachher. Erst muss Widerspruch #5 geklärt sein (1B R2 3.4).
- Startzeit neuer Aufträge, vorher und nachher.

**Optimieren:**
- n8n protokolliert jede Korrektur des Prüfers.
- Ein benannter **KI-Pate** übernimmt die Korrekturen **monatlich** in Textbausteine, Prüfregeln und Ampel. Änderungen an Grenzwerten gehen **sofort** ein. Kein Modelltraining (CFO 2B 1.3b).
- Kosten: aus dem Posten „interne Kontrolle“ (~5 T€). Ob die CFO damit Pflegezeit oder Prüfzeit meint, ist offen (Lücke L9).
- Wer KI-Pate wird, fragt Runde 3 (GF 1B 3.5). In kleinen Unternehmen übernimmt eine bestehende Rolle diese Aufgabe (Impuls 1, Folie 32). Der GF scheidet aus, „der Laden soll nicht an mir hängen“ (GF 1B 1.5a), und Blanco ist schon der Engpass bei den Freigaben.

**Kennzahlen (monatlich):**
| Kennzahl | Ziel | Ausgangswert |
|---|---|---|
| Bearbeitungszeit je Standardbericht inkl. Prüfung | −50 % (GF 2B 1.2), mindestens −30 % | Baseline |
| Prüfzeit und Liegezeit vor der Freigabe | sinken | 1B R3 3.1, Baseline |
| Nacharbeitsquote, Korrekturen je Bericht | steigen nicht (CFO 2B 1.5) | 1B R3 3.2, Baseline |
| Anteil rote und gelbe Stellen | sinkt über die Monate | erster Pilotmonat |
| SBB-Nachforderungen (Stufe 2) | unter jedem 5. Nachweis | BL 1B 1.8a |
| Kosten je Monat | ≤ 600 € | – |
| Startzeit neuer Aufträge | Richtung drei Wochen (GF 1C 1.3) | sechs Wochen; Rest-Blocker wie Terminfindung beachten ([[Ansatzpunkte W1]]) |

## 9. Voraussetzungen und offene Punkte
**Vor echten Daten** (CFO 2B 1.3b, CFO 2B 1.5, GF 2B 1.4b, BL 2B 1.5):
- AV-Verträge mit n8n und dem Modellanbieter: EU-Standort, Subunternehmer, kein Training, Löschung nach Kündigung, monatlich kündbar, Preise in €
- Datenschutzberater eingebunden
- Drittverarbeitung in den Rahmenverträgen öffentlicher AG geklärt
- Testdaten anonymisiert, Bundesobjekte raus, Freigabe durch GF und CFO
- Erfolgs- und Abbruchkriterien schriftlich (GF 2B 1.4a)

| # | Offen | Wirkung | Wo geklärt |
|---|---|---|---|
| 1 | Standardberichte pro Jahr (242–360 nötig für den Payback, mit Freigabestunde 215–320) | Go/No-Go Stufe 1 | 1B R2 3.1 |
| 2 | Drittverarbeitung in Rahmenverträgen | nutzbare Berichtsmenge | 1B R2 3.3 |
| 3 | Prüfdauer, Nacharbeitsquote | Freigabe-Engpass, Ausgangswerte | 1B R3 3.1, 1B R3 3.2 |
| 4 | Zahl der Labore, Häufigkeit der Klärfälle | **Agent-Anteil von Stufe 1** | 1B R3 3.4, 1B R3 3.5 |
| 5 | Pilotlaufzeit, interne Pilottage, Abbruchkriterien | Einführungskosten, Payback | 1B 3.1, 1B 3.2, 1B 3.3 |
| 6 | Payback-Definition | Rechnung | 1B R2 3.5 (L8) |
| 7 | abgelehnte Anfragen (Widerspruch #5) | Kapazitätssicht | 1B R2 3.4 |
| 8 | EU-Modell und n8n: Anbieter, Preis, durchgesetztes Kostendach | Budget | [Issue #6](https://github.com/zaole05-stack/schadinsky-case/issues/6) |
| 9 | IT-Betreuung, KI-Pate | Dauerbetrieb | 1B 3.4, 1B 3.5 |
| 10 | Ablageort Gutachten und Vorlagen | Gedächtnis | 1B R2 3.2 |
| 11 | Anlagenspezifische Parameter für die Checkliste Laborauftrag | Vorarbeit Stufe 2 | `recherche` |
| 12 | Gelten Assistent (1a) und Bericht (1b) im selben Pilot als **ein** internes Projekt? Aufwand für Befüllen und Pflege des Speichers | Rahmen und Einführungskosten Stufe 1 | GF, CFO |
| 13 | Recherchezeit je PL und Woche | Messbarkeit 1a | Baseline (vier Wochen) |

Siehe auch: [[Ansatzpunkte W1]], [[Abgleich Konzept B2 – EB1–EB3]], [[Leitplanken für KI-Agenten]], [[Bewertungsmatrix]], [[Ursachen-Cluster]], [[Problemkosten]], [[Annahmen & Basiswerte]], [[Impuls 1 – Analyse & Ansatzpunkte]], [[Impuls 2 – KI-Agents (Bausteine & Tools)]], [[KI-Agent vs. Chatbot vs. Workflow]], [[Prüfprotokoll]]
