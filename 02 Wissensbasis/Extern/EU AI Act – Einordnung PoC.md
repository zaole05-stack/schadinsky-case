---
typ: recherche
tags: [recherche, governance, ai-act, recht, dauerbetrieb, poc]
stand: 2026-12-05
abrufdatum: 2026-12-05
bezug: "Auftragsschritt 4 (Eckpunkte Dauerbetrieb), Bericht Kapitel Governance"
---

# EU AI Act – Einordnung des PoC (Laborwerte-Workflow)

**Keine Rechtsberatung.** Einordnung mit Belegen aus dem Gesetzestext und amtlichen Quellen. Offene Punkte sind markiert. Alle Abrufe am 05.12.2026.

**Szenario (wie vom PM beschrieben):** n8n-Workflow liest Laborberichte (PDF) mit einem LLM (Mistral oder Claude über API), vergleicht Werte mit einer Grenzwerttabelle, erzeugt einen Word-Entwurf mit Ampel. PL prüft und gibt frei, Fachkoordinator prüft zusätzlich. Keine Entscheidungen über Personen.

**Geltende Fassung:** Verordnung (EU) 2024/1689, geändert durch die **Digital-Omnibus-Verordnung zur KI, Verordnung (EU) 2026/1744** vom 08.07.2026, ABl. L vom 24.07.2026, in Kraft seit 27.07.2026 (dritter Tag nach Veröffentlichung, Art. 4 der ÄnderungsVO).

## Quellen

| Kürzel | Quelle | Stufe |
|---|---|---|
| [KI-VO] | Verordnung (EU) 2024/1689 (KI-Verordnung), ABl. L vom 12.07.2024, https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R1689 | A (Gesetz) |
| [Omnibus] | Verordnung (EU) 2026/1744 (Digital-Omnibus-Verordnung zur KI), ABl. L 2026/1744 vom 24.07.2026, https://eur-lex.europa.eu/eli/reg/2026/1744/oj/deu | A (Gesetz) |
| [KOM-HR] | EU-Kommission, „Guidelines for providers and deployers of AI high-risk systems“ (Entwurf der Leitlinien zu Art. 6, Stand 01.12.2026), https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-high-risk-systems | A (Behörde; Leitlinien nicht bindend, **nur Entwurf**) |
| [KOM-Art50] | EU-Kommission, FAQ „Transparency obligations under Article 50 of the AI Act“ (Stand 24.07.2026), https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act | A (Behörde, nicht bindend) |
| [KOM-Art4] | EU-Kommission, „AI Literacy – Questions & Answers“, https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers | A (Behörde, nicht bindend) |
| [KI-MIG] | Gesetz zur Durchführung der KI-Verordnung vom 22.07.2026, darin KI-Marktüberwachungs- und Innovationsförderungsgesetz (KI-MIG), BGBl. 2026 I Nr. 223 vom 28.07.2026, https://www.recht.bund.de/bgbl/1/2026/223/VO.html | A (Gesetz; nur Auszug gelesen) |
| [BNetzA] | Bundesnetzagentur, Pressemitteilung 29.07.2026 „Bundesnetzagentur übernimmt zentrale Rolle bei der Umsetzung der KI-Verordnung“, https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2026/20260729_KI_VO.html | A (Behörde) |

## Ergebnis in einer Tabelle

| Frage | Ergebnis | Fundstelle | Stufe |
|---|---|---|---|
| 0. Ist der Workflow überhaupt ein „KI-System“? | Ja, wahrscheinlich: Das LLM leitet aus Eingaben (PDF) ab, wie Ausgaben (Werte, Text) erzeugt werden. Damit greift die Verordnung grundsätzlich. Die reine Grenzwert-Ampel (feste Regel) wäre für sich allein eher kein KI-System; im Verbund mit dem LLM-Leseschritt zählt das Gesamtsystem. `[Einordnung, Annahme]` | Art. 3 Nr. 1 [KI-VO] | A |
| 0a. Ist Schadinsky Betreiber oder Anbieter? | **Beides möglich.** Betreiber = verwendet KI-System in eigener Verantwortung (Art. 3 Nr. 4). Anbieter = entwickelt ein KI-System oder lässt es entwickeln und nimmt es unter eigenem Namen in Betrieb (Art. 3 Nr. 3); „Inbetriebnahme“ umfasst ausdrücklich den **Eigengebrauch** (Art. 3 Nr. 11). Baut Schadinsky den n8n-Workflow selbst (oder lässt ihn bauen) und nutzt ihn intern, ist es nach dem Wortlaut **Anbieter dieses Workflows** und zugleich Betreiber. Mistral/Anthropic sind Anbieter der GPAI-Modelle. `[Einordnung]` | Art. 3 Nr. 3, 4, 11 [KI-VO] | A |
| 1a. Hochrisiko nach Anhang I / Art. 6 Abs. 1? | **Nein.** Art. 6 Abs. 1 setzt voraus, dass das KI-System Sicherheitsbauteil eines Produkts nach Anhang I ist (Maschinen, Spielzeug, Aufzüge, Druckgeräte, Medizinprodukte, Fahrzeuge u. a.) **und** dieses Produkt eine Konformitätsbewertung durch Dritte braucht. Ein Schadstoffbericht ist kein solches Produkt; Bauprodukte stehen nicht in Anhang I. Zusätzlich neu: Systeme, die nur für nicht sicherheitsrelevante Automatisierung oder Qualitätskontrolle genutzt werden, gelten nicht als Sicherheitsbauteile (Art. 6 Abs. 1a). | Art. 6 Abs. 1, Anhang I [KI-VO]; Art. 6 Abs. 1a, Art. 3 Nr. 14 n. F. [Omnibus, Nr. 4 und 8] | A |
| 1b. Hochrisiko nach Anhang III, Nr. 2 „Kritische Infrastruktur“? | **Nicht einschlägig.** Nr. 2 erfasst nur KI-Systeme, die als **Sicherheitsbauteile** bei Verwaltung und Betrieb von kritischer digitaler Infrastruktur, Straßenverkehr oder Wasser-, Gas-, Wärme- und Stromversorgung dienen. Schadinsky betreibt keine solche Infrastruktur; der Workflow steuert nichts davon. Gebäude-Schadstofferkundung ist dort nicht genannt. | Anhang III Nr. 2 [KI-VO] (durch Omnibus nicht geändert) | A |
| 1c. Andere Bereiche von Anhang III (Biometrie, Bildung, Beschäftigung, wesentliche Dienste, Strafverfolgung, Migration, Justiz)? | **Nein.** Keiner passt; der Workflow bewertet keine Personen. Achtung: Würde ein späterer Agent Mitarbeitende bewerten oder Aufgaben zuteilen, wäre Anhang III Nr. 4 (Beschäftigung) neu zu prüfen. | Anhang III Nr. 1–8 [KI-VO] | A |
| 1d. Ausnahme nach Art. 6 Abs. 3 („eng gefasste Verfahrensaufgabe“, „vorbereitende Aufgabe“)? | **Nicht nötig.** Art. 6 Abs. 3 ist eine Ausnahme nur für Systeme, die **in Anhang III genannt** sind. Da der Workflow gar nicht unter Anhang III fällt, kommt es auf Abs. 3 nicht an. Folglich auch keine Dokumentations- und Registrierungspflicht nach Art. 6 Abs. 4 / Art. 49 Abs. 2 (die gilt nur für Anhang-III-Systeme, die der Anbieter per Abs. 3 herausnimmt). Hilfsweise würden Buchst. a (eng gefasste Verfahrensaufgabe) und d (vorbereitende Aufgabe) gut passen. | Art. 6 Abs. 2–4 [KI-VO] | A |
| 1e. Ergebnis Risikoklasse | **Kein Hochrisiko, kein Verbot.** Nach der Einteilung der Vorlesung „minimales Risiko“, ggf. mit punktuellen Transparenzfragen nach Art. 50 (siehe 2). Die Kommission hat die Leitlinien zu Art. 6 bisher nur als **Entwurf** (19.05.2026, Konsultation bis 23.07.2026); die endgültige Fassung steht aus. | Art. 5, 6, Anhang III [KI-VO]; [KOM-HR] | A |
| 2a. Art. 50 Abs. 1 (Hinweis „Sie sprechen mit KI“)? | **Nein.** Gilt nur für Systeme, die für die direkte Interaktion mit Menschen bestimmt sind. Der Workflow läuft im Hintergrund; die Kommission nennt Systeme ohne direkten Kontakt ausdrücklich als nicht erfasst. | Art. 50 Abs. 1 [KI-VO]; [KOM-Art50] | A |
| 2b. Art. 50 Abs. 2 (maschinenlesbare Kennzeichnung synthetischer Texte, Pflicht des **Anbieters**)? | **Wahrscheinlich nicht, aber offen.** Die Pflicht entfällt, soweit das System nur eine unterstützende Funktion für die Standardbearbeitung hat oder die vom Betreiber gelieferten Eingabedaten bzw. deren Semantik nicht wesentlich verändert. Das Herauslesen von Messwerten und Einsetzen in eine Vorlage verändert die Eingabedaten nicht wesentlich. Kurze Zahlen- und Zeichenfolgen sind laut Kommission ohnehin nicht erfasst; zudem gibt es eine enge B2B-Ausnahme mit Bedingungen aus den Leitlinien. **Offen:** Erzeugt das LLM frei formulierte Bewertungstexte, ist die Ausnahme fraglich. Die Bedingungen der B2B-Ausnahme stehen in den Leitlinien, die hier nicht im Volltext gelesen wurden. Gilt nur, falls Schadinsky Anbieter ist (siehe 0a). | Art. 50 Abs. 2 [KI-VO]; [KOM-Art50] | A |
| 2c. Art. 50 Abs. 4 Unterabs. 2 (KI-Text kennzeichnen, Pflicht des **Betreibers**)? | **Nein.** Erfasst nur Text, der **veröffentlicht** wird, um die **Öffentlichkeit** über Angelegenheiten von öffentlichem Interesse zu informieren (drei kumulative Kriterien). Ein Gutachten an einen Auftraggeber wird nicht veröffentlicht. Selbst wenn: Die Pflicht entfällt bei menschlicher Überprüfung oder redaktioneller Kontrolle, wenn eine Person die redaktionelle Verantwortung trägt. Die Kommission verlangt dafür eine inhaltliche Prüfung durch fachkundige Personen; rein formale Prüfung (Rechtschreibung) reicht nicht. Die Freigabe durch PL und Fachkoordinator erfüllt das voraussichtlich. `[Annahme: Berichte werden nicht öffentlich gemacht]` | Art. 50 Abs. 4 [KI-VO]; [KOM-Art50] | A |
| 2d. Ab wann gilt Art. 50? | Seit **02.08.2026**. Übergang nur für Abs. 2 bei Systemen, die vor dem 02.08.2026 in Verkehr gebracht wurden: bis **02.12.2026**. | Art. 113 [KI-VO]; Art. 111 Abs. 4 n. F. [Omnibus, Nr. 39] | A |
| 3a. Was verlangt Art. 4 (KI-Kompetenz) heute? | Anbieter und Betreiber **ergreifen Maßnahmen, um die Entwicklung der KI-Kompetenz** ihres Personals und anderer Personen, die in ihrem Auftrag mit den KI-Systemen arbeiten, **zu unterstützen**. Zu berücksichtigen: Vorwissen, Erfahrung, Ausbildung, Einsatzkontext und betroffene Personen. **Kein bestimmtes Niveau** muss garantiert werden. Kommission und Mitgliedstaaten unterstützen, besonders KMU. | Art. 4 Abs. 1–2 n. F. [Omnibus, Nr. 5]; Art. 3 Nr. 56 [KI-VO] | A |
| 3b. Was hat sich geändert? | Alte Fassung: Anbieter und Betreiber **stellen sicher**, dass ihr Personal ein ausreichendes Maß an KI-Kompetenz hat. Neue Fassung (seit 27.07.2026): Maßnahmen zur Förderung, ohne Garantie eines Niveaus. Die Pflicht bleibt bestehen. Laut Kommission keine Pflicht, Wissen zu messen. Begründung: Aufwand für kleinere Unternehmen (Erwägungsgrund 8). | Erwägungsgrund 8, Art. 1 Nr. 5 [Omnibus]; [KOM-Art4] | A |
| 3c. Seit wann? | Art. 4 gilt seit **02.02.2025** (Kapitel I); die geänderte, mildere Fassung seit Inkrafttreten der ÄnderungsVO am **27.07.2026**. | Art. 113 Abs. 3 Buchst. a [KI-VO]; Art. 4 [Omnibus] | A |
| 3d. Was gehört laut Kommission in ein Programm? | Allgemeines KI-Verständnis; eigene Rolle (Anbieter oder Betreiber); Risiken der eingesetzten Systeme; darauf aufbauende Maßnahmen. Nicht bindend. | [KOM-Art4] | A |
| 3e. Bußgeld bei Verstoß gegen Art. 4? | **Offen.** Art. 4 steht nicht im Bußgeldkatalog von Art. 99 Abs. 4; Mitgliedstaaten regeln Sanktionen für „jeglichen Verstoß“ (Art. 99 Abs. 1 n. F.). Ob das KI-MIG einen Tatbestand für Art. 4 enthält, wurde nicht geprüft. | Art. 99 Abs. 1, 4 [KI-VO / Omnibus Nr. 38] | A (Lücke) |
| 4. Fristen nach aktuellem Rechtsstand | Siehe Tabelle unten. | Art. 113 n. F. [Omnibus, Nr. 40] | A |
| 5. Wer überwacht in Deutschland? | **Bundesnetzagentur** als Marktüberwachungsbehörde, zentrale Anlaufstelle und Beschwerdestelle; KI-MIG in Kraft seit 29.07.2026. | § 2 Abs. 1 [KI-MIG]; [BNetzA] | A |

## Fristen nach geltender Fassung (Stand 05.12.2026)

| Datum | Was gilt | Fundstelle |
|---|---|---|
| 01.08.2024 | Inkrafttreten KI-VO | Art. 113 [KI-VO] |
| 02.02.2025 | Kapitel I und II: Begriffe, **KI-Kompetenz (Art. 4)**, Verbote (Art. 5) | Art. 113 Abs. 3 Buchst. a [KI-VO] |
| 02.08.2025 | GPAI-Modelle (Kapitel V), Governance, Sanktionen | Art. 113 Abs. 3 Buchst. b [KI-VO] |
| **27.07.2026** | **Digital-Omnibus in Kraft**; neue, mildere Fassung von Art. 4; Art. 102–110 gelten | Art. 4, Art. 1 Nr. 40 Buchst. c [Omnibus] |
| 29.07.2026 | KI-MIG in Kraft, BNetzA zuständig | [KI-MIG], [BNetzA] |
| 02.08.2026 | **Allgemeiner Geltungsbeginn**, u. a. Transparenzpflichten (Art. 50) | Art. 113 [KI-VO] |
| 02.12.2026 | Neue Verbote Art. 5 Abs. 1 Buchst. ba, bb (nicht einvernehmliche intime Inhalte, Missbrauchsdarstellungen von Kindern); Ende der Übergangsfrist Art. 50 Abs. 2 für Altsysteme | Art. 113 Abs. 3 Buchst. a n. F., Art. 111 Abs. 4 n. F. [Omnibus] |
| 02.12.2027 | Hochrisiko-Pflichten (Kapitel III Abschnitte 1–3) für Anhang-III-Systeme | Art. 113 Abs. 3 Buchst. c Ziff. i n. F. [Omnibus] |
| 02.08.2028 | Hochrisiko-Pflichten für Anhang-I-Systeme (Art. 6 Abs. 1) | Art. 113 Abs. 3 Buchst. c Ziff. ii n. F. [Omnibus] |
| 02.08.2030 | Hochrisiko-Altsysteme bei Behörden | Art. 111 Abs. 2 n. F. [Omnibus] |

## Folgen für Schadinsky

Aus dem AI Act ergeben sich für den PoC **wenige harte Pflichten**. Die meisten Governance-Punkte im Bericht (Inventar, Testset, Protokolle, Freigabe durch PL) sind gute Praxis und Vorlesungsrahmen, **nicht** Pflicht aus dem AI Act. Im Bericht so trennen.

| Pflicht | Gilt? | Was konkret | Fundstelle |
|---|---|---|---|
| KI-Kompetenz (Art. 4) | **Ja, schon heute.** Auch für die bestehende inoffizielle Chatbot-Nutzung. | Maßnahmen zur Förderung: kurze Schulung zu Grenzen von LLMs (Halluzination, Lesefehler bei PDFs), Rolle als Anbieter/Betreiber, Prüfpflicht vor Freigabe. Dokumentieren, was gemacht wurde (Nachweis, keine ausdrückliche Pflicht). Kein Test nötig. | Art. 4 n. F. |
| Transparenz Art. 50 Abs. 1, 3, 4 | Nein | keine direkte Interaktion, keine Biometrie, keine Veröffentlichung | Art. 50 |
| Transparenz Art. 50 Abs. 2 | Wahrscheinlich nein, **offen** | Wenn der Workflow eigenständig Fließtext formuliert: prüfen, ob die Ausnahme „nicht wesentlich verändert“ oder die B2B-Ausnahme der Leitlinien greift. Einfache Absicherung: Dokumenteigenschaft oder Fußzeile „mit KI-Unterstützung erstellt, fachlich geprüft von …“ | Art. 50 Abs. 2 |
| Hochrisiko-Pflichten (Art. 9–15, Art. 26 Betreiberpflichten, Art. 27 Grundrechte-Folgenabschätzung) | **Nein** | entfällt, da kein Hochrisiko | Art. 6, Anhang I, III |
| Registrierung (Art. 49) | Nein | nur für Hochrisiko bzw. Anhang-III-Ausnahme nach Art. 6 Abs. 4 | Art. 6 Abs. 4, Art. 49 |
| Pflichten für GPAI-Modelle (Art. 53 ff.) | Nein (für Schadinsky) | treffen Mistral bzw. Anthropic als Modellanbieter, solange Schadinsky das Modell nicht selbst verändert oder trainiert | Kapitel V |
| Neuprüfung bei Änderung | Ja (Governance) | Bei neuem Zweck (z. B. Personalbewertung, Steuerung von Anlagen) Risikoklasse neu prüfen. Passt zu Phase 5 „Review“ der Vorlesung. | Art. 6, Anhang III |

**Nicht Teil dieser Recherche, aber im Bericht nötig:** DSGVO (der AI Act lässt das Datenschutzrecht unberührt, Art. 2 Abs. 7), Auftragsverarbeitung mit dem LLM-Anbieter (siehe [[Claude Team – AVV und Datenstandort]]), Haftung des Sachverständigen für den Bericht (zivilrechtlich, nicht AI Act).

## Abweichungen von der Vorlesungsfolie

Notiz [[KI-Governance & EU AI Act]] wurde **nicht** geändert. Abgleich mit Folie 3:

| Folie sagt | Geltender Rechtsstand | Bewertung |
|---|---|---|
| 02.02.2025 KI-Kompetenz (Art. 4) | stimmt; aber **Inhalt seit 27.07.2026 abgeschwächt** (fördern statt sicherstellen, kein Mindestniveau) | Ergänzung nötig |
| 02.08.2026 Transparenzpflichten (Art. 50) | stimmt; Übergang für Art. 50 Abs. 2 bei Altsystemen bis 02.12.2026 fehlt | kleine Ergänzung |
| 02.12.2026 neue Verbote, u. a. intime Deepfakes | stimmt (Art. 5 Abs. 1 Buchst. ba, bb) | korrekt |
| 02.12.2027 Hochrisiko Anhang III | stimmt | korrekt |
| 02.08.2028 Hochrisiko Anhang I | stimmt | korrekt |
| fehlt | **27.07.2026:** Inkrafttreten der Änderungsverordnung (EU) 2026/1744; 02.08.2026 als allgemeiner Geltungsbeginn | Ergänzung sinnvoll |
| fehlt | 02.08.2030 Hochrisiko-Altsysteme bei Behörden | für Schadinsky irrelevant |

Fazit: Die Fristen auf der Folie entsprechen der Fassung nach dem Digital-Omnibus. Keine Frist ist falsch. Es fehlen die Änderung des Inhalts von Art. 4 und die Quelle (VO 2026/1744).

**Nebenbefunde zu Quellen:**
- Die Kommissionsseite zu KI-Kompetenz spricht von Inkrafttreten „Mitte Juli 2026“. Laut Amtsblatt: Veröffentlichung 24.07.2026, Inkrafttreten am dritten Tag = **27.07.2026**. Es gilt das Amtsblatt.
- Die Startseite des KI-Service-Desks der BNetzA nannte am Abrufdatum noch „vollständig ab August 2027“. Das ist durch den Omnibus überholt (02.12.2027 bzw. 02.08.2028). Nicht zitieren.

## Offene Punkte

1. **Anbieterrolle:** Ist Schadinsky Anbieter des Workflows (Eigenbau) oder nur Betreiber (Fremdprodukt)? Hängt von der Umsetzung im Dauerbetrieb ab. Ändert bei minimalem Risiko wenig (nur Art. 50 Abs. 2), sollte im Bericht aber benannt werden.
2. **Art. 50 Abs. 2:** Bedingungen der B2B-Ausnahme in den Kommissionsleitlinien zur Transparenz im Volltext lesen, falls der Workflow eigenen Fließtext schreibt.
3. **Endgültige Leitlinien zu Art. 6** stehen aus (nur Entwurf vom 19.05.2026).
4. **Sanktionen für Art. 4** im KI-MIG nicht geprüft.
5. Keine wissenschaftliche Literatur ausgewertet; für die Einordnung reichen Gesetzestext und amtliche Auslegung. Fachaufsätze (z. B. zur Auslegung von Art. 6 Abs. 3) wären Zusatz, nicht nötig.

Siehe auch: [[KI-Governance & EU AI Act]], [[Prüfraster Dauerbetrieb]], [[Checkliste für KI-Agenten]]
