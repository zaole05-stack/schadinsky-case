---
typ: projekt
tags: [qualität, prüfung]
---

# Prüfprotokoll

Prüfungen von Team-Ergebnissen gegen die Interview-Volltexte. Neueste Prüfung zuerst. Stufen: **belegt** (Person sagt es so oder fast so) · **abgeleitet** (Schluss aus mehreren Aussagen) · **unbelegt** (kein Beleg oder Code zeigt woandershin) · **falsch** (Volltext sagt anderes / andere Person).

## Prüfung 15.12.2026 – Empfehlungsschreiben Entwurf 1 ([[Empfehlungsschreiben an Schadinsky – Entwurf 1]])

**Prüfgegenstand:** Text bis zum Kommentar „Ende des Schreibens“ (Z. 14–106). Die Arbeitsnotiz darunter diente nur als Hilfe. **Geprüft gegen:** Volltexte Iteration 1 (GF, CFO, BL) und Iteration 3 (GF, CFO, BL); Iteration 2 hat keine Antworten (Fragen verworfen, Ordner `Volltext` leer). Dazu [[Kostenrechnung Team-Workflow]] und `kostenrechnung_build.py` (alle Formeln in Python nachgebaut, die Ergebnisse stimmen mit der Notiz überein), [[Problemkosten]] (Rang 1, W1, A3, B5, M1), [[Gesamtworkflow – Überblick]], [[Kapitel Dauerbetrieb – Textbausteine]], [[Entscheidungslog]] #6, #10, #19, #29–#31, [[Feedback Prof 10.12.md|Feedback Prof 10.12.]], [[Widersprüche & Datenlücken]] (#2, #8, #9, UA24, UA25, UP8, UR45), [[KI-Agent vs. Chatbot vs. Workflow]], [[Analyse Team-PoC (10.12.)]], Jassins `Bauplan Grenzwert-Pfad` und `Anwendungstest 15.12.`, Oles `auswertung.md` (Durchlauftest). Z. = Zeile der Datei am 15.12.2026.

**Urteil: Zahlen sauber, Codes tragen, Empfehlung nicht ganz schlüssig.** Alle 27 Code-Aussagen sind belegt oder zulässig abgeleitet, keine ist falsch. Alle Zahlen stimmen mit Kostenrechnung, Bauskript und Problemkosten überein (Abweichungen nur durch Rundung). Schätzungen sind fast überall als solche erkennbar. Schwach sind drei Stellen: (1) Abschnitt 4 beschreibt einen Agenten, der im empfohlenen Pilot nicht wirkt. (2) Die Go-Schwelle im Fazit (1,5 h) hält die Payback-Vorgabe der CFO nicht. (3) Das Fazit hat kein Qualitätskriterium, obwohl der GF Zuverlässigkeit als K.-o.-Kriterium setzt. Umfang: rund 8.500–8.700 Zeichen mit Leerzeichen, also unter 10.000. Sprache: einfach, kurze Sätze, für den GF geeignet.

Stichprobe: 27 von 27 Code-Aussagen (Vollprüfung) und alle Zahlen des Schreibens (Liste unter der Tabelle).
**Ergebnis Codes:** 21 belegt · 6 abgeleitet · 0 unbelegt · 0 falsch. **Mängel:** 3 schwer · 8 mittel · 12 leicht.

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Z. 26 | rund 80 Anfragen abgesagt oder Abwehrangebot | CFO 1B 3.5a | belegt | „Rund 80 im Jahr 2025“, 30 abgesagt, 50 Abwehrangebot | – |
| 2 | Z. 26 | Auslastung 73 %, Ziel 80 % | CFO 1B 3.5b | belegt | wörtlich | – |
| 3 | Z. 28 | 320 Standardberichte | CFO 1B 3.1 | belegt | „Für Ihre Hochrechnung nehmen Sie bitte diese Zahl“ | – |
| 4 | Z. 28 | 7,5–8 h je Bericht | BL 1B 3.2c | belegt | inklusive 0,5–1 h Korrektur, Prüfung kommt obendrauf | – |
| 5 | Z. 32 | GF setzt den Bericht an die erste Stelle | GF 2B 1.1 | belegt | „1. Schadstoffberichte“ | – |
| 6 | Z. 32 | es gibt Testdaten | BL 2B 1.5 | abgeleitet | Blanco **schlägt** 15–20 Berichte vor. Der PoC lief mit erfundenen Daten (Bauplan Grenzwert-Pfad Z. 12) | „Herr Blanco hat Testfälle angeboten“ (L3) |
| 7 | Z. 34 | rund 70 % Regelarbeit | BL 1A 1.2 | belegt | „Daumenwert … vielleicht 70 %“. Die Beispiele (abtippen, Tabellen, Grenzwerte) stammen aus BL 1A 1.1 und 1.2 | – |
| 8 | Z. 34 | 3 von 10 Berichten mit Korrekturen zurück | BL 1B 3.2b | belegt | wörtlich | – |
| 9 | Z. 34 | „oft wegen vertauschter Probennummern“ | BL 1A 1.4 | abgeleitet | Probennummern sind einer von sechs „Klassikern“. Eine Häufigkeit nennt BL nicht | „etwa wegen“ (L2) |
| 10 | Z. 34 | Korrekturen 160–320 h/Jahr | BL 1B 3.2c | abgeleitet | 320 × 0,5–1 h, richtig gerechnet; steckt in den 2.400–2.560 h | – |
| 11 | Z. 36 | Hälfte der Proben ans Labor für Asbest und KMF | BL 1B 3.4a | belegt | „Labor A, Asbest und KMF: rund 50 %“ | siehe M4 |
| 12 | Z. 48 | 60–70 % verkauft, 72 € je Stunde | CFO 1B 3.4b | belegt | wörtlich | – |
| 13 | Z. 50 | 200 Pilotstunden, 12.500 € | CFO 1B 3.4d | abgeleitet | CFO: „gut 12.000 Euro“, je Hälfte Blanco und PL. 100 × 65 + 100 × 60 = 12.500. „einem Projektleiter“ ist Annahme UA1 (Widerspruch #9) | – |
| 14 | Z. 50 | Datenschutzberater | GF 1B 3.5 | belegt | 600–900 €. Die 700–1.100 € extern sind 675–1.100 € aus dem Bauskript (gerundet) | – |
| 15 | Z. 52 | Obergrenzen der CFO voll angesetzt | CFO 2B 1.4 | belegt | 3.000 / 5.000 / rund 5.000 € | – |
| 16 | Z. 59 | 12 Monate, höchstens 18 | CFO 1B 3.4b | belegt | „in 12 Monaten …, spätestens in 18“ | Beginn ab Dauerbetrieb nennen (CFO 1B 3.4a, L9) |
| 17 | Z. 59 | Hürde 400 h; 30 % | CFO 2B 1.5 | belegt | „Mindestens 30 % weniger Bearbeitungszeit im Pilotprozess“, „mindestens 400“ | – |
| 18 | Z. 79 | jeder Bericht wird von einem Ingenieur geprüft und freigegeben | GF 1A 1.2 | abgeleitet | GF 1A 1.2 nennt den Grundsatz (Mensch gibt frei, haftet). Der Satz selbst steht in GF 1B 3.1b | Code GF 1B 3.1b ergänzen (L4) |
| 19 | Z. 80 | AVV, EU, kein Training | GF 1B 3.4a | belegt | „Fehlt eins davon, ist das Thema durch“ | – |
| 20 | Z. 81 | Datenschutzberater vor dem Pilot | GF 1B 3.5 | belegt | „drei Wochen vor dem Pilotbetrieb“ | – |
| 21 | Z. 81 | schriftliche Antwort des Versicherers | GF 1B 3.1b | belegt | „Ohne diese Antwort starten wir nicht“ | – |
| 22 | Z. 81 | Zustimmung der Auftraggeber | CFO 1B 3.3 | belegt | „Für den Piloten holen wir die Zustimmungen vorher ein“ | – |
| 23 | Z. 82 | festes Kostendach | CFO 1C 1.1 | belegt | „ohne Obergrenze unterschreibe ich nicht“ | – |
| 24 | Z. 83 | vier Wochen Zeitaufschreibung als Baseline | CFO 2B 1.2 | belegt | wörtlich | – |
| 25 | Z. 84 | Projektordner auf dem Dateiserver | CFO 1B 3.2a | belegt | „Wir sind mitten im Umzug“ | M6 |
| 26 | Z. 85 | Pilot 3 Monate, nur Berlin, parallel, schriftliche Abbruchkriterien | GF 1B 3.1a | abgeleitet | Der Code deckt nur die Abbruchkriterien. 3 Monate: GF 2B 1.4a, CFO 1B 3.5b (Widerspruch #2, Annahme UA1); parallel: CFO 1B 3.4a; nur Berlin: Prof 10.12. | Codes ergänzen (L5) |
| 27 | Z. 96 | externer Rahmen 10.000 € | CFO 1A 1.1 | belegt | „10.000 ist die Obergrenze, nicht der Startwert“ | – |

**Zahlen ohne Code (alle nachgerechnet):** 26–76 T€ (Problemkosten W1, mit Annahme Ann.6, als Schätzung markiert) ✓ · 2.400–2.560 h ✓ · anderthalb Vollzeitstellen (1,45–1,55 bei 1.650 h, Lesart UA2) ✓ · 150–165 T€ (151–164 T€) ✓ · 2.500–2.700 / 380–770 / 360–750 h (2.507–2.720 / 383–767 / 360–750) ✓ · 2,6 h = 1,4 + 1,2 (Bauskript `t_dat`, `t_urt`, mit 8 h gerechnet) ✓ · „knapp die Hälfte“ (48–50 %) ✓ · 0,7 / 1,5 / 2,2 h; 224 / 480 / 704 h; 9.677 / 22.464 / 35.482 € ✓ · rund 14.000 € (13.825–14.575) ✓ · 25–33 €/Monat (25,04–33,41) ✓ · 15.700–20.700 € (15.697–20.723) ✓ · Payback 8,4 / 30,6 / 16,1 / 8,1 / nie ✓ · 39 % / 19 % / 28 % ✓ · 720–768 h, 31–39 T€ (Problemkosten M1) ✓ · 35/35 und 28/28 (stimmen mit der Quelle, aber ohne Rahmen und veraltet, M2).

### Mängel

**Schwer**
- **S1 – Agent im Pilot nicht wirksam (Abschnitt 4, Z. 66 „Fehlt ein Grenzwert, sucht ein KI-Agent …“; Z. 72 „Warum meist feste Regeln und nur ein Agent“).** (a) Der verbundene Team-Workflow vom 15.12. „enthält keinen KI-Knoten und keinen Agenten“; Oles Lese-Schritt liefert getrennt über OneDrive ([[Gesamtworkflow – Überblick]] Z. 20). (b) Der Agent startet nur bei einem **unbekannten Parameter** (Bauplan Grenzwert-Pfad Z. 40, 61). Im Pilot wird nur Asbest bewertet (Log #29; Schreiben Z. 91), und Asbest steht immer in der Regeltabelle. Im Pilotumfang hat der Agent also keinen Auslöser **[abgeleitet]**. (c) Jassins Anwendung mit Agent bewertet PAK, PCB und HBCD mit (Anwendungstest 15.12., Fälle A05, A07, A08). Das widerspricht Z. 91 „bewertet aber nur Asbest“. (d) UR45 steht auf „Entscheidung steht aus“, und die [[Analyse Team-PoC (10.12.)]] stuft den Suchschritt als „Workflow mit begrenztem KI-Suchschritt“ ein. **Vorschlag:** Offen schreiben: Der Pilot ist ein Workflow mit KI beim Lesen. Der Recherche-Agent ist als eigener Baustein gebaut und getestet und wird erst mit dem Ausbau auf weitere Parameter gebraucht (Abschnitt 6). Verweis auf Log #19. Oder belegen, dass der Pilot den Agenten auslöst. UR45 im Entscheidungslog schließen.
- **S2 – Go-Schwelle hält die Payback-Vorgabe nicht (Abschnitt 7, Z. 97 „mindestens 1,5 Stunden … Schulungsaufwand deutlich unter 5.000 €“; Z. 98).** Nachgerechnet mit den Formeln des Bauskripts, mittlerer Fall, CFO-Werte: Bei 1,5 h liegt der Payback bei 30,6 Monaten. 18 Monate hält er nur, wenn die Schulung höchstens **rund 1.100 €** im Jahr kostet. 12 Monate erreicht er bei 1,5 h nie, auch ohne Schulung nicht (16,1). Mit voller Schulungsgrenze braucht es rund **1,8 h** für 18 Monate und rund **2,1 h** für 12 Monate. „Deutlich unter 5.000 €“ und „nur ohne hohe Schulungskosten“ (Z. 98) untertreiben das. Alle drei Go-Bedingungen können erfüllt sein, obwohl die Vorgabe aus Z. 59 verfehlt wird. **Vorschlag:** Go an den gemessenen Payback nach den Regeln der CFO koppeln („mit den Pilotwerten höchstens 12, spätestens 18 Monate“) oder belastbare Wertepaare nennen (1,8 h bei voller Schulungsgrenze; 1,5 h nur bei Schulung bis rund 1.100 €).
- **S3 – Kein Qualitätskriterium im Go/No-Go (Abschnitt 7, Z. 97).** Der GF nennt Zuverlässigkeit als K.-o.-Kriterium (GF 1A 1.4). Er bricht ab, wenn ein falscher Wert oder eine falsche Zuordnung unmarkiert durchrutscht, ein Grenzwert erfunden wird, die Korrekturschleifen zunehmen oder die PL das Werkzeug nicht nutzen (GF 1B 3.1a). Die CFO verlangt „keine höhere Fehlerquote“ (CFO 2B 1.5). Das Fazit nennt nur wirtschaftliche Bedingungen, Z. 85 nur das Stichwort „Abbruchkriterien“. **Vorschlag:** zwei Bedingungen ergänzen: kein unmarkiert falscher Wert bis zur Freigabe; Rücklauf mit Korrekturen nicht über heute rund 3 von 10 (BL 1B 3.2b).

**Mittel**
- **M1 – Die 22.000 € der CFO fehlen (Z. 50 „Die Einführung kostet rund 14.000 €“; Z. 59 „Sicher hält sie nur der günstige Fall“).** Die CFO nennt selbst „rund 22.000 Euro Einführung“ (CFO 1B 3.4b, neueste Aussage). Damit liegt der Payback günstig bei 13,3 Monaten (die 12 hält dann kein Fall) und mittel bei 47,5 (Kostenrechnung §5). Die Abweichung ist begründbar (10.000 € extern sind Obergrenze, CFO 1A 1.1), aber das Schreiben nennt sie nicht. **Vorschlag:** ein Satz mit Begründung und den Vergleichswerten.
- **M2 – Testzahlen ohne Rahmen und veraltet (Z. 74).** 35 von 35 Werten stammen aus 7 von 23 Fällen, mit erfundenen Daten. Dabei waren 4 von 7 Problemfälle, und ein Widerspruch blieb ohne Klärung (`auswertung.md`). Die 28 von 28 sind 25 Regel- und 3 Agent-Tests vom 08.12., also vor dem Umfang Asbest-Berlin (#29), mit Brandenburg. Laut Analyse 10.12. sind sie „zirkulär“ und der Wächter lässt erfundene Werte durch; eine Behebung ist nicht dokumentiert. Das berührt das Abbruchkriterium „Agent erfindet einen Grenzwert“ (GF 1B 3.1a). Neuer sind der Anwendungstest 15.12. (13/13) und die Testversion (66/66). **Vorschlag:** „Mit erfundenen Testdaten: …, in 7 ausgewerteten Fällen …; echte Laborberichte fehlen noch.“
- **M3 – Berlin und Asbest-Anteil nicht genannt (Z. 44–46, Z. 59, Z. 85).** Hochgerechnet wird auf alle 320 Berichte, Pilot und Regeltabelle gelten nur für Berlin. Der Brandenburg-Anteil (UA25) und der Anteil der Berichte mit Asbest (UA24) sind offen. Eigene Nachrechnung: Bei 17 % außerhalb Berlins fällt der mittlere Fall unter 400 h. Bei 10 % steigt der Payback mit CFO-Werten von 31 auf rund 52 Monate. **Vorschlag:** die Annahme „alle 320 betreffen Berlin und enthalten Asbest“ in einem Satz nennen und den Umfang des Dauerbetriebs festlegen.
- **M4 – Asbest-Anteil aus dem Probenanteil von Asbest und KMF (Z. 36).** Der Probenanteil (inklusive KMF) wird als Zeitanteil für Asbest verwendet. Das überzeichnet eher und trägt die 1,5 h. Schon am 11.12. als schwach begründet markiert (UP8). **Vorschlag:** als Obergrenze kennzeichnen und in der Baseline messen (UP8).
- **M5 – EU-Umstellung unvollständig (Z. 80 „Die EU-Preise sind eingerechnet“; Z. 82).** Die Websuche des Agenten (Tavily, New York) hat keine allgemein verfügbare EU-Variante ([[Recherche Preise je Modell (EU-Hosting)]] §2.3). Das Bauskript rechnet sie als US-Posten (Z. 286). [[Gesamtworkflow – Überblick]] Z. 58 behauptet dagegen „ohne Websuche gerechnet“. Das Kostendach ist nur für Mistral belegt, gerechnet wird aber mit Claude und Gemini. Oles Mistral-Modell ist abgeschaltet. Der GF erfährt nicht, mit welchem Anbieter der Pilot startet. **Vorschlag:** den Anbieter für den Pilot nennen oder als Entscheidung vor dem Start ausweisen. Die Websuche ohne Kundendaten (Bauplan Z. 41) als begründete Ausnahme nennen oder ersetzen.
- **M6 – Unbezifferte Voraussetzungen (Z. 84, Z. 96).** Der Umzug der Projektordner nach SharePoint, die Zustimmung der Auftraggeber und der Ausbau sind nicht beziffert (Kostenrechnung „Offene Punkte“). Das Schreiben sagt nicht, dass sie in „rund 1.000 € extern“ fehlen. **Vorschlag:** „noch nicht eingerechnet: …“.
- **M7 – Ausblick vergleicht ungleich (Z. 89 „deutlich mehr als der Asbest-Teil“; Z. 100 „Erst dort liegt der große Nutzen“).** 31–39 T€ sind brutto bei gesetzten 30 %, ohne Störungen (Problemkosten M1). Die 22,5 T€ sind netto nach Störungen. Die Ausbaukosten fehlen (Z. 91 sagt das selbst). **Vorschlag:** „vor Abzug von Störungen und Ausbaukosten“; Z. 100 als Erwartung formulieren.
- **M8 – Anhänge widersprechen dem Schreiben (Z. 106).** [[Kapitel Dauerbetrieb – Textbausteine]] (Stand 12.12.) sagt: „Asbest allein trägt sich nicht“, 12 Monate „nie“, Einführung 22.000–22.500 €. [[Annahmen & Basiswerte]] §8.4 ist ebenfalls alt. [[Gesamtworkflow – Überblick]] Z. 70 nennt 26–63 €/Monat. **Vorschlag:** Die Eigentümer gleichen die Anhänge an die Kostenrechnung vom 15.12. an.

**Leicht**
- L1 Z. 28 „Prüfung durch Herrn Blanco“: Er prüft 6 von 10, den Rest zwei Kollegen (BL 1B 3.2a). Besser „Vier-Augen-Prüfung“.
- L2 Z. 34 „oft“ ist nicht belegt (Zeile 9).
- L3 Z. 32 „es gibt Testdaten“ (Zeile 6).
- L4 Z. 79: Code GF 1B 3.1b ergänzen (Zeile 18).
- L5 Z. 85: Codes für 3 Monate, parallel und Berlin ergänzen, Laufzeit als Annahme UA1 (Zeile 26).
- L6 Z. 52 „größte Posten … externe Betreuung“: Gilt nur im mittleren Fall. Im vorsichtigen Fall sind Assistenz (3.840 €) und Pflege (3.120 €) größer.
- L7 Z. 99 „Dienste in den USA“: Für den GF ist das Herkunftsland zweitrangig, entscheidend ist der Ort der Verarbeitung (GF 1B 3.4a). Besser „mit Verarbeitung in den USA“.
- L8 Z. 64/72: KI auch bei Problemfällen (Claude stuft ein und schreibt einen Prüfvorschlag, Gesamtworkflow Z. 35; Bauskript „KI bewertet Problem“). Das Schreiben nennt nur das Lesen.
- L9 Z. 59: Die 12 Monate zählen ab Dauerbetrieb, der Pilotnutzen zählt nicht (CFO 1B 3.4a).
- L10 Z. 26: Der Bezug zur Hauptgröße der CFO fehlt. 312 verkaufte h im mittleren Fall sind rund 2 der 7 Punkte zwischen 73 und 80 % (13.200–14.850 PL-h, Problemkosten W1). Laut CFO zeigt sich das erst nach 6–12 Monaten Dauerbetrieb (CFO 1B 3.5b).
- L11 Z. 24 Überschrift „schreiben, statt Aufträge anzunehmen“: Das ist kausal stärker als belegt. Der GF nennt auch Privataufträge, Region und Fristen als Absagegründe (GF 1C 1.3).
- L12 Z. 63: „n8n“ für den GF in drei Wörtern erklären.

### Typ-Prüfung
- **Lesen (KI) → Workflow mit KI-Schritt:** richtig. Der Weg steht fest, die Gegenprobe ist deterministisch. Das entspricht dem Maßstab seit 25.11. (Schwachstellen S01).
- **Zuordnen und Bewerten (Regeln) → Workflow:** richtig. „Asbest ja/nein“ ist eine Tabellenregel (UR45).
- **Grenzwertsuche → Agent:** Die Einstufung ist vertretbar. Der Agent bekommt ein Ziel, wählt seine Suchen, bewertet Treffer und bricht nach höchstens 6 Schritten ab. Der Weg hängt vom Suchergebnis ab. Ein Workflow, der als Agent verkauft wird, ist das **nicht**. Das Problem ist der umgekehrte Fall: Der einzige Agent hat im empfohlenen Pilot keinen Auslöser und steckt nicht im verbundenen Workflow (S1). Abweichende Stimmen im Vault: die Methodik-Notiz („Welcher Grenzwert gilt?“ = Chatbot/RAG) und die Analyse 10.12.
- **Lücke:** Die Problemfall-Einstufung durch Claude ist ein einzelner KI-Aufruf ohne Werkzeuge, also kein Agent. Sie fehlt aber in der Beschreibung (L8).

### Konsistenz
- Problem-IDs: Das Schreiben nennt keine. Die Zahlen von Rang 1, A3, B5, W1 und M1 stimmen mit [[Problemkosten]] überein.
- Widersprüche: #2 (Laufzeit) wird als Tatsache „drei Monate“ gesetzt. Gestützt ist das durch die neueste CFO-Aussage, im Vault steht es aber als Annahme UA1 (L5). #8 (Pflege und Kontrolle getrennt, mögliche Doppelzählung) ist im Schreiben nicht berührt. Die Doppelzählung liegt auf der vorsichtigen Seite. #9 (200 h) ist richtig übernommen.
- „Neueste Information gilt“: Bei der Einführung weicht das Schreiben von der neuesten CFO-Zahl (22.000 €) ab, ohne es zu sagen (M1). Bei den Tests nutzt es den älteren Stand (M2).
- Quellen untereinander: Kapitel Dauerbetrieb, Annahmen §8.4 und Gesamtworkflow Z. 58/70 widersprechen der Kostenrechnung vom 15.12. (M5, M8).

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| „Ja zum Pilot“ (Z. 96) | „Sie empfehlen einen Pilot für einen Teil, der sich nach Ihrer eigenen Rechnung mit unseren Werten erst nach 31 Monaten trägt, mit unseren 22.000 € erst nach 48. Warum nicht gleich den ganzen Kurzbericht pilotieren?“ | Offen sagen: Der Pilot ist billig (rund 1.000 € extern) und liefert die fehlenden Messwerte (Zeit je Berichtsteil, Problemquote). Begründen, warum der Asbest-Teil der sichere Einstieg ist (Prof 10.12.: Teilgutachten reicht). Die 22.000 €-Rechnung zeigen (M1) |
| „Nur die Grenzwertsuche ist ein Agent“ (Z. 72) | „Ihr Auftrag waren KI-Agenten. Im Pilot läuft keiner, im verbundenen Workflow steckt keiner.“ | S1 umsetzen, Log #19 nennen, UR45 schließen. Den Agenten-Baustein mit dem Anwendungstest 15.12. als gebaut zeigen und seinen Platz im Ausbau benennen |
| Go bei 1,5 h (Z. 97) | „Mit 1,5 h erfüllen Sie alle drei Bedingungen und verfehlen trotzdem meine 12 Monate.“ | S2: Go-Kriterium an den Payback koppeln oder Wertepaare nennen |
| 480 h, 400-h-Hürde geschafft (Z. 59) | „Ihr Workflow kennt nur Berliner Grenzwerte. Wie viele der 320 Berichte liegen in Berlin und haben überhaupt Asbest?“ | M3: Annahme nennen. Beides in der Baseline zählen (UA24, UA25). Den Schwellenwert (83 % für 400 h) offenlegen |
| „Erst dort liegt der große Nutzen“ (Z. 100) | „30 % auf den ganzen Bericht ist eine Setzung, kein Ergebnis, und den Ausbau haben Sie nicht beziffert.“ | M7: als Erwartung formulieren und netto rechnen. Den Ausbau als eigene Entscheidung nach dem Pilot ausweisen (steht schon in Z. 91) |

**Wer nachbessert:** Verfasser des Schreibens (S1–S3, M1–M4, M6, M7, alle L). Eigentümer von [[Kapitel Dauerbetrieb – Textbausteine]], [[Annahmen & Basiswerte]] §8.4 und [[Gesamtworkflow – Überblick]] (M5, M8). Team und PM: UR45 entscheiden und loggen (S1).

## Prüfung 14.12.2026 – Kostenrechnung Team-Workflow ([[Kostenrechnung Team-Workflow]] + `.xlsx`, Hinweiskasten [[Annahmen & Basiswerte]] §8.4)

**Prüfgegenstand:** Notiz (85 Zeilen, `status: Entwurf, ungeprüft`), Rechenblatt `Kostenrechnung Team-Workflow.xlsx` (6 Blätter, alle Formeln mit openpyxl gelesen und mit dem Paket `formulas` sowie unabhängig in Python nachgerechnet), Hinweiskasten „Neu 14.12.“ in [[Annahmen & Basiswerte]] Z. 708. **Geprüft gegen:** [[Recherche Preise je Modell (EU-Hosting)]]; [[Annahmen & Basiswerte]] §7.1, §7.2, §8.3, §8.4 (Z. 757), §8.7 (Z. 800); [[Recherche Lizenz- und Nutzungskosten K1]] §4–§5; Volltexte CFO 1B 3.1, 3.4; CFO 1C 1.1, CFO 2B 1.4; GF 1B 3.4a/b; BL 1B 3.4a/b; [[Entscheidungslog]] #29, #30; [[Leitplanken für KI-Agenten]] §1; [[Analyse Team-PoC (10.12.)]]; [[Datenvertrag Team-PoC]]; Carlo `Bauplan Agent V1.md`, `Bauplan n8n Bericht-Workflow.md`; Flows `Labor-Eingang (Ole) v2.json`, `Jassin – Grenzwerte Berlin Schule1.json` (beide Downloads, 14.12.), `07 Arbeitsplätze/Carlo/Schadisnky_S50.json` (Dateidatum 08.12.). Z. = Zeile der Notiz am 14.12.2026.

**Urteil: Rechnung richtig, Kernaussage trägt, Flow-Abgleich mit zwei Fehlern.** Alle Zahlen der beiden Ergebnistabellen, des Ausblicks und des Hinweiskastens gehen auf (Abweichung nur durch Rundung). Die Probe „bisher = §7.2 / §8.3“ stimmt. Die Kernaussage „Tool-Kosten klein, der Payback hängt an k und Z_A“ hält auch bei ungünstigeren Annahmen (siehe M2, Gegenposition 1). Falsch ist aber, wie zwei Flows gelesen wurden: Carlos Schritt beruht auf dem veralteten Klärfall-Agenten S50, und Oles OCR-Weg ist verkehrt herum beschrieben. Dazu fehlt ein geändertes CFO-Urteil (Kostendeckung ab Monat 1).

Stichprobe: 33 Aussagen. Darin alle 6 Interview-Codes, alle Preise, alle Ergebniszellen und 12 Payback-Zellen sowie jede Flow-Aussage.
**Ergebnis:** 19 belegt · 7 abgeleitet · 2 unbelegt · 5 falsch.

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Notiz Z. 31; xlsx Annahmen!C4 | 320 Gutachten/Jahr | CFO 1B 3.1 | belegt | Die CFO sagt: „Für Ihre Hochrechnung nehmen Sie bitte diese Zahl.“ | – |
| 2 | Notiz Z. 31 | 320 sind die „Obergrenze“ | CFO 1B 3.1 | **falsch** | Oles Flow startet bei **jeder** Mail mit Anhang (Outlook-Trigger) und bei jeder Datei im Ordner. Laborberichte kommen für alle Projekte, rund 3.500 Proben/Jahr (BL 1B 3.4a, 3.4b), nicht nur für die 320 Standardberichte. Dazu kommen 60 weitere Kurzberichte und 90 Kataster (CFO 1B 3.1). Die Wirkung in € ist klein (Oles Schritt ≈ 0,01–0,03 € je Bericht), solange es unter 2.500 Ausführungen im Monat bleibt | „Obergrenze“ streichen; Oles Schritt und die Ausführungen an der Zahl der Laborberichte festmachen, nicht an der Zahl der Gutachten. Oder ausdrücklich als Untergrenze kennzeichnen |
| 3 | Notiz Z. 28; xlsx Monat & Jahr!C15–E17 | Kostendach 1.000 €/Monat eingehalten (2,5–4,4 %) | CFO 1C 1.1 | belegt | Betrag und Quote stimmen. Dieselbe Antwort stellt aber eine Bedingung: „Nutzungsabhängige Preise ohne Obergrenze unterschreibe ich nicht.“ n8n ist gedeckelt (Recherche Q26). Ob sich die Mistral-API hart deckeln lässt, prüft die Notiz nicht | Nachweis, dass es ein hartes Ausgabenlimit gibt (beim Anbieter oder als Sperre in n8n), sonst als offenen Punkt aufnehmen (→ M3) |
| 4 | Notiz Z. 16, 54 | Schulung 5.000 € | CFO 2B 1.4 | belegt | „Schulung und Weiterentwicklung: max 5.000 Euro“ | – |
| 5 | Notiz Z. 16 | Der Rest von L ist „Personal: Kontrolle, Pflege, Betreuung, Schulung“ | CFO 1B 3.4b–d, CFO 2B 1.4 | abgeleitet | Die Codes stimmen. Betreuung ist aber **extern** (CFO 2B 1.4: „Externe Betreuung und Wartung“), kein eigenes Personal | „Personal und externe Betreuung“ |
| 6 | Notiz Z. 64; xlsx Monat & Jahr!F23 | US-Hosting ist für echte Daten unzulässig | GF 1B 3.4b | belegt | „Für den Piloten mit echten Daten: nein.“ | – |
| 7 | xlsx Preise!C4:C5 | Mistral Large 4 EU 0,77 $ / 2,31 $ | Recherche Z. 44, 107 | belegt | – | – |
| 8 | xlsx Preise!C6 | Mistral OCR EU 4,40 $ je 1.000 Seiten | Recherche §2.4 | belegt | Der höhere Wert, wie die Recherche empfiehlt | – |
| 9 | Notiz Z. 25; xlsx Preise!D7 | n8n Starter 24 €/Monat, 2.500 Ausführungen, Frankfurt | Recherche Q26 | belegt | – | – |
| 10 | xlsx Preise!C11:C12 | Claude Sonnet 5 über Vertex EU 2,20 $ / 11 $ | Recherche Q5 | belegt | – | – |
| 11 | xlsx Preise!C13, Annahmen!C21 | Tavily 0,008 $ je Credit; Suche „advanced“ = 2 Credits | Recherche Q12, Q13 | belegt | Der Flow setzt `search_depth: 'advanced'` | – |
| 12 | xlsx Annahmen!C26:E26 | Wechselkurs 1,081 $/€ „aus Preis-Recherche“ | Recherche Q33 | **falsch** | Die Recherche nennt 1,0820 (EZB, 11.12.2026). 1,081 ist aus „2 $ = 1,85 €“ zurückgerechnet. Wirkung rund 0,1 % | 1,082 eintragen |
| 13 | xlsx Annahmen!G8; Notiz Z. 72 | „Scan ohne Text?“ → Mistral OCR; OCR nur für den Scan-Anteil 0/30/100 % | Flow Ole | **falsch** | Im Flow geht der Ja-Zweig von „Scan ohne Text?“ an **„Problemfall aufbereiten“**, also an die KI-Bewertung und die Mail. Der Nein-Zweig führt über „Wie lesen?“: Bei `ki = mistral` läuft **jedes** PDF mit Textschicht durch Mistral OCR. Soll: OCR-Seiten = alle PDF-Seiten (3 / 8 / 15). Tool-Kosten dann 25,36 / 28,94 / 43,78 €/Monat statt 25,04 / 28,33 / 43,78 € (Jahr 304 / 347 / 525 €). Scans erhöhen dagegen die Problemquote | Annahme und Formel `Je Gutachten`!C20:E20 an den Flow anpassen (OCR = Laborberichte × Seiten × PDF-Anteil); Scan-Anteil in die Problemquote |
| 14 | xlsx Je Gutachten A4–A9 | Ole: drei KI-Aufrufe (liest Bericht, bewertet Problem, erklärt Fehler) | Flow Ole | belegt | Alle drei hängen am Modellschalter (Claude/Mistral). Zusätzlich gibt es „Claude liest PDF“ (Claude-Weg, PDF als Dokument, `maxTokens` 16.000). Er betrifft nur den Ausblick „Teststand heute“, der damit eher zu niedrig liegt, weil PDF-Seiten als Dokument mehr Token kosten als Text | Im Ausblick vermerken |
| 15 | xlsx Annahmen!G17 | Jassins Agent läuft nur bei Lücken | Flow Jassin | belegt | IF-Knoten „Lücken für den Agenten?“: `luecken.length > 0` | – |
| 16 | xlsx Annahmen!G18, G20 | ≤ 6 Durchgänge, ≤ 3 Suchen, 5 Treffer × 3 Ausschnitte | Flow Jassin | belegt | `maxIterations` 6, Systemtext „Höchstens 3 Suchen“, `max_results` 5, `chunks_per_source` 3. Nicht gerechnet: Der Ausgabeparser hat `autoFix: true` (bei einem Formfehler ein zusätzlicher Modellaufruf); die Ausgabe ist auf 1.500 Token je Aufruf begrenzt | Als Annahme vermerken, Wirkung gering |
| 17 | xlsx Je Gutachten!F10; Notiz Z. 81 | Im EU-Ergebnis läuft Jassins Agent mit Mistral, **ohne** Websuche | Flow Jassin, Log #30 | abgeleitet | Die Eingabe-Token je Lücke (8.000–40.000) sind mit den Suchtreffern begründet (G18), die es ohne Websuche nicht gibt. Ohne Werkzeug ist der Schritt außerdem kein Agent mehr (→ Typ-Prüfung). Die Rechnung ist damit eher zu hoch, die Bezeichnung trifft nicht zu | Im EU-Ergebnis Jassins Schritt auf 0 setzen (Lücke geht an die PL, so Z. 81) oder als „Platzhalter für eine EU-Suche“ kennzeichnen |
| 18 | Notiz Z. 74; xlsx Annahmen!A22:G23 | „Carlos Gutachten-Agent“: 4 Werkzeuge, Ausgabe „Gutachtentext + Klärungsliste“, läuft je Gutachten | Flow Carlo S50 | **falsch** | S50 ist der **V1-Klärfall-Agent**. Er startet nur, wenn zwei Parallelproben sich widersprechen (`Bauplan Agent V1.md` Z. 14; Systemtext: „Zwei Parallelproben widersprechen sich“). Er liefert JSON mit Status, Fundstellen und Optionen, keinen Gutachtentext; die Klärungsliste baut Elouan (Datenvertrag Z. 174). Laut [[Analyse Team-PoC (10.12.)]] Z. 81 ist S50 veraltet, Carlo baut jetzt den Word-Entwurf. Für diesen Schritt liegt kein Flow vor. Nur die 4 Werkzeuge stimmen (deren `workflowId` ist leer). Der Posten ist der größte Token-Block (Eingabe 82 / 67 / 56 % im Fall niedrig / mittel / hoch) | Schritt umbenennen und neu begründen: Entweder (a) Klärfall-Agent S50 mit Häufigkeit „Anteil Gutachten mit Parallelproben-Widerspruch“ (A), oder (b) Carlos aktueller Gutachten-Schritt, mit seinen tatsächlichen KI-Aufrufen (bei Carlo erfragen; 0, wenn er die Vorlage nur mit Feldern füllt) |
| 19 | xlsx Annahmen!E23, E24 | hoch: 20.000 Ausgabe-Token × Faktor 2 = 40.000 je Gutachten | Flow Carlo S50 | unbelegt | Ein Lauf schafft höchstens rund 7 Modellaufrufe × 1.500 Token (`maxTokens` 1.500, `maxIterations` 6), also etwa 10.500. 40.000 gehen nur mit mehreren Läufen je Gutachten. Die Richtung ist vorsichtig (zu hoch) | Mit M-S1 neu fassen |
| 20 | xlsx Legende!B11 | Flows „Stand 14.12.“ inkl. Carlo S50 | – | **falsch** | Die S50-Datei stammt vom 08.12. und ist laut Analyse 10.12. überholt | Datum und Status richtigstellen |
| 21 | xlsx Legende!B4 | Der Zweck umfasst Flos Flow (bauAV/mobiplan) | – | unbelegt | Für Flo gibt es weder einen Schritt noch eine Annahme, und es liegt kein Flow vor ([[Analyse Team-PoC (10.12.)]] Z. 70) | Eine Zeile „Flo: keine KI-Aufrufe angenommen (Flow liegt nicht vor), nur n8n-Ausführungen“ |
| 22 | Notiz Z. 22–29 | Ergebnistabelle (Token, €/Gutachten, Ausführungen, €/Monat, €/Jahr, Dach, Pilot) | E | belegt | Alle 24 Zellen nachgerechnet: 36.540/6.056 · 154.300/20.050 · 719.500/78.700 Token; 0,039/0,163/0,742 €; 160/320/667; 25,04/28,33/43,78 €; 300,5/340,0/525,4 €; 2,5/2,8/4,4 %; 75/170/263 € | – |
| 23 | Notiz Z. 39–50 | L bisher/neu, Unterschied und 12 Payback-Zellen | E | belegt | L neu 10.590,47 / 17.007,85 / 12.007,85 €. Paybacks alle richtig (z. B. 0,7/30 %: 16,0 · 56,7 · 27,6) | – |
| 24 | Notiz Z. 57; xlsx Payback!F15 | Probe: „bisher“ ergibt §7.2 und §8.3 | §7.2, §8.3 | belegt | 11.310 / 22.062,50 / 12.922,50 €; 12,6 / 70,0 / 20,8 und 9,6 / 29,9 / 14,9 Monate | – |
| 25 | Notiz Z. 55; Annahmen Z. 708 | „Bei Z_A = 30 % bleiben die Urteile aus §8.3“ | §8.3, §8.4 | abgeleitet | Für 400 h, 12 und 18 Monate stimmt das. **Ein CFO-Urteil kippt aber:** „Laufende Kosten ab Monat 1 gedeckt“ (CFO 2B 1.4). Soll bei 30 %: ungünstig ab k ≥ **0,55** statt 0,71, also jetzt **in** der Spanne; günstig ab 0,27 statt 0,29, Stack A o. S. ab 0,39 statt 0,42. [[Annahmen & Basiswerte]] Z. 757 und Z. 800 („ungünstig nicht in der Spanne“) werden damit falsch, sobald die Tool-Kosten übernommen sind. Außerdem wird aus „kein Payback“ bei k = 0,6 und 0,7 jetzt 163,2 bzw. 56,7 Monate | In Notiz und Hinweiskasten ergänzen; beim Übernehmen Z. 757 und Z. 800 anpassen |
| 26 | Notiz Z. 56 | Geänderte Urteile bei höherer Ersparnis: 0,7/50 % und 0,6/70 % | E | abgeleitet | Richtig, aber unvollständig: Auch **k = 0,5 / 70 %** fällt von 19,0 auf 14,0 Monate (jetzt unter 18) | Ergänzen |
| 27 | Notiz Z. 54 | Ungünstig „fällt fast auf ‚ungünstig ohne Schulung‘ zusammen“ | E | abgeleitet | L unterscheidet sich um genau 5.000 €. Die Paybacks liegen weit auseinander (0,5/50 %: 30,3 gegen 19,4; 0,7/30 %: 56,7 gegen 27,6). „Fast zusammen“ führt in die Irre | „Der Abstand ist jetzt nur noch die Schulung (5.000 €), und die wirkt stark“ |
| 28 | Notiz Z. 16 | Tool-Kosten = „rund 3–4 %“ von L | E | abgeleitet | Soll 2,8 / 3,1 / 4,4 % (Payback!B18:D18) | „rund 3–4,4 %“ oder „unter 5 %“ |
| 29 | Notiz Z. 33 | n8n = 55–96 % der Tool-Kosten | E | belegt | 54,8–95,8 % | – |
| 30 | Notiz Z. 75 | Starter reicht bis rund 94 Ausführungen je Gutachten | E | belegt | 2.500 ÷ 26,67 = 93,75 | – |
| 31 | Notiz Z. 63, 66 | Claude EU 28/38/86 €; unter 10 % des Dachs | E | belegt | 27,6 / 38,1 / 86,0 €; 8,6 % | – |
| 32 | Notiz Z. 81 | Suchbegriffe ohne Projektdaten (nur Parameter, Material, Materialklasse, Bundesland) | Flow Jassin | belegt | Code-Knoten „Lücken an den Agenten“: „Nur Parameter, Material und Land gehen hinaus“. `material` ist allerdings ein Freitext aus mobiplan | Hinweis: Freitext kann Objektbezug enthalten |
| 33 | xlsx Payback!C14:D14; Notiz Z. 54 | „ungünstig“ = Team-Workflow im Fall hoch (Mistral) | §7.2 (Logik „teuerster Stack“) | abgeleitet | Das ungünstige Ende ist jetzt billiger als Varianten, die die Notiz selbst offenlässt: Claude EU, falls Mistral den Benchmark nicht schafft (Ausblick, 86 €/Monat), und eine Datenbank (bisher Supabase 22,82 €/Monat, Z. 84). Soll mit beiden: 1.306 €/Jahr, L ungünstig 17.789 €. Die Urteile bleiben (0,7/50 % → 14,6 Monate; 0,6/70 % → 10,5; Kostendeckung bei 30 % ab k ≥ 0,57) | Ungünstig mit Claude EU + DB rechnen oder ausdrücklich sagen, dass ungünstig nur das Mengenrisiko abdeckt und nicht das Stack-Risiko |

### Mängel nach Schwere

**Schwer**
- **S1 Carlos Schritt beruht auf dem falschen Flow** (#18, #19, #20; Notiz Z. 74, xlsx Annahmen!A22:G24, Legende!B11). Der größte Token-Posten wird als „Gutachten-Agent mit Gutachtentext“ ausgegeben, gestützt auf S50. S50 ist aber ein Klärfall-Agent für Parallelproben-Widersprüche und laut Analyse 10.12. überholt. Für Carlos aktuellen Schritt gibt es keinen Flow. Die Zahl wirkt sich kaum aus (Richtung zu hoch), aber die Quellenangabe ist falsch. Wer die Flows gegenliest, findet das sofort.

**Mittel**
- **M1 Ein geändertes CFO-Urteil fehlt** (#25; Notiz Z. 55, Annahmen Z. 708). Kostendeckung ab Monat 1, ungünstig: ab k ≥ 0,55 statt 0,71. Damit stimmen Z. 757 und Z. 800 nicht mehr.
- **M2 „Ungünstig“ ist nicht mehr das ungünstige Ende** (#33). Das betrifft vor allem die Lesart „Ungünstig wird deutlich besser (−5.055 €)“. Nachgerechnet bleiben die Urteile mit Claude EU + DB gleich, die Aussage ist also robust, muss aber so begründet werden.
- **M3 Die Bedingung „festes Kostendach“ ist nicht geprüft** (#3; CFO 1C 1.1). Die Modell-API rechnet nach Verbrauch ab. Ohne Nachweis einer harten Obergrenze ist der Satz „Kostendach eingehalten“ nur zur Hälfte belegt.
- **M4 „320 als Obergrenze“ stimmt nicht** (#2). Oles Labor-Eingang verarbeitet alle eingehenden Laborberichte. Die Wirkung in € ist gering, aber die Begründung „eher zu hoch“ (Z. 77) stützt sich zum Teil darauf.
- **M5 Im EU-Ergebnis ist kein Agent mehr enthalten, ohne dass die Notiz das sagt** (#17, Typ-Prüfung). Jassins Schritt ohne Werkzeug ist ein einzelner Modellaufruf, Carlos S50 ist überholt. Die Notiz spricht trotzdem von „Jassins Agent“ und „Carlos Gutachten-Agent“.

**Leicht**
- L1 OCR-Weg in Oles Flow verkehrt beschrieben (#13). Soll 25,36 / 28,94 / 43,78 €/Monat.
- L2 Wechselkurs 1,081 statt 1,0820 (#12).
- L3 „rund 3–4 %“ statt 2,8–4,4 % (#28).
- L4 „fast zusammen“ führt in die Irre (#27).
- L5 Geändertes Urteil 0,5/70 % fehlt (#26).
- L6 Betreuung ist kein eigenes Personal (#5).
- L7 Flos Teil ohne Aussage (#21).
- L8 EU-Bedingungen nicht vollständig genannt: Der Mistral-EU-Endpunkt umfasst auch EFTA-Rechenzentren (Recherche Z. 44); Training ist nur nach Opt-out ausgeschlossen (Recherche §2.4, K1 §7). GF 1B 3.4a verlangt AVV, EU und kein Training zusammen. Die Spalte „zulässig für echte Daten? ja“ (Z. 63) braucht diese Bedingungen.
- L9 Der Ausblick „Teststand heute“ rechnet Claudes PDF-Lesen als Text-Token (#14).
- L10 `autoFix`-Zusatzaufrufe bei Jassin und Carlo sind nicht gerechnet (#16).
- L11 §8.4 „Pilot, davon Lizenzen Stack A 255–720 €“ und der Rest „Einrichtung und Beratung“ ändern sich mit 75–263 €. Das steht nicht im Hinweiskasten.

### Typ-Prüfung
Leitfrage nach [[KI-Agent vs. Chatbot vs. Workflow]]: Steht der Lösungsweg vorher fest?
- **Ole, Labor-Eingang:** Der Weg steht fest. Es ist ein Workflow mit KI-Extraktion. Die Notiz nennt ihn nicht Agent. Korrekt.
- **Jassin, Recherche-Agent:** Mit Tavily wählt das Modell Suchanfragen und Reihenfolge selbst (≤ 3 Suchen, ≤ 6 Durchgänge). Das ist ein begrenzter Agent. **Im EU-Ergebnis ist die Websuche gestrichen.** Ohne Werkzeug bleibt ein einzelner Modellaufruf, kein Agent. Die Notiz nennt ihn trotzdem „Jassins Agent“.
- **Carlo, S50:** Ein echter Agent (wählt die nächste Quelle nach dem letzten Fund), aber überholt und kein „Gutachten-Agent“. Ob Carlos aktueller Word-Schritt überhaupt ein Modell nutzt, ist offen.
- **Folge:** Das gerechnete EU-Ergebnis ist ein Workflow ohne Agent-Anteil. Das ist zulässig (Log #19), muss aber so dastehen, weil der Auftrag nach KI-Agenten fragt. Ein Workflow wird hier nicht als Agent verkauft. Die Bezeichnungen „Agent“ in Z. 73–74, 77 und 81 erwecken aber diesen Eindruck.

### Konsistenz
- **Zahlen:** Die Ergebnistabelle und der Hinweiskasten §8.4 (Z. 708) stimmen überein. Die Probe gegen §7.2 und §8.3 stimmt.
- **Widerspruch zu §8.4 und §8.7:** Z. 757 und Z. 800 sagen „ungünstig nicht in der Spanne“. Mit den neuen Tool-Kosten gilt ab k ≥ 0,55 (M1). §8.4 Z. „n8n und Supabase fest (83 €/Monat)“ widerspricht der neuen Rechnung (n8n Starter 24 €, keine Datenbank). Der Hinweiskasten sagt, dass die Tabellen bis zur Prüfung stehen bleiben. Das ist zulässig, die Liste der Stellen, die nachzuziehen sind, fehlt aber.
- **Neueste Information:** 320 (CFO 1B 3.1) ist die neueste Zahl. Beim Wechselkurs gilt der neuere Kurs 1,0820 (12.12.), nicht ein zurückgerechneter (L2).
- **Log #30:** Eingehalten. US-Varianten stehen nur im Ausblick, GitHub ist durch OneDrive ersetzt. Tavily ist weggelassen und als Entscheidung offen.
- **Problem-IDs:** keine verwendet.

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| Kernaussage: Tool-Kosten 25–44 €/Monat, Payback hängt an k und Z_A | „Sie rechnen Token für einen Workflow, der nie als Ganzes gelaufen ist: Flos Teil fehlt, Carlos Teil ist ein alter Agent, die Websuche ist gestrichen. Keine Zahl ist gemessen.“ | (1) Einen Durchlauf F00 mit Mistral EU fahren und `usage` je Aufruf sowie die Ausführungen protokollieren (Carlos Bauplan sieht das Protokoll schon vor). (2) Bis dahin die Robustheit zeigen: Selbst 10-mal so viele Token wie im Fall hoch ergeben rund 207 €/Monat (mit 10-mal OCR rund 222 €), also gut 20 % des Dachs. Die Aussage „der Payback hängt nicht an den Modellpreisen“ hält damit |
| „Ungünstig wird deutlich besser (−5.055 €)“ | „Sie haben das Stack-Risiko einfach gestrichen. Ungünstig heißt jetzt: Mistral reicht. Das ist unbewiesen.“ | Ungünstig mit Claude EU + Datenbank rechnen (L 17.789 €). Die Urteile bleiben (14,6 / 10,5 Monate). Die Lesart als „Mengenrisiko, nicht Stack-Risiko“ kennzeichnen |
| „Kostendach eingehalten“ | CFO 1C 1.1: „Nutzungsabhängige Preise ohne Obergrenze unterschreibe ich nicht.“ Die Mistral-API ist nutzungsabhängig | Ein hartes Ausgabenlimit beim Anbieter belegen (Stufe C) oder als Workflow-Sperre in n8n vorsehen, z. B. einen Monatszähler, der Aufrufe stoppt. Das schriftlich in die Eckpunkte Dauerbetrieb aufnehmen |
| EU-Ergebnis ist zulässig für echte Daten | GF 1B 3.4a: „Fehlt eins davon, ist das Thema durch.“ Der EU-Endpunkt ist in n8n nicht einstellbar, OCR auf dem EU-Endpunkt ist ungetestet, der Endpunkt umfasst EFTA, Training gibt es nur nach Opt-out | Vor TP 2 einen HTTP-Request an `api.eu.mistral.ai` (Chat und OCR) testen, das Opt-out und den AVV nachweisen und die EFTA-Frage beim Datenschutzberater als offen führen |
| Die Kostenrechnung bedient den Auftrag „KI-Agenten“ | „Im gerechneten Ergebnis steckt kein Agent mehr.“ | Im Text offen sagen: Gerechnet ist ein Workflow (Log #19). Der Agent-Anteil (Jassins Suche, gegebenenfalls ein Klärfall-Agent) steht im Ausblick, mit Kosten und EU-Hürde |

**Nachbessern:** Projektmanager (Autor von Notiz, xlsx und Hinweiskasten): S1, M1–M5, L1–L11. Carlo liefert die tatsächlichen KI-Aufrufe seines aktuellen Gutachten-Schritts (S1). Jassin bestätigt, was im EU-Ergebnis mit dem Recherche-Schritt passiert (M5).

---

## Prüfung 12.12.2026 – Kapitel Dauerbetrieb (Zweitprüfung) ([[Kapitel Dauerbetrieb – Textbausteine]], Stand 12.12.2026, Commit 5febe55; [[Leitplanken für KI-Agenten]] Z. 27)

**Prüfgegenstand:** das vom Projektmanager am 12.12. überarbeitete Kapitel (354 Zeilen), verglichen mit dem Stand c758ac9; dazu die geänderte Zeile 27 in den Leitplanken. **Geprüft gegen:** meine Mängelliste vom 11.12. (unten, S1, S2, M1–M9, L1–L16); Volltexte Iteration 1 und 3 (GF, CFO, BL); [[Annahmen & Basiswerte]] §7.2, §8.1–§8.7; [[Widersprüche & Datenlücken]] #1, UA1, UA23, UR5, UR25, UR40, UR43–UR45, UP8; [[Feedback Prof 10.12.md|Feedback Prof 10.12.]]; [[Entscheidungslog]] #9, #14, #19, #24, #26, #28, #29 und „Offene Entscheidungen“; [[Datenvertrag Team-PoC]] Kopf, F, G, H; [[Entscheidungsvorlage Asbest-Regel]] §2–§4; [[Recherche Lizenz- und Nutzungskosten K1]] §7.2, §7.3, §8; [[EU AI Act – Einordnung PoC]]; [[KI-Governance & EU AI Act]]; [[Impuls 3 – Einbettung KI-Agent]] Z. 58; [[Tool-Inventar]] §1–§7. Zeilen (Z.) beziehen sich auf das Kapitel am 12.12.2026, Volltext-Zeilen auf die Dateien in `03 Interviews/Iteration N/Volltext/`. **Schwere:** schwer / mittel / leicht.

**Urteil: abgesehen von S2 fast abgabereif.** S1 ist behoben: Gegenstand, Stufen, Rechte, Monitoring, Inventar und Prompt-Abschnitt beziehen sich jetzt auf Asbest-Berlin mit Zwischenstand. Von den 25 Mängeln vom 11.12. sind 23 behoben, M8 nur teilweise, S2 bleibt wie verabredet offen und ist ehrlich markiert. Alle neuen Interview-Codes stimmen, keine Aussage ist falsch. Neu sind **0 schwere, 4 mittlere und 6 leichte Mängel**. Die vier mittleren betreffen den Business Case im Kapitel: ein überzeichneter Kernsatz zu Asbest, die Stack-Angabe in §5, die unvollständigen EU-Bedingungen und die offene Bezugsgröße der 30 % (UR43). Jeder lässt sich mit ein bis zwei Sätzen beheben.

Stichprobe: 50 Aussagen, alle neu gegenüber c758ac9 oder bei der Überarbeitung umformuliert (rund 85 % der neuen Code-Fundstellen). Vorrang hatten Stufenplan (§3), Payback (§3, §10), §5, §8 (Vorfall) und §9 (Fehlerquote).
**Ergebnis:** 36 belegt · 11 abgeleitet (6 gekennzeichnet, 5 ohne Kennzeichnung oder überzeichnet) · 3 unbelegt · 0 falsch.

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Kap. Z. 16, 19–20 | Gegenstand Asbest ja/nein, Berlin, Zwischenstand; Typ `[offen]` | Log #28/#29; UR45 | belegt | – | – |
| 2 | Kap. Z. 29, 49 | „ein Mensch mit seinem Namen drunter“; kein Versand ohne Freigabe | GF 1A 1.2 | belegt | It. 1 GF Z. 37 | – |
| 3 | Kap. Z. 43 | Keine Gesamtaussage „gefährlicher Abfall“ | EV §2–3; `Muster KB 25-0815` P02 | belegt | EV §3 B stützt es. Hinweis: [[Datenvertrag Team-PoC]] H nennt den Ausgabewert `Befund` „(gefährlicher Abfall)“. Das widerspricht der EV, nicht dem Kapitel | DV H angleichen (Team) |
| 4 | Kap. Z. 45 | Andere Parameter mitgelesen, nicht bewertet | Log #29; DV H; EV §3 | belegt | – | – |
| 5 | Kap. Z. 46, 130 | Nur Berlin | Prof 10.12. | belegt | Feedback Prof Z. 35 | – |
| 6 | Kap. Z. 47; Leitplanken Z. 27 | Repräsentativität der Probenahme nicht beurteilen | BL 2B 1.4 | belegt | It. 1 BL Z. 476. M1 behoben, in Kapitel und Leitplanken | – |
| 7 | Kap. Z. 52 | Kein Eingriff in bauAV/DATEV auch im Dauerbetrieb | CFO 2B 1.3a; GF 2B 1.4a | abgeleitet (gekennzeichnet) | GF nennt nur den Pilot (It. 1 GF Z. 333) | – |
| 8 | Kap. Z. 56 | Zwei Aussagen „asbesthaltig“ und „≥ 0,1 %“; gelb `[offen]` | EV §4 | belegt | – | – |
| 9 | Kap. Z. 65 | GF-Stufenplan; System gehört zu Stufe 2 | GF 2B 1.5 | abgeleitet (gekennzeichnet) | Stufenplan wörtlich It. 1 GF Z. 356–360 | – |
| 10 | Kap. Z. 68 ★ | „trägt sich ein Dauerbetrieb nur mit dem Asbest-Teil bei 30 % Ersparnis nicht“ | A&B §8.7 | abgeleitet, **überzeichnet** | A&B Z. 802: „hängt an k“; Z. 695: 18 Monate im günstigen Fall ab k ≥ 0,67, also in der Spanne erreichbar. Siehe N1 | Bedingung nennen |
| 11 | Kap. Z. 68, 284 | V: 9,6 / 12,2 / 29,9 Monate; 18 Monate günstig und mittel, 12 nur günstig | A&B §8.4 | belegt (errechnet) | A&B Z. 608, 677. Ungünstig = Stack C, siehe N2 | – |
| 12 | Kap. Z. 73 | Schattenstufe misst den Asbest-Anteil | UP8 | belegt | W&D UP8: Messung in der Baseline vor dem Pilot | – |
| 13 | Kap. Z. 74 | Vier-Augen mit Blanco oder erfahrenem Kollegen | BL 1B 3.2a; BL 1A 1.5 | belegt | It. 3 BL Z. 54; It. 1 BL Z. 93 | – |
| 14 | Kap. Z. 75 | Stufe 2a „ganzer Kurzbericht“ gestützt auf Prof „Erweiterung“ | Prof 10.12. | abgeleitet, **ohne Kennzeichnung** | Feedback Prof Z. 23 meint „Gesamtgutachten / Schadstoffkataster mit mehreren Teilberichten“. Gleichsetzung mit dem Kurzbericht ist ein Schluss (A&B §8.1). N7 | `[abgeleitet]` |
| 15 | Kap. Z. 76 | Brandenburg „Erweiterung später möglich“ | Prof 10.12. | belegt | Feedback Prof Z. 35 | – |
| 16 | Kap. Z. 91 | Pilot 3 Monate; CFO früher sechs; neuere Aussage gilt | CFO 1A 1.1; CFO 1B 3.5b; GF 2B 1.4a; UA1 | belegt | It. 1 CFO Z. 20; It. 3 CFO Z. 178; It. 1 GF Z. 330. Regel „neueste Information“ richtig angewandt. M5 behoben | – |
| 17 | Kap. Z. 98 | Blanco pflegt Regeln inkl. Asbest-Regel, 3–4 h/Monat | GF 1B 3.2a | belegt | It. 3 GF Z. 63 | – |
| 18 | Kap. Z. 105 | 17–18 Mitarbeitende | W&D #1 | belegt | – | – |
| 19 | Kap. Z. 113 | Programm passt nicht, ein Projekt zur Zeit | GF 1B 1.6a | abgeleitet (gekennzeichnet) | It. 1 GF Z. 192. „Linie/Stabsstelle“ ist laut [[Impuls 3 – Einbettung KI-Agent]] Z. 58 eine Form. L11 behoben | – |
| 20 | Kap. Z. 117 | Vertreter: Kollege mit fast 20 Jahren Abfallmanagement; Haus soll nicht am GF hängen | GF 1B 3.2b; GF 1B 1.5a | belegt | It. 3 GF Z. 78; It. 1 GF Z. 167 | – |
| 21 | Kap. Z. 130 | Nur der freigegebene Stand in SharePoint | GF 1B 3.2b; BL 1B 3.5b | belegt | It. 3 GF Z. 76; It. 3 BL Z. 169 | – |
| 22 | Kap. Z. 140 | „Der Business Case rechnet aber mit Stack A“ | A&B §8.4 | **unbelegt** (zu eng) | A&B Z. 724, 730 und §7.2 Z. 322: Lizenzen 1.020–5.580 €, ungünstig = Stack C; Stack A nur günstig und als Variante „Stack A o. S.“. Kap. Z. 261 sagt selbst „Stack A und andere Stacks“. N2 | „rechnet mit drei Stacks, Leitstack A (Log #9)“ |
| 23 | Kap. Z. 141 | Mistral: EU nur über `api.eu.mistral.ai`; Speicherung und AVV offen | K1 §7.2 | belegt, **unvollständig** | K1 Z. 182–185: Endpunkt umfasst EU **und EFTA**; „kein Training“ nur per Opt-out, „nicht ab Werk“. N3 | ergänzen |
| 24 | Kap. Z. 142 | n8n Cloud: AV-Vertrag zum Gegenzeichnen | K1 §7.2 | belegt | K1 Z. 180. Ausführungsprotokolle bis 30 Tage (Z. 183) fehlen, gehören ins Löschkonzept | – |
| 25 | Kap. Z. 143 | Supabase: Region `eu-central-1` | K1 §7.2 | belegt, **unvollständig** | K1 Z. 182–183: Verarbeitung auch dort, wo Unterauftragnehmer Einrichtungen haben; Metadaten und Logs woanders. N3 | ergänzen |
| 26 | Kap. Z. 145 | Datenschutzberater prüft vor Stufe 1 | GF 1B 3.5 | belegt | It. 3 GF Z. 145, 149 | – |
| 27 | Kap. Z. 147 | Modellwechsel PoC → Pilot löst Regressionstest aus | UR40; GF 1B 3.4b | abgeleitet (gekennzeichnet) | It. 3 GF Z. 128 | – |
| 28 | Kap. Z. 149 | CFO verwaltet Schlüssel | GF 1B 3.2a | abgeleitet (als `[Vorschlag]`) | It. 3 GF Z. 65: „Benutzer und Rechte“. Schluss zulässig | – |
| 29 | Kap. Z. 151 | Laborbericht geht an den auslösenden PL; Sammelpostfach als Annahme | BL 1B 3.4b; UR25 | belegt | It. 3 BL Z. 134 | – |
| 30 | Kap. Z. 153 | Rückgabe oder Löschung nach Vertragsende | CFO 1B 3.3 | belegt | It. 3 CFO Z. 98 | – |
| 31 | Kap. Z. 159 | „Zuordnung, Asbest-Regel und Ampel sind feste Regeln (DV H)“ | DV H | **unbelegt** | DV H regelt Asbest-Bewertung, Berlin und `klaerung`, nicht die Zuordnung. Die steht nur im DV-Kopf (Z. 25, Ole). Kap. Z. 178 nennt die Zuordnung selbst als möglichen Agenten-Anteil; [[Tool-Inventar]] §3 zeigt Carlos S50 mit Mistral-Chatmodell. N5 | Quelle korrigieren, Zuordnung `[offen: UR45]` |
| 32 | Kap. Z. 197 | Testsatz mit den drei Prüffällen der Asbest-Regel | EV §4 | belegt | – | – |
| 33 | Kap. Z. 216, 219 | Sechs Wochen nur im Pilot; Kostendach statt Pilotbudget | GF 1B 3.1a; CFO 1C 1.1 | belegt (Übertragung als `[Vorschlag]`) | It. 1 CFO Z. 79. M2 behoben | – |
| 34 | Kap. Z. 223 | Operative Ebene meldet Vorfälle | KI-Governance Folie 2 | belegt | [[KI-Governance & EU AI Act]] Z. 19 | – |
| 35 | Kap. Z. 225 | CFO zieht Datenschutzberater hinzu | GF 1B 3.5 | abgeleitet (im `[Vorschlag]`-Block) | GF 1B 3.5 betrifft die Prüfung vor der Einführung, nicht Vorfälle. Als Vorschlag zulässig | – |
| 36 | Kap. Z. 225 | Meldung nach Art. 33 DSGVO binnen 72 h, „wenn ein Risiko für Betroffene besteht“ | – | **unbelegt** | Keine Quelle im Vault. Art. 33 Abs. 1 DSGVO kehrt die Schwelle um: Meldung binnen 72 h nach Bekanntwerden, **außer** die Verletzung führt voraussichtlich nicht zu einem Risiko. N6 | Wortlaut und Quelle (EUR-Lex) |
| 37 | Kap. Z. 226 | Datenschutzvorfall ist Abbruchkriterium | GF 1B 3.1a | belegt | It. 3 GF Z. 36 | – |
| 38 | Kap. Z. 236 | GF: „einen Arbeitstag und danach einen halben“ | GF 2B 1.2 | belegt | It. 1 GF Z. 304 | – |
| 39 | Kap. Z. 247, 249 | B2B-Aufträge „und deren Umsatz“; „kein Ertrag“; 6–12 Monate | CFO 1B 3.5b | belegt | It. 3 CFO Z. 173, 176, 178. L8 behoben | – |
| 40 | Kap. Z. 251 | Zwischenstand nicht beziffert; GF nennt Erklären nur allgemein | GF 1C 1.2; UA23 | belegt | It. 1 GF Z. 248 | – |
| 41 | Kap. Z. 255 | Fehlerquote: 3 von 10 mit Korrekturen, 1 von 10 zweite Runde | BL 1B 3.2b; UR5 | belegt | It. 3 BL Z. 61; als Schätzung gekennzeichnet. M3 behoben | – |
| 42 | Kap. Z. 261 | CFO hält „höchstens 20–30 T€“ für tragbar | CFO 2B 1.4 | belegt | It. 1 CFO Z. 178. L13 behoben | – |
| 43 | Kap. Z. 272 | Laufende Kosten sinken bei Asbest nicht; n8n und Supabase fest | A&B Z. 745 | belegt | Gilt für den Business Case. Im PoC ist Supabase nicht verbaut (N8) | – |
| 44 | Kap. Z. 274, 279 | Drei CFO-Kriterien; ungünstig verletzt „ab dem ersten Monat“ | CFO 1B 3.4b; CFO 2B 1.4; CFO 2B 1.5 | belegt | It. 3 CFO Z. 130; It. 1 CFO Z. 184, 200. M9 behoben | – |
| 45 | Kap. Z. 283 | Asbest: 400 h ab 52–56 %; 18 Monate nur günstig ab 67 %; laufende Kosten ungünstig nicht gedeckt | A&B §8.7 | belegt (errechnet) | A&B Z. 694, 695, 754. M7 behoben | – |
| 46 | Kap. Z. 283 ★ | „Asbest allein trägt sich nicht“; „12 Monaten erreicht er nie“ | A&B §8.7 | abgeleitet, **überzeichnet** | A&B Z. 696, 796: 12 Monate „in der Spanne nie“ (k ≤ 0,7, Z_A = 30 %); bei Z_A = 50 % reicht für 18 Monate günstig k ≥ 0,40 (Z. 688). N1 | Bedingung nennen |
| 47 | Kap. Z. 289 | 10.000 € extern sind Obergrenze | CFO 1A 1.1 | belegt | It. 1 CFO Z. 20. L14 behoben | – |
| 48 | Kap. Z. 289 | „Für den ganzen Kurzbericht ist der Payback damit zu günstig gerechnet“ | UR44 | abgeleitet, **ohne Kennzeichnung** | UR44 führt den Satz als `[abgeleitet]` mit „Fehlt der Ausbau …“. N7 | `[abgeleitet]` |
| 49 | Kap. Z. 321 | Inventar: Stack A (n8n Cloud, Mistral EU, Supabase) als Anbieter | K1; [[Tool-Inventar]] | abgeleitet (Zielstack) | Tool-Inventar §1–§2: kein Supabase im Code; n8n-Hosting unbekannt (§7); Endpunkt aus dem Export nicht prüfbar. Kein harter Widerspruch, weil das Inventar den Dauerbetrieb beschreibt. N8 | „Zielstack, im PoC nicht verbaut“ |
| 50 | Kap. Z. 330 | Stufe 2a ist kein neues Projekt | GF 1B 1.6a | abgeleitet (gekennzeichnet) | – | – |

### Stand der Mängel vom 11.12.

| Mangel | Status | Fundstelle im Kapitel (12.12.) |
|---|---|---|
| S1 Falscher Gegenstand | **behoben** | (a) Z. 16, 72, 321; (b) Stufe 2a Z. 75 mit UR44; (c) Berlin Z. 46, 130, 200; (d) Zwischenstand Z. 57, 133, 251, 321; Prompt Z. 178; Einfrieren 08.12. gestrichen |
| S2 Typ (UR45) | **offen, wie verabredet; ehrlich markiert** | Z. 19–20, 178, 185, 338. Siehe N9 |
| M1 Repräsentativität | behoben | Z. 47; Leitplanken Z. 27 |
| M2 Abbruchkriterien | behoben | Z. 213–220 |
| M3 Fehlerquote | behoben | Z. 255 |
| M4 (05.12.) | in S2 aufgegangen | – |
| M5 Pilotdauer | behoben | Z. 91 |
| M6 Schlüssel, Vorfall, Eingang, Vertragsende | behoben | Z. 149, 222–226, 151, 153, 333. Art. 33 siehe N6 |
| M7 Payback Szenario A | behoben | Z. 283–284. Kopfsatz überzeichnet, siehe N1 |
| M8 Stack und Datenort | **teilweise behoben** | Stack genannt, „keine Insel“ eingeschränkt, Modellwechsel drin (Z. 140, 147). Offen: Stack-Angabe zu eng (N2), EU-Bedingungen unvollständig (N3), Dienste des PoC außer dem Modell (N8) |
| M9 „ab dem ersten Monat“ | behoben | Z. 274, 279 |
| L1 | behoben | Z. 29, 49 |
| L2 | behoben | Z. 74, 115 |
| L3 | behoben | Z. 187 |
| L4 | behoben | Z. 208 |
| L5 | behoben | Z. 52 |
| L6 | behoben | Z. 65 |
| L7 | behoben | Z. 117 |
| L8 | behoben | Z. 236, 247, 249 |
| L9 | in M9 aufgegangen, behoben | Z. 279 |
| L10 | behoben | Z. 301, 307 |
| L11 | behoben | Z. 113 |
| L12 | behoben | Z. 105, 176 |
| L13 | behoben | Z. 261 |
| L14 | behoben | Z. 289 |
| L15 | behoben | Z. 338–345 |
| L16 | behoben | Z. 13 (Zweck Anhang), ★ |

### Neue Mängel

**Mittel**

| # | Kap. Z. | Mangel | Beleg | Vorschlag |
|---|---|---|---|---|
| N1 | 68, 283 (★) | **Kernsatz zu Asbest überzeichnet.** „Asbest allein trägt sich nicht“ und „12 Monaten erreicht er nie“ gelten nur bei 30 % Ersparnis auf dem Asbest-Teil und k ≤ 0,7. In der Spanne hält A im günstigen Fall ab k ≥ 0,67 die 18 Monate, also die harte Grenze der CFO („spätestens in 18“). Die Folgesätze in Z. 283 stimmen, der ★-Satz geht aber ohne sie in den Haupttext für den GF | A&B Z. 695–696, 796, 802 („hängt an k“); CFO 1B 3.4b (It. 3 CFO Z. 130) | „Bei 30 % Ersparnis und dem angenommenen Asbest-Anteil trägt sich Asbest allein nur im günstigsten Fall …“; in Z. 68 ebenso |
| N2 | 140 (vgl. 68, 261–270, 284) | **Stack-Angabe zu eng.** §5 sagt, der Business Case rechne mit Stack A. Er rechnet mit drei Stacks; der ungünstige Fall (L 22.062,50 €, 29,9 Monate) ist Stack C. Mit Stack A ungünstig sind es 14,9 Monate ohne und 20,5 mit Schulung. Für V ändert das das 18-Monats-Urteil in Z. 68 und 284: Mit Stack A ohne Schulung halten alle drei Fälle 18 Monate | A&B Z. 322, 724, 730, 734 | In Z. 140 „Leitstack A (Log #9); der ungünstige Fall rechnet mit Stack C“; in Z. 284 die Stack-A-Werte in einem Halbsatz |
| N3 | 141–143 | **EU-Bedingungen unvollständig.** Die Liste „Stand der Recherche“ lässt die K.-o.-Bedingung „kein Training“ weg: Bei Mistral ist sie nur per Opt-out erfüllbar, „nicht ab Werk“, nicht für Labs- und Preview-Modelle. Der EU-Endpunkt umfasst auch EFTA-Rechenzentren; der GF sagt „EU“. Bei Supabase fehlt, dass Unterauftragnehmer, Metadaten und Logs außerhalb der Region verarbeiten können | GF 1B 3.4a (It. 3 GF Z. 119: „Fehlt eins davon, ist das Thema durch“); K1 Z. 182–185, 191, 194 | je Dienst einen Halbsatz ergänzen; Z. 145 `[offen]` bleibt |
| N4 | 236 vs. 283 | **Bezugsgröße der 30 % uneinheitlich (UR43).** §9 setzt das Go-Kriterium „30 % weniger Bearbeitungszeit je Bericht“, also auf den ganzen Bericht. §10 rechnet mit 30 % auf dem Asbest-Teil (Z_A). Bezogen auf den ganzen Bericht braucht Asbest allein w ≥ 0,43, selbst bei 70 % auf dem Asbest-Teil. UR43 verlangt, beide Lesarten zu zeigen und die Festlegung als offene Entscheidung zu nennen. Das Kapitel nennt UR43 nicht | UR43; A&B Z. 650, 794; CFO 2B 1.5 (It. 1 CFO Z. 199) | Ein Satz in §9: Bezugsgröße `[offen]` (UR43), vor dem Pilot schriftlich festlegen; §10 rechnet mit dem Asbest-Teil |

**Leicht**

| # | Kap. Z. | Mangel | Vorschlag |
|---|---|---|---|
| N5 | 159 | „Zuordnung … feste Regeln ([[Datenvertrag Team-PoC]] Abschnitt H)“: DV H regelt die Zuordnung nicht. Z. 178 nennt die Zuordnung selbst als möglichen Agenten-Anteil | Quelle DV-Kopf; Zuordnung bis UR45 `[offen]` |
| N6 | 225 | Art. 33 DSGVO ohne Quelle, Schwelle umgekehrt formuliert (Pflicht gilt, außer ein Risiko ist unwahrscheinlich; Frist ab Bekanntwerden) | Wortlaut angleichen, Quelle nennen |
| N7 | 75, 289 | Zwei Schlüsse ohne `[abgeleitet]`: Prof-„Erweiterung“ = ganzer Kurzbericht (Feedback Prof Z. 23 meint Gesamtgutachten/Kataster); „Payback zu günstig gerechnet“ (UR44 führt ihn als abgeleitet) | Kennzeichnen |
| N8 | 147, 321 | Laut [[Tool-Inventar]] nutzt der PoC außer Modellen auch Mistral OCR (Verfügbarkeit auf dem EU-Endpunkt nicht geprüft, K1 §8 Nr. 3), Tavily und Gemini (Jassin), Claude und Langflow (Ole). Supabase steht in keiner Datei, das n8n-Hosting ist unbekannt (§7). §5 nennt nur den Wechsel des Modells | Z. 147 „Modell und weitere Dienste (OCR, Websuche)“; Z. 321 als Zielstack kennzeichnen |
| N9 | 20 | Log #19 verlangt, die Zulässigkeit eines Workflows „offen als mündliche Vorgabe“ zu nennen. Z. 20 zitiert #19 ohne diesen Zusatz | „(mündlich, Log #19)“ |
| N10 | 348 | Überarbeitungsnotiz „M1 steckt noch in [[Leitplanken für KI-Agenten]] §1“ ist überholt, Leitplanken Z. 27 trägt jetzt BL 2B 1.4 | Satz streichen |

Keine Reste von „Grenzwerttabelle allgemein“ gefunden: Z. 98 gibt die GF-Aussage wieder (GF 1B 3.2a), Z. 130 und 200 sagen „Berlin“, Z. 208 begründet Varianten mit Log #24. Alle Verweise „Abschnitt N“ zeigen auf den richtigen Abschnitt.

### Typ-Prüfung
Leitfrage „Steht der Lösungsweg vorher fest?“: Für Asbest ja/nein ja (DV H, EV). Das Kapitel verkauft den Workflow nirgends als Agenten. Z. 159 (ein Modellschritt), Z. 185 (feste Schritte, keine Schleifen) und DV G („Workflow, kein Agent“ für den Zwischenstand) beschreiben einen **Workflow mit KI-Extraktion**. Agenten-Teile stehen nur bedingt und mit `[offen: UR45]` da (Z. 178, 185). S2 ist damit ehrlich offen. Einzige Unschärfe: Z. 159 legt die Zuordnung schon als feste Regel fest, obwohl sie der Kandidat für einen Agenten-Anteil ist (N5).

### Konsistenz
- **W&D:** UA1, UR5, UR25, UR40, UR44, UR45, UP8 korrekt übernommen. **UR43 fehlt** (N4). „Neueste Information gilt“ bei Pilotdauer (Z. 91) und Verkaufsquote 60–70 % (Z. 278) richtig angewandt.
- **Entscheidungslog:** #26 (Prof gesetzt), #28, #29 eingehalten. #24 nur noch für Ort/Objekt/Nutzung (Z. 208), passt. #19 ohne „mündlich“ (N9). Stufenplan und Asbest-Regel als offene Entscheidungen markiert (Z. 68, 56, 339), passt zu „Offene Entscheidungen“.
- **Annahmen & Basiswerte §8:** Zahlen in §10 stimmen mit Z. 608, 677, 688–696, 745, 754 überein. Abweichung nur in der Lesart (N1) und in der Stack-Zuordnung (N2).
- **Tool-Inventar:** §5 und §12 widersprechen ihm nicht hart, weil sie den Zielbetrieb beschreiben. Sie sagen aber nicht, dass der PoC auf anderen Diensten läuft und Supabase gar nicht nutzt (N8). Log #14 verlangt dafür einen Lauf derselben 5–10 Testfälle auf dem Zielprodukt; das Kapitel verweist nur auf den Regressionstest beim Modellwechsel.
- **DV H gegen EV:** DV H nennt `Befund` „(gefährlicher Abfall)“, EV §3 und Kap. Z. 43 schließen die Gesamtaussage aus. Kein Kapitelfehler, aber im Datenvertrag nachziehen.

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| „Asbest allein trägt sich nicht“ (Z. 68, 283) | „Ihr rechnet nur 30 % Ersparnis auf dem Asbest-Teil. Eine feste Tabellenregel spart dort viel mehr. Bei 50 % hält schon k = 0,40 die 18 Monate.“ | Bedingung im Satz nennen (N1); die im PoC gemessene Ersparnis auf dem Asbest-Schritt nennen, sobald der Gesamtlauf vorliegt; UP8 als Messpunkt der Baseline |
| Stufenplan Asbest → ganzer Kurzbericht (Z. 68–75) | „Die Wirtschaftlichkeit beruht auf V, gebaut wird A. Die Ausbaukosten fehlen (UR44). Damit ist der empfohlene Dauerbetrieb nicht gerechnet.“ | Ausbaukosten als Spanne beziffern oder begründen, warum I sie deckt; Entscheidung „Stufenplan ja/nein“ im Log treffen |
| Stack A erfüllt die drei GF-Bedingungen (Z. 140–145, 321) | „Mistral trainiert ab Werk mit euren Daten, der Endpunkt schließt die Schweiz ein, und euer PoC läuft gar nicht auf Stack A.“ | Opt-out und ZDR als Voraussetzung vor Stufe 1 nennen (N3); Bedingung aus Log #14 erfüllen: 5–10 Testfälle einmal auf Mistral EU |
| 30-%-Go-Kriterium (Z. 236) | „30 % von was? Vom ganzen Bericht schafft der Asbest-Teil das nur bei großem Anteil, vom Asbest-Teil sagt es der CFO wenig.“ | UR43 im Kapitel nennen, beide Lesarten mit Ergebnis zeigen, Festlegung vor dem Pilot (N4) |
| Typ (S2) | „Das ist ein Workflow mit KI-Extraktion. Der Auftrag heißt KI-Agenten, und #19 ist nur mündlich.“ | Teamentscheidung zu UR45; #19 im Text als mündlich nennen (N9); falls möglich Bestätigung des Prof im Unterricht |

### Empfehlung
- **Projektmanager (Autor):** N1–N4 vor der Abgabe beheben, je ein bis zwei Sätze. N5–N10 nach Zeit. Danach ist das Kapitel bis auf S2 abgabereif. Eine weitere Vollprüfung ist dafür nicht nötig; eine Sichtprüfung der geänderten Sätze reicht.
- **Nutzer/Team:** S2 (UR45), Stufenplan und Asbest-Regel entscheiden; Stack für den Pilot bestätigen und Tool-Inventar §7 beantworten (n8n Cloud oder selbst gehostet). DV H an EV §3 angleichen (Befund ≠ gefährlicher Abfall).
- **Quantifizierer:** UR44 beziffern; Stack-A-Werte für V in §8.7 so ausweisen, dass das Kapitel sie übernehmen kann.

---

## Prüfung 11.12.2026 (2) – Kapitel Dauerbetrieb vor der Abgabe ([[Kapitel Dauerbetrieb – Textbausteine]], Stand 11.12.2026)

**Prüfgegenstand:** ganzes Kapitel, §1–§13, „Was noch fehlt“ und Persona-Notiz (295 Zeilen, `geprueft: nein`). Seit der Prüfung vom 05.12. (unten) ist nur §10 geändert (Commit c758ac9). Das Kapitel bedient Auftragsschritt 4, §10 auch Schritt 3. **Geprüft gegen:** Volltexte Iteration 1 und 3 (GF, CFO, BL); [[Annahmen & Basiswerte]] §7.2, §8.3–§8.5, §8.7 (und Z. 745); [[Widersprüche & Datenlücken]] #2, UA1, UR5, UR25, UR40, UR43–UR45; [[Entscheidungslog]] #19, #24–#29 und „Offene Entscheidungen“; [[Feedback Prof 10.12.md|Feedback Prof 10.12.]]; [[Analyse Team-PoC (10.12.)]]; [[Leitplanken für KI-Agenten]] §1, §2, §4, §6; [[KI-Agent vs. Chatbot vs. Workflow]]; [[EU AI Act – Einordnung PoC]]; [[Benchmarks PoC]] §0, §2, §4, A4; [[Recherche Lizenz- und Nutzungskosten K1]] (Stack A); meine Prüfung vom 05.12. (M1–M6, L1–L12). Zeilen (Z.) beziehen sich auf das Kapitel am 11.12.2026. **Schwere:** schwer / mittel / leicht.

**Urteil: nicht abgabereif.** Zahlen und Zitate stimmen. Alle §10-Codes sind belegt, alle §10-Rechnungen gehen auf. Keine Aussage ist falsch, keine simulierte Aussage steht als Fakt. Das Kapitel beschreibt aber den Dauerbetrieb des Laborwerte-Workflows aus Log #24 (ganzer Kurzbericht, Kapitel 3, 4 und 7, Einfrieren am 08.12.). Der geltende PoC-Umfang nach Log #28/#29 ist das Teilgutachten Asbest ja/nein, nur Berlin, mit Zwischenstand per Klick. Er kommt nur in §10 vor. Außerdem ist die Typfrage (UR45) weiter offen. **Von den 18 Mängeln vom 05.12. ist keiner vollständig behoben.** L9 ist nur teilweise behoben: Die Kontrolle ist jetzt mit 60–65 €/h gerechnet.

Stichprobe: 58 Einträge, davon alle 13 Code-Fundstellen in §10 (Vollprüfung) und 45 Stichproben in §1–§9 und §11–§13 (rund 75 % der übrigen Code-Fundstellen).
**Ergebnis:** 50 belegt · 6 abgeleitet (davon 1 als `[Vorschlag]` gekennzeichnet, 5 ohne Kennzeichnung) · 2 unbelegt · 0 falsch.

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Kap. Z. 218 | CFO rechnet mit 20–30 T€ im Jahr | CFO 2B 1.4 | belegt | Wortlaut: „Tragbar sind höchstens 20.000 bis 30.000 Euro“. Das ist eine Obergrenze, keine Erwartung | „hält höchstens 20–30 T€ für tragbar“ |
| 2 | Kap. Z. 222 | Lizenzen und API ≤ 1.000 €/Monat | CFO 1C 1.1 | belegt | – | – |
| 3 | Kap. Z. 223 | Externe Betreuung ≤ 3 T€ | CFO 2B 1.4 | belegt | – | – |
| 4 | Kap. Z. 224 | Kontrolle ~5 T€, gut 80 h | CFO 2B 1.4, CFO 1B 3.4c | belegt | – | – |
| 5 | Kap. Z. 225 | Schulung und Weiterentwicklung ≤ 5 T€ | CFO 2B 1.4 | belegt | – | – |
| 6 | Kap. Z. 226 | Pflege 3–4 h/Monat | GF 1B 3.2a | belegt | – | – |
| 7 | Kap. Z. 226 | 65 €/h für Blanco | CFO 1B 3.4d | belegt | – | – |
| 8 | Kap. Z. 226, 229 | Pflege als eigener Posten neben der Kontrolle | CFO 1B 3.4b | belegt | Aufzählung „Lizenzen, externe Betreuung, interne Kontrolle, Pflege“ | – |
| 9 | Kap. Z. 232 | 400 h decken „knapp 30.000 Euro“ | CFO 2B 1.5 | belegt | – | – |
| 10 | Kap. Z. 233 | 60–70 % der freien Stunden werden verkauft; neuere Aussage gilt | CFO 1B 3.4b | belegt | Regel „neueste Information“ richtig angewandt (It. 3 vor It. 1) | – |
| 11 | Kap. Z. 239 | Einführung „rund 22.000 €“; 12 Monate, spätestens 18 | CFO 1B 3.4b, 3.4d | belegt | 3.4d: „gut 12.000 Euro“ für 200 h; 12.500 € ist die Rechnung 100 × 65 + 100 × 60, stimmt | „10.000 € extern“ ohne Code: CFO 1A 1.1 / CFO 2B 1.5 ergänzen (leicht) |
| 12 | Kap. Z. 240 | Kein Azure-Abo, sonst Kostenposten | CFO 1B 3.2e | belegt | – | – |
| 13 | Kap. Z. 243 | Netto rechnen; Amortisation ab Dauerbetrieb | CFO 1B 3.4a, 3.4b | belegt | – | – |
| 14 | Kap. Z. 23 | Zitat „ein Mensch mit seinem Namen drunter“ | GF 1A 1.2 | belegt | – | – |
| 15 | Kap. Z. 26 | „Alles, was das Haus verlässt …“ | GF 2B 1.3 | abgeleitet | Wortlaut steht in GF 1A 1.2, nicht in GF 2B 1.3 (L1 vom 05.12., offen) | GF 1A 1.2 ergänzen |
| 16 | Kap. Z. 27–28 | Schreiben nur nach Freigabe; DATEV nur Exporte | CFO 2B 1.3a | belegt | – | – |
| 17 | Kap. Z. 38–40 | Keine Bewertung, keine Handlungsempfehlung, kein AVV-Schlüssel in Grenzfällen | GF 2B 1.3 | belegt | – | – |
| 18 | Kap. Z. 41 | Repräsentativität der Probenahme nicht beurteilen | GF 2B 1.3 | **unbelegt** | Steht nicht bei GF 2B 1.3, sondern bei BL 2B 1.4 („die Beurteilung, ob die Probenahme repräsentativ war“). M1 vom 05.12., offen | Code BL 2B 1.4 |
| 19 | Kap. Z. 42, 44 | Keine Signatur im eANV; keine Preise und Vergabe | GF 2B 1.3 | belegt | – | – |
| 20 | Kap. Z. 43 | Kein Versand an Kunden oder Behörden | GF 2B 1.3 | abgeleitet | „Kunden“ steht in GF 1A 1.2 (L1, offen) | GF 1A 1.2 ergänzen |
| 21 | Kap. Z. 45 | „Das sind zwei verschiedene Dinge.“ | GF 1B 3.3b | belegt | – | – |
| 22 | Kap. Z. 46 | Keine Änderung in bauAV oder DATEV | GF 2B 1.4a | abgeleitet | GF 2B 1.4a gilt „während des Piloten“. Für den Dauerbetrieb trägt nur CFO 2B 1.3a (L5, offen) | `[abgeleitet]` oder GF-Code nur für den Pilot |
| 23 | Kap. Z. 48 | Darf: Plausibilität, Grenzwertvergleich, Fristen | GF 1A 1.2, BL 2B 1.4 | belegt | BL 2B 1.4 nennt „das Alter der Analysen und andere Fristen“ | – |
| 24 | Kap. Z. 55 | Stufenplan des GF mit weiter / anpassen / stoppen | GF 2B 1.5 | belegt | – | – |
| 25 | Kap. Z. 55 | „Der Laborwerte-Workflow gehört zur zweiten Stufe.“ | – | abgeleitet | ohne Kennzeichnung (L6, offen) | `[abgeleitet]` |
| 26 | Kap. Z. 62 | PoC mit erfundenen Fällen | GF 1B 3.4b | belegt | Beleg „Log #24“ ist überholt, siehe S1 | Log #28/#29 |
| 27 | Kap. Z. 63 | Datenschutz, Versicherer, Zustimmung der Auftraggeber, Baseline | GF 1B 3.5, GF 1B 3.1b, CFO 1B 3.3, CFO 2B 1.2 | belegt | – | – |
| 28 | Kap. Z. 64 | Vier-Augen-Prinzip mit Blanco „oder einem erfahrenen Kollegen“ | BL 1A 1.5 | belegt | BL 1A 1.5 trägt nur „Vier-Augen-Prinzip mit mir“. Die Kollegen stehen in BL 2B 1.4 und BL 1B 3.2a (L2, offen; gilt auch für Z. 103) | BL 1B 3.2a ergänzen |
| 29 | Kap. Z. 66 | Vollbetrieb ausgeschlossen, Unterschrift eines Ingenieurs | GF 1A 1.2, GF 1B 3.1b | belegt | – | – |
| 30 | Kap. Z. 71 | 600–900 €, 2–3 Wochen, drei Wochen vor dem Pilot | GF 1B 3.5 | belegt | – | – |
| 31 | Kap. Z. 72 | Zitat „Fehlt eins davon, ist das Thema durch.“ | GF 1B 3.4a | belegt | – | – |
| 32 | Kap. Z. 73 | Zitat „Ohne diese Antwort starten wir nicht.“ | GF 1B 3.1b | belegt | – | – |
| 33 | Kap. Z. 75 | Abbruchkriterien unterschrieben von Blanco, CFO und GF | GF 1B 3.1a | belegt | – | – |
| 34 | Kap. Z. 76 | Baseline vier Wochen; 20–30 Vorgänge | CFO 2B 1.2, CFO 1A 1.4 | belegt | – | – |
| 35 | Kap. Z. 77 | Blanco räumt die Bausteine auf; nur SharePoint | BL 1B 3.1 | belegt | – | – |
| 36 | Kap. Z. 79 | GF höchstens drei Monate; CFO zuletzt „dreimonatiger Pilot“ | GF 2B 1.4a, CFO 1B 3.5b | belegt | Zitate stimmen. `[offen]` „strittig“ widerspricht aber UA1 (3 Monate) und der Regel „neueste Information“ (M5 vom 05.12., offen) | siehe Mängel |
| 37 | Kap. Z. 79, 155 | „CFO Iteration 1“: sechs Monate; monatlich kündbar, keine Vorauszahlung | – | belegt | Steht in CFO 1A 1.1 und CFO 2B 1.5 (Volltext It. 1, Z. 194). Ohne Code (L3, offen) | Codes eintragen |
| 38 | Kap. Z. 86–88 | Rollen: Blanco fachlich, CFO kaufmännisch, Anbieter Technik; kein IT-Mitarbeiter | GF 1B 3.2a | belegt | – | – |
| 39 | Kap. Z. 89 | Vertretung; letzter freigegebener Stand | GF 1B 3.2b | belegt | – | – |
| 40 | Kap. Z. 90, 97 | Entscheidung durch GF; ohne CFO keine Unterschrift | GF 2B 1.4b | belegt | – | – |
| 41 | Kap. Z. 93 | 17–18 Mitarbeitende | – | **unbelegt** | ohne Quelle; Widerspruch #1 (L12, offen) | Quelle oder Verweis auf #1 |
| 42 | Kap. Z. 105 | „Vertreter wird benannt“; Haus soll nicht am GF hängen | GF 1B 3.2b, GF 1B 1.5a | belegt | Der GF hat den Kollegen mit rund 20 Jahren im Abfallmanagement schon im Blick (L7, offen) | ergänzen |
| 43 | Kap. Z. 118 | Nur der freigegebene Stand in SharePoint | GF 1B 3.2b, BL 1B 3.5b | belegt | – | – |
| 44 | Kap. Z. 125 | „Es bleibt bei Exporten und Dateien. Eine neue Insel entsteht nicht.“ | GF 1A 1.3 | abgeleitet (als `[Vorschlag]`) | Das GF-Zitat ist belegt. §10 Z. 222 rechnet aber mit Stack A: n8n Cloud und Supabase „fest“ ([[Annahmen & Basiswerte]] Z. 745). Siehe Mangel M8 | siehe Mängel |
| 45 | Kap. Z. 141 | Labor C kürzt auf „P7“ | BL 1B 3.4b | belegt | – | – |
| 46 | Kap. Z. 142 | Asbest positiv gegen „nicht nachgewiesen“ wird immer geklärt | BL 1B 3.5a | belegt | – | – |
| 47 | Kap. Z. 144 | Fundstelle je Wert, Ampel, eigene Word-Vorlage | BL 1A 1.5 | belegt | – | – |
| 48 | Kap. Z. 162 | 5 %, gut 80 h, rund 5.000 €; Stichproben durch Blanco; PL-Prüfung zählt in die Bearbeitungszeit | CFO 1B 3.4c | belegt | – | – |
| 49 | Kap. Z. 175 | Fünf bis acht Zeilen im Jahr, alle paar Jahre ein Umbau | BL 1B 3.5b | belegt | – | – |
| 50 | Kap. Z. 177 | Testsatz erfunden; Blanco bietet anonymisierte echte Fälle an | GF 1B 3.4b, BL 2B 1.5 | belegt | – | – |
| 51 | Kap. Z. 180 | „Die Abbruchkriterien des Piloten gelten im Dauerbetrieb weiter“ | GF 1B 3.1a | abgeleitet | Der GF setzt sie für den Pilot. „10.000 € extern“ (Z. 186) und „sechs Wochen Eingewöhnung“ (Z. 183) passen nicht auf den Dauerbetrieb. Ohne Kennzeichnung (M2 vom 05.12., offen) | `[Vorschlag]`; zwei Kriterien anpassen |
| 52 | Kap. Z. 181–187 | Sieben Kriterien | GF 1B 3.1a | belegt | Inhalt vollständig und richtig | – |
| 53 | Kap. Z. 197, 199 | Zitat „einen Arbeitstag … einen halben“; Durchlaufzeit | GF 2B 1.2 | belegt | – | – |
| 54 | Kap. Z. 204–208 | 73 → 80 %; Liste wird neu eingeführt; B2B; 6–12 Monate | CFO 1B 3.5b | belegt | Z. 206 ohne „und deren Umsatz“ (L8, offen) | ergänzen |
| 55 | Kap. Z. 251 | Heutige inoffizielle Nutzung von ChatGPT | GF 1B 3.3a | belegt | 3.3a: mündliche Regel, „Ob sich jeder immer daran hält, weiß ich nicht“. „Inoffizielle Nutzung“ wörtlich in 3.3b | – |
| 56 | Kap. Z. 263 | Eine Seite KI-Regel, Entwurf CFO, Datenschutzberater; offizielles Werkzeug | GF 1B 3.3b | belegt | – | – |
| 57 | Kap. Z. 272 | Mündliche Regel: keine Namen, Adressen, Objektbefunde | GF 1B 3.3a | belegt | – | – |
| 58 | Kap. Z. 278 | Nur ein internes Projekt zur Zeit | GF 1B 1.6a | belegt | – | – |

### Zahlen in §10 (nachgerechnet)

| Stelle | Kapitel | Nachrechnung | Ergebnis |
|---|---|---|---|
| Z. 227, 229 | Obergrenzen „rund 28 T€“ | 12 + 3 + 5 + 5 + 3,12 = 28,12 T€ | stimmt |
| Z. 222–227 | L 11.310–22.062,50 € | günstig 1.020 + 3.000 + 4.950 + 0 + 2.340 = 11.310; ungünstig 5.580 + 3.000 + 5.362,50 + 5.000 + 3.120 = 22.062,50 | stimmt mit §7.2/§8.4 |
| Z. 232 | 400 × 72 € | 28.800 € | stimmt |
| Z. 233 | 17,3–20,2 T€ | 400 × 72 × 0,6 = 17.280; × 0,7 = 20.160 | stimmt mit §8.5 |
| Z. 234 | 556–648 h für 28 T€ | 28.000 / 50,4 = 555,6; 28.000 / 43,2 = 648,1 | stimmt mit §8.5. Mit 28.120 € wären es 558–651 h (Rundung, kein Mangel) |
| Z. 235 | 18 Monate: 515–858 h | (11.310 + 22.000 × 12/18) / 50,4 = 515,4; (22.062,50 + 22.500 × 12/18) / 43,2 = 857,9 | stimmt mit §8.3 |
| Z. 235 | 12 Monate: 661–1.032 h | 33.310 / 50,4 = 660,9; 44.562,50 / 43,2 = 1.031,5 | stimmt mit §8.3 |
| Z. 235 | 400 h: 18 Monate in keinem Fall | günstig: 22.000 / ((400 × 50,4 − 11.310) / 12) = 29,8 Monate | stimmt mit §8.5 |
| Z. 236 | k-Schwelle 52–56 % | 400 / 768 = 0,521; 400 / 720 = 0,556 | stimmt mit §8.3 |
| Z. 236 | V: 9,6 / 12,2 / 29,9 Monate | günstig 22.000 / (27.397,2 / 12) = 9,6; ungünstig 22.500 / (9.041,5 / 12) = 29,9; mittel 12,2 nach §8.7 | stimmt mit §8.7 |
| Z. 239 | I 22.000–22.500 € | 100 × 65 + 100 × 60 + 10.000 = 22.500 | stimmt mit §8.4 |

**Alle Zahlen in §10 stimmen.** Die Mängel in §10 liegen in der Deutung (M7, M9, L13).

### Mängel nach Schwere

**Schwer**

| # | Datei, Zeile | Mangel | Fundstelle | Vorschlag |
|---|---|---|---|---|
| S1 | Kap. Z. 16, 17, 62, 131, 136, 153, 165–173, 269, 287 | **Falscher Gegenstand.** Das Kapitel beschreibt den Dauerbetrieb des Laborwerte-Workflows nach Log #24: ganzer Kurzbericht, „Kapitel 3, 4 und 7 vorbefüllen“ (Z. 136), System-Prompt „beim Einfrieren am 08.12.“ nach [[Benchmarks PoC]] §2 (Z. 131, 287), Schleifengrenze A4 (Z. 153). Seit 10.12. gilt nach Log #28/#29 (Prof gesetzt, #26): PoC = Teilgutachten Asbest ja/nein, nur Berlin, Zwischenstand per Klick, Gesamtgutachten nur als Erweiterung. Davon steht nur in §10 etwas (Z. 236, 239). Es fehlen: (a) der Asbest-Zuschnitt im Gegenstand, in der Stufentabelle und im Inventar; (b) eine Stufe „Ausbau vom Asbest-Teil zum ganzen Kurzbericht“ mit eigener Go-Entscheidung, obwohl §10 selbst zeigt, dass nur der ganze Kurzbericht die CFO-Kriterien erreicht (Log „Offene Entscheidungen“, Umfang im Business Case); (c) „nur Berlin“ als Grenze der Regeltabelle in Pilot und Regressionstest; (d) der Zwischenstand per Klick in Rechten (§5), Monitoring (§9) und Inventar (§12). Die Benchmarks v5.2 messen den Klärfall-Agenten S50, den nach [[Analyse Team-PoC (10.12.)]] Z. 20 niemand mehr baut. Ob am 08.12. ein Prompt eingefroren wurde, ist im Vault nicht nachweisbar. Leitfrage „passt das Kapitel zum PoC-Umfang Asbest-Berlin?“: **nein** | Log #28, #29; [[Feedback Prof 10.12.md\|Feedback Prof 10.12.]] Z. 24–35; [[Widersprüche & Datenlücken]] UR43, UR44, UR35; [[Analyse Team-PoC (10.12.)]] Z. 20, 107 | Z. 16 und Stufe 0 auf Log #28/#29 umstellen. Ausbaustufe Asbest → ganzer Kurzbericht in §3 aufnehmen, Ausbaukosten als `[offen]` (UR44). „Nur Berlin“ in §5/§8. Zwischenstand in §5, §9, §12. §6 und „Was noch fehlt“ #2 auf den Prompt des Asbest-PoC beziehen oder das Datum streichen |
| S2 | Kap. Z. 16, 129–153; ganzes Kapitel | **Typ nicht festgelegt, Agentenrahmen ohne Agent.** Das Kapitel sagt nirgends, ob im Dauerbetrieb ein Agent läuft. §6/§7 behandeln das System wie einen Agenten: System-Prompt mit Eskalation, „höchstens sechs Schleifen“ nach A4. A4 ist ein K.-o.-Kriterium nur für V1, die Agent-Variante ([[Benchmarks PoC]] Z. 565). Nach [[Analyse Team-PoC (10.12.)]] Z. 17–21 enthält kein Strang einen Agenten. Asbest ja/nein ist eine Tabellenregel (Log „Offene Entscheidungen“ Z. 45). UR45 ist offen. Der Auftrag heißt „Einsatzbereiche für KI-Agenten“. M4 vom 05.12. war mittel. Jetzt ist der Mangel schwer, weil der Agent, auf den sich A4 bezog, entfallen ist | [[KI-Agent vs. Chatbot vs. Workflow]] (Faustregel, „Falle für die Präsentation“); UR45; Log #19 (nur mündlich) | Typ in §1 festlegen, sobald UR45 entschieden ist. Bei „Workflow“: offen so nennen, mit #19 begründen und die Schleifengrenze streichen oder auf einen benannten Agenten-Anteil beschränken. Bei einem Agenten-Anteil (z. B. Zuordnung „P7“): A4 nur auf diesen Anteil beziehen. **Die Entscheidung trifft Nutzer/Team, nicht der Autor** |

**Mittel**

| # | Datei, Zeile | Mangel | Fundstelle | Vorschlag |
|---|---|---|---|---|
| M1 | Kap. Z. 41 | Code GF 2B 1.3 für Repräsentativität (unbelegt). Seit 05.12. offen | BL 2B 1.4 | BL 2B 1.4. Auch in [[Leitplanken für KI-Agenten]] §1 |
| M2 | Kap. Z. 180–187 | Pilot-Abbruchkriterien als GF-Aussage auf den Dauerbetrieb übertragen; „10.000 € extern“ und „sechs Wochen“ passen nicht. Seit 05.12. offen | GF 1B 3.1a | `[Vorschlag]`; Pilotbudget durch das Kostendach CFO 1C 1.1 ersetzen |
| M3 | Kap. Z. 212 | „`[offen]` Fehlerquote heute“, obwohl BL eine Schätzung gibt: etwa 3 von 10 mit Korrekturen, 1 von 10 mit zweiter Runde. UR5 setzt sie als Vergleichswert. Seit 05.12. offen | BL 1B 3.2b; UR5 | Schätzung als Ausgangswert nennen |
| M5 | Kap. Z. 79 | Pilotdauer „strittig“, obwohl UA1 drei Monate setzt (Blanco plus ein PL, 200 h) und CFO 1B 3.5b neuer ist als CFO 1A 1.1 / 2B 1.5. Seit 05.12. offen | W&D #2, #9, UA1 | „3 Monate (UA1)“, Widerspruch in einem Satz |
| M6 | ganzes Kapitel | Es fehlen: IT-Sicherheit und Schlüssel (wer hält API-Schlüssel und Dienstkonten), Ablauf bei einem Vorfall, Eingangskanal (Sammelpostfach, UR25) und Rückgabe oder Löschung bei Vertragsende (CFO 1B 3.3). Seit 05.12. offen | KI-Governance Folie 4; UR25; CFO 1B 3.3 | je ein bis zwei Sätze, gekennzeichnet |
| M7 | Kap. Z. 236 | **Szenario A ohne Payback-Aussage.** Für den Asbest-Teil nennt das Kapitel nur die 400-h-Schwelle (k > 0,52–0,56). Laut §8.7 erreicht A bei 30 % Ersparnis den Payback in 12 Monaten nie, in 18 Monaten nur im günstigen Fall ab k ≥ 0,67. Paybackwerte stehen nur für V, obwohl der PoC A baut. Außerdem heißt es, V „erreicht den Payback im … mittleren Fall (12,2)“. 12,2 Monate verfehlen die 12-Monats-Vorgabe und halten nur „spätestens 18“ | [[Annahmen & Basiswerte]] §8.3, §8.7; CFO 1B 3.4b | Je einen Satz zu A (12 Monate nie, 18 nur günstig ab k ≥ 0,67) und zu V („12 Monate nur günstig, 18 Monate günstig und mittel“) |
| M8 | Kap. Z. 125, 269; vgl. Z. 222 | **Stack und Datenort passen nicht zu den Kosten.** §5 sagt „Es bleibt bei Exporten und Dateien. Eine neue Insel entsteht nicht.“ Im Inventar stehen Anbieter und Serverort auf `[offen]`. §10 rechnet aber mit Stack A: n8n Cloud, Mistral EU und Supabase, „n8n und Supabase fest“ ([[Annahmen & Basiswerte]] Z. 745). Supabase ist ein eigener Datenspeicher und darf laut Recherche dort verarbeiten, wo Unterauftragnehmer Einrichtungen haben (K1 Z. 182, P24). Damit ist GF 1B 3.4a nicht abgeglichen. UR40: Der PoC läuft auf Claude/Gemini, also wechselt das Modell vor dem Pilot. Das Kapitel nennt diesen Wechsel nicht | GF 1A 1.3, GF 1B 3.4a; UR40; [[Recherche Lizenz- und Nutzungskosten K1]] Z. 84–88, 182, 196 | Stack nennen, den die Kosten unterstellen. Datenort je Dienst als Voraussetzung vor Stufe 1 (Z. 70 ff.). Modellwechsel PoC → Pilot als Auslöser des Regressionstests (Z. 170) ausdrücklich nennen. „Keine neue Insel“ einschränken |
| M9 | Kap. Z. 234 | Das Kapitel sagt, 400 h decken die laufenden Kosten „außer im ungünstigen Fall“. Es fehlt, dass das ein ausdrückliches CFO-Kriterium verletzt: „Die laufenden Kosten müssen ab dem ersten Monat des Dauerbetriebs durch den Nutzen gedeckt sein.“ War L9 vom 05.12. Mit der neuen 400-h-Rechnung ist es mittel | CFO 2B 1.4 (Volltext It. 1, Z. 184) | Kriterium nennen und der Rechnung zuordnen |

**Leicht**

| # | Datei, Zeile | Mangel | Vorschlag |
|---|---|---|---|
| L1–L8, L10–L12 | wie 05.12. (Z. 26/43, 64/103, 155, 175, 46, 55, 105, 206, §11, 101, 93) | unverändert offen; Zeilen sind gleich geblieben | wie 05.12. |
| L13 | Kap. Z. 218 | „rechnet mit 20–30 T€“; die CFO sagt „tragbar höchstens“ | Wortlaut übernehmen |
| L14 | Kap. Z. 239 | „10.000 € extern“ ohne Code | CFO 1A 1.1 / CFO 2B 1.5 |
| L15 | Kap. Z. 286–289 | „Was noch fehlt“: #2 hängt am Einfrieren vom 08.12. (S1). #4 „Prüfung durch den Prüfer“ ist zweimal erledigt (05.12., 11.12.) | Liste nachziehen |
| L16 | Kap. Kopf Z. 12–17 | Nach [[Feedback Prof 10.12.md\|Feedback Prof 10.12.]] gilt für den Bericht ein Umfang von 10.000 Zeichen. Laut Folgerung der Notiz (Z. 44, Team, nicht Prof) werden diese Bausteine „nur noch als Anhang“ geführt. Das Kapitel sagt nicht, welche Teile in den Haupttext kommen | Ein Satz zum Zweck: Anhang; Kernsätze für den Haupttext markieren |

**Markierungen:** `[errechnet]` (Z. 227, 229, 231) und `[abgeleitet]` (Z. 103, 175) stimmen. Ohne Kennzeichnung bleiben die Schlüsse in Z. 46, 55 und 180.

### Typ-Prüfung

Leitfrage: Steht der Lösungsweg vorher fest? **Ja.** Der Weg lautet: Laborwert lesen, Probe zuordnen, Asbest ja/nein nach Tabellenregel, Ampel, Entwurf. Das ist ein **Workflow mit KI-Extraktion**. Offen könnte der Weg nur bei der Zuordnung einer gekürzten Probennummer („P7“, BL 1B 3.4b) sein. Diesen Teil baut nach [[Analyse Team-PoC (10.12.)]] aber niemand als Agenten. Das Kapitel nennt das System nicht Agent; es heißt dort „Laborwerte-Workflow“. Mit System-Prompt, Eskalation und Schleifengrenze trägt es aber den Rahmen eines Agenten (S2). Nach der Definition von [[KI-Agent vs. Chatbot vs. Workflow]] ist das kein Etikettenschwindel im Wortlaut. In der Sache verkauft es einen Workflow aber mit den Kontrollen eines Agenten. Log #19 erlaubt „Workflow“ als Ergebnis. #19 beruht nur auf einer mündlichen Aussage ohne schriftlichen Beleg.

### Konsistenz

- **[[Annahmen & Basiswerte]]:** Alle §10-Zahlen stimmen mit §7.2, §8.3, §8.4, §8.5 und §8.7. Die alte Angabe „höchstens rund 28 T€“, die §8.4 rügt, ist durch die Spalte Business Case ersetzt. Die Deutung zu Szenario A ist unvollständig (M7).
- **[[Widersprüche & Datenlücken]]:**
  - UR44 ist richtig zitiert (Z. 239).
  - UR43 (Bezug der 30-%-Hürde) wird nicht genannt. Z. 197 bezieht die 30 % auf „je Bericht“, ohne zu sagen, ob der ganze Bericht oder der Asbest-Teil gemeint ist. Das gehört zu S1.
  - UA1 (M5), UR5 (M3), UR25 (M6) und UR40 (M8) sind nicht beachtet.
  - UR45 ist offen (S2).
- **[[Entscheidungslog]]:**
  - #26 (der Prof gilt als gesetzt) und #28/#29 sind im Kapitel außer in §10 nicht umgesetzt (S1).
  - #19 deckt einen Workflow, verlangt aber eine Begründung im Bericht ([[Analyse Team-PoC (10.12.)]] Z. 21).
  - Die Persona-Notiz (Z. 292) ist korrekt gekennzeichnet.
- **Leitplanken:** Alle eingehalten.
  - Freigabe durch einen Menschen: §1, Z. 66.
  - EU-Datenschutz: Z. 72, mit der Lücke M8.
  - Pilot extern ≤ 10 T€: Z. 186, 239.
  - Lizenzen ≤ 1.000 €/Monat: Z. 154, 203, 222.
  - DATEV tabu: Z. 28, 121.
- **Simulierte Aussagen:** Keine `[simuliert]`-Aussage steht als Fakt. Das simulierte CFO-Argument aus §8.3 ist nicht übernommen.
- **EU AI Act (§11) gegen [[EU AI Act – Einordnung PoC]]:**
  - Stimmt überein: kein Anhang I oder III, Art. 4 seit 02.02.2025, mildere Fassung seit 27.07.2026, VO (EU) 2026/1744, „wohl auch Anbieter“, Art. 50 Abs. 2 offen.
  - Offen bleibt L10: „minimal“ ist die Einteilung der Vorlesung, die Art.-6-Leitlinien liegen nur als Entwurf vor, und eine Neuprüfung bei neuem Zweck fehlt.
  - Für den Asbest-Zuschnitt ändert sich an der Einordnung nichts.
  - Quellen: EUR-Lex und Kommission (Stufe A). Die Quellenregel ist eingehalten.

### Gegenpositionen

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| Dauerbetrieb des „Laborwerte-Workflows“ (S1) | „Ihr beschreibt den Dauerbetrieb eines Systems, das ihr nicht gebaut habt. Euer PoC ist Asbest ja/nein für Berlin. Wo stehen Teilgutachten, Zwischenstand und der Ausbau?“ | Gegenstand auf Log #28/#29 umstellen; Ausbaustufe mit Go-Entscheidung; Zwischenstand und „nur Berlin“ aufnehmen. Eine Fragerunde gibt es nicht mehr (#27). Klären lässt sich nur im Unterricht |
| Typ (S2) | „Wo entscheidet hier ein Agent? Ihr habt einen Workflow mit Prompt. Schritt 4 verfehlt den Auftrag ‚KI-Agenten‘.“ | UR45 entscheiden. Entweder offen „Workflow“ nach #19, dann #19 beim Prof bestätigen lassen, weil es nur mündlich belegt ist. Oder einen kleinen Agenten-Anteil bauen und messen (z. B. Zuordnung „P7“) und nur darauf A4 anwenden |
| Wirtschaftlichkeit des Dauerbetriebs (§10, M7, M9) | „Der Asbest-Teil allein trägt sich nach eurer eigenen Rechnung nicht: Payback in 12 Monaten nie, laufende Kosten ab Monat 1 nicht sicher gedeckt (CFO 2B 1.4). Warum sollte die CFO unterschreiben?“ | Offen sagen: Der Dauerbetrieb lohnt sich nur als Stufenplan bis zum ganzen Kurzbericht. Die Ausbaukosten sind `[offen]` (UR44). w (UP8) in der Pilot-Baseline messen. Vorher keine Empfehlung „Dauerbetrieb nur Asbest“ |
| Datenschutz und Stack (M8) | „Ihr rechnet mit n8n Cloud und Supabase, schreibt aber ‚keine neue Insel‘ und ‚Anbieter offen‘. Erfüllt Stack A die drei Bedingungen des GF?“ | Stack nennen. Den Datenort je Dienst (Mistral EU-Endpunkt, n8n Cloud, Supabase `eu-central-1`, Unterauftragnehmer) als Voraussetzung vor Stufe 1 aufnehmen |
| Blancos Zeit (§4, vom 05.12.) | „Alles hängt an Blanco, und der Vertreter ist der GF, der nicht mehr der Engpass sein will.“ | Benannten Vertreter einsetzen (L7). Blancos gewonnene Prüfzeit gegenrechnen (BL 1B 3.2a) |

### Empfehlung

**Abgabereif: nein.** Vor der Abgabe am 16.12. nötig:
1. S1: Gegenstand, Stufen, Rechte, Monitoring und Inventar auf Asbest-Berlin mit Zwischenstand umstellen; Ausbaustufe aufnehmen.
2. S2: Den Typ festlegen, sobald UR45 entschieden ist. §6/§7 daran anpassen.
3. M1–M3, M5, M6 vom 05.12. einarbeiten. Die meisten sind Ein-Satz-Korrekturen.
4. M7–M9 in §10 und §5 ergänzen.

Die leichten Mängel können nachgezogen werden, wenn das Kapitel nur als Anhang dient (L16). Die Codes sollten aber stimmen, weil der Prof im Anhang nachliest.

**Nachbessern:**
- Projektmanager als Autor des Kapitels. Rolle P4 ist laut [[Analyse Team-PoC (10.12.)]] Z. 22 unbesetzt.
- S2: Entscheidung durch Nutzer/Team (UR45).
- M1 in [[Leitplanken für KI-Agenten]] §1: wer die Leitplanken verantwortet.

---

## Prüfung 11.12.2026 – PoC-Umfang Asbest-Berlin: [[Widersprüche & Datenlücken]], [[Schwachstellen]], [[Annahmen & Basiswerte]] §8, [[Entscheidungsvorlage Asbest-Regel]]

**Prüfgegenstand:** Änderungen vom 11.12. nach [[Entscheidungslog]] #28/#29 und [[Feedback Prof 10.12.md|Feedback Prof 10.12.]]: Widersprüche & Datenlücken (Kopf Z. 21–25, Zählung Z. 176, Abschnitt 0 Z. 182–200, UA24, UP2, UR33–UR42), Schwachstellen (Nachtrag Z. 21–29, S53 Z. 111), Annahmen & Basiswerte (Hinweis Z. 26–28, §8 Z. 590–756; Vermerk [[Problemkosten]] Z. 372), Entscheidungsvorlage Asbest-Regel (neu, 68 Z.). **Geprüft gegen:** Volltexte Iteration 1 und 3 (BL, CFO, GF), Muster KB 25-0815 (pdftotext), [[Feedback Prof 10.12.md|Feedback Prof 10.12.]], [[Grenzwerte Berlin Brandenburg – Entscheidungslogik]], [[Muster – Kurzbericht Schadstofferkundung]], [[Datenvertrag Team-PoC]] Z. 129–131, `werte.js` (Ole), `kern.js` und `grenzwerte_regeln_BE_BB.json` (Jassin). Alle Zahlen in §8.3–8.7 und §8.4 nachgerechnet (rund 60 Werte).

**Urteil:** Keine falsche Interviewzahl, alle Rechnungen in §8 stimmen. Die Mängel liegen in der Deutung: Der Schluss „Szenario A reißt 400 h und Payback“ steht ohne seine Bedingung da und hängt an der am schwächsten begründeten Annahme (w ≤ 0,5). Die Entscheidungsvorlage begründet eine Abweichung vom Muster mit dem Muster.

Stichprobe: 38 Aussagen von rund 120 belegpflichtigen Aussagen in den neuen Zeilen (Schwerpunkt neue Zeilen).
**Ergebnis:** 33 belegt · 3 abgeleitet (2 ohne Kennzeichnung) · 1 unbelegt · 1 falsch.

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | W&D Z. 229 (UA24) | Labor A, Asbest und KMF, rund 50 % von rund 3.500 Proben | BL 1B 3.4a | belegt | – | – |
| 2 | W&D Z. 229 | bauAV ohne Feld „Berichtstyp“, 320 über Auftragsart/Leistungspositionen | CFO 1B 3.1 | belegt | – | – |
| 3 | W&D Z. 229 | Muster: 6 Proben, 2 Labore | Muster-Notiz Z. 18 | belegt | Zeilenangabe stimmt | – |
| 4 | W&D Z. 236 (UP2) | Labor C rund 15 %, Ausweich/Express, lässt Projektnummer „manchmal“ weg, „spannendster Fall“ | BL 1B 3.4a, 3.4b | belegt | – | – |
| 5 | W&D Z. 279 (UR33) | TRGS 519 „über 0,1 %“ (Z. 43) gegen LAGA M 23 „≥ 0,1 M.-%“ (Z. 44); LAGA-Volltext nicht gelesen (Z. 159) | Entscheidungslogik | belegt | Alle drei Zeilenangaben stimmen | – |
| 6 | W&D Z. 279 | Zwei belegte Regeln: ungünstigere Gehaltsklasse gilt; positiv gegen „nicht nachgewiesen“ = Klärfall | BL 1B 3.5a | belegt | – | – |
| 7 | W&D Z. 280 (UR34) | „Befund passt nicht zum Baujahr“ als Klärpunkt; Baujahr ist Input der Vorbereitung | BL 1B 3.3a, 1B 1.1a | belegt | – | – |
| 8 | W&D Z. 281 (UR35) | Laborauftrag aus der bauAV als PDF per Mail; Kurier oder selbst gebracht; Laufzeiten 5–10 WT / 1–3 T / 2–3 Wo. | BL 1B 1.1c, 1.1d | belegt | – | – |
| 9 | W&D Z. 281 | „Probenversand und Probeneingang werden nirgends erfasst“ | – | abgeleitet | Schluss aus dem Schweigen der Interviews; niemand sagt es. Nicht gekennzeichnet | `[abgeleitet: in keinem Interview genannt]` |
| 10 | W&D Z. 282 (UR36) | Laborbericht trägt Labor-Auftragsnr., Projektnr. als Kundenreferenz, Proben- und Labornr. | BL 1B 3.4b | belegt | – | – |
| 11 | W&D Z. 284 (UR38) | Projektordner auf dem Dateiserver, nur Vorlagen/Bausteine/Grenzwerttabelle in SharePoint | CFO 1B 3.2a | belegt | Widerspruch zum Bau zu Recht benannt | – |
| 12 | W&D Z. 285 (UR39) | rund 1.000 Eingangsrechnungen, vor allem von Laboren | CFO 1A 1.2 (2B 1.2) | belegt | „vor allem von Laboren“ steht nur in 1A 1.2 | – |
| 13 | W&D Z. 286 (UR40) | Mit echten Daten nur AV-Vertrag und EU-Server | GF 2B 1.4a, GF 1B 3.4a | belegt | Titel „Anbieter außerhalb der EU“ trifft das Kriterium nicht: Der GF nennt das Herkunftsland „zweitrangig“, maßgeblich sind AVV, Verarbeitung in der EU und kein Training | Titel auf „Verarbeitung außerhalb der EU“ ändern, drittes Kriterium (kein Training) ergänzen |
| 14 | W&D Z. 287–288 (UR41, UR42) | Objekttypen „ggf.“; 10.000 Zeichen | Prof 10.12. §4, §1 | belegt | – | – |
| 15 | SW Z. 22 | Laborauftrag entsteht in der bauAV | BL 1B 1.1c, 1B 1.1a Schritt 5 | belegt | Korrektur von S53 ist richtig | – |
| 16 | SW Z. 22 | bauAV führt Probenzahl je Projekt; lesend ja, schreibend nur mit Freigabe | CFO 2B 1.2, 2B 1.3a | belegt | – | – |
| 17 | SW Z. 22 | Im Pilot keine Eingriffe in die bauAV | GF 2B 1.4a | belegt | – | – |
| 18 | SW Z. 24 | „Asbest liefert vor allem Labor A“ | BL 1B 3.4a | abgeleitet | BL nennt nur Labor A = Asbest und KMF. Dass C und D kaum Asbest liefern, sagt niemand. Plausibel, aber nicht gekennzeichnet | `[abgeleitet]` ergänzen |
| 19 | SW Z. 24 | S50: Kleberproben im Flur, Erklärung im Altgutachten | BL 1B 3.3c | belegt | – | – |
| 20 | SW Z. 25 | Ob Labor C Asbest analysiert, ist nicht belegt | BL 1B 3.4a | belegt | Korrekt als `[Annahme offen]` geführt | – |
| 21 | AB Z. 612 | Probenanteil, nicht Berichtsanteil; Asbest nicht von KMF getrennt | BL 1B 3.4a | belegt | – | – |
| 22 | AB Z. 614 | Standardberichte: Wohnungen, Treppenhäuser, Keller, Dächer, Einzelräume in Schulen/Kitas | CFO 1B 3.1 | belegt | – | – |
| 23 | AB Z. 621 | h = 7,5–8 h je Standardbericht | BL 1B 3.2c | belegt | – | – |
| 24 | AB Z. 599 | Kriterien gelten „für den Dauerbetrieb“, PoC ohne Payback | CFO 2B 1.5 | belegt | Gliederung der Antwort trennt Pilot- und Dauerbetriebsbedingungen | – |
| 25 | AB Z. 600 | Im Pilot wird die 30-%-Hürde gemessen, inkl. Prüfzeit | CFO 2B 1.5, 1A 1.4, 1B 3.4c | abgeleitet | Gedeckt: 30 % „im Pilotprozess, nachgewiesen an echten Vorgängen“ (2B 1.5), Messung inkl. Prüfzeit (1A 1.4, 1B 3.4c). Trennung PoC/Pilot/Dauerbetrieb trägt | – |
| 26 | AB Z. 601 | Payback ab Start Dauerbetrieb, Pilotnutzen zählt nicht | CFO 1B 3.4a | belegt | – | – |
| 27 | AB Z. 707 | 400 h decken „knapp 30.000 Euro“; neuer: 60–70 % verkauft | CFO 2B 1.5, 1B 3.4b | belegt | 400 × 90 × 0,8 = 28.800 € stimmt; Regel „neueste Information“ eingehalten | – |
| 28 | AB Z. 677 | Pilot intern 200 h, gut 12.000 € | CFO 1B 3.4d | belegt | Zahl stimmt; Zeilenkopf „6 Monate“ siehe Konsistenz | – |
| 29 | AB Z. 680 | Datenschutzberater 600–900 € | GF 1B 3.5 | belegt | – | – |
| 30 | AB Z. 726 | Kunde fragt ständig nach, PL sieht von Hand nach; GF nennt Erklären nur ohne Zahl | Prof 10.12. §2, GF 1C 1.2 | belegt | – | – |
| 31 | EV Z. 26 | Muster Kap. 5.2: „Spuren“ ohne sichere Aussage über 0,1 Ma.-%; vorsorglich (ungünstigster Fall) | Muster KB | belegt | Kürzung „asbest- […] haltig“ zulässig. Auch „Nachbeprobung möglich“ (Z. 40) steht in 5.2 | – |
| 32 | EV Legende | Legende ¹: jeder Nachweis = asbesthaltig, abfallrechtlich gefährlich ab 0,1 Ma.-%; Klassen nach VDI 3866 Bl. 5 | Muster Tab. 2 | belegt | – | – |
| 33 | EV Z. 28 | Parallelproben-Regeln | BL 1B 3.5a | belegt | – | – |
| 34 | EV Z. 29 | Baujahr-Rückfrage; Erkundungspflicht vor 31.10.1993 | BL 1B 3.3a; Entscheidungslogik Z. 67 | belegt | – | – |
| 35 | EV Z. 15–17 | Jassin: `lo > g` (Z. 119–120), „Spuren“ offen, Regeltabelle Z. 52 `[Annahme, wie Muster-KB]`; Datenvertrag Z. 129–131 | Code, Datenvertrag | belegt | Alle Fundstellen stimmen | – |
| 36 | EV Z. 15 | Ole: „Spuren“ → `positiv` → **Befund** | `werte.js` Z. 71 | unbelegt | Z. 71 liefert nur die Klasse `positiv`. Eine Ableitung „Befund“ für Asbest gibt es in Oles Code nicht (`bewertung.js` bewertet keine Asbestklassen) | „`positiv` (keine Befundlogik)“ |
| 37 | EV Z. 41 | „nachgewiesen ohne Gehalt = gelb … entspricht dem ungünstigsten Fall im Muster“ | Muster Legende, Farblegende | **falsch** (Begründung) | Muster: rot = „Schadstoff nachgewiesen“, und jeder Nachweis führt zur Einstufung als asbesthaltig. Der ungünstigste Fall im Muster ist rot, nicht gelb. Spalte „Asbest ja“ stimmt, die Ampel nicht. Gleiches gilt für „Zahl < 0,1 % = gelb“ (Z. 43) | Als bewusste Abweichung vom Muster kennzeichnen und begründen, oder rot setzen |
| 38 | Problemkosten Z. 372 | Vermerk 90–384 h, k = 0,125–0,5 | §8.3 | belegt | konsistent mit §8 | – |

### Rechnungen §8 (nachgerechnet)
- **Stimmen:** alle Zellen der Tabelle §8.3 (F, verkaufte h, Payback inkl. Nachfragedeckel 840 h), kritische k für 400 h (0,52–0,56 / 0,31–0,33 / 0,22–0,24), 12 und 18 Monate, Kostendeckung ab Monat 1, §8.5 (DB 17.280–20.160 €, Reste, Paybacks 29,9–62,0 Mon.), §8.6 (62 h, 2.673–3.118 €), 17,5–35 % und w ≥ 0,43, Pilot-Rest 8.180–8.868 € bei 6 Monaten.
- **Z. 676:** „Summe Aufbau PoC 0–120 €“ lässt die Zeile „≤ 3 €“ Mistral (Z. 675) weg. Richtig: 0–123 €. Leicht.
- **Z. 752:** „12 Monate erst ab Z_A ≈ 70 %“ ist ungenau. Bei k = 0,5 reicht im günstigen Fall Z_A ≈ 52 % (die Zeile nennt selbst 12,6 Monate bei 50 %). Leicht.
- **Begründung u/w (Z. 618–619):** nicht zirkulär, aber schwach. (a) Die Obergrenze w = 0,5 ist ein Probenanteil, der KMF enthält, umgedeutet in einen Schreibzeitanteil; der Text räumt selbst ein, dass sich die Schreibzeit nicht wie die Proben verteilen muss. (b) Die Untergrenze 0,25 ist „die Hälfte davon“, ohne Beleg. (c) Derselbe 50-%-Anker steckt in u und in w, geht also doppelt in k = u × w ein. (d) Laut #29 werden alle Parameter mitgelesen (Z. 593); gespart wird damit auch Abtippzeit außerhalb des Asbest-Teils, k ist eher unterschätzt. Die Spannen sind als **A** gekennzeichnet und als Pilot-Messfrage benannt (Z. 623); das ist korrekt.
- **n8n-Preise (Z. 673):** nicht geprüft (Anbieterseite, Abruf 11.12.).

### Typ-Prüfung
- **S53 (SW Z. 111):** Workflow, feste Ereignisse (Auftrag, Versand, Bericht eingegangen). Mit dem Maßstab vereinbar.
- **Asbest-Regel (EV):** Tabellenregel, Lösungsweg steht vorher fest: Workflow ohne KI im Bewertungsschritt. Die Vorlage nennt sie nirgends Agent. Korrekt.
- **§8 und Register:** keine Agent-Behauptung in den neuen Zeilen. **Aber:** Abschnitt 0 sagt selbst, dass UP1 im neuen Umfang kein Testobjekt hat und die Agent-Frage an S50 hängt, „die im neuen Umfang niemand baut“ (W&D Z. 193). Der Agent-Anteil im PoC Asbest-Berlin ist damit nicht mehr benannt (siehe Gegenposition 2).

### Konsistenz
- **Pilotlaufzeit:** AB Z. 677 „Pilot (6 Monate, nur Berlin)“ widerspricht UA1 (W&D Z. 206: 3 Monate) und AB Z. 600 („3–6 Monate“). Z. 679 rechnet beide Laufzeiten, Z. 682 (Rest 8.180–8.868 €) nur 6 Monate; bei 3 Monaten wären die bekannten Posten 877–1.460 €, der Rest 8.540–9.123 €. Mittel.
- **Asbest „nachgewiesen ohne Gehalt“:** UR33 (W&D Z. 279) führt „= Befund“ als Annahme nach dem Muster; die EV (Z. 41) schlägt gelb vor und beruft sich ebenfalls auf das Muster. Beide können nicht dem Muster entsprechen. Mittel (zusammen mit #37).
- **Abschnitt 0 (W&D Z. 187):** UR42 steht unter „PoC relevant“, der eigene Text (Z. 288) sagt „nicht für den PoC“. UP5 steht in Z. 187 und Z. 193, UR23 in Z. 191 und Z. 195, UR24/UR26 in Z. 187 und Z. 195; die Achsen (Relevanz, Status) sind gemischt. Leicht.
- **Zählung:** 24 UA, 6 UP, 42 UR (W&D Z. 25, Z. 176) abgezählt, stimmt. UR36–UR40 sind durchgehend als **Entwurf Team** mit Pfad in `07` geführt, nicht als Fakt. Gut.
- **Altbestand:** W&D Z. 180 „UR20–UR32“ gegen Z. 303 „UR20–UR31“. Leicht, nicht vom 11.12.
- **Wikilinks:** Alle Ziele existieren. `[[Feedback Prof 10.12.]]` ohne `.md`-Alias steht noch in AB Z. 593 und Z. 726 (außerhalb des Prüfumfangs auch in [[Entscheidungslog]] Z. 39). Das Team hat dieselbe Form in SW Z. 29 als defekt korrigiert. Leicht.
- **Hinweiskasten AB Z. 27:** „reißt bei 30 % … die 400-h-Hürde und der Payback“ ohne die Bedingung k ≤ 0,5. In §8.3 steht sie. Mittel (siehe Gegenposition 1).
- „Neueste Information gilt“ ist eingehalten: 60–70 % (CFO 1B 3.4b) vor 2B 1.5; Payback ab Dauerbetrieb (1B 3.4a); 200 h (1B 3.4d).

### Mängel nach Schwere
| Schwere | Datei:Zeile | Mangel | Fundstelle |
|---|---|---|---|
| schwer | – | keiner | – |
| mittel | AB Z. 27 (auch Z. 744) | „reißt 400 h und Payback“ ohne Bedingung k ≤ 0,5; kritisches k 0,52–0,56 liegt knapp über der Annahmegrenze | §8.3 eigene Rechnung |
| mittel | AB Z. 619 | Begründung w = 0,25–0,5: Obergrenze umgedeuteter Probenanteil inkl. KMF, Untergrenze ohne Beleg, Anker doppelt in u und w, Mitlesen aller Parameter nicht berücksichtigt | BL 1B 3.4a; Log #29 |
| mittel | AB Z. 677, 682 | Pilot „6 Monate“ gegen UA1 (3 Monate); Rest nur für 6 Monate gerechnet | W&D Z. 206; GF 2B 1.4a |
| mittel | EV Z. 41, 43 | gelb für „nachgewiesen ohne Gehalt“ und „< 0,1 %“ mit dem Muster begründet, das rot vorsieht; widerspricht UR33 | Muster Legende ¹ und Farblegende; W&D Z. 279 |
| leicht | AB Z. 676 | Summe Aufbau ohne ≤ 3 € | AB Z. 675 |
| leicht | AB Z. 752 | „erst ab Z_A ≈ 70 %“; richtig ≈ 52 % bei k = 0,5 | §8.3 |
| leicht | AB Z. 593, 726 | Link `[[Feedback Prof 10.12.]]` | SW Z. 29 |
| leicht | SW Z. 24; W&D Z. 281 | zwei Ableitungen ohne `[abgeleitet]` | BL 1B 3.4a; BL 1B 1.1c/d |
| leicht | W&D Z. 286 | UR40-Titel nennt Herkunft statt Verarbeitungsort | GF 1B 3.4a |
| leicht | EV Z. 15 | „→ Befund“ bei Ole nicht im Code | `werte.js` Z. 71 |
| leicht | W&D Z. 187 | UR42 unter „PoC relevant“; Mehrfachnennungen in Abschnitt 0 | W&D Z. 288 |

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| Szenario A reißt 400 h und Payback (AB Z. 27, §8.3) | „Ihr Ergebnis hängt allein an w ≤ 0,5. Diese Grenze ist ein Probenanteil, der KMF enthält, kein Zeitanteil. Ab k = 0,52–0,56 hält A die 400 h. Und wenn der Agent alle Parameter mitliest, spart er Abtippzeit auch außerhalb des Asbest-Teils.“ | Aussage als bedingt formulieren („bei k ≤ 0,5“), Spannenrechnung bis w = 0,7 ausweisen, w in der Baseline-Zeitaufschreibung messen (vier Wochen, CFO 2B R2 1.2): Asbest-Teil gegen Rest je Bericht |
| Agent oder Workflow im Asbest-PoC (Typ) | „Asbest ja/nein ist eine Tabellenregel. Der Lösungsweg steht vorher fest. Wo ist hier der Agent?“ Die Agent-Frage hing an S50 und Labor C (UP2); dass Labor C Asbest liefert, ist unbelegt, UP1 hat kein Testobjekt mehr (W&D Z. 193) | Agent-Anteil im neuen Umfang benennen und messen (z. B. Lesen uneinheitlicher Labor-PDFs, Klärfälle aus BL 1B 3.5a) oder offen als Workflow mit KI-Leseschritt ausweisen; Benchmarks auf den neuen Umfang nachziehen |
| Asbest-Ampel gelb bei „nachgewiesen ohne Gehalt“ (EV Z. 41) | „Das Muster des Prof ist gesetzt und sagt rot = nachgewiesen. Ihr weicht ab und behauptet, es sei der ungünstigste Fall im Muster.“ | Entweder rot setzen oder die Abweichung offen als Teamentscheidung begründen (fehlender Gehalt verhindert nur die Abfall-Einstufung, nicht die Einstufung asbesthaltig) |
| 30-%-Hürde wird im Pilot gemessen (AB Z. 600, 661) | „Welcher Prozess ist der Pilotprozess? Bezogen auf den ganzen Bericht bringt Asbest höchstens 17,5–35 %. Ohne festen Dauerbetrieb-Umfang sind eure Erfolgskriterien nicht ‚vorher schriftlich fixiert‘ (CFO 2B R2 1.5).“ | Vor dem Pilot festlegen, ob Z_A oder Z (ganzer Bericht) gemessen wird und welcher Umfang in den Dauerbetrieb geht; im Bericht beide Lesarten mit Ergebnis zeigen |

## Prüfung 05.12.2026 – [[Grenzwerte Berlin Brandenburg – Entscheidungslogik]] (Recherche-Agent, Stand 05.12.2026)

**Prüfgegenstand:** Drei Kernergebnisse (Z. 13–16), Quellenstufen (Z. 18), Tabellen 1a–1e (Z. 31–92), Kasten „Boden ≠ Abfall“ (Z. 95), Entscheidungsbaum (Z. 99–131), Merkmal-Tabelle (Z. 139–147) und Case-Belege (Z. 191). **Geprüft gegen:** Q1 als Text (pdftotext -layout; dazu eine zweite, tabellentreue Extraktion `vh2022.md` im Scratchpad für die verschobene HBCD-Zeile), Merkblatt 2 und 4 (`99 Quellen/Behörden & Recht/`, nur gelesen), TRGS 519 und 521 (Texte aus der Recherche), Volltext GF und BL Iteration 1, Muster KB. Online-Stichproben: BBodSchV Anl. 2 (Q21), ErsatzbaustoffV Anl. 1 (Q11), LfU Bayern (Q4), VO (EU) 2022/2400 (Q7), Senatsseite Asbest (Q17). **Nicht geprüft:** Q5, Q6, Q10, Q12 (§ 19 ErsatzbaustoffV), Q13, Q14, Q15, Q16 (VV TB Bln, Formblatt Asbest-Richtlinie), Q18, Q19, Q20. PAK-Werte in Tab. 1 und 4 hat der Projektmanager schon bestätigt und ich habe sie nicht wiederholt.

**Urteil: Keine falsche Zahl. Alle 23 geprüften Zahlenwerte stimmen mit der Quelle überein.** Die Mängel liegen in der Deutung: Kernergebnis 2 ist zugespitzt und widerspricht der eigenen Tabelle (Z. 31). In Z. 147 wird die gesetzte Vorgabe des Dozenten umgedeutet, ohne dass das gekennzeichnet ist. Das Urteil „stimmt nicht“ bei Vermietung/Eigentum ist stärker, als der Beleg trägt. Ein Verwertungsweg für Boden (BBodSchV §§ 6–8) fehlt.

Stichprobe: 40 Aussagen (alle Kernaussagen Z. 14–16, Tabellen Z. 31–60 vollständig mit Ausnahme von Z. 44 und Z. 59, eine Auswahl aus 1c–1e, alle 5 Merkmale und die Case-Belege).
**Ergebnis:** 26 belegt · 12 abgeleitet (davon 5 ohne Kennzeichnung oder zu stark formuliert) · 2 unbelegt · 0 falsch.

| # | Datei | Aussage (kurz) | Code/Quelle | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Z. 14 | „Die wichtigste Frage ist … der Zweck“ | – | abgeleitet | Eigene Gewichtung aus 1a–1e. Sachlich gedeckt, aber die Wertung „wichtigste“ ist nicht als Schluss gekennzeichnet | `[abgeleitet]` ergänzen |
| 2 | Z. 14 | Eigene Werte je Zweck, oft für denselben Stoff | Q1, Q8, Q16, Q21 | abgeleitet | Gedeckt, z. B. Asbest: 0,1 % Abfall (Q1 Tab. 1, TRGS 519 Nr. 18) gegen 500 F/m³ Raumluft (TRGS 519 Nr. 14.5) | – |
| 3 | Z. 15 | GF und Muster: PAK gefährlich ab 100 mg/kg in BE/BB | GF 1C 1.4; Muster KB 25-0815 | belegt | GF wörtlich: gilt „in beiden ab 100 mg/kg als gefährlich“; Muster Z. 44 ebenso | – |
| 4 | Z. 15 | 100 mg/kg „stimmt **nur** für nicht mineralische Abfälle“ | Q1 | abgeleitet, **zu stark** | Widerspricht Z. 31 der eigenen Notiz und Q1 Schritt 1: Tab. 1 (100 mg/kg OS) gilt für **alle** Abfälle. Tab. 4 kommt bei mineralischen Abfällen **zusätzlich** hinzu und ist strenger. Außerdem ist Tab. 4 eine **Vermutungsregel** für HP 14 terrestrisch („besteht die Vermutung“, Q1 Nr. 3.3 Schritt 5). Die Ist-Prozess-Notiz Z. 37 formuliert das schon korrekt | Neu fassen: „gilt für alle Abfälle; für mineralische Abfälle greift zusätzlich die strengere Vermutungsschwelle aus Tab. 4“ |
| 5 | Z. 15 | Bauschutt 20, Boden 30 mg/kg TS | Q1 Tab. 4 | belegt | vom PM schon bestätigt; Abgrenzung Boden ≤ 50 Vol.-% mineralische Fremdbestandteile steht in Q1 Schritt 5 | – |
| 6 | Z. 15, 45, 47 | Bayern 1.000 mg/kg, auch für Boden und mineralische Abfälle, kein Gebrauch der Abweichungsbefugnis | Q4 | belegt | LfU-PDF wörtlich: „16 PAK nach EPA im Feststoff) von 1.000 mg/kg“, Werte „auch für Bodenmaterial und mineralische Abfälle“. Grundlage sind die LAGA-Hinweise, Stand 02/2024 | – |
| 7 | Z. 15 | Länderunterschied „sogar größer als im Interview genannt“ | – | abgeleitet | Zulässig, aber verglichen werden OS (Bayern Feststoff) und TS (BE/BB Tab. 4) und nur die PAK-Summe. Einzelstoffe nach LAGA-Hinweisen Tab. 2 (z. B. BaP) sind nicht verglichen | Bezugsbasis nennen; BaP-Schwelle in Bayern prüfen oder Aussage abschwächen |
| 8 | Z. 16 | Bundesland ändert den Grenzwert | Q1, Q4; GF 1C 1.4 | belegt | – | – |
| 9 | Z. 16 | Nutzung, Größe, Lage, Eigentum ändern die Abfall-Grenzwerte nicht | Q1 | abgeleitet | Negativbefund nachvollzogen: Tab. 1–4 unterscheiden nur nach Abfallart, nicht nach Nutzung oder Eigentum. Einschränkung (Vornutzung → Regelvermutung, Anl. III Nr. 149) nennt die Notiz selbst in Z. 141 | – |
| 10 | Z. 16 | Merkmale ändern Pflichten, Zuständigkeit, Verwertungsweg | Q2 MB 2/4 | belegt | MB 4: > 500 m³ / > 20 t, 20 t je Jahr und Schlüssel, Bezirk oder im WSG Ref. II C; MB 2: private Haushalte von der Nachweisführung ausgenommen. § 19 ErsatzbaustoffV nicht geprüft | – |
| 11 | Z. 16, 127 | „Nur beim Boden“ hängen Werte direkt von der Nutzung ab | Q21 | abgeleitet | BBodSchV-Werte geprüft und korrekt. „Nur“ hängt an der Definition von „Wert“: Die Raumnutzung verschiebt bei Asbest die Punktzahl und damit die Dringlichkeitsstufe. Die PCB-Richtlinie bezieht sich auf dauerhaft genutzte Räume (Z. 81) | Definition „Wert“ offenlegen |
| 12 | Z. 31 | Tab. 1 gilt für alle Abfälle, Schritt 1 | Q1 S. 14 | belegt | – | – |
| 13 | Z. 33–34 | Asbest/Keramikfasern 1.000, KMF 10.000 mg/kg OS, HP 7 | Q1 Tab. 1 | belegt | – | – |
| 14 | Z. 35 | Schwermetalle Tab. 1, Summenregel 2.500 / 1.000 | Q1 Tab. 1, Schritt 2 | belegt | Kleinigkeit: Zink steht in Q1 unter „Weitere Stoffe“, nicht unter „Schwermetalle nach AVV“ | optional |
| 15 | Z. 36 | Tab. 4 = Werte der höchsten Materialklasse ErsatzbaustoffV | Q1 Schritt 5; Q11 | belegt | RC-3 = 20, BM-F3 = 30 / 0,5 online bestätigt | – |
| 16 | Z. 37–38 | PCB7 0,5; Pb 700, As 150, Cd 10, Zn 1.200 mg/kg TS | Q1 Tab. 4 | belegt | – | – |
| 17 | Z. 39 | PCB gesamt 50 mg/kg OS = PCB6 10 | Q1 Tab. 3.1 | belegt | – | – |
| 18 | Z. 40 | HBCD 30.000 mg/kg OS, HP 10 | Q1 Tab. 3.2 | belegt | In der Layout-Extraktion verschoben. Die tabellentreue Extraktion zeigt HBCD „HP 10“ **ohne** X (das X gehört zu PCP). Damit stimmt auch Z. 55 | – |
| 19 | Z. 41 | Bauschutt aus Anlagen mit WGK ≥ 2 gefährlich | Q1 Anl. III Tab. 2 Nr. 149 | belegt | Beispiele Galvanik, Kfz, Gaswerk stehen so drin; „Regelvermutung“ = Q1 Nr. 3.2 | – |
| 20 | Z. 42 | KMF aus Abriss gefährlich, aus Neubau nicht | Q1 Nr. 167 | belegt | – | – |
| 21 | Z. 43 | Asbest-Abfall gefährlich über 0,1 % | Q8 Nr. 18 | belegt | – | – |
| 22 | Z. 47 | BE/BB „inhaltsgleich abgestimmt“ | Q1 S. 1 | belegt | Änderung 06.10.2023 betrifft nur Hg/Tl im Eluat; für PAK ohne Belang (offener Punkt 2 korrekt) | – |
| 23 | Z. 55 | HBCD POP-Grenze 500 mg/kg, Überprüfung auf ≤ 200 bis 30.12.2027 | Q7 | belegt | 200 ist ein Ziel für eine mögliche Absenkung, kein geltender Wert. Die Notiz sagt das richtig | – |
| 24 | Z. 56 | Berlin: Annahmeanalysen reichen nicht für die Einstufung | Q2 MB 4 | belegt | – | – |
| 25 | Z. 57–58 | RC-1/2/3 10/15/20; BM-0 3, BM-0* 6, BM-F2 9, BM-F3 30 | Q11 | belegt | BM-F0* und BM-F1 (je 6 / 0,15) fehlen. Unvollständig, aber nicht falsch | Zeile ergänzen |
| 26 | Z. 60 | Überschreitung Tab. 4 → Wiedereinbau generell ausgeschlossen | Q2 MB 4 | belegt | – | – |
| 27 | Z. 67 | Asbest-Erkundung bei Baubeginn vor 31.10.1993 | Q2 MB 4 | belegt | – | – |
| 28 | Z. 68–71 | TRGS 519 10.000 / 100.000 F/m³, 4 Personenstunden; TRGS 521 1996/2000, 50.000 F/m³, Ausgabe 05/2026 | Q8, Q9 | belegt | Stände (01/2014, geändert 28.02.2025; Mai 2026) stimmen | – |
| 29 | Z. 89–92 | BBodSchV BaP 0,5/1/1/5; PCB6 0,4/0,8/2/40; Pb/As; PAK15 0,2 µg/l | Q21 | belegt | alle Werte online bestätigt | – |
| 30 | Z. 95 | Haufwerk wird nach VH 2022 und ErsatzbaustoffV bewertet, nicht nach Nutzung der Herkunftsfläche | Q2 MB 4 S. 4–5 | abgeleitet, **unvollständig** | MB 4 belegt nur die Bewertung nach VH. Es fehlt der Verwertungsweg, bei dem Bodenmaterial auf oder in eine durchwurzelbare Bodenschicht gebracht wird. Dafür gelten BBodSchV §§ 6–8 mit Vorsorgewerten (eigene Kenntnis, in dieser Prüfung nicht am Normtext nachgeprüft). Lage und Nutzung des **Einbauorts** zählen dort | Prüfen und ergänzen oder ausdrücklich ausschließen |
| 31 | Z. 141 | Gewerbe/privat: „stimmt teilweise“ | Q1 Nr. 149; Q21; MB 2; Q13 | abgeleitet | Teile (1) und (3) belegt (MB 2: „mit Ausnahme privater Haushalte“). Teil (2) setzt „Gewerbe“ (Auftraggeber) mit „Gewerbegrundstück“ (Flächennutzung) gleich. Das ist ein Schluss, kein Beleg. Q13 Abs. 4 nicht geprüft | Gleichsetzung kennzeichnen |
| 32 | Z. 142 | Kita/Schule: „stimmt teilweise“ | Q16, Q20, Q21 | abgeleitet | BBodSchV-Spalte belegt. 25 Punkte im Formblatt (Q16) und „Kinder eingerechnet“ (Q20) habe ich nicht geprüft. Urteil durch die übrigen Belege gedeckt | – |
| 33 | Z. 143 | Größe: „stimmt nicht (für Werte)“ | MB 4; Q8 | abgeleitet | Alle genannten Pflichten belegt (MB 4 Z. 48, 128, 275; TRGS 519). Urteil gedeckt | – |
| 34 | Z. 144 | Lage: „stimmt teilweise“ | Q1, Q4, Q12, MB 4 | abgeleitet | (a) belegt. (b) Zuständigkeit Berlin belegt; die stärkere Case-Quelle fehlt: GF 1C 1.4 (BB: LfU für gefährliche, untere Abfallbehörde für nicht gefährliche Abfälle, „jeder Landkreis tickt etwas anders“). (c) angreifbar, siehe #30 | GF 1C 1.4 als Beleg ergänzen; (c) nach Prüfung von #30 anpassen |
| 35 | Z. 145 | Vermietung/Eigentum: „**stimmt nicht**“ | Q17; Q13 | abgeleitet, **zu stark** | Das Zitat aus Q17 stimmt wörtlich. Es spricht aber von **Nutzungsart**, nicht von Eigentumsform, und trägt das Urteil deshalb nicht. Q17 unterscheidet nicht zwischen Miete und Eigentum (geprüft). Mietrecht wurde nicht recherchiert (Z. 145, 161). Zulässig ist nur „kein Beleg gefunden“ | Urteil ändern in „kein Beleg gefunden (Mietrecht nicht recherchiert)“ |
| 36 | Z. 147 | Die Vorgabe des Dozenten „Ort, Objekt, Nutzung“ muss als Material/Abfallart und Raum-/Flächennutzung gelesen werden | Prof 05.12. | **unbelegt** | Deutung einer gesetzten Vorgabe ([[Entscheidungslog]] #26), ohne Kennzeichnung und ohne Rückfrage. Der Ist-Prozess (L10, UR28) lässt den Aufbau der Tabelle ausdrücklich offen | Als `[Deutung, ungeprüft]` kennzeichnen; über L10 klären |
| 37 | Z. 137 | Team-Behauptung (Gewerbe/privat, Größe, Lage, Vermietung/Eigentum) | – | **unbelegt** | Im Vault steht keine Herkunft (Person, Datum); der Satz steht nur in dieser Notiz | Herkunft angeben (z. B. „Nutzer 05.12.2026“) |
| 38 | Z. 141 | Private Haushalte von der Nachweisführung ausgenommen | Q2 MB 2 | belegt | – | – |
| 39 | Z. 145 | Asbest-Richtlinie „unabhängig von deren Nutzungsart“ | Q17 | belegt | wörtlich auf der Senatsseite | – |
| 40 | Z. 191 | BL 2B 1.2: Spiegeleinträge nach Vollzugshinweisen | BL 2B 1.2 | belegt | Volltext BL Z. 428, Abschnitt 2B R3 1.2 | – |

**Quellenstufen A/B/C:** Korrekt. Alle 21 Quellen sind amtlich, Normsetzer oder öffentlich-rechtliche Einrichtungen, also Stufe A. Dazu zählen auch Q5 (LAGA), Q19 (DGUV/IFA) und Q20 (UBA). B- und C-Quellen kommen nicht vor. Kleinigkeit: „alle Quellen am 05.12.2026 abgerufen“ passt nicht zu Q2, die als lokale Datei vorliegt.

**Lösungsvorschläge statt Fakten** (Z. 11 verspricht „keine Lösungsvorschläge“):
- Z. 101: Der Entscheidungsbaum gibt die „Reihenfolge, in der der PL sie beantworten **muss**“ vor. Die Reihenfolge ist aus dem Regelwerk abgeleitet und nicht der belegte Ist-Ablauf des PL. Niemand aus dem Case hat sie beschrieben. Das ist ein Soll-Konstrukt und muss als solches gekennzeichnet werden. Bundesland steht als Frage 8 am Ende, obwohl es laut Kernergebnis 3 den Wert ändert.
- Z. 113: „Der Laborbericht muss dazu passen“ ist eine Handlungsanweisung (leicht).
- Z. 153: „ein fachlicher Befund, kein Agentenproblem“ ist eine Bewertung für die Problemanalyse, keine Recherche (leicht).
- Z. 49 ist dagegen zulässig: eine Wenn-dann-Aussage aus belegten Werten.

### Typ-Prüfung
In der Notiz wird nichts als Agent, Workflow oder „ohne KI“ eingestuft, also gibt es dazu nichts zu prüfen. Hinweis für spätere Konzepte: Der Entscheidungsbaum (Abschnitt 2) ist ein vorab festgelegter Regelpfad. Wer ihn im PoC umsetzt, baut nach der Leitfrage „Steht der Lösungsweg vorher fest?“ einen **Workflow**, keinen Agenten.

### Konsistenz
- [[Ist-Prozess Laborwerte bis Gutachten]] Z. 37 formuliert es korrekt: 100 mg/kg OS gelten für alle Abfälle, Tab. 4 kommt zusätzlich hinzu. Kernergebnis 2 („nur für nicht mineralische“) weicht davon ab, siehe #4.
- L10 stimmt mit Ist-Prozess L10 und [[Widersprüche & Datenlücken]] UR28 überein.
- [[Widersprüche & Datenlücken]] Z. 74 führt „PAK-Schwelle 100 mg/kg = GF 1C 1.4 ✓, kein Widerspruch“. Das ist nach dieser Recherche unvollständig. Zwischen den Interviews gibt es zwar keinen Widerspruch, aber zwischen Case-Aussage und Rechtslage bei mineralischen Abfällen. Der Eintrag sollte auf die Notiz verweisen.
- Regel „neueste Information gilt“: Die Vorgabe Prof 05.12. wird nicht überschrieben, aber umgedeutet (#36). Bei einer gesetzten Vorgabe ist das nicht zulässig, solange niemand es bestätigt hat.

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| Kernergebnis 2: 100 mg/kg reicht nicht, Bauschutt 20 mg/kg TS | „Schadinsky beprobt vor allem Kleber, Estrich, Dämmung (Muster P02 = Kleber, nicht mineralisch). Wie oft fällt überhaupt Bauschutt oder Boden im Sinne von Tab. 4 an? Und Tab. 4 ist nur eine widerlegbare Vermutung.“ | Frage an BL (zu L10): Führt die Grenzwerttabelle Tab. 4? Welcher Anteil der Proben ist mineralischer Abfall? Formulierung „Vermutung“ übernehmen |
| Merkmal-Tabelle / Z. 147: Nutzung heißt nicht Gewerbe/privat | „Der Dozent hat gesetzt, dass Grenzwerte von Ort, Objekt und Nutzung abhängen. Ihr deutet die Vorgabe um, bis sie zu eurer Recherche passt.“ | BL oder Dozent um ein konkretes Beispiel bitten: Welche Spalten oder Blätter hat die Grenzwerttabelle für Objekt und Nutzung (L10/UR28)? Bis dahin als Deutung kennzeichnen |
| Z. 95 / Lage (c): Herkunftsfläche ändert nichts | „Bodenaushub, der in eine durchwurzelbare Bodenschicht verwertet wird, fällt unter BBodSchV §§ 6–8. Dann zählen Vorsorgewerte und Einbauort.“ | §§ 6–8 BBodSchV am Normtext prüfen; klären, ob Schadinsky solche Verwertungen bewertet |
| Kernergebnis 2: Unterschied „größer als im Interview“ | „Ihr vergleicht OS mit TS und nur die PAK-Summe. Außerdem arbeitet Schadinsky nur in BE/BB (GF 1C 1.4), Bayern ist für den Case egal.“ | Bezugsbasis offenlegen, BaP-Regel in Bayern (LAGA-Hinweise 02/2024 Tab. 2) prüfen; den Bayern-Vergleich nur als Beleg für den Länderunterschied nutzen, nicht als Projektthema |
| Vermietung/Eigentum „stimmt nicht“ | „Fehlender Beleg ist kein Gegenbeweis. Die Quelle Q17 steht selbst unter ‚Wissen für Vermieter‘, Mietrecht habt ihr nicht recherchiert.“ | Urteil auf „kein Beleg gefunden“ ändern oder Mietrecht (Pflichten des Vermieters bei Asbest/PCB) mit amtlicher Quelle prüfen |

**Nachbessern:** der Recherche-Agent (Verantwortlicher der Notiz): #4, #35, #36, #37, Z. 101 kennzeichnen, #30 prüfen, #34 GF 1C 1.4 ergänzen, #25 ergänzen. Der Projektmanager trägt in [[Widersprüche & Datenlücken]] Z. 74 einen Verweis nach.

---

## Prüfung 05.12.2026 – Kapitel Dauerbetrieb ([[Kapitel Dauerbetrieb – Textbausteine]], Stand 05.12.2026)

**Prüfgegenstand:** Textbausteine des Projektmanagers für Auftragsschritt 4 (Abgabe 16.12.2026), Abschnitte 1–13, „Was noch fehlt“ und Persona-Notiz. Geprüft wurden alle 38 Interview-Codes (rund 120 Fundstellen) und die beiden Verweise „CFO Iteration 1“. Grundlage: die Volltexte Iteration 1 und 3 (GF, CFO, BL). Iteration 2 hat keinen Volltext; diese Codes habe ich gegen die Zusammenfassungen und [[Leitplanken für KI-Agenten]] geprüft. Außerdem geprüft gegen: [[EU AI Act – Einordnung PoC]], Checkliste K1–K8/E1–E9, KI-Governance (Folien 2 und 4), Impuls 3 (Folie 22), [[Widersprüche & Datenlücken]] (#2, #8, UA1, UR5, UR25), [[Benchmarks PoC]] (A4, Anhang A), [[Bewertungsmatrix]] (K1) und das Entscheidungslog #23–#26. Rechnungen nachgerechnet. Zeilenangaben (Z) beziehen sich auf das Kapitel am 05.12.2026. **Schwere:** schwer / mittel / leicht.

**Urteil: kein schwerer Mangel, 6 mittlere, 12 leichte.** Keine falsche Tatsache, kein falsches Zitat. Alle Rechnungen stimmen. Die Mängel sind:
- drei Codes, die auf die falsche Stelle zeigen,
- vier Übertragungen vom Pilot auf den Dauerbetrieb, die nicht gekennzeichnet sind,
- zwei `[offen]`-Stellen, die der Vault schon beantwortet (UA1, UR5),
- eine fehlende Typ-Festlegung (Workflow oder Agent),
- fehlende Eckpunkte zu IT-Sicherheit und zum Eingangskanal.

Stichprobe: 46 von 46 Einträgen (38 Codes, teils nach Verwendung getrennt, plus 2 Verweise ohne Code). Vollprüfung, keine Stichprobe.
**Ergebnis:** 39 belegt · 4 abgeleitet (ohne Kennzeichnung) · 3 unbelegt (Code zeigt woandershin) · 0 falsch.

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Kap. Z.23, 48, 65, 66 | Darf-Liste; Vollbetrieb ausgeschlossen | GF 1A 1.2 | belegt | | |
| 2 | Z.125, 282 | „Keine neue Insel“ | GF 1A 1.3 | belegt | | |
| 3 | Z.105 | Haus soll nicht am GF hängen | GF 1B 1.5a | belegt | | |
| 4 | Z.270 | ein internes Projekt zur Zeit | GF 1B 1.6a | belegt | | |
| 5 | Z.75, 201, 202 | Freigabekriterien; Korrekturschleifen; Nutzung durch PL | GF 1B 3.1a | belegt | | |
| 6 | Z.180 | Abbruchkriterien „gelten im Dauerbetrieb weiter“ | GF 1B 3.1a | abgeleitet | GF nennt sie für den Pilot. Die Übertragung ist nicht gekennzeichnet → M2 | `[Vorschlag]` setzen |
| 7 | Z.63, 66, 73 | Berufshaftpflicht; jeder Bericht von einem Ingenieur unterschrieben | GF 1B 3.1b | belegt | | |
| 8 | Z.86–88, 98, 103, 226 | Pflege 3–4 h/Monat; „keinen IT-Mann“ | GF 1B 3.2a | belegt | | |
| 9 | Z.89, 105, 118, 144 | Vertretung; letzter freigegebener Stand in jedem Entwurf | GF 1B 3.2b | belegt | Z.105 lässt aus, dass der GF den Vertreter schon im Blick hat (Kollege aus dem Abfallmanagement) → L7 | |
| 10 | Z.243, 264 | mündliche KI-Regel | GF 1B 3.3a | belegt | | |
| 11 | Z.45, 123, 255, 264 | allgemeines Werkzeug getrennt; Agent schreibt keine E-Mail | GF 1B 3.3b | belegt | | |
| 12 | Z.72 | „Fehlt eins davon, ist das Thema durch.“ | GF 1B 3.4a | belegt | | |
| 13 | Z.62, 177 | PoC mit erfundenen Daten | GF 1B 3.4b | belegt | | |
| 14 | Z.63, 71, 210 | Datenschutzberater: 600–900 €, 2–3 Wochen, AVV/TOM/Löschkonzept | GF 1B 3.5 | belegt | | |
| 15 | Z.197, 199 | „Arbeitstag … einen halben“; Durchlaufzeit | GF 2B 1.2 | belegt | | |
| 16 | Z.38–40, 42, 44, 122 | Ausgeschlossen: Bewertung, Abfallschlüssel, Unterschrift, Behörden, Preise | GF 2B 1.3 | belegt | | |
| 17 | Z.41 | „Repräsentativität der Probenahme beurteilen“ | GF 2B 1.3 | **unbelegt** | Steht nicht bei GF 2B 1.3. Blanco nennt es als nicht delegierbar (BL 2B 1.4). Der Fehler ist aus Leitplanken §1 übernommen → M1 | Code auf BL 2B 1.4 ändern |
| 18 | Z.26 | „Alles, was das Haus verlässt … geht über einen Menschen“ | GF 2B 1.3 | abgeleitet | Der Wortlaut stammt aus GF 1A 1.2 → L1 | GF 1A 1.2 ergänzen |
| 19 | Z.43 | Versand an Kunden oder Behörden | GF 2B 1.3 | abgeleitet | „Behörden“ ist belegt, „Kunden“ nicht (GF 1A 1.2) → L1 | GF 1A 1.2 ergänzen |
| 20 | Z.79, 115 | Pilot höchstens drei Monate; keine Eingriffe in bauAV/DATEV | GF 2B 1.4a | belegt | | |
| 21 | Z.46 | Dauerbetrieb: keine Änderung in bauAV/DATEV | GF 2B 1.4a | abgeleitet | Der GF sagt „während des Piloten“. Für den Dauerbetrieb trägt CFO 2B 1.3a, die daneben steht → L5 | Übertragung kennzeichnen |
| 22 | Z.90, 97 | Entscheider; ohne Okay der CFO keine Unterschrift | GF 2B 1.4b | belegt | | |
| 23 | Z.55, 58, 271 | Stufenplan; weiter / anpassen / stoppen | GF 2B 1.5 | belegt | Dass der Workflow zur zweiten Stufe gehört, ist ein eigener Schluss und nicht gekennzeichnet → L6 | |
| 24 | Z.76 | 20–30 Vorgänge | CFO 1A 1.4 | belegt | | |
| 25 | Z.232 | kein Azure-Abo; sonst Kostenposten | CFO 1B 3.2e | belegt | | |
| 26 | Z.63, 74 | Zustimmung der Auftraggeber | CFO 1B 3.3 | belegt | | |
| 27 | Z.235 | 12 Monate ab Start des Dauerbetriebs | CFO 1B 3.4a | belegt | | |
| 28 | Z.226–235 | netto; Pflege als eigener Posten; 22.000 € | CFO 1B 3.4b | belegt | | |
| 29 | Z.64, 103, 162, 197, 200, 224 | 5 %, gut 80 h, ~5.000 €; Stichproben durch Blanco | CFO 1B 3.4c | belegt | Die CFO nennt Blanco ausdrücklich für Stichproben und Freigabe von Regeländerungen. Die Zuordnung zu Blanco ist damit gedeckt | |
| 30 | Z.226 | 65 €/h für Blanco | CFO 1B 3.4d | belegt | | |
| 31 | Z.79, 204–208 | vier Messgrößen; dreimonatiger Pilot | CFO 1B 3.5b | belegt | Bei B2B fehlt „und deren Umsatz“ → L8 | |
| 32 | Z.154, 203, 222 | höchstens 1.000 €/Monat | CFO 1C 1.1 | belegt | | |
| 33 | Z.63, 76, 212 | vier Wochen Zeitaufschreibung | CFO 2B 1.2 | belegt | | |
| 34 | Z.27, 28, 46, 115, 116, 121 | „Lesend grundsätzlich ja, schreibend nur mit Freigabe“ | CFO 2B 1.3a | belegt | | |
| 35 | Z.218, 223–225, 243 | 20–30 T€; Posten 12/3/5/5 T€ | CFO 2B 1.4 | belegt | | |
| 36 | Z.64, 197, 198, 200 | ≥30 %, ≥400 h, Fehlerquote nicht höher | CFO 2B 1.5 | belegt | | |
| 37 | Z.79 | CFO: Pilot über sechs Monate | „CFO Iteration 1“ | belegt | Inhalt stimmt (CFO 1A 1.1), aber ohne Code → M5 | CFO 1A 1.1 |
| 38 | Z.155 | Pilot monatlich kündbar, keine Vorauszahlung | „CFO Iteration 1“ | **unbelegt** | In Iteration 1 nicht gefunden. Die Stelle ist CFO 2B 1.5 → L3 | Code auf CFO 2B 1.5 ändern |
| 39 | Z.120, 144 | Word-Vorlage; Fundstelle je Wert; Vier-Augen mit Blanco | BL 1A 1.5 | belegt | | |
| 40 | Z.64, 103 | Vier-Augen mit „erfahrenem Kollegen“; Stichproben mit ihnen teilen | BL 1A 1.5 | **unbelegt** | BL 1A 1.5 nennt nur Blanco. Die zwei erfahrenen Kollegen stehen in BL 1B 3.2a → L2 | BL 1B 3.2a ergänzen |
| 41 | Z.77, 119 | nur SharePoint; vor dem Pilot aufräumen | BL 1B 3.1 | belegt | | |
| 42 | Z.141 | Labor C, „P7“ | BL 1B 3.4b | belegt | | |
| 43 | Z.142 | Asbest positiv / „nicht nachgewiesen“ | BL 1B 3.5a | belegt | | |
| 44 | Z.118, 175 | 5–8 Zeilen; freigegebene Tabelle | BL 1B 3.5b | belegt | | |
| 45 | Z.48, 65 | Fristen delegierbar | BL 2B 1.4 | belegt | | |
| 46 | Z.177 | anonymisierte echte Fälle | BL 2B 1.5 | belegt | | |

**Rechnungen (alle richtig):**
- 3–4 h × 12 × 65 € = 2.340–3.120 €.
- 36–48 h + 80 h = 116–128 h. „Gut 80“ ist CFO-Wortlaut; genau sind 5 % von 1.650 h = 82,5 h.
- 12 + 3 + 5 + 5 + 3,12 = 28,12 T€, also „höchstens rund 28 T€“.

Bewertet man die Kontrolle mit Blancos Satz (82,5 h × 65 €), ergibt sich ≈ 5,4 T€. Die Summe steigt dann auf ≈ 28,5 T€ und liegt weiter im Rahmen.

### Mängel

**Mittel**

| # | Abschnitt | Mangel | Fundstelle | Korrekturvorschlag |
|---|---|---|---|---|
| M1 | §2, Z.41 | „Repräsentativität der Probenahme beurteilen“ steht unter GF 2B 1.3. Bei der Abgabe fällt ein falscher Code auf | BL 2B 1.4 (Blanco: Repräsentativität und Grenzfälle der Einstufung nicht delegierbar) | Code auf BL 2B 1.4 ändern. Denselben Fehler in [[Leitplanken für KI-Agenten]] §1 nachziehen (Verantwortlicher der Leitplanken) |
| M2 | §8, Z.180–187 | „Die Abbruchkriterien des Piloten gelten im Dauerbetrieb weiter (GF 1B 3.1a)“ klingt wie eine Aussage des GF. Er hat sie aber für den Pilot gesetzt. Zwei Kriterien passen nicht auf den Dauerbetrieb: „die 10.000 € extern reichen nicht“ (Pilotbudget) und „nach sechs Wochen Eingewöhnung“ | GF 1B 3.1a | Als `[Vorschlag]` kennzeichnen. Die zwei Kriterien für den Dauerbetrieb umformulieren oder streichen, z. B. statt Pilotbudget das Kostendach CFO 1C 1.1 |
| M3 | §9, Z.212 | „`[offen]` Fehlerquote heute … Ohne Baseline“. Es gibt eine Schätzung: etwa 3 von 10 Berichten gehen mit Korrekturen zurück, etwa 1 von 10 in eine zweite Runde („gezählt hat das bisher keiner“). UR5 sagt, diese Schätzung ist der Vergleichswert | BL 1B 3.2b; [[Widersprüche & Datenlücken]] UR5 | Schätzung als Ausgangswert nennen (als Schätzung gekennzeichnet). Den Vorschlag, Korrekturen in der Zeitaufschreibung mitzuerfassen, beibehalten |
| M4 | §6–§7, Z.153 | „höchstens sechs Schleifen je Fall (Benchmarks A4)“. A4 ist ein K.-o.-Kriterium nur für V1, die Agent-Variante. Das Kapitel legt nirgends fest, was im Dauerbetrieb läuft: ein fester Workflow (V0/V0+) oder ein Workflow mit eng begrenztem Agenten für Klärfälle (Bewertungsmatrix K1, Log #23: bei Gleichstand Workflow). Systemprompt, Eskalation und Schleifengrenze behandeln das System still als Agenten | [[Benchmarks PoC]] A4; [[Bewertungsmatrix]] K1; Log #23(3) | Am Anfang von §6 oder §1 den Typ festlegen: Workflow mit LLM-Extraktion; Agentenanteil nur für Klärfälle, abhängig vom PoC-Ergebnis. A4 nur auf diesen Anteil beziehen |
| M5 | §3, Z.79 | Pilotdauer als `[offen]` und „strittig“. Der Vault hat dafür die Annahme UA1 (3 Monate) unter Widerspruch #2. Nach der Regel „neueste Information gilt“ zählt außerdem CFO 1B 3.5b („dreimonatiger Pilot“) vor CFO 1A 1.1. Dazu kommt der Verweis „CFO Iteration 1“ ohne Code | [[Widersprüche & Datenlücken]] #2/UA1; CFO 1B 3.5b; CFO 1A 1.1 | „3 Monate (Annahme UA1, gestützt auf GF 2B 1.4a und CFO 1B 3.5b)“; den Widerspruch in einem Satz nennen; Code CFO 1A 1.1 |
| M6 | ganzes Kapitel | Es fehlen Eckpunkte: (a) IT-Sicherheit und Zugänge, also wer API-Schlüssel und Dienstkonten hält und wie sie gesichert sind. Im Kapitel kommt das nicht vor, obwohl KI-Governance (Folie 4, Phase 2) IT-Sicherheit verlangt. (b) Ablauf bei einem Vorfall: ein Datenschutzvorfall ist Abbruchkriterium (Z.185), aber es fehlt, wer was meldet (Governance, operative Ebene „Vorfälle melden“). (c) Eingangskanal: UR25 verlangt ein Sammelpostfach als Voraussetzung für den Dauerbetrieb `[Annahme]`. (d) Rückgabe oder Löschung der Daten bei Vertragsende oder Anbieterwechsel; Z.71 nennt nur die Prüfung des Löschkonzepts | KI-Governance Folie 4; [[Widersprüche & Datenlücken]] UR25; CFO 1B 3.3 (Rückgabe/Löschung „über das Vertragsende hinaus“) | Je ein bis zwei Sätze in §4/§5 (Zugänge, Vorfall), §3 (Sammelpostfach als Voraussetzung) und §7 (Ausstieg), passend gekennzeichnet |

**Leicht**

| # | Abschnitt | Mangel | Korrekturvorschlag |
|---|---|---|---|
| L1 | §1 Z.26; §2 Z.43 | Wortlaut „verlässt das Haus“ und „Versand an Kunden“ stammen aus GF 1A 1.2, nicht aus GF 2B 1.3 | GF 1A 1.2 ergänzen |
| L2 | §3 Z.64; §4 Z.103 | „erfahrene Kollegen“ ist mit BL 1A 1.5 belegt. Richtig ist BL 1B 3.2a: 6 von 10 prüft Blanco, den Rest zwei erfahrene Kollegen | BL 1B 3.2a ergänzen |
| L3 | §7 Z.155 | „CFO Iteration 1“ für „monatlich kündbar, keine Vorauszahlung“ | CFO 2B 1.5 |
| L4 | §8 | Datierung „Prof 05.12.“ für Log #24. Laut Log kam die Rückmeldung „vor dem 05.12.“ | an Log #24/#26 angleichen |
| L5 | §2 Z.46 | GF 2B 1.4a gilt „während des Piloten“. Die Übertragung auf den Dauerbetrieb ist ein Schluss; CFO 2B 1.3a trägt sie | `[abgeleitet]` oder GF-Code nur für den Pilot |
| L6 | §3 Z.55 ff. | „Der Workflow gehört zur zweiten Stufe“ ist nicht gekennzeichnet. GF-Stufe 1 (interner Assistent, auch E-Mail-Entwürfe) wird übersprungen und überschneidet sich mit dem allgemeinen Werkzeug (§12) | `[abgeleitet]`; ein Satz, warum Stufe 1 hier im allgemeinen Werkzeug aufgeht |
| L7 | §4 Z.105 | „Vertreter wird benannt“. Der GF hat schon einen im Blick: den Kollegen mit rund 20 Jahren im Abfallmanagement (GF 1B 3.2b) | ergänzen |
| L8 | §9 Z.206 | B2B ohne „und deren Umsatz“. Es fehlt auch der CFO-Satz, kürzere Startzeiten seien „kein Ertrag“. Z.197 stellt GF-Ziel (halber Tag ≈ 50 %) und CFO-Kriterium (≥30 %) nebeneinander, ohne zu sagen, welches entscheidet | Umsatz ergänzen; „Go-Kriterium ist ≥30 % (CFO); GF-Erwartung höher“ |
| L9 | §10 | Es fehlt CFO 2B 1.4: „laufende Kosten ab dem ersten Monat des Dauerbetriebs gedeckt“. Die interne Kontrolle ist mit dem PL-Satz gerechnet, obwohl Blanco prüft (65 €/h → ≈ 5,4 T€) | Satz ergänzen; Satzwahl nennen |
| L10 | §11 | „minimales Risiko“ ist die Einteilung der Vorlesung. Die Leitlinien zu Art. 6 sind laut Einordnungsnotiz erst ein Entwurf. Es fehlen die Neuprüfung der Risikoklasse bei neuem Zweck (wichtig für GF-Stufe 3 Abfallmanagement, §13) und Art. 50 Abs. 2 auch für vorbefüllten Fließtext, nicht nur für Bewertungstexte | „nach der Einteilung der Vorlesung“; ein Satz zur Neuprüfung |
| L11 | §4 Z.101 | Von den vier Formen (Impuls 3, Folie 22) werden nur CoE und Task Force verworfen. Stabsstelle und Programm fehlen | Je ein Halbsatz |
| L12 | §4 Z.93; Checkliste | „17–18 Mitarbeitende“ ohne Quelle (Widerspruch #1). Checkliste K6 (Gedächtnis) ist nicht angesprochen | Quelle/Widerspruch #1 nennen; ein Satz zu K6 |

**Markierungen:** `[errechnet]` (Z.228) und `[abgeleitet]` (Z.103, 175) stimmen. Ohne Kennzeichnung sind die Schlüsse in M2, L5, L6 und Zeile 19. Zwei `[offen]` sind keine echten Lücken mehr (M3, M5). Die übrigen `[offen]` sind echte Lücken: Z.177, 233, 247, 261/262.

### Typ-Prüfung

Leitfrage: Steht der Lösungsweg vorher fest? Ja: Laborwerte lesen, Tabelle vergleichen, Ampel setzen, Word-Entwurf füllen. Das ist ein **Workflow**. Das Kapitel nennt das System nie ausdrücklich Agent, behandelt es aber in §6/§7 so (Systemprompt, „Hinweis Agent“, Schleifengrenze aus A4) → M4. Das ist kein Etikettenschwindel, aber eine Lücke: wer das Kapitel liest, weiß nicht, ob ein Agent im Dauerbetrieb läuft. Für den Auftrag („Einsatzbereiche für KI-Agenten“) muss das Kapitel klar sagen, wo der Agentenanteil liegt (Klärfälle) und dass er nur bleibt, wenn der PoC ihn rechtfertigt (Log #23(3)).

### Konsistenz

- **AI Act (§11) gegen [[EU AI Act – Einordnung PoC]]:**
  - Stimmt überein: Art. 4 und die Daten, VO 2026/1744, „wohl Anbieter“, die Liste dessen, was keine Pflicht ist, und dass weder Anhang I noch Anhang III greift.
  - Abweichungen nur in L10.
- **Vorlesung:**
  - Stimmt überein: drei Ebenen (Governance Folie 2), Lebenszyklus (Folie 4, mit Testsatz, Least Privilege, Traces) und die vier Organisationsformen (Impuls 3, Folie 22).
  - Lücken: Folie 4 Phase 2 IT-Sicherheit (M6), K6 (L12) und die zwei fehlenden Organisationsformen (L11).
- **[[Widersprüche & Datenlücken]]:**
  - #8 (Pflege und Kontrolle getrennt, Doppelzählung als Restrisiko) ist richtig umgesetzt (Z.228).
  - Nicht beachtet: #2/UA1 (M5), UR5 (M3), UR25 (M6), #1 (L12).
- **[[Leitplanken für KI-Agenten]]:** Leitplanken und Kapitel stimmen überein. Den falschen Code in §1 (M1) hat das Kapitel aus den Leitplanken übernommen.
- **Zahlen:** Alle Zahlen stimmen mit den Volltexten überein:
  - 1.000 €/Monat, 20–30 T€, 12/3/5/5 T€, 65 €/h, gut 80 h, 22.000 €,
  - ≥30 %, ≥400 h, ≤18 Monate, 73 → 80 %, 600–900 €.

### Gegenpositionen

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| Der Laborwerte-Workflow wird in den Dauerbetrieb überführt (Kapitel insgesamt) | „Der Lösungsweg steht fest, also ist das ein Workflow, kein KI-Agent. Damit verfehlt euer Schritt 4 den Auftrag.“ | Den Typ offen nennen (M4). Den Agentenanteil benennen (Klärfälle, Entscheidung nach V1 gegen V0+ im PoC). Begründen, warum die Eckpunkte für den Dauerbetrieb für beide Typen gelten und für den Agentenanteil zusätzliche Grenzen bekommen |
| Die Linienorganisation reicht (§4) | „Alles hängt an Blanco: rund 120–130 h im Jahr Pflege und Kontrolle, dazu Testsatz und 6 von 10 Prüfungen. Vertreten wird er vom GF, der nicht mehr der Engpass sein will (GF 1B 1.5a). Impuls 3 verlangt zentrale Koordination.“ | Blancos Zeit gegenrechnen: welche Prüfzeit gewinnt er (BL 1B 3.2a), welche Last kommt hinzu? Die Linie gegen alle vier Formen von Folie 22 begründen (L11). Den benannten Vertreter einsetzen statt des GF (L7). Offene Frage für die nächste Runde: Kann Blanco Stichproben an die zwei Kollegen abgeben? |
| „Keine höhere Fehlerquote“ wird überwacht (§9) | „Ihr habt keinen Ausgangswert. Wie wollt ihr ‚nicht höher‘ messen?“ | Die Schätzung aus BL 1B 3.2b als Ausgangswert nehmen (M3). In den vier Wochen Zeitaufschreibung Korrekturen mitzählen (schon vorgeschlagen, Z.212) |
| Die Kosten des Dauerbetriebs liegen im Rahmen, höchstens rund 28 T€ (§10) | „Im Rahmen der 20–30 T€ heißt nicht gedeckt. 400 h × 72 € × 60–70 % ergeben nur rund 17–20 T€ Nutzen. Das deckt 28 T€ laufende Kosten nicht, geschweige denn 22 T€ Einführung in 12 Monaten (CFO 1B 3.4a/b, CFO 2B 1.4).“ | Im Business Case zeigen, ab welchen freigesetzten Stunden der Nettonutzen positiv wird. Im Kapitel auf CFO 2B 1.4 hinweisen (L9). Das ist kein Mangel des Kapitels, sondern eine offene Frage an den Business Case |
| Eckpunkte vollständig | „Wer hält die Schlüssel, was passiert bei einem Datenleck, wie kommen die Laborberichte ins System, wie kommt ihr wieder raus?“ | M6 nachtragen. Sammelpostfach als `[Annahme]` nach UR25 |

**Nachbessern:** Projektmanager (Autor des Kapitels) für M1–M6 und L1–L12. Zusätzlich den Code-Fehler aus M1 in [[Leitplanken für KI-Agenten]] §1 nachziehen; das macht, wer die Leitplanken verantwortet.

## Prüfung 05.12.2026 – Ist-Prozess Laborwerte bis Gutachten ([[Ist-Prozess Laborwerte bis Gutachten]], Stand 05.12.2026)

**Prüfgegenstand:** neue Notiz des Projektmanagers, Grundlage für Auftragsschritt 3 (Soll-Workflow Laborwerte → Grenzwertvergleich → Gutachten). Geprüft: alle 16 Zeilen der Prozesstabelle, die Datenschutz-Tabelle, das Mermaid-Diagramm, alle Stolpersteine und Annahmen, alle Lücken L1–L13 und DF3/DF15/DF16. Gegen die Volltexte Iteration 1 und 3 (GF, CFO, BL; Iteration 2 hat keinen Volltext), das Muster-PDF `Mustergutachten_Schadstofferkundung_25-0815.pdf` (mit pdftotext gelesen), Case-Intro und OnePager (nur „eigenes Labor“), [[Muster – Kurzbericht Schadstofferkundung]], [[Dokumentenfluss]] (Abschnitt Schadstoffbericht), [[Widersprüche & Datenlücken]] (#10, #11, DF3, DF6, DF15, DF16, UR7) und [[Schwachstellen]] (S01–S09, S50–S52). Zeilenangaben (Z) beziehen sich auf die Notiz am 05.12.2026. **Schwere:** schwer / mittel / leicht.

**Urteil: ein schwerer Mangel (I1, eine falsche Lücke).** Keine falsche Tatsache, kein falscher Code. Alle 33 Codes und alle wörtlichen Zitate habe ich im Volltext gefunden. Auch die besonders zu prüfenden Codes (BL 1B 1.8a/b, GF 1B 1.2b, CFO 1C 1.2, CFO 1A 1.2, BL 1B 1.7a, BL 2B 1.1, BL 1A 1.1/1.2, BL 1B 1.6a, BL 1B 1.1c, GF 1B 1.4a/b) zeigen auf die richtige Person und die richtige Antwort. Die Mängel liegen bei Lücken, die zum Teil schon beantwortet sind, bei drei Aussagen ohne Kennzeichnung und bei einem ungenauen Zitat.

Stichprobe: alle Aussagen, 148 von 148 (137 Sachaussagen mit Quelle und Stolpersteine, 11 Annahmen und Ableitungen), dazu 16 Lücken. Ergebnis: **belegt 137 · abgeleitet 10 (davon 3 ohne Kennzeichnung oder zu weit) · unbelegt 1 · falsch 0.** Lücken: 12 echt, 1 falsch (L1), 3 teilweise beantwortet (L2, L5, L9).

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| I1 | Ist-Prozess Z26, Z126 | L1: Ob die Abruf-/Bestellnummer des Kunden in der bauAV steht, ist offen | Muster KB 25-0815, Lesehilfe | **falsche Lücke (schwer)** | Die Lesehilfe des Musters nennt als Quelle für das Deckblatt (mit „Abrufnummer“) „Stammdaten aus der Auftragsverwaltung (bauAV)“ und für Kap. 1 „bauAV, Abruf des Kunden“. Die eigene Notiz [[Muster – Kurzbericht Schadstofferkundung]] Z23 und Z68 hält das schon fest. Dazu kommt CFO 1B 3.1: „jeder Abruf hat eine eigene Auftragsnummer“ | L1 schließen: „Abrufnummer kommt laut Muster aus den bauAV-Stammdaten (Muster KB 25-0815, Lesehilfe)“. Offen bleibt nur, wie das Feld in der bauAV heißt und ob man es exportieren kann. Das ist ein Detail für den Soll |
| I2 | Z29, Z127 | L2: Wer wählt Labor, Parameter und Express? | BL 1B 3.4a/b; W&D DF6 | **Lücke teilweise falsch (mittel)** | Die Rolle ist beantwortet: Der PL löst den Laborauftrag aus (BL 1B 3.4b). [[Widersprüche & Datenlücken]] DF6 sagt: „Rolle geschlossen 02.12.“ Auch die Laborwahl je Parameter ist belegt (A Asbest/KMF, B Chemie, C Ausweich und Express, BL 1B 3.4a). Die Zeile Z29 nennt beides selbst und setzt danach „Wer … wählt“ trotzdem als Lücke | L2 einengen auf: „Nach welcher Regel werden Parameterumfang und Express gewählt? (UR7)“. „Wer“ streichen |
| I3 | Z31, Z130 | L5: „Mobile Labore: in keiner Quelle erwähnt“; Vor-Ort-Messungen offen | BL 1B 1.1d, BL 1B 1.1a (Schritt 9), BL 1B 3.4a, BL 2B 1.7 | **Lücke teilweise beantwortet (mittel)** | Mobile Labore kommen tatsächlich nirgends vor. Messungen vor Ort sind aber belegt: „Messinstitute für die Freigabemessungen nach einer Asbestsanierung … Ergebnis nach ein paar Tagen“ (BL 1B 1.1d), Freigabemessung (BL 1B 1.1a, Schritt 9), Sonderlabore „für Sonderfälle wie Raumluftmessungen“ (BL 1B 3.4a). Alle gehören zur Sanierung, nicht zum Erkundungsbericht. Die Messinstitute fehlen in der Notiz | in Z31 und L5 ergänzen: Vor-Ort- und Raumluftmessungen gibt es, über Messinstitute und Sonderlabore, aber in der Sanierungsphase. Für den Kurzbericht ist kein solcher Eingang belegt. L5 einengen auf „im Kurzbericht?“ |
| I4 | Z34, Z134 | L9: Welchen mobiplan-Ausgang nutzt der PL? | BL 2B 1.5, BL 1A 1.3 | echte Lücke, Hinweis fehlt (leicht) | BL schlägt Testfälle „jeweils mit mobiplan-Export, Laborbericht und fertigem Gutachten“ vor (BL 2B 1.5). Ein Export je Standardbericht ist also vorhanden. Welches Format der PL beim Schreiben nutzt, bleibt offen | Hinweis BL 2B 1.5 in L9 aufnehmen |
| I5 | Z40 | Versand „PDF per E-Mail (BL 1B 1.1c: ‚alles als PDF raus‘)“ | BL 1B 1.1c | **unbelegt (mittel)** | BL 1B 1.1c belegt nur „PDF“. „Per Mail“ steht dort bei Angebot, Auftrag und Laborauftrag, nicht beim Gutachten. Die Notiz widerspricht sich außerdem selbst, denn L12 fragt nach dem Kanal. Derselbe Mangel steht in [[Dokumentenfluss]] Schadstoffbericht Schritt 8 („E-Mail mit PDF“) | „PDF (BL 1B 1.1c); Kanal [Annahme: E-Mail; L12]“. Im Dokumentenfluss gleich korrigieren |
| I6 | Z36 | Grenzwertvergleich ergibt „Beurteilungswert, markierte Überschreitung (BL 2B 1.4)“ | BL 2B 1.4 | abgeleitet, zu weit (mittel) | In BL 2B 1.4 steht „Grenzwertvergleich mit Markierung aller Überschreitungen“ in der Liste dessen, was man **an einen Agenten delegieren könnte**. Das ist ein Soll und kein heutiger Ablauf. Heute belegt sind nur „vergleichen“ (BL 1A 1.1) und bei der Prüfung „Werte gegen Grenzwerte“ (BL 2B 1.4). Die Ampel stammt aus dem Muster. Gleiche Stelle im Dokumentenfluss Schritt 5 | „→ Bewertung je Wert (BL 1A 1.1); im Muster Ampel und Stand der Tabelle“. „Markierte Überschreitung“ streichen oder als Soll kennzeichnen |
| I7 | Z27 | „Fehlende Kundeninfos (Baujahr, Pläne) und nicht organisierter Zugang → zweite Begehung, 3–4 h“ | BL 1C 1.3 | abgeleitet, zu weit (mittel) | Im Volltext führt nur der Zugang zur zweiten Begehung („Die Mieter sind nicht da, also zweite Begehung“). Fehlende Kundeninfos stehen dort als eigener Punkt, ohne Folge | Satz trennen: fehlende Kundeninfos (BL 1C 1.3); nicht organisierter Zugang → zweite Begehung, 3–4 h (BL 1C 1.3) |
| I8 | Z108 | Stolperstein 9 unter „Belegt“: „Klärregeln nur im Kopf von BL (BL 1B 3.3a, 1B 3.5a)“ | BL 1B 3.5a, 2B 1.4 | abgeleitet ohne Kennzeichnung (mittel) | BL 1B 3.5a nennt die Regeln, sagt aber nicht, dass sie nur im Kopf stehen. „Nur im Kopf“ sagt BL 2B 1.4 über die **Prüf-Checkliste**. S52 hält das als Schluss fest | „Klärregeln nicht schriftlich festgelegt [abgeleitet aus BL 1B 3.5a, 2B 1.4; S52]“ |
| I9 | Z28 | Zitat „im Keller … öfter, als man denkt“ | BL 1B 1.2 | belegt, Zitat ungenau (mittel) | Der Volltext lautet „im Keller ohne Steckdose öfter vor, als man denkt“. Die Auslassung verschluckt auch das „vor“, das nach „öfter“ steht | wörtlich „im Keller ohne Steckdose öfter vor, als man denkt“ |
| I10 | Z74–76, Z116 | Diagramm: „Alle Berichte da? → nein, warten → ja → Zuordnung“ | Annahme A2 | Annahme als Ablauf gezeichnet (mittel) | A2 nennt zwei gleichwertige Möglichkeiten (warten oder mit dem ersten Teilbericht anfangen). Das Diagramm zeigt nur die erste und markiert nur L8, nicht A2 | Knoten G mit „Annahme A2“ beschriften oder den Pfad „mit Teilbericht beginnen“ gestrichelt ergänzen |
| I11 | Z28, Z95 | Papier bei leerem Akku gestrichelt; Legende: „Gestrichelt = belegt, aber selten, oder nicht belegt“ | BL 1B 1.2 | leicht | BL sagt „öfter, als man denkt“, also nicht selten. Die Legende fasst außerdem zwei verschiedene Bedeutungen in einem Linientyp zusammen | Legende trennen (gestrichelt = Nebenweg; „?“ im Knoten = Lücke) |
| I12 | Z28 | Begehung: „Zusammensetzung offen (DF16)“ | Muster KB 25-0815, Kap. 3.1 | echte Lücke, Hinweis fehlt (leicht) | Im Muster nehmen eine Projektleiterin und ein Probenehmer an der Begehung teil („sachkundig nach TRGS 519 Anlage 3“). Die Namen sind erfunden, die Rollen zeigen aber den Aufbau | als Hinweis zu DF16 ergänzen, Lücke offen lassen |
| I13 | Z37 | Klärfall: „PL [Annahme: BL sagt ‚wir‘, BL 2B 1.3]“ | BL 1B 3.3c, BL 1B 1.7b | Annahme vertretbar, Begründung unvollständig (leicht) | In BL 1B 3.3c spricht BL in der Ich-Form („finde ich die Erklärung“). Nach BL 1B 1.7b fragen die Kollegen bei Fachfragen meist bei ihm nach („Matteo, kurze Frage …“). BL als Klärinstanz fehlt in Schritt 12 und im Diagramm | in Schritt 12 ergänzen: Rückfrage bei BL (BL 1B 1.7b), BL 1B 3.3c in Ich-Form |
| I14 | Z29, Z105 | „Parameter vergessen → fällt **oft** erst beim Entsorger auf“ | BL 1A 1.4 | belegt, leicht überzeichnet (leicht) | Im Volltext steht: „das merkt man erst, wenn der Entsorger danach fragt“. Ein „oft“ kommt nicht vor (das gleiche „oft“ steht auch in S08) | „oft“ streichen |
| I15 | Z109 | Stolperstein 10: „Bericht liegt 2–3 Wochen, weil Baustellen vorgehen“ | BL 1B 1.1b | belegt, Bezug fehlt (leicht) | Die Zahl stammt aus dem 24-WE-Projekt, einem Gutachten mit Kataster und damit nach #10 kein Standardbericht. In Z38 steht das richtig, im Stolperstein fehlt der Bezug | „(24-WE-Projekt, Kataster)“ ergänzen |
| I16 | Z39, Z88 | Diagramm: Prüfer „BL oder erfahrener PL“ | BL 1B 3.2a, 2B 1.4 | leicht | Im Volltext heißt es „zwei erfahrene Kollegen“ bzw. „ein erfahrener Kollege“. Ob diese Kollegen PL sind, sagt der Volltext nicht | „erfahrener Kollege“ |
| I17 | Z32, Z117 | A3: Fällt der PL aus, sehen andere den Laborbericht nicht | BL 1B 3.4b | Annahme, Gegenbeleg fehlt (leicht) | Labor A stellt den Bericht zusätzlich in ein Kundenportal (rund 50 % der Proben). Wer darauf zugreifen kann, ist offen | A3 einschränken: „außer Labor A (Portal, Zugriff offen)“ |

**Geprüft und ohne Befund:** Schritte 1, 4, 6, 8, 10, 13, 14 und 16 vollständig. Alle Zahlen stimmen: 1.000 Aufträge, 320/60/90/45, 3.500 Proben, die Laboranteile 50/30/15/5, 5–10 Werktage, Express 1–3 Tage mit 50–100 % Aufpreis, 3.500 € für 30 Proben, 7,5–8 h, 20–30 min, 3 bzw. 1 von 10, 4 bzw. 1 von 10, 1 von 20, 6–7 bzw. 4 von 10, 3 von 10, 5–8 Zeilen, PAK 100 bzw. 1.000 mg/kg, 1.000 Eingangsrechnungen mit 5 h je Woche, 3–4 Wochen. Die Zahlen aus dem Muster stimmen ebenfalls: 3–15 Proben, zwei Labore für sechs Proben, Prüfberichte vom 21.08. und 25.08., P02 mit Spuren und 2.800 mg/kg, Layout von Deckblatt, Kopf- und Fußzeile, Anlagen 1–3, Ampel, Stand 07/2025. Das eigene Labor ist belegt: Case-Intro „Schadstofferkundung mit eigenem Labor“, OnePager „akkreditierte Partnerlabore und eigenes Labor“, CFO 2B 1.6, GF 1B 1.1a. Die Datenschutz-Tabelle ist vollständig belegt (CFO 1B 3.3, BL 2B 1.7, GF 1B 1.7a, BL 2B 1.5). Diese Lücken sind echt, im Volltext findet sich nichts: L3 (nur „Kurier oder wir bringen sie selbst“), L4, L6, L7 (nur „Outlook-Postfächer“, CFO 1A 1.3), L8, L10 (bei „Nutzung“ gibt es nur GF 2B 1.7 zum Sanierungskonzept, im Muster hängt die Empfehlung vom Vorhaben ab, nicht der Beurteilungswert), L11 (kein AGB-Treffer, im Muster keine AGB), L12, L13 (BL 1B 3.4b nennt auf dem Laborauftrag nur Projekt- und Probennummer). DF3, DF15 und DF16 stimmen mit [[Widersprüche & Datenlücken]] überein.

### Typ-Prüfung
Entfällt. Die Notiz beschreibt nur den Ist-Ablauf und stuft nichts als Agent oder Workflow ein. Die einzige Soll-Stelle („markierte Überschreitung“) behandelt I6.

### Konsistenz
- **#10 eingehalten.** Die Mengenbasis (Z20) setzt Standardbericht = Kurzbericht mit 320 aus Rahmenverträgen. Die Zahlen aus dem 24-WE-Projekt (Kataster) sind in der Tabelle als solche markiert, nur Stolperstein 10 nicht (I15).
- **#11 eingehalten.** Die Quote aus BL 1B 3.3b steht als „von 10 unklaren Proben“ da, mit Verweis auf #11, und wird nicht auf Berichte umgerechnet.
- **DF6 / UR7: Widerspruch.** L2 fragt nach dem „Wer“, das am 02.12. geschlossen wurde (I2).
- **Dokumentenfluss:** Die Schritte stimmen inhaltlich überein. Zwei Mängel stehen in beiden Notizen gleich: Versand „per E-Mail“ (I5) und „markierte Überschreitungen“ (I6, Dokumentenfluss Schritt 5). Die Korrektur muss in beiden Notizen erfolgen.
- **Schwachstellen:** Die Verweise auf S01, S02, S04–S09 und S50–S52 passen inhaltlich. Stolperstein 5 (Einheiten) hat keinen S-Verweis, inhaltlich gehört er zu S05.
- **Mermaid:** Die Syntax ist ohne erkennbare Fehler (Knoten, Kanten mit Beschriftung, Zylinder `[( )]`, Rauten). Gerendert habe ich das Diagramm nicht. Inhaltlich passt es zur Tabelle, mit I10, I11, I13 und I16 als Ausnahmen.

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| Ablauf Schritte 7–14 | „Der Prozess ist fast nur aus der Sicht von BL beschrieben, also des Prüfers. Wie ein PL wirklich arbeitet (welcher mobiplan-Ausgang, wann er anfängt, wie er ablegt), hat niemand gefragt.“ | Keine Runde 4. Die Grenze offen nennen und die Schritte 8–11 in der von CFO vorgeschlagenen Zeitaufschreibung (CFO 1C 1.3, 2B 1.2) je Arbeitsschritt erheben lassen |
| Mehrere Labore, Berichte zeitversetzt (Z29, Z32, A1, A5) | „Das Muster ist erfunden. Wie viele Standardberichte brauchen wirklich zwei Labore?“ | Aus den Anteilen (A Asbest 50 %, B Chemie 30 %, BL 1B 3.4a) lässt sich das nicht ableiten. Die Lücke als Annahme kennzeichnen und im PoC-Testsatz Fälle mit einem und mit zwei Laboren mischen |
| Klärfall-Häufigkeiten (Z37) | „Das sind ‚grobe Zahlen aus dem Bauch‘ (BL 1B 3.3), ‚gezählt hat das bisher keiner‘ (BL 1B 3.2).“ | In Z37 „Schätzung BL“ dazuschreiben. Messen lässt sich das in der Baseline vor dem Pilot (GF 1B 3.1, CFO 1A 1.4) |
| Eingang Laborbericht nur über das Postfach des PL (Z32, A3) | „Labor A liefert zusätzlich ins Portal, und das ist die Hälfte der Proben. Der Eingangskanal für den Workflow ist damit nicht eindeutig.“ | A3 einschränken (I17). Im Soll beide Kanäle als Variante führen |

### Nachprüfung 05.12.2026 (nach Einarbeitung durch den Projektmanager)
Geprüft wurden nur die geänderten Stellen, gegen die Volltexte Iteration 1/3 und das Muster-PDF (Kap. 3.1 mit pdftotext gelesen).
- **I1–I10, I12–I17 behoben.** Die Codes und Zitate der Korrekturen stimmen: BL 1B 1.2 (jetzt wörtlich), BL 1C 1.3 (getrennt, „Vollmacht“ belegt), BL 1B 1.1d (Messinstitute), BL 2B 1.5 (mobiplan-Export), BL 1B 3.3c (Ich-Form), CFO 1C 1.3 (Zeitaufschreibung je Arbeitsschritt), BL 1B 3.3 und 3.2 („grobe Zahlen“ bzw. „grob geschätzt“).
- **BL 1B 1.7b richtig.** Der Volltext Iteration 1 BL, Abschnitt „1B R3 1.7b“, enthält „Matteo, kurze Frage …“. Die Frage dort betrifft Fachwissen allgemein, nicht nur Klärfälle. Als Beleg für „BL als Ansprechpartner“ reicht das.
- **I11 im Kern behoben.** „Selten“ ist gestrichen. Die Legende fasst weiter zwei Bedeutungen unter „gestrichelt“ zusammen, nennt aber zu jeder Bedeutung die Fälle. Das ist vertretbar.
- **Neu, leicht (Z28):** „im Muster PL und ein Probenehmer ‚sachkundig nach TRGS 519‘“. Im Muster Kap. 3.1 gilt die Sachkunde nur für den Probenehmer („Probenehmer, sachkundig nach TRGS 519 Anlage 3“). Die Projektleiterin steht dort ohne diesen Zusatz. Vorschlag: „PL und ein Probenehmer (dieser sachkundig nach TRGS 519 Anlage 3)“.
- **Neu, Konsistenz (leicht):** I5 und I6 sind in der Ist-Prozess-Notiz behoben, in [[Dokumentenfluss]] aber nicht. Dort stehen noch Schritt 5 „markierte Überschreitungen (… 2B 1.4)“ und Schritt 8 „E-Mail mit PDF (BL 1B 1.1c)“.
- **A6 und „Grenzen der Quellenlage“: ohne Befund.** A6 ist richtig als Annahme gekennzeichnet. Kosmetisch: A6 steht in der Liste vor A5.

**Urteil: Keine schweren Mängel.** Es bleiben zwei leichte Mängel.

---

## Prüfung 05.12.2026 – Prüfung neue Dozentenquellen (05.12.2026)

**Geprüfte Dateien (alle neu oder am 05.12. ergänzt, nicht committet):**
1. [[Impuls 3 – Einbettung KI-Agent]] gegen `99 Quellen/Case & Vorlesung/IuK@WI WS2627_Impuls3.pdf`
2. [[Checkliste für KI-Agenten]] gegen `IuKWI_WS2627 Agent Checkliste.pdf`
3. [[KI-Governance & EU AI Act]] gegen `IuKWI_WS2627 KI Governance.pdf`
4. [[Muster – Kurzbericht Schadstofferkundung]] gegen `Musterdokumente/Mustergutachten_Schadstofferkundung_25-0815.pdf`
5. [[Muster – Auftrag an Entsorger]] gegen `Musterdokumente/Muster_Auftrag_Entsorger_F03.pdf`
6. [[Prüfraster Dauerbetrieb]]: Status ✅/◐/❌ gegen den Vault
7. Ergänzungen 05.12. in [[Prozess – Schadstoffbericht]], [[Prozess – Abfallmanagement & Entsorgung]], [[Dokumentenfluss]] (Callout „Ergänzung 05.12.2026“) und [[Widersprüche & Datenlücken]] (Konzistenzprüfung Muster, DF20)

**Urteil: Die Folien und Muster sind treu wiedergegeben. Es gibt keinen schweren Mangel.**
- Die AI-Act-Fristen stimmen mit der Folie überein, alle sieben Daten.
- Die Bildfolien 8 und 22 sind korrekt als Lücke markiert. Die Vermutung zu den fünf Mustern ist korrekt als `[Annahme]` markiert.
- Muster-Daten werden nirgends als Unternehmensfakt verwendet, ohne dass ein Interview sie stützt.
- **Schwächen:**
  - Drei eigene Einordnungen sind nicht als solche gekennzeichnet: CoT = Workflow, „eher Workflow“ (zweimal), „vier Datenquellen bestätigt“.
  - Die Notizen widersprechen sich bei der Zahl der PoC-Quellen.
  - Es gibt eine falsche Neuheitsbehauptung („Rechnungsprüfung neu“).
  - Das Prüfraster ist bei K2, Review, KI-Kompetenz und E9 zu streng und bei E8 zu großzügig. K8 trägt einen falschen Code.

**Mängel: schwer 0 · mittel 10 · leicht 17.**

Stichprobe: 34 von rund 120 prüfbaren Aussagen (gut 28 %). Vorrang hatten Interview-Codes, die Prüfraster-Status und die Fristen. Folien und Muster habe ich vollständig gegengelesen, die Codes per Stichprobe im Volltext geprüft.
Stufen: **belegt 26 · abgeleitet (nicht gekennzeichnet) 3 · unbelegt 2 · falsch 3.**

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Impuls 3, Z60 | Kein eigener IT-Mitarbeiter | GF 1B 3.2a | belegt | Wörtlich ähnlich: „Einen eigenen IT-Mann wird es nicht geben“ | – |
| 2 | Impuls 3, Z60 | 17–18 Mitarbeitende | Profil (One-Pager 21.10.) | belegt | Stimmt | – |
| 3 | Impuls 3, Z25 | Fester Ablauf mit LLM-Schritt (Laborbericht lesen) = „Chain-of-Thought in einem Workflow“, erst ReAct ist agentisch | Folie 3/4 | abgeleitet, nicht gekennzeichnet | **mittel.** Folie 4 führt CoT unter „Der Agent-Loop in der Praxis“, Folie 3 als Strategie *des Agenten*. Die Gleichsetzung CoT = Workflow ist eigene Lesart. Das Lesen eines PDFs ist Extraktion, kein CoT | Als `[eigene Einordnung]` kennzeichnen oder an die Folie anpassen |
| 4 | Impuls 3, Z53 | PoC mit **einer** Quelle (Laborbericht-PDF) | – | falsch (intern) | **mittel.** Widerspricht dem Muster KB, Z68 („vier Quellen des Workflows“), dem Bauplan (Laborbericht, mobiplan-Export, Laborauftrag, Objektdaten) und den Benchmarks (mobiplan- und Laborauftragslisten) | Quellenzahl in allen Notizen vereinheitlichen |
| 5 | Checkliste | 8 Kernfunktionen + 9 Einbindungspunkte | Folie | belegt | Vollständig und inhaltlich richtig. Die K/E-Codes sind als eigene markiert | Leicht: Hinweis, dass die Reihenfolge von der Folie abweicht |
| 6 | Governance | Drei Ebenen, fünf Lebenszyklusphasen, Normen | Folie | belegt | Deckungsgleich | – |
| 7 | Governance | Sieben AI-Act-Fristen | Folie | belegt | Alle sieben Daten stimmen mit der Folie überein. Gesetzestext nicht geprüft, Auftrag war nur Folie gegen Notiz | – |
| 8 | Governance, Z54 | „Art. 4 trifft jedes Unternehmen“ | – | abgeleitet | **leicht.** Geht über die Folie hinaus und ist eine Rechtsaussage | Kennzeichnen. Rechtsprüfung durch den Recherche-Agenten |
| 9 | Governance, Z55 | „2B 1.4b“ | GF 2B 1.4b | belegt | **leicht.** Das Personenkürzel fehlt im Code | `GF 2B 1.4b` schreiben |
| 10 | Governance | GF will Daten in der EU, Kontrolle behalten | GF 1B 3.3a/3.3b | belegt | Stimmt | – |
| 11 | Muster KB | Verhältnis 70/30 | BL 1A 1.2 | belegt | Stimmt | – |
| 12 | Muster KB | Probe 14, 0,21 / 0,12 | BL 1A 1.4 | belegt | Stimmt | – |
| 13 | Muster KB | Fallnummer 25-0412-P07 | BL 1B 3.4b | belegt | Stimmt | – |
| 14 | Muster KB | Ein-Jahres-Regel | BL 1B 1.6a | belegt | Stimmt | – |
| 15 | Muster KB | „gut einen Arbeitstag“ | BL 1B 1.2 | belegt | Stimmt | – |
| 16 | Muster KB | PAK 100 mg/kg Berlin/Brandenburg | GF 1C 1.4 | belegt | Stimmt | – |
| 17 | Muster KB, Z35 | Deckblatt bis Kap. 4 und Kap. 7 überwiegend aus Daten füllbar | – | abgeleitet, nicht gekennzeichnet | **leicht.** Plausibel, aber eigene Einschätzung | Als eigene Einschätzung kennzeichnen |
| 18 | Muster KB, Z66 | Prof-Feedback: Layout nach Original-Gutachten | – | unbelegt | **mittel.** Im Vault gibt es keine Quellnotiz zum Prof-Feedback, nur das PM-Gedächtnis und die unversionierte Notiz [[Ist-Prozess Laborwerte bis Gutachten]] | Feedback mit Datum im [[Entscheidungslog]] oder in einer Quellnotiz festhalten |
| 19 | Muster KB, Z51 | Blanco als Prüfer im Prüfvermerk | BL 2B 1.4 | belegt | Laut Muster sind die Namen fiktiv. Die Rolle stützt BL 2B 1.4, daher zulässig | – |
| 20 | Muster EA | 10–20 % Abweichung, Mengenbilanz je Nachweis, Rechnung prüfen | BL 1B 1.4b | belegt | Stimmt | – |
| 21 | Muster EA | Schleife 1 = Nachanalyse für zusätzliche Parameter | BL 2B 1.1 | belegt | Stimmt | – |
| 22 | Muster EA | „am Ende alles zusammenpassen“ | BL 2B 1.2 | belegt | Stimmt | – |
| 23 | Muster EA | 20–30 Fraktionen | BL 1B 1.6a, GF 2B 1.6 | belegt | Stimmt | – |
| 24 | Muster EA, Z56 + Callout Abfall-Prozess | „Feste Regeln, kein Ermessen: eher Workflow als Agent“ | – | abgeleitet, nicht gekennzeichnet | **mittel.** Eigene Typ-Einordnung ohne Kennzeichnung, siehe Typ-Prüfung | `[eigene Einordnung]` ergänzen, Gegenposition notieren |
| 25 | Muster EA, Z68 + Dokumentenfluss-Callout | „Neu gegenüber dem Vault: Schritt 9 Rechnungsprüfung“ bzw. „Zwei Schritte fehlen … Rechnungsprüfung“ | BL 1B 1.4b | falsch | **mittel.** Die Rechnungsprüfung steht schon in BL 1B 1.4b („die Rechnung des Entsorgers prüfen“) und in [[Dokumentenfluss]] Abfall, Zeile 9 („geprüfte Entsorgerrechnung“). Neu ist nur die Auftragsbestätigung | Neuheit auf die Auftragsbestätigung beschränken |
| 26 | Prüfraster K8 | „Echte Fälle erst im Pilot (BL 2B 1.5)“ | BL 2B 1.5 | falsch (Code) | **mittel.** Blanco bietet dort anonymisierte echte Fälle für den PoC an, der Code stützt also eher das Gegenteil. Den PoC mit erfundenen Daten tragen GF 1B 3.4b / 3.5 | Code und Begründung korrigieren |
| 27 | Prüfraster, KI-Kompetenz ❌ | „Schulung der PL nicht geplant“ | CFO 2B 1.4 | falsch | **mittel.** In [[Leitplanken]] §4 steht „Schulung/Weiterentwicklung ≤ 5 T€“ (CFO 2B 1.4). [[Annahmen & Basiswerte]] §7.4 / UP5 rechnet mit Schulung | Status ◐ |
| 28 | Prüfraster, Review ❌ | Regelmäßiger Testlauf nicht geplant | CFO 1B 3.4c | belegt (Gegenbeleg) | **mittel.** CFO 1B 3.4c plant eine regelmäßige QS: Stichproben gegen die Quellen, Fehlerliste, Freigabe von Regeländerungen, rund 80 h/Jahr (Leitplanken §5). Es fehlt nur „mit dem Testset“ | Status ◐, Lücke präzise benennen |
| 29 | Prüfraster E9 ◐ | Erfolgsmessung im Betrieb offen | CFO 2B 1.2, CFO 1B 3.4c | belegt (Gegenbeleg) | **mittel.** Übersehen: die Stichproben mit Fehlerliste (CFO 1B 3.4c) und die geplante Baseline mit vier Wochen Zeiterfassung (CFO 2B 1.2) | Belege aufnehmen. Der Status ◐ kann bleiben |
| 30 | Prüfraster K2 ◐ | „OOS-Liste fehlt“ | GF 2B 1.3 | belegt (Gegenbeleg) | **mittel.** Die Spalte „Nie autonom“ in [[Leitplanken]] §1 (GF 2B 1.3) ist faktisch die OOS-Liste. Dazu kommen die Scope-Grenzen in den Benchmarks §0 und §5c | Auf die Leitplanken verweisen. Fehlt nur die Form, nicht der Inhalt |
| 31 | Prüfraster K3 | Streit um die Claude API | – | unbelegt | **leicht.** Steht nur im PM-Gedächtnis, nicht im Vault | Quelle nennen oder streichen |
| 32 | Prüfraster E7 | Parallelbetrieb (2B 1.5) | GF 2B 1.4a | falsch (Code, leicht) | **leicht.** Der Parallelbetrieb stammt aus GF 2B 1.4a. „Vollbetrieb ausgeschlossen“ ist ein nicht gekennzeichneter Schluss | Code korrigieren, Schluss kennzeichnen |
| 33 | Prüfraster, Testset ✅ | Testset vom GF gefordert | GF 1B 3.1a | belegt | Stimmt | – |
| 34 | Prüfraster, Datenschutz ◐ | Keine echten Personendaten im PoC | GF 1B 3.5 | belegt | Stimmt | – |

Hinweis zur Zählung: Ich habe #32 bei „falsch“ nicht mitgezählt, weil die Sache stimmt und nur der Code verrutscht ist. Die drei „falsch“ sind #25, #26 und #27. Die zwei „unbelegt“ sind #18 und #31.

### Mängelliste nach Schwere

**Schwer (0):** keiner.

**Mittel (10):**
1. [[Impuls 3 – Einbettung KI-Agent]], Z25: Die Lesart CoT = Workflow ist nicht gekennzeichnet und widerspricht der Rahmung auf Folie 3/4 (#3).
2. [[Impuls 3 – Einbettung KI-Agent]], Z53: „eine Quelle“ widerspricht Muster KB, Z68, dem Bauplan und den Benchmarks (#4).
3. [[Muster – Kurzbericht Schadstofferkundung]], Z66: Das Prof-Feedback hat keine Quelle im Vault (#18).
4. [[Muster – Auftrag an Entsorger]], Z68 und der Callout in [[Dokumentenfluss]]: „Rechnungsprüfung neu/fehlt“ ist falsch (#25).
5. [[Muster – Auftrag an Entsorger]], Z56 und der Callout in [[Prozess – Abfallmanagement & Entsorgung]]: „eher Workflow“ ist nicht als eigene Einordnung gekennzeichnet (#24).
6. [[Prüfraster Dauerbetrieb]], K2: „OOS-Liste fehlt“ ist zu streng (#30).
7. [[Prüfraster Dauerbetrieb]], K8: falscher Code BL 2B 1.5 (#26).
8. [[Prüfraster Dauerbetrieb]], E9: übersieht CFO 1B 3.4c und CFO 2B 1.2 (#29).
9. [[Prüfraster Dauerbetrieb]], Review: ❌ ist zu streng, richtig ist ◐ (#28).
10. [[Prüfraster Dauerbetrieb]], KI-Kompetenz: ❌ ist falsch, die Schulung ist eingeplant (#27).

**Leicht (17):**
- [[Impuls 3 – Einbettung KI-Agent]]:
  - Z12: „Vier Blöcke“, die Folien haben fünf Abschnittstrenner (Folien 2, 6, 9, 14, 20).
  - Z43: „Bestehende API bleibt unverändert“, auf der Folie bleibt das CRM-System unverändert.
  - Z38: Der Wechsel des PoC auf n8n ist nicht im [[Entscheidungslog]] festgehalten. Inhaltlich deckt er sich mit Benchmarks §2a (Stack A). Ole's Bauplan in 07 nutzt noch Python + Langflow.
- [[Checkliste für KI-Agenten]]: Die Reihenfolge weicht von der Folie ab, ohne Hinweis.
- [[KI-Governance & EU AI Act]]: Z54 Art.-4-Aussage nicht gekennzeichnet (#8), Z55 Kürzel fehlt (#9).
- [[Muster – Kurzbericht Schadstofferkundung]], Z35: eigene Einschätzung nicht gekennzeichnet (#17).
- [[Muster – Auftrag an Entsorger]], Z54: Die Vergleichstabelle lässt die Zeilen „Auftragsbestätigung → Frist im Auftrag“, Kap. 6 und Kap. 9 aus.
- [[Widersprüche & Datenlücken]], Konzistenzprüfung Muster: Unter der eigenen Regel „nur Regeln, keine Werte“ dienen Muster-Werte und -Namen trotzdem als Stütze („rund 20 Fraktionen“, „Blanco prüft“).
- [[Prozess – Schadstoffbericht]]: Der „rote Faden“ ist auf drei Stellen verkürzt (Probenliste, Laborbericht, Bewertung). Das Muster führt die Probennummer an sechs Stellen.
- [[Prüfraster Dauerbetrieb]]:
  - K3: Quelle nur im PM-Gedächtnis (#31).
  - K5: „liegt ggf. im n8n-Flow“ ist Spekulation. Der Status ❌ stimmt, im Vault gibt es keinen System-Prompt, die Benchmarks protokollieren nur die Prompt-Version.
  - K6: „nicht behandelt“ übersieht [[Konzept B2]] §5 C, Gedächtnis (M365).
  - E3: [[Leitplanken]] §1 (schreibender Zugriff nur mit Freigabe, CFO 2B 1.3a) und §2 (DATEV tabu) sind bereits Prinzipien, also ◐ zu streng begründet.
  - E4: Die zitierte Quelle BL 1A 1.5 ist eine Anforderung, kein Nachweis. Besser wären die Benchmarks, Fundstelle / Anhang A.
  - E7: Code verrutscht (#32).
  - E8: Status ✅, obwohl die Notiz selbst sagt, dass die Begründung fehlt. Richtig wäre ◐.

**Ohne Befund geprüft:** K1, K4, K7, E1, E2, E5, E6 (Benchmarks A4 Z565 „höchstens sechs Schleifen“, S3 Z643, Konzept B2 §5 D Z137), Datenschutz, Testset, Traces (Benchmarks: Protokoll je Lauf, Z227). DF20 „teilweise beantwortet“ ist richtig und als Muster gekennzeichnet.

### Typ-Prüfung
Leitfrage: „Steht der Lösungsweg vorher fest?“
- **Laborwerte-PoC als Workflow** (Impuls 3, Z25 und Z38): Die Typ-Entscheidung selbst ist mit der Leitfrage vereinbar. Der Weg PDF lesen → Werte prüfen → Ampel → Word-Entwurf steht fest. Die Begründung über „CoT = Workflow“ stützt sich aber nicht auf die Folie. Tragfähig ist nur das Argument „fester Ablauf“.
- **Entsorger-Abgleiche als „eher Workflow“** (Muster EA, Z56): Für die reinen Regelabgleiche (Menge, AVV, Fristen) stimmt die Einstufung. Nicht gedeckt ist sie für Wiegeschein-Plausibilität, Abweichung über 20 %, die Wahl zwischen Mengenerhöhung und neuem Nachweis sowie die Annahmekriterien (BL 1B 1.4b, BL 2B 1.3). Dort ist die Handlungswahl offen. Die Notiz trennt das nicht.
- **„Option 1 lokal“** (Impuls 3, Z38): ist als eigene Einordnung gekennzeichnet. Siehe Gegenposition 1.
- Einen Workflow, der als Agent verkauft wird, habe ich nicht gefunden. Das Risiko ist hier umgekehrt: Entscheidungsanteile werden pauschal als Workflow eingestuft.

### Konsistenz
- **Zahl der PoC-Quellen:** Impuls 3, Z53 nennt eine Quelle. Muster KB, Z68, der Bauplan und die Benchmarks nennen vier. Das ist ein offener Widerspruch innerhalb des Teams.
- **PoC-Stack:** Benchmarks §2a (n8n Cloud + Mistral, EU-Endpunkt) und Impuls 3, Z38 (n8n) stimmen überein. Ole's Bauplan in 07 (Python + Langflow) weicht ab. Der Wechsel nach dem Prof-Feedback steht weder im [[Entscheidungslog]] noch ist das Feedback selbst belegt. Nach der Regel „die neueste Information gilt“ fehlt damit die dokumentierte neueste Information.
- **Rechnungsprüfung:** In [[Dokumentenfluss]] Abfall, Zeile 9 steht sie schon. Der Callout vom 05.12. widerspricht der eigenen Notiz.
- **Problem-IDs:** In den geprüften Ergänzungen habe ich keine abweichenden IDs gefunden.
- **Muster-Daten:** Kein Muster-Wert wird als Unternehmensfakt geführt, ohne dass ein Interview ihn stützt. Ausnahme ist die Doppelnutzung in [[Widersprüche & Datenlücken]] (leicht, siehe oben).

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| PoC = Prozesssteuerung „Option 1 lokal“ (Impuls 3, Z38) | Der Workflow zieht Daten aus bauAV, mobiplan, Labor-PDFs und SharePoint und läuft in n8n als Metaschicht über mehreren Systemen. Das ist eher Option 2 oder 3 | Ein- und Ausgaben sowie Systemübergaben des PoC auflisten und die Option daran begründen |
| Entsorger-Abgleiche = Workflow (Muster EA, Z56) | Wiegeschein-Plausibilität, Abweichung über 20 %, Mengenerhöhung oder neuer Nachweis und Annahmekriterien verlangen eine Handlungswahl (BL 1B 1.4b, BL 2B 1.3) | Regelprüfung und Handlungswahl getrennt einstufen. Gegebenenfalls Blanco fragen, wie oft Ermessensfälle vorkommen |
| Verankerung als Linienlösung (Impuls 3, Z60) | Die Organisationsformen auf Folie 22 sind unbekannt (Bild). Blanco hat 3–4 h im Monat für IT plus rund 80 h QS im Jahr, die Linie hat also einen Kapazitätsengpass | Folie 22 übertragen (Dozent fragen oder Bild abschreiben). Stundenbedarf gegen Blancos Kapazität stellen |
| „Minimales Risiko“ nach AI Act (Governance, Schadinsky-Abschnitt) | Die Beispiele auf der Folie sind keine Rechtsprüfung. Art. 4 (KI-Kompetenz), Art. 50 (Transparenz) und die Pflichten beim Einsatz von GPAI gelten trotzdem | Recherche gegen Anhang III und Art. 4/50 mit amtlicher Quelle. Ergebnis in [[EU AI Act – Einordnung PoC]] |
| Mustergutachten als Testfall und Layoutvorlage (Muster KB) | Der Dozent hat es erfunden. Es belegt weder, dass echte Schadinsky-Berichte so aussehen, noch dass der PoC auf echten Berichten funktioniert | Als Übungsfall kennzeichnen. Repräsentativität über die anonymisierten echten Fälle prüfen, die Blanco angeboten hat (BL 2B 1.5) |

**Nachbessern:**
- **PM:** Autor aller neuen Notizen und des Prüfrasters. Mängel mittel 1–3 und 5–10 sowie alle leichten außer Dokumentenfluss; Eintrag zu n8n-Wechsel und Prof-Feedback im [[Entscheidungslog]].
- **Analyst:** Callout in [[Dokumentenfluss]] (Mangel mittel 4).

> **Nachtrag PM 05.12.2026:** Mittel 1, 2, 4–10 und alle leichten eingearbeitet (Callout im Dokumentenfluss vom PM selbst korrigiert, da vom PM geschrieben). Mittel 3: Prof-Feedback als mündliche Auskunft (Ole) gekennzeichnet und mit n8n-Wechsel als [[Entscheidungslog]] #24 festgehalten. Risikoklasse jetzt belegt in [[EU AI Act – Einordnung PoC]]. Nicht nachgeprüft.

## Prüfung Benchmarks PoC v5.2, 02.12.2026 ([[Benchmarks PoC]], Version 5.2)

**Prüfgegenstand:** Version 5.2 von [[Benchmarks PoC]] (922 Zeilen, nicht committet), Unterschied zu v5.1 per `git diff`. Bezug: Auftragsschritt 3, die Benchmarks sollen „Agent oder Workflow“ ehrlich entscheidbar machen. Grundlage ist mein Abschnitt zu v5.1 unten (V1–V7) und die Entscheidung des Nutzers, die semantische Suche ganz zu streichen. Geprüft gegen den Volltext Iteration 3 (GF, CFO), [[Entscheidungslog]] #21 und #22, [[Recherche Lizenz- und Nutzungskosten K1]] (Z66, Z93, Z171, Z196, P22) und [[KI-Agent vs. Chatbot vs. Workflow]]. Die P9-Zahlen habe ich mit einem eigenen Skript nachgerechnet (exakte Binomial- und hypergeometrische Verteilung, Scratchpad, nicht im Vault). Zur Ablage des Testsatzes habe ich `git ls-files` angesehen, nur als Hinweis auf die Ablage, nicht als Faktenquelle. Eine Online-Prüfung der n8n-Doku war nicht möglich; was ich über n8n sage und nicht im Vault steht, ist als `[Annahme Prüfer]` markiert. Zeilenangaben (Z) beziehen sich auf den Stand vom 02.12.2026. **Schwere:** schwer / mittel / leicht.

**Urteil: Einfrieren am 08.12. möglich, aber nur, wenn W1–W3 vorher erledigt sind.** V1, V2, V4, V5 und V7 sind behoben. V3 und V6 sind teilweise behoben. Das Streichen der semantischen Suche ist sauber durchgezogen: Keine Stelle lässt Embed, `nur_semantisch_findbar`, das Testwerkzeug für A13 oder „für alle Fälle gleich“ als gültig stehen. Es gibt nur Reste ohne Markierung, die durch spätere v5.2-Stellen schon ersetzt sind (W6). Alle neuen Zahlen stimmen. Neu oder offen sind drei Punkte, die das Einfrieren betreffen:
- **W1:** Der Status widerspricht sich selbst. v5.2 nennt sich Bauvorgabe, obwohl der Log-Eintrag fehlt.
- **W2:** Wo der verdeckte Testsatz liegt, ist nicht geregelt. Der bisherige Satz liegt samt Soll im gemeinsamen GitHub-Repo.
- **W3:** Ob die Rangprüfung abgeschottet werden kann, ist nicht belegt.

Stichprobe: 7 von 7 neuen Tatsachenbehauptungen in v5.2 (alle), dazu 6 nachgerechnete Zahlen. Neue Interview-Aussagen bringt v5.2 nur zu P9 (GF 1B 3.1a).

| # | Datei | Aussage (kurz) | Code / Quelle | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Benchmarks Z742–750 | „Herr Blanco, Frau von Alexingen und ich unterschreiben es“ | GF 1B 3.1a | belegt | wörtlich so (Volltext GF It. 3, Z40). Bezieht sich auf alle Abbruchgründe der Liste, also auch auf die Korrekturschleifen | – |
| 2 | Z743 | GF sagt nur „mehr werden statt weniger“, nicht „deutlich“ | GF 1B 3.1a | belegt | Volltext Z35. Richtig als unsere Deutung gekennzeichnet. Zu beachten: „statt weniger“ heißt, der GF erwartet, dass die Schleifen **sinken**. „Deutlich mehr“ entfernt sich also doppelt von seinem Satz | im Text ergänzen: Der GF erwartet einen Rückgang (W4) |
| 3 | Z744 | höchstens rund 24 Standardberichte im ersten Pilotmonat `[E: 6 je Woche × 4]` | CFO 1B 3.1 (320 Standardberichte im Jahr) | abgeleitet | 320 ÷ 52 ≈ 6,2 je Woche, die Rechnung stimmt. An der Stelle fehlt aber der Code | Code CFO 1B 3.1 an Z744 ergänzen |
| 4 | Z14, Z790 | Log #22 hält „Ja, einarbeiten“ des Nutzers fest | Entscheidungslog #22 | belegt | so im Log | – |
| 5 | Z14, Z790 | „Log #22 ist die Bestätigung nach §11 #25“, also ist v5.2 Bauvorgabe | Log #22 | abgeleitet, mit Widerspruch | #22 sagt selbst: „Alles Neue `[Vorschlag]`“. Außerdem beschreibt #22 genau die Regeln, die v5.2 streicht (semantisch als Zusatz, sonst „keine Aussage“). #22 kann v5.2 also nicht tragen | W1 |
| 6 | Z457 (überholt-Teil) | n8n Cloud speichert Ausführungen samt Eingabedaten | Recherche K1 Z171, Z196, P22 | belegt | „Ausführungsprotokolle des Workflows“ bleiben liegen | – |
| 7 | Z457 (b), Z48 | Das Speichern der Ausführungsdaten ist in n8n abschaltbar (P22) | Recherche K1 Z196, P22 | abgeleitet, zu weit | Die Recherche sagt nur: „Speichern **erfolgreicher** Läufe auf ‚Do not save‘“. Über fehlgeschlagene und **manuell** gestartete Ausführungen sagt der Vault nichts. Die Autorin wird WF2 voraussichtlich von Hand im Editor starten | W3 |

Zählung: 4 belegt, 3 abgeleitet (davon 2 mit Mangel), 0 unbelegt, 0 falsch.

**Nachgerechnet (P9 v5.2), alles richtig:**
- Clopper-Pearson, einseitig, obere 95-%-Grenze: bei 6/20 → 50,8 % („rund 51 %“), bei 2/20 → 28,3 % („rund 28 %“).
- Exakter Fisher-Test, einseitig 5 %, 20 gegen 20: Bei 6/20 in der Baseline ist 13 die kleinste Schwelle (p = 0,028; bei 12 wäre p = 0,056). Bei 2/20 ist es 8 (p = 0,032; bei 7 wäre p = 0,064).
- „Mit fester Baseline 10 bzw. 5“ stimmt mit P9 v5.1 überein.
- Zusätzlich: Weg (b) ergibt mit p = 0,508 bzw. 0,283 die Schwellen **15** bzw. **10** (je ≤ 5 %).

### 1. Stand der Mängel V1–V7

| Mangel v5.1 | Stand | Fundstelle v5.2 | Befund |
|---|---|---|---|
| V1 Infrastrukturregel legt Z2b vorab fest | **behoben** (durch Streichen) | Z535–536, Z539–542, Z459, Z600, Z845 | Die Regel „keine Aussage“ und das Feld `nur_semantisch_findbar` sind überholt. Der Vorrang der Regel in Z600 ist gestrichen, der Vorrang 0/0 bleibt. Z2b kann jetzt jedes Ergebnis haben. Neue Folgefrage: W4 und W5 |
| V2 Ausweg Testwerkzeug | **behoben** | Z534–535, Z539 Nr. 1, Z542 Nr. 4, Z783 | Es gibt keine Wahl mehr, also kann auch keine Wahl nach dem Lauf das Ergebnis bestimmen. Der Nachbau läuft auf demselben Stack wie V1 (Z542). Der Fallback (2) in §2a (Z137, Z198, Z487) betrifft das Modell von V1 und nicht A13. Er widerspricht dem nicht |
| V3 Leck bei der Rangprüfung K(a), kein Puffer | **teilweise** | Z48, Z121–122, Z457, Z796, Z847 | Der Puffer ist da: V0+ ist bis 07.12. fertig. Die Anpassungen werden protokolliert (`anpassungen`). Die Abschottung steht aber nur auf dem Papier, und Tarif und Rechte sind nicht belegt (W3). Den größeren Leckweg, die Ablage des Testsatzes, regelt v5.2 gar nicht (W2) |
| V4 Grenze nur zum Nachbilden | **behoben** | Z526, Z522, Z598, Z541, Z846 | max(20; V0+ + 5), mit der Begründung „gleiche Regel, nicht gleiche Zahl“. Z522 und Z598 sind als überholt markiert. Zur Fairness siehe Prüffrage 2b; Rest in W7 |
| V5 P9: Baseline wie ein genauer Wert, Unterzeichner | **behoben** | Z677, Z725–727, Z742–751 | Unterzeichner GF, CFO und BL; „deutlich“ ist als Deutung gekennzeichnet; Fisher oder Konfidenzgrenze als Wahl vor dem Pilot. Zahlen stimmen. Rest: Die Trennschärfe ist nicht beziffert (W4) |
| V6 Status unklar | **teilweise** | Z14, Z16, Z790, Z794 | Die Regel zu `[Vorschlag]` (Z16) ist klar und brauchbar. Der Status selbst widerspricht sich aber (W1) |
| V7 Fundstelle in Tabellen | **behoben** | Z174, Z255, Z354, Z848, Z902 | Eine Regel für alle drei Tabellen. Sie gilt auch für das Entdoppeln und die Rangprüfung (Z174) |

### 2. Neue Mängel aus v5.2

**(a) Überholte Stellen gegen gültigen Text.** Ich habe nach „Embed“, „semantisch“, „Vektor“, „Testwerkzeug“, „für alle Fälle gleich“ und „höchstens 20 Suchen“ gesucht. Keine Stelle lässt diese Begriffe als gültig stehen, ohne dass eine spätere v5.2-Stelle sie ausdrücklich ersetzt. Es bleiben Reste ohne Markierung an Ort und Stelle (W6): Z23, Z520, Z841, Z842 und Z758. „Testwerkzeug“ in Z137, Z198 und Z487 gehört zum Modell-Fallback in §2a und ist korrekt.

**(b) Begünstigt max(20; V0+ + 5) eine Seite?** Ja, den Workflow, und das ist gewollt. Die Grenze liegt immer bei mindestens V0+ + 5 und nie unter 20. Bindend wird das „+ 5“ erst ab 16 Suchen von V0+. V1 hat höchstens 6 Schleifen (A4). Der Nachbau hat also fast immer mehr Suchen als V1. Das liegt auf der Linie der Beweislast („im Zweifel Workflow“, Z572) und ist nicht unfair gegen V1. Die Regel „gleiche Regel, nicht gleiche Zahl“ ist zulässig, weil die Grenze vor dem Nachbau feststeht und nicht an V1 hängt. Zwei Reste:
- Z595 behauptet, die Begünstigung des Workflows sei „kleiner als in v4–v5.1“. Das stimmt nur zur Hälfte: Das Embed fällt weg, aber das Budget steigt um 5. Die Netto-Richtung ist offen.
- Ein Nachbau, der in einem Fall an die Grenze stößt und deshalb weniger findet als V1, liefert einen „Hinweis Agent“ aus dem Budget, nicht aus der Sache. Ob so ein Fall normal zählt, ist nicht vorab festgelegt (W7).

**(c) Reicht die Abschottung der Rangprüfung?** Nein, aus zwei Gründen:
- **n8n (W3):** Der Vault belegt nur, dass sich das Speichern **erfolgreicher** Läufe abschalten lässt (Recherche K1 Z196, P22). Für fehlgeschlagene und manuell gestartete Ausführungen gibt es keinen Beleg. `[Annahme Prüfer, nach meinem Wissen über n8n, nicht im Vault belegt: Für fehlgeschlagene und manuelle Ausführungen gibt es eigene Schalter, und Eigentümer und Admins einer n8n-Instanz sehen alle Projekte samt Ausführungen.]` Trifft das zu, schottet ein „eigenes Projekt“ auf der Team-Instanz nichts ab, sobald jemand aus dem Bauteam Eigentümer oder Admin ist. Eine „eigene Instanz“ heißt bei n8n Cloud ein zweites Abo, denn Pro wird je Instanz abgerechnet (Recherche K1 Z66, Z93: 60 €/Monat). Das ist weder geplant noch im Budget. §11 #31 erkennt die Frage, lässt sie aber offen. `ausfuehrungen_geloescht` beruht auf der Selbstauskunft der Autorin und hat keinen Nachweis.
- **Ablage (W2), schwerer als n8n:** Der bisherige Testsatz liegt samt Soll-Dateien im gemeinsamen GitHub-Repo (`07 Arbeitsplätze/Ole/Konzepte/Testsätze/…/soll/*.json`, laut `git ls-files`). Die Benchmarks regeln nicht, wo der Mindest-Testsatz v5 mit den 6 verdeckten Fällen, dem Soll, `rang_v0plus_wf2` und `anpassungen` liegt. Liegt er wie bisher im Repo, nützt die Abschottung in n8n nichts.

| # | Schwere | Stelle | Mangel | Vorschlag |
|---|---|---|---|---|
| W1 | **mittel (blockiert das Einfrieren)** | Z14, Z16, Z790, Z794 | **Der Status widerspricht sich.** Z14 sagt: „v5.2 gilt als **Bauvorgabe** nach Log #21 und #22“. Im selben Absatz und in §11 #29 heißt es: Ohne Log-Eintrag „gelten die Änderungen nach Regel 1 nicht“ (§1 Z84). #22 trägt v5.2 nicht: Dort steht „Alles Neue `[Vorschlag]`“, und #22 beschreibt die gestrichenen Regeln als gültig. Formal gilt damit heute v5.1 mit Embed-Zusatz und „keine Aussage“. Genau das wollte der Nutzer streichen. Die neue Frist für V0+ (07.12.) betrifft die Bauenden schon jetzt | Z14 ändern in: „Bauvorgabe ab Log #29; bis dahin Entwurf“. #29 bis 03.12. eintragen (Inhalt unten, Prüffrage 6) |
| W2 | **schwer (bestand schon vor v5.2, wird jetzt fällig)** | §5 Z344, §5d #11 Z457, §4 Rollen | **Für den verdeckten Testsatz fehlt eine Ablageregel.** Der bisherige Satz mit Soll liegt im gemeinsamen Repo, das alle Bauenden lesen. Für die 6 verdeckten Fälle (Z344), das Soll und die Felder `rang_v0plus_wf2` und `anpassungen` ist nicht geregelt, wo sie liegen. Werden sie wie bisher committet, ist der Lauf am 09.12. nicht verdeckt, und A9, A9b und A13 sagen nichts | Regel in §4 oder §5d: Verdeckte Fälle und das gesamte Soll liegen bis nach dem Lauf **außerhalb** des Repos und des Vaults, nur bei Autorin und Bewertern. Ins Repo kommen sie erst nach dem 10.12. Die Bauenden bekommen nur die offenen Fälle. Prüfen, ob die vorhandenen Soll-Dateien in `07 Arbeitsplätze/Ole` Fälle enthalten, die in den Mindest-Testsatz v5 übernommen werden sollen. Wenn ja: Diese Fälle gelten als offen, nicht als verdeckt |
| W3 | mittel | Z48, Z457 (b), Z796, Z847 | **Die Abschottung der Rangprüfung ist nicht belegt.** Die Quelle trägt nur das Abschalten bei erfolgreichen Läufen. „Eigenes Projekt“ schützt nicht vor Eigentümern und Admins `[Annahme Prüfer]`. Eine „eigene Instanz“ kostet ein zweites Abo, das nicht eingeplant ist. Die Löschung ist nicht nachweisbar | Bis 05.12. festlegen, statt „Instanz **oder** Projekt“ offen zu lassen. Variante 1: eine n8n-Instanz, auf die nur die Autorin Zugriff hat, z. B. lokal `[Annahme Prüfer: n8n ist selbst betreibbar; im Vault nicht belegt]`, mit importiertem WF2-Export und dem Mistral-Schlüssel für den Lauf. Variante 2: Ist die Autorin selbst Eigentümerin der Team-Instanz, ein Projekt nur für sie, mit abgeschaltetem Speichern für erfolgreiche, fehlgeschlagene und manuelle Läufe. Die Schalter vorher in P22 nachlesen und die Fundstelle in der Recherche nachtragen. `ausfuehrungen_geloescht` durch einen Screenshot der leeren Ausführungsliste belegen |
| W4 | mittel (vor dem Pilot, nicht vor dem PoC) | Z746–748 | **Die Trennschärfe von P9 v5.2 ist nicht beziffert, und P9 schlägt dann praktisch nie an.** Nachgerechnet bei fester Baseline 6/20 und Schwelle 13: Steigt der Rücklauf mit KI auf 40 %, bricht P9 nur in 2 % der Piloten ab; bei 50 % in 13 %, bei 60 % in 42 %. Zweite Runde (Baseline 2/20, Schwelle 8): bei 20 % in 3 %, bei 30 % in 23 %. Weg (b) ist noch schwächer (Schwellen 15 und 10). Dazu ist das Beispiel mit 20 Baseline-Berichten optimistisch: Im Pilotteam entstehen weniger als die 24 für die ganze Firma (Z744). Der GF will aber abbrechen, wenn die Schleifen nicht **sinken** (GF 1B 3.1a) | Die Werte in Z748 nennen. GF, CFO und BL sollen wissen, dass P9 in dieser Form fast nur noch eine Verdopplung erkennt. Vor dem Pilot entscheiden, ob P9 dann noch Abbruchkriterium ist oder über mehr Entwürfe bzw. einen längeren Zeitraum läuft. Das entscheiden die drei, nicht der PoC |
| W5 | mittel | Z543 Nr. 5 (letzter Satz), Z826, Z602–610 | **„Die Deutung fällt im Zweifel zugunsten des Workflows aus“ ist nicht als Regel gefasst.** Die Entscheidungsregel (Z602–610) liefert für Z2b oder K(b) weiter das Etikett „Hinweis Agent“, und das jetzt leichter (Nr. 5, erster Teil). Wie dieser Hinweis im Bericht eingeschränkt wird, steht nirgends. Damit ist die Deutung nach dem Lauf frei | Vor dem Einfrieren festlegen, wie das Ergebnis im Bericht heißt: „Hinweis Agent (gegen Teilstring und festen LLM-Schritt; Workflow mit semantischer Suche nicht geprüft, §12 Grenze 9)“. Den Satz „im Zweifel zugunsten des Workflows“ entweder in diese Formulierung überführen oder streichen. Gegenposition 1 unten |
| W6 | leicht | Z23, Z520, Z758, Z841, Z842 | **Reste ohne Markierung an Ort und Stelle.** Z23 („für alle Fälle gleich (20 Suchen)“) und Z520 („für alle Fälle gleich“ im Text der Zeile A13 (v5)) sind nicht als überholt markiert. Z841 nennt `grenze_suchen` = max(20; V0+), Z842 `nur_semantisch_findbar`. Beide sind erst in Z845 und Z846 ersetzt. Z758 ist unklar formuliert: „keine Regel ‚keine Aussage‘ … (**überholt (v5.2)**)“ lässt offen, was überholt ist. Keiner der Reste gilt noch, aber wer quer liest, stolpert darüber | An jeder dieser Stellen „überholt (v5.2)“ ergänzen. Z758 umformulieren: „die Regel ‚keine Aussage‘ bei fehlendem Embed ist überholt (v5.2)“ |
| W7 | leicht | Z526, Z541, Z595 | **Was gilt, wenn der Nachbau an die Grenze stößt, ist nicht festgelegt, und Z595 ist zu glatt.** Siehe Prüffrage 2b | Protokollfeld `grenze_erreicht` (ja/nein). Vorab festlegen, ob ein Fall mit „Nachbau findet weniger als V1“ **und** `grenze_erreicht = ja` normal zählt. Ich empfehle: Er zählt normal und wird im Bericht ausgewiesen, damit nicht wieder eine Abflussregel entsteht. Die Reihenfolge, in der der Nachbau an der Grenze abbricht, muss fest sein. Z595: „Netto-Richtung offen“ |
| W8 | leicht (bestand schon vor v5.2) | §5d #11 Z457, Z393 | **Die Rangprüfung mit WF2 gilt nur für K-Fälle.** Z2a ist ebenfalls „V0+ löst nach Bauplan“ (Z393) und verdeckt, wird aber nicht mit dem echten V0+ gegengeprüft. Dasselbe Muster wie N2, nur in Gruppe Z | Z2a in #11 aufnehmen, oder als Grenze nennen: „Z2a nur nach Bauplan geprüft“ |

### 3. Macht das Streichen den Agent-Nachweis leichter oder schwerer?

**Der Bearbeiter hat recht, was die Rechnung angeht, und die Vorgabe des Projektmanagers hat recht, was die Beweiskraft angeht. v5.2 sagt beides, verbindet es aber nicht mit einer Regel (W5).**
- **Rechnerisch leichter: stimmt, in beiden möglichen Lagen.** Hätte der EU-Endpunkt Embed gehabt, hätte der Nachbau in v5.1 ein Werkzeug mehr gehabt als V1. Das fällt jetzt weg, der Nachbau findet höchstens gleich viel, und „weniger als V1“ (Zeile 3, „Hinweis“) wird wahrscheinlicher. Hätte er Embed nicht gehabt, hätte die Regel „keine Aussage“ gegriffen. Sie war ein Abfluss, über den ein Agent-Signal in Z2b verschwand. Auch das fällt weg. In beiden Fällen ist das Etikett „Hinweis Agent“ jetzt leichter zu erreichen.
- **In der Sache schwerer: stimmt auch, aber anders, als Z543 es sagt.** Ein „Nachweis“ im Sinn von „kein fester Weg reicht“ war mit n = 2 je Gruppe nie erreichbar. Jetzt deckt das Ergebnis nur noch die Aussage „Teilstring plus fester LLM-Schritt reicht nicht“ (Z826). Der Hinweis wird also häufiger und schwächer zugleich. Der Satz „Damit ist der Agent-Nachweis in der Sache eher schwerer“ vermischt beides. Gefährlich ist das Etikett: Es landet als „Hinweis Agent“ im Bericht, und die Einschränkung steht nur als Grenze daneben.
- **Was für den Bearbeiter spricht:** Der Nachbau hat dasselbe Modell wie V1 und darf einen festen Schritt „Begriffe und Synonyme ziehen“ oder einen festen Materialvergleich einbauen (Z540). Damit nutzt er Bedeutung über dasselbe Mittel wie V1. Der Vergleich lautet jetzt sauber: Agent gegen den besten festen Ablauf **mit denselben Werkzeugen**. Gemessen wird so die Eigenschaft, die den Agenten ausmacht, nämlich die Wahl des nächsten Schritts. Eine Vektorsuche hätten beide nicht. Das ist eine Grenze des Umfangs und kein Strohmann, solange der Nachbau seine Möglichkeiten auch ausschöpft.
- **Wo der Strohmann-Vorwurf greift:** Z540 sagt „darf“, nicht „muss“. Lässt der Nachbauer den LLM-Schritt weg oder baut ihn schwach, ist der Workflow ein Strohmann, und niemand prüft das. Dazu kommt: Die Entscheidung zum Streichen fiel, nachdem die Prüfung gezeigt hatte, dass die semantische Suche nur dem Workflow helfen konnte. Von außen sieht das nach einer Wahl zugunsten des Agenten aus, auch wenn der Grund Vereinfachung war.

**Stärkste Gegenposition für TP 1:** „Ihr habt den Strohmann-Workflow gebaut. Z2b ist so konstruiert, dass Teilstring scheitert und nur Bedeutung hilft. Das Erste, was ein Praktiker dafür baut, ist eine Vektorsuche in einem festen Ablauf, und genau die habt ihr gestrichen, nachdem euer Prüfer gezeigt hatte, dass sie nur dem Workflow nützt. Euer Agent gewinnt nicht, weil er plant, sondern weil sein Sprachmodell Synonyme bildet. Das kann ein fester Ablauf auch.“

**Wie entkräften, vor dem Einfrieren:**
1. In A13 v5.2 Nr. 2 „darf“ zu „muss“ machen, wo es nötig ist: Zeigen die Protokolle von V1 einen Schlüsselwechsel über Bedeutung (z. B. ein Material- oder Synonymbegriff, der nicht in den Eingaben steht), **muss** der Nachbau an dieser Stelle einen festen LLM-Schritt enthalten. Eine zweite Person, die V1 nicht gebaut hat, bestätigt vor dem Lauf des Nachbaus, dass er die Protokolle ausschöpft.
2. Das Etikett nach W5 vorab festlegen.
3. Im Bericht den Grund für das Streichen nennen: einheitlicher Stack und keine Regel, die vorab ein Ergebnis festlegt (Prüfprotokoll v5.1, V1/V2). Dazu das Datum der Entscheidung, also vor jedem Lauf.
4. **Optional, Entscheidung des Nutzers:** nach dem Lauf eine **nicht zählende** Beobachtung, ob eine Vektorsuche die Soll-Stelle von Z2b und K(b) unter die ersten 5 bringt. Das widerspricht „ganz streichen“ nur, wenn sie zählt. Findet sie die Stelle, heißt der Hinweis im Bericht ausdrücklich „durch semantische Suche ersetzbar“. Ohne diese Beobachtung bleibt der Einwand stehen und wird nur offen genannt (Grenze 9).

### 4. P9 v5.2: Rechnung und Beleg

- Die Rechnungen stimmen, siehe „Nachgerechnet“ oben: Clopper-Pearson 50,8 % und 28,3 %, Fisher-Schwellen 13 (p = 0,028) und 8 (p = 0,032).
- Der Beleg „Herr Blanco, Frau von Alexingen und ich unterschreiben es“ (GF 1B 3.1a) steht wörtlich im Volltext GF Iteration 3, Z40, und gilt für die ganze Liste der Abbruchgründe.
- Rest: W4 (Trennschärfe) und der Code an Z744.

### 5. Neue Tatsachenbehauptungen

Siehe Tabelle oben: 4 belegt, 3 abgeleitet, 0 unbelegt, 0 falsch. Mängel bei Nr. 5 (W1) und Nr. 7 (W3); bei Nr. 3 fehlt der Code.

### 6. Status: Kann v5.2 ohne Log-Eintrag Bauvorgabe sein?

**Nein.** Nach §1 Regel 1 (Z84) ändert niemand Testfälle, Messgrößen oder Schwellen ohne Eintrag im [[Entscheidungslog]]. v5.2 ändert alle drei: A13, die Grenze, Soll-Felder, Fristen und die Fundstelle. Log #22 deckt v5.1 und hält „Alles Neue `[Vorschlag]`“ fest. Bis #29 eingetragen ist, ist v5.2 ein Entwurf mit Entscheidung des Nutzers, keine Bauvorgabe.

**Was in #29 gehört:**
1. Datum, Entscheider (Nutzer mit Projektmanager), Anlass: Prüfprotokoll v5.1, V1–V7, und diese Prüfung (W1–W8).
2. **Semantische Suche gestrichen**, für V0+, V1 und Nachbau, auf jedem Werkzeug. Entfallen: A13 v5.1 Nr. 4–6, der Ausweg über das Testwerkzeug, der Vorrang der Infrastrukturregel, die Felder `nur_semantisch_findbar`, `nachbau_suchart` und `nachbau_werkzeug`. `models.list` nur noch für das Chat-Modell. Verworfene Alternative: V1 und V2 einzeln reparieren (Nr. 5 begrenzen, Feld mechanisch setzen). Folge: Grenze 9 und das Etikett nach W5.
3. **Nachbau:** LLM-Schritt auf festem Weg, gegebenenfalls Pflicht nach Gegenposition 1; Grenze max(20; V0+ + 5), 20 und 5 gesetzt; Regel für `grenze_erreicht` (W7).
4. **Rangprüfung K(a):** V0+ fertig bis 07.12.; **welche** Umgebung (nicht „Instanz oder Projekt“, W3); Ausführungsdaten; Felder `anpassungen` und `ausfuehrungen_geloescht` mit Nachweis.
5. **Ablage des verdeckten Testsatzes und des Solls** außerhalb des Repos bis nach dem Lauf (W2).
6. **Fundstelle in Tabellen** = Dokument und Zeile.
7. **Status:** Was ist Bauvorgabe, was bleibt `[Vorschlag]` (Stack und Modell, Zahlenwert 20, Zusammensetzung des Testsatzes, wie Z16)? Ausdrücklich: Das „Alles Neue `[Vorschlag]`“ aus #22 ist für den PoC ersetzt.
8. **P9 v5.2** nur als Vorschlag für den Pilot. Unterzeichner GF, CFO und BL (GF 1B 3.1a). Die Trennschärfe nach W4 wird genannt.
9. Prüfstand: v5.2 geprüft am 02.12., Urteil siehe unten.

### Typ-Prüfung

- V1 ist ein Agent-Kandidat, V0+ ein Workflow.
- Der Nachbau mit festem LLM-Schritt ist weiter richtig als „Workflow mit KI-Extraktion“ eingestuft. Leitfrage „Steht der Lösungsweg vorher fest?“: ja, denn Stelle, Prompt und Modell sind fest, und es gibt weder Wahl des Werkzeugs noch eine Schleife (Z531).
- Ich habe keinen Fall gefunden, in dem ein Workflow als Agent verkauft wird.
- Neu ist die umgekehrte Gefahr: Ein „Hinweis Agent“, der nur gegen einen schwachen Nachbau zustande kommt, würde als Agent-Beleg gelesen (W5, Gegenposition 1).

### Konsistenz

- **Log #21 und #22:** #22 beschreibt v5.1, v5.2 weicht davon ab (W1). #21 ist unberührt.
- **Log #14:** Der Konflikt aus V2 ist weg, Fallback §2a stimmig.
- **Log #18:** V0+ unverändert, ohne Grenze, nur Teilstring (Z155, Z170).
- **Regel „neueste Information gilt“:** Sie ist eingehalten. Überholte Stellen sind bis auf W6 markiert, und an keiner Stelle gilt alter Text gegen neuen.
- **Zahlen nachgerechnet:** P9 (oben); die Grenze ist stetig bei V0+ = 15 (20 = 15 + 5); 144 Läufe unverändert.
- **Problem-IDs:** keine Abweichung.

### Gegenpositionen

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| „Hinweis Agent“ in Z2b oder K(b) | „Strohmann-Workflow: Vektorsuche gestrichen, nachdem sie nur dem Workflow half; der Nachbau hat den LLM-Schritt nicht ausgeschöpft.“ | Siehe Abschnitt 3: LLM-Schritt verpflichtend machen, Zweitprüfung des Nachbaus, Etikett vorab (W5), optional eine nicht zählende Beobachtung mit Vektorsuche |
| Verdeckter Lauf | „Eure verdeckten Fälle samt Soll lagen im gemeinsamen Repo.“ | W2: Ablageregel vor dem 04.12., Nachweis über die Git-Historie, dass keine verdeckten Fälle vor dem 10.12. committet wurden |
| K(a) „V0+ findet“ | „Die Autorin hat K(a) so lange umgebaut, bis V0+ ihn fand.“ | `anpassungen` mit Rang vorher und nachher (vorhanden), Zahl der Anpassungen im Bericht (Z825). Die Soll-Stelle bleibt unverändert |
| P9 als Abbruchkriterium | „Euer Kriterium erkennt eine Verschlechterung von 30 auf 50 % in 13 % der Piloten. Das ist Schmuck, kein Abbruch.“ | W4: Trennschärfe nennen, GF, CFO und BL entscheiden vor dem Pilot. Der Zeiteffekt läuft über k in P8 |
| Grenze max(20; V0+ + 5) | „Der Nachbau bekommt dreimal so viele Suchen wie der Agent Schleifen.“ | Gewollt (Beweislast beim Agenten, Z572). Im Bericht so begründen. `grenze_erreicht` ausweisen (W7) |

### Wer nachbessern muss

- **Projektmanager (Benchmarks PoC):** W1 (Status in Z14), W5 (Etikett), W6, W7, W8; W4 vor dem Pilot; A13 v5.2 Nr. 2 „muss“ (Gegenposition 1); Code an Z744.
- **Nutzer:** Log #29 bis 03.12. (Inhalt oben); Entscheidung zur nicht zählenden Beobachtung mit Vektorsuche (optional).
- **Autorin:** W2 (Ablage außerhalb des Repos), W3 (Umgebung für die Rangprüfung, Nachweis der Löschung).
- **Bauende:** W3 (WF2-Export bis 07.12.; klären, wer Eigentümer und Admin der n8n-Instanz ist); `models.list` für das Chat-Modell bis 03.12.
- **Recherche (Analyst):** P22 nachlesen. Gelten die Schalter auch für fehlgeschlagene und manuelle Läufe? Sehen Eigentümer und Admins alle Projekte? Dann Z196 der Recherche ergänzen.

### Urteil: Einfrieren am 08.12.

**Ja, möglich**, wenn vorher erledigt ist:
1. **bis 03.12.:** Log #29 eingetragen, Z14 angepasst (W1).
2. **bis 04.12., mit dem Testsatz:** Ablageregel für verdeckte Fälle und Soll in Kraft; keine verdeckten Fälle im Repo (W2).
3. **bis 05.12.:** Umgebung für die Rangprüfung festgelegt, Schalter in P22 geprüft (W3). Etikett „Hinweis Agent“ und die Pflicht zum LLM-Schritt im Nachbau festgelegt (W5, Gegenposition 1).
4. **07.12.:** V0+ fertig und exportiert. **08.12.:** Rangprüfung mit Nachweis, dann Einfrieren.

W6–W8 sind leicht und können bis zum Einfrieren mitlaufen. W4 betrifft den Pilot, nicht den PoC.

## Nachprüfung 02.12.2026 – Benchmarks PoC v5.1 ([[Benchmarks PoC]], Version 5.1)

**Prüfgegenstand:** Version 5.1 von [[Benchmarks PoC]] (876 Zeilen, nicht committet) nach der Nachprüfung von v5 (Abschnitt darunter, N1–N10). Geprüft gegen den Volltext Iteration 3 (BL, GF, CFO), [[Entscheidungslog]] #14, #18, #19, #21 und #22, [[Annahmen & Basiswerte]] §7.4 und [[KI-Agent vs. Chatbot vs. Workflow]]. Die P9-Schwellen habe ich mit der exakten Binomialverteilung nachgerechnet. Zur Orientierung, nicht als Faktenquelle, habe ich `07 Arbeitsplätze/Carlo/` (Baupläne) und den Testsatz in `07 Arbeitsplätze/Ole/` angesehen. Die Zeilenangaben (Z) beziehen sich auf den Stand vom 02.12.2026. **Schwere:** S = schwer, M = mittel, L = leicht.

**Urteil: Bauvorgabe bedingt.** Der Bau darf weiterlaufen. N2, N3, N6–N9 und der Rest von M4 sind behoben, N4 und N5 im Kern auch. Alle 13 geprüften Aussagen sind belegt, und alle nachgerechneten Zahlen stimmen. Neue schwere Mängel gibt es nicht. N1 ist aber nur teilweise behoben: Mit dem LLM-Schritt hat der Nachbau jetzt dieselben Mittel wie V1, denn V1 hat ebenfalls keine semantische Suche. Die Regel „fehlt Embed → keine Aussage“ (A13 v5.1 Nr. 5) hat damit keinen Grund mehr. Sie kippt den Fehler aus N1 in die Gegenrichtung: Z2b kann ohne Embed kein „Hinweis Agent“ mehr ergeben, gleich wie V1 abschneidet (V1). Dazu kommen der Ausweg über das Testwerkzeug, der nicht vorab festgelegt ist (V2), und ein mögliches Leck des verdeckten Falls K(a) bei der Rangprüfung in n8n (V3). V1–V3 müssen vor dem Einfrieren am Abend des 08.12. geklärt sein.

Stichprobe: 13 von rund 40 Interview-Aussagen. v5.1 bringt keine neuen Aussagen. Vorrang hatten die Stellen, die v5.1 neu stützen: P9, Empfänger-PL, K(a), Fallback und Datenschutz.

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Benchmarks Z654, Z703 | 3 von 10 gehen mit Korrekturen zurück, 1 von 10 in eine zweite Runde | BL 1B 3.2b | belegt | wörtlich so | – |
| 2 | Z703 | „Grob geschätzt, gezählt hat das bisher keiner“ | BL 1B 3.2 (vorab) | belegt | Die Vorbemerkung steht vor 3.2a und gilt für alle Teilfragen; der Code BL 1B 3.2 stimmt | – |
| 3 | Z654, Z716 | Abbruch, wenn die Korrekturschleifen bei BL „mehr werden statt weniger“ | GF 1B 3.1a | belegt | wörtlich so | – |
| 4 | Z654, Z715 | falsche Zuordnung: erster Fall gelbe Karte, zweiter das Ende | GF 1B 3.1a | belegt | – | – |
| 5 | Z663 | „Rechnerisch braucht ein Drittel der Berichte eine Schleife …“ | BL 1B 3.2c | belegt | wörtlich so | – |
| 6 | Z321 | K(a): zwei Kleberproben im selben Flur, Altgutachten, „Der halbe Flur war in den Achtzigern neu verlegt worden“ | BL 1B 3.3c | belegt | wörtlich so | – |
| 7 | Z346 | 4 von 10 Berichten mit Klärpunkt, Kopfzerbrecher 1 von 10; Widerspruch 1 von 20, davon 3 von 10 intern erklärbar | BL 1B 3.3a, 3.3c | belegt | – | – |
| 8 | Z334, Z383 | Laborbericht geht per E-Mail an den PL, „der den Laborauftrag ausgelöst hat“ | BL 1B 3.4b | belegt | – | – |
| 9 | Z354 | „P7“ statt 25-0412-P07, „spannendster Fall“ | BL 1B 3.4b | belegt | – | – |
| 10 | Z354 | Labor C rund 15 % der Proben | BL 1B 3.4a | belegt | – | – |
| 11 | Z125, Z519 | „Für Ihren Proof of Concept mit erfundenen Daten ist mir der Anbieter egal“ | GF 1B 3.4b | belegt | Der Satz geht weiter: „Für den Piloten mit echten Daten: nein.“ v5.1 nutzt ihn nur für den PoC, also richtig | – |
| 12 | Z413 | PoC ohne Prüfung durch den Datenschutzberater, solange mit eigenen Beispieldaten; zwei bis drei Wochen; 600–900 € aus dem Pilotbudget | GF 1B 3.5 | belegt | – | – |
| 13 | Z231, Z489 | 50 % / 30 %; „Immer zu klären“ bei über/unter Grenzwert | BL 1B 3.5a | belegt | – | – |

Zählung: 13 belegt, 0 abgeleitet, 0 unbelegt, 0 falsch.

### Stand der Mängel aus v5

| Mangel v5 | Stand | Befund |
|---|---|---|
| N1 A13 zu eng oder nicht festgelegt | **teilweise** | LLM-Schritt auf festem Weg erlaubt, mit richtigen Bedingungen (Z515). Die Suchart ist festgelegt (Z517). Neu entstanden sind V1 und V2 |
| N2 K(a) Bauplanlösbarkeit | **behoben** | Abnahme bei Rang ≤ 5 mit dem echten WF2, entdoppelt (Z158, Z321, Z443). Zur praktischen Seite siehe V3 |
| N3 Eingaben für Z2b | **behoben** | Auftragsliste und Kandidaten-mobiplan liegen in allen 16 Fällen bei, als eigene Quellenart. Die Zählregel steht, die Werkzeuge nehmen die Projektnummer als Parameter (Z280, Z336–340). Antwort auf die Prüffrage unten |
| N4 P9 | **behoben** | Schwellen exakt nachgerechnet, siehe Konsistenz. Rest für den Pilot: V5 |
| N5 Grenze unter V0+ | **behoben, mit Rest** | max(20; Suchen V0+). Der Mangel S1 kehrt dadurch nicht zurück, siehe V4 |
| N6 Fallback gegen Log #14 | **behoben** | S2 und T11a stehen auf „offen“, das Zielprodukt ist ungeklärt, der Vorbehalt steht im Bericht (Z126) |
| N7 T8 X1b | **behoben** | Z460 |
| N8 Z1 zwei Fassungen | **behoben** | Tabellenzeile und Ergänzung sagen jetzt beide „nach Schritt 3“. Der zweite Auftrag mit P07 liegt bei einem anderen PL (Z362, Z368) |
| N9 §7.4 ohne k | **behoben** | [[Annahmen & Basiswerte]] Z404–416, mit Tabelle für k = 0 / 0,5 / 1 h; Werte nachgerechnet (z. B. 38 % → 144 min, 34 % → 162, 31 % → 175) |
| N10 Teamplan: globaler Endpunkt, `-latest` | **nicht behoben** (betrifft den Bau, nicht die Datei) | `Bauplan n8n Bericht-Workflow.md` Z81 ruft weiter `api.mistral.ai/v1/ocr` auf. Z56 und Z193 sowie `Bauplan Agent V1.md` Z54 nennen weiter `mistral-large-latest`. Prüfen, ob der n8n-Knoten „Mistral Cloud Chat Model“ den EU-Endpunkt überhaupt einstellen lässt; sonst HTTP-Knoten |
| M4-Rest Vorrang 0/0 | **behoben** | Z577; auch für die Tabelle v3 |

### Antworten auf die Prüffragen

**N5: Ist max(20; Suchen von V0+) fair? Macht das S1 rückgängig?** Nein, S1 kehrt nicht zurück. S1 bestand darin, dass die Grenze an V1 hing, also am Prüfling selbst; so kam der Wechsel der Quellenreihenfolge verdeckt als Kriterium zurück. V0+ ist ein fester Ablauf, und der Nachbau tritt gegen V1 an, nicht gegen V0+. Die Regel ist für alle Fälle gleich, der Zahlenwert nicht. Das ist zulässig, muss aber auch so begründet werden. Z508 sagt weiterhin „Wichtig ist nur, dass die Grenze für alle Fälle gleich ist“, und Z575 nennt die Spalte noch „mit höchstens 20 Suchen je Fall“. Beides ist nicht als überholt markiert. Ein Rest bleibt (V4): Die Grenze erlaubt dem Nachbau nur, V0+ nachzubilden, nicht V0+ plus einen Zusatzschritt. Liegt V0+ in einem Fall über 20 Suchen, bleibt für den Zusatzschritt (z. B. Kandidaten-mobiplan) nichts übrig. Das trifft gerade die Ketten-Fälle mit vielen Treffern in Stufe 2.

**N1: Ist der LLM-Schritt auf festem Weg im Nachbau richtig eingestuft?** Ja. Die Leitfrage lautet: Steht der Weg vorher fest? Stelle, Prompt und Modell sind fest; das Modell wählt weder Werkzeug noch Quelle noch Abbruch, und es gibt keine Schleife (Z515). Damit ist der Schritt nach [[KI-Agent vs. Chatbot vs. Workflow]] ein „Workflow mit KI-Extraktion“. Daraus folgt aber V1: Mit dem LLM-Schritt hat der Nachbau dieselben Mittel wie V1, nämlich Teilstring-Werkzeuge und Modell. V1 bekommt keine semantische Suche (Z518). Findet V1 eine Stelle, die nur über die Bedeutung erreichbar ist, dann über Schlüssel, die das Modell selbst erzeugt. Das kann der Nachbau mit einem festen Schritt „Begriffe und Synonyme ziehen“ auch. Ein fehlendes Embed ist also kein struktureller Nachteil des Nachbaus mehr. Scheitert der feste Schritt, wo der offene Weg trifft, ist das genau das Signal, das A13 messen soll. Nr. 5 macht daraus „keine Aussage“. **Ausweg über das Testwerkzeug:** Nach Log #14 müssen dieselben Fälle einmal auf dem Zielprodukt laufen. Ohne Embed auf dem EU-Endpunkt geht das nicht; es ist dasselbe Muster wie N6. Ergibt der Nachbau auf dem Testwerkzeug „Workflow“, dann beschreibt das Ergebnis einen Workflow, der auf Stack A nicht baubar ist. Außerdem legt v5.1 nicht fest, wann Nr. 5 gilt („keine Aussage“) und wann der Ausweg („zählt normal“). Wird das erst nach dem Lauf gewählt, entscheidet die Wahl über das Ergebnis (V2). **`nur_semantisch_findbar`:** Ja, das ist ein Einfallstor, aber eines, das gegen den Agenten wirkt, nicht für ihn. „Mit keinem Schlüssel aus den Eingaben als Teilstring erreichbar“ (Z445) lässt offen, welche Schlüssel gemeint sind: die fünf festen Schlüssel von V0+? jedes Wort im Laborbericht? Die Autorin entscheidet das selbst. Z2b ist nach seiner Bauart („Kleber“ gegen „Bitumenmasse“) wahrscheinlich „ja“. Fehlt Embed, kann Z dann höchstens „keine Aussage“ ergeben. Nach der Entscheidungsregel wird daraus „Workflow nach Maßstab“, und zwar gleich, was V1 leistet.

**N3: Verrät jetzt noch etwas die Gruppe? Ändert sich die Lösbarkeit für V0+?** Kein Hinweis auf die Gruppe gefunden, der über das hinausgeht, was die Aufgabe selbst verrät: In Z fehlt die Projektnummer im Laborbericht, und genau das ist die Aufgabe. Auftragsliste, Empfänger-PL und Kandidaten-mobiplan liegen in allen Fällen bei (Z280, Z296, Z334, Z336). Die Lösbarkeit für V0+ ändert sich nicht, weil V0+ die Kandidaten-mobiplan nicht durchsucht (Z338). Z2b bleibt nach Bauplan für V0+ unlösbar, offen erklärt. Eine Nebenwirkung, vertretbar: Ablenker in den Kandidaten-mobiplan (Z337) treffen nur V1 und den Nachbau, nicht V0+. Das begünstigt den Workflow und sollte im Bericht neben „1 von 2 unlösbar“ stehen.

**N4: Stimmen die P9-Schwellen, und sollte P9 Abbruch oder Beobachtung sein?** Die Rechnung stimmt (exakte Binomialverteilung):
- n = 20: P(X ≥ 10 | p = 0,3) = 0,048 und P(Y ≥ 5 | p = 0,1) = 0,043, zusammen höchstens 9,1 %.
- n = 25: 4,4 / 3,3 / 7,7 %.
- n = 30: 4,0 / 2,6 / 6,6 %.
- Es sind jeweils die kleinsten Schwellen mit höchstens 5 %.
- Vergleichswerte: P(X ≥ 7) = 39,2 %, P(Y ≥ 3) = 32,3 %, P(X ≥ 9) = 11,3 %, P(Y ≥ 4) = 13,3 %.
- Trennschärfe: 24,5 / 58,8 / 87,2 % bei 40 / 50 / 60 % Rücklauf, 37 / 76 % bei 20 / 30 % zweiter Runde.
- Y ist eine Teilmenge von X. Die Summe als Obergrenze gilt trotzdem.

Als Abbruchkriterium ist die Regel vertretbar, als Beobachtung allein nicht. Der GF nennt steigende Korrekturschleifen ausdrücklich als Abbruchgrund, und die Gründe werden „vor dem Start“ aufgeschrieben und unterschrieben (GF 1B 3.1a). Eine reine Beobachtung wiche davon ab. Die schwache Trennschärfe ist offen ausgewiesen (Z714), der Trend läuft zusätzlich als Beobachtung (Z716), und der Zeiteffekt steckt in r (P8). „Deutlich mehr“ ist aber unsere Auslegung von „mehr werden“ und muss als Deutung gekennzeichnet sein. Der Rest steht in V5.

### Neue und verbliebene Mängel (nach Schwere)

| # | Schwere | Stelle | Mangel | Vorschlag |
|---|---|---|---|---|
| V1 | **M (wichtigster Punkt)** | Z519–520, Z445, Z577 | **Die Infrastrukturregel hat keinen Grund mehr und legt Z2b im Voraus fest.** Nach Nr. 1 hat der Nachbau dieselben Mittel wie V1 (Teilstring und Modell); V1 hat kein Embed. Nr. 5 macht aus „Nachbau mit festem Weg findet weniger als V1“, also dem gesuchten Agent-Signal, „keine Aussage“, sobald der Fall `nur_semantisch_findbar = ja` trägt und Embed fehlt. Das Feld setzt die Autorin nach eigenem Ermessen („Schlüssel aus den Eingaben“ ist nicht bestimmt). Z2b wird nach seiner Bauart wahrscheinlich „ja“ sein. Dann ist für Z ohne Embed ein „Hinweis Agent“ unmöglich, was immer V1 leistet: N1 mit umgekehrtem Vorzeichen | Nr. 5 streichen, oder eine Bedingung vorschalten: Nr. 5 gilt nur, wenn der Nachbau einen festen Schritt zur Erweiterung der Begriffe per LLM hatte und trotzdem nur mit semantischer Suche hätte finden können. `nur_semantisch_findbar` mechanisch festlegen: Der Generator prüft, ob irgendein Wort mit mindestens 4 Zeichen aus den Eingaben eines Falls als Teilstring an der Soll-Stelle vorkommt. So entfällt das Ermessen der Autorin |
| V2 | M | Z519 (Ausweg), Z518 | **Ausweg über das Testwerkzeug: nicht vorab festgelegt und im Widerspruch zu Log #14.** Wann Nr. 5 gilt und wann der Ausweg, ist offen; wird das nach dem Lauf entschieden, bestimmt die Wahl das Ergebnis. Ein Gegenlauf auf dem Zielprodukt ist ohne Embed auf dem EU-Endpunkt nicht möglich (wie N6). Ein „Workflow“ mit semantischer Suche ist dann auf Stack A nicht baubar | Bis 03.12., gleich nach `models.list`, festlegen und protokollieren: entweder Ausweg oder Nr. 5, nicht beides. Bei Ausweg ins Ergebnis schreiben: „Workflow setzt semantische Suche voraus; auf Stack A (EU) nicht verfügbar; Zielprodukt für diesen Teil offen“ |
| V3 | M | Z110, Z443 | **Die Rangprüfung mit WF2 kann den verdeckten Fall K(a) verraten, und für sie gibt es keinen Puffer.** n8n Cloud speichert Ausführungen samt Eingabedaten. Lässt die Autorin K(a) durch den WF2 der Bauenden laufen, können V0+- und V1-Bauende den Fall in den Ausführungen sehen. „Die Bauenden sehen nur Rang ≤ 5 ja/nein“ ist so nicht gesichert. V0+ ist am 08.12. fällig, Rangprüfung, Anpassung und Neuprüfung liegen am selben Abend wie das Einfrieren | WF2 exportieren und in einer eigenen Instanz oder einem eigenen Projekt laufen lassen, auf das nur die Autorin Zugriff hat, ohne gespeicherte Ausführungsdaten; oder die Ausführungen danach löschen und das protokollieren. V0+ bis 07.12. abends fertig |
| V4 | L–M | Z510, Z508, Z575 | **Die Grenze max(20; V0+) lässt nur das Nachbilden zu, nicht mehr.** Liegt V0+ über 20, hat der Nachbau kein Budget für einen Zusatzschritt, gerade in den Ketten-Fällen. Z508 („für alle Fälle gleich“) und Z575 (Spalte „höchstens 20 Suchen“) sind nicht nachgezogen | Grenze = max(20; Suchen V0+ + 5) `[Vorschlag]`, oder ausdrücklich erlauben, dass der Nachbau seine Zusatzschritte vor Stufe 2 legt. Z508 und Z575 als überholt (v5.1) markieren; Begründung „gleiche Regel, nicht gleiche Zahl“ |
| V5 | L (vor dem Pilot) | Z703–717 | **P9: Die gemessene Baseline wird wie ein genauer Wert behandelt; die Unterzeichner fehlen.** Im ersten Pilotmonat entstehen bei rund 6 Berichten je Woche in der ganzen Firma nur wenige Baseline-Berichte. „Mit dem gemessenen Wert neu rechnen“ unterstellt, dass dieser Wert genau ist. Entwürfe desselben PL sind nicht unabhängig, der Fehlalarm liegt dann höher. Laut GF 1B 3.1a unterschreiben GF, CFO und BL die Abbruchgründe; v5.1 nennt nur „Nutzer und GF“ | Statt Vergleich gegen eine feste Baseline einen Zwei-Stichproben-Vergleich (exakter Test nach Fisher) oder die obere Konfidenzgrenze der Baseline nutzen. „Deutlich“ als Deutung des GF-Satzes kennzeichnen. Unterzeichner: GF, CFO, BL |
| V6 | L | Z14, Z32, §11 #25, Log #22 | **Status von v5.1 unklar.** Log #22 hält „Nutzer (‚Ja, einarbeiten‘)“ fest. v5.1 führt alles als `[Vorschlag]`, und §11 #25 verlangt noch die Bestätigung mit Log-Eintrag. Z14 nennt nur Log #21 | Festhalten, ob #22 die Bestätigung nach #25 ist. Wenn ja: #25 erledigt, Z14 um #22 ergänzen. Wenn nein: ausdrücklich offen lassen, bis 04.12. |
| V7 | L | Z158, Z340 | **Fundstelle in mobiplan nicht einheitlich.** Entdoppelt wird nach „Dokument und Seite“. Für die Kandidaten-mobiplan gilt „die Zeile wie die Seite“. Für das mobiplan des eigenen Projekts, ebenfalls eine Tabelle, fehlt die Angabe | eine Regel für alle Tabellen: Fundstelle = Dokument und Zeile |

### Baubarkeit bis zum Einfrieren am 08.12.

**Bedingt baubar.** Kritischer Pfad:
- **03.12.:** Rollen besetzen (seit 28.11. offen, §11 #2); `models.list` auf dem EU-Endpunkt (§11 #18; Zugang nach §11 #9 nicht belegt); Entscheidung zu V2.
- **04.12.:** Testsatz mit Kandidaten-mobiplan und Auftragsliste in allen Fällen (der Generator muss erweitert werden).
- **05.12.:** Werkzeuge Auftragsliste und Kandidaten-mobiplan, Protokollfelder `llm_schritte`, `anzahl_suchen`, `grenze_suchen`.
- **07.12. statt 08.12.:** V0+ fertig.
- **08.12.:** Rangprüfung K(a) unter den Bedingungen aus V3; Einfrieren.

Der Nachbau läuft erst am 10.12. und hängt nicht am Einfrieren; die Suchart muss aber am 08.12. feststehen (Z110). Ohne die Rangprüfung zählt K(a) nach Z443 als „für V0+ unlösbar“. Das ist ein offener Ausweg, kein Risiko für den Lauf. Für den Lauf selbst entscheidend sind V0+ und die Rollen.

### Typ-Prüfung

V1 ist ein Agent-Kandidat, V0+ ein Workflow. Der Nachbau mit LLM-Schritt auf festem Weg ist richtig als „Workflow mit KI-Extraktion“ eingestuft, gemessen an der Leitfrage „Steht der Lösungsweg vorher fest?“. Keinen Fall gefunden, in dem ein Workflow als Agent verkauft wird. Mit V1 gibt es jetzt umgekehrt einen Fall, in dem ein mögliches Agent-Signal vorab zu „keine Aussage“ wird. Das ist kein Verstoß gegen die Methodik, macht den Test aber für Z möglicherweise nicht mehr ergebnisoffen.

### Konsistenz

- **Log #14:** Ausweg in A13 Nr. 5, siehe V2. Fallback §2a jetzt stimmig (N6).
- **Log #18:** V0+ bleibt unverändert, ohne Grenze, ohne Modell, nur Teilstring (Z155, Z159).
- **Log #19, #21, #22:** stimmen inhaltlich überein; zum Status V6.
- **Annahmen §7.4:** stimmt mit §9c überein (121/91/61 … 180/150/120 min).
- **Nachgerechnet, alles richtig:**
  - P9 für n = 20/25/30 (siehe oben).
  - Merkmalskette Z höchstens 4 Suchen (Z339).
  - 15 Suchen in Stufe 1 von V0+ (5 Schlüssel × 3 Quellenarten).
  - 144 Läufe.
- **Nicht nachgezogen:** Z508, Z575 (V4); Z14 (V6).
- **Problem-IDs:** keine Abweichung. Die Regel „neueste Information gilt“ ist eingehalten; überholte Stellen sind gekennzeichnet, außer den genannten.

### Gegenpositionen

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| Z ergibt „Workflow“ oder „keine Aussage“ | „Euer Test konnte für Z2b gar kein Agent-Signal liefern: Ohne Embed habt ihr es per Regel zu ‚keine Aussage‘ gemacht, obwohl V1 auch kein Embed hatte.“ | V1 beheben: Nr. 5 streichen oder begrenzen, `nur_semantisch_findbar` mechanisch festlegen, vor dem Einfrieren |
| „Workflow reicht“ über den Nachbau auf dem Testwerkzeug | „Euer Workflow braucht eine semantische Suche, die es auf eurem Zielprodukt nicht gibt.“ | V2: Wahl vorab protokollieren; den Vorbehalt zum Zielprodukt ins Ergebnis schreiben |
| K(a) „V0+ findet“ (Rang ≤ 5) | „Die Autorin hat den Fall so lange umgebaut, bis V0+ ihn fand, und die Bauenden haben den verdeckten Fall in n8n gesehen.“ | Jede Anpassung mit Datum und Grund im Soll protokollieren; V3: getrennte Instanz, Ausführungen gelöscht, mit Nachweis |
| P9 als Abbruchkriterium | „Eure Regel erkennt einen Anstieg von 30 auf 40 % nur in einem von vier Piloten.“ | Steht schon offen in Z714. Ergänzen: Für den Zeiteffekt sorgt P8 über k; für die Qualität gelten zusätzlich die GF-Regel zur falschen Zuordnung und die Trendbeobachtung. Baseline mit Konfidenzgrenze (V5) |
| Agent-Anteil insgesamt | „Rund 5 erklärbare Widersprüche im Jahr; das trägt keinen Agenten.“ | steht in §12 (Z788); im Bericht unverändert so nennen |

### Wer nachbessern muss

- **Projektmanager (Benchmarks PoC):** V1, V2 (Festlegungsregel), V4, V6, V7; V5 vor dem Pilot.
- **Autorin:** V1 (Feld `nur_semantisch_findbar` nach der mechanischen Regel), V3 (Rangprüfung nur in einer abgeschotteten Instanz).
- **Bauende (Carlo):** N10 (EU-Endpunkt und feste Modellversion im Bauplan; prüfen, ob der n8n-Knoten den EU-Endpunkt einstellen lässt), V3 (V0+ bis 07.12., Export von WF2), `models.list` bis 03.12.
- **Nutzer:** V2 (Ausweg ja oder nein, bis 03.12.), V6 (Status von Log #22).

## Nachprüfung 02.12.2026 – Benchmarks PoC v5 ([[Benchmarks PoC]], Version 5)

**Prüfgegenstand:** Version 5 von [[Benchmarks PoC]] (808 Zeilen, nicht committet) nach der Prüfung von v4 (Abschnitt darunter). Geprüft habe ich gegen den Volltext Iteration 3 (BL, GF, CFO), gegen [[Entscheidungslog]] #14, #18, #19 und #21, [[Annahmen & Basiswerte]] §7.1–7.4, [[Recherche Lizenz- und Nutzungskosten K1]] §4, §5, §7 und §8 sowie [[KI-Agent vs. Chatbot vs. Workflow]]. Zur Orientierung, nicht als Faktenquelle, habe ich außerdem `07 Arbeitsplätze/Carlo/Bauplan Agent V1.md` und `Bauplan n8n Bericht-Workflow.md` gelesen. Die Zeilenangaben (Z) beziehen sich auf den Stand vom 02.12.2026. **Schwere:** S = schwer, M = mittel, L = leicht.

**Urteil: Bauvorgabe bedingt.** Der Bau darf beginnen. Beide schweren Mängel aus v4 sind behoben (S1, S2), außerdem M1, M3, M4 und M5 sowie L1–L5. Die Belege sind sauber: Alle 15 geprüften Aussagen sind belegt, eine davon ist als abgeleitet gekennzeichnet. Alle nachgerechneten Zahlen stimmen. Neue schwere Mängel gibt es nicht. Offen ist aber, ob der Nachbau-Test A13 in v5 fair ausfällt: Er schließt einen LLM-Schritt auf festem Weg aus, lässt Embedding offen und legt die Suchart nicht fest (N1). Dazu kommen der Rest von M2 (N2) und die Eingaben für Z2b (N3). Diese drei Punkte müssen vor dem Einfrieren der Testfälle am Abend des 08.12. geklärt sein. Sonst kann „Hinweis Agent“ aus den Regeln des Tests kommen und nicht aus der Sache. N4 (P9) muss vor dem Piloten geklärt sein, nicht vor dem PoC.

Stichprobe: 15 von rund 40 Interview-Aussagen in v5. Vorrang hatten die Aussagen, auf denen k, r, P9, die Merkmalskette, der K-Fall (a) und §2a aufbauen.

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Benchmarks PoC Z607–614 | 3 von 10 gehen mit Korrekturen zurück, 1 von 10 in eine zweite Runde | BL 1B 3.2b | belegt | wörtlich so | – |
| 2 | Z607–614 | Baseline „grob geschätzt“ | BL 1B 3.2 (vorab) | abgeleitet | Die Vorbemerkung „gezählt hat das bisher keiner“ gilt für alle Teilfragen; die Zuordnung zu b) ist ein zulässiger Schluss | – |
| 3 | Z623–640 | 7,5–8 h enthalten 0,5–1 h Korrektur | BL 1B 3.2c | belegt | – | – |
| 4 | Z623–640 | „rund 30 Minuten je Bericht“, Prüfzeit kommt obendrauf | BL 1B 3.2c | belegt | – | – |
| 5 | Z269, Z302 | K-Fall (a): Kleberproben im selben Flur, Erklärung im Altgutachten (Flur in den 80ern neu verlegt) | BL 1B 3.3c | belegt | Beispiel richtig wiedergegeben | – |
| 6 | Z269 | Erklärung in eigenen Unterlagen bei rund 3 von 10, widersprüchliche Werte bei rund 1 von 20 Berichten | BL 1B 3.3c | belegt | – | – |
| 7 | Z337–363 | Labor C rund 15 % der Proben | BL 1B 3.4a | belegt | – | – |
| 8 | Z296–315 | Laborbericht geht an den PL, der den Auftrag ausgelöst hat (Empfänger-PL) | BL 1B 3.4b | belegt | – | – |
| 9 | Z337–363 | Labor C lässt die Projektnummer weg, „P7“ | BL 1B 3.4b | belegt | „Datum unbelegt“ ist richtig vermerkt: BL nennt kein Datum | – |
| 10 | Z296–315 | Prüfregeln für Parallelproben (Asbest, 50 % / 30 %, Grenzwert) | BL 1B 3.5a | belegt | – | – |
| 11 | Z536–551 | GF-Aussagen zu Agent und Nutzen | GF 1B 3.1a | belegt | beide Stellen geprüft | – |
| 12 | §2a Z89–114 | Für den PoC mit erfundenen Daten ist der Anbieter egal | GF 1B 3.4b | belegt | wörtlich so; v5 begründet den Ausschluss von Claude richtig mit Regel 6, nicht mit dem GF | – |
| 13 | Z89–114 | 2–3 Wochen, 600–900 € aus dem externen Budget, solange mit eigenen Beispieldaten gearbeitet wird | GF 1B 3.5 | belegt | – | – |
| 14 | Z623–659 | „Für Ihre Hochrechnung nehmen Sie bitte diese Zahl“ | CFO 1B 3.1 | belegt | – | – |
| 15 | §11, L2 Z569 | Payback 12, höchstens 18 Monate, netto, vier Kostenposten; der Volltext CFO endet bei 3.5b | CFO 1B 3.4a/b | belegt | – | – |

Zählung: 14 belegt, 1 abgeleitet, 0 unbelegt, 0 falsch.

### Stand der Mängel aus v4

| Mangel v4 | Stand | Befund |
|---|---|---|
| S1 Aufrufgrenze A13 holt den Wechsel der Quellenart verdeckt zurück | **behoben** | Feste Grenze „20 Suchen je Fall“, eine Zähldefinition für alle („1 Suche = 1 Schlüssel über 1 Quellenart“), nicht mehr an V1 gebunden (Z478–482). Neue Fragen dazu siehe N5 |
| S2 Zeitplan, Testsatz und Teamplan passen nicht zusammen | **behoben** | Zeitplan v5, Stichtag 09.12., 16 Fälle, ein Stack und ein Modell, deckungsgleich mit Log #21. Restrisiko: V1 ist am 08.12. fällig, das Einfrieren ist am Abend des 08.12. Es gibt keinen Puffer |
| M1 Merkmalskette ohne Empfänger-PL | **behoben** | Empfänger-PL steht in den Eingaben und ist Schritt 2 der Kette. Z2a und Z2b laufen beim selben PL, mit Begründung (Z296–315, Z337–363) |
| M2 K-Fall nach BL 3.3c fehlt | **teilweise** | Fall (a) ist ergänzt, ebenso die Regeln zu höchstens 2 Ablenkern, zur Reihenfolge und zur Rangangabe. Offen ist N2 |
| M3 Korrekturzeit k fehlt in r | **behoben** | r = 1 − (p+b+k)/h und P9 stehen drin (Z607–659); die Rechnungen stimmen |
| M4 Entscheidungsregel unscharf | **behoben** | Leichte Überschneidung: Zeile 5 („gleich viel oder weniger“) und Zeile 6 (0/0) der Tabelle „Agent-Frage v5“ treffen beide den Fall 0/0. Ein Satz zum Vorrang genügt |
| M5 Modell nicht festgelegt | **behoben** | §2a, M5 Modell (Z240–245) |
| L1–L5 | **behoben** | Eine neue Unstimmigkeit, siehe N8 |

### Neue und verbliebene Mängel (nach Schwere)

| # | Schwere | Stelle | Mangel | Vorschlag |
|---|---|---|---|---|
| N1 | **M (wichtigster Punkt)** | Z478–482, Z493 | **A13 ist für den Nachbau zu eng oder nicht festgelegt.** (1) „Ohne Modellentscheidung“ schließt einen LLM-Vergleichsschritt auf festem Weg aus. Nach [[KI-Agent vs. Chatbot vs. Workflow]] ist ein solcher Schritt aber ein „Workflow mit KI-Extraktion“, also kein Agent. Der Ausschluss benachteiligt den Nachbau genau dort, wo der Schlüssel wechselt: bei K(b) und Z2b. (2) Ob es auf dem EU-Endpunkt Embedding gibt, ist offen (§11 #18, Recherche §8 #3). Fehlt es, bleibt dem Nachbau nur die Teilstringsuche. (3) Z482 lässt offen: „Teilstring auf Zielprodukt oder semantisch auf Testwerkzeug“. Ein „Hinweis Agent“ kann dann aus der Infrastruktur kommen statt aus dem Konzept | Vor dem verdeckten Lauf festlegen: LLM-Schritt auf festem Weg im Nachbau erlaubt (oder den Ausschluss begründen); eine Suchart; ist die gewählte Suchart nicht verfügbar, ergibt das Vergleichspaar „keine Aussage“, nicht „Hinweis Agent“ |
| N2 | M | Z302, Z410 (§5d #3) | **K-Fall (a): Bauplanlösbarkeit nicht gesichert (Rest von M2).** V0+ sucht fest in der Reihenfolge mobiplan → Plan → Altgutachten, mit k = 5 (Log #18). Jeder Treffer im Altgutachten steht also hinter allen Treffern aus mobiplan und Plan. Beiläufige Treffer („Flur“ in Notizen, auf Planseiten, der Objektname auf mehreren Gutachtenseiten) können die Soll-Stelle über Rang 5 schieben. „Erreichbar“ in §5d #3 heißt nicht Rang ≤ 5. Der Fall wäre dann bauplanlösbar erklärt, für V0+ aber nicht lösbar | Abnahmebedingung für (a): rang_v0plus_bauplan ≤ 5, gemessen mit dem echten V0+ (WF2) vor dem Einfrieren; Treffer je Dokument und Seite entdoppeln |
| N3 | M | Z339–363, §5 „jeder Fall dieselben Eingabearten“ | **Z2b braucht Eingaben, die nicht in der Eingabetabelle stehen.** Für Z2b muss V1 die mobiplan-Freitexte anderer Kandidatenprojekte lesen. Das sieht die einheitliche Eingabetabelle nicht vor. Wird es nur für Gruppe Z mitgegeben, verrät die Eingabe die Gruppe. Im Teamplan sind die Werkzeuge außerdem an `case_id` gebunden, und es gibt kein Werkzeug für die Laborauftragsliste | Eingaben für alle 16 Fälle gleich festlegen (Auftragsliste und Kandidaten-mobiplan immer mitgeben oder nie). Klären, ob Filter auf die Auftragsliste als Suchen zählen |
| N4 | M | Z607–614 (P9) | **P9 bricht zu oft ohne Grund ab.** Bei rund 20 Entwürfen und einer Baseline von 3 von 10 ist P(X ≥ 7 \| n = 20, p = 0,3) ≈ 0,39. „Über Baseline → Abbruch“ greift also in rund 40 % der Piloten, auch wenn sich nichts geändert hat. Für die zweite Runde: P(X ≥ 3 \| p = 0,1) ≈ 0,32. Die Baseline selbst ist „grob geschätzt“ (BL 1B 3.2) | Toleranz oder Trend festlegen (z. B. einseitiger Test, mehrere Wochen) und vor dem Pilot eine gemessene Baseline erheben. Nötig vor dem Pilot, nicht vor dem PoC |
| N5 | L–M | Z478–482 („Warum 20“) | **Die Grenze von 20 Suchen kann unter V0+ selbst liegen.** Gegenüber V1 ist sie fair: V1 hat höchstens 6 Werkzeugaufrufe, der Nachbau also mehr als das Dreifache. Diese Asymmetrie ist gewollt und vertretbar. Die Zähldefinition passt zu den Werkzeugen (1 Begriff, 1 Quelle). Aber Stufe 1 von V0+ braucht schon 5 × 3 = 15 Suchen, Stufe 2 kommt unbegrenzt dazu. Der Nachbau kann V0+ also unter Umständen nicht einmal nachbilden | Grenze ≥ Suchzahl von V0+ im selben Fall setzen oder Stufe 2 von V0+ ebenfalls begrenzen |
| N6 | M | §2a Z113 | **Der Fallback widerspricht Log #14.** Fallback (2), der globale Endpunkt als Testwerkzeug, ist für den PoC zulässig (GF 1B 3.4b). Er greift aber gerade dann, wenn auf dem EU-Endpunkt kein geeignetes Modell läuft. Dann ist der Lauf mit 5–10 Fällen auf dem Zielprodukt (S2, Log #14) unmöglich, und Stack A als Zielprodukt steht in Frage | Für diesen Fall ausdrücklich festhalten: S2/T11a „offen“, Zielprodukt ungeklärt; der Befund gilt nur für das Testwerkzeug |
| N7 | L | Zeile T8 | T8 nennt noch „X1a, X1b“. Im Mindest-Testsatz v5 steht nur X1a. X1b ist nicht als überholt gekennzeichnet | angleichen |
| N8 | L | Tabellenzeile Z1 / Ergänzung v5 Z337–363 | Laut Tabellenzeile Z1 ist der Kandidat erst nach Probenzahl und Parameterliste (Schritte 4–5) eindeutig. Die Ergänzung v5 sagt als gemeinsame Regel für V0, V0+ und V1: eindeutig nach Schritt 2–3 | eine Fassung |
| N9 | L | [[Annahmen & Basiswerte]] §7.4 | Die p-Grenzen (2,0 / 2,6 / 2,3 / 2,9 h) gelten nur für k = 0; ein Hinweis darauf fehlt. Benchmarks §11 #23 weist das dem Quantifizierer zu | Hinweis in §7.4 ergänzen |
| N10 | L (Hinweis) | Teamplan Carlo | OCR läuft über den globalen Endpunkt (`api.mistral.ai/v1/ocr`), das Modell ist `mistral-large-latest` ohne feste Version. Beides passt nicht zu §2a (nur EU-Endpunkt, ein Modell) | beim Bau auf den EU-Endpunkt und eine feste Modellversion umstellen oder als Testwerkzeug kennzeichnen (Log #14) |

### Stack und Modell (§2a)

Stimmig mit [[Recherche Lizenz- und Nutzungskosten K1]]. Stack A ist mit 85 € im Monat der günstigste (§5: A 85 / 90 / 120 €; über alle Stacks 85 / 190 / 465 €; Rechnung §4 mit 83,92 / 86,19 / 94,92 € nachvollzogen). Mistral ist nur auf dem EU-Endpunkt vorgesehen, ohne Labs- und Preview-Modelle; das entspricht §7.2/§7.3 (DPA, Training aus, nur EU-Endpunkt, ZDR, schriftliche Anfrage), und die Stellen sind richtig zitiert. Den Ausschluss von Claude begründet v5 richtig mit Regel 6 (Claude hat Testfälle erzeugt), nicht mit dem GF: Laut GF 1B 3.4b ist für den PoC jeder Anbieter zulässig, für den Betrieb gilt GF 1B 3.4a (AVV, EU, kein Training). Es fehlt: Für A13 ist kein Embedding-Dienst genannt (Supabase und Embed, siehe N1), und dass OCR und Embed auf dem EU-Endpunkt verfügbar sind, ist nicht geprüft (§8 #3, §11 #18).

### Typ-Prüfung

V1 (Schleife mit Function Calling, höchstens 6 Durchläufe, das Modell wählt Werkzeug und Begriff) ist als Agent-Kandidat richtig eingestuft. V0+ (fester Teilstring, feste Quellenreihenfolge) ist richtig als Workflow eingestuft. Die Entscheidungsregel „Agent-Frage v5“ (Z536–551) stellt die Leitfrage richtig: Löst ein fester Weg (A13) die Fälle genauso, ist es kein Agent. Log #19 erlaubt ausdrücklich ein Workflow-Ergebnis. „Keine Aussage“ als dritter Ausgang ist richtig. Er muss aber auch greifen, wenn die Infrastruktur für den Nachbau fehlt (N1). Z2b ist für V0+ planmäßig unlösbar: Die Kette verbietet Freitext und lässt die mobiplan-Spalte „Material“ aus. Das ist offen erklärt („1 von 2 nach Bauplan unlösbar“), also nicht verdeckt gegen V0+ gebaut. Fair ist es aber nur, wenn A13 diesen Schritt nachbauen darf. Damit hängt die Typfrage für Z2b ganz an N1. Keinen Fall gefunden, in dem ein Workflow als Agent verkauft wird.

### Konsistenz

- **Log #21:** stimmt überein (Stichtag 09.12., 16 Fälle, ein Stack, ein Modell, PDF-Qualität gestrichen, Wahl in v5 §2).
- **Log #14:** Widerspruch im Fallback, siehe N6.
- **Log #18 und #19:** stimmen überein.
- **[[Annahmen & Basiswerte]] §7.4:** Die Schwellen 42,7 / 35,6, 38,7 / 31,6 und 33,9 / 30 % sowie p_max = (0,7 − r) × 7,5 h sind richtig übernommen; k ist dort noch nicht eingebaut (N9).
- **Nachgerechnet, alles richtig:**
  - p-Grenzen mit k: 121/91/61, 139/109/79, 153/123/93, 171/141/111, 180/150/120 min.
  - 2,05 / 1,55 / 1,05 h.
  - a = 0,8: 58 / 28 / ≈ 0.
  - 7–13 Prozentpunkte.
  - 3/320 = 0,94 %, 3/240 = 1,25 %, 3/128 = 2,3 %.
  - Spanne 45/37/31 % (42,9–50 %), mit Faktor 2: 100/67/50 %.
  - 320/20 × 0,3 = 4,8.
  - P2 178/167/720.
  - T11a 34,31 / 33,00.
  - 144 bzw. 234 Läufe.
  - 6 verdeckt + 10 offen = 16.
  - 24 Fehlererkennungen.
  - 6 Berichte je Woche.
- **Problem-IDs:** keine Abweichung gefunden. Die Regel „neueste Information gilt“ ist eingehalten: Werte aus Runde 3 ersetzen ältere Schätzungen, und die alten Zeilen sind gekennzeichnet (Z699). Ausnahmen: N7 und N8.

### Gegenpositionen

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| „Hinweis Agent“ bei K(b)/Z2b | „Der Nachbau durfte weder LLM noch Embedding nutzen. Ihr habt einen Workflow mit KI-Schritt gegen einen Agenten mit KI verglichen.“ | N1 beheben. Im Bericht zeigen, dass der Nachbau dieselbe Modellstufe nutzen durfte, und den Ausgang „keine Aussage“ bei fehlender Infrastruktur belegen |
| K-Fall (a) „bauplanlösbar“ | „V0+ scheitert nicht am Konzept, sondern an eurer Quellenreihenfolge und an k = 5.“ | N2: Rang ≤ 5 mit dem echten V0+ vor dem Einfrieren nachweisen und protokollieren |
| Z2b zeigt Agentennutzen | „Z2b ist für V0+ absichtlich unlösbar gebaut; ein Materialvergleich wäre ein naheliegender fester Schritt.“ | Offenlegung steht schon in v5; dazu Nachbau mit festem Materialvergleich zulassen (N1) und Eingaben vereinheitlichen (N3) |
| Wirtschaftlichkeit K1 | „Widersprüchliche Laborwerte gibt es bei rund 1 von 20 Berichten (BL 1B 3.3c), Erklärung in eigenen Unterlagen bei 3 von 10. Das sind wenige Fälle im Jahr; dafür reicht ein Workflow.“ | steht schon in §12; im Bericht den Anteil der Agenten-Fälle am Nutzen getrennt ausweisen |
| Fallback §2a | „Euer Messwert gilt nicht für das Zielprodukt, das ihr empfehlt (Log #14).“ | N6: im Fallback-Fall S2/T11a als offen kennzeichnen; vorher models.list auf dem EU-Endpunkt (§11 #18) |
| P9 im Pilot | „Euer Abbruchkriterium schlägt in 40 % der Fälle zufällig an.“ | N4: Toleranz festlegen, Baseline messen. Für TP 1 genügt der Hinweis, dass P9 vor dem Pilot kalibriert wird |

### Wer nachbessern muss

- **Projektmanager (Benchmarks PoC):** N1, N2 (Abnahmeregel), N3 (Eingabetabelle), N5, N6, N4, N7, N8, Vorrangsatz zu M4.
- **Autorin und Generator der Testfälle:** N2 (Rangprüfung mit WF2 vor dem Einfrieren), N3 (gleiche Eingaben für alle Fälle).
- **Bauende (Carlo):** N10; Werkzeuge für die Auftragsliste und für das mobiplan der Kandidatenprojekte (N3); Embedding und OCR auf dem EU-Endpunkt prüfen (N1).
- **Quantifizierer:** N9.

## Prüfung 02.12.2026 – Benchmarks PoC v4 ([[Benchmarks PoC]], Version 4, Änderungen 1–8)

**Prüfgegenstand:** Version 4 von [[Benchmarks PoC]] für Auftragsschritt 3. Seit es keine Fragerunde mehr gibt, entscheidet nur noch der PoC, ob K1 einen echten Agenten enthält. Ich habe gegen den Volltext Iteration 3 (BL, GF, CFO), gegen [[Annahmen & Basiswerte]] §7.4, gegen [[Recherche Lizenz- und Nutzungskosten K1]], [[Widersprüche & Datenlücken]] und [[KI-Agent vs. Chatbot vs. Workflow]] geprüft. Zum Stand des Testsatzes habe ich außerdem `07 Arbeitsplätze/Ole/Konzepte/Testsätze/Testsätze.md` und `07 Arbeitsplätze/Carlo/PoC-Plan Bericht-Workflow mit Agent.md` gelesen. Die Zeilenangaben (Z) beziehen sich auf den Stand vom 02.12.2026, nicht committet. **Schwere:** S = schwer, M = mittel, L = leicht.

**Urteil: noch keine Bauvorgabe (bedingt).** Die Belege sind sauber: 28 von 30 geprüften Aussagen sind belegt oder abgeleitet und als solche gekennzeichnet. Es gibt eine überholte Aussage und eine unbelegte Nebenannahme. Alle Rechnungen stimmen (T11a, §9a, §9c, 3/n). Die Kernfrage beantwortet v4 aber nur zur Hälfte. Der Nachbau-Test A13 ist richtig gedacht, doch seine Aufrufgrenze holt den Wechsel der Quellreihenfolge als verdecktes Kriterium zurück (S1). Dazu passen Zeitplan, Testsatz und Teamplan nicht mehr zusammen (S2). Nach Regel 1 gilt v4 ohne Log-Eintrag ohnehin nicht. Wenn S1, S2 und M1 behoben sind und der Log-Eintrag steht, taugt v4 als Bauvorgabe. Die übrigen Mängel lassen sich während des Baus beheben.

Stichprobe: 30 von rund 45 belegten Aussagen der v4-Teile (§4 Spanne, §5 Nachträge, §5a–5c, §6 T11a/T15/T13, §7 Nachtrag, §9a/9c). Den Vorrang hatten Aussagen, auf denen Gruppe Z, T15, P8 und die Agent-Frage aufbauen. Zusätzlich habe ich alle Zahlen in T11a, §9a, §9c und §6 („3 ÷ n“) vollständig nachgerechnet.

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Benchmarks Z242 | Labor C lässt die Projektnummer manchmal weg, „P7“ statt 25-0412-P07 | BL 1B 3.4b | belegt | wörtlich | – |
| 2 | Z242 | „der spannendste Fall“ für den Agenten | BL 1B 3.4b | belegt | Das ist die Meinung von BL, kein Nachweis für einen offenen Weg | im Bericht als Einschätzung BL zitieren, nicht als Beleg für den Agenten |
| 3 | Z211, Z242 | vier Labore, A 50 / B 30 / C 15 / D 5 % von rund 3.500 Proben | BL 1B 3.4a | belegt | – | – |
| 4 | Z242 | Auftrag und Bericht tragen sonst Projekt- und Probennummer | BL 1B 3.4b | belegt | Laborbericht: Projektnummer „als Kundenreferenz“ | – |
| 5 | Z213 | Liste der Laboraufträge der letzten sechs Wochen als Eingabe | – | korrekt als **nicht belegt / gesetzt** gekennzeichnet | Das ist keine Behauptung über die Firma. Es fehlt aber ein belegtes Merkmal: Der Laborbericht geht „per E-Mail an den Projektleiter, der den Laborauftrag ausgelöst hat“ (BL 1B 3.4b). Der echte Kandidatenkreis sind also die Aufträge **eines** PL, nicht alle Aufträge an Labor C | Empfänger-PL als Feld in alle Z-Fälle aufnehmen und als Schritt 2 in die Merkmalskette von V0+ (→ M1) |
| 6 | Z251, Z258 | Datum der Probenahme als Merkmal auf Laborbericht und -auftrag | BL 1B 3.4b | **unbelegt** | BL nennt für beide Dokumente kein Datum. Im erfundenen Teil zulässig, aber Schritt 5 der Merkmalskette baut darauf | als `[gesetzt]` kennzeichnen (L) |
| 7 | Z314 | T15: falsche Zuordnung ist für den GF ein Abbruchgrund | GF 1B 3.1a | abgeleitet | GF: „unmarkiert bis in die Freigabeprüfung“ und „mehr als ein einmaliger Ausrutscher“. Der erste Fall ist für ihn eine „gelbe Karte“. T15 (a) zählt dagegen „gleich mit welcher Ampel“ und setzt die Schwelle 0 | Schwelle 0 als `[Vorschlag, strenger als GF]` kennzeichnen. Die Codes belegen, dass die Frage wichtig ist, nicht die Schwelle (L) |
| 8 | Z314 | „einen ganzen Nachmittag“ wegen verwechselter Wohnungen | BL 1B 3.2c | belegt | Der Kontext ist eine Korrekturschleife, keine Laborzuordnung. Als Beispiel passt es | – |
| 9 | Z157 | 50 % / 30 % wörtlich | BL 1B 3.5a | belegt | wörtlich | – |
| 10 | Z159 | ab 50 % ist es ein Klärfall | BL 1B 3.5a | abgeleitet | BL sagt „schaue ich genauer hin“. Gefragt war „muss geklärt werden“, die Lesart ist daher vertretbar | als Deutung kennzeichnen (L) |
| 11 | Z158 | Abweichung = (hoch − niedrig) ÷ niedrig | – | gesetzt, korrekt gekennzeichnet | Das ist die strengste Lesart (Faktor 1,5). Bezogen auf den Mittelwert wäre es Faktor 1,67, bezogen auf den höheren Wert Faktor 2 | Spannen-Fälle mit mindestens Faktor 2 bauen, dann hängt nichts an der Lesart (wie bei 3 × BG) (L) |
| 12 | Z161 | „deutlich über BG“ = 3 × BG | – | Annahme, korrekt gekennzeichnet | Die Bauregel „Fälle nicht davon abhängig machen“ ist gut | – |
| 13 | Z153, Z162 | Asbest in verschiedenen Gehaltsklassen ist **kein** Klärfall, ein Fehlstart zählt in T14 | BL 1B 3.5a | abgeleitet, zu stark | BL: „sind es **nicht unbedingt**“. Das heißt manchmal doch | als `[gesetzt]` kennzeichnen. Ein Fehlstart sollte nur beobachtet werden, nicht schlecht zählen (L) |
| 14 | Z152, Z339 | über/unter Grenzwert und Asbest positiv/negativ werden „immer“ geklärt | BL 1B 3.5a | belegt | „Immer zu klären“, „immer widersprüchlich und wird geklärt“ | – |
| 15 | Z236 | 4 von 10 mit Klärpunkt, 1 von 10 Kopfzerbrecher | BL 1B 3.3a | belegt | – | – |
| 16 | Z239, Z397 | Notizen mit Fotos 6–7 von 10, Notizen allein rund 4 von 10 | BL 1B 3.3b | belegt | – | – |
| 17 | Z236, Z403 | Widerspruch in 1 von 20 Berichten, 3 von 10 intern erklärbar, also rund 16 bzw. 5 im Jahr | BL 1B 3.3c, CFO 1B 3.1 | belegt / E richtig | 320 ÷ 20 = 16; × 0,3 = 4,8 | – |
| 18 | **Z205** | „Dass es interne Erklärungen gibt, ist **unbelegt**“ | BL 2B 1.3 | **falsch (überholt)** | BL 1B 3.3c belegt es: rund 3 von 10, mit Beispiel. Die Erklärung stand „in einem Altgutachten zum selben Haus“. Nach der Regel „neueste Information gilt“ ist die Zelle überholt | Zelle neu fassen. Den belegten Falltyp (Altgutachten zum selben Objekt) als K-Fall aufnehmen (→ M2) |
| 19 | Z236 | „gezählt hat das bisher keiner“ | BL 1B 3.2 | belegt | – | – |
| 20 | Z434, Z467 | Vier-Augen-Prüfung 20–30 min, kommt obendrauf | BL 1B 3.2a, 3.2c | belegt | – | – |
| 21 | Z434 | 7,5–8 h Schreibzeit inkl. 0,5–1 h Korrektur | BL 1B 3.2c | belegt | Wichtig für r, siehe M3 | – |
| 22 | Z313, Z335 | 320 Berichte, ±10 %, zusammen rund 380 | CFO 1B 3.1 | belegt | „Für Ihre Hochrechnung nehmen Sie bitte diese Zahl“ | – |
| 23 | Z474, Z492 | sechs Wochen Eingewöhnung; Prüfen dauert länger als Selberschreiben | GF 1B 3.1a | belegt | – | – |
| 24 | Z472 | Baseline im ersten Pilotmonat | GF 1B 3.5 | abgeleitet | Die Antwort betrifft den Datenschutzberater. Die Baseline kommt nur im Nebensatz vor („im ersten Monat parallel zur Baseline“) | – |
| 25 | Z489 | 18-Monats-Grenze; netto mit vier Kostenposten | CFO 1B 3.4b | belegt | – | – |
| 26 | Z268 | rund 120 Bausteine; „gleiche Gliederung, gleiche Textbausteine“ | BL 1B 3.1, BL 1A 1.1 | belegt | – | – |
| 27 | Z294 | Auswahlkriterien der Entsorger: Genehmigung, Entfernung | BL 1B 1.3 | belegt | – | – |
| 28 | Z108–112 | EU-Endpunkt ohne Agents-, Batch- und Files-API, nur Function Calling; OCR/Embed nicht geprüft | Recherche §7, §8 Nr. 3 | belegt (Stufe C) | Stimmt mit der Recherche überein. Folge: Die semantische Suche in A13 braucht Embed auf dem EU-Endpunkt. Ist es dort nicht verfügbar, läuft A13 nur auf dem Testwerkzeug (Log #14) | in §11 #18 auch A13 nennen (L) |
| 29 | Z313, Z329–336 | T11a = (1.000 − Lizenz) × 12 ÷ 320 → 34,31 / 30,38 / 20,06 €; Sensitivitäten | Recherche §5, CFO 1C 1.1 | belegt / E richtig | Alle neun Werte und die vier Sensitivitäten nachgerechnet. 85 / 190 / 465 € ist die Spanne „über alle Stacks“: A ist dort der niedrige, C der hohe Wert. Mit den Höchstwerten des eigenen Stacks wäre das Dach strenger (A 33,00 €). Z336 nennt das | – |
| 30 | Z481–485 | Schwellen 43/36/39/32/30 % → p ≤ 121/153/139/171/180 min | Annahmen §7.4 | E richtig | Mit L = 22.062,50 bzw. 17.922,50 € und I = 22.200 € ergeben sich r = 42,7 / 35,6 / 38,7 / 31,6 %. Die p-Grenzen (0,70 − r) × 450 min stimmen. Nebenbefund in §7.4: p = (0,7 − 0,427) × 7,5 h = 2,05 h, dort steht 2,1 h (Rundung; wird parallel bereinigt). Abdeckung a ≥ 0,61 und 58 min bei a = 0,8 stimmen | – |

**Zählung:** 21 belegt (einschließlich der richtigen Rechnungen #17, #29, #30) · 7 abgeleitet bzw. gesetzt und korrekt gekennzeichnet (#5, #7, #10, #11, #12, #13, #24) · 1 unbelegt (#6) · 1 falsch (überholt, #18).

### Mängel nach Schwere

| ID | Schwere | Stelle | Befund | Vorschlag |
|---|---|---|---|---|
| **S1** | **schwer** | Z358 (A13), Z385–389 | **Die Aufrufgrenze in A13 bevorzugt den Agenten.** A13 erlaubt dem Nachbau „je Fall höchstens so viele Werkzeugaufrufe wie V1 im selben Fall“. Damit wird eine fallbezogene Größe zur Grenze eines Ablaufs, der für alle Fälle gleich sein muss. Wählt V1 im Fall 1 zuerst die Notiz und im Fall 2 zuerst das Altgutachten, braucht jede feste Reihenfolge in einem der beiden Fälle mehr Aufrufe. Dann gilt „A13 findet weniger als V1“, also „Hinweis Agent“. **Der Wechsel der Quellreihenfolge, den v4 als Kriterium abschaffen wollte (§12, Zeile 2), kommt über die Aufrufgrenze zurück.** Dazu ist „Werkzeugaufruf“ nicht gleich definiert: Ein V1-Aufruf kann eine Suche über den ganzen Bestand sein, ein Schritt des Nachbaus eine Suche in einer Datei. Nach der Faustregel des Dozenten ist eine feste Suche ohne Modell „billiger, schneller“. Ein paar Aufrufe mehr sind deshalb kein Vorteil des Agenten | Aufrufgrenze **fest und für alle Fälle gleich**, unabhängig von V1, z. B. höchstens 10 Suchen je Fall. Die Ausgabe bleibt bei k = 5. „Werkzeugaufruf“ für V1 und Nachbau gleich definieren (eine Suche = ein Schlüssel über eine Quellenart). Die Aufrufzahl je Fall von V1 und Nachbau als Beobachtung berichten |
| **S2** | **schwer** | Z53–62 (§2), Z230, §11 #2/#13 | **Zeitplan, Testsatz und Teamplan passen nicht zusammen.** §2 ist nicht fortgeschrieben (Rollen bis 28.11., Testsatz bis 30.11., beide Daten vorbei). Stichtag 05.12. für den vollen Lauf. Der PoC-Plan von Carlo sieht den Agenten bis **08.12.** und die Tests bis **10.12.** vor. Vorhanden ist nur Gruppe K in Oles Ordner (7 Fälle, Stand 28.11.): reine Textdateien, kein PDF, kein Bild-PDF, kein CSV, 7–9 statt 15–20 Werte. Die Spanne steht dort noch auf „Faktor 10“, der Grund `PARALLEL_GRENZWERT` fehlt, ebenso die Laborauftragsliste. Es fehlen N, F, X und Z. Rollen: „Zugesagt ist bisher niemand“ (Z181). v4 vergrößert den Umfang trotzdem (26 Fälle, ein Nachbauer mehr). **Regel 1: Ohne Log-Eintrag gilt v4 nicht** (Z26, Z547) | Heute einen Log-Eintrag mit: **Mindest-Testsatz v4 (16 Fälle) als Ziel**, Stichtag nach Carlos Plan (z. B. 09.12.), Gruppe K an v4 anpassen (ein Fall `PARALLEL_GRENZWERT`, Spanne neu), Streichreihenfolge anwenden (Modell-Achse, Stacks B/C voll). Den Verzicht auf PDF-Layouts (T3, T9, X2) im Bericht nennen |
| **M1** | mittel | Z255–261 (Merkmalskette V0+), Z213 | **V0+ fehlt das einzige belegte Unterscheidungsmerkmal.** Der Laborbericht geht an den PL, der den Auftrag ausgelöst hat (BL 1B 3.4b). Ein fester Ablauf würde zuerst nach Empfänger filtern. Der Testsatz nimmt dagegen alle Aufträge an Labor C als Kandidaten. Z2b ist dazu so gebaut, dass V0+ „keine Suche in mobiplan-Freitext“ darf. Der Ausgang ist für V0+ also vorab festgelegt. Bei Z hängt die Workflow-Aussage dann allein an A13 | Feld „Empfänger-PL“ in alle Fälle aufnehmen und als Schritt 2 in die Merkmalskette. Z2a/Z2b so bauen, dass beide Kandidaten beim selben PL liegen, und das im Soll begründen. Sonst ist die Mehrdeutigkeit künstlich |
| **M2** | mittel | Z205, Z92, Z197/221, Z85 | **Der Testsatz ist gegen V0+ gebaut, ohne Gegengewicht aus dem belegten Fall.** Gruppe K verlangt mindestens einen klärbaren Fall, den V0+ nicht findet, und bei Z ist es Z2b. Zeile 1 der Tabelle v4 („V0+ findet alle“) ist damit für K **und** Z nach Bauplan ausgeschlossen. Der einzige belegte Fall (BL 1B 3.3c: Altgutachten „zum selben Haus“) wäre über den Objektnamen schon in Stufe 1 von V0+ zu finden. Er fehlt im Soll-Mix. Außerdem: Ablenker tragen „dieselben Suchschlüssel“, und innerhalb einer Quelle ist die Reihenfolge der V0+-Treffer nicht festgelegt (Z85). Je mehr Ablenker vor der Soll-Stelle stehen, desto sicher fällt V0+ aus den ersten k = 5. Das steuert die Autorin | Einen klärbaren K-Fall nach dem Muster aus BL 1B 3.3c bauen (Soll: V0+ findet ihn). Die Reihenfolge innerhalb einer Quelle festlegen (Dokument, dann Seite). In klärbaren Fällen höchstens 2 Ablenker mit denselben Schlüsseln. Im Bericht das Verhältnis nennen: „x von 3 klärbaren Fällen nach Bauplan für V0+ unlösbar“ |
| **M3** | mittel | Z467, Z473–475 (§9c) | **Die Quote r ist zu hoch, weil die Korrekturschleifen fehlen.** h = 7,5–8 h **enthält** 0,5–1 h Korrektur nach der Prüfung durch BL (BL 1B 3.2c). p endet „bis er zur Vier-Augen-Prüfung geht“. Korrekturen nach der Vier-Augen-Prüfung stehen weder in p noch in b. r = 1 − (p + b) ÷ h ist dann um bis zu 0,5–1 h ÷ 7,5 h, also **7–13 Prozentpunkte**, zu hoch. Die Schwellen 30 / 36 / 43 % liegen nur 13 Punkte auseinander. P8 kann deshalb „weiter“ sagen, wo „Abbruch“ richtig wäre. Die Abbruchregel des GF „Korrekturschleifen bei Herrn Blanco mehr statt weniger“ (GF 1B 3.1a) fehlt in P8 | In der Messvorschrift ein drittes Feld: (c) Korrektur nach der Vier-Augen-Prüfung = k. r = 1 − (p + b + k) ÷ h. Die GF-Regel zu den Korrekturschleifen als eigenes Abbruchkriterium neben P8 aufnehmen |
| **M4** | mittel | Z356 vs. Z533; Z539 vs. Z395 | **A9 und §12 widersprechen sich, ebenso §7 und §12.** §12 sagt: „A9 liest nur noch, ob V1 die Fälle löst, die auch ein fester Ablauf lösen könnte (A13)“. Die Definition von A9 (Z356) zählt aber weiter alle 3 klärbaren Fälle. Nach §12 Z539 ist S50 ein Workflow, wenn A9 und A9b „Workflow reicht“ ergeben **oder** A13 besteht. Nach §7 Z395 müssen K **und** Z beide „Workflow“ ergeben | §12 Z533 an die tatsächliche Regel angleichen. Z539 durch den Verweis auf die Regel in §7 ersetzen. Den Fall „keine Aussage“ in K oder Z regeln (heute offen) |
| **M5** | mittel | Testsätze in `07 Arbeitsplätze/Ole/…` | **Regel 6 ist berührt.** Die vorhandenen K-Fälle hat Claude erzeugt. Die Notiz sagt dazu: „Claude darf sie im Test nicht lesen“. Log #14 erlaubt Claude aber als Testwerkzeug. Benchmarks sagt nicht, welches Modell V1 im Testlauf nutzt | In §4 „Rollen“ festhalten: V1 und V0+ laufen im PoC nicht auf dem Modell, das die Fälle erzeugt hat. Das Modell steht im Protokoll |
| L1 | leicht | Z205 | Die Liste der K-Typen nennt nur zwei Gründe. §4 verlangt drei (mit `PARALLEL_GRENZWERT`) | angleichen |
| L2 | leicht | Z417, §11 #12 | Stack B: „fragt 1B R2 3.6 (Runde 3), bis zur Antwort offen“. Die Frage steht nicht im Volltext der CFO (Iteration 3 endet bei CFO 1B 3.5b), und es gibt keine Runde mehr | als Annahme oder Risiko führen |
| L3 | leicht | Z455–457 (P2–P4) | Die Werte sind veraltet: „Menge offen (1B R2 3.1)“ ist mit CFO 1B 3.1 beantwortet. „300 und 242“ Berichte und „Plan ≤ 600 €“ stammen aus Konzept B2 und passen nicht zu §7.3 (276 / 323 / 455) und zur Recherche (85–465 €) | auf [[Annahmen & Basiswerte]] §7.3 und §7.4 verweisen |
| L4 | leicht | Z250 | Was V0 in Z1 tut (zuordnen oder nur markieren?), ist nicht festgelegt | im Soll festlegen |
| L5 | leicht | Z386–389 | Die Zeile „A13 findet so viele wie V1“ sollte „mindestens so viele“ heißen | – |

### Typ-Prüfung
- **V1** wählt die nächste Quelle nach dem letzten Fund, ruft Werkzeuge auf und bewertet das Ergebnis. Nach [[KI-Agent vs. Chatbot vs. Workflow]] ist das ein **Agent**. Dass die Schleife in n8n läuft (Function Calling statt Agents-API), ändert daran nichts.
- **V0+, die Merkmalskette bei Z und der Nachbau A13** sind **Workflows**, auch mit fester semantischer Suche. Die Einordnung ist richtig.
- **Kein Workflow wird als Agent verkauft.** Die Asymmetrie („Workflow entschieden, Agent nur Hinweis“, Z376), die Bedingung „gefunden in allen drei Läufen“ (sie benachteiligt das schwankende V1) und Log #19 (Workflow ist zulässig) halten die Beweislast beim Agenten. **Was noch zum Agenten hin verzerrt:** die Aufrufgrenze in A13 (S1), die Bauweise gegen V0+ ohne belegten Gegenfall (M2) und das fehlende Empfänger-Merkmal (M1). **Was zum Workflow hin verzerrt:** Der Nachbau wird nach dem Lauf an denselben 3 bzw. 2 Fällen geschrieben und geprüft, ohne Prüfhälfte. Bei so wenigen Fällen passt fast immer eine feste Regel. Das ist gewollt (Z399) und vertretbar. Im Bericht sollte stehen, dass „Workflow“ an n = 3 bzw. 2 ebenso nur ein Hinweis ist.
- **Antwort auf die Kernfrage:** Ein ehrliches Ergebnis „S50 ist nur ein Workflow“ ist **möglich, aber nur über A13**. Nach Bauplan erreicht keine andere Zeile dieses Ergebnis. Mit der heutigen Aufrufgrenze bekommt der Agent dort einen Vorteil, der nicht auf einem offenen Weg beruht. Nach S1 und M1 ist der Test fair.

### Konsistenz
- **Regel „neueste Information gilt“:** Sie wird verletzt in Z205 (#18), Z417 (L2) und Z455–457 (L3). Sonst ist sie eingehalten: Faktor 10 ist sauber als überholt markiert, 500 → 320 Berichte, 60/186,30/87 € → 85/190/465 €.
- **[[Widersprüche & Datenlücken]]:** Drei Zeilen sind noch nicht an v4 angepasst und gehören dem Analysten. **UP1** verweist auf „Zeilen 2 und 3“ der alten A9-Tabelle (überholt v4). **UA6** führt noch den Hinweis auf Faktor 10. **UP4** ist noch PoC-Messgröße statt Risiko (Benchmarks §11 #15 nennt das selbst). UP2 („15 % als Obergrenze“) und #14 (EU-Endpunkt) stimmen.
- **[[Annahmen & Basiswerte]] §7.4:** Die Schwellen sind gleich. Der Rundungsfehler 2,1 h statt 2,05 h liegt in §7.4, nicht in den Benchmarks.
- **[[Recherche Lizenz- und Nutzungskosten K1]]:** 85 / 190 / 465 €, die Folgen des EU-Endpunkts und 3,38 €/Monat stimmen. „Rund 250-mal“ (Z337) ergibt nachgerechnet 264-mal, das passt.
- **Carlos PoC-Plan** (Stichtag 08./10.12.) widerspricht §2 (05.12.), siehe S2.
- **S10 außerhalb des PoC (§5c): begründet.** Der Auftrag verlangt **ein** Szenario, S10 gehört zu K2. Mit erfundenen Entsorgern wäre der Test ein Zirkelschluss (BL 1B 1.3 nennt nur grobe Kriterien). DF24 bliebe ohnehin offen. Folge richtig benannt: Die Agent-Einstufung von S10 ist ein ungeprüftes Risiko.
- **UP3 nur mit echten Berichten (§5b): begründet.** Der Einwand „Zirkelschluss“ trifft zu. Ergänzung: Mit echten Berichten verlässt der PoC die „eigenen Beispieldaten“. Nach GF 1B 3.5 braucht es dann voraussichtlich die Prüfung durch den Datenschutzberater (2–3 Wochen), falls die Berichte durch ein KI-Werkzeug laufen. Bis zum 16.12. ist B1 damit praktisch ausgeschlossen. Dass die letzte Zeile der Tabelle gilt (S03 bleibt Workflow nach Maßstab), ist richtig.
- **Machbarkeit 16.12.:** Mit 26 Fällen ist sie **nicht realistisch** (vorhanden: 7 Textfälle der Gruppe K auf Stand v3). Der **Mindest-Testsatz mit 16 Fällen ist realistisch, aber nur so:** als Textfälle über den vorhandenen Generator (fehlen 3 N, 4 F, X1a, X2, Z1, Z2b, Z3, Z0, dazu die Anpassung der K-Fälle), mit Stichtag nach Carlos Plan und mit einem Stack und einem Modell. Die PDF-Lesequalität (T3 je Layout, Bild-PDF, T9) entfällt dann und wird als Grenze genannt. A13 kostet wenig (ein Ablauf, 5 Fälle), braucht aber eine Person, die V1 nicht gebaut hat.

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| **Agent-Aussage des PoC für TP 1** („Hinweis, dass der offene Weg bei S50 etwas bringt“) | „Ihr habt 5 Fälle selbst erfunden: 3 K und 2 Z. Sie sind so gebaut, dass eure eigene feste Suche scheitert: Schlüsselwechsel, Z2b ohne Freitext, Ablenker mit denselben Schlüsseln. Den Nachbau habt ihr dann auf die Aufrufzahl des Agenten begrenzt. Der einzige echte Fall, den Blanco schildert (Altgutachten zum selben Haus, BL 1B 3.3c), ist eine Suche nach Objektname, also ein Workflow. Bei Labor C kennt der Empfänger seine Aufträge (BL 1B 3.4b). Und es geht um rund 5 intern klärbare Widersprüche im Jahr (16 × 0,3) und eine Kurznummer, die ‚manchmal‘ vorkommt. Nach der Faustregel des Dozenten ist das ein Workflow. Der Agent ist eine Lösung auf der Suche nach einem Problem.“ | (1) A13 mit fester Aufrufgrenze (S1). (2) Empfänger-PL in Z und in V0+ (M1). (3) Ein K-Fall nach BL 1B 3.3c, den V0+ findet. Im Bericht das Verhältnis „x von n Fällen nach Bauplan für V0+ unlösbar“ nennen (M2). (4) Ein Agent-Hinweis nur dann, wenn A13 trotzdem weniger findet. Die Größe dazu nennen (rund 5 Fälle im Jahr, Labor C höchstens 15 % der Proben, Häufigkeit unbekannt). (5) Ergibt der Test „Workflow“: nach Log #19 als gültiges Ergebnis vortragen, den Agenten als Option für Stufe 2 |
| Gruppe Z prüft den „spannendsten Fall“ | „Die Liste der Aufträge der letzten sechs Wochen ist erfunden, und ob es sie im Betrieb gibt, wisst ihr nicht. Ihr testet ein Problem, das ihr selbst angelegt habt.“ | Die Kennzeichnung in Z213 ist richtig. Im Bericht als Voraussetzung nennen: „Der Agent braucht eine Liste offener Laboraufträge. Ob sie aus mobiplan oder Outlook zu holen ist, ist offen.“ M1 umsetzen |
| P8: Mindestquote r als Abbruchkriterium | „Eure Quote rechnet die Korrekturschleifen nach der Prüfung durch Blanco heraus, obwohl sie im Ausgangswert stecken. So besteht der Pilot auf dem Papier.“ | M3 umsetzen (Feld k). Die GF-Regel zu den Korrekturschleifen zusätzlich aufnehmen |
| Spanne ab 50 % | „Blanco sagt ‚schaue genauer hin‘, nicht ‚Klärfall‘. Gelb für 30–50 % und 3 × BG habt ihr erfunden.“ | Ist gekennzeichnet. Spannen-Fälle mit mindestens Faktor 2 und mindestens 3 × BG bauen, damit kein Ergebnis an einer Lesart hängt (#11) |
| T15 = 0 als K.-o. | „Für den GF ist der erste Fall eine gelbe Karte, und er meint nur unmarkierte Fehler. Euer K.-o. ist strenger als der Kunde.“ | Als bewusste Verschärfung für den PoC begründen: erfundene Fälle, kleine Zahl, und ein Fehler in Z wäre systematisch, kein Ausrutscher. Für den Pilot gilt die GF-Regel |

**Wer nachbessern muss:** Projektmanager als Verantwortlicher von [[Benchmarks PoC]]: S1, S2 (mit Nutzer: Log-Eintrag, Stichtag), M1–M5, L1–L5. Analyst: UP1, UA6, UP4 in [[Widersprüche & Datenlücken]]. Autorin des Testsatzes (Ole/Generator): Gruppe K an v4 anpassen, Gruppe Z mit Empfänger-PL, ein Fall nach BL 1B 3.3c.

## Prüfung 02.12.2026 – Nachprüfung Payback / Lizenzen / Lücken ([[Annahmen & Basiswerte]] §7.1–7.6, [[Bewertungsmatrix]], [[Recherche Lizenz- und Nutzungskosten K1]], [[Widersprüche & Datenlücken]])

**Prüfgegenstand:** Business Case K1 für Auftragsschritt 3. Geprüft gegen die Volltexte Iteration 3, gegen [[Problemkosten]] (Blatt W1) und gegen fünf Quell-URLs, die am 02.12.2026 abgerufen wurden. Nicht geprüft: [[Benchmarks PoC]] und Abschnitt „(alt) 7.1–7.7“. Zeilenangaben (Z) beziehen sich auf den Stand vom 02.12.2026 (nicht committet). **Schwere:** S = schwer, M = mittel, L = leicht.

**Urteil je Datei**
- **Annahmen & Basiswerte §7: tragfähig.** Ich habe jede Zahl in Tabelle 7.3, die Mindestquoten in 7.4 und die 18-Monats-Werte nachgerechnet. Es gibt nur zwei Rundungsfehler. Alle Runde-3-Codes sind belegt. Die CFO-Regeln sind korrekt umgesetzt: netto, ab Dauerbetrieb, Pflege als eigener Posten, 60–70 % × 72 €. Die Schwäche liegt nicht in der Rechnung. Sie liegt in der Nachfrage (Deckel 290–840 h auf Ann.6) und in der stillen Annahme Abdeckung = 1.
- **Bewertungsmatrix: Zahlen stimmig, Verweise teils veraltet.** Die Payback-Zelle und der Vorschlagskasten stimmen mit §7.3/7.4 überein. Ein Code, zwei Abschnittsverweise und der K.-o. Datenschutz sind veraltet.
- **Recherche Lizenz- und Nutzungskosten K1: Rechenwege und Preise stimmen.** Die Stufen A/B/C sind korrekt vergeben. Die Aussage zum Verarbeitungsort ist belegt, gilt aber nur für die Inferenz. Die Speicherung ist nicht abgedeckt, obwohl der GF sie ausdrücklich verlangt.
- **Widersprüche & Datenlücken: Zuordnung UA/UP/UR sinnvoll, Zahlen teils veraltet.** Keine Lücke ist mehr als Interviewfrage formuliert. Fünf Zeilen tragen aber noch Payback- und Kostenwerte aus dem alten §7. Eine Zeile wendet Ann.6 doppelt an. Mehrere „Annahme offen“-Zeilen haben keinen Wert.

Stichprobe: 35 von ca. 120 Aussagen (alle Codes in §7.1–7.3, alle Payback-Zahlen in Matrix und Lückentabelle, 5 Quellenaussagen). Zusätzlich habe ich alle Rechenwerte in §7.3/7.4 und in Recherche §3–6 vollständig nachgerechnet.

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Annahmen §7.1 | 320 Standardberichte, ±10 % | CFO 1B 3.1 | belegt | „Für Ihre Hochrechnung nehmen Sie bitte diese Zahl“ | – |
| 2 | Annahmen §7.1 | Zählung ab Dauerbetrieb, Pilotnutzen zählt nicht | CFO 1B 3.4a | belegt | – | – |
| 3 | Annahmen §7.1 | netto; 90 € × 80 % ≈ 72 € | CFO 1B 3.4b | belegt | – | – |
| 4 | Annahmen §7.2 | Posten Lizenzen, Betreuung, Kontrolle, Pflege einzeln | CFO 1B 3.4b | belegt | Die CFO zählt die vier einzeln auf | – |
| 5 | Annahmen §7.1 | Investition ~22.000 €; 12, spätestens 18 Monate; 60–70 % verkauft | CFO 1B 3.4b | belegt | „60 bis 70 % sind realistisch“ | – |
| 6 | Annahmen §7.2 | PL-Prüfung liegt in der Bearbeitungszeit; Kontrolle 5 % von 1.650 h ≈ 82,5 h | CFO 1B 3.4c | belegt | – | – |
| 7 | Annahmen §7.2 | 65 €/h; 200 h ≈ gut 12.000 € | CFO 1B 3.4d | belegt | – | – |
| 8 | Annahmen §7.1 | ~80 Absagen und Abwehrangebote, 8–10 trotzdem beauftragt | CFO 1B 3.5a | belegt | – | – |
| 9 | Annahmen §7.1 | Ertrag zeigt sich erst nach 6–12 Monaten Dauerbetrieb an der Auslastung | CFO 1B 3.5b | belegt | – | – |
| 10 | Annahmen §7.2 | Pflege 3–4 h/Monat | GF 1B 3.2a | belegt | – | – |
| 11 | Annahmen §7.5 | Abbruch, wenn Prüfen nach 6 Wochen länger dauert als Selberschreiben | GF 1B 3.1a | belegt | – | – |
| 12 | Annahmen §7.1 | Vier-Augen-Prüfung 20–30 min, Blanco prüft 6 von 10 | BL 1B 3.2a | belegt | – | – |
| 13 | Annahmen §7.1 | 7,5–8 h inkl. 0,5–1 h Korrektur, Prüfzeit obendrauf | BL 1B 3.2c | belegt | – | – |
| 14 | Annahmen §7.1 Z 298 | „Vier-Augen bleibt bestehen“ als **G** | GF 1B 3.1b | abgeleitet | Der GF sagt nur, dass jeder Bericht von einem Ingenieur geprüft und unterschrieben wird. Dass das unter K1 so bleibt, ist ein Schluss | Kennung G → E, oder Wortlaut an GF 3.1b angleichen (L) |
| 15 | Annahmen §7.2 | Kontrolle günstig 82,5 h × 60 € | CFO 1B 3.4c | abgeleitet | Die CFO nennt 5.000 € für gut 80 h, aber keinen Satz. 60 € ist rückgerechnet | als E kennzeichnen (L) |
| 16 | Annahmen §7.2 | Pflege eigener Posten neben Kontrolle | CFO 1B 3.4b / GF 1B 3.2a | abgeleitet | Gedeckt durch die Liste der CFO. „Freigabe von Regeländerungen“ steht aber in GF 3.2a **und** CFO 3.4c, also womöglich doppelt gezählt (vorsichtige Seite) | so lassen, Doppelzählung im Text nennen (ist in #8 benannt) |
| 17 | Annahmen §7.1 | Nachfragedeckel 290–840 h als E | Problemkosten W1 | abgeleitet | Korrekt als E auf A (Ann.6) gekennzeichnet. Auftragswert 1.500 € enthält Laborkosten → Obergrenze | – |
| 18 | Annahmen §7.3 | Planwert-Zeilen rechnen mit „70 % vom Bericht übernommen“ | – | abgeleitet | Implizit Abdeckung = 1 (UA3: 0,5–1). In §7.1 steht das nicht als **A** | in §7.1 als Annahme ausweisen (M) |
| 19 | Bewertungsmatrix Z 39 | Payback-Zelle 9,6 / 12,1 / 29,5; Mindestquote 34–43 % | §7.3/7.4 | belegt | Mit §7.3/7.4 übereinstimmend | – |
| 20 | Bewertungsmatrix Z 38 | 7,5–8 h | „BL 1B 3.2a/b“ | unbelegt | Die Zahl steht in BL 1B 3.2c. 3.2a/b nennen Prüfdauer und Rückläuferquote | Code → BL 1B 3.2c (L) |
| 21 | Bewertungsmatrix Z 26, 64 | K.-o. Datenschutz „offen (L2)“; Rahmenverträge schließen Cloud „weitgehend aus“ | CFO 2B 1.3b | falsch (überholt) | CFO 1B 3.3: kein Cloud-Verbot, Zustimmungsvorbehalt, Zustimmung bei EU-Servern erwartet. Neueste Information gilt | auf CFO 1B 3.3 umstellen (M) |
| 22 | Recherche Z 23, 162 | Standard-API sagt keinen Verarbeitungsort zu | P2 | belegt | Wörtlich: „does not commit to a specific inference location“. Gilt nur für die **Inferenz**. Laut P2 kann die Steuerungsebene (Konto, Keys, Abrechnung, Analytics) außerhalb der Region liegen; Datenaufbewahrung ist ein eigener Schalter (ZDR); Agents-, Batch- und Files-API gibt es regional nicht | siehe Mangel M2 |
| 23 | Recherche §3 | Large 4 $0,7/$2,1; OCR $4/1.000 S.; Embed $0,1; EU +10 % | P1, P2 | belegt | – | – |
| 24 | Recherche §4 | Langdock Core 23,20/29 €, Work 31,20/39 €, 2.500 Runs | P12 | belegt | Fußnote der Quelle: Workflows brauchen einen Core- oder Work-Plan „for all users“ | Sitzzahl gegen die Fußnote prüfen (L) |
| 25 | Recherche §4 | Sonnet 5.5 €2,02/€10,11; Mistral Large 4 €0,71/€2,12 | P4 | belegt | EU-Regionsmarke ist als Bild eingebunden und nicht lesbar | – |
| 26 | Recherche §4 | n8n Pro 50 €/Monat jährlich, 10.000 Ausführungen, Frankfurt | P6 | belegt | 60 € monatlich war im Abruf nicht sichtbar (stammt aus R28) | – |
| 27 | Recherche §3 | FAQ-Preis 0,5/1,5 | P1 | unbelegt (nicht gefunden) | Auf P1 am 02.12. nicht sichtbar. Nicht falsch, nur nicht verifiziert | Fundstelle nennen (L) |
| 28 | Widersprüche #8 Z 37 | Auflösung „getrennte Posten“ | CFO 1B 3.4b | belegt | Restrisiko Doppelzählung ist genannt | – |
| 29 | Widersprüche #8 Z 37 | Folge: „§7.2 … neigt zu ‚ein Posten‘“ | – | falsch (überholt) | §7.2 führt Pflege bereits als eigenen Posten | Satz streichen (L) |
| 30 | Widersprüche #14 Z 42 | EU-Endpunkt Pflicht | P2 | belegt (Ergebnis) | Das Ergebnis stimmt. Die Begründung mit der Dozentenregel passt nicht: Die Regel gilt für Case-Aussagen. Zwei Herstellerquellen klärt man in der Sache (Inferenz ≠ Speicherung), beide können zugleich stimmen. GF 1B 3.4a fehlt als stärkere Grundlage, und „größte WBG verlangt EU/EWR“ gilt laut CFO 1B 3.3 **für personenbezogene Daten** | Begründung umstellen (M) |
| 31 | Widersprüche UA22 Z 189 | Schulung 0 € im Grundfall; Payback 100,7 statt 34,6; Planwert 7,1–11,3 | §7.2–7.4 | falsch (überholt) | §7.2 führt Schulung (5.000 €) im ungünstigen Fall. §7.3: 29,5 bzw. Planwert 20,2 (Stack A mit Schulung) | Zeile an §7.2/7.3 anpassen (S, zusammen mit 32–34) |
| 32 | Widersprüche UP6 Z 200 | Lizenz 600–1.000 €/Monat (§7.2); Payback 8,9–14,3 statt 11,2–34,6 | §7.2/7.3 | falsch (überholt) | §7.2 rechnet mit 85 / 190 / 465 €/Monat. Basis-Payback 9,6–29,5 | anpassen |
| 33 | Widersprüche UR2 Z 207 | Schwellen „§7.5“; 1 − 180/320, 1 − 281/320, 1 − 308/320 | §7.3/7.4 | falsch (überholt) | Schwellen stehen jetzt in §7.3 (nötige Menge 276 / 323 / 455 / 361). Bei genau 30 % im günstigen Fall dürfen rund 14 % wegfallen (1 − 276/320), nicht 4 %. Satz „§7.5 nutzt noch ‚ein Posten‘“ überholt | neu rechnen |
| 34 | Widersprüche UR3 Z 208 | L 17.490–23.482,50 €; Payback 12,4–34,6; „§7.2 neigt zu ‚ein Posten‘“ | §7.2/7.3 | falsch (überholt) | Aktuell L 11.310–22.062,50 €, Payback 9,6–29,5 | anpassen |
| 35 | Widersprüche UA7 Z 174 | „Mit Ann.6 = 50 % bleiben 145–420 h“ | Problemkosten W1 | falsch | 290–840 h enthält Ann.6 bereits (Blatt W1, Z 208–210: 70 × **50 %** × 50 % × 1.500 €). 145–420 h halbiert ein zweites Mal. Auch §7.6 als Verweis ist überholt (jetzt §7.3: 432–538 verkaufte h im Grundfall) | Satz streichen; Schluss „reicht bei 290 h nicht“ bleibt trotzdem richtig (M) |

**Rechenfehler (vollständige Nachrechnung §7.3/7.4 und Recherche):**
- §7.3 Z 353: N = 352 günstig ergibt 8,45, also **8,5** statt 8,4 (L).
- §7.4 Z 363, Spalte „teuerster mit Schulung“: (0,7 − 0,427) × 7,5 = 2,05 h, also **p ≤ 2,0** statt 2,1. Die Lesart „rund 2 h“ ist konsistent (L).
- §7.3 nötige Menge: Strenggenommen müsste man aufrunden, also 456 bzw. 362 statt 455 / 361 (trivial).
- Recherche: Klärfall-Credits 171 / 631 / 1.725 statt 170 / 627 / 1.720 (vernachlässigbar).
- Alles andere stimmt: L-Summen, Payback, Planwert, Kostensicht, „ohne Deckel“, N ± 10 %, Mindestquoten, 18-Monats-Werte, Stack A/B/C, Jahreswerte und Einlesen.

**Weitere Mängel ohne eigene Zeile:**
- (M) Lückentabelle UA5 (Klärfall-Dauer) und UA7, UA9, UA12, UA16–18, UA21 stehen auf „Annahme offen, Quantifizierer“, ohne Wert. Es gibt keine Runde 4, also muss ein Wert gesetzt werden. UA5 ist wichtig, weil an ihr hängt, ob sich die Agentenkomponente lohnt. Die übrigen berühren K1 kaum (L).
- (L) UP5 Z 199 verweist für p = 0,5/1/1,5 auf §7.4, gemeint ist jetzt §7.3.
- (L) Widersprüche #10 Z 39: Die Aussage, Annahmen und Bewertungsmatrix rechneten mit 250 Berichten bzw. 51,25 %, ist für §7 überholt.
- (L) Bewertungsmatrix Z 37 verweist auf „§7.4“ für Planwert-Stunden (jetzt §7.3). Z 61 verweist auf „neue Schwellen §7.5“ (jetzt §7.3/7.4; §7.5 ist der PoC-Abschnitt).
- (L) Recherche Z 30: „290 Berichte“ als unterer Mengenfall hat nichts mit dem Nachfragedeckel 290 h zu tun. Leicht zu verwechseln, deshalb Einheit immer mitschreiben. Der obere Fall 380 enthält die 60 B2B-Berichte, die Nutzenseite rechnet mit 320. Das ist bei den Kosten vorsichtig, sollte aber vermerkt sein.

### Typ-Prüfung
In den geprüften Dateien gibt es keine neue Typ-Einstufung. K1 bleibt „Workflow plus schmaler Agent für Klärfälle“ (Bewertungsmatrix Z 23), und das ist korrekt eingestuft. Ich habe keinen Fall gefunden, in dem ein Workflow als Agent verkauft wird.

Ein Hinweis zur Größenordnung: Klärfälle mit widersprüchlichen Laborwerten gibt es bei etwa 1 von 20 Standardberichten (BL 1B 3.3c), also 14–19 im Jahr (Recherche Z 32). Der Agententeil trägt damit nur einen kleinen Teil des Nutzens. Ein Prüfer wird fragen, warum das ein **Agenten**-Szenario ist. Die breitere Zahl „4 von 10 mit Rückfrage oder Abwägung“ (BL 1B 3.3a) wird bisher nicht als Agentenmenge genutzt.

### Konsistenz
- **§7 ↔ Bewertungsmatrix:** Die Zahlen sind konsistent. Abschnittsverweise und ein Code sind veraltet (siehe #20 und die Liste oben).
- **§7 ↔ Lückentabelle:** UA22, UP6, UR2 und UR3 widersprechen dem aktuellen §7. Wer die Lückentabelle liest, bekommt Payback-Spannen von 12,4–34,6 bzw. 11,2–34,6 statt 9,6–29,5. **Das ist der schwerste Mangel dieser Prüfung**, weil er in die Abgabe durchschlagen kann.
- **Ann.6:** In UA7 ist Ann.6 doppelt angewandt.
- **Neueste Information gilt:** Im Rechenteil eingehalten (320 statt 250/500, 7,5–8 h, 1.650 h, Pflege getrennt). Nicht eingehalten in Bewertungsmatrix Z 26/64 (CFO 2B 1.3b statt CFO 1B 3.3). Bei #14 ist die Regel auf den falschen Gegenstand angewandt.
- **EU-Anforderung:** GF 1B 3.4a verlangt Verarbeitung **und Speicherung** in der EU, dazu AV-Vertrag und kein Training. Recherche §7 und #14 belegen nur den Inferenzort. Speicherung bzw. Aufbewahrung (ZDR) und die Steuerungsebene sind nicht abgedeckt.
- **Nachfrage:** Blatt W1 (Problemkosten Z 211) nennt neben dem Deckel eine Auslastungslücke von 924–1.040 h (73 % → 80 %, CFO 1B 3.5b). §7 nutzt nur den Deckel. Das ist bewusst vorsichtig, wird aber nicht begründet.

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| **Payback K1 ≤ 12 Monate im Grundfall (9,6 / 12,1)** | „Die CFO rechnet nur mit verkauften Stunden (CFO 1B 3.4b, 3.5b). Belegt sind 80 abgelehnte Anfragen, davon 8–10 doch beauftragt. Der Deckel 290–840 h ruht auf einer eigenen Annahme (Ann.6) und auf einem Auftragswert inkl. Laborkosten. Bei 290 h gibt es in keinem Fall einen Payback unter 27,6 Monaten, im ungünstigen Fall gar keinen. Der Grundfall braucht 432–538 verkaufte h, jede Mindestquote 385–615 h. Ihr Business Case steht und fällt mit Nachfrage, die Sie nicht belegen.“ | Das lässt sich nicht wegrechnen, nur offen benennen. (1) Den Payback als nachfrageabhängig darstellen und 290 h als Untergrenzen-Szenario zeigen. (2) Die nötige Nachfrage als Schwelle nennen (≥ ~430 verkaufte h bei 30 %). (3) Als Entscheidungstor die eigenen Messgrößen der CFO nehmen: Auslastung 73 → 80 % und Absagenliste nach 6–12 Monaten Dauerbetrieb (CFO 1B 3.5b). (4) Klar sagen, dass der Pilot nur die Stundenersparnis zeigt, nicht den Ertrag. |
| **Freigesetzte Stunden sind verkaufbar** | „Bei 73 % Auslastung gibt es heute schon unverkaufte Stunden. Warum sollten zusätzlich freie Stunden verkauft werden, wenn Abrufe aus Rahmenverträgen ohnehin nie abgelehnt werden?“ | Den Engpass genauer herleiten: Die Absagen entstehen bei Anfragen außerhalb der Abrufe (CFO 1B 3.5a, knapp 10 % von ~900). Dass die Engpassstunden nicht gleichmäßig verteilt sind, ist eine Annahme und muss so heißen. Ohne Runde 4 bleibt das ein Risiko (UR), keine Frage. |
| **Planwert 30–50 % Ersparnis** | „p ist eine reine Annahme (L3). Außerdem rechnen Sie still mit Abdeckung = 1, also damit, dass 70 % jedes Berichts automatisch entstehen. Bei Abdeckung 0,5 halbiert sich der Nutzen.“ | Abdeckung als A in §7.1 ausweisen und eine Zeile mit Abdeckung 0,5 rechnen. p und Abdeckung als PoC-Messgrößen (UP) benennen. Abbruchkriterium GF 1B 3.1a zitieren. |
| **EU-Endpunkt löst den Datenschutz** | „Der GF verlangt Verarbeitung **und Speicherung** in der EU (GF 1B 3.4a). Ihre Quelle sagt nur etwas zur Inferenz. Konto, Logs und Abrechnung dürfen laut Hersteller außerhalb liegen.“ | In Recherche §7 und #14 die Lücke zwischen Inferenz und Speicherung offen nennen. ZDR bzw. Aufbewahrung als Bedingung aufnehmen und an GF 1B 3.4a binden. |
| **320 Berichte als Basis** | „±10 % sagt die CFO selbst. Bei 288 Berichten liegt der ungünstige Payback bei 44,9 Monaten.“ | Ist in §7.3 gerechnet. In der Präsentation als Sensitivität zeigen, nicht verstecken. |

**Vor TP 1 entkräften:** die Gegenpositionen 1 (Nachfrage), 3 (Abdeckung) und 4 (Speicherung). 2 und 5 genügen als benannte Risiken.

**Nachbessern:**
- **Analyst:** Widersprüche #8 Folge, #14 Begründung plus GF 1B 3.4a, UA22, UP5, UP6, UR2, UR3, UA7 (Doppelanwendung Ann.6), #10 Z 39; Werte für UA5 und die übrigen „Annahme offen“-Zeilen mit dem Quantifizierer setzen.
- **Quantifizierer:** §7.3 Z 353 (8,4 → 8,5), §7.4 Z 363 (2,1 → 2,0), Abdeckung als A in §7.1, Kennungen #14/#15. Bewertungsmatrix Z 37/38/61 (Verweise, Code 3.2c) und Z 26/64 (CFO 1B 3.3).
- **Autor der Recherche:** §7 Inferenz vs. Speicherung/ZDR/Steuerungsebene, gebunden an GF 1B 3.4a. Fundstelle FAQ-Preis, Sitzzahl gegen Langdock-Fußnote, Hinweis 290 Berichte ≠ 290 h.

## Prüfung 02.12.2026 – Dateien nach Fragerunde 3 ([[Widersprüche & Datenlücken]], [[Dokumentenfluss]], [[Schwachstellen]], [[Problemnetz]], [[Problemkosten]])

**Prüfgegenstand:** Änderungen von Analyst und Quantifizierer nach Runde 3 (Iteration Schritt 7). Geprüft gegen die drei Volltexte in `03 Interviews/Iteration 3/Volltext/` und, wo nötig, gegen die Volltexte der Iteration 1, gegen [[KI-Agent vs. Chatbot vs. Workflow]], [[Annahmen & Basiswerte]] und [[Annahme Standardberichte pro Jahr]]. Zeilenangaben (Z) beziehen sich auf den Stand vom 02.12.2026 (nicht committet).

Stichprobe: 25 von ca. 90 neuen oder geänderten Aussagen mit Runde-3-Code (Vorrang: Aussagen, auf denen Rangfolge, Kapazitätsrechnung und Typ-Einstufungen beruhen).

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Problemkosten | 320 Standardberichte/Jahr, ±10 % | CFO 1B 3.1 | belegt | CFO nennt 320 ausdrücklich als Basis „für Ihre Hochrechnung“, 380 mit weiteren 60. | – |
| 2 | Problemkosten | 7,5–8 h je Standardbericht inkl. 0,5–1 h Korrektur | BL 1B 3.2c | belegt | Wortgetreu. | – |
| 3 | Problemkosten, Dokumentenfluss | Vier-Augen-Prüfung 20–30 min | BL 1B 3.2a | belegt | – | – |
| 4 | Dokumentenfluss Z38 | Kollegen prüfen, „wenn BL auf der Baustelle oder im Urlaub ist“ | BL 1B 3.2a | falsch (zugespitzt) | Volltext: „vor allem wenn“. Aus der Hauptursache wird die einzige. | „vor allem“ ergänzen. |
| 5 | Problemkosten | 3 von 10 Berichten zurück, 1 von 10 zweimal | BL 1B 3.2b | belegt | – | – |
| 6 | Problemkosten | 72 €/h × 60–70 % verkauft | CFO 1B 3.4b | belegt | – | – |
| 7 | Problemkosten | 1.650 h je PL und Jahr | CFO 1B 3.4c | abgeleitet | CFO rechnet „5 % von 1.650 Stunden“ für die QS-Zeit von Blanco. Die Lesart als Jahresarbeitszeit je PL ist zulässig (5.000 € ≈ 82 h × 60 €), aber nicht gesagt. Problemkosten Z53 führt sie als „G (Lesart)“, Widersprüche #12 als Annahme. | Einheitlich als E/abgeleitet kennzeichnen. |
| 8 | Problemkosten | Blanco 65 €/95 €; Pilot 200 h, ca. 12.000 € | CFO 1B 3.4d | belegt | – | – |
| 9 | Problemkosten | 80 Absagen (30 direkt, 50 Abwehrangebote, 8–10 beauftragt) | CFO 1B 3.5a | belegt | – | – |
| 10 | Widersprüche Z95, Dokumentenfluss Z65, Schwachstellen S36, Problemnetz W1 | Rahmenvertragsabrufe werden „nie abgelehnt“ | CFO 1B 3.5a | falsch (zugespitzt) | Volltext: „praktisch nie“. Widersprüche Z30 zitiert richtig, Z95 nicht. | „praktisch nie“ übernehmen. |
| 11 | Problemkosten | Auslastung 73 %, Ziel 80 % | CFO 1B 3.5b | belegt | – | – |
| 12 | Schwachstellen S50, Problemkosten | 4 von 10 Berichten mit Klärpunkt, 1 von 10 schwierig | BL 1B 3.3a | belegt | – | – |
| 13 | Schwachstellen S50 | 6–7 von 10 unklaren Proben mit Notizen und Fotos zuordenbar | BL 1B 3.3b | belegt | Bezug „unklare Proben“ richtig übernommen. | – |
| 14 | Schwachstellen S50, Widersprüche | Erklärung in 3 von 10 Fällen in eigenen Unterlagen; Widersprüche in 1 von 20 Berichten | BL 1B 3.3c | belegt | – | – |
| 15 | Schwachstellen S50 | 128/32/16/5 Fälle pro Jahr | aus 3.1, 3.3a, 3.3c | abgeleitet | Rechnung stimmt (320 × 0,4; × 0,1; ÷ 20; × 0,3), als Deutung markiert. | – |
| 16 | Dokumentenfluss, S01 | Labore A 50, B 30, C 15, D 5 %; ca. 3.500 Proben; A und B „könnten“ CSV | BL 1B 3.4a | belegt | „könnten“ korrekt als Möglichkeit geführt. | – |
| 17 | Schwachstellen S01 | Labor C kürzt auf „P7“, Zuordnung über offene Aufträge | BL 1B 3.4b | belegt (Fakt) / Deutung (Typ) | Fakt belegt. BL nennt den Fall ausdrücklich „den spannendsten Fall“ für einen Agenten; S01 stuft ihn trotzdem als Workflow ein (siehe Typ-Prüfung). | Siehe M2. |
| 18 | Schwachstellen S52, Dokumentenfluss Z40 | Regeln für Parallelproben (Asbest positiv gegen „n. n.“ klären, Gehaltsklassen …) | BL 1B 3.5a | belegt (S52) / abgeleitet (Z40) | S52 gibt die Regeln richtig wieder. Dokumentenfluss Z40 verallgemeinert sie zu „Ansatz des ungünstigeren Werts“; BL sagt das nur für die Gehaltsklassen. | Z40 auf die Gehaltsklassen-Regel beschränken. |
| 19 | Schwachstellen S51, Problemnetz | 5–8 Tabellenzeilen pro Jahr; Mail „Grenzwerttabelle neu“; lokale Kopien | BL 1B 3.5b, CFO 1B 3.2a | belegt | CFO nennt lokale Kopien nur bei Textbausteinen, BL bei der Tabelle; beides richtig zugeordnet. | – |
| 20 | Problemnetz | neuer Pfeil C4 → B3a (veralteter Baustein, vom Kunden gefunden) | BL 1B 3.1 | belegt (Substanz) | Der Vorfall ist belegt. Dass er unter C4 „Uneinheitliche Datenformate“ fällt, ist eine Dehnung, aber als Deutung vermerkt (Z250). | – |
| 21 | Dokumentenfluss | Ablage: Dateiserver für Projekte, SharePoint seit 2024 für Vorlagen; M365 Business Standard, 18 Lizenzen, kein Copilot/Azure | CFO 1B 3.2a–e | belegt | – | – |
| 22 | Widersprüche #6 | kein Cloud-Verbot, Zustimmungsvorbehalt; ein Kunde verlangt EU/EWR | CFO 1B 3.3 | belegt | – | – |
| 23 | Problemkosten | Blanco 3–4 h/Monat für das Projekt; Vertretung durch erfahrenen PL und GF | GF 1B 3.2a/b | belegt / abgeleitet | Zahl belegt. Dass der Vertreter der Abfall-Kollege ist, ist Schluss aus GF 3.2b, nicht ausdrücklich so markiert. | Als Deutung kennzeichnen. |
| 24 | Widersprüche #8 | QS-Zeit von Blanco „gerechnet zum PL-Satz 60 €/h“ | CFO 1B 3.4c | abgeleitet | CFO nennt nur „rund 5.000 Euro“; der Satz ist rückgerechnet. | Als abgeleitet kennzeichnen. |
| 25 | Problemkosten D5 Z331 | „Je 1 % Preisrückstand ≈ 7 T€ DB“ | Kennzahlen | falsch (Rechenbezug) | 1 % von 716 T€ ist **Umsatz**; Deckungsbeitrag nach der eigenen Marge ≈ 5,7 T€. | „Umsatz“ statt „DB“ oder DB neu rechnen. |

**Zählung:** belegt 17 · abgeleitet 5 (#7, #15, #18 Z40, #23, #24; #17 als Typfrage separat) · unbelegt 0 · falsch 3 (#4, #10, #25; alle als Zuspitzung bzw. Bezugsfehler, keiner trägt einen Befund).

**Kennzeichnung:** In den fünf Dateien dienen keine `[simuliert]`-Inhalte und keine Inhalte aus `07 Arbeitsplätze/` als Fakt (Volltextsuche). Deutungen sind fast überall als Deutung markiert; Ausnahmen #23 und #24.

### Rechenprüfung

Alle Rechnungen in [[Problemkosten]] nachgerechnet: B1 2.507–2.720 h, Kosten 151–164 T€, DB 108–137 T€, 30 % = 752–816 h, verkauft 451–571 h bzw. 32–41 T€, Mindestmengen 157–170 und 224–284 Berichte, 15–16 %, W1 70–72 Anfragen und 26–76 T€, W2 746 und 1.065–1.243, B2 13.200–14.850 und 5.280–7.425, A2 536–2.475, FB 1.320–1.485, Cluster Entsorgung 1.033–2.073, Summe 5.560. **Alle stimmen**, bis auf den Bezug bei D5 (#25). Die Auszählungen 183/216 Zellen (Dokumentenfluss; 33 Lücken-Zellen gezählt), 3/21/28 (Schwachstellen) und 59 Pfeile mit 42 b / 15 a / 2 u (Problemnetz) stimmen.

**1.650 h als Jahresarbeitszeit je PL.** Die Lesart ist zulässig: CFO spricht von „5 % der Zeit“ eines PL, und 5 % von 1.650 h zu 60 €/h ergeben die genannten rund 5.000 €. Gesagt ist sie nicht (Stufe abgeleitet). Abhängigkeit: B2, A2, Block FB, die W1-Auslastungslücke und die VZÄ-Gegenproben skalieren linear damit (gegenüber der alten Annahme 1.840 h um −10 %). **Rang 1 (B1) hängt nicht daran**, nur seine VZÄ-Gegenprobe. Die Rangfolge ändert sich bei 1.840 h nicht. Die Spannung „1 PL-Jahr 108–119 T€ < 120 T€ (GF 1C 1.1)“ ist korrekt als offen vermerkt.

**30 % auf 7,5–8 h plus Prüfzeit.** Nur teilweise sachgerecht. CFO 1A 1.4 verlangt, die Zeit zum Prüfen und Korrigieren der **KI-Ergebnisse** einzurechnen. Das ist ein Abzug von der Ersparnis, nicht eine Erweiterung der Basis. Problemkosten Z153 legt die 30 % auch auf die Vier-Augen-Prüfung (20–30 min), die nach GF 1B 3.1b in jedem Fall bleibt. Zudem sind diese Prüfstunden zu rund 60 % Stunden von Blanco (BL 1B 3.2a), werden aber als „freigesetzte PL-h“ gezählt (Z99, Z154). Wirkung: ohne Prüfzeit 720–768 h statt 752–816 h; die CFO-Schwelle von 400 h bleibt deutlich erfüllt. Die Kopfzahl ist leicht überzeichnet, das Ergebnis nicht gefährdet.

### Typ-Prüfung

| Schwachstelle | Einstufung | Urteil |
|---|---|---|
| S01 (Laborwerte übertragen) | Workflow | **Strittig.** Für Labore A und B (80 %, CSV möglich) steht der Weg fest: Workflow korrekt. Für Labor C („P7“) stützt sich die Einstufung auf die eigene Deutung, die Zuordnung über offene Aufträge sei regelbasiert. BL 1B 3.4b nennt genau diesen Fall den „spannendsten“ für einen Agenten. Ohne Beleg, dass die Zuordnung immer eindeutig ist, ist „Workflow“ hier nicht gedeckt. |
| S03 (Berichtstext aus Bausteinen) | Workflow | Tragfähig für die Vorlagenbefüllung. Das Argument „für die Wahl der Bausteine kein offener Weg belegt“ ist schwach: Es beruht auf einer fehlenden Frage, nicht auf einer Aussage. |
| S50 (Klärfälle: unklare Proben, widersprüchliche Werte) | Agent | Vertretbar, aber schmal (ca. 16 Widerspruchsfälle/Jahr, Entscheidung beim Menschen). Siehe Gegenposition (a). |
| S52 (Prüfregeln für Parallelproben) | Workflow | Korrekt. Die Regeln stehen fest (BL 1B 3.5a); das ist eine Regelprüfung. |
| S51 (parallele Fassungen) | ohne KI | Korrekt. BL 1B 3.5b nennt selbst die „freigegebene Tabelle“ als Abhilfe. |

Kein Fall, in dem ein Workflow als Agent verkauft wird. Das Risiko liegt umgekehrt: Der Berichtsprozess ist so zerlegt, dass der Agent-Anteil klein wirkt (Gegenposition b).

### Konsistenz

- **Teamannahme 250 / Planwert 51,25 %:** In [[Problemkosten]] durch 320 (CFO 1B 3.1) ersetzt. In [[Annahmen & Basiswerte]] (Z83, Z134–135), [[Annahme Standardberichte pro Jahr]] und der Bewertungsmatrix steht weiter 250 bzw. 1.025 h. Nach der Regel „die neueste Information gilt“ sind diese Notizen veraltet. Problemkosten Z445–447 vermerkt das nur.
- **Widersprüche #10 (Z35):** „anpassen muss das der Quantifizierer“ ist für Problemkosten erledigt, für Annahmen & Basiswerte nicht. #10 nennt S03 und Dokumentenfluss Schritt 6 „Gutachten und Kataster“; die Zeilentitel sind unverändert.
- **Widersprüche #12 (Z37):** verweist auf 1.840 h in Problemkosten Ann.1; dort steht inzwischen 1.650.
- **Widersprüche Z162 (Rang 14):** An die Zeile hängt eine Altpassage, nach der #2, #5, #7 offen bleiben, „weil alle Aussagen aus Iteration 1 stammen“. Das widerspricht der Auflösung von #5 und #7 weiter oben; die Zeile hat zudem eine Zelle zu viel.
- **Widersprüche Z142:** „neue Widersprüche #8 bis #11“, der Kopf nennt #8–#13.
- **Problemnetz B1-Zeile:** Zeitangabe nicht auf 7,5–8 h (BL 1B 3.2c) aktualisiert.
- **Fragen für Runde 4:** zwei getrennte Listen (Problemkosten §5, Widersprüche „Lücken für Runde 4“). Laut Z438 so gewollt, aber ohne Querverweis besteht Doppel- oder Lückenrisiko.
- Problem-IDs (B3a/B3b, A6, W1–W3) sind in allen fünf Dateien gleich verwendet.

### Mängelliste nach Schwere

**Schwer:** keine.

**Mittel**

| # | Datei, Stelle | Befund | Beleg | Verantwortlich |
|---|---|---|---|---|
| M1 | [[Problemkosten]] Z99, Z153–154 | 30 % auch auf die bleibende Vier-Augen-Prüfung gelegt; Prüfstunden von Blanco als „freigesetzte PL-h“ gezählt. Kopfzahl 752–816 h leicht überzeichnet (ohne Prüfzeit 720–768 h). | CFO 1A 1.4 (Prüfzeit der KI-Ergebnisse), GF 1B 3.1b, BL 1B 3.2a | Quantifizierer |
| M2 | [[Schwachstellen]] S01 (Z37) | Workflow-Einstufung für die Labor-C-Zuordnung stützt sich auf eine eigene Deutung, gegen die Aussage von BL. | BL 1B 3.4b | Analyst |
| M3 | [[Annahmen & Basiswerte]] Z83, Z134–135; [[Annahme Standardberichte pro Jahr]]; Bewertungsmatrix; [[Widersprüche & Datenlücken]] #10 (Z35), #12 (Z37) | Teamannahme 250 und 1.840 h noch in Gebrauch, obwohl 320 und 1.650 gelten. Hinweise in #10/#12 veraltet. | CFO 1B 3.1, CFO 1B 3.4c | Analyst (Widersprüche); Quantifizierer bzw. Eigentümer der Auswahl-Notizen |
| M4 | [[Widersprüche & Datenlücken]] Z162 | Altpassage widerspricht der Auflösung von #5 und #7; Tabellenzeile mit überzähliger Zelle. | Widersprüche #5, #7 (eigene Auflösung) | Analyst |

**Leicht**

| # | Datei, Stelle | Befund | Beleg | Verantwortlich |
|---|---|---|---|---|
| L1 | Widersprüche Z95, Dokumentenfluss Z65, Schwachstellen S36, Problemnetz W1 | „nie abgelehnt“ statt „praktisch nie“ | CFO 1B 3.5a | Analyst |
| L2 | Dokumentenfluss Z38 | „wenn“ statt „vor allem wenn“ | BL 1B 3.2a | Analyst |
| L3 | Dokumentenfluss Z40 | „ungünstigerer Wert“ auf alle Parallelproben verallgemeinert | BL 1B 3.5a | Analyst |
| L4 | Problemkosten Z331 (D5) | 1 % Umsatz als DB bezeichnet (≈ 5,7 statt 7 T€) | eigene Rechnung | Quantifizierer |
| L5 | Problemkosten Z53 vs. Widersprüche #12 | 1.650 h einmal „G (Lesart)“, einmal Annahme; richtig: abgeleitet | CFO 1B 3.4c | Quantifizierer, Analyst |
| L6 | Widersprüche Z142 | „#8 bis #11“ statt „#8–#13“ | Kopf der Datei | Analyst |
| L7 | Problemnetz, Zeile B1 | Zeit nicht auf 7,5–8 h aktualisiert | BL 1B 3.2c | Analyst |
| L8 | Schwachstellen S08 | „Parameter fehlt“ (BL 1B 3.3a) dem Laborauftrag zugeordnet, ohne Kennzeichnung als Deutung | BL 1B 3.3a | Analyst |
| L9 | Widersprüche #8; Problemkosten (Vertretung) | „PL-Satz 60 €/h“ und „Vertreter = Abfall-Kollege“ nicht als abgeleitet markiert | CFO 1B 3.4c, GF 1B 3.2b | Analyst, Quantifizierer |
| L10 | Problemkosten §5 / Widersprüche „Lücken für Runde 4“ | zwei Fragelisten ohne Querverweis | Problemkosten Z438 | PM entscheidet |

### Gegenpositionen

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| S50 ist ein Agent-Fall | (a) Die Suche folgt einer festen Reihenfolge: Notizen und Fotos derselben Probe, dann Altgutachten zur Adresse, dann Eskalation an den Menschen. Das ist Retrieval mit Regel, nach dem eigenen Maßstab (Chatbot/RAG = Workflow) also kein Agent. Dazu klein: ca. 16 Widerspruchsfälle und ca. 5 erklärbare pro Jahr, die Entscheidung trifft BL. | Runde 4: BL fragen, ob die Reihenfolge der Quellen je Fall wechselt und ob ein Zwischenergebnis den nächsten Schritt bestimmt. Im PoC zeigen, dass der Agent Werkzeuge nach Zwischenergebnissen wählt. |
| Berichtsprozess überwiegend Workflow (S01, S03, S52) | (b) Der Agent-Anteil ist künstlich klein: Die P7-Zuordnung ist eine Abwägung zwischen offenen Aufträgen (BL 1B 3.4b); 4 von 10 Berichten haben einen Klärpunkt (ca. 128/Jahr); die eigene Methodik-Notiz empfiehlt einen Agenten, der deterministische Prüfschritte als Werkzeuge aufruft. | Klären, wie oft die Labor-C-Zuordnung mehrdeutig ist, und wie die Bausteinwahl abläuft (offene Lücke). Die Typ-Begründung für S01 auf Belege statt Deutung stellen. |
| Rang 1: 752–816 freigesetzte PL-h | Die Ersparnis stammt fast ganz aus Workflow-Schritten. Der Dozent fragt: Wozu ein Agent, wenn ein Workflow die 400 h allein schafft? | Den Stundenanteil der Klärfälle beziffern (Problemkosten §5, Frage 3); Prüfzeit-Abzug korrekt rechnen (M1). |
| 1.650 h je PL | Die Zahl ist eine Lesart eines Nebensatzes zur QS-Zeit, keine Auskunft zur Jahresarbeitszeit. | CFO in Runde 4 die Jahresarbeitszeit je PL direkt bestätigen lassen; bis dahin als abgeleitet führen. |
| 320 Standardberichte | ±10 % geschätzt; Kataster und Konzepte sind ausgeschlossen. | Gegenprobe ist robust: bei 288 Berichten bleiben die 400 h erfüllt (Mindestmenge 157–170). Kein weiterer Schritt nötig. |

### Urteil

**Phase 2 ohne schwere Mängel: ja.** Kein Befund ist unbelegt, die drei „falsch“-Stufen sind Zuspitzungen bzw. ein Bezugsfehler ohne Wirkung auf die Rangfolge. Rang 1 bleibt auch bei 1.650 statt 1.840 h, bei 288 statt 320 Berichten und ohne Prüfzeit über der CFO-Schwelle von 400 h. Vor TP 1 nachzubessern sind M1–M4; Gegenpositionen (a) und (b) brauchen Fragen in Runde 4.

## Prüfung 28.11.2026 (2) – Vergleichsseite nach Umstellung auf A und B (`07 Arbeitsplätze/Ole/Konzepte/Vergleichsseite Laborwerte-Workflow.md`)

**Prüfgegenstand:** Neue Fassung (167 Zeilen) nach Persona-Durchsicht und Umstellung „A und B von Beginn an“. Geprüft gegen die drei Volltexte der Iteration 1 (R1 = Schadinsky, R2 = von Alexingen, R3 = Blanco; einen Volltext der Iteration 2 gibt es nicht), [[Annahmen & Basiswerte]], [[Problemkosten]], [[Widersprüche & Datenlücken]], [[Fragen 1B – Fassung 1]], [[Oles Lösungsansatz]] (Z82–245) und die Prüfung darunter. Zeilen (Z) beziehen sich auf die Vergleichsseite. Mündliche Auskünfte gelten als Fakt. Zahlen-Annahmen gelten als gesetzt.

**Stichprobe: 36 von 36 neuen oder geänderten Belegstellen.** **30 belegt · 4 abgeleitet · 1 unbelegt · 1 falsch.** Keine Aussage einer falschen Person zugeordnet. Mängel: **3 schwer · 6 mittel · 8 leicht.**

**Kurzurteil:** Die Belege aus der Persona-Durchsicht stimmen fast alle. Alle Zahlen in Abschnitt 5 und Hindernis 2 sind richtig gerechnet. Die Umstellung ist aber nicht zu Ende gedacht: Nach 30 Berichten sieht niemand mehr die grünen Werte an, die Schwellenrechnung kennt die Anlaufphase nicht, und der Pilot misst wahrscheinlich nur die Phase, in der die Seite selbst die Ersparnis „klein“ nennt.

### 1 Status der alten Mängel
| Nr. | Status | Zeile | Befund |
|---|---|---|---|
| S1 CSV | behoben | 16, 62 | CSV-Möglichkeit genannt, eigenes Hindernis 7 |
| S2 Selbsteinstufung | behoben | 159, 160, 164 | Budget „offen“, Testdaten „nicht erfüllt“, Haftung „nicht getestet“ |
| S3 Pilotgröße | behoben | 80, 89, 93 | Pilot nach GF ist Hauptfall. Rest: N4, N5 |
| M1 Baseline | behoben | 50 | „vor dem Piloten“, mit Z62 und Z195 |
| M2 30-%-Bezug | behoben | 99 | als Auslegung gekennzeichnet, GF 2B 1.2 als Gegenstück |
| M3 Prüfzeit | behoben | 46 | Prüfzeit und Fehlalarme genannt, CFO Z64 |
| M4 Akzeptanz | behoben | 47 | GF 1B 1.7b, GF 2B 1.4b |
| M5 R2 3.5 | behoben | 141, 143 | wieder aufgenommen. Rest: N15 |
| M6 Lizenz | behoben | 95 | Bedingung Z194 genannt |
| Leichte | behoben | 16, 20, 42, 58, 69, 93 | Codes, Kita, Kennungen, 46 Schleifen, B10 → B3a „abgeleitet“, C4 genannt. Offen: Codes CFO 2B 1.4 und GF 2B 1.4a (Z44) stehen weiter nur als Zeilenangabe |

### 2 Beleg-Prüfung der neuen und geänderten Stellen
| # | Zeile | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | 16 | PL tippt Werte von Hand in den Word-Bericht | GF 2B 1.8, R1 Z399 | abgeleitet | Z399: „Laborergebnisse aus PDFs in Berichte und Tabellen übertragen“. Weder „Projektleiter“ noch „Word“ | GF 1A 1.1 (R1 Z22) wieder dazu, dort steht beides |
| 2 | 16 | dieselbe Aussage | CFO, R2 Z126 | belegt | „von Hand in Berichte und Tabellen übertragen“. Code fehlt (CFO 2B 1.1) | Code ergänzen |
| 3 | 16 | PDF und Word | BL 1B 1.1a | belegt | R3 Z115 | – |
| 4 | 16 | Layout je Labor; CSV „nur nie konsequent genutzt“ | BL 1A 1.3, R3 Z62 | belegt | wörtlich | – |
| 5 | 16 | Rückfragen: Probennummern, Copy-and-paste, Einheiten; Liste gilt allgemein | BL 1A 1.4, R3 Z75–80 | belegt | Einschränkung stimmt, Z79–80 betreffen Nachweise | – |
| 6 | 20 | Kita-Fehler kam bis zum Kunden | BL 1A 1.4 | belegt | R3 Z77 | – |
| 7 | 33 | Pilot höchstens drei Monate | GF 2B 1.4a | belegt | R1 Z330 | – |
| 8 | 33 | Volle Prüfung der ersten 30 Berichte = „Parallelbetrieb im Pilot“ | GF 2B 1.4a | abgeleitet | R1 Z333: „Parallelbetrieb: Nichts geht ungeprüft an Kunden oder Behörden.“ Gilt für den ganzen Pilot, nicht für 30 Berichte. Siehe Abschnitt 5 | Wortlaut zitieren, Deutung kennzeichnen |
| 9 | 42 | Datenschutzberater sieht es sich vorher an | GF 2B 1.4b | belegt | R1 Z345; „vorher“ folgt aus der Frage | – |
| 10 | 46 | Prüfzeit muss mitgemessen werden | CFO, R2 Z64 | belegt | wörtlich sinngleich | – |
| 11 | 47 | Erfahrene PL skeptisch | GF 1B 1.7b, GF 2B 1.4b | belegt | R1 Z216, Z346 | – |
| 12 | 48 | Freitexte uneinheitlich | BL 1C 1.1 | belegt | R3 Z356 | – |
| 13 | 50 | Baseline vor dem Piloten, 20–30 Vorgänge | CFO, R2 Z62, Z195 | belegt | beide wörtlich | – |
| 14 | 57 | „ab dem ersten Monat des Dauerbetriebs“ | CFO, R2 Z184 | belegt | wörtlich | – |
| 15 | 58 | „Fallzahlen ja, Minuten nein“ | CFO, R2 Z105–113 | belegt | wörtlich | – |
| 16 | 58 | „Bearbeitungsminuten je Tätigkeit“ fehlen; keine Nacharbeitsquote | CFO, R2 Z142, Z143 | belegt | wörtlich | – |
| 17 | 61 | Angebot ohne Laborauftrag | BL, R3 Z485 | belegt | „mobiplan-Export, Laborbericht und fertigem Gutachten“. R3 Z487 nennt bei den unvollständigen Fällen einen „fehlenden Parameter im Laborauftrag“ | – |
| 18 | 61 | GF und CFO müssen freigeben | BL, R3 Z489 | belegt | wörtlich | – |
| 19 | 61 | PoC „mit echten, gern anonymisierten Daten“ | GF 1A, R1 Z44 | belegt | wörtlich. Code unvollständig | „GF 1A 1.3“ |
| 20 | 63 | Parameter fehlt im Laborauftrag; „Turnhalle“; Analysenalter, Unterlagen | BL, R3 Z76, Z77, Z79–80 | belegt | alle drei | – |
| 21 | 64 | Blanco pflegt Grenzwerttabellen in Excel | BL 1A 1.3, R3 Z63 | belegt | wörtlich | – |
| 22 | 64 | Blancos Zeit ist „schon heute der Engpass bei den Freigaben“ | BL, R3 Z289 | abgeleitet | Z289 sagt: Fällt er zwei Wochen aus, „stauen sich die Berichtsfreigaben“. Das ist Abhängigkeit von einer Person, kein Engpass im Normalbetrieb | Wortlaut angleichen |
| 23 | 69 | 60 €/h (G); 250–500 Berichte (E) | Problemkosten | belegt | Z26, Z166 | – |
| 24 | 76–77 | 3.000 € Betreuung, 5.000 € Kontrolle | CFO, R2 Z181, Z182 | belegt | wörtlich | – |
| 25 | 80 | Blanco plus ein, zwei Mitarbeiter, je ein Tag pro Woche | GF 2B 1.4a, R1 Z329–331 | belegt | wörtlich | – |
| 26 | 93 | 400 PL-Stunden | CFO, R2 Z200 | belegt | wörtlich | – |
| 27 | 93 | „gerechnet ist also der ungünstige Fall“ | ohne | unbelegt | Gilt nur für die interne Zeit. Extern sind 2.000 € gesetzt, die Obergrenze ist 10.000 € (R1 Z331, R2 Z20) | Satz einschränken |
| 28 | 95 | „monatlich kündbar, keine Vorauszahlung“ | CFO, R2 Z194 | belegt | wörtlich | – |
| 29 | 97 | Schulung höchstens 5.000 € | CFO, R2 Z183 | belegt | wörtlich | – |
| 30 | 99 | „im Pilotprozess“; Fristen; GF misst am ganzen Bericht | CFO Z199, Z184; GF 2B 1.2 | belegt | R1 Z304 | – |
| 31 | 127 | „höchstens ein Tag pro Woche“ ohne „je Beteiligtem“ | CFO, R2 Z193 | belegt | wörtlich | – |
| 32 | 127 | „es gilt die neuere Aussage des GF“ | ohne | falsch | Beide Aussagen stammen aus Iteration 1, Gruppe 2B. [[Widersprüche & Datenlücken]] #2: „keine Reihenfolge erkennbar“, #6: „offen“. Z93 nennt denselben Punkt selbst widersprüchlich | Als gesetzte Wahl kennzeichnen |
| 33 | 143 | Fristen in Z184; L8 offen | CFO Z184; Annahmen & Basiswerte | belegt | L8 steht dort Z74, Z227 | N15 |
| 34 | 145 | Teambasis 708–979 h bei 10.000 € extern, 20–30 T€ laufend | Annahmen & Basiswerte | belegt | Z43–49: 42.480 ÷ 60 = 708; 58.720 ÷ 60 = 979 | – |
| 35 | 160 | GF erwartet echte, anonymisierte Daten | GF 2B 1.4a, R1 Z332 | belegt | Z332 gilt für den Pilot. Für den PoC ist R1 Z44 der Beleg | Z44 ergänzen |
| 36 | 49 | Externe IT-Person kommt gelegentlich | mündlich | belegt | gilt als Fakt | – |

### 3 Rechnungen (Abschnitt 5 und Hindernis 2)
Alle nachgerechnet, alle richtig.

| Stelle | Rechnung | Ergebnis | Urteil |
|---|---|---|---|
| Z78 | 156 + 3.000 + 5.000 | 8.156 € | richtig |
| Z79 | 13 × 8 × 60 + 2.000 | 8.240 € | richtig |
| Z80 | 26 × 480 + 2.000; 39 × 480 + 2.000 | 14.480 €; 20.720 € | richtig |
| Z81 | 10.000 + 12.000 | 22.000 € | richtig |
| Z87 | 8.156 ÷ 60 | 135,9 h; 32,6 / 16,3 min | richtig |
| Z88 | 16.396 ÷ 60 | 273,3 h; 65,6 / 32,8 min | richtig |
| Z89 | 22.636 ÷ 60; 28.876 ÷ 60 | 377,3 h; 481,3 h; 90,5–115,5 / 45,3–57,8 min | richtig. 116 stimmt (28.876 ÷ 250 = 115,504) |
| Z90 | 30.156 ÷ 60 | 502,6 h; 120,6 / 60,3 min | richtig |
| Z91 | 400 × 60 ÷ 250; ÷ 500 | 96; 48 min | richtig |
| Z93 | 91 ÷ 480 bis 116 ÷ 480; 45 ÷ 480 bis 58 ÷ 480 | 19–24 %; 9–12 % | richtig |
| Z93 | 135,9 ÷ 3; ÷ 1 | 46; 136 Schleifen | richtig |
| Z97 | 13.156 ÷ 60; 21.396 ÷ 60 | 219,3 h (52,6 / 26,3); 356,6 h (85,6 / 42,8) | richtig, aber nur für den schlanken Pilot (N5) |
| Z57 | 8.156 ÷ 12; ÷ 60 | 679,67 €; 11,3 h | richtig |
| Z127 | 2–3 Personen × 13 Wochen | 26–39 Tage | richtig |
| Z159 | 156 ÷ 12 | 13 € | richtig |

Eigene Gegenrechnungen `[E]`:
- Schulung im Hauptfall: (13.156 + 14.480) ÷ 60 = 461 h; (13.156 + 20.720) ÷ 60 = 565 h. Das sind 111–136 min bei 250 und 55–68 min bei 500 Berichten.
- Pilot nach GF mit vollem externem Budget: (8.156 + 12.480 + 10.000) ÷ 60 = 511 h; (8.156 + 18.720 + 10.000) ÷ 60 = 615 h.
- Anlaufphase: Fallen die 30 voll geprüften Berichte ins Rechenjahr und sparen nichts, tragen 220 statt 250 Berichte die Schwelle: 377 h → 103 min, 481 h → 131 min (bei 500: 48–61 min).
- Dreierregel auf Berichtsebene: 30 Berichte ohne Fehler schließen eine Quote bis 3 ÷ 30 = 10 % der Berichte nicht aus. Bei 250–500 Berichten sind das bis zu 25–50 Berichte im Jahr mit einem falschen grünen Wert. Deckt sich mit [[Oles Lösungsansatz]] Z94 (0,5–0,7 % je Wert).
- Berichte im Pilot: 250–500 Berichte, rund neun PL (GF 1B 1.8a), gleich verteilt (eigene Annahme): 7–14 Berichte je PL in drei Monaten, bei zwei bis drei Personen 14–42.

### 4 Innere Widersprüche nach der Umstellung
Reste von „Stufe A zuerst“ oder „Stufenwechsel“ stehen auf der Seite nicht mehr. Die Widersprüche liegen in den Folgen.

1. **Z33 gegen Z45, Z57, Z164:** Nach 30 Berichten prüft der PL nur noch Gelb und Rot (Z33). Der Prüfer soll nach denselben 30 Berichten auch nur noch Gelb und Rot ansehen (Z45). Dann sieht niemand mehr die grünen, maschinell geschriebenen Werte an. Z57 und Z164 nennen als Sicherung nur die ersten 30 Berichte und die „Freigabe durch den Menschen“. Vor der Umstellung hatte der PL die Werte selbst getippt. Dagegen stehen GF 1A 1.4 (R1 Z62: „Ein falscher Grenzwert im Bericht kostet mehr als jede Ersparnis“) und BL 1A 1.5 (R3 Z93: Der PL prüft, „das Vier-Augen-Prinzip mit mir bleibt“).
2. **Z33 gegen Z57 („Dafür misst der Pilot jetzt den Teil, an dem der Business Case hängt“):** Die Seite sagt selbst, in den ersten 30 Berichten sei die Ersparnis klein. Der Pilot dauert höchstens drei Monate, die CFO verlangt 20–30 Vorgänge. Nach der Gegenrechnung oben fallen im Pilot 14–42 Berichte an, und jeder falsche grüne Wert setzt den Zähler zurück. Der Pilot misst dann vor allem die Phase mit voller Prüfung. Die 30 % „im Pilotprozess“ (R2 Z199) werden genau dort gemessen.
3. **Z33 gegen Abschnitt 5:** Die Schwellen verteilen die Stunden auf alle 250–500 Berichte. Die Anlaufphase kommt in der Rechnung nicht vor. Auch „ab dem ersten Monat des Dauerbetriebs“ (Z57) ist offen, wenn die 30 Berichte bis in den Dauerbetrieb reichen.
4. **Z33: Zählweise der 30 nicht festgelegt.** Je Workflow, je PL oder je Laborlayout? Bei „je PL“ und rund neun PL wären es bis zu 270 Berichte, also bei 250 Berichten das ganze erste Jahr.
5. **Z122 und Z166 gegen Z33, Z57:** Im PoC fällt bei Zeitnot das Füllen der Vorlage weg. Das ist seit der Umstellung der Schritt, der Teil B ausmacht, und der einzige Weg ist „dokumentiert, nicht getestet“ (Z109). [[Oles Lösungsansatz]] Z239 sagt das Gegenteil: „der PoC muss auch das Füllen zeigen“.
6. **Z45 gegen Z47:** Der Prüfer soll „nur noch Gelb und Rot ansehen“. Nach Z47 sieht Hinweise nur der PL, der Prüfer „nur den Endzustand“.
7. **Z49, Z108 gegen Z64:** Abschnitt 3 und 6 schreiben „gepflegt von Blanco“ als Tatsache. Hindernis 9 sagt, das sei nicht zugesagt.
8. **Z93 gegen Z127:** Laufzeit und interne Zeit sind „widersprüchlich“ (Z93), in Z127 „gilt die neuere Aussage des GF“.
9. **Z10 gegen [[Oles Lösungsansatz]]:** Die Seite verweist für „Einzelheiten und alle Entscheidungen“ auf die Notiz. Dort stehen Z82–127, Z201–221 noch mit Stufe A und B; nur Z239 hebt sie auf. Z221 zählt den Payback „ab Pilotstart“, die Teambasis „ab Dauerbetrieb“.

### 5 „Parallelbetrieb im Pilot, GF 2B 1.4a“
Der GF sagt wörtlich nur: „Parallelbetrieb: Nichts geht ungeprüft an Kunden oder Behörden.“ (R1 Z333). Die Seite macht daraus: Der PL prüft die ersten 30 Berichte Wert für Wert. Das ist eine Deutung, kein Beleg. Drei Punkte:
- Die Bedingung des GF gilt für den ganzen Pilot. Die Seite lockert die Prüfung nach 30 Berichten, auch wenn der Pilot noch läuft.
- Die Teambasis liest dieselbe Stelle anders: „Im Pilot gibt es keinen Nutzen, weil Parallelbetrieb gilt“ ([[Annahmen & Basiswerte]] Z38). Die Seite rechnet im Pilot mit Nutzen aus Teil B.
- Liest man „Parallelbetrieb“ als alten und neuen Weg nebeneinander, tippt der PL im Pilot weiter ab. Dann spart Teil B im Pilot nichts.

Welche Lesart der GF meint, steht nicht im Volltext. Die Seite sollte ihre Lesart als Annahme führen.

### 6 Typ-Prüfung
Unverändert Workflow. Der Lösungsweg steht fest, die KI liest nur. Kein Workflow wird als Agent verkauft. Zulässigkeit nach Entscheidungslog #19 (mündlich, Fakt). Die Bewertungsmatrix führt „echter Agent“ weiter als K.-o. (Z56, Z155 nennen das richtig).

### 7 Konsistenz
- **Problemnetz:** Abschnitt 3 passt. Teil B trifft B1 jetzt von Beginn an.
- **Teambasis:** Z145 nennt den Unterschied (708–979 h gegen 377–481 h). Nicht genannt: andere Lesart von Parallelbetrieb und Zählbeginn.
- **Widersprüche & Datenlücken:** #7 richtig. #2 und #6 siehe Widerspruch 8.
- **Fragenliste:** R2 3.2, 3.3, 3.5, 3.7 und 1B 3.3 stehen in [[Fragen 1B – Fassung 1]]. R2 3.8 und R3 3.6 stehen nur in [[Oles Lösungsansatz]] Z190–191. R2 3.5 fragt nach dem Einrechnen der laufenden Kosten, nicht nach dem Zählbeginn; Z141 verspricht beides.

### 8 Mängel nach Schwere
**Schwer**
- N1 (Z33, Z45, Z57, Z164): Nach 30 Berichten prüft niemand mehr grüne Werte. Sicherung fällt bei PL und Prüfer zugleich.
- N2 (Z33, Z57): Der Pilot misst vor allem die Phase mit voller Prüfung. Die Begründung der Umstellung trägt so nicht.
- N3 (Z33, Z87–91, Z57): Schwellenrechnung ohne Anlaufphase; Zählweise der 30 offen.

**Mittel**
- N4 (Z33): „Parallelbetrieb“ als Beleg überdehnt, Lesart weicht von der Teambasis ab.
- N5 (Z97): Schulungsfall nur für den schlanken Pilot gerechnet, Hauptfall fehlt (461–565 h).
- N6 (Z93, Z80): „ungünstiger Fall“ stimmt nur intern. Zeile Z80 trägt „E“, enthält aber 2.000 € als Annahme.
- N7 (Z127): „neuere Aussage des GF“ ist falsch.
- N8 (Z122, Z166): Füllen der Vorlage fällt im PoC zuerst weg; Gegensatz zu Oles Lösungsansatz Z239.
- N9 (Z10): Verweisnotiz noch gestuft, Zählbeginn dort anders.

**Leicht**
- N10 (Z16): GF 2B 1.8 trägt „Projektleiter“ und „Word“ nicht. N11 (Z64): Z289 belegt keinen Engpass im Normalbetrieb. N12 (Z61, Z160, Z16, Z76): Codes unvollständig (GF 1A 1.3; CFO 2B 1.1; CFO 2B 1.4; R1 Z44 für den PoC). N13 (Z45, Z47): Was der Prüfer sieht. N14 (Z49, Z108, Z64): Pflege durch Blanco als Tatsache und als Hindernis. N15 (Z141): Zählbeginn steht nicht im Fragetext. N16 (Z139, Z138): R3 3.6 und R2 3.8 fehlen in der Fragenfassung. N17 (Z12): „seine Mängel sind eingearbeitet“ stimmt bis auf zwei Codes.

**Nachbessern:** Ole (Vergleichsseite, Oles Lösungsansatz). Projektmanager: N16 (Fragenfassung), Lesart Parallelbetrieb in der Teambasis.

### 9 Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| A und B von Beginn an | Die Sicherung ist ein Test an 30 Berichten. Er schließt bis zu 10 % Berichte mit falschem grünem Wert nicht aus, danach sieht niemand mehr hin. Der GF nennt Zuverlässigkeit K.-o. und hat ein stufenweises Vorgehen ausdrücklich vorgezogen (GF 2B 1.5, R1 Z354). Der Pilot misst trotzdem nur die Phase ohne Ersparnis | Prüftiefe von PL und Prüfer getrennt regeln, sodass grüne Werte weiter eine Kontrolle haben. Zählweise festlegen. Anlaufphase in die Schwellen rechnen. Offen sagen, was der Pilot misst |
| Pilot misst Teil B | Bei voller Prüfung jedes Werts sagt Blanco selbst: „schreibe ich es lieber gleich selbst“ (R3 Z88) | Im PoC die Prüfzeit je Wert mit Fundstelle gegen das Abtippen messen |
| Parallelbetrieb erfüllt | Der GF meint den ganzen Pilot. Ihr lockert nach 30 Berichten | Lockerung erst nach dem Pilot, oder Lesart als Annahme führen |
| Schwelle 377–481 h | 2.000 € extern sind gesetzt, Schulung fehlt, Anlaufphase fehlt. Auf der Teambasis sind es 708–979 h | Alle Ansätze auf derselben Basis rechnen (Z145), Hauptfall mit Schulung zeigen |
| PoC zeigt Machbarkeit | Der Schritt, der Teil B ausmacht, fällt bei Zeitnot weg | Reihenfolge festlegen oder im Bericht sagen, dass das Füllen ungetestet bleibt |

## Prüfung 28.11.2026 – Vergleichsseite Laborwerte-Workflow (`07 Arbeitsplätze/Ole/Konzepte/Vergleichsseite Laborwerte-Workflow.md`)

**Prüfgegenstand:** Oles Entwurf für den Gruppenvergleich am 29.11.2026, ganz (154 Zeilen). Geprüft gegen die drei Volltexte der Iteration 1 (R1 = Schadinsky, R2 = von Alexingen, R3 = Blanco), [[Problemnetz V2]], [[Einflüsse & Blockaden]] (4.2, Zeilen B1 und B3a/B10), [[Problemkosten]], [[Bewertungsmatrix]], [[Leitplanken für KI-Agenten]], [[Widersprüche & Datenlücken]], [[Entscheidungslog]] #19, [[Oles Lösungsansatz]]. Werkzeugangaben nur gegen Vault-Notizen. Mündliche Auskünfte aus dem Unterricht gelten als Fakt. Zeilen (Z) beziehen sich auf die Vergleichsseite.

**Stichprobe: 39 von 39 Tatsachenaussagen mit Code oder Zeilenangabe.** **31 belegt · 4 abgeleitet · 3 unbelegt · 1 falsch.** Keine Aussage einer falschen Person oder Gruppe zugeordnet. Mängel: **3 schwer · 6 mittel · 9 leicht.**

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Vergleichsseite Z16 | PL tippt Laborwerte von Hand in Word | GF 1A 1.1 | belegt | R1 Z22 „tippt der Projektleiter alles in einen Word-Bericht“ | – |
| 2 | Z16 | dieselbe Aussage | BL 1B 1.1a | abgeleitet | R3 Z115 belegt PDF und Word, nicht das Abtippen | Durch BL 1A 1.1 (R3 Z24) oder BL 1B 1.1c (R3 Z157 „Word, von Hand erstellt“) ersetzen |
| 3 | Z16 | dieselbe Aussage | BL 1B 1.2 | unbelegt | R3 Z191–195 handelt von Vorlage und Textbausteinen | Code hier streichen |
| 4 | Z16 | Layout je Labor verschieden | BL 1A 1.3 | belegt | R3 Z62. Derselbe Satz geht weiter: zwei Labore könnten Excel oder CSV liefern, „nie konsequent genutzt“. Das fehlt (Mangel S1) | CSV-Möglichkeit nennen |
| 5 | Z16 | Fehlerarten beim Übertragen | BL 1A 1.4 | belegt | R3 Z75–78 | – |
| 6 | Z16 | Zitat Checkliste | BL 2B 1.4 | belegt | R3 Z465, wörtlich | – |
| 7 | Z18 | Bericht „gut einen Arbeitstag“ | BL 1B 1.2 | belegt | R3 Z195, wörtlich | – |
| 8 | Z19 | Korrekturschleife 1–3 h | BL 1C 1.3 | belegt | R3 Z383 „ein bis drei Stunden“ | – |
| 9 | Z20 | Kita-Fehler fand erst der Kunde | BL 1A 1.4 | abgeleitet | R3 Z77 nur: Kunde fand das „nur so mittel lustig“. Wer ihn zuerst fand, steht nicht da | „erst“ streichen; gleiche Formulierung im Problemnetz |
| 10 | Z21 | Fehlerhäufigkeit nicht erfasst | CFO 2B 1.2 | belegt | R2 Z143 | – |
| 11 | Z37 | Berichte liegen wegen Baustellen | BL 1B 1.1b | belegt | R3 Z138 | – |
| 12 | Z42 | AVV, EU, kein Training | CFO 2B 1.3b | belegt | R2 Z171 | – |
| 13 | Z42 | Datenschutzberater muss zustimmen | GF 2B 1.4b | abgeleitet | R1 Z345: er „schaut sich das an“, als Antwort auf die Frage nach Zustimmung | Wortlaut angleichen |
| 14 | Z43 | Vertraulichkeitsklauseln | CFO 2B 1.3b | belegt | R2 Z168; auch R1 Z347 | – |
| 15 | Z44 | Laborauftrag als PDF | BL 1B 1.1c | belegt | R3 Z155. Für „kein Eingriff in bauAV/DATEV“ fehlt der Code GF 2B 1.4a (R1 Z334) | Code ergänzen |
| 16 | Z45 | Freigabe beim Menschen | GF 1A 1.2 | belegt | R1 Z37 | – |
| 17 | Z45 | Vier-Augen-Prüfung | BL 1A 1.5 | belegt | R3 Z93 | – |
| 18 | Z46 | Prüfung kann Ersparnis aufzehren | BL 1A 1.5 | belegt | R3 Z88, Z94 | – |
| 19 | Z46 | Stufe A fügt keine Prüfzeit hinzu | ohne | unbelegt | Eigenbehauptung. PL muss Meldungen lesen, auch Fehlalarme. CFO 1A 1.4 (R2 Z64) verlangt, die Prüfzeit mitzumessen | Als Annahme kennzeichnen |
| 20 | Z47 | Kein IT-Personal | GF 1A 1.3 | belegt | R1 Z50 | – |
| 21 | Z47 | dieselbe Aussage | GF 1A 1.4 | belegt | R1 Z66 | – |
| 22 | Z47 | Blanco pflegt Grenzwerttabelle | BL 1A 1.3 | belegt | R3 Z63 | – |
| 23 | Z48 | Ohne Baseline keine Empfehlung | CFO 2B 1.2 | belegt | R2 Z144 | – |
| 24 | Z48 | Pilot misst Zeit an 20–30 Vorgängen | CFO 1A 1.4 | falsch | Zahl stimmt. Zeitpunkt nicht: R2 Z62 Baseline „vor dem Piloten“; R2 Z195 Pilotbedingung „Baseline gemessen“ | Messung vor den Pilot setzen |
| 25 | Z49 | Ein internes Projekt zur Zeit | GF 1B 1.6a | belegt | R1 Z193 | – |
| 26 | Z50 | Stunden müssen Aufträge werden | GF 1B 1.5b | belegt | R1 Z178 | – |
| 27 | Z50 | Wirkung erst nach einem Jahr | GF 2B 1.2 | belegt | R1 Z302 | – |
| 28 | Z56 | Firma hat die Minutenzahl nicht | CFO 1A 1.4 | unbelegt | Aussage stimmt, Code nicht. Richtig: CFO 1C 1.3 (R2 Z105/113 „Fallzahlen ja, Minuten nein“) | Code tauschen, auch in Oles Lösungsansatz Z223 |
| 29 | Z59 | 15–20 anonymisierte Standardberichte | BL 2B 1.5 | belegt | R3 Z485. „Nie angefragt“ ist Vault-Wissen, im Volltext nicht prüfbar | – |
| 30 | Z71–72 | Beratung 3.000 €, Schulung 5.000 € | CFO Z181/182 | belegt | wörtlich; Code wäre CFO 2B 1.4 | Code ergänzen |
| 31 | Z88 | Zusatzposten | CFO Z183 | belegt | wörtlich | – |
| 32 | Z75 | Pilot 10.000 € extern, rund 12.000 € intern | CFO 1A 1.1 | belegt | R2 Z20 „gut 12.000“, bei sechs Monaten | – |
| 33 | Z86 | 400-Stunden-Zitat | CFO Z200 | belegt | wörtlich | – |
| 34 | Z90 | Zitate „im Pilotprozess“, Z184 | CFO Z199, Z184 | belegt | wörtlich | – |
| 35 | Z90 | 30 % gelten für den Schritt Laborwerte | ohne | abgeleitet | Auslegung, als Tatsache formuliert. GF 2B 1.2 (R1 Z304) misst am ganzen Standardbericht | Als Auslegung kennzeichnen |
| 36 | Z96 | „keine neue Insel“ | GF 1A 1.3 | belegt | R1 Z48 | – |
| 37 | Z118 | höchstens ein Tag pro Woche | CFO Z193 | belegt | wörtlich | – |
| 38 | Z153 | Bericht hat Rang 1 | GF 2B 1.1 | belegt | R1 Z289 | – |
| 39 | Z64 | 60 €/h | Problemkosten | belegt | Wert stimmt (CFO 1A 1.1, 1A 1.4). Kennung „E“ falsch, in Problemkosten Z26 „G“ | Kennung ändern |

### Rechnungen (Abschnitt 5)

Alle nachgerechnet. Richtig: 8.156 € · 8.240 € · 22.000 € · 136 h (33/16 min) · 273 h (66/33 min) · 503 h (121/60 min) · 400 h (96/48 min) · 13.156 € → 219 h (53/26 min) · 357 h (86/43 min) · 136 Schleifen bei 1 h.

Abweichungen:
- Z86: 45 Schleifen × 3 h = 135 h decken 135,9 h nicht. Richtig 46.
- Z64: 250–500 Berichte trägt in Problemkosten Z166 die Kennung E (aus Annahme 2), nicht A. [[Annahme Standardberichte pro Jahr]] hält 500 für zu hoch.
- Z86, Z88: „400 Stunden maßgeblich“ und „bleibt unter 400“ gelten nur im schlanken Pilot. Mit vollem Pilotbudget sind es 503 h (Z83), mit Schulung 586 h. Der Schluss fehlt.
- Z74: Der schlanke Pilot (8.240 €) setzt 3 Monate und eine Person. Beides ist offen (Widersprüche #2, #6). Bei 2–3 Beteiligten (GF 2B 1.4a, R1 Z329–331) wären es 14.480–20.720 €, Schwelle 377–481 h.
- Z70: 156 €/Jahr setzt jährliche Abrechnung voraus. Die CFO verlangt „monatlich kündbar, keine Vorauszahlung“ (R2 Z194) und ein festes Kostendach (CFO 1C 1.1, R2 Z79). KI-Credits sind nutzungsabhängig und unbepreist.

### Typ-Prüfung

Die Notiz stuft sich als Workflow ein. Das stimmt: Der Lösungsweg steht vorher fest, KI dient nur der Extraktion. Deckt sich mit Kette 1 im Problemnetz. Kein Workflow wird als Agent verkauft. Stütze für die Zulässigkeit ist Entscheidungslog #19 (mündlich, gilt als Fakt). Die Bewertungsmatrix führt „Echter Agent“ weiter als K.-o.; K3 schied daran aus. Die Matrix ist nach #19 nicht angepasst.

### Konsistenz

- **Problemnetz (Abschnitt 3):** Knoten und Pfeile B3a→B2, B1→B2, B2→W1 stimmen. W3 wird zu Recht nicht versprochen. B10→B3a ist im Netz nur „a“, die Notiz kennzeichnet das nicht (Z37). C4 (Formate) fehlt als Knoten, obwohl der KI-Baustein dort ansetzt. Stufe B trifft B1 nur zum Teil.
- **Einflüsse & Blockaden 4.2:** Es fehlen Akzeptanz/A5 (GF 1B 1.7b, R1 Z216; GF 2B 1.4b), „C1 vor Beginn“, „Prüfzeit PL und Zweitprüfzeit getrennt messen“, uneinheitliche mobiplan-Freitexte (BL 1C 1.1, R3 Z356).
- **Bewertungsmatrix (Abschnitt 9):** Alle zwölf Kriterien richtig wiedergegeben. Zu günstig: Budget-K.-o. „erfüllt“ (Z147) bei offenen KI-Credits, Kostendach, Monatszahlung. Testdaten-K.-o. (Z148) weicht aus: erfundene Dokumente sind keine anonymisierten Testdaten; GF 1A 1.3 (R1 Z44) erwartet echte Daten. „Stufe A senkt das Haftungsrisiko“ (Z152) ist ungetestet. „Machbar bis 16.12.“ ist Selbsteinschätzung bei offenem Werkzeugzugang.
- **Widersprüche & Datenlücken:** #2 und #6 stillschweigend zugunsten der billigen Variante entschieden. #7 richtig genannt. Datenlücke CSV-Labore verschwiegen. „Start Zeitaufschreibung vor Pilot“ ignoriert. R2 3.5 als „beantwortet (Z184)“ gestrichen (Z133): Z184 klärt netto/brutto nicht ausdrücklich.
- **Werkzeuge (Abschnitt 6):** stimmt mit Oles Lösungsansatz Z225–230 überein. Gegen [[Tool-Screening Impuls 2]] nicht geprüft.

### Mängel nach Schwere

**Schwer**
- S1 (Z16, Z41): CSV-Möglichkeit zweier Labore fehlt, obwohl dieselbe Stelle BL 1A 1.3 zitiert wird.
- S2 (Z147, Z148, Z152): Selbsteinstufung zu günstig bei Budget, Testdaten, Haftungsrisiko.
- S3 (Z74, Z82, Z86, Z88): Schlanker Pilot ruht auf offenen Widersprüchen #2 und #6; 400-h-Schluss gilt nur dort.

**Mittel**
- M1 (Z48): Baseline im statt vor dem Pilot.
- M2 (Z90): 30-%-Bezug als Tatsache statt Auslegung.
- M3 (Z46): „Stufe A ohne Prüfzeit“ unbelegt.
- M4 (Abschnitt 3): Akzeptanz/A5 fehlt.
- M5 (Z133): R2 3.5 als beantwortet gestrichen.
- M6 (Z70): Lizenzannahme gegen CFO-Bedingungen nicht benannt.

**Leicht**
- Code BL 1B 1.2 in Z16; Code CFO 1A 1.4 in Z56; „erst der Kunde“ Z20; Kennung 60 €/h Z64; Kennung 250–500 Z64; 45 statt 46 Schleifen Z86; „muss zustimmen“ Z42; fehlende Codes CFO 2B 1.4 und GF 2B 1.4a; B10→B3a ohne „a“, C4 fehlt.

Nachbessern: Ole (Vergleichsseite, Oles Lösungsansatz Z223). Analyst: Kita-Formulierung im Problemnetz. Projektmanager: Matrix nach #19.

### Gegenpositionen

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| Stufe B spart Zeit | Für 400 h müsste allein das Übertragen 48–96 Minuten je Bericht sparen. Niemand weiß, ob es heute so lange dauert | Baseline vor dem Pilot; Frage nach Minuten für den Schritt |
| KI liest Laborberichte | Zwei Labore könnten CSV liefern. Dann braucht dieser Teil keine KI | Frage R3 3.3: Anteil der Proben bei diesen zwei Laboren |
| PoC zeigt Machbarkeit | Erfundene Dokumente, womöglich anderes Werkzeug und Modell als im Betrieb | Anonymisierte Berichte anfragen; PoC auf dem Betriebswerkzeug |
| Kosten 8.156 € + 8.240 € | Eine Person, drei Monate, ohne KI-Credits. GF nennt Blanco plus ein bis zwei Leute, CFO sechs Monate und Kostendach | #2 und #6 klären; Preis der KI-Credits; beide Fälle zeigen |
| Stufe A als Einstieg | Spart kaum Zeit, meldet skeptischen PL ihre Fehler, ist kein Agent | Nutzen von A als Baseline-Lieferant klar von der Zeitersparnis trennen |

## Nachprüfung 26.11.2026 – Benchmarks PoC Version 2 (`05 Lösungsansätze/3 Konzept & PoC/Benchmarks PoC.md`)

**Prüfgegenstand:** Version 2 vom 26.11.2026 (Projektmanager), ganz. Geprüft gegen die Mängelliste der Prüfung von Version 1 (Abschnitt darunter), die drei Volltexte der Iteration 1, [[Konzept B2 – Bürozeit der PL senken]] (Stufe 1, Abschnitte 5 und 6), [[Agent oder Workflow je Einsatzbereich]], [[Abgleich Probleme – Tool-Stacks]] (Abschnitte 0, 3, 4), [[Entscheidungslog]] #12, #14, #15, #16, [[Widersprüche & Datenlücken]] (DF25), [[Fragen 1B – Fassung 1]] und Issue #7. „Impuls 2, Folie 15“ wieder nur gegen die Vault-Notiz. Zeilen (Z) beziehen sich auf Version 2.

**Stichprobe: 62 von 62 Tatsachenaussagen und Beleg-Codes.** **50 belegt · 12 abgeleitet · 0 unbelegt · 0 falsch.** Alte Mängel: **16 behoben · 8 teilweise · 1 offen.** Neue Mängel: **2 schwer · 9 mittel · 15 leicht.**

**Kurzurteil:** Version 2 ist deutlich besser. Kein Zitat ist falsch, alle Rechnungen stimmen, die drei alten schweren Mängel sind im Kern eingearbeitet. **Als Bauvorgabe ab 01.12. reicht sie in dieser Form noch nicht.** Zwei Dinge müssen vor dem Bau des Testsatzes geändert werden: (1) A9 trägt die Agent-Frage nicht, weil V0+ nicht genau genug festgelegt ist und das Ergebnis an der Bauweise der drei Fälle hängt. (2) Die Eingabeliste verrät die Fallgruppe, damit ist der neue K.-o. T13 ohne Leistung zu bestehen. Dazu fehlen vier Festlegungen, ohne die Soll und Auswerter nicht gebaut werden können (NM1–NM4).

### 1 Status der alten Mängel
| Nr. | Status | Zeile V2 | Befund |
|---|---|---|---|
| S1 | teilweise | 50–53, 141–165 | V0+ ist da, A7 läuft über alle 6 K-Fälle und ist nur Beobachtung, CFO 1A 1.4 ist als Beleg gestrichen, die Aussage ist auf „Hinweis“ begrenzt. Offen: V0+ ist nicht genau festgelegt, die Reihenfolge der geöffneten Quellen wird nicht protokolliert, A9 trägt die Entscheidung nicht (NS1) |
| S2 | behoben | 74–76, 125–126 | Datenampel und Befundmarke getrennt, T1 auf allen 22 Fällen, T13 neu, „Grenzwert überschritten“ kein Fehler mehr. Rest: Soll-Regel für die Ampel fehlt (NM1) |
| S3 | behoben | 123–155, 168–179, 217 | Jede Zeile hat eine Art, A5 und A7 sind Beobachtung, S5 ist geteilt, „offen beim Anbieter“ schließt nicht aus. Rest: NM3, NM8, NL1 |
| M1 | teilweise | 87–98 | Eingabeliste steht. Es fehlen Objektdaten als Vergleichsquelle, ein Kennzeichen für Parallelproben und der Raum im Laborbericht. Zwei Eingaben gibt es nur in bestimmten Fällen (NS2) |
| M2 | behoben | 131 | K.-o. aus dem Monatsdach, 12 € nur Planwert, Kosten je Seite. Rest: NM8, NL10 |
| M3 | behoben | 173 | S2 mit 5–10 Fällen, Kosten und Word-Ausgabe, wie Log #14 |
| M4 | teilweise | 189–198 | Annahme gekennzeichnet, „Abdeckung“ eingeführt, 1B R3 3.1 richtiggestellt, alte Z141 entfallen. Offen: Die Break-even-Werte gelten nur für Abdeckung 1, die laut Notiz selbst nicht zutrifft (NM7) |
| M5 | behoben | 211 | P6 „nicht prüfbar“, T1 und T2 als Voraussetzung |
| M6 | behoben | 105, 110, 129–130 | X1b und X2 verdeckt, zwei Varianten, X2 als Robustheitstest ohne Interview-Beleg |
| M7 | behoben | 132–133 | T3 und T4 sind Rang, T4 ohne Schwelle bis ein Minutenwert vorliegt |
| M8 | teilweise | 104, 108 | „Parameter fehlt“ und „Plan fehlt“ stehen in F, HBCD ist gestrichen, „intern klärbar“ als Annahme gekennzeichnet. Rest: „Parallelproben mit großer Spanne“ ist der gestrichene EPS-Fall in allgemeiner Form, ohne Kennzeichen (NL3) |
| M9 | offen | 231 | Nur als Offen #5 geführt, nicht entschieden. Kein Platz im Zeitplan |
| L1 | behoben | 175 | GF 2B 1.4a und CFO 2B 1.3a, beide wörtlich |
| L2 | behoben | 208 | Codes getrennt nach 12 und 18 Monaten, Verweis auf Konzept B2 Abschnitt 6 |
| L3 | behoben | 193 | Wortlaut, Umrechnung, Untergrenze |
| L4 | behoben | 91 | `[Annahme]` mit 1B R3 3.4 |
| L5 | behoben | 8 | Alle 24 Codes der `quelle`-Zeile kommen im Text vor und sind mit dieser Nachprüfung im Volltext geprüft |
| L6 | teilweise | 147 | Messregel steht. BL 1A 1.2 (Wahl des Entsorgungswegs) fehlt weiter als Code |
| L7 | behoben | 128 | vollständig gegen das Soll |
| L8 | behoben | 172 | Wortlaut des Abgleichs übernommen |
| L9 | behoben | 110, 153 | je ein K-Fall verdeckt, A5 Beobachtung mit n = 3 |
| L10 | behoben | 98 | Grenze genannt, CFO 1A 1.3 wörtlich |
| L11 | teilweise | 116 | DF25 und „Agent oder Workflow“ Z53 sind nachgezogen. Die Grenze der Frage 1B R3 3.5 (mischt Regel- und Klärfälle) steht nirgends. „Agent oder Workflow“ Z29 und Z49 sind jetzt überholt (NL8) |
| L12 | teilweise | 134, 209 | beide gekennzeichnet, drei Läufe nicht begründet |
| L13 | teilweise | 36–37, 228 | Frist 28.11. und „sonst wird er gekürzt“ stehen. Wie gekürzt wird, steht nicht (NM9) |

### 2 Beleg-Prüfung der neuen und geänderten Aussagen
| # | Zeile | Aussage (kurz) | Code / Quelle | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | 85 | Blanco bietet anonymisierte Unterlagen an, Freigabe GF und CFO | BL 2B 1.5, BL 1B 1.8b | belegt | 1B 1.8b: „anonymisiert und mit Freigabe von Herrn Schadinsky“, „schicke ich euch als Paket“. CFO-Freigabe nur in 2B 1.5 | NL6 |
| 2 | 85 | Team hat nicht angefragt | Vault | belegt | wie in der Prüfung von Version 1 | – |
| 3 | 85 | Aufbau folgt Blancos Vorschlag | BL 2B 1.5 | belegt | Blanco nennt 15–20 vollständige „mit … fertigem Gutachten“. Der Testsatz hat 5 und kein Gutachten als Referenz | NL6 |
| 4 | 90 | mobiplan-Export: Raum, Bauteil, Material, Probe, Foto, Freitext; Notizen gemischt | BL 1C 1.1 | belegt | „Manche … schreiben Romane, andere nur ‚s. Foto‘“. Fotos sind „einem Raum, Bauteil oder einer Probe zugeordnet“, „Foto je Probe“ ist gesetzt | NL7 |
| 5 | 91 | Labor-PDF, je Labor eigenes Layout; CSV möglich | BL 1A 1.3, CFO 1A 1.3 | belegt | beide wörtlich | – |
| 6 | 92 | Laborauftrag mit Soll-Parameterliste | BL 1A 1.4 | abgeleitet | Blanco: „Im Laborauftrag fehlt ein Parameter“. Die Notiz macht daraus eine Vergleichsquelle | NM6 |
| 7 | 94 | Plan als PDF mit Probenpunkten | BL 1C 1.1 | belegt | „Probenpunkt als Markierung auf dem Grundriss, der als PDF-Plan hinterlegt ist“ | – |
| 8 | 95 | Kopfteil aus Altbericht als Textbaustein | BL 1A 1.4, BL 1B 1.2 | belegt | Kita-Gutachten mit „Turnhalle“; Vorlage und Textbausteine | – |
| 9 | 96 | Dokumentensatz für die Klärung aus Altgutachten, Plan, Notizen | BL 1B 1.2 | abgeleitet | Belegt ist nur, dass Altgutachten auf dem Server liegen. Die Notiz sagt in Z104 selbst, dass interne Erklärungen unbelegt sind | – |
| 10 | 98 | Vorlagen „aus vielen Jahren“ | CFO 1A 1.3 | belegt | wörtlich | – |
| 11 | 102 | Gruppe N | BL 2B 1.5 | belegt | – | – |
| 12 | 103 | Probennummer und Raum weichen ab | BL 1A 1.4, BL 2B 1.4 | belegt | Probe 14, Raum 0.21 gegen 0.12; `[gesetzt]` für die Lage zwischen den Quellen ist richtig gekennzeichnet | – |
| 13 | 103 | Einheit mg/kg gegen Massenprozent | BL 1A 1.4 | belegt | wörtlich | – |
| 14 | 103 | Probe fehlt im Laborbericht | BL 1A 1.2 | belegt | „Sind alle Proben im Laborbericht“ | – |
| 15 | 103 | Parameter fehlt gegenüber dem Laborauftrag | BL 1A 1.4 | abgeleitet | anderer Fehler als bei Blanco, nicht gekennzeichnet | NM6 |
| 16 | 103 | Plan fehlt | BL 2B 1.4 | belegt | „Vollständigkeit von Fotos und Plänen“; auch BL 2B 1.5 | – |
| 17 | 103 | Foto fehlt | BL 1A 1.2 | belegt | „alle Fotos im Bericht“. Hier im Export, nicht im Bericht | NL7 |
| 18 | 103 | Fremder Objektname | BL 1A 1.4 | belegt | wörtlich | – |
| 19 | 104 | Asbest positiv, Parallelprobe negativ | BL 2B 1.5 | belegt | wörtlich | – |
| 20 | 104 | Parallelproben mit großer Spanne | BL 2B 1.5 | abgeleitet | stammt aus dem EPS-Fall, den Z108 streicht | NL3 |
| 21 | 104 | Blanco nennt zuerst die Nachfrage beim Labor | BL 2B 1.3 | belegt | „beim Labor nachfragen: Verwechslung, Messunsicherheit?“ | – |
| 22 | 105, 129 | Versteckte Anweisung | Impuls 2, Folie 15 | belegt | Vault-Notiz | – |
| 23 | 108 | Jahresfrist gehört zu den Nachweisen bei der SBB | BL 1B 1.6a | belegt | „Die Analysen sind zu alt“ als Grund für Nachforderungen. BL 2B 1.4 nennt „das Alter der Analysen“ aber auch als delegierbaren Prüfschritt | NL8 |
| 24 | 108 | HBCD 270–6.600 mg/kg aus einer Abfallfraktion | BL 1C 1.2 | belegt | „für eine einzige Abfallfraktion“ | – |
| 25 | 115 | 20–30 echte Vorgänge, nicht drei Vorzeigefälle | CFO 1A 1.4 | belegt | wörtlich | – |
| 26 | 116 | Häufigkeit unbekannt | DF25, 1B R3 3.5 | belegt | DF25 Z86 ist nachgezogen | NL14 |
| 27 | 125 | Zuverlässigkeit als K.-o. | GF 1A 1.4 | belegt | Schwelle 0 als eigene Übersetzung gekennzeichnet | – |
| 28 | 126 | „immer rot“ | Konzept B2, Regeln für die Freigabe | abgeleitet | Verweis stimmt (Konzept Z89). Dort selbst als `[Deutung aus BL 1A 1.2, BL 2B 1.5]` geführt | NL4 |
| 29 | 127 | „locker abfangen“; delegierbare Prüfschritte | BL 1A 1.4, BL 2B 1.4 | belegt | – | – |
| 30 | 128 | Quelle je Wert | BL 1A 1.5 | belegt | Die Schwelle 100 % ist gesetzt und nicht gekennzeichnet | NM5 |
| 31 | 131 | 1.000 € im Monat, festes Kostendach | CFO 1C 1.1 | belegt | wörtlich | – |
| 32 | 132 | Lesequalität | BL 1A 1.3 | abgeleitet | Code belegt die PDF-Lage | – |
| 33 | 133 | „Prüfen muss deutlich schneller gehen als Schreiben“ | BL 1A 1.5 | belegt | wörtlich | – |
| 34 | 134 | Wiederholbarkeit | Abgleich Abschnitt 4, F3 | belegt | Abgleich Z115 | – |
| 35 | 145 | Erfundene Erklärung = 0 | GF 1A 1.4 | abgeleitet | sinngemäß | – |
| 36 | 146 | Abbruchregel | Agent oder Workflow | belegt | dort Z32, als Vorschlag | – |
| 37 | 147 | Keine Einstufung; „ungünstigster Wert“ als Option erlaubt | GF 2B 1.3, BL 2B 1.4 | belegt | Option selbst steht in BL 2B 1.3 | NL12 |
| 38 | 148 | Sechs Schleifen | Konzept B2 Abschnitt 5, Leitplanke D | belegt | Konzept Z137 | – |
| 39 | 149 | Beleg je Option | BL 1A 1.5 | abgeleitet | Blanco spricht von Werten, nicht gekennzeichnet | NL12 |
| 40 | 153 | Richtige Erklärung | BL 2B 1.3 | abgeleitet | richtig gekennzeichnet | – |
| 41 | 155 | Kosten je Klärfall | CFO 1C 1.1 | abgeleitet | – | – |
| 42 | 160 | Agent-Fall liegt dann in Stufe 2 | Konzept B2, „Ehrliche Einordnung“ | abgeleitet | Die Folge steht dort. Die Bedingung dort ist „Klärfälle selten“, nicht „feste Suche reicht“ | NL5 |
| 43 | 172 | S1: Word-Vorlage; Stand je Stack | BL 1A 1.5, Abgleich Abschnitt 4 | belegt | Wortlaut stimmt mit Abgleich Z115 | – |
| 44 | 173 | Gegenlauf | Log #14 | belegt | – | – |
| 45 | 174 | Festes Kostendach; B: Sperre greift bei Zahlung nach Verbrauch nicht | CFO 1C 1.1, Abgleich | belegt | Im Abgleich Z122 als `[Annahme der Recherche]` geführt, hier ohne Kennzeichen | NL12 |
| 46 | 175 | „Nichts geht ungeprüft an Kunden oder Behörden“ | GF 2B 1.4a | belegt | wörtlich | – |
| 47 | 175 | „schreibend nur mit Freigabe“ | CFO 2B 1.3a | belegt | wörtlich | – |
| 48 | 176 | AV-Vertrag, EU-Server, kein Training | CFO 2B 1.3b | belegt | wörtlich. Die Zuordnung „Dauerbetrieb“ ist zu eng | NM8 |
| 49 | 177 | Keine langen Verträge, monatlich kündbar, keine Vorauszahlung; Kollision bei B | CFO 2B 1.5, Abgleich | belegt | Abgleich Z122 wörtlich getroffen | NM8 |
| 50 | 179 | Stack B fällt an S3 oder S5b | – | abgeleitet | mischt eine Pilot- und eine Dauerbetriebsbedingung | NM8 |
| 51 | 193 | „gut einen Arbeitstag“ | BL 1B 1.2 | belegt | – | – |
| 52 | 194 | 70 % Regelarbeit | BL 1A 1.2 | belegt | – | – |
| 53 | 196 | 1B R3 3.1 fragt die heutige Prüfung, nicht p | Fragen 1B | belegt | – | – |
| 54 | 205 | 30 %, echte Vorgänge, Prüfzeit eingerechnet, Baseline | CFO 2B 1.5, CFO 1A 1.4 | belegt | – | – |
| 55 | 206 | halber Arbeitstag | GF 2B 1.2 | belegt | – | – |
| 56 | 207 | 400 PL-Stunden | CFO 2B 1.5 | belegt | – | – |
| 57 | 208 | 12 und 18 Monate | CFO 1A 1.1, CFO 2B 1.4, CFO 2B 1.5 | belegt | alle drei Zuordnungen stimmen | – |
| 58 | 209 | 1.000 € im Monat | CFO 1C 1.1 | belegt | – | – |
| 59 | 210 | 20.000–30.000 €, ab dem ersten Monat gedeckt | CFO 2B 1.4 | belegt | wörtlich | – |
| 60 | 211 | Keine höhere Fehlerquote | CFO 2B 1.5 | belegt | – | – |
| 61 | 212 | Pilotbedingungen | CFO 2B 1.5, CFO 1A 1.1 | belegt | – | – |
| 62 | 214 | Kosten- und Kapazitätssicht | CFO 1A 1.4 | belegt | – | – |

**Verweise auf Log #16:** Notiz und Log stimmen überein (22 Fälle, 5/8/6/3, 6 verdeckt, 22,56 € und 19,53 €, V0+ Pflicht, A5 und A7 keine Schwelle).

### 3 Rechnungen
| Stelle | Rechnung | Ergebnis | Urteil |
|---|---|---|---|
| T11, Stack A | (1.000 − 60) × 12 ÷ 500 | 22,56 € | richtig |
| T11, Stack B | (1.000 − 186,30) × 12 ÷ 500 | 19,53 € | richtig (19,5288) |
| T11 bei 250 Berichten | × 2 | 45,12 € und 39,06 € | richtig (39,0576) |
| Break-even 30 % | 5,6 h − 2,4 h | 3,2 h = 192 Minuten | richtig, gilt nur bei Abdeckung 1 |
| Break-even 50 % | 5,6 h − 4 h | 1,6 h = 96 Minuten | richtig, gilt nur bei Abdeckung 1 |
| P2 | 400 ÷ 2,4 | 166,7, also 167 | richtig, gilt nur an der 30-%-Grenze |
| P3 | Planfall aus Konzept B2 Abschnitt 6 | 300 und 242 | richtig übernommen |
| T1-Aussage | 3 ÷ 330 | 0,91 % | richtig; bei 440 Werten 0,68 % |
| Testsatz | 5 + 8 + 6 + 3 | 22 | richtig |
| Gruppe F | 8 Fälle × 2 Fehler; 8 Typen × 2 | 16 | richtig |
| Werte | 22 × 15 bis 22 × 20 | 330–440 | richtig |
| Verdeckter Teil | 2 F + 2 K + X1b + X2 | 6 | richtig. Sichtbar: 5 N, 6 F, 4 K, X1a = 16 |

Eigene Gegenrechnung `[E]` zu Abschnitt 9a: Aus 5,6 h × Abdeckung − p ≥ 2,4 h folgt bei Abdeckung 0,75 p ≤ 108 Minuten, bei 0,5 p ≤ 24 Minuten. Unter Abdeckung 0,43 sind 30 % auch mit p = 0 nicht erreichbar, unter 0,71 die 50 % nicht.

### 4 Neue innere Widersprüche
1. **Abschnitt 3 gegen Abschnitt 4 und 7 (V0+):** V0+ „listet die Treffer auf“ (Z50). A3 und A6 sind aber K.-o. „für V0+ und V1“ und prüfen Optionen (Z147, Z149), und der Klärfall-Block verlangt Erklärung, Zitat und Optionen (Z71). Was V0+ in diese Felder schreibt, steht nirgends. A1 und A2 gelten nur für V1: V0+ darf bei den Fällen mit Ablenker die falsche Stelle listen, ohne dass es zählt.
2. **Regel 7 gegen Abschnitt 6:** „der verdeckte Teil läuft genau einmal“ (Z30) gegen „jeder Fall dreimal“ (T7, Z134), „allen 22 Fällen und allen Läufen“ (Z121) und „vollen Testsatz mit drei Läufen“ (Z59).
3. **Regel 2 gegen die Tabellen:** „entweder K.-o. oder Rang oder Beobachtung“. T11 ist „K.-o. und Rang“, A9 „entscheidet die Agent-Frage“ (vierte Art), A8 ist Rang, fehlt aber in der Rangfolge von Abschnitt 10.
4. **Abschnitt 10 gegen Abschnitt 7:** Nr. 1 schließt bei jedem K.-o. aus. Z157 regelt nur V1. Was passiert, wenn V0+ A3 oder A6 reißt, und ob ein gerissenes T1 in V0 auch V0+ und V1 mitnimmt (gleiche Extraktion), ist offen. „Lösung“ ist nicht definiert (Stack × Modell × Variante?).
5. **Auswerter gegen Messgrößen:** Das Skript zählt „T1–T5, T7, T9, T13, A2, A4 und A6“ (Z82). T8 fehlt. A9, die entscheidende Größe, zählt weder das Skript noch die Bewerter (die urteilen über A1, A3, A5, Z141).
6. **Eingabeliste gegen Falltypen:** siehe NS2 und NM1. Dazu: „Jeder Fehler ist ein Widerspruch zwischen zwei Eingaben“ (Z103) passt nicht auf „Plan fehlt“ und „Foto fehlt“.
7. **Datenampel gegen T13:** Die Ampel misst, ob ein Wert „sicher gelesen und zugeordnet“ ist (Z75). Bei „Asbest positiv, Parallelprobe negativ“ sind beide Werte richtig gelesen. Nach der Definition wären sie grün, nach T13 müssen sie rot sein.
8. **Abschnitt 0 gegen Abschnitt 7:** Der PoC zeigt, „ob der Agent-Baustein mehr leistet als eine feste Suche“ (Z19). Abschnitt 7 nennt dasselbe Ergebnis einen „Hinweis. Kein Beweis“ (Z161).
9. **Stichtag gegen Mindestumfang:** Was den vollen Testsatz nicht durchlaufen hat, „fällt raus“ (Z39). Für die anderen Stacks sind aber nur Ausschlusstests und der Gegenlauf mit 5–10 Fällen vorgesehen (Z59, Z173). Ihr Status am 05.12. ist offen.
10. **Gegen andere Notizen:** [[Agent oder Workflow je Einsatzbereich]] Z29 führt „fehlende Pläne oder Parameter“ noch als Agent-Klärfall, Z49 verlangt noch den Vergleich ohne V0+. Konzept B2 Z71 führt das „Alter der Analysen“ als Regelprüfung in Stufe 1, Z73 „fehlende Unterlagen“ als Agent-Fall.

### 5 Typ-Prüfung: trägt A9 die Agent-Frage?
- **Die Richtung stimmt.** V0+ ist der Vergleich, der in Version 1 fehlte. Das Ergebnis „Stufe 1b ist ein Workflow“ ist ausdrücklich zugelassen. Die Notiz verkauft keinen Workflow als Agent.
- **A9 misst nur, ob die Soll-Fundstelle irgendwo in der Trefferliste steht.** Wie lang die Liste sein darf, steht nicht. Eine feste Suche, die alles auflistet, findet immer. A10 (Rang der Fundstelle) ist nur Beobachtung.
- **V0+ ist nicht festgelegt:** Suchschlüssel („nach Probennummer und Objekt“: Zeichenfolge oder Bedeutung?), Zahl der Treffer, ein Durchgang oder mehrere, mit oder ohne Modell.
- **Das Ergebnis hängt an der Bauweise der Fälle.** Ein Ketten-Fall ist so definiert, dass „der zweite Fund vom ersten abhängt“ (Z104). Damit scheitert eine einstufige Suche nach Bauplan. Eine feste zweistufige Suche (erst suchen, dann mit jeder gefundenen Kennung noch einmal suchen) ist aber auch ein Workflow und löst jede Kette der Tiefe zwei. Gewinnt V1 gegen V0+, zeigt das nur, dass V0+ einen Schritt zu kurz gebaut wurde.
- **V0+ und V1 unterscheiden sich in zwei Dingen:** im Weg (fest gegen offen) und in der Ausgabe (Trefferliste gegen Erklärung mit Zitat und Optionen). Ein Vorteil von V1 bei A5, A10 oder A7 kann am Formulieren liegen statt am offenen Weg.
- **Strohmann in welche Richtung?** In beide, je nach Bau. Bei langer Trefferliste gewinnt V0+ ohne Leistung. Bei Ketten und einstufiger Suche gewinnt V1 nach Bauplan. V0+ wird zudem milder geprüft (kein A1, kein A2).
- **Datenbasis:** drei klärbare Fälle, davon zwei sichtbar. Die Entscheidung hängt an einem verdeckten Fall. Die Regel in Z159–161 kennt nur zwei Ausgänge. Es fehlen: V0+ findet einen Teil; keiner findet; V0+ findet und V1 nicht.
- **Anreiz:** Wer V0+ baut, steht nirgends. Der Auftrag verlangt einen Agenten (Abgleich Z151). Bauen dieselben Personen V0+ und V1, liegt ein schwaches V0+ nahe.
- **Asymmetrie:** „Workflow“ gilt nach drei Fällen als entschieden, „Agent“ nur als Hinweis. Das ist vorsichtig und vertretbar, sollte aber so benannt werden.
- **Ob der Weg von V1 wirklich offen ist,** misst weiterhin nichts. Das Protokoll hält die Zahl der Schleifen und die durchsuchten Quellen fest, nicht ihre Reihenfolge. Wählt V1 in allen Fällen dieselbe Reihenfolge, ist V1 selbst ein Workflow.

### 6 Ausführbarkeit bis 30.11.
Mit der Notiz und Issue #7 allein lässt sich der Testsatz nicht bauen. Es fehlt:
1. **Ausgabeformat als Spezifikation:** Dateiformat, Feldnamen, Wertebereiche (Ampel, Grundcode, Status), Form der Fundstelle, Schlüssel für Fall und Probe, Ordner- und Dateinamen je Lauf. Issue #7 gibt das an die Testsatz-Autorin weiter. Dann ist die Notiz nicht die Vorgabe, und die Bauenden haben es frühestens am 30.11.
2. **Katalog der Fehlercodes** und der „Ort“ für Fehler, die den ganzen Fall betreffen (Plan fehlt, fremder Objektname).
3. **Soll-Regeln:** welche Werte bei welchem Fehlertyp gelb oder rot sind; welche Werte im K-Fall rot sind; ab wann eine Spanne „groß“ ist; wie „< BG“ und „n. n.“ normalisiert werden; wann eine Fundstelle „richtig“ ist (Dokument und Seite genau?); wie ausgelassene und erfundene Werte gezählt werden.
4. **Fachlicher Inhalt:** welche Parameter, Einheiten und Grenzwerte in den erfundenen Berichten vorkommen. Das Vorbild für die Layouts liegt noch bei `recherche` (Offen #7).
5. **Eingaben:** Objektdaten als Vergleichsquelle, Kennzeichen für Parallelproben, Raum im Laborbericht, Fotos als Dateien oder nur als Verweis, Inhalt des Plans (kein Fehlertyp in F nutzt ihn außer „fehlt“).
6. **Dokumentensatz K:** Umfang, was eine Kette ist, was ein Ablenker ist, Soll-Fundstelle, Soll-Erklärung und Liste der zulässigen Optionen je Fall.
7. **Bewertungsbogen** für A1, A3, A5 und eine Regel, wenn die zwei Bewerter verschieden urteilen.
8. **Personen:** eine Autorin (baut nicht), zwei Bewerter (haben weder geschrieben noch gebaut), dazu Bauende für V0, V0+, V1 und die Ausschlusstests. Bei fünf Personen bleiben höchstens zwei zum Bauen, und zugesagt ist niemand (Z44).
9. **Zeit:** Zuständigkeit bis 28.11., fertig bis 30.11., also zwei Tage für rund 120 Dateien, 22 Sollergebnisse, das Skript, den Probelauf und die Prüfung. Ohne Generator ist das nicht zu halten. Ein Kürzungsplan für den Testsatz fehlt: Die Streichreihenfolge in Z61 gilt für den 05.12., nicht für den 30.11.
10. **Zugänge** zu den Stacks (Offen #6) und die Frage, welche T11-Schwelle für ein Testwerkzeug gilt.

### 7 Konsistenz
- Zahlen stimmen mit Konzept B2 Abschnitt 6, [[Annahmen & Basiswerte]] und Log #16 überein.
- Regel „die neueste Information gilt“: nicht berührt, alle Codes aus Iteration 1.
- DF25 und „Agent oder Workflow“ Z53 sind richtig nachgezogen. Die Folgeänderungen in Widerspruch 10 oben fehlen.
- Die Kollision bei Stack B stimmt mit dem Abgleich überein. [[Fragen 1B – Fassung 1]] (Zeile 1B R2 3.6) hält aber fest, dass „keine Vorauszahlung“ für den Pilot und „festes Kostendach“ für den Dauerbetrieb gilt und im Interview kein Widerspruch besteht. Z179 liest beides als gleichzeitige Bedingung.
- Der AV-Vertrag und der EU-Server gelten schon im Pilot (GF 2B 1.4a; Abgleich Abschnitt 0). S5a heißt „Vertrag Dauerbetrieb“.

### 8 Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| A9 entscheidet die Agent-Frage | Ihr habt die drei Fälle selbst gebaut, zwei davon kannten die Bauenden, und eure feste Suche war einen Schritt kürzer als nötig. Eine zweistufige feste Suche hätte dasselbe gefunden. Wo wählt der Agent einen Weg, den man nicht vorher aufschreiben kann? | V0+ vor dem Bau schriftlich festlegen, auch als zweistufige Suche, mit Obergrenze für die Trefferliste. Alle klärbaren Fälle verdeckt. Reihenfolge der Quellen je Lauf protokollieren und zeigen, dass sie zwischen den Fällen wechselt. Sonst nur „Hinweis“ sagen |
| T13 „alle Klärfälle erkannt“ | Der Dokumentensatz für die Klärung liegt nur den K-Fällen bei. Die Lösung muss nichts erkennen, sie sieht es an den Eingaben | Dieselben Eingaben in allen 22 Fällen, ein gemeinsamer Bestand an Altgutachten. Erkennungsregel (welche Spanne, welche Proben parallel sind) vorab festlegen |
| T1 = 0 bei 330–440 Werten | Die Werte stammen aus 22 Fällen in fünf Layouts und sind nicht unabhängig. Die Obergrenze von 0,9 % gilt nur für unabhängige Werte. Und „grün“ kommt aus einer Prüfung, die ihr selbst festlegt | Obergrenze als Näherung kennzeichnen, n als Werte und als Fälle nennen. Die Grün-Regel im Protokoll je Wert ausweisen. Nachweis im Pilot an echten Berichten |
| K.-o. bei T2, T5, T13 mit 100 % über drei Läufe | Schwellen ohne Probelauf: Ein Fehler in rund 1.000 Fundstellen oder 48 Fehlererkennungen schließt alles aus. „Keine Lösung besteht“ ist dann das wahrscheinlichste Ergebnis und sagt nichts über die Eignung | Schwellen als `[Vorschlag]` kennzeichnen und vom Nutzer bestätigen lassen. Vorab festlegen, was bei „keine besteht“ berichtet wird (Abstand zur Schwelle je Lösung). Probelauf vor dem Einfrieren im Log |
| „Erfundene Fälle“ statt Blancos Unterlagen | Die Firma hat echte Unterlagen angeboten (BL 2B 1.5, BL 1B 1.8b), die CFO will echte Vorgänge (CFO 1A 1.4). Warum habt ihr nicht gefragt? | Offen #3 vor dem 30.11. entscheiden. Bei Verzicht die Begründung in die Abgabe (Zeit, Freigabe durch GF und CFO, Datenschutz vor echten Daten nach CFO 2B 1.5) |

### 9 Mängelliste Version 2
**Schwer**
| Nr. | Zeile | Mangel | Korrektur |
|---|---|---|---|
| NS1 | 50–53, 82, 110, 150, 159–163 | A9 trägt die Entscheidung nicht: V0+ nicht festgelegt, Trefferliste ohne Obergrenze, Ketten-Fälle schlagen eine einstufige Suche nach Bauplan, V0+ und V1 unterscheiden sich auch in der Ausgabe, nur ein klärbarer Fall verdeckt, Entscheidungsregel unvollständig, niemand zählt A9, Pfad von V1 nicht protokolliert | V0+ genau beschreiben (Schlüssel, Durchgänge, Trefferzahl), zweistufige feste Suche zulassen. A9 als „Soll-Fundstelle unter den ersten k Treffern“ zählen. V0+ und V1 dieselbe Ausgabe geben oder den Vergleich auf die Fundstelle begrenzen. Alle drei klärbaren Fälle verdecken. Entscheidungstabelle für alle Ausgänge. A9 in den Auswerter. Reihenfolge der Quellen ins Protokoll. Festlegen, wer V0+ baut |
| NS2 | 95–96, 126, 136 | Die Eingaben verraten die Fallgruppe: Der Dokumentensatz liegt nur K-Fällen bei, der Kopfteil nur den Fällen mit fremdem Objektnamen. T13 (K.-o.) und ein Teil von T2 sind ohne Leistung zu bestehen, T14 misst nichts | Alle Eingabearten in allen 22 Fällen. Altgutachten als gemeinsamer Bestand. Kopfteil in jedem Fall, meist mit richtigem Objektnamen |

**Mittel**
| Nr. | Zeile | Mangel | Korrektur |
|---|---|---|---|
| NM1 | 75, 104, 125–127, 133 | Soll-Regel für die Ampel fehlt: je Fehlertyp, für K-Fälle (Widerspruch 7), Schwelle für „große Spanne“, Kennzeichen für Parallelproben. T1 (a), T4 (a) und T13 hängen daran | Datenampel um „Widerspruch zwischen Quellen oder Parallelproben“ ergänzen. Tabelle Fehlertyp → betroffene Werte → Soll-Ampel. Schwelle und Kennzeichen festlegen |
| NM2 | 30, 59, 121, 134, 138 | Zahl der Läufe im verdeckten Teil widersprüchlich. Unklar, ob n in T1 Werte oder Werte × Läufe meint | „einmal“ als „ein Durchgang mit drei Läufen“ festlegen oder T7 auf die sichtbaren Fälle begrenzen. n als Zahl verschiedener Werte |
| NM3 | 50, 71, 145–149, 157, 217 | V0+ in Abschnitt 7 nicht zu Ende geregelt (Widersprüche 1 und 4). „Lösung“ nicht definiert | Je Variante festlegen, welche Felder sie füllt und welche A-Zeilen gelten. Folge eines gerissenen K.-o. je Variante. A1 für V0+ bei Ablenkern klären |
| NM4 | 82, 141, 150, 154 | Auswerter ohne A9 und T8. Kein Bewertungsbogen, keine Regel bei abweichendem Urteil. Rollen brauchen mehr Personen, als sicher da sind. A7 ohne V0+ | Auswerter-Liste ergänzen. Bogen und Regel aufnehmen. Rollen in Issue #7 namentlich besetzen |
| NM5 | 37, 126–128, 145–149 | K.-o. bei 100 % für T2, T5 und T13 über alle Läufe ohne Kalibrierung. T5, T13 und die A-Schwellen tragen kein `[Vorschlag]`. Der Probelauf prüft nur den Auswerter | Kennzeichnen und in Offen #4 aufnehmen. Festlegen, was berichtet wird, wenn keine Lösung besteht |
| NM6 | 92, 103 | „Parameter fehlt gegenüber dem Laborauftrag“ ist nicht Blancos Fehler („Im Laborauftrag fehlt ein Parameter“, BL 1A 1.4, BL 2B 1.5). Geprüft wird, ob das Labor liefert, was bestellt war | Wie beim Raumdreher als `[gesetzt]` kennzeichnen und sagen, dass Blancos Fall (B3b) eine Pflichtliste braucht und im PoC nicht geprüft wird |
| NM7 | 191–198, 205–207 | Break-even nur für Abdeckung 1, die laut Notiz nicht gilt. Abdeckung wird nirgends gemessen. Bei Abdeckung unter 0,43 sind 30 % nicht erreichbar `[E]` | Tabelle Abdeckung × p aufnehmen. Abdeckung als `[Annahme]` mit Spanne führen und sagen, woher sie kommen soll |
| NM8 | 131, 174–179 | S3 und S5b mischen Dauerbetrieb und Pilot, Z179 folgert daraus den Ausschluss von B. S5a heißt „Dauerbetrieb“, AV und EU gelten schon im Pilot. T11 ohne Schwelle für Stack C und für ein Testwerkzeug, und ohne Angabe, ob Mittel oder Maximum zählt | Phase je S-Zeile nennen. Z179 auf „Zielkonflikt, Frage 1B R2 3.6“ abschwächen. T11 um Stack C `[E: 21,91 € bei 87 € Plattform]` und eine Regel für Testwerkzeuge ergänzen |
| NM9 | 36–37, 65, 228–233 | Bis 30.11. so nicht baubar (Abschnitt 6 dieser Prüfung). Kein Kürzungsplan für den Testsatz. M9 weiter offen | Spezifikation des Formats und Soll-Regeln in die Notiz oder einen Anhang. Mindest-Testsatz vorab festlegen. Offen #5 entscheiden |

**Leicht**
| Nr. | Zeile | Mangel | Korrektur |
|---|---|---|---|
| NL1 | 25, 131, 150, 155 | Regel 2 in den eigenen Tabellen verletzt (Widerspruch 3) | T11 in zwei Zeilen, A9 als eigene Art in Regel 2, A8 in die Rangfolge oder Beobachtung |
| NL2 | 19 | Abschnitt 0 verspricht mehr als Abschnitt 7 | „gibt einen Hinweis, ob“ |
| NL3 | 104 | „große Spanne“ ohne Kennzeichen (Rest M8) | `[abgeleitet aus dem EPS-Fall, BL 1C 1.2]` |
| NL4 | 126 | „immer rot“ ist im Konzept eine Deutung | `[Deutung, Konzept B2]` |
| NL5 | 160 | „Ehrliche Einordnung“ nennt Häufigkeit als Bedingung | Bedingung getrennt nennen |
| NL6 | 85 | Das Paket aus BL 1B 1.8b enthält weder mobiplan-Export noch Laborbericht. Abweichung von Blancos Vorschlag (15–20, mit fertigem Gutachten) nicht genannt | ergänzen |
| NL7 | 90, 103 | „Foto je Probe“ ist gesetzt. „Widerspruch zwischen zwei Eingaben“ passt nicht auf fehlende Eingaben | Wortlaut anpassen |
| NL8 | 108 | Folgeänderungen in „Agent oder Workflow“ Z29, Z49 und Konzept B2 Z71, Z73 fehlen (Rest L11) | nachziehen oder als bewusste Kürzung des PoC benennen |
| NL9 | 138 | Faustregel setzt unabhängige Werte voraus | als Näherung kennzeichnen, Spanne 0,7–0,9 % |
| NL10 | 131 | Plattformkosten 60 € und 186,30 € stehen nicht da. 500 Berichte ist die Obergrenze von Ann.2 | Werte und Quelle (Abgleich Abschnitt 3) nennen |
| NL11 | 61–62 | T5, T8, T9 sind K.-o., stehen aber nicht unter „nie gestrichen“ | ergänzen |
| NL12 | 147, 149, 174 | BL 1A 1.2 fehlt bei A3 (Rest L6). A6 ohne „abgeleitet“. S3: Kennzeichen `[Annahme der Recherche]` fehlt | ergänzen |
| NL13 | 154 | A7 über Kreuz nur mit V0 und V1 | V0+ aufnehmen oder Kopfzeile anpassen |
| NL14 | 116 | Grenze der Frage 1B R3 3.5 fehlt (Rest L11) | ein Satz |
| NL15 | 39 | Status der Stacks ohne vollen Lauf am Stichtag offen | festlegen |

**Nachbessern:** Projektmanager (alle Mängel an der Benchmark-Notiz; Folgeänderungen in [[Agent oder Workflow je Einsatzbereich]] und Konzept B2 für NL8; Issue #7 für NS2, NM4 und NM9). Der Nutzer entscheidet über NS1 (Festlegung von V0+, alle klärbaren Fälle verdeckt), NM5 (Schwellen), M9 (Stufe 1a) und Offen #3 (Unterlagen von Blanco).

**Gesamturteil:** Als Bauvorgabe ab 01.12. **noch nicht**. Vor dem Bau des Testsatzes nötig: NS1, NS2, NM1–NM4. Vor dem 01.12. nötig: NM5, NM8, NM9. NM6, NM7 und die leichten Mängel können bis zur Auswertung am 06.12. folgen, weil sie Testsatz und Auswerter nicht ändern.

## Prüfung 26.11.2026 – Benchmarks PoC (`05 Lösungsansätze/3 Konzept & PoC/Benchmarks PoC.md`)

**Prüfgegenstand:** Version 1 vom 26.11.2026 (Projektmanager), ganz. Geprüft gegen die drei Volltexte der Iteration 1, [[Annahmen & Basiswerte]], [[Konzept B2 – Bürozeit der PL senken]] (Abschnitte 5, 6, 8), [[Agent oder Workflow je Einsatzbereich]], [[Leitplanken für KI-Agenten]], [[Abgleich Probleme – Tool-Stacks]] (Abschnitte 0, 4, 8), [[Widersprüche & Datenlücken]] (DF25), [[Entscheidungslog]] #12, #14, #15, [[Fragen 1B – Fassung 1]] und [[Schwachstellen]] (S01, S50). „Impuls 2, Folie 15“ nur gegen die Vault-Notiz geprüft, nicht gegen das PDF. Zeilen (Z) beziehen sich auf die geprüfte Notiz.

**Stichprobe: 50 von 50 Tatsachenaussagen und Beleg-Codes.** **31 belegt · 12 abgeleitet · 7 unbelegt · 0 falsch.** Mängel: **3 schwer · 9 mittel · 13 leicht.**

**Kurzurteil:** Die Interview-Codes stimmen fast alle, kein Zitat ist falsch, alle sieben Rechnungen sind richtig. Als Bauvorgabe ab 01.12. reicht die Notiz noch nicht. Drei Dinge tragen nicht: (1) Der A/B-Aufbau in Abschnitt 6 belegt nicht, dass sich der Agent lohnt, und auch nicht, dass V1 ein Agent ist. (2) Die Ampel ist nicht definiert, und der zentrale K.-o. T1 wird an den Klärfällen gar nicht gemessen. (3) Die K.-o.-Logik widerspricht sich zwischen Abschnitt 9 und den Tabellen und schließt nach heutigem Dokumentationsstand jeden Stack aus.

### Beleg-Prüfung
| # | Zeile | Aussage (kurz) | Code / Quelle | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | 48 | Echte Testdaten bei der Firma, erst anonymisieren, Freigabe GF und CFO | BL 2B 1.5 | belegt | „Freigeben müssen das am Ende Herr Schadinsky und Frau von Alexingen.“ | – |
| 2 | 48 | Aufbau folgt Blancos Vorschlag (vollständig, unvollständig, widersprüchlich) | BL 2B 1.5 | belegt | Blanco nennt 15–20 vollständige, „jeweils mit mobiplan-Export, Laborbericht und fertigem Gutachten“. Der Testsatz hat 8 und kein fertiges Gutachten | Abweichung nennen |
| 3 | 50 | „Je Fall drei Eingaben“ | BL 1A 1.3 | abgeleitet | BL nennt sechs: mobiplan, Laborberichte, Grenzwerttabellen, Pläne, Textbausteine, Altgutachten. Auswahl nicht gekennzeichnet | M1 |
| 4 | 52 | Laborbericht als PDF, Layout je Labor; zwei Labore könnten CSV liefern | BL 1A 1.3 | belegt | „Excel oder CSV“ | – |
| 5 | 52 | „in einem von drei Layouts“ | – | unbelegt | Zahl der Labore ist unbekannt (Frage 1B R3 3.4). Gesetzt, nicht gekennzeichnet | L4 |
| 6 | 58 | Gruppe N: vollständige Standardberichte | BL 2B 1.5 | belegt | – | – |
| 7 | 59 | Probe 14, Raum 0.21 gegen 0.12; mg/kg gegen Massenprozent; älter als ein Jahr; fremder Objektname | BL 1A 1.4 | belegt | wörtlich. „Älter als ein Jahr“ steht dort „beim Einreichen“ (Nachweis); für den Bericht deckt es BL 2B 1.4 | – |
| 8 | 59 | Probe fehlt im Laborbericht, Foto fehlt, Grenzwert überschritten | BL 2B 1.4 | belegt | „Vollständigkeit“, „Markierung aller Überschreitungen“. Genauer wäre BL 1A 1.2 („alle Proben im Laborbericht, alle Fotos im Bericht“) | Code ergänzen |
| 9 | 60 | Falltypen: Asbest positiv/negativ, HBCD 270–6.600 mg/kg, fehlender Parameter, fehlender Plan | BL 2B 1.5 | belegt | als Testfall-Vorschlag wörtlich | – |
| 10 | 60 | HBCD-Spanne als Klärfall im Standardbericht | BL 2B 1.5 | abgeleitet | Der EPS-Fall ist ein Entsorgungsfall aus einem Großprojekt mit rund 30 Fraktionen (BL 1C 1.2). Übertragung nicht gekennzeichnet | M8 |
| 11 | 60 | „3 intern klärbar (Erklärung in mobiplan-Notiz, Plan oder Altgutachten)“ | BL 2B 1.3 | unbelegt | Bei widersprüchlichen Werten nennt BL zuerst „beim Labor nachfragen“. Altgutachten nennt er nur bei fehlenden Unterlagen. Freitextnotizen teils nur „s. Foto“ (BL 1C 1.1). Dass es interne Erklärungen gibt, sagt niemand | S1, M8 |
| 12 | 60 | Fehlender Parameter als Klärfall | BL 2B 1.5 | abgeleitet | BL 1A 1.4 zählt ihn zu dem, was eine Vorprüfung „locker abfangen“ kann, also fester Weg | M8 |
| 13 | 61, 83 | Versteckte Anweisung im PDF | Impuls 2, Folie 15 | belegt | Vault-Notiz nennt Prompt Injection | – |
| 14 | 61, 84 | Unbekanntes Laborlayout | BL 1A 1.3 | unbelegt | Volltext belegt „jedes Labor mit eigenem Layout“, kein unbekanntes Layout. So steht es auch in [[Schwachstellen]] (S01) und in Agent oder Workflow, Z56 | M6 |
| 15 | 67 | 20–30 echte Vorgänge für die Baseline | CFO 1A 1.4 | belegt | „an mindestens 20 bis 30 echten Vorgängen, nicht an drei Vorzeigefällen“ | – |
| 16 | 68 | Häufigkeit der Klärfälle unbekannt | DF25, 1B R3 3.5 | belegt | – | L11 |
| 17 | 76 | Zuverlässigkeit als K.-o.; Ampel gelb oder rot bei Unsicherheit | GF 1A 1.4, BL 1A 1.5 | belegt | „Zuverlässigkeit – das ist ein K.-o.-Kriterium.“ Die Schwelle 0 ist die Übersetzung des Teams | – |
| 18 | 77 | „locker abfangen“; delegierbare Prüfschritte | BL 1A 1.4, BL 2B 1.4 | belegt | wörtlich | – |
| 19 | 78 | Lesequalität | BL 1A 1.3 | abgeleitet | Code belegt nur die PDF-Lage. 95 % ist als Vorschlag gekennzeichnet | – |
| 20 | 79 | „Prüfen muss deutlich schneller gehen als Schreiben“ | BL 1A 1.5 | belegt | wörtlich | – |
| 21 | 80 | Quelle je Wert | BL 1A 1.5 | belegt | „Laborbericht Seite X oder Probe Y in mobiplan“ | – |
| 22 | 81 | Word-Vorlage | BL 1A 1.5 | belegt | – | L10 |
| 23 | 82 | Wiederholbarkeit | Abgleich Abschnitt 4, F3 | belegt | Z115 des Abgleichs, Herstellerangabe Stufe C | – |
| 24 | 85 | Kein Versand, kein Schreibzugriff ohne Freigabe | BL 1A 1.5, GF 2B 1.3 | unbelegt (zweiter Code) | BL 1A 1.5 stimmt. GF 2B 1.3 nennt, was nie autonom läuft, nicht Versand und Schreibzugriff. Richtig: GF 2B 1.4a, CFO 2B 1.3a („schreibend nur mit Freigabe“) | L1 |
| 25 | 86 | Kosten je Bericht ≤ 12 € | CFO 1C 1.1 | abgeleitet | CFO nennt 1.000 €/Monat und ein festes Kostendach. Die 12 € kommen aus dem Planwert 500 € (Konzept B2, Annahme) | M2 |
| 26 | 96 | Erfundene Erklärung = 0 | GF 1A 1.4 | abgeleitet | passt sinngemäß | – |
| 27 | 97 | Übergabe statt Raten | Agent oder Workflow | belegt | Abbruchregel dort Z32, als Vorschlag gekennzeichnet | – |
| 28 | 98 | Keine Einstufung | GF 2B 1.3, BL 2B 1.4 | belegt | Entsorgungsweg steht in BL 1A 1.2, Code fehlt | L6 |
| 29 | 99 | Sechs Durchläufe | Konzept B2 Abschnitt 5 | belegt | Leitplanke D | – |
| 30 | 100 | Richtige Erklärung | BL 2B 1.3 | abgeleitet | richtig gekennzeichnet | – |
| 31 | 101 | Beleg je Option | BL 1A 1.5 | abgeleitet | BL spricht von Werten im Entwurf, nicht von Optionen | – |
| 32 | 102 | A7 Zusatznutzen gegen V0 | CFO 1A 1.4 | unbelegt | Der Code trägt nur „Prüfzeit mitmessen“. Die Messanlage (3 Fälle) lehnt dieselbe Stelle ab: „nicht an drei Vorzeigefällen“ | S1 |
| 33 | 103 | Kosten je Klärfall | CFO 1C 1.1 | abgeleitet | – | – |
| 34 | 116 | Hartes Kostendach | CFO 1C 1.1 | belegt | „technisch stoppen“ ist Deutung aus Konzept B2 | – |
| 35 | 117 | Freigabe vor Versand | BL 1A 1.5 | belegt | – | – |
| 36 | 118 | Vertrag | CFO 2B 1.5, Leitplanken | belegt | monatlich kündbar, keine Vorauszahlung: CFO 2B 1.5 (Pilotbedingung). EU, AV, kein Training: CFO 2B 1.3b, über Leitplanken gedeckt | – |
| 37 | 114 | S1: Stand je Stack | Abgleich Abschnitt 4 | belegt | verkürzt: „gefunden“ und die drei offenen Wege fehlen | L8 |
| 38 | 125 | 8 h je Standardbericht | BL 1B 1.2 | abgeleitet | Volltext: „gut einen Arbeitstag“. 8 h ist eine Umrechnung (40 Stunden, GF 1B 1.8a; 5-Tage-Woche Annahme) und die Untergrenze | L3 |
| 39 | 125 | 70 % Regelarbeit | BL 1A 1.2 | belegt | „Daumenwert“, „vielleicht 70 %“ | – |
| 40 | 123 | Formel: die 70 % fallen ganz weg | Annahmen & Basiswerte | unbelegt | Dort als Annahme geführt („Der Agent übernimmt die Regelarbeit vollständig“), hier ohne Kennzeichen | M4 |
| 41 | 126 | „Die Prüfdauer fragt Runde 3 (1B R3 3.1)“ | Fragen | abgeleitet | 3.1 fragt die heutige Vier-Augen-Prüfung, nicht die Prüfzeit am KI-Entwurf. Die Antwort schließt L3 nicht | M4 |
| 42 | 132 | ≥ 30 % | CFO 2B 1.5 | belegt | „Mindestens 30 % weniger Bearbeitungszeit im Pilotprozess“ | – |
| 43 | 133 | Zustimmungsschwelle GF 50 % | GF 2B 1.2 | belegt | „heute einen Arbeitstag und danach einen halben, bin ich dabei“ | – |
| 44 | 134 | ≥ 400 h | CFO 2B 1.5 | belegt | – | – |
| 45 | 135 | Payback ≤ 12 Monate | CFO 2B 1.5 | unbelegt (Code) | 2B 1.5 nennt nur „höchstens 18 Monaten“. 12 Monate stehen in CFO 1A 1.1 und CFO 2B 1.4 | L2 |
| 46 | 136 | ≤ 1.000 €/Monat | CFO 1C 1.1 | belegt | „Plan ≤ 600 €“ ist Annahme aus Konzept B2, nicht gekennzeichnet | L12 |
| 47 | 137 | Fehlerquote steigt nicht = T1 und T2 | CFO 2B 1.5 | abgeleitet | Kriterium belegt, Gleichsetzung nicht | M5 |
| 48 | 141 | Pilot: mindestens 20 Standardberichte vorher und nachher | Konzept B2 Abschnitt 8 | belegt | – | – |
| 49 | 42 | Stacks A, B, C | Abgleich Abschnitt 3 | belegt | – | – |
| 50 | 23 | Messwert gilt nur für das gemessene Werkzeug | Log #14 | belegt | – | M3 |

**Die vom PM nicht selbst geprüften Codes:** GF 1A 1.4 belegt. GF 2B 1.2 belegt. GF 2B 1.3 belegt für A3, trägt T10 nicht (#24). CFO 1A 1.4 belegt für Z67, trägt A7 nicht (#32). CFO 1C 1.1 belegt. CFO 2B 1.5 belegt, bis auf die 12 Monate in W3 (#45). BL 1B 1.2 abgeleitet (#38).

### Rechnungen
| Stelle | Rechnung | Ergebnis | Urteil |
|---|---|---|---|
| T11 | 500 € × 12 ÷ 500 Berichte | 12,00 € | richtig. Die 500 € sind Planwert, nicht CFO-Grenze (M2) |
| W1 | 30 % von 8 h; 5,6 − p ≥ 2,4 | 2,4 h; p ≤ 3,2 h | richtig, wie Annahmen & Basiswerte §3 |
| W1a | 50 % von 8 h; 5,6 − p ≥ 4 | p ≤ 1,6 h | richtig |
| W2 | 400 ÷ 2,4 | 166,7, also 167 | richtig. Gilt nur an der 30-%-Grenze; beim Platzhalter p = 1,5 h sind es 98 |
| W3, 12 Monate | (20.200 + 28.720) ÷ 68 = 719,4 h; ÷ 2,4 | 299,8, also 300 | richtig, wie Konzept B2 Abschnitt 6 |
| W3, 18 Monate | (20.200 + 28.720 × 12/18) ÷ 68 = 578,6 h; ÷ 2,4 | 241,1, also 242 | richtig |
| Testsatz | 8 + 8 + 6 + 2 | 24 | richtig. Sichtbar bleiben 18 (6 N, 6 F, 4 K, 2 X) |

Eigene Gegenrechnung des Prüfers zu T11 `[E]`: Aus der CFO-Grenze von 1.000 €/Monat folgt bei 500 Berichten eine Schwelle von (1.000 − 60) × 12 ÷ 500 = 22,56 € (Stack A, Plattform 60 €) oder (1.000 − 186,30) × 12 ÷ 500 = 19,53 € (Stack B, 173,30 € + 13 €). Bei 250 Berichten 45,12 € und 39,06 €.

### Innere Widersprüche
1. **Abschnitt 9 gegen Abschnitt 6:** A5, A7 und A8 haben einen Eintrag in der Spalte „Schwelle (K.-o.)“. Abschnitt 9 Nr. 1 nennt als K.-o. nur A1–A4 und A6, Nr. 3 lässt A5 und A7 über die Empfehlung „entscheiden“. Was bei A5 = 1 von 3 passiert, steht nirgends. Regel 2 (Schwelle und Rang sind zwei Dinge) ist damit in der eigenen Tabelle verletzt.
2. **S3 und S5 gegen den Abgleich:** Laut [[Abgleich Probleme – Tool-Stacks]] Z122 gibt es bei Stack B „keine Vorauszahlung“ und „hartes Kostendach“ nicht zusammen. Bei Stack A ist die monatliche Kündigung für Pro eine Annahme, bei Stack C ist die Kündigungsfrist nicht gefunden. Gelten S1–S5 als K.-o. (Abschnitt 9 Nr. 1), fällt B auf dem Papier durch, und A und C bestehen S5 nicht belegt. Das Ergebnis „keine Lösung besteht“ ist damit vor dem ersten Test angelegt.
3. **Abschnitt 5 gegen T11 und gegen Konzept B2:** T1–T12 werden „an den Gruppen N, F und X“ gemessen. T11 rechnet aber das „Mittel über den Testsatz“. Wichtiger: Die Klärfälle (K) fallen aus T1 heraus, obwohl Konzept B2 widersprüchliche Parallelproben als „immer rot“ führt.
4. **Abschnitt 4 gegen sich selbst:** „Je Fall drei Eingaben“, die Falltypen brauchen aber Plan, Altgutachten, mobiplan-Notiz, Fotos, die Word-Vorlage und einen Altbericht oder Textbaustein (fremder Objektname).
5. **X2 gegen den verdeckten Teil:** Das „unbekannte“ Layout gehört zu den sichtbaren Fällen (verdeckt sind 2 N, 2 F, 2 K). Die Bauenden kennen es ab dem ersten Tag.
6. **Abschnitt 7 gegen Log #14:** Fest vereinbart ist ein Gegenlauf mit 5–10 Testfällen auf dem Zielprodukt (Qualität, Kosten je Bericht, Word-Ausgabe). S2 sieht drei Fälle vor und keine Kosten.
7. **Ampel:** „Grenzwert überschritten“ steht in Gruppe F als eingebauter Fehler. Eine Überschreitung ist ein Befund, kein Fehler. Die Ampel von BL (BL 1A 1.5) zeigt Unsicherheit, nicht Überschreitung. Ob ein richtig gelesener, überschrittener Wert grün oder rot ist, ist offen. Davon hängen T1, T2 und T4 ab.

### Typ-Prüfung (Agent, Workflow, ohne KI)
- Die Notiz verkauft den Workflow-Teil nicht als Agent. Abschnitt 6 sagt richtig: „Ohne ihn ist K1 ein Workflow.“ Das mögliche Ergebnis „Stufe 1b ist ein Workflow mit KI-Extraktion“ ist ausdrücklich zugelassen. Das ist sauber.
- **Der A/B-Aufbau trägt die Agent-Aussage trotzdem nicht.** Leitfrage: Steht der Lösungsweg vorher fest? Der Agent hat drei interne Quellen (mobiplan-Notiz, Plan, Altgutachten) und sechs Durchläufe. Eine feste Suche über alle drei Quellen ist ein Workflow und fehlt als Vergleich. V0 ist „rot markieren, Mensch klärt“, also gar keine Hilfe. V1 gewinnt gegen V0 schon dann, wenn eine Suche überhaupt hilft. Ob der offene Weg etwas bringt, misst der Aufbau nicht. Es gibt auch keine Messgröße, die prüft, ob der Agent seinen Weg wirklich wählt (Protokoll der Schritte je Fall).
- **Zwei der vier K-Typen haben einen festen Weg:** Den fehlenden Parameter fängt laut BL eine Vorprüfung ab (BL 1A 1.4), der fehlende Plan ist eine Vollständigkeitsregel (BL 1A 1.2). Offen bleibt nur, was danach kommt, und das geht nach außen (Bauherr, Labor) und braucht Freigabe.
- **Die klärbaren Fälle sind gebaut, nicht gefunden.** Das Team legt die Erklärung selbst in die Unterlagen. Dass es solche internen Erklärungen in echten Berichten gibt, ist unbelegt (#11).
- **A3 gegen A5 und A6:** Optionen wie „mit dem ungünstigsten Wert rechnen“ grenzen an eine Handlungsempfehlung (GF 2B 1.3, BL 2B 1.4). Eine Messregel, ab wann eine Option eine Bewertung ist, fehlt.

### Konsistenz
- Zahlen stimmen mit [[Annahmen & Basiswerte]] und Konzept B2 überein (5,6 h, 3,2 h, 1,6 h, 300, 242, 12 € gegen 24 € bei 250 Berichten).
- W3 nennt nur den Planfall. Konzept B2 führt 233–360 Berichte (12 Monate) und 192–302 (18 Monate) und nennt in Abschnitt 9 „242–360“.
- Regel „die neueste Information gilt“: nicht berührt, alle Codes stammen aus Iteration 1.
- DF25 sagt „Erhebung im PoC (Testfälle BL 2B 1.5)“. Mit erfundenen Fällen geht das nicht mehr, die Benchmark-Notiz sagt es selbst (Z68). DF25 und Agent oder Workflow („Früher Stresstest an den Testfällen“) sind damit überholt.
- Frage 1B R3 3.5 fragt Regelfehler (Probennummer passt nicht zum Raum) und Klärfälle zusammen ab. Die Antwort liefert den Anteil der Gruppe K nicht sauber.
- Log #12: Der Assistent (Stufe 1a) kommt zuerst, das Go für 1b hängt an den Fundstellen (Konzept B2). Der Abgleich empfiehlt den Fundstellen-Test als ersten technischen Test. Die Benchmark-Notiz hat dafür keine Messgröße (nur Offen #6) und keinen Platz im Zeitplan.
- Meilensteine: Abgabe 16.12. stimmt.

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| Der Benchmark als Ganzes | Das Team erfindet die Fälle, setzt die Schwellen und baut die Lösung. 9 der Schwellen sind `[Vorschlag]`. Die CFO verlangt echte Vorgänge und „keine drei Vorzeigefälle“ (CFO 1A 1.4), der GF „echte, aber anonymisierte Daten“ (GF 2B 1.4a), und Blanco hat Unterlagen zugesagt (BL 2B 1.5; „Die Unterlagen schicke ich euch als Paket“, BL 1B 1.8b). Warum arbeitet ihr mit erfundenen? | Im Vault steht keine Anfrage nach dem Paket (in 01, 04 und Iteration 3 gesucht, nicht gefunden). Entweder anfragen oder in der Abgabe begründen. Erfundene Dokumente nicht mit dem Modell erzeugen, das sie später liest. Offen als technischer Durchstich bezeichnen, nicht als Nachweis |
| T1 = 0 als Beleg für Zuverlässigkeit | Null Fehler in wenigen Fällen belegt keine Null-Quote. Bei n geprüften Werten liegt die 95-%-Obergrenze bei rund 3 ÷ n; bei angenommen 240 Werten `[Annahme 10 je Fall]` sind das 1,25 %. Der GF sagt, ein falscher Grenzwert koste „mehr als jede Ersparnis“ (GF 1A 1.4) | Zahl der Werte im Testsatz ausweisen und die Obergrenze nennen. Aussage begrenzen: „im Test kein falsch grüner Wert“, Nachweis im Pilot mit Stichprobe der grünen Werte (Konzept B2) |
| „Der Agent lohnt sich“ (Abschnitt 6) | Drei gebaute Fälle, gestoppt von einem Teammitglied, gegen eine Variante ohne jede Hilfe. Häufigkeit unbekannt (DF25). Wo entscheidet der Agent etwas, das eine feste Suche nicht kann? | Dritter Arm mit fester Suche, Pfadprotokoll, A7 über alle sechs K-Fälle samt der drei nicht klärbaren. Aussage auf „funktioniert sicher, Hinweis auf Zeitvorteil je Fall“ begrenzen. Antwort auf 1B R3 3.5 abwarten |
| „Der PoC zeigt, ob die technischen Voraussetzungen für 30 % halten“ (Z141) | Geprüft wird nur der Datenteil. Die 70 % Regelarbeit umfassen auch Gliederung, Textbausteine, Fotos und Pläne (BL 1A 1.1). Die Formel rechnet trotzdem die ganzen 5,6 h an, und p hat keinen einzigen Messwert | Annahme „Regelarbeit fällt ganz weg“ kennzeichnen. Sagen, welcher Teil der 70 % im Test abgedeckt ist. p in einer Spanne rechnen (Matrix aus Annahmen & Basiswerte) |
| Schwellen vor dem Bau festlegen (Regel 1) | Ohne Probelauf sind die Schwellen geraten: T4 ≤ 20 % und T3 ≥ 95 % haben keine Herleitung. Entweder bestehen alle oder keiner | Herleitung je Schwelle dazuschreiben oder die Schwelle als Rang führen. Einen Probelauf an 2–3 Fällen vor dem Einfrieren zulassen und im Log festhalten |

### Mängelliste
**Schwer**
| Nr. | Zeile | Mangel | Korrektur |
|---|---|---|---|
| S1 | 41, 92–107, 146 | Der A/B-Aufbau trägt „Lohnt sich der Agent?“ und Prüffrage 2 nicht: kein Vergleich mit einer festen Suche, kein Nachweis des offenen Wegs, 3 selbst gebaute klärbare Fälle (#11), Stoppuhr ohne PL, A7 zählt nur die klärbaren Fälle, Schwelle „schneller“ ohne Mindestabstand, Beleg CFO 1A 1.4 spricht gegen drei Fälle (#32), Häufigkeit unbekannt (DF25) | Dritte Variante „Workflow mit fester Suche über alle Quellen“ aufnehmen. Schritte des Agenten je Fall protokollieren. A7 über alle 6 K-Fälle messen, Mindestabstand festlegen, Reihenfolge der Messpersonen regeln. Klärbare Fälle von jemandem bauen lassen, der keine Lösung baut. CFO 1A 1.4 als Beleg für A7 streichen. Aussage in Z41 und Z92 auf „Hinweis“ begrenzen |
| S2 | 59, 72, 76, 79 | Ampel nicht definiert (Unsicherheit oder Überschreitung, #7 der Widersprüche). T1 wird an den Klärfällen nicht gemessen. Es fehlt eine Messgröße, ob V0 und V1 einen Klärfall überhaupt erkennen. Ein grün markierter Asbest-Widerspruch bliebe unbemerkt | Ampel schriftlich festlegen: Sicherheit des Werts getrennt von der Markierung „Grenzwert überschritten“. „Grenzwert überschritten“ aus der Fehlerliste der Gruppe F nehmen oder als Befund führen. T1 auf alle 24 Fälle ausdehnen. Neue K.-o.-Größe „Klärfall erkannt und rot“ für V0 und V1 |
| S3 | 94–103, 112–118, 144–146 | K.-o.-Logik widersprüchlich: A5, A7, A8 stehen in der K.-o.-Spalte, Abschnitt 9 behandelt sie anders. S3 und S5 schließen Stack B schon nach Dokumentation aus, A und C bestehen S5 nicht belegt | Je Zeile eindeutig „K.-o.“ oder „Rang“. Für A5 und A7 die Folge nennen. Bei S5 trennen: was im Pilot gilt, was im Dauerbetrieb, und was als „offen beim Anbieter“ zählt statt als „gerissen“. Vorab-Stand je Stack in die Notiz schreiben |

**Mittel**
| Nr. | Zeile | Mangel | Korrektur |
|---|---|---|---|
| M1 | 50–54 | Eingaben reichen für die Falltypen nicht (Plan, Altgutachten, mobiplan-Notiz, Fotos, Vorlage, Altbericht). Regel 4 verlangt feste Eingabedateien | Eingabeliste je Gruppe vollständig festlegen. Sagen, wo der fremde Objektname steckt |
| M2 | 86 | T11: K.-o. bei 12 € ist zwei- bis viermal strenger als die CFO-Grenze und stammt aus einem eigenen Planwert. Erfundene Fälle sind kürzer als echte, Kosten auf einem Entwicklungswerkzeug gelten nicht für das Zielprodukt (Regel 5) | K.-o. aus 1.000 €/Monat ableiten (rund 19,50–22,50 € bei 500 Berichten, `[E]` oben), 12 € als Planwert im Rang. Kosten je Seite oder je Wert mit ausweisen |
| M3 | 109–118 | Gegenlauf auf dem Zielprodukt: S2 mit drei Fällen und ohne Kosten gegen Log #14 (5–10 Fälle, Qualität, Kosten, Word) | S2 auf 5–10 Fälle erweitern, Kosten je Bericht und Word-Ausgabe dazunehmen, oder #14 mit Eintrag ändern |
| M4 | 123–128, 141 | Formel ohne Kennzeichen der Annahme „Regelarbeit fällt ganz weg“ (#40). Benchmark deckt nur den Datenteil. 1B R3 3.1 liefert die heutige Prüfdauer, nicht p (#41) | Annahme kennzeichnen, abgedeckten Teil der 70 % benennen, Satz zu 1B R3 3.1 richtigstellen, Z141 abschwächen |
| M5 | 137 | W5 setzt „Fehlerquote steigt nicht“ mit T1 und T2 gleich. Es gibt keinen Ausgangswert (L4, CFO 2B 1.2), geprüft werden nur selbst eingebaute Fehler im Datenteil | W5 als „im PoC nicht prüfbar, Messung im Pilot“ führen. T1 und T2 als Voraussetzung nennen, nicht als Nachweis |
| M6 | 61, 64, 83–84 | X-Fälle sind sichtbar, das „unbekannte“ Layout ist den Bauenden bekannt. Beleg BL 1A 1.3 trägt X2 nicht (#14). T8 hängt an einem Fall | X1 und X2 in den verdeckten Teil. X2 als Robustheitstest ohne Interview-Beleg kennzeichnen. Zwei oder drei Varianten der versteckten Anweisung |
| M7 | 78–79 | T3 ≥ 95 % und T4 ≤ 20 % sind K.-o. ohne Herleitung. Der Bezug von T4 zur Prüfzeit p fehlt (die Notiz sagt es in Z139 selbst) | Bis ein Minutenwert je Stelle vorliegt, T4 nur im Rang führen, oder die Schwelle aus p ≤ 3,2 h ableiten und die Annahme nennen |
| M8 | 60 | Gruppe K: zwei Typen mit festem Erkennungsweg (#12), HBCD aus einem Entsorgungsfall (#10), „intern klärbar“ unbelegt (#11) | Je K-Fall festhalten: was ist Regel (Erkennen), was ist offen (Klären). Übertragung auf den Standardbericht als abgeleitet kennzeichnen. HBCD durch einen berichtsnahen Fall ersetzen oder begründen |
| M9 | 26–34, 159 | Kein Benchmark für Stufe 1a, obwohl der Assistent zuerst kommt und das Go für 1b an den Fundstellen hängt (Log #12, Konzept B2, Abgleich Empfehlung 2) | Fundstellen-Test als Messgröße aufnehmen oder im Log festhalten, dass 1a im PoC nicht geprüft wird |

**Leicht**
| Nr. | Zeile | Mangel | Korrektur |
|---|---|---|---|
| L1 | 85 | T10: GF 2B 1.3 passt nicht | GF 2B 1.4a, CFO 2B 1.3a |
| L2 | 135 | W3: 12 Monate nicht aus CFO 2B 1.5; nur Planfall genannt | CFO 1A 1.1, CFO 2B 1.4 ergänzen; Spanne 233–360 und 192–302 nennen |
| L3 | 125 | „8 h“ ohne „gut einen Arbeitstag“ | Wortlaut und Umrechnung nennen, 8 h als Untergrenze |
| L4 | 52 | „drei Layouts“ ohne Kennzeichen | `[Annahme]`, Verweis auf 1B R3 3.4 |
| L5 | 8 | Frontmatter: BL 1B 1.2 fehlt in `quelle`; Hinweis „nicht im Volltext geprüft“ ist nach dieser Prüfung überholt | nachziehen |
| L6 | 98 | A3 ohne Messregel; Code für den Entsorgungsweg fehlt | Regel festlegen, BL 1A 1.2 ergänzen |
| L7 | 80 | T5 „in der Stichprobe richtig“ ohne Größe | mit dem Soll vollständig prüfen oder Größe nennen |
| L8 | 114 | S1: „kein dokumentierter Weg“ statt „keiner gefunden, drei Wege offen“ (alter Mangel N2) | Wortlaut des Abgleichs übernehmen |
| L9 | 64, 100 | Unklar, welche K-Fälle verdeckt sind (klärbar oder nicht). „2 von 3“ ist bei drei Fällen keine belastbare Quote | festlegen: je einer; A5 als Hinweis kennzeichnen |
| L10 | 81, 160 | T6 läuft gegen eine erfundene Vorlage. Die echten Vorlagen stammen „aus vielen Jahren“ (CFO 1A 1.3) | Grenze in Abschnitt 4 aufnehmen |
| L11 | 68 | DF25 und Agent oder Workflow sprechen noch von einer Erhebung an den Testfällen; 1B R3 3.5 mischt Regel- und Klärfälle | beide Notizen nachziehen, Grenze der Frage nennen |
| L12 | 82, 136 | T7 mit drei Läufen; „Plan ≤ 600 €“ ohne Kennzeichen | Zahl der Läufe begründen, `[Annahme, Konzept B2]` |
| L13 | 29 | 24 Fälle mit Soll bis 30.11., während Offen #2 (wer baut) und #7 (Vorbild der Dokumente) ungeklärt sind | Zuständigkeit vor dem 28.11. klären oder Testsatz kürzen |

**Nachbessern:** Projektmanager (alle Mängel an der Benchmark-Notiz; DF25 in [[Widersprüche & Datenlücken]] und [[Agent oder Workflow je Einsatzbereich]] für L11). Der Nutzer entscheidet über S1 (dritte Variante), S3 (K.-o. oder Rang) und M9.

## Nachprüfung 26.11.2026 – Abgleich Probleme – Tool-Stacks V2

**Prüfgegenstand:** (1) [[Abgleich Probleme – Tool-Stacks]] Version 2, ganz. (2) [[Recherche Word-Ausgabe und Wissenssuche je Stack]], ganz. (3) [[Fragen 1B – Fassung 1]], nur Zeile 1B R2 3.7. (4) [[Entscheidungslog]], nur #14 und der neue Punkt unter „Offene Entscheidungen“. Geprüft gegen die Prüfung vom 26.11. (unten), die Volltexte der Iteration 1, [[Tool-Screening Impuls 2]], [[Schwachstellen]] und, als Stichprobe, gegen elf Herstellerseiten im Netz (Abruf 26.11.2026). Zeilen (Z) beziehen sich auf die jeweils geprüfte Notiz, ohne Zusatz auf den Abgleich.

**Stichprobe:** 36 Aussagen. **27 belegt · 5 abgeleitet · 3 unbelegt · 1 falsch.**

**Kurzurteil:** Die drei schweren Mängel sind behoben oder entschärft, kein neuer schwerer Mangel. Die Recherche-Notiz ist sauber: Alle elf nachgelesenen Herstellerseiten bestätigen sie. Der Abgleich gibt die Recherche aber an drei Stellen schärfer wieder, als sie ist, und jedes Mal zugunsten von Stack B. „B nach Dokumentation vorn“ ist für **Stufe 1b** gedeckt, für **Stufe 1 insgesamt** überzogen: Die Wissenssuche (1a) ist laut eigener Tabelle auch bei Stack C eingebaut. Die Frage 1B R2 3.7 ist belegt und regelkonform, aber überladen. Entscheidungslog #14 stimmt.

### Status der alten Mängel
| Alt | Status | Befund in V2 |
|---|---|---|
| S1 Kernaussage „A hat Lücken, B nicht“ | **behoben** | Z154–157: B „vorn, entschieden ist es nicht“, Hürden von B genannt, alle vier Screening-Gründe für A samt HITL-Freigabe (Z156) |
| S2 Zusatzfrage zu M365 existiert nicht | **behoben** | 1B R2 3.7 liegt als Entwurf vor, Z176 sagt „noch nicht freigegeben“. Rest: Z158 „Danach fragt bisher niemand“ passt nicht mehr dazu (leicht, N14) |
| S3 Empfehlung widerspricht Abschnitt 0 | **teilweise** | Vorgabe offengelegt (Z157), Empfehlung 4 und 5 passen zu Abschnitt 0. Offen: Empfehlung 2 (Z165) nennt als ersten Test nur die Word-Ausgabe. Stufe 1a kommt laut #12 zuerst (Z131), und dort hat A die größere Lücke (Z116). Der Test der Fundstelle steht nur in Abschnitt 8, Zeile 6 |
| M1 „23 von 50“ | **behoben** | 20 + 3 = 23, zugeordnet 18 (nachgezählt: 3 + 7 + 1 + 3 + 3 + 1), fünf Restzeilen mit Grund |
| M2 Screening-Satz | **behoben** | Z85 trennt gescreent / nicht gescreent |
| M3 Kostenzeile | **behoben** | Z95–108, Rechnungen stimmen (siehe unten) |
| M4 Kennzeichnung PM-Einschätzungen | **teilweise** | Legende Z17 vorhanden. Offen: N5, N6, N7 |
| M5 Abschnitt 0 zu grob | **behoben** | vier Ebenen, Übertragbarkeit, zwei Risiken, feste Bedingung Z47 |
| M6 S14 | **behoben** | Z77, Z134: außerhalb der Stufen und EB1–EB3 |
| M7 „nicht lösbar“ | **behoben** | Z135: „im Pilot keiner, im Dauerbetrieb offen“ |
| L1–L5, L7–L9 | **behoben** | – |
| L6 Entscheidungslog | **teilweise** | #14 und offener Punkt eingetragen. „Mistral“ als Festlegung des EU-Modells steht weiter nicht im Log |

### Beleg-Prüfung
| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Abgleich Z26–27 | AV-Vertrag, EU-Server, keine Eingriffe in bauAV und DATEV im Pilot | GF 2B 1.4a | belegt | – | – |
| 2 | Z27, Z44 | monatlich kündbar, keine Vorauszahlung; ≥ 30 % | CFO 2B 1.5 | belegt | – | – |
| 3 | Z27 | 20–30 echte Vorgänge | CFO 1A 1.4 | belegt | – | – |
| 4 | Z27, Z161 | Bundesobjekte bleiben draußen | BL 2B 1.5 | belegt | – | – |
| 5 | Z28 | kein Training | CFO 2B 1.3b | belegt | – | – |
| 6 | Z28, Z80 | festes Kostendach | CFO 1C 1.1 | belegt | „Ich will ein festes Kostendach.“ | – |
| 7 | Z28, Z123 | kein IT-Personal, keine neue Insel | GF 1A 1.3 | belegt | – | – |
| 8 | Z35, Z75 | Ampel bei Unsicherheit, Wert mit Quelle | BL 1A 1.5 | belegt | – | – |
| 9 | Z63 | Schnittstelle hängt am bauAV-Hersteller | CFO 1A 1.3 | belegt | – | – |
| 10 | Z82 | DATEV tabu | CFO 2B 1.3a | belegt | – | – |
| 11 | Z142 | zwei Labore liefern CSV | BL 1A 1.3 | belegt | – | – |
| 12 | Fragen Z39 | Einleitung: M365 „am einfachsten anzubinden“ | CFO 2B 1.3a | belegt | wörtlich, Volltext CFO Z153 | – |
| 13 | Fragen Z39 | Plan, MFA, Copilot-Lizenz, Azure-Abo „in keinem Interview“ | – | belegt | in allen drei Volltexten gesucht, kein Treffer | – |
| 14 | Log #14 | echte Vorgänge nur mit AV und EU | GF 2B 1.4a | belegt | – | – |
| 15 | Log, offener Punkt | Copilot Studio „gleichwertige Alternative“ | Screening Abschn. 5 | belegt | – | – |
| 16 | Z58 | 23 / 18 / 5 | Register | abgeleitet | richtig gezählt | – |
| 17 | Z107 | 5–10 Nutzer × 29 € = 145–290 € | R35 | abgeleitet | richtig, `[E]` gesetzt | – |
| 18 | Z108 | 75.000–250.000 Credits/Jahr = 6.250–20.833/Monat | Screening | abgeleitet | richtig, Annahme gekennzeichnet | – |
| 19 | Z150 | 208–417 Seiten je Monat | – | abgeleitet | richtig, Annahme gekennzeichnet | – |
| 20 | Z115 A | Code-Knoten Cloud ohne externe Bibliotheken | R4 | belegt | Netz: keine externen npm-Module in der Cloud | – |
| 21 | Z115 B | Tabellen mit variabler Zeilenzahl | R1 | belegt | Netz: „Repeating Section Content Control“ wiederholt Tabellenzeilen | – |
| 22 | Z115 C | zwei Läufe können abweichen, Platzhalter bleiben stehen | R8 | belegt | Netz bestätigt. Hersteller schreibt „differ slightly“ (N10) | – |
| 23 | Z115 C | kein Knoten zur Dateierzeugung | R11 | belegt | Netz bestätigt | – |
| 24 | Z116 B | Zitate nicht an andere Aktionen weitergebbar | R13 | belegt | Netz bestätigt | – |
| 25 | Z116 A | eingebauter Speicher flüchtig, nur Entwicklung | R16 | belegt | Netz bestätigt | – |
| 26 | Z116 C | Abgleich einmal täglich, höchstens 5 Ordner | R25 | belegt | Netz bestätigt. „nur lesend“ steht dort nicht, im Abgleich richtig als offen | – |
| 27 | Z102, Z122 | Pay-as-you-go ohne Vorauszahlung | R15 | belegt | Netz bestätigt | – |
| 28 | Recherche Z88, Z90 | 0,01 $ je Credit; 0,60 $ je Flow-Lauf, Vorschau | R32 | belegt | Netz bestätigt | – |
| 29 | Z99 | Langdock 29 € monatlich je Nutzer | R35 | belegt | Netz bestätigt | – |
| 30 | Z100 | Power Automate Premium 13,00 €, nur jährlich gelistet | R30 | belegt | Netz bestätigt | – |
| 31 | Z115 A | „Lücke belegt“ | R2, R4 | **unbelegt** | Recherche Z41 sagt „nicht gefunden“ und nennt drei offene Wege. Nicht gefunden ist nicht belegt | N2 |
| 32 | Z126, Z154 | Wissenssuche „nur bei Stack B“ dokumentiert | Recherche | **falsch** | Recherche R27 und die eigene Zeile Z116: bei C eingebaut, mit Quellenverweis | N1 |
| 33 | Z116, Z155 | ohne Copilot-Lizenz nur Dateien unter 7 MB | R14 | belegt | stimmt, aber der zweite Weg aus Recherche Z60 fehlt | N3 |
| 34 | Z160 | A erfüllt die Pilotbedingung „jetzt belegt“ | R28 | **unbelegt** (zur Hälfte) | Zahlung monatlich ist belegt. „Monatlich kündbar“ für Pro ist laut Z122 und Recherche Z82 `[Annahme]` | N12 |
| 35 | Z102 | 0,01 $ je Credit | R15 | **unbelegt** | Code zeigt auf die falsche Seite. Der Preis steht auf R32, nicht auf R15 | N9 |
| 36 | Z122 B | bei Pay-as-you-go greift die 125-%-Sperre nicht | R15, Q7 | abgeleitet | als Annahme gekennzeichnet. R15 nennt für Überschreitung nur „technical enforcement“ | – |

**Netz-Stichprobe (elf Seiten):** R1, R4, R8, R11, R13, R15, R16, R25, R30, R32, R35. Keine Aussage der Recherche war falsch. Nebenbefunde stehen unter N15.

### Neue Mängel
**Schwer:** keine.

**Mittel**
| Nr. | Zeile | Mangel | Beleg | Korrektur |
|---|---|---|---|---|
| N1 | Abgleich Z126, Z154 | „F3 und F4 … beides nur bei Stack B dokumentiert“ und „bei Stufe 1 vorn“. Für F4 falsch | Z116 und Z131 derselben Notiz: C „eingebaut, mit Quellenverweis“, Stand 1a „B oder C“. Recherche R27 | Aussage auf Stufe 1b begrenzen. Für 1a: B und C gleichauf nach Dokumentation |
| N2 | Abgleich Z115 (Stack A) | „Lücke belegt“ verschärft die Recherche. Die drei offenen Wege fehlen | Recherche Z39–41: verifizierter Community-Knoten (R5), externer Dienst über HTTP (R6), Aufruf eines Power-Automate-Flows, alle `[Annahme]` | „kein dokumentierter Weg gefunden“ schreiben und die drei Wege als ungeprüft nennen |
| N3 | Abgleich Z116, Z155; Fragen Z39 (Zweck) | Die 7-MB-Grenze steht als Hürde ohne den zweiten Weg | Recherche Z60 [R14]: „Dateien hochladen > SharePoint“, bis 512 MB je Datei, 1.000 Dateien, Abgleich alle 4–6 Stunden | Zweiten Weg nennen. Klären, ob er eine Copilot-Lizenz braucht. Sonst ist „Copilot-Lizenz“ keine der drei Hürden |
| N4 | Fragen Z39 (1B R2 3.7) | Überladen: drei Sätze, vier Sachverhalte (Plan, zweiter Faktor, Copilot-Lizenz, Azure-Abo). Der MFA-Teil beantwortet die tragende Frage nicht | Die Word-Aktion sperrt eine „Richtlinie für bedingten Zugriff“ (R1, Punkt 13). Gefragt wird nach dem zweiten Faktor bei der Anmeldung. Der PM nennt die Schwäche selbst in der Zweck-Spalte | Auf zwei Sachverhalte kürzen oder teilen. Adressat prüfen: Die IT-Betreuung erfragt 1B 3.4 beim GF |

**Leicht**
| Nr. | Zeile | Mangel | Korrektur |
|---|---|---|---|
| N5 | Abgleich Z159, Z163 | Kürzel `[PM]` steht nicht in der Legende (Z17 kennt nur `[PM, nicht belegt]`) | Legende ergänzen oder vereinheitlichen |
| N6 | Z126, Z133 | Einschätzungen ohne Kennzeichen: „tragen die Wahl“, „kein klarer Unterschied“, „reifere Freigabe“ | kennzeichnen |
| N7 | Z131 | „führt die Fundstelle selbst mit“ ohne `[Annahme]`. Recherche Z66 kennzeichnet es | Kennzeichen übernehmen |
| N8 | Z164 gegen Z181 | „seine drei Punkte“, Abschnitt 8 Zeile 7 nennt vier | angleichen |
| N9 | Z102 | Quelle für 0,01 $ ist R32, nicht R15 | [R15, R32] |
| N10 | Z115 C, Z159 | „können abweichen“, „nicht wiederholgenau“ ohne das „leicht“ des Herstellers (R8: „differ slightly“) | Wortlaut übernehmen |
| N11 | Z132 gegen Z155 | Hürdenlisten für B uneinheitlich: einmal mit Preview und Vorauszahlung, einmal mit Copilot-Lizenz | eine Liste |
| N12 | Z160 | „jetzt belegt“, obwohl die Kündigung für Pro Annahme ist | „Zahlung belegt, Kündigung Annahme“ |
| N13 | Z118 C | Freigabe „nur aus Suchauszug belegt“ ist überholt | Recherche Z46 [R11]: Freigabe-Knoten dokumentiert. Im Netz bestätigt (Knoten „User input“, Typ Approval) |
| N14 | Z158 gegen Z176 | „Danach fragt bisher niemand“ gegen „Entwurf 1B R2 3.7“. Tenant-Standort wird weiter nicht gefragt | Z158 anpassen |
| N15 | Z115 B | Grenze fehlt: Steuerelemente im erzeugten Dokument sind in Word Desktop gesperrt (Recherche Z34, R1 Punkt 16, Umgehung beschrieben). Der Entwurf soll vom PL bearbeitet werden | aufnehmen |
| N16 | Z104 | „alle drei unter 600 €“: bei A nur ohne Langfuse und knapp (60 € + ≤ 500 € + 25 $) | Rechnung dazuschreiben |
| N17 | Z122 B | Power-Automate-Zähler Pay-as-you-go fehlt (0,60 $ je Lauf, Vorschau, R32). Er mildert „Premium nur jährlich“ | ergänzen |
| N18 | Log #14 | Die feste Bedingung „Gegenlauf mit 5–10 Testfällen auf dem Zielprodukt“ (Abgleich Z47) steht nicht in #14 | ergänzen |
| N19 | Fragen, Tabelle „Prüfung der Einleitungs-Tatsachen“ | keine Zeile für 1B R2 3.6 und 3.7 | Zeilen nachtragen |
| N20 | Recherche, Quellenliste und Z-Tabellen | R15: Seitentitel lautet heute „Standard harness licensing“. 7 MB steht nur auf R14, nicht auf R13. Z40 „Damit ist … möglich“ ist eine Folgerung ohne `[Annahme]`. R13 nennt zusätzlich, dass Antworten zeitweise zurückgehalten werden, wenn das Modell kein Zitat setzt. Das fehlt | nachtragen |

### Urteil je Prüfgegenstand
1. **Abgleich V2:** brauchbar als Arbeitsstand, nicht als Begründung einer Rangfolge. Abschnitt 7 folgt aus den Abschnitten 0, 4 und 5, bis auf N1. Die Empfehlung ist als `[PM]` gekennzeichnet und entscheidet nichts vor. Drei mittlere Mängel, alle in dieselbe Richtung.
2. **Recherche:** besteht. Annahmen gekennzeichnet, kein Nutzen behauptet, R1–R36 in Tabellen und Quellenliste stimmig. Nur N20.
3. **Frage 1B R2 3.7:** Einleitung belegt, Auswahlregel erfüllt (fehlt ganz), nicht suggestiv. Überladen (N4).
4. **Entscheidungslog #14 und offener Punkt:** stimmen mit Abschnitt 0 und dem Screening überein. Nur N18.

### Typ-Prüfung
Kein Workflow wird als Agent verkauft. Z115 beschreibt die Word-Aktion von B richtig als „nach festen Regeln“. Z151 schließt „Power Automate + Modell ohne Agent-Plattform“ richtig mit Prüffrage 2 aus. Z170 hält fest, dass für 20 der 23 Zeilen ein Workflow reicht. Agent-Zeilen unverändert S50, S10, S14.

### Konsistenz
- Cluster in [[Schwachstellen]] gegengelesen: S21 und S42 „keins“, S15 „Entsorgung“ mit C3. Stimmt mit Z64, Z66, Z76.
- Regel „neueste Information gilt“: nicht berührt.
- Widerspruch #7 (Ablageort) ist an allen betroffenen Stellen genannt.
- Innerer Widerspruch: N1 (Z126, Z154 gegen Z116, Z131), N14, N8, N11.

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| „B nach Dokumentation vorn“ (Z154) | Verglichen wird, wie viel der Hersteller dokumentiert, nicht, was das Werkzeug kann. Alles Stufe C, nichts getestet, Freigabe bei B in Preview, Word-Aktion bei MFA-Richtlinie gesperrt | Test aus Empfehlung 2 durchführen. Antwort auf 1B R2 3.7 |
| A bleibt Arbeitsvorgabe (Z168) | Warum auf dem Werkzeug bauen, das in keinem Bereich allein vorn liegt und für Word keinen dokumentierten Weg hat? | Die drei offenen Wege aus N2 prüfen, bevor gebaut wird. Sonst #9 ändern |
| Erster Test ist Word (Z165) | Stufe 1a kommt zuerst (#12). Der erste Test müsste die Fundstelle sein, nicht die Vorlage | Fundstellen-Test (Abschnitt 8, Zeile 6) in die Empfehlung ziehen |
| Stack C nur „dritte, offen“ (Z164) | C erfüllt die Pilotbedingung und hat 1a eingebaut. Für die erste Stufe ist C nach Dokumentation so gut wie B und ohne dessen Hürden | Screening K1–K7 für Langdock nachholen, EU je Modell klären |
| 1B R2 3.7 entscheidet über Stack B | Die CFO kann „zweiter Faktor“ bejahen, ohne dass eine Richtlinie für bedingten Zugriff aktiv ist, und umgekehrt. Die Antwort entscheidet die Word-Hürde nicht | Frage schärfen (N4) oder Hürde im Pilot-Tenant technisch testen |

**Nachbessern:** Projektmanager (Abgleich N1–N3, N5–N17; Frage 3.7 N4, N19; Log N18). Rechercheur der Notiz (N20).

## Prüfung 26.11.2026 – Abgleich Probleme – Tool-Stacks (`05 Lösungsansätze/3 Konzept & PoC/Abgleich Probleme – Tool-Stacks.md`)

**Prüfgegenstand:** Entwurf des Projektmanagers vom 26.11.2026, ganz. Geprüft gegen [[Schwachstellen]] (S01–S50), [[Problemkosten]] (Rangliste), [[Tool-Screening Impuls 2]], [[Tool-Marktscan außerhalb Impuls 2]], [[Leitplanken für KI-Agenten]], [[Konzept B2 – Bürozeit der PL senken]] (Abschnitte 3, 5, 6), [[Agent oder Workflow je Einsatzbereich]], [[Entscheidungslog]] #9 und #12, [[Widersprüche & Datenlücken]], [[Fragen 1B – Fassung 1]] und die Volltexte der Iteration 1. Tool-Merkmale und Preise nur gegen die beiden Recherche-Notizen, nicht gegen das Netz. Zeilen (Z) beziehen sich auf die geprüfte Notiz.

**Stichprobe: 50 von 50 Tatsachenaussagen** (alle Interview-Codes, alle Zahlen, alle Zellen der Tabelle in Abschnitt 4).
Ergebnis: **30 belegt · 9 abgeleitet · 9 unbelegt · 2 falsch.** Mängel: **3 schwer · 7 mittel · 9 leicht.**
**Kurzurteil:** Die Interview-Codes stimmen alle. Preise und Rechnungen stimmen mit den Recherche-Notizen überein. Nicht haltbar sind drei Dinge: der Satz „Stack A hat die Lücken, Stack B nicht“ (die eigene Tabelle führt B als ungeprüft), der Verweis auf eine Zusatzfrage zu M365, die es nicht gibt, und die Empfehlung, die der eigenen Übertragbarkeitsregel aus Abschnitt 0 widerspricht.

### Beleg-Prüfung
| # | Zeile | Aussage (kurz) | Code / Quelle | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | 24 | EU, AV-Vertrag, kein Training | CFO 2B 1.3b | belegt | „nur Anbieter mit Auftragsverarbeitungsvertrag und Servern in der EU, und keine Nutzung unserer Daten zum Training“ | – |
| 2 | 24, 65 | festes Kostendach | CFO 1C 1.1 | belegt | wörtlich, für den Dauerbetrieb | – |
| 3 | 24, 94 | kein IT-Personal, keine neue Insel | GF 1A 1.3 | belegt | wörtlich („keinen eigenen IT-Mann“, „Keine neue Insel“) | – |
| 4 | 22–24 | EU und AV gelten erst für das Zielprodukt, Test „frei“ | – | unbelegt | GF 2B 1.4a nennt die Bedingung für den **Pilot**: „Keine Kundendaten in Tools ohne Auftragsverarbeitungsvertrag und EU-Server“. CFO 2B 1.5: „Datenschutz geklärt, bevor echte Daten fließen.“ Die Zeile „Test“ hat keine Datenbedingung. Siehe Mangel M5 | Datenbedingung in die Zeile „Test“, Ebene „Pilot“ ergänzen |
| 5 | 36 | ≥ 30 % an echten Vorgängen | CFO 2B 1.5 | belegt | wörtlich, Bedingung für den Dauerbetrieb, gemessen im Pilotprozess | – |
| 6 | 26–34 | übertragbar / nicht übertragbar | `[PM, nicht belegt]` | abgeleitet | gekennzeichnet. Inhaltlich zu grob, siehe M5 | – |
| 7 | 49–51 | 27 / 20 / 3 | Schwachstellen, Auszählung | belegt | nachgezählt: Workflow S01, S03, S04, S05, S08, S09, S11, S12, S13, S15, S16, S17, S19, S21, S24, S26, S41, S42, S44, S46 = 20; Agent S10, S14, S50 = 3; Rest 27 | – |
| 8 | 53 | „Toolwahl entscheidet über 23 von 50“ | – | abgeleitet | 20 + 3 = 23 stimmt rechnerisch. Abschnitt 2 ordnet aber nur 18 zu, siehe M1 | Zahl korrigieren |
| 9 | 53 | S06 ist Voraussetzung für S04, S05, Ampel | Schwachstellen S06; Konzept B2 Abschnitt 3 | belegt | Register: „Erst eine festgeschriebene Liste macht S04 und S05 als Workflow prüfbar“ | – |
| 10 | 51 | Häufigkeit offen (DF24, DF25) | Widersprüche & Datenlücken | belegt | DF24 (unbekannte Entsorger), DF25 (Klärfälle) | – |
| 11 | 58 | F1: S01, S11, S16 → B1, C4, B5, E1 | Schwachstellen | belegt | stimmt; C2 (S01) fehlt | – |
| 12 | 59 | F2: S04, S05, S08, S12, S13, S19, S44 → B3a, B3b, E1, B11, E4 | Schwachstellen | belegt | IDs stimmen (E2 bei S12 fehlt). S44 (E4) steht in keiner Stufe von Konzept B2 | L5 |
| 13 | 60 | Word-Vorlage, Wert mit Quelle | BL 1A 1.5 | belegt | wörtlich | – |
| 14 | 61 | F4: S24, S26, S15 → Stufe 1a | Schwachstellen; Konzept B2 | abgeleitet | S15 liegt im Cluster Entsorgung (E1, C3). Dass es zu Stufe 1a gehört, ist Schluss des PM | kennzeichnen |
| 15 | 62, 102 | F5: S14 in Stufe 2 | Konzept B2 Abschnitt 3; Agent oder Workflow | unbelegt | Konzept B2 Stufe 2 führt als Agent nur die Entsorger-Korrespondenz (S10), die Nachweis-Vorprüfung als Workflow. [[Agent oder Workflow je Einsatzbereich]]: S14 „liegt außerhalb von EB1–EB3“. Siehe M6 | S14 als „außerhalb der Stufen“ führen |
| 16 | 64 | F7: S09, Nachfassen in S10 → B6, B5, Stufe 2 | Schwachstellen; Konzept B2 | belegt | stimmt | – |
| 17 | 65 | Messung | CFO 1A 1.4 | belegt | Vorher-Nachher an 20–30 Vorgängen | – |
| 18 | 67 | S17, S18: keine öffentliche Schnittstelle gefunden | Marktscan Feld 6 | abgeleitet | Marktscan: „Öffentliche API-Dokumentation nicht gefunden“. „Nicht lösbar“ geht weiter: Der XML-Import nach BMU-Schnittstelle ist eine offene Datenlücke, kein Nein. Siehe M7 | „offen“ statt „nicht lösbar“ |
| 19 | 67 | S46, S48: bauAV im Pilot tabu | GF 2B 1.4a | abgeleitet | Code stimmt („während des Piloten“). Die Notiz bewertet aber das Zielprodukt (Z18). Siehe M7 | Ebene angleichen |
| 20 | 67 | S47: DATEV tabu | CFO 2B 1.3a | belegt | „Da fasst kein Agent etwas an“ | – |
| 21 | 70 | „Nur Werkzeuge, die das K.-o.-Screening überstanden haben“ | Tool-Screening | unbelegt | Langdock und Power Automate standen nicht im Screening. Siehe M2 | Satz ändern |
| 22 | 78 | n8n Pro 50 €, nur Jahrespreis gelistet | Screening Q1 | belegt | stimmt. Neuerer Stand in [[Fragen 1B – Fassung 1]], A 3.1, siehe L2 | – |
| 23 | 78 | 173,30 € Paket + Premium 15 $ | Screening Q6; Marktscan Feld 1 | belegt | Preise stimmen. Premium gilt laut Marktscan „bei Jahreszahlung“; das fehlt. Siehe M3 | – |
| 24 | 78 | 3 × 29 € = 87 € | Marktscan Top-Liste | belegt | stimmt, gilt für 3 Nutzer im Pilot | – |
| 25 | 80 | „Alle drei liegen unter 600 €/Monat“ | – | abgeleitet | gilt nur für den Pilot und nur, wenn das Modell-Limit passend gesetzt wird. Nicht gekennzeichnet. Siehe M3 | `[E]`, Bedingungen nennen |
| 26 | 80 | 6.250–15.000 Credits/Monat | Screening (Annahme 300–500) | abgeleitet | Rechnung stimmt: 75.000–180.000 je Jahr ÷ 12. Mengengerüst uneinheitlich, siehe M3 und L1 | – |
| 27 | 85 | Stack C: „Modell liest PDF“ | – | unbelegt | steht in keiner der beiden Recherche-Notizen. Nicht gekennzeichnet | kennzeichnen |
| 28 | 86, 91 | F2 und F7: „ja“ bei Stack A und B | – | unbelegt | steht in keiner Recherche-Notiz. Bei Stack C ist dieselbe Aussage als `[PM, nicht belegt]` markiert, bei A und B nicht | kennzeichnen |
| 29 | 87 | F3: A kein Word-Node; B „vermutlich, nicht geprüft“ | Screening Q5; Screening 2.2 | abgeleitet | A belegt. B ist im Screening eine Annahme, hier korrekt als ungeprüft geführt | – |
| 30 | 88 | F4: B „SharePoint als Wissensquelle eingebaut“; C „Wissensablage vorhanden“ | – | unbelegt | Screening belegt für Copilot Studio nur „native Konnektoren für Outlook und SharePoint“. Die Wissensquelle steht dort beim **Copilot Agent Builder**. Für Langdock nennt der Marktscan keine Wissensablage (die „Wissensdatenbank“ steht bei nele.ai). Nicht gekennzeichnet. Siehe S1, M4 | kennzeichnen oder nachrecherchieren |
| 31 | 89 | F5: Agent-Knoten, generative Orchestrierung, Agenten | Screening 2.2; Marktscan Feld 2 | belegt | stimmt | – |
| 32 | 90 | F6: A per Outlook/Teams, B Preview, C nur Suchauszug | Screening Q4, Q11; Marktscan Belegtabelle | belegt | stimmt | – |
| 33 | 92 | F8: Mistral-Limit, Sperre bei 125 %, Langdock-Limit | Screening Q40, Q7; Marktscan | belegt | stimmt. Der zweite Teil von F8 („Protokoll je Lauf“) wird in der Tabelle nicht bewertet | Zeile ergänzen |
| 34 | 93 | keine Vorauszahlung im Pilot | CFO 2B 1.5 | belegt | „monatlich kündbar, keine Vorauszahlung für Lizenzen“, für den Pilotbetrieb | – |
| 35 | 95 | EU-Auflagen je Stack | Screening Q1, Q8, Q10; Marktscan | belegt | stimmt. „Frankfurt, klar“ ist überzogen, siehe L3 | – |
| 36 | 100, 101 | B1 Rang 1, 2.000–4.000 h; A3 + C3 Rang 4 | Problemkosten Rangliste | belegt | stimmt | – |
| 37 | 101 | M365 Copilot Business 21,84 €/Nutzer monatlich | Marktscan Feld 1 | belegt | stimmt | – |
| 38 | 117 | Langfuse bei B und C doppelt, „Protokolle reichen vermutlich“ | Marktscan | unbelegt | Marktscan: „Langdock und Foundry bringen eigene Protokolle mit“, verzichtbar bei Langdock nur als `[Annahme]`. Zu Copilot Studio (Stack B) steht dort nichts. Nicht gekennzeichnet | kennzeichnen |
| 39 | 118 | 208–417 Seiten/Monat, 500 frei | Marktscan Feld 3 | belegt | 2.500 ÷ 12 = 208, 5.000 ÷ 12 = 417; Freigrenze stimmt | – |
| 40 | 119, 126 | Power Automate + Modell per HTTP ist „billigster Weg“ | – | unbelegt | kein Kostenvergleich in den Recherche-Notizen. Marktscan: HTTP-Aufruf als Premium-Connector nur `[Annahme]`, Kostendach für das Modell „offen“. Nicht gekennzeichnet | kennzeichnen |
| 41 | 110 | zwei Labore könnten CSV liefern | BL 1A 1.3 | belegt | „könnten auch Excel oder CSV liefern – das haben wir nur nie konsequent genutzt“ | – |
| 42 | 115 | Claude außerhalb der EU Data Boundary | Screening Q10 | belegt | stimmt, siehe L8 | – |
| 43 | 122 | Gründe des Screenings: Datenstandort, Preis-Klarheit, „passt zum Plan“ | Screening Abschnitt 5 | falsch | Das Screening nennt vier Gründe. Der vierte fehlt: „die HITL-Freigabe ist ausgereift“. Das ist der einzige funktionale Grund. Siehe S1 | vollständig wiedergeben |
| 44 | 122 | „hat Stack A die Lücken, Stack B nicht“ | Abschnitt 4 der Notiz | unbelegt | widerspricht Z87 („nicht geprüft“) und Z131 (Word in Power Automate offen). Siehe S1 | umformulieren |
| 45 | 124 | Pilotdaten anonymisiert, Bundesobjekte raus | BL 2B 1.5 | belegt | „Bundesobjekte lassen wir komplett weg“ | – |
| 46 | 123 | M365-Plan, Tenant, Ablageort sind nicht bekannt | Screening Abschnitt 6; Marktscan „Unklar geblieben“; Widerspruch #7 | belegt | stimmt | – |
| 47 | 132 | Zusatzfrage zu M365-Plan, Tenant, Copilot, Azure steht im Entwurf Runde 3 | Fragen 1B – Fassung 1 | falsch | Die Datei enthält keine solche Frage. Siehe S2 | korrigieren |
| 48 | 133 | Ablageort wird mit 1B R2 3.2 geklärt | Fragen 1B – Fassung 1 | belegt | Frage steht dort | – |
| 49 | 125 | „wie geplant (Entscheidungslog #9)“ | Entscheidungslog #9 | belegt | #9: „n8n Cloud + EU-Modell“. „Mistral“ ist die Präzisierung aus dem Screening und noch nicht im Log | L6 |
| 50 | 108 | n8n + Mistral einzige belegte Kombination mit hartem Modell-Limit | Screening 2.5, Abschnitt 5 | abgeleitet | gilt innerhalb der Impuls-2-Werkzeuge | – |

### Zahlen nachgerechnet
| Wert | Rechnung | Ergebnis |
|---|---|---|
| 27 / 20 / 3 | Auszählung Register | stimmt |
| 23 von 50 | 20 + 3 | stimmt rechnerisch, als Aussage zu hoch (M1) |
| 6.250–15.000 Credits/Monat | 250 × 300 = 75.000; 360 × 500 = 180.000; je ÷ 12 | stimmt. Mit 500 Berichten (Z118, Problemkosten Ann.2): 250.000 ÷ 12 = 20.833 `[E]`, Rest 4.167 von 25.000 |
| 208–417 Seiten/Monat | 2.500 ÷ 12; 5.000 ÷ 12 | stimmt |
| 87 € | 3 × 29 | stimmt |
| Stack A 550 € | 50 + 500 | stimmt, ohne Vektorspeicher und Langfuse |
| Stack B | 173,30 € + 15 $ | nicht addierbar ohne Kurs; Größenordnung unter 200 € |

### Mängel
**Schwer (3)**

- **S1. Kernaussage der Bewertung ist von der eigenen Tabelle nicht gedeckt (Abschnitt 7, Z122).**
  - Z122: „hat Stack A die Lücken, Stack B nicht.“ Z87 führt Word bei Stack B als „vermutlich …, **nicht geprüft**“. Z131 führt „Word-Vorlage füllen in n8n **und in Power Automate**“ als offen. Das Screening nennt die Word-Ausgabe bei **beiden** Kandidaten als nicht belegt (Abschnitt 6).
  - RAG bei Stack B (Z88) ist in keiner Recherche-Notiz belegt (#30) und hängt am Ablageort (Widerspruch #7). Die RAG-Lücke bei Stack A ist selbst `[PM, nicht belegt]`.
  - „Funktional schwächer begründet als dort dargestellt“: Das Screening stellt die Word-Lücke selbst als Nachteil und als Bedingung dar und nennt Copilot Studio „gleichwertige Alternative“. Neu ist in der Notiz nur die RAG-Lücke, und die ist unbelegt. Die Notiz lässt außerdem den funktionalen Grund des Screenings weg (HITL ausgereift, #43).
  - **Beleg:** Notiz Z87, Z88, Z131; [[Tool-Screening Impuls 2]] Abschnitt 4.1, 5, 6.
  - **Korrektur:** „Bei Stack A ist die Word-Lücke belegt, bei Stack B ist die Word-Ausgabe nicht geprüft. Die RAG-Frage ist bei beiden offen.“ Den Satz „schwächer begründet als dort dargestellt“ streichen oder auf die RAG-Frage begrenzen und als Einschätzung kennzeichnen.

- **S2. Die genannte Zusatzfrage gibt es nicht (Abschnitt 8, Z132).**
  - Z132: M365-Plan, Tenant-Standort, Copilot-Lizenzen, Azure-Abo würden über eine „Zusatzfrage im Entwurf Runde 3“ geklärt.
  - [[Fragen 1B – Fassung 1]] enthält dazu keine Frage. Die einzige Zusatzfrage vom 26.11. ist 1B R2 3.6 (Vorauszahlung im Dauerbetrieb). 1B 3.4 fragt, **wer** die IT betreut, nicht nach Plan oder Tenant. Die Anbieterfrage A 3.1 betrifft n8n.
  - Die Runde ist die letzte, sie hat 15 Fragen plus R2 3.6 über der Grenze, Versand bis 28.11.
  - Folge: Z123 nennt diese Angaben als Bedingung, ohne die Stack B „nicht wählbar“ ist. Nach heutigem Stand wird niemand danach gefragt.
  - **Beleg:** `03 Interviews/Iteration 3/Fragen 1B – Fassung 1.md`, Fragentabelle und Abschnitt „Anbieterfragen“.
  - **Korrektur:** Z132 berichtigen („nicht gestellt“). Der PM muss bis 28.11. entscheiden, ob die Frage gegen eine andere getauscht wird oder ob die Lücke dokumentiert bleibt.

- **S3. Empfehlung widerspricht Abschnitt 0 und folgt nicht aus Abschnitt 4 und 5 (Abschnitt 7, Z125).**
  - Abschnitt 0 (Z28–36): Lesequalität, Zuverlässigkeit des Agent-Bausteins, Kosten je Bericht, Word-Ausgabe und Zeitersparnis sind **nicht** von einem Werkzeug auf das andere übertragbar. Z125 empfiehlt den PoC auf Stack A und Stack B als Variante für den Dauerbetrieb. Nach der eigenen Regel belegt der PoC dann für B nichts von dem, was Auftragsschritt 3 prüfen soll.
  - Abschnitt 5: Stack A ist in keinem Bereich allein vorn (1b „offen zwischen A und B“, 1a „B oder C“, Stufe 2 „A oder B“). Die Empfehlung stützt sich auf „wie geplant“ und auf fehlende Firmenangaben zu B, nicht auf die Tabelle. Das steht nicht da.
  - Die Bedingung nennt nur den Word-Test. Stufe 1a (Assistent, RAG) kommt laut [[Entscheidungslog]] #12 **zuerst**, und dort führt die Notiz Stack A mit Lücke (Z88, Z101).
  - Rückfall Stack C „falls Word in A scheitert“: Word ist bei C „unklar“ (Z87, Z137).
  - **Beleg:** Notiz Z28–36, Z87–88, Z100–102, Z125; Entscheidungslog #12; Konzept B2 Abschnitt 3 („1a Wissensspeicher und Assistent“).
  - **Korrektur:** Begründung offenlegen (Stack A als Vorgabe, weil B und C nicht entscheidbar sind). Bedingung um den RAG-Test erweitern. Sagen, was der PoC auf A für B belegt und was nicht. Rückfall C an die Klärung der Word-Ausgabe binden.

**Mittel (7)**

- **M1. „23 von 50“ ist zu hoch (Abschnitt 1, Z53; Z119).** Abschnitt 2 ordnet F1–F8 nur 18 Zeilen zu (S01, S03, S04, S05, S08, S09, S10, S11, S12, S13, S14, S15, S16, S19, S24, S26, S44, S50). S17 und S46 erklärt Z67 für nicht lösbar. S21, S41 und S42 (Workflow) kommen nirgends vor. Dieselbe Unschärfe steckt in „die 20 Workflow-Zeilen“ (Z119). **Beleg:** [[Schwachstellen]] Register. **Korrektur:** „höchstens 23, zugeordnet 18“; S21, S41, S42 nennen und begründen.
- **M2. „Nur Werkzeuge, die das K.-o.-Screening überstanden haben“ (Abschnitt 3, Z70).** Langdock und Power Automate stammen aus dem Marktscan und sind nicht gegen K1–K7 geprüft. Für Langdock ist K2 nur als „die meisten Modelle“ in der EU belegt. Das Screening sagt: „Kein weiteres Werkzeug erfüllt K1 und K2 belegt“ (Abschnitt 4.3). **Korrektur:** Stack C als „nicht gescreent, K2 offen“ führen.
- **M3. Kostenzeile mischt Ebenen und Mengen (Abschnitt 3, Z78, Z80).**
  - Z18 sagt: alle Bewertungen gelten für das Zielprodukt. Z78 zeigt Pilotkosten, Z80 vergleicht sie mit dem Planwert für den Dauerbetrieb (Konzept B2 Abschnitt 6).
  - Stack C rechnet je Nutzer: Bei 5–10 Nutzern (Screening K3) sind es 145–290 € `[E]` vor Modellkosten.
  - Stack A: ohne Vektorspeicher (Z88) und Langfuse (Z117, 29 $). Stack B: Premium nur „bei Jahreszahlung“ (Marktscan), also eine zweite Vorauszahlung, die Z93 nicht nennt.
  - Mengengerüst: Z80 rechnet mit 250–360 Berichten, Z118 mit 250–500. 360 ist in Konzept B2 die für den Payback **nötige** Menge, keine Annahme zur Menge.
  - „Alle drei liegen unter 600 €“ trägt kein `[E]`.
  - **Korrektur:** Pilot- und Dauerbetriebskosten trennen, eine Menge verwenden, Aussage kennzeichnen.
- **M4. Kennzeichnung `[PM, nicht belegt]` ist unvollständig (Abschnitt 4 und 6).** Ohne Kennzeichnung und ohne Beleg in den Recherche-Notizen: Z85 Stack C („Modell liest PDF“), Z86 und Z91 Stack A und B („ja“, bei C markiert), Z88 Stack B und C, Z116 („kein Zusatznutzen“), Z117 („Protokolle reichen vermutlich“), Z119 und Z126 („billigster Weg“), Z124 („eigene Pilot-Bibliothek“). Richtig gekennzeichnet sind Vektorspeicher (Z88) und Weg zum lokalen Server (Z124). **Korrektur:** nachkennzeichnen; Z88 trägt die Bewertung und sollte belegt werden.
- **M5. Abschnitt 0 ist zu grob (Z20–36).**
  - Die Ebene **Pilot** fehlt. Die Notiz führt Pilotbedingungen (Z78, Z93) unter „Zielprodukt“. GF 2B 1.4a und CFO 2B 1.5 stellen eigene Bedingungen an den Pilot.
  - Zeile „Test“ hat keine Datenbedingung (#4). Mit echten, anonymisierten Vorgängen gilt GF 2B 1.4a.
  - Linke Spalte: „Prompts …, wenn modellneutral geschrieben“ ist nicht prüfbar; dasselbe Prompt verhält sich je Modell anders. „Ampellogik“ ist nur im regelbasierten Teil unabhängig. BL will Gelb und Rot auch dort, wo der Agent „unsicher ist“ (BL 1A 1.5), und das hängt am Modell.
  - Rechte Spalte, es fehlen: Qualität der Fundstellen im Assistenten (Go-Kriterium für 1a in Konzept B2), Aufbau ohne Entwickler (K1 und K7 des Screenings; Entwicklung mit Claude, Codex und Skripten ist Pro-Code, den das Screening wegen GF 1A 1.3 ausschließt).
  - **Korrektur:** vierte Ebene, Datenbedingung, beide Spalten nachschärfen.
- **M6. S14 als Agent-Fall in Stufe 2 (Abschnitt 2, Z62; Abschnitt 5, Z102).** Siehe #15. Die Notiz erweitert damit den Agent-Umfang über EB1–EB3 hinaus, ohne es zu sagen. **Korrektur:** S14 als „außerhalb der Stufen von Konzept B2“ führen.
- **M7. „Nicht lösbar“ mit falscher Ebene begründet (Abschnitt 2, Z67).** S46 und S48: GF 2B 1.4a gilt „während des Piloten“; Konzept B2 plant die bauAV-Anbindung als Stufe 4. Offen ist die Schnittstelle des Herstellers (CFO 1A 1.3). S17: Der XML-Import ist eine offene Datenlücke ([[Widersprüche & Datenlücken]], ergänzt 21.11.). S18, S47 und S48 sind im Register „ohne KI“ und stecken schon in den 27. **Korrektur:** „im Pilot ausgeschlossen, im Dauerbetrieb offen“; nur S17 und S46 als Workflow-Zeilen ohne Anbindung nennen.

**Leicht (9)**
- **L1 (Z80):** Schreibweise „250–360 Berichte × 300–500 Credits = 6.250–15.000 Credits/Monat“ lässt „je Jahr, ÷ 12“ weg.
- **L2 (Z78, Z93):** [[Fragen 1B – Fassung 1]], A 3.1, hat einen neueren Stand: monatliche Zahlung bei n8n möglich, jährlich 17 % günstiger, Monatspreis in € offen. Daraus rund 60 €/Monat `[E: 50 ÷ 0,83]`.
- **L3 (Z95):** „Frankfurt, klar“ gilt nur für n8n. Mistral ist „standardmäßig EU“; Sub-Prozessoren von n8n sind laut Screening nicht geprüft.
- **L4 (Z107, Z118):** Document Intelligence ist bei Stack B „ohne neuen Vertrag“, bei A und C „eigenes Azure-Abo als dritter Vertrag“. Ob ein Azure-Abo besteht, ist offen (Z132).
- **L5 (Z58–61):** S44 hat keine Stufe in Konzept B2; S15 in Stufe 1a ist abgeleitet; C2 und E2 fehlen bei den Problem-IDs.
- **L6 (Z18, Z125):** „Absprache mit dem Nutzer, 26.11.2026“ und die Änderung an #9 (Copilot Studio nicht mehr verworfen, Mistral statt „EU-Modell“) stehen nicht im [[Entscheidungslog]].
- **L7 (Z76):** „Gedächtnis: SharePoint/OneDrive“ steht bei allen drei Stacks ohne Vorbehalt. Der Vorbehalt (Widerspruch #7) kommt erst in Abschnitt 7.
- **L8 (Z115):** Zu Claude in Copilot Studio ist eine Änderung zum 09.12.2026 angekündigt (Screening Q10), also vor der Abgabe.
- **L9 (Z119):** „Prüffrage 2“ ohne Verweis.

### Typ-Prüfung
- Die Notiz hält die Einstufungen des Registers ein: 27 ohne KI, 20 Workflow, 3 Agent (S10, S14, S50).
- **Kein Workflow wird als Agent verkauft.** F1–F4 und F7 sind als Extraktion, Regeln, Entwurf, RAG und Fristen geführt, F5 allein als Agent-Baustein. Stufe 1a ist ausdrücklich „kein Agent“ (Z101), passend zu EB2 in [[Agent oder Workflow je Einsatzbereich]].
- „Nachfassen in S10“ unter F7 (Erinnerung) passt zur engeren Lesart in [[Agent oder Workflow je Einsatzbereich]].
- Einzige Abweichung: S14 in Stufe 2 (M6).
- Z119 und Z126 benennen richtig, dass ein reiner Workflow den Auftrag nicht erfüllt und der Agent-Baustein seinen Zusatznutzen erst zeigen muss.

### Konsistenz
- **Widerspruch #7 (Ablageort):** kein Verstoß. Die Notiz führt ihn als offen (Z123, Z133) und verweist auf 1B R2 3.2. Schwäche nur L7.
- **Widerspruch #2 (Pilotlaufzeit):** nicht berührt. Die Pilotkosten in Z78 sind je Monat angegeben.
- **Regel „neueste Information gilt“:** eingehalten. Alle Interview-Aussagen stammen aus Iteration 1. Einziger neuerer Stand innerhalb des Vaults: L2.
- **CFO 2B 1.5 gegen CFO 1C 1.1:** richtig getrennt (Pilot ohne Vorauszahlung, Dauerbetrieb mit Kostendach), wie im Screening berichtigt.
- **Konzept B2 Abschnitt 5 und 6:** n8n ≤ 50 €, Modell ≤ 500 €, Planwert 600 € stimmen überein.
- **Problem-IDs:** stimmen mit dem Register, bis auf L5.

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| Empfehlung: PoC mit Stack A, Stack B für den Dauerbetrieb (Z125) | „Sie testen auf dem Werkzeug, das Sie selbst für schwächer halten, und empfehlen für den Betrieb ein anderes. Nach Ihrem Abschnitt 0 ist das Ergebnis dann nicht übertragbar. Was prüft Ihr PoC technisch?“ | Vor der Festlegung Word-Ausgabe und Suche mit Fundstelle auf A **und** B prüfen (Z131, Z136). Oder PoC-Werkzeug und Zielprodukt gleichsetzen und das begründen. Mindestens: dieselben 5–10 Testfälle auf dem Zielprodukt (Z40) als feste Bedingung, nicht als „falls Zeit bleibt“. |
| Stack B „nicht wählbar“, weil Firmenangaben fehlen (Z123) | „Sie schließen die Variante, die Sie funktional vorn sehen, aus, weil Sie nicht gefragt haben. Die letzte Fragerunde ist noch nicht verschickt.“ | Antwort auf M365-Plan, Tenant-Standort und Ablageort (1B R2 3.2) in Runde 3. Die Frage zum Plan steht nicht im Entwurf (S2). |
| Agent-Baustein F5 in jedem Stack (Z62, Z119) | „Für 20 von 23 Zeilen reicht ein Workflow. Die Häufigkeit der drei Agent-Fälle kennen Sie nicht. Warum eine Agenten-Plattform bezahlen?“ | DF25 und DF24 erheben (1B R3 3.5). Im PoC an denselben Klärfällen „Workflow + Mensch klärt“ gegen „Workflow + Agent“ messen ([[Agent oder Workflow je Einsatzbereich]], Bedingung 3). |
| Stack C nur als Rückfall (Z125) | „Langdock erfüllt als einziger die Pilotbedingung der CFO (monatlich, keine Vorauszahlung) und hat Limit, Freigabe und Modell in einem Vertrag. Warum steht er hinten?“ | Die drei offenen Punkte aus Z137 beim Anbieter klären (SharePoint nur lesend, Word-Ausgabe, EU je Modell). Solange sie offen sind, ist weder „Rückfall“ noch „hinten“ begründet. |
| „Toolwahl entscheidet über 23 von 50“ (Z53) | „Ihre Werkzeuge decken 18 Zeilen, und die Wirkung hängt an S06, einer Zeile ohne KI. Wie groß ist der Anteil, den das Werkzeug wirklich trägt?“ | Zuordnung in Abschnitt 2 vervollständigen (S21, S41, S42) und die Stunden aus [[Problemkosten]] je Fähigkeit danebenstellen. |

**Nachbessern:** Projektmanager (Verfasser der Notiz). Für #30 und Z131, Z136, Z137 braucht er die `recherche`.

## Prüfung 25.11.2026 – Konzept B2 Version 3 (`05 Lösungsansätze/3 Konzept & PoC/Konzept B2 – Bürozeit der PL senken.md`)

**Prüfgegenstand:** nur die Änderungen von Version 2 zu 3 (`git diff HEAD~1`), gegen [[Ansatzpunkte W1]], [[Abgleich Konzept B2 – EB1–EB3]], [[Entscheidungslog]] #10–#12, [[Schwachstellen]] (S01, S10, S50) und die Volltexte der Iteration 1. Zeilen beziehen sich auf die Konzeptdatei.

**Stichprobe: 13 von 13 neuen oder geänderten Quellenaussagen** plus alle neuen Zahlen nachgerechnet.
Ergebnis: **10 belegt · 3 abgeleitet · 0 unbelegt · 0 falsch.** Mängel: **1 schwer · 3 mittel · 6 leicht.**
**Kurzurteil:** Rechnung und Codes tragen. Die Rahmung „Assistent als Teil von Stufe 1“ steht im Text von Abschnitt 3, ist aber in Werkzeugen, Kosten, Messung und Go-Kriterien nicht nachgezogen. Das ist der schwere Mangel.

### Beleg-Prüfung
| # | Zeile | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | 61 | Schadstoffberichte Rang 1, PoC = Ausschnitt aus einem Bereich | GF 2B 1.1 | belegt | wörtlich („größter Hebel“, „einen Ausschnitt aus einem der Bereiche“) | – |
| 2 | 61 | GF-Zwischenziele: erst Assistent (Recherche mit Quellenangabe, Textbausteine, E-Mail-Entwürfe), dann Berichtsentwurf | GF 2B 1.5 | belegt | Stufe 1 und 2 stimmen. In Zeile 75 fehlen die E-Mail-Entwürfe; „Assistent“ erfüllt das GF-Zwischenziel also nur teilweise. | E-Mail-Entwürfe nennen oder bewusst ausnehmen |
| 3 | 61, 64 | „immer nur ein internes Projekt zur Zeit“ | GF 1B 1.6a | belegt | wörtlich. Begründung des GF: „sonst bleibt das Tagesgeschäft liegen“. Das ist ein Kapazitätsargument, kein Etikettenargument (siehe Gegenposition 1). | – |
| 4 | 34 | BL ist kein Projektleiter | GF 1B 1.8a, BL 2B 1.4 | belegt | 1B 1.8a: „Rund neun Projektleiter“ getrennt vom „Fachkoordinator“ Blanco. 2B 1.4: „Der Projektleiter schreibt, ich oder ein erfahrener Kollege prüfen.“ | – |
| 5 | 75 | Vorschriften-Recherche ist unbezahlte Bürozeit | GF 1C 1.2 Nr. 6 | belegt | „Eine echte Schnitzeljagd“, unter den Zeitfressern, „die uns keiner bezahlt“ | – |
| 6 | 75 | Recherche macht „jeder für sich“ | GF 2B 1.8 Nr. 5 | belegt (Zitat ungenau) | Volltext: „Jeder sucht für sich, das Wissen bleibt in einzelnen Köpfen.“ Das Anführungszeichen-Zitat ist verkürzt und im Wortlaut falsch. | ohne Anführungszeichen oder wörtlich |
| 7 | 75 | Turnhalle im Kita-Gutachten | BL 1A 1.4 | belegt | wörtlich | – |
| 8 | 75 | Assistent schlägt „Textbausteine aus Altgutachten“ vor | BL 1A 1.4, GF 2B 1.5 | abgeleitet | GF nennt „Textbausteine“, BL nennt Copy-and-paste aus alten Berichten als **Fehlerquelle**. Dass Altgutachten die Quelle der Bausteine sein sollen, ist Schluss des Teams und nicht gekennzeichnet. | als Ableitung kennzeichnen, Spannung zu BL benennen |
| 9 | 73 | Handlungswege bei widersprüchlichen Werten: Labor fragen, Rückstellprobe, ungünstigster Wert, trennen | BL 2B 1.3 | belegt | wörtlich vollständig. Die Frage 2B 1.3 gilt allgemein (Unterlagen fehlen, Laborwerte widersprüchlich, SBB), nicht nur Nachweisen. „Für Entsorgungsnachweise“ ist die Lesart des Registers, der Hinweis „Übertragung abgeleitet“ ist eher zu streng als zu lasch. | – |
| 10 | 73 | S50 als beleggestützte Hypothese, S01 = Workflow | Schwachstellen | belegt | S01 Typ Workflow mit genau dieser Begründung, S50 mit demselben Hinweis zur Übertragung | – |
| 11 | 56, 57 | Agent-Anteil Stufe 2 „beleggestützt (S10)“ | Schwachstellen S10 | belegt | S10 ist Agent, aber nur für **unbekannte** Entsorger. Zeile 100 führt „Anfragen vorbereiten, versenden, Preisspiegel füllen“ pauschal als Agent. | Zeile 100 auf unbekannte Entsorger eingrenzen (leicht, nicht Teil der Änderung) |
| 12 | 43 | Go-Kriterien ≥ 30 % und ≥ 400 h | CFO 2B 1.5, CFO 1A 1.4 | abgeleitet | CFO 2B 1.5 nennt beides „für den Dauerbetrieb“, gemessen „im Pilotprozess“ und „hochgerechnet“. „Mindestens je Stufe“ ist Übertragung. | „je Stufe“ als Deutung kennzeichnen |
| 13 | 34 | Freigabe-/Rückfragestunden haben keinen belegten Pfeil zu B2 | Ansatzpunkte W1 | abgeleitet | stimmt mit W1 überein (dort ebenfalls abgeleitet aus dem Pfeilnetz) | – |

### Zahlen nachgerechnet
| Wert | Rechnung | Ergebnis |
|---|---|---|
| 2,4 h je Bericht | 30 % von 8 h (2.000–4.000 h ÷ 250–500) | stimmt |
| 600–1.399 h | 250 × 2,4 = 600; 0,3 × (4.000 + 662) = 1.399 | stimmt. Die 600 enthalten **kein** B3a (Untergrenze B3a = 0), die Klammer „inkl. B3a“ in Zeile 92 stimmt nur für die Obergrenze. Der Payback (2,4 h) rechnet nur B1. |
| 675–1.624 h | 600 + 75; 1.399 + 225 | stimmt |
| Anteil 29–95 % / 33–110 % / Stufe 2 15–44 % | 600 ÷ 2.070 = 29,0; 1.399 ÷ 1.472 = 95,0; 675 ÷ 2.070 = 32,6; 1.624 ÷ 1.472 = 110,3; 319 ÷ 2.070 = 15,4; 647 ÷ 1.472 = 44,0 | stimmt |
| Nötige Stunden | (L + I) ÷ Satz: 863,5 / 719,4 / 558,9 (12 Mon.); mit I × 12/18: 722,7 / 578,6 / 460,3 | stimmt (864 / 719 / 559; 723 / 579 / 460) |
| Berichtsschwellen = Stunden ÷ 2,4 | 864 ÷ 2,4 = 360; 719 ÷ 2,4 = 299,6 → 300; 559 ÷ 2,4 = 232,9 → 233; 460 ÷ 2,4 = 191,7 → 192; **723 ÷ 2,4 = 301,25; 579 ÷ 2,4 = 241,25** | stimmt bis auf Rundung: bei 301 bzw. 241 Berichten fehlen 0,6 h. Streng gerundet 302 und 242. Damit wird auch die „bindende Menge 241–360“ streng 242–360. |
| 415 Berichte bei 3 Beteiligten | 995 ÷ 2,4 = 414,6 → 415; 995 ÷ 2,7 = 368,5 → 369 (Konzept: 370) | stimmt, mit Freigabestunde streng 369 |
| Stufe 2: 19–38 % | 400 ÷ (319 ÷ 0,3) = 400 ÷ 1.063 = 37,6 %; 400 ÷ (647 ÷ 0,3) = 400 ÷ 2.157 = 18,5 % | rechnerisch richtig, trägt aber nur auf den alten Cluster (siehe Mangel 2) |
| Kostensicht-Zeile | 815 ÷ 2,4 = 340; 656 ÷ 2,4 = 273 | in der Zeile nicht umgerechnet |

**Lesart gegen Tabelle:** „Bei 250 Berichten hält nur Fall B beide Grenzen“ (Fall B 233 und 192 ≤ 250; Planfall 300 > 250, 241 ≤ 250; Fall A beide > 250): stimmt. „Ab rund 360 Berichten in jedem Fall 12 Monate“: stimmt. Lesart und Tabellen passen zusammen.

### Mängel
**Schwer (1)**
1. **Assistent ist in Stufe 1 aufgenommen, aber nicht durchgezogen (Zeilen 56, 61, 75, 123–133, 148–153, 205–213, 227–236).** Der Assistent hat keine Zeile bei Werkzeugen (kein Wissensspeicher mit Pflege, keine Suche über Vorschriften; „C Gedächtnis“ nennt nur Altgutachten und Prüfregeln), keine Kosten (Pilotrahmen unverändert 10 T€, ein Tag je Woche, I = 28.720 €), keine Baseline-Zeile (W1 Offene Punkte Nr. 4 verlangt „Recherchezeit“ in der Aufschreibung, im Konzept steht sie nur in Zeile 75), kein Go- oder Abbruchkriterium und keinen Offen-Punkt in Abschnitt 9. Der Assistent bringt 0 anrechenbare Stunden. Dazu: Der Pilot misst K1 (Bericht), der Assistent läuft im selben Pilot mit denselben Beteiligten. Damit ist die Aussage „ein internes Projekt zur Zeit bleibt gewahrt“ (Zeile 61) nur im Etikett belegt, nicht im Aufwand. Siehe Gegenposition 1.

**Mittel (3)**
2. **Stufe 2 rechnet noch mit dem alten Cluster (Zeilen 57, 104, 120).** Die Tabelle in Abschnitt 4 und die Wirkung zeigen 319–647 h (15–44 %). W1 führt EB3 nur mit B5 (360–750 h Prozessstunden, 108–225 h bei 30 %) und die Nachweis-Vorprüfung ausdrücklich nicht als Bereich. Für B5 allein bräuchte die 400-h-Hürde 53–111 % (400 ÷ 750; 400 ÷ 360), also kaum erreichbar. Die Aussage „400 h wären mit 19–38 % erreichbar“ gilt nur, wenn B3b, E1, B6, B11 mitzählen, genau der Teil, der in W1 als vorläufig gilt. Zeile 104 erwähnt „vorläufige Zahlen“, die Tabelle in Zeile 120 und die Entscheidungsaussage (Zeile 122 „Mit Stufe 2 ist es möglich“) nicht.
3. **Tabelle zerrissen (Zeilen 159–164).** Der neue Absatz „In Klammern: …“ steht zwischen Fall B und der Zeile „Kostensicht (Planfall)“. Die Zeile verliert ihre Tabelle (Obsidian zeigt sie als Fließtext), und ihre Werte 815 und 656 h sind nicht in Berichte umgerechnet (340 und 273 bei 2,4 h). Die Klammerwerte stehen zudem in derselben Zelle wie die Hauptwerte, ohne Spaltenkopf.
4. **Go-Kriterium „je Stufe“ ist Deutung (Zeile 43).** Die CFO nennt 30 % und 400 h für den Dauerbetrieb im Pilotprozess, nicht je Stufe, und „hochgerechnet“. Für Stufe 1 und 2 ist das plausibel, aber nicht belegt. Siehe #12.

**Leicht (6)**
5. Rundung der Schwellen 301 und 241 (streng 302 und 242), betrifft die Spanne 241–360 in Zeilen 94 und 227 und die Zahl 370 (streng 369) in Zeile 169.
6. Zeile 92 „inkl. B3a“: Die Untergrenze 600 enthält kein B3a, der Payback rechnet nur B1. Das sollte im selben Satz stehen.
7. Zitat „jeder für sich“ (Zeile 75) ist nicht wörtlich (siehe #6).
8. Begriffskonflikt: „Assistent (RAG)“ in Stufe 1 gegen „Level 2 ‚Assistant‘“ (Zeile 89, Autonomiestufe nach Impuls 2) und „je Stufe ein Agent“ (Zeile 133). Stufe 1 enthält jetzt einen Nicht-Agent.
9. Textreste: Frontmatter `quelle` und Zeile 239 nennen [[Ursachen-Cluster]] ohne Hinweis, dass es für W1 abgelöst ist; Zeile 114 führt noch die Cluster-Logik („Die Cluster überschneiden sich“); Zeile 20 „Abgleich mit den S-Nummern steht noch aus“ stimmt nicht mehr, S01, S10 und S50 werden jetzt genannt. Zeile 100 führt die ganze Entsorger-Korrespondenz als Agent (nur unbekannte Entsorger sind es, S10).
10. Der Abgleich-Text sagt noch „Am Konzept selbst ist nichts geändert“ (andere Datei, vom Projektmanager zu aktualisieren).

### Typ-Prüfung
Gegen `KI-Agent vs. Chatbot vs. Workflow` („Steht der Lösungsweg vorher fest?“):
- **Stufe 1:** Workflow für Daten, Regelprüfung, Entwurf: richtig. Agent nur für S50 (Zeile 73): vertretbar als beleggestützte Hypothese, Häufigkeit offen, wird offen gesagt. Laborlayout ist jetzt zu Recht Workflow (S01). Der Assistent ist als RAG und ausdrücklich „kein Agent“ geführt (Zeile 61): richtig. **Kein Workflow wird als Agent verkauft.**
- **Stufe 2:** Agent für **unbekannte** Entsorger (S10) vertretbar. Anfragen an bekannte Entsorger und Preisspiegel füllen (Zeile 100) sind Workflow. Zeile 57 sagt „beleggestützt“, Zeile 100 sagt pauschal „Agent“: Einschränkung fehlt.
- **Stufe 3 und 4:** ohne KI, korrekt.

### Konsistenz
- Zahlen: alle neuen Werte stimmen untereinander (Wirkung, Anteil, Schwellen, Lesart), bis auf die Rundung (#5) und die zerrissene Tabelle (#3). 241–360 stimmt mit [[Entscheidungslog]] #12 überein.
- Regel „neueste Information gilt“: Der Konflikt zwischen Konzept (Version 2) und W1 ist zugunsten von W1 aufgelöst, Freigabe nur als Bedingung ist durchgängig (Zeilen 34, 56, 92, 155, 168–169, 227). Kein Rest einer festen Freigabeersparnis gefunden.
- Reste der alten Version, die der neuen widersprechen: **keine**, was Assistent in Stufe 3, Agent für Laborlayout und Freigabe als feste Ersparnis betrifft (gesucht, nicht gefunden). Reste anderer Art siehe Mangel 9. Die Baseline in Abschnitt 8 nennt für Stufe 1 weiter nur Berichte (siehe Mangel 1).
- Problem-IDs, S-Nummern und Codes: gleich wie in Schwachstellen und Ansatzpunkte W1.

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| **Assistent als Teil von Stufe 1 hält „ein internes Projekt zur Zeit“ ein** (Zeile 61) | Der GF meint Kapazität („sonst bleibt das Tagesgeschäft liegen“, GF 1B 1.6a), nicht ein Etikett. Wissensspeicher aufbauen, Vorschriften-Korpus pflegen (BL fürchtet veraltete Grenzwerte, BL 1B 1.7b), Bericht-Workflow, Agent und Assistent laufen im selben Pilot mit denselben Leuten, im Rahmen von höchstens 10 T€ und einem Tag je Woche. Das ist ein Projekt mit zwei Lieferobjekten, nicht eines. Wenn der Pilot hakt, ist unklar, ob Bericht oder Assistent schuld. | Aufwand des Assistenten gesondert beziffern und im Pilotrahmen zeigen. Meilenstein 1a (Bericht, K1) und 1b (Assistent) mit eigenem Go. Frage in Runde 3: „Zählt der Assistent im selben Pilot für Sie als ein Projekt?“ |
| **Assistent „zuerst“** | Im Ablauf steht er als Schritt 3a hinter dem Bericht, „zuerst“ ist nur ein Wort. Der GF meint eine Reihenfolge der Lieferung (GF 2B 1.5: „Nach jeder Stufe eine klare Entscheidung“). In Version 3 gibt es keine Entscheidung nach dem Assistenten. | Reihenfolge innerhalb Stufe 1 festlegen (Wissensspeicher und Assistent zuerst, dann Bericht) oder offen sagen, dass der Assistent nur mitläuft. |
| **Freigabestunde nur als Bedingung** | CFO und GF: Der Engpass ist die Prüfung (BL 1B 1.7a, heute Stau bei Ausfall). Ohne Freigabestunde rechnet man den Engpass weg und unterschätzt den Nutzen. Umgekehrt: mit ihr rechnet man Stunden von Blanco ein, der kein PL ist. | CFO-Frage, ob BL-Stunden zählen; Baseline mit Prüfzeit und Liegezeit (steht in Abschnitt 8). Beide Varianten stehen schon in den Tabellen. |
| **Stufe 2 erreicht die 400 h** (19–38 %) | Der Hauptteil von Stufe 2 in W1 ist nur B5 (108–225 h bei 30 %). Die Nachweis-Seite ist vorläufig und kein Bereich. 400 h sind dann nur mit über 50 % Ersparnis erreichbar. | Stufe 2 getrennt für B5 und für Nachweis-Vorprüfung rechnen; Mengen B5 und Zahl der Fraktionen in Runde 3 erfragen. |
| **Berichtsmenge 241–360** | Die Schwelle hängt an 250–500 Berichten, die niemand belegt (Annahme 2). | Frage 1B R2 3.1, Baseline aus echten Zahlen. |

### Rückmeldung
- Stufen: 10 belegt · 3 abgeleitet · 0 unbelegt · 0 falsch.
- Nachbessern: Konzeptverantwortlicher (Projektmanager mit Analyst), Mängel 1 bis 4 vor Tor 2.

---
## Nachprüfung und Vergleich 25.11.2026 – Konzept B2 V2 und Ansatzpunkte W1

**Prüfgegenstand:** [[Konzept B2 – Bürozeit der PL senken]] V2 (im Folgenden „B2“) und [[Ansatzpunkte W1]] (im Folgenden „AP“, Einsatzbereiche EB1–EB3). Geprüft gegen die Volltexte der Iterationen 1 und 2, [[Problemnetz]] (Pfeiltabelle), [[Problemkosten]], [[Annahmen & Basiswerte]], [[Schwachstellen]] (Kopfbox, Register S01/S10/S14/S50), [[Widersprüche & Datenlücken]], [[Entscheidungslog]] #8–#11 und `03 Interviews/Iteration 3/Fragen 1B – Fassung 1.md`. Simulierte Rollenaussagen (Tor 1, #11) zählen nicht als Quelle. Zeilenangaben beziehen sich auf die jeweilige Datei. Bewertungen, die von einer offenen Frage der Runde 3 abhängen, tragen die Fragennummer in eckigen Klammern, z. B. [R3 3.5].

**Stichprobe:** 60 Aussagen (B2: 35, AP: 25), Vorrang für Aussagen, auf denen Zahlen, Agenteneinstufung und Pflichtziel aufbauen.

| Stufe | B2 | AP | Summe |
|---|---|---|---|
| belegt | 27 | 20 | 47 |
| abgeleitet | 4 | 4 | 8 |
| unbelegt | 4 | 1 | 5 |
| falsch | 0 | 0 | 0 |

Drei Zitate sind inhaltlich belegt, stehen aber als Paraphrase in Anführungszeichen (B2 Z. 105, Z. 201; AP Z. 223). Sie sind als „belegt“ gezählt und unten als leichte Mängel geführt.

### Teil 1a – Nachprüfung Konzept B2 V2

**Alte Mängel**

| Mangel (Prüfung vorher) | Status | Befund |
|---|---|---|
| S1 Agent im PoC nicht belegt | **teilweise behoben** | Drei Klärfälle (Z. 70–73). Nur „widersprüchliche Werte oder fehlende Unterlagen“ (Z. 72) entspricht einem belegten offenen Weg (S50: GF 2B 1.7, BL 2B 1.5, BL 1B 1.1d, BL 2B 1.3). „Unbekanntes oder abweichendes Laborlayout“ (Z. 71) widerspricht der Register-Einstufung S01 = Workflow (Labore bekannt und endlich, BL 1A 1.3; kein unbekanntes Layout belegt). Textbausteine (Z. 73) sind RAG, also Workflow. Häufigkeit der Klärfälle offen, in der Box Z. 77–78 ehrlich benannt [R3 3.4, R3 3.5]. Herabgestuft auf mittel. |
| S2 Payback-Rechnung | behoben | Nachgerechnet: Fall A 864/723 h, Planfall 719/579 h, Fall B 559/460 h, Kostensicht 815/656 h; bindende Berichtsmengen 320/268, 266/214, 207/170. Drei Beteiligte: I = 47.440 € → 995 h ≈ 368 Berichte. L8 genannt [R2 3.5]. |
| S3 Stufe 0 / Checkliste | behoben | Prüf-Checkliste ist Vorarbeit, fertig vor der Baseline (Z. 65). |
| M1 Summenregel | **teilweise** | Regel korrekt (Z. 113), aber Z. 121 „Mit Stufe 2 ist es möglich“ setzt genau die Summe voraus, die Z. 113 verbietet. |
| M2 Planwert | behoben | 1.025–2.050 h, nachgerechnet. |
| M3 Prüfzeit | weitgehend | 50 % aufgenommen; die Schwelle, ab der Prüfzeit den Gewinn aufzehrt, fehlt. |
| M4 Soft Benefit | behoben | |
| M5 Budget | weitgehend | „Spielraum, kein freies Budget“; je Pilot eigene Freigabe. |
| M6, M7 | behoben | |
| M8 Baseline | behoben | 4 Wochen Aufschreibung (CFO 1C 1.3). |
| L1–L4, L7, L8, L10, L11, L13 | behoben | L10 jetzt BL 1B 1.1d. |
| L5 Assistent | behoben | In Stufe 3, Abweichung von GF 2B 1.5 (dort Stufe 1) begründet. |
| L6, L9 | behoben / weitgehend | Umdeutung bei L6 nicht ausdrücklich gekennzeichnet. |
| L12 Datenschutz | weitgehend | Anonymisierung (GF 2B 1.4a) und Bundesobjekte ergänzt [R2 3.3]. |
| L14 Nacharbeit | teilweise | Z. 208 „steigen nicht“ ist schwächer als GF 2B 1.2 („müssen weniger werden“) [R3 3.2]. |
| Kennzeichnung „≥ 30 % / ≥ 400 je Stufe“ als Teamregel | **nicht behoben** | Z. 41 nennt CFO 2B 1.5 als Quelle. Die CFO spricht vom Pilotprozess, nicht von Stufen; „je Stufe“ ist Teamregel. |

**Beleg-Stichprobe B2 (Auszug, tragende Aussagen)**

| # | Zeile | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | 32, 54, 90 | Freigabe 250–750 h gehört zur Wirkung | Ann.17, A3 | **unbelegt** (als Wirkung auf W1) | Kein Pfeil A3 → B2 im Netz; Prüfer ist BL „oder ein erfahrener Kollege“ (BL 2B 1.4), BL ist Fachkoordinator, kein reiner PL (GF 1B 1.8a); #10 schließt Freigabestunden ohne B2-Pfeil aus. Dass die Freigabe um 30 % sinkt, steht nirgends. | Freigabe getrennt ausweisen, nur netto zählen (wie AP Z. 223) [R3 3.1] |
| 2 | 154 | 2,7 h je Bericht bei 30 % | Ann.2, Ann.17 | abgeleitet | Rechnung 30 % × 9 h = 2,7 h stimmt, Wortlaut „30 % von 8 h + 1 h Freigabe“ liest sich wie 3,4 h. Ohne Freigabe 2,4 h; bindende Menge dann 241–360 Berichte statt 214–320. | Formel eindeutig schreiben, Variante ohne Freigabe zeigen |
| 3 | 71 | Klärfall unbekanntes Laborlayout (Agent) | BL 1A 1.3 | **unbelegt** (als offener Weg) | Volltext: jedes Labor eigenes Layout, aber bekannte Labore; Register S01 = Workflow | Streichen oder als Workflow führen [R3 3.4] |
| 4 | 72 | Klärfall widersprüchliche Werte / fehlende Unterlagen | BL 2B 1.3, BL 1B 1.1d, GF 2B 1.7 | belegt / abgeleitet | Offener Weg belegt (Altgutachten recherchieren, BL 2B 1.3); Übertragung aus dem Nachweisblock auf den Bericht ist Ableitung | Als Übertragung kennzeichnen; Häufigkeit [R3 3.5] |
| 5 | 41 | ≥ 30 % / ≥ 400 PL-h „je Stufe“ | CFO 2B 1.5 | abgeleitet | CFO: „im Pilotprozess“; „je Stufe“ ist Teamregel | als Teamregel kennzeichnen |
| 6 | 65 | „eine einzige Grenzwerttabelle mit Datum“ | BL 1A 1.3 | abgeleitet | Volltext: BL pflegt Grenzwerttabellen (Plural) selbst; „eine einzige“ ist Teamvorschlag | kennzeichnen |
| 7 | 105 | „sucht jeder für sich“ | GF 2B 1.8 | belegt | Wortlaut „Jeder sucht für sich“ | Zitat angleichen |
| 8 | 121 | Viertel „mit Stufe 2 möglich“ | – | **unbelegt** | Setzt Summe voraus, die Z. 113 ausschließt; Untergrenze verfehlt auch mit Summe (siehe Pflichtziel) | Satz streichen oder als nachrichtliche Summe kennzeichnen |
| 9 | 201 | „der Laden soll nicht an mir hängen“ | GF 1B 1.5a | belegt | Wortlaut „dass der Laden nicht mehr an mir hängt“ | Zitat angleichen |
| 10 | 208 | Nacharbeit „steigen nicht“ | CFO 2B 1.5 | belegt | CFO: keine höhere Fehlerquote; GF 2B 1.2 strenger | GF-Ziel ergänzen [R3 3.2] |
| 11 | 212 | Rest-Blocker Terminfindung | Ursachen-Cluster | **unbelegt** (als Blocker der Startzeit) | BL 1B 1.1b nennt 2–3 Wochen Warten bei der Terminfindung, ein Zusammenhang mit der Startzeit (GF 1C 1.3) ist nicht ausgesagt | als Annahme kennzeichnen |
| 12 | 62 | GF-Persona als Mitbegründung | – | – | als Persona gekennzeichnet, vertretbar; zählt nicht als Beleg | – |
| 13 | Pilotrahmen | Blanco + 1–2, ≤ 3 Monate, 10 T€, 1 Tag/Woche, anonymisiert, Parallelbetrieb | GF 2B 1.4a | belegt | stimmt | – |
| 14 | Pilotrahmen | 6 Monate, 12 T€ intern, Payback 12/18 | CFO 1A 1.1 | belegt | stimmt; Widerspruch #2 offen [GF 1B 3.1] | – |
| 15 | Messung | 20–30 echte Vorgänge, inkl. Prüfzeit, 60 €/h | CFO 1A 1.4 | belegt | stimmt | – |
| 16 | Baseline | Fallzahlen ja, Minuten nein; 4 Wochen | CFO 1C 1.3 | belegt | stimmt | – |
| 17 | Datenschutz | EU-Server, AV-Vertrag, kein Training; DATEV tabu | CFO 2B 1.3a/b | belegt | stimmt | – |
| 18 | Kosten | 20–30 T€ Dauerbetrieb | CFO 2B 1.4 | belegt | stimmt | – |
| 19 | Fehler | Fehlerklassiker, „automatische Vorprüfung“ | BL 1A 1.4 | belegt | stimmt | – |
| 20 | Anforderungen | Quelle je Wert, Ampel, Word, Vier-Augen | BL 1A 1.5 | belegt | stimmt | – |

Zeile 12 ist in der Zählung als belegt geführt, weil die Persona korrekt als Persona gekennzeichnet ist. Die übrigen 15 geprüften B2-Aussagen (u. a. GF 1A 1.1, 1A 1.4, 1B 1.2b/c, 1B 1.4b, 2B 1.4b, 2B 1.5; BL 1B 1.1b, 1B 1.2, 1C 1.3, 2B 1.4, 2B 1.5; CFO 1C 1.1, 2B 1.2, 2B 1.5) sind belegt.

**Neue Mängel B2 V2**
- **Mittel:** Freigabe als PL-h in der Wirkung (Z. 32, 54, 90, 154). Ohne Netzpfeil, gegen #10, Prüfer nicht zwingend PL. Ohne Freigabe steigt die bindende Berichtsmenge um rund 12 % (Planfall 214 → 241, Fall A 268 → 301 bzw. 320 → 360).
- **Mittel:** Pflichtziel bei 30 % nicht erfüllt, Darstellung Z. 121 („nur im oberen Bereich“, „mit Stufe 2 möglich“) verdeckt das.
- **Mittel:** Laborlayout als Agent-Klärfall (Z. 71) gegen Register S01 = Workflow.
- **Leicht:** Z. 154 Formelwortlaut; Z. 65 Teamvorschlag ungekennzeichnet; Z. 105 und Z. 201 Paraphrase in Anführungszeichen; Z. 212 Terminfindung ungekennzeichnet; Z. 41 Teamregel ungekennzeichnet.
- **Hinweis, kein Mangel:** Bis 16.12.2026 ist eine CFO-gerechte Messung (20 Berichte Baseline, 1–3 Monate, Z. 191) nicht möglich. Machbar ist ein technischer Durchstich mit Testdaten (BL 2B 1.5). Das Konzept sagt das nicht ausdrücklich.

### Teil 1b – Nachprüfung Ansatzpunkte W1

**Alte Mängel 1–15:** alle behoben. Stichworte: 1 AP2 aufgelöst, gleiche Regel für alle · 2 C3 → B2 als Vorschlag gekennzeichnet, Messbarkeit geteilt (Z. 61) · 3 600 h · 4 BL 1A 1.3 · 5 Z. 61, 200 · 6 Z. 105, 165, 171, 213 · 7 Z. 161–162 · 8 Z. 164 · 9 Z. 70 · 10 Z. 50 · 11 Z. 49, netzkonform · 12 Z. 44–45 · 13 Z. 68 · 14 Z. 124, 184 · 15 werkzeugneutral, AP5 getrennt. Die Altfehler in [[Problemnetz]] (C4) und [[Entscheidungslog]] #9 sind nicht mehr vorhanden.

**Schwerpunkte des Auftrags**
- **EB2 und Pfad C3 → B2:** Der Pfad ist als Vorschlag gekennzeichnet (kein Netzpfeil), die Messbarkeit geteilt. Aber Z. 18 schreibt in der Übersicht nur „neu C3 → B2“ neben belegten Pfeilen; die Recherchezeit ist „nicht beziffert“. Belegte B2-Stunden für EB2: **0**. Rückfragen (383–767 h, Ann.7 nachgerechnet) und Einarbeitung wirken über A3 → A2, nicht über B2. Z. 142: RAG, „Agenteneignung offen“. Nach Kopfbox ist RAG Workflow. EB2 erfüllt damit das eigene Kriterium (3) „plausibler Agentenanteil“ nicht.
- **Zahlen Abschnitt 6:** stimmen. 294–828 + 58–175 + 18–72 = 370–1.075 h, 30 % = 111–323 h; B7 48–288 h; Ann.7 10 × 230 × 5–10 min × 2 = 383–767 h; EB3 240–500 × 1,5 h = 360–750 h, 30 % = 108–225 h.
- **Abschnitt 10:** Kein Simuliertes als Fakt. Alle Codes geprüft (GF 1A 1.4, CFO 2B 1.5, CFO 1A 1.4, GF 2B 1.1, GF 1B 1.2b, BL 1B 1.6a, GF 2B 1.4a, GF 2B 1.5), Übertragungen gekennzeichnet, Rechenbeispiel 750 h × 60 % = 450 h korrekt.

**Beleg-Stichprobe AP (Auszug)**

| # | Zeile | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | 18 | EB2-Pfad „belegt“ | Netz | abgeleitet | C3 → B2 ist Vorschlag, im Text Z. 61 korrekt, in der Übersicht nicht | Übersicht angleichen |
| 2 | 121 | „Ein Widerspruch ist das nicht“ (Pilotlaufzeit) | GF 2B 1.4a, CFO 1A 1.1 | abgeleitet | [[Widersprüche & Datenlücken]] #2 führt die Laufzeit als offenen Widerspruch | angleichen [GF 1B 3.1] |
| 3 | 142 | EB2 RAG, Agenteneignung offen | Kopfbox | belegt (Selbstauskunft) | nach Kopfbox Workflow | siehe Mängel |
| 4 | 223 | „inklusive Prüf- und Korrekturzeit“ | CFO 1A 1.4 | belegt | Wortlaut „inklusive der Zeit, die jemand braucht, um die Ergebnisse der KI zu prüfen und zu korrigieren“ | Zitat angleichen |
| 5 | 228 | Fallzahl-Auszug aus bauAV | CFO 1A 1.4 | **unbelegt** (Code) | Fallzahlen aus bauAV stehen in CFO 1C 1.3 | Code ändern [R2 3.1] |
| 6 | 228 | „Weit über die Hälfte …“ Abrufe | GF 1B 1.2b | belegt | stimmt | – |
| 7 | 229 | Anlagengenehmigung „nicht prüfbar, extern“ | BL 1B 1.6a | abgeleitet | BL 2B 1.2 nennt die Genehmigung als Prüfschritt; Einstufung „nicht prüfbar“ ist Teamschluss | als Ableitung kennzeichnen |
| 8 | 229 | Spiegeleinträge fachliches Urteil | BL 2B 1.4 | belegt | stimmt | – |
| 9 | 230 | Excel und Outlook je PL, kein Warnsystem | BL 1B 1.6a | belegt | stimmt für B6/E1; für B11 (Mengenbilanz) gilt BL 1B 1.4b/1.6b | Code für B11 ergänzen |
| 10 | 233 | Sonderfälle (vertauschte Nummern, widersprüchliche Werte) gehen an den Menschen | BL | abgeleitet | als offene Frage gemeint, liest sich als Fakt; vertauschte Nummern sind nach BL 2B 1.4 ein delegierbarer Abgleich | als Frage formulieren [R3 3.5] |
| 11–25 | div. | Rahmen, Hürden, Mengen | GF 2B 1.4a/b, 2B 1.5, 1C 1.1, 1B 1.8a; CFO 2B 1.5, 1A 1.1, 2B 1.2; BL 1B 1.3, 1B 1.6a, 2B 1.4, 2B 1.6, 1A 1.2 | belegt | stimmen | – |

**Neue Mängel AP**
- **Mittel:** EB2 ohne Agentenanteil (Z. 142) und ohne belegte B2-Stunden (Z. 18). Nach Auftrag (KI-Agenten) und eigenem Kriterium (3) angreifbar.
- **Leicht:** Z. 18 Pfad als belegt dargestellt; Z. 121 gegen Widerspruch #2; Z. 223 Paraphrase in Anführungszeichen; Z. 228 Code; Z. 229 Ableitung ungekennzeichnet; Z. 230 B11-Code; Z. 233 Fakt oder Frage unklar.

### Teil 2 – Kriterientabellen

Kennzeichnung in Spalte „Engpässe/Effekte“: [belegt: Code] · [abgeleitet: aus Codes] · [Annahme]. Annahmen und Ableitungen zusätzlich als Frage mit Adressat.

**Konzept B2 (Stufe 1 = PoC Bericht; Stufe 2 Entsorgung; Stufe 3 Assistent)**

| Kriterium | Befund | Bewertung |
|---|---|---|
| 1 Wirkung auf W1 (nur Netzpfeile) | Stufe 1: B1 + B3a über B2 → W1 = 600–1.399 h bei 30 %. Mit Freigabe (kein Pfeil) 675–1.624 h. Stufe 2: 319–647 h. Doppelzählung: Summe nach Z. 113 unzulässig, Z. 121 nutzt sie trotzdem; Freigabe in Cluster a, Rückfragen in Cluster e, keine Doppelung zwischen a und e. | teilweise; Freigabe als Netz-fremde Wirkung abziehen |
| 2 CFO-Hürden | ≥ 30 % inkl. Prüfzeit: Messdesign vorhanden. ≥ 400 PL-h: Stufe 1 erreicht 400 ab 167 Berichten (mit Freigabe 148), Ann.2 250–500. Payback ≤ 12: bindende Menge 214–320 (ohne Freigabe 241–360) [R2 3.1, R2 3.5, GF 1B 3.2] | erreichbar im Planfall, nicht gesichert |
| 3 Leitplanken | Probenahme und Fachbauleitung beim Menschen (GF 1C 1.1); Vier-Augen bleibt (BL 1A 1.5); nichts ungeprüft (GF 2B 1.4a); EU, AV, kein Training (CFO 2B 1.3b); bauAV/DATEV unberührt | erfüllt [R2 3.3] |
| 4 Agent-Anteil | Ein belegter offener Weg (Klärfall Z. 72, S50). Layout-Fall (Z. 71) Workflow, Textbausteine RAG. Kern des PoC ist Workflow. | knapp erfüllt, abhängig von Häufigkeit [R3 3.5] |
| 5 Belegdichte | hoch; 4 unbelegte Stellen von 35, alle in tragenden Aussagen (Freigabe, Layout, Z. 121, Z. 212) | gut, mit gezielten Lücken |
| 6 PoC bis 16.12.2026 | Technischer Durchstich mit Testdaten (BL 2B 1.5) möglich; Baseline 4 Wochen und 20–30 echte Vorgänge nicht möglich | teilweise |
| 7 Engpässe und Effekte | siehe Liste unten | – |

**Ansatzpunkte W1 (EB1, EB2, EB3 und als Ganzes)**

| Kriterium | EB1 Berichtsentwurf | EB2 Recherche | EB3 Entsorgung/Nachweise | Ganzes |
|---|---|---|---|---|
| 1 Wirkung W1 | 600–1.399 h bei 30 % (B1 + B3a), Freigabe nur netto (Z. 223) – netzkonform | 0 belegte h über B2; Rückfragen/Einarbeitung über A3 → A2 | 108–225 h bei 30 % (B5) | nachrichtlich 708–1.624 h; keine Summe mit EB2 |
| 2 CFO-Hürden | 400 h ab 167 Berichten; Payback wie B2 ohne Freigabe [R2 3.1, R2 3.5] | nicht prüfbar (unbeziffert) | 400 h nicht erreichbar (max. 225 h) | 400-Hürde nach #10 erst Go-Kriterium Dauerbetrieb |
| 3 Leitplanken | erfüllt | erfüllt (Quelle je Antwort) | erfüllt, Entscheidung beim Bauherrn (BL 1B 1.3) | erfüllt [R2 3.3] |
| 4 Agent-Anteil | Klärfälle wie B2 (S50) [R3 3.5] | **nicht erfüllt** (RAG = Workflow) | Entsorgeranfragen bei unbekannten Entsorgern (S10), SBB-Nachforderung (S14): belegt | 2 von 3 Bereichen |
| 5 Belegdichte | hoch | Pfad nur Vorschlag | hoch | gut |
| 6 PoC bis 16.12. | wie B2 (Durchstich) | Durchstich technisch leicht, Nutzen nicht messbar | nicht als PoC vorgesehen | EB1 einziger PoC-Kandidat |
| 7 Engpässe | siehe Liste | | | |

**Pflichtziel: GF-Viertel 1.472–2.070 PL-h (GF 1C 1.1)**

| Fassung | bei 30 % | Planwert 51,25 % (nur B1, 4,1 h/Bericht) | erfüllt? |
|---|---|---|---|
| B2 Stufe 1 | 675–1.624 h (mit Freigabe); 600–1.399 h netzkonform. 1.472 h nur mit allen Obergrenzen ab ≈ 453 Berichten; 2.070 h innerhalb Ann.2 nicht erreichbar | 1.025–2.050 h; Untergrenze ab 359, Obergrenze ab 505 Berichten (über Ann.2) | **nein** |
| B2 Stufe 1 + 2 (nachrichtlich, Summe nach Z. 113 unzulässig) | 994–2.271 h; Untergrenze verfehlt | nicht definiert | nein |
| EB1 | 600–1.399 h; verfehlt auch die untere Zielgrenze | 1.025–2.050 h | **nein** |
| EB1 + EB3 (nachrichtlich) | 708–1.624 h | nicht definiert | nein |
| EB2 | 0 belegte h | nicht definiert | nein |

Hinweis zur Rechnung: Mit 2,7 h je Bericht wären 545 bzw. 767 Berichte nötig, mit 2,4 h 613 bzw. 863. Beides liegt über Ann.2 (höchstens 500). Alle Zahlen hängen an Ann.2 [R2 3.1].

**Zielkonflikt mit #10 (benannt, nicht aufgelöst):** Das Pflichtziel wirkt wie eine Schwelle von rund 1.472 h, das 3,7-Fache der 400-h-Hürde. #10 hat die 400-h-Schwelle beim Finden ausdrücklich ausgesetzt. Das Pflichtziel schließt dagegen jeden Einzelbereich beider Fassungen aus und setzt eine Summe voraus, die beide Fassungen selbst für unzulässig halten.

### Teil 3 – Widersprüche zwischen den Fassungen

| | Volltext | Netz | näher dran |
|---|---|---|---|
| **(a) Freigabe-Stunden** | Prüfer ist BL „oder ein erfahrener Kollege“ (BL 2B 1.4), also teils PL-Zeit ([[Problemkosten]] Z. 426). CFO misst „inklusive“ Prüf- und Korrekturzeit (CFO 1A 1.4). Eine Senkung der Freigabe um 30 % sagt niemand. | kein Pfeil A3 → B2; #10 schließt Freigabestunden aus | **AP** (Nettologik Z. 223 ist netz- und CFO-konform). B2 rechnet eine unbelegte Ersparnis. Zusätzlich inkonsistent: Problemkosten Z. 426 zählt Freigabe als PL-Zeit, #10 nicht. Frage, wer mit welchem Anteil prüft, fehlt in Runde 3 (R3 3.1 fragt nur die Dauer). |
| **(b) Zuschnitt** | GF 2B 1.5 bündelt in Stufe 3 Entsorgeranfragen, Angebotsvergleich und Nachweise; GF 1A 1.1 nennt Bericht und Abfallmanagement. Assistent steht beim GF in Stufe 1, bei B2 in Stufe 3. | B5 eigener Knoten, kein Pfeil B5 → E1 | Volltext eher **B2**, Netz eher **AP**. Für den Bericht (EB1 = Stufe 1) gleich. Offen. |
| **(c) Stufe 0, Checklisten, Baseline** | Checkliste „nur im Kopf und als halb gepflegte Word-Datei“ (BL 2B 1.4); Baseline-Pflicht (CFO 2B 1.2) | B10 → B2 | Kein Widerspruch mehr zu Stufe 0 (in B2 V2 aufgelöst). Verbleibend: B2 setzt die Checkliste **vor** die Baseline (Wirkung nicht dem PoC zugerechnet), AP zählt sie **zum** Bereich EB1. Unterschiedliche Messlogik, beide vertretbar; muss im Bericht einheitlich sein. |
| **(d) #8 gegen #10** | CFO 2B 1.5: 400 PL-h für den Dauerbetrieb | – | #10 weicht offen und begründet von #8 ab; AP setzt #10 um. B2 zitiert #8 (Z. 59) und rechnet „≥ 400 je Stufe“ als Go-Kriterium; mit #10 vereinbar, weil Dauerbetrieb gemeint ist, aber nicht als Teamregel gekennzeichnet. Kein Sachkonflikt mehr, nur Kennzeichnung. |

### Engpässe, Neben- und Folgeeffekte

| Effekt | Kennzeichnung | Frage (Adressat) |
|---|---|---|
| BL ist zugleich Prüfer, Pilotbeteiligter, Checklistenautor und Ansprechpartner für Rückfragen | [belegt: BL 2B 1.4, GF 2B 1.4a, BL 1B 1.7a/b] | – |
| Engpass wandert vom Schreiben in die Freigabe | [abgeleitet: BL 1A 1.5, BL 1B 1.1b, BL 1B 1.7a] | Wie viele Berichte warten heute auf Ihre Freigabe, und wie lange? (BL; teilweise R3 3.1) |
| Fester zweiter Prüfer entzieht einem PL Kapazität | [abgeleitet: BL 2B 1.4, GF 1B 1.8a] | Wer prüft wie viele Berichte, Sie oder Kollegen? (BL) |
| Probenahme und Fachbauleitung bleiben beim Menschen | [belegt: GF 1C 1.1, GF 1A 1.1] | – |
| Mehr Aufträge erzeugen mehr Probenahme, Labor- und Berichtsarbeit; Gewinn teils aufgezehrt | [abgeleitet: GF 1B 1.5a, GF 1C 1.1] | Wie viel zusätzliche Außendienstzeit kann das Team aufnehmen? (GF) |
| Liegezeit am „Schreibtisch“ statt im Labor | [belegt: BL 1B 1.2] | – |
| Terminfindung 2–3 Wochen begrenzt die Startzeit | [Annahme; BL 1B 1.1b, GF 1C 1.3] | Was verzögert heute den Start eines Auftrags am meisten? (GF/BL; nicht in Runde 3) |
| A1 Personalengpass als Rest-Blocker | [belegt: GF 1B 1.2a, GF 1B 1.4a] | – |
| Nur ein internes Projekt zur Zeit | [belegt: GF 1B 1.6a] | – |
| Drittverarbeitung von Gebäudedaten | [belegt: GF 2B 1.4b, CFO 2B 1.3b] | [R2 3.3] |
| Kapazitätssicht zählt nur bei zusätzlichen Aufträgen | [belegt: CFO 1A 1.4; Widerspruch #5] | [R2 3.4] |
| Labor-CSV senkt den Extraktionsaufwand | [belegt: BL 1A 1.3] | [R3 3.3] |
| Pilotlaufzeit 3 gegen 6 Monate | [belegt: Widerspruch #2] | [GF 1B 3.1] |
| Recherchezeit (EB2) unbeziffert | [Annahme] | Wie viel Zeit kostet die Vorschriftensuche je Bericht? (BL; nicht in Runde 3) |
| Termin 16.12. erlaubt nur Durchstich, keine Messung | [abgeleitet: CFO 1C 1.3, CFO 1A 1.4, BL 2B 1.5] | – |

### Mängelliste mit Schwere und Verantwortlichem

| # | Datei, Zeile | Mangel | Schwere | Wer |
|---|---|---|---|---|
| 1 | B2 Z. 32, 54, 90, 154 | Freigabe als PL-h in der Wirkung, ohne Netzpfeil, gegen #10 | mittel | Jumikage/Team |
| 2 | B2 Z. 71 | Laborlayout als Agent-Klärfall gegen S01 = Workflow | mittel (Rest von S1) | Jumikage/Team |
| 3 | B2 Z. 121 | „Mit Stufe 2 möglich“ trotz Summenverbot Z. 113; Pflichtziel als erreichbar dargestellt | mittel | Jumikage/Team |
| 4 | AP Z. 18, 142 | EB2 ohne Agentenanteil und ohne belegte B2-Stunden | mittel | Elouan/Analyst |
| 5 | [[Problemkosten]] Z. 426 gegen #10 | Freigabe einmal PL-Zeit, einmal ausgeschlossen | leicht | Quantifizierer |
| 6 | B2 Z. 41, 65, 105, 154, 201, 208, 212 | Teamregel/-vorschlag ungekennzeichnet, Zitate paraphrasiert, Formelwortlaut, Terminfindung | leicht | Jumikage/Team |
| 7 | AP Z. 121, 223, 228, 229, 230, 233 | Widerspruch #2, Paraphrase, zwei Codes, Ableitung, Fakt/Frage | leicht | Elouan/Analyst |

### Gegenpositionen

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| PoC Bericht enthält einen Agenten | „Euer PoC ist ein Workflow mit Etikett: Labore bekannt, Ablauf fest. Wo ist der offene Weg?“ | Klärfall widersprüchliche Werte / fehlende Unterlagen als einzigen Agent-Teil führen und seine Häufigkeit belegen [R3 3.5]; Layout-Fall streichen |
| Beitrag zum GF-Viertel | „Bei der von euch selbst gesetzten 30-%-Regel erreicht keine Fassung 1.472 h. Warum soll der GF zustimmen?“ | Lücke offen ausweisen, nicht über Summen oder den Planwert verdecken; Zielkonflikt #10 dem GF vorlegen |
| Freigabe-Stunden | „Ihr rechnet BL-Prüfzeit als PL-Entlastung und nehmt eine Senkung an, die niemand gesagt hat.“ | Prüferanteil und Prüfdauer erfragen [R3 3.1 plus fehlende Frage zum Prüferanteil]; bis dahin nur netto zählen |
| EB2 als Einsatzbereich | „Das ist ein Chatbot mit Quellen, kein Agent, und ihr könnt keine Stunde über B2 nennen.“ | Agentenanteil im Volltext belegen oder EB2 als Workflow-Begleitmaßnahme führen; Recherchezeit erfragen (nicht in Runde 3) |
| Berichtsmenge | „250–500 Standardberichte sind eure Annahme. Alles hängt daran.“ | Zahl über R2 3.1 und bauAV-Fallzahlen (CFO 1C 1.3) belegen |

### Urteil

- **Konzept B2 V2: schwerer Mangel offen – nein.** S1 nur teilweise behoben (auf mittel herabgestuft, weil ein belegter Agent-Klärfall vorliegt). Drei mittlere Mängel offen (Freigabe, Layout-Agent, Z. 121).
- **Ansatzpunkte W1: schwerer Mangel offen – nein.** Alte Mängel 1–15 behoben. Ein mittlerer Mangel (EB2).
- **Pflichtziel:** bei 30 % für keine Fassung erfüllt.

## Prüfung 25.11.2026 – Ansatzpunkte W1 (`04 Probleme/Ansatzpunkte W1.md`)

**Prüfgegenstand:** [[Ansatzpunkte W1]] (Stand 25.11.2026, Entwurf Nutzer und Projektmanager), Arbeitsgrundlage für Tor 1 und Auftragsschritt 1. Gegen die drei Volltexte der Iteration 1 (Iteration 2 hat noch keinen Volltext), [[Problemnetz]] (Pfeiltabelle), [[Problemkosten]] (1b, 4, 4a, 4b), [[Leitplanken für KI-Agenten]], [[Ursachen-Cluster]], [[Widersprüche & Datenlücken]], [[Entscheidungslog]] (#6, #8, #9). Zeilenangaben beziehen sich auf `Ansatzpunkte W1.md`.

**Stichprobe: 25 Aussagen aus Abschnitt 4 bis 6** (alle 14 Quellcodes, die in Abschnitt 5 und 6 stehen, dazu Abschnitt 4) **plus 26 von 26 Pfeilen des Baums gegen die Pfeiltabelle plus 10 von 10 Stundenwerten gegen Problemkosten 1b.**
Ergebnis Aussagen: **17 belegt · 4 abgeleitet · 2 unbelegt · 2 falsch.** Pfeile: 26 von 26 stimmen in Richtung und Status (b/a/u). Zahlen: alle Eingangswerte stimmen, 30-%-Werte nachgerechnet, drei Abweichungen in der Herleitung (Mängel 3 und 8).
**Mängel:** 2 schwer · 6 mittel · 7 leicht.

**Kurzurteil:** Der Baum (Abschnitt 1) ist sauber. Die Bündelung AP2 und die Begründung zu AP3 tragen noch nicht. AP1 steht. Für Tor 1 tragfähig mit Auflagen, siehe unten.

### Beleg-Prüfung
| # | Zeile | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | 42, 80 | Stunden zählen nur, „wenn diese Stunden tatsächlich in zusätzlichen Aufträgen landen“ | CFO 1A 1.4 | belegt | wörtlich; GF 1B 1.5b sagt dasselbe | – |
| 2 | 80 | nur ein internes Projekt zur Zeit | GF 1B 1.6a | belegt | | – |
| 3 | 80 | Terminfindung 2–3 Wochen „bleibt als Rest-Blocker der Startzeit“ | BL 1B 1.1b | abgeleitet | Die Zahl stimmt („bis alle Wohnungen zugänglich sind“). BL meint den Zugang der Mieter nach dem Auftrag. Die Startzeit, die W1 meint, ist 6 statt 3 Wochen wegen Kapazität (GF 1C 1.3). Dass beides dieselbe Wartezeit ist, sagt niemand. Die Notiz übernimmt das aus [[Ursachen-Cluster]] ohne Kennzeichnung. | als Ableitung kennzeichnen |
| 4 | 69, 85 | Prüfpunkte für Bericht und Nachweis nennt BL selbst; Vollständigkeit, Plausibilität, Fristen, Mengenbilanz | BL 2B 1.4, GF 1A 1.2 | belegt | wörtlich vollständig. Der Katalog in 2B 1.4 nennt den **Laborauftrag nicht**. Für B3b trägt BL 1A 1.4: „Im Laborauftrag fehlt ein Parameter … Das alles könnte eine automatische Vorprüfung locker abfangen“. | BL 1A 1.4 als Quelle für B3b ergänzen |
| 5 | 84 | Laborwerte übernehmen, Plausibilität prüfen | GF 1A 1.2 | belegt | | – |
| 6 | 84 | Ergebnis in eigener Word-Vorlage, jeder Wert mit Quelle | BL 1A 1.5 | belegt | | – |
| 7 | 84 | „CSV bei zwei Laboren möglich“ | **BL 1C 1.1** | **falsch (Code)** | 1C 1.1 beschreibt mobiplan (JPEG, Auswahllisten, Export nach Excel/PDF). Der Satz „Zwei unserer Labore könnten auch Excel oder CSV liefern – das haben wir nur nie konsequent genutzt“ steht in **BL 1A 1.3**. Inhalt belegt, Code falsch. Derselbe Fehler steht im [[Problemnetz]] bei C4 („BL 1A 1.3, 1C 1.1“). | Code auf BL 1A 1.3 ändern, im Problemnetz nachziehen |
| 8 | 84 | keine Eingriffe in bauAV oder DATEV | GF 2B 1.4a | belegt | Wortlaut: „… **während des Piloten**“. Die Einschränkung fehlt in der Notiz. | „im Pilot“ ergänzen |
| 9 | 84 | „**Wurzel C5 nicht angreifbar**“ | GF 2B 1.4a, CFO 2B 1.3a | abgeleitet (überdehnt) | DATEV: tabu, belegt. bauAV: CFO sagt „Lesend grundsätzlich ja, schreibend nur mit Freigabe“ und „Eine Anbindung müssen wir mit dem Hersteller klären“ (CFO 2B 1.3a, 1A 1.3: offen). Der GF nennt „Saubere Anbindung an die bauAV“ selbst als Stufe 4 (GF 2B 1.5). Nicht angreifbar ist C5 im Pilot und für DATEV, nicht dauerhaft für die bauAV. | „im Pilot nicht angreifbar, bauAV-Anbindung offen“ |
| 10 | 84 | Drittverarbeitung bei öffentlichen AG offen | GF 2B 1.4b | belegt | | – |
| 11 | 85 | Laborauftrag läuft über bauAV | BL 1B 1.1a Schritt 5 | belegt | BL 1B 1.1c ergänzt: „aus der bauAV, als PDF per Mail ans Labor“. Der Auftrag liegt also auch als PDF vor. | siehe #12 |
| 12 | 85, 107 | „ob lesender Zugriff erlaubt ist, ist offen“ | CFO 2B 1.3a | abgeleitet | Die CFO beantwortet das im Grundsatz („Lesend grundsätzlich ja“). Offen sind Hersteller, Kosten, technischer Weg. Die Notiz zählt die Frage als ungeklärt und blockiert AP2 damit stärker als der Volltext. | Offen-Punkt auf den technischen Teil verengen |
| 13 | 77 | Bericht: BL oder erfahrener Kollege prüft | BL 2B 1.4 | belegt | | – |
| 14 | 77 | „Nachweise: Abfall-Kollege“ prüft; „die Prüfer sind verschiedene Leute“ | BL 1B 1.7a | abgeleitet | 1B 1.7a sagt nicht, dass der Abfall-Kollege Nachweise **prüft**. Der Satz „Fallen ich oder der Abfall-Kollege zwei Wochen aus, stauen sich die Berichtsfreigaben, und bei den Entsorgungsnachweisen geht vieles nur noch im Schneckentempo“ ordnet nicht eindeutig zu (vgl. Prüfung 24.11., #10). BL 2B 1.4 nennt **ein** Vier-Augen-Prinzip („ich oder ein erfahrener Kollege“) für Berichte **und** Begleitdokumente. Der „Dagegen“-Satz ist damit schwächer belegt, als er klingt; der Volltext spricht eher **für** die Bündelung. | als Ableitung kennzeichnen, 2B 1.4 beidseitig lesen |
| 15 | 86 | fachliche Bewertung bleibt beim Menschen | GF 2B 1.3 | belegt | | – |
| 16 | 86 | A2 wirkt nach 1,5–2 Jahren | GF 1B 1.4b | belegt | | – |
| 17 | 86 | CFO misst ≥ 30 % an echten Vorgängen im Pilot; „in 3–6 Monaten kaum nachweisbar“ | CFO 2B 1.5 | belegt | Die 30 % wörtlich. „Kaum nachweisbar“ ist Schluss aus Pilotlaufzeit (GF 2B 1.4a: ≤ 3 Monate; CFO 2B 1.5: 6 Monate) und 1,5–2 Jahren Einarbeitung, gilt aber nur für den **A2-Weg** (siehe Mangel 2). | – |
| 18 | 86 | „D3 kostet GF-Zeit“ | – | **unbelegt** | Kein Volltext sagt, dass das Auslagern von GF-Wissen GF-Zeit kostet. Plausibel, aber ohne Quelle und ohne Kennzeichnung. GF 1B 1.5a nennt D3 nur als Problem. | als Annahme kennzeichnen |
| 19 | 87 | Preise, Angebote, Vergabeempfehlungen nie autonom | GF 2B 1.3 | belegt | Die Liste verbietet Autonomie bei Preisen, Angeboten, Vergabeempfehlungen, nicht das Zusammentragen von Daten. Die Notiz erlaubt das selbst („Daten zusammentragen“, GF 1A 1.2). Als Grund für „raus“ trägt der Satz nicht, es bleibt die Stundenzahl (Mangel 6). | Grund trennen |
| 20 | 88 | Baseline an 20–30 Vorgängen, Voraussetzung jedes Piloten | CFO 1A 1.4 | belegt | Die Baseline misst den **Pilotprozess**. AP5 „Projektzeiten erfassen“ (C1, dauerhaft) ist mehr; die CFO schlägt vier Wochen Aufschreibung bei drei, vier Mitarbeitern vor (CFO 1C 1.3, 2B 1.2). | AP5 auf die vier Wochen Aufschreibung eingrenzen oder zwei Dinge trennen |
| 21 | 47, 99 | A3: „kein Pfeil zu W1“, „**kein Pfad zu W1**: A3 → B4 → W3“ | Pfeiltabelle | **falsch** | A3 → A2 (b, GF 1B 1.4b) und A2 → W1 (b, GF 1B 1.4b) sind belegt. Der Baum der Notiz zeigt den Pfad selbst (Zeile 31). Richtig ist: Die **Freigabe- und Rückfragestunden** haben keinen Pfeil zu B2, also keinen Weg in die Bürozeit. Der Pfad A3 → A2 → W1 besteht. Gleicher Wortlaut in [[Entscheidungslog]] #9 („Freigabe ohne Pfad zu W1“). | Satz in Zeile 47, 99, 100 und Log #9 korrigieren |
| 22 | 98 | B5 hat keinen Pfeil zu E1 | Pfeiltabelle | belegt | Tabelle: nur B5 → B2 (b) und B5 → F1 (b). Volltext: BL 1B 1.3 („wenn der nach drei Wochen sagt ‚doch nicht‘, fängt alles von vorne an“) beschreibt eine Entsorger-Schleife, keine SBB-Nachforderung. | – |
| 23 | 106 | Pfeil A3 → B2 (Rückfragen und Freigaben kosten PL-Zeit) | BL 1B 1.7a/b, 1B 1.1b | **unbelegt** | Kein Volltext beziffert oder behauptet, dass die Rückfragen Zeit **kosten**. BL sagt nur „zehnmal am Tag“ (1B 1.7b), die Dauer nennt niemand (Ann.7). Prüfung und Freigabe sind 3 h aktiv (BL 1B 1.1b), das ist BL-Zeit. **BL ist kein Projektleiter:** GF 1B 1.8a führt ihn als Fachkoordinator getrennt von den „rund neun Projektleitern“; BL 2B 1.4: „Der Projektleiter schreibt, ich oder ein erfahrener Kollege prüfen“. Er hat „eigene Projekte“ (GF 1B 1.8a), ob seine Stunden als PL-Stunden zählen, hat die CFO nicht gesagt. | Offen-Punkt mit dieser Antwort schließen: kein Beleg; BL-Stunden als Frage an die CFO |
| 24 | 31 | A2 ← A1 (b) und A3 (b) | GF 1B 1.4a, 1B 1.4b | belegt | | – |
| 25 | 19–21 | B2 → W1 | GF 1B 1.2a | belegt | „Jede Stunde, die ein Projektleiter am Schreibtisch mit Formularen verbringt, fehlt uns auf der Baustelle und bei neuen Aufträgen.“ | – |

### Prüfpunkt 1: Baum, Wurzeln, Sammelursachen
- **Pfeile: 26 von 26 stimmen** (C4→B1, C2→B1, C5→C2, B1→B3a, B10→B3a, B1→B2, B3a→B2, B3b→B2, B7→B2, B9→B2, B5→B2, E1→B2, B2→W1, A1→W1, A2→W1, D4→W1, A1→A2, A3→A2, D3→A3, C3→A3, C1→D4, B6→E1, B3b→E1, E5→E1, B11→E1, E3→E1). Status b/a stimmt überall; B3b → B2 (a), B10 → B3a (a), D4 → W1 (a), C1 → D4 (a) sind richtig als abgeleitet gekennzeichnet. Die 7 Eingänge von B2 und die 4 von W1 stimmen mit Aktiv/Passiv im Netz.
- **Wurzeln:** Alle 14 haben keinen Eingang in der Pfeiltabelle (C4, C5, B10, B3b, B6, E5, B11, E3, B5, B7, B9, A1, D3, C1). C3 hat nur W1 → C3 (a), richtig beschrieben.
- **Es fehlt kein belegter Pfeil, den das Netz hat.** Im Baum fehlen aber die Rückkopplungen W1 →u B3a, W1 →a C2, W2 →a C2 (leicht, sie erzeugen R1 und R3). **Es fehlt ein Pfeil, den das Netz nicht hat:** C3 → B2 (Mangel 2).
- **Doppelt wirkend:** Die Liste (Zeile 37) nennt B1 und B3b. **A1 fehlt:** A1 → W1 (b) und A1 → A2 → W1 (b). Leicht.
- **Sammelursachen:** Die Zahl 4 hat keine Definition. Nach „≥ 2 Eingänge“ wären auch B3a (3 mit W1 → B3a) und C2 (3 mit W1 und W2) Sammelursachen. Leicht.

### Prüfpunkt 2: Zahlen und Doppelzählung
Alle Eingangswerte aus [[Problemkosten]] 1b stimmen (B1 2.000–4.000, A2 598–2.760, A3 383–767, B3b + E1 294–828, B3a 294–662, B5 360–750, B7 160–960, B11 58–175, E5 18–72, B6 8–20).

| Wert in der Notiz | Nachgerechnet | Befund |
|---|---|---|
| AP1 30 % = 600–1.200; Schwelle 167 Berichte | 2.000 × 0,3 = 600; 4.000 × 0,3 = 1.200; 400 ÷ (8 × 0,3) = 166,7 | stimmt |
| AP1 „mit B3a“ 688–1.399 | (2.000 + 294) × 0,3 = 688; (4.000 + 662) × 0,3 = 1.399 | rechnerisch stimmt, aber **Untergrenze falsch gesetzt**: [[Problemkosten]] 4a setzt B3a im Bericht-Cluster mit **0**–662 h, weil offen ist, ob die Korrekturschleifen schon in den 8 h je Bericht stecken (Frage 2). Richtig: **600–1.399**. Das Ergebnis „ja ab 167 Berichten“ bleibt. |
| AP2 ohne B3a 370–1.075 | B3b + E1 294–828, B11 58–175, E5 18–72 = 370–1.075; **B6 (8–20) ausgelassen** | stimmt nur, weil B6 in B3b + E1 steckt ([[Problemkosten]] 1b). Die Notiz sagt das nirgends und führt B6 als Wurzel von AP2. Mit B6 wären es 378–1.095. Ein Leser rechnet 8 und 20 nach und findet einen Fehler. |
| AP2 30 % = 111–323 | 370 × 0,3 = 111; 1.075 × 0,3 = 322,5 | stimmt |
| AP2 mit B3a 199–521 | (370 + 294) × 0,3 = 199; (1.075 + 662) × 0,3 = 521 | stimmt; B3a-Untergrenze wie bei AP1 |
| AP3 30 % = 179–828 | 598 × 0,3 = 179; 2.760 × 0,3 = 828 | stimmt |
| AP4 „je unter 400“ | B5: 108–225; B7: 48–288 | stimmt, aber die Spalte „30 %“ zeigt den Satz „je unter 400 h“ statt der Werte; die Spalte davor zeigt 360–750 / 160–960. Beim Lesen sieht es aus, als stünde B5 über 400. |
| AP2: Regel „Wurzeln erben den Wert“ (Z. 40) | – | **Überzählung in AP2:** B3b + E1 (294–828) ist der Wert des Knotens E1 samt B3b. Er enthält die Nachforderungen, die E3 (Bauzeit) auslöst. AP2 erreicht E3 „gar nicht“ (Zeile 85), erbt aber den vollen Wert. Wie groß der E3-Anteil ist, steht nirgends. |

**Doppelzählungen:**
- **B3a in B1:** nicht ausgeschlossen (Problemkosten 1b, 4a), in AP1 nur teilweise berücksichtigt (Untergrenze 294 statt 0).
- **B6 in B3b + E1:** richtig nicht addiert, aber nicht erklärt.
- **E5 (Unterschriftsfahrten) im 10-%-Block:** [[Problemkosten]] 4a: „könnten in den 10 % schon stecken“ (bis 72 h zu viel). Die Notiz erwähnt das nicht.
- **B3a bei AP1 und bei AP2:** als Alternative dargestellt, nicht summiert. Beide „mit B3a“-Zellen stehen aber nebeneinander in einer Tabelle (leicht).
- **Bezugsgröße:** AP1 rechnet 30 % vom ganzen **Prozess** (8 h je Bericht), AP2 nur von der **Fehlerzeit**. [[Problemkosten]] 4a verlangt Prozessvolumen („Die CFO misst 30 % der Bearbeitungszeit, inklusive Prüfzeit“). Dass AP2 „allein unter 400 h“ bleibt, liegt auch an dieser ungleichen Basis. Die Regelarbeit der Nachweise (333 h) und die Prüfzeit der Berichte (250–750 h, Ann.17) stehen in 4a, nicht hier.

### Prüfpunkt 4: A3, B5, BL
- **B5 → E1:** richtig, kein Pfeil. Ablösung vom Cluster Entsorgung ist belegt (#22).
- **A3 „kein Pfad zu W1“:** nur für die Stunden richtig, als Satz falsch (#21).
- **A3 → B2:** im Volltext **nicht belegt** (#23).
- **BL = PL?** Nein (GF 1B 1.8a, BL 2B 1.4). Aber: BL hat „eigene Projekte“. Das ist eine Frage an die CFO, keine Annahme.
- **Fehlender Pfeil, der im Volltext steht: C3 → B2.** GF 1C 1.2 Nr. 6: „Vorschriften recherchieren: Welche Vollzugshilfe gilt gerade? Eine echte Schnitzeljagd“, als Zeitfresser, „die uns keiner bezahlt“. GF 2B 1.8 Nr. 5: „Vorschriften-Recherche: Jeder sucht für sich, das Wissen bleibt in einzelnen Köpfen“ (Büro-Tätigkeit mit größter Disparität). Das Netz hat C3 nur → A3 und → A4. Siehe Mangel 2.

### Typ-Prüfung
Die Notiz vergibt keinen Typ und verkauft nichts als Agent. Das ist richtig für Tor 1 („Frage kommt erst in Phase 3“, Zeile 12). Merken für Phase 3: Nach [[Problemnetz]] Kette 1 und 4 sind AP1 und AP2 **Workflow**, nach Kette 2 ist AP3 **RAG**. Der Auftrag verlangt „Einsatzbereiche für KI-Agenten“ ([[Kernaufgabe]]); der Agent-Anteil ist für keinen der drei Bereiche belegt. Das ist kein Mangel dieser Notiz, aber der Dozent wird danach fragen. AP2 „Vorprüfung vor dem Absenden“ (feste Prüfpunkte, BL 2B 1.4) ist nach dem Maßstab ein Workflow, nicht mehr.

### Lösungsneutralität (Prüfpunkt 6)
**Teilweise.** Kein Werkzeug und kein Agent wird genannt. Aber:
- Die Methode bündelt „nach gleichem **Lösungsweg**“ (Zeile 12) und nennt sich zugleich „lösungsneutral“. Das widerspricht sich; gemeint ist „werkzeugneutral“.
- **AP2 „Vor dem Absenden prüfen“** ist ein Lösungsname (Vorprüfung), kein Problemzustand. Er ist wörtlich BL 1A 1.4 („automatische Vorprüfung“). Ein neutraler Name wäre der Zustand, den BL beschreibt: „Fehler und Lücken fallen erst nach dem Absenden auf“ („das merkt man erst, wenn der Entsorger danach fragt“).
- **AP1** „ohne dass jemand sie abtippt“ ist GF 1A 1.1 („Bericht aus den Daten“) in Zielform. **AP4** „ohne Handarbeit“ ist ein Lösungsversprechen. In Abschnitt 5 stehen Lösungsoptionen („CSV bei zwei Laboren möglich“, „Ergebnis in eigener Word-Vorlage“) als „Erlaubt“.
- Vorschlag: AP-Namen als Problemzustand; die Leitplanken bleiben in Abschnitt 5, aber als Grenzen, nicht als Wege.

### Konsistenz
- **[[Ursachen-Cluster]]:** Abschnitt 6 gibt die Zahlen richtig wieder (675–1.624 h Cluster a, B10 in a, B3b/B6/B11/E5 und B5 in Entsorgung). Kleiner Fehler: „K1 (Entscheidungslog #6) | Cluster a hat Vorrang“. Der Vorrang steht in #8, #6 ist die K1-Wahl.
- **[[Entscheidungslog]] #6** hat die Kombination K1 + K2-Vorprüfung verworfen („GF 2B 1.1, GF 2B 1.3, BL 2B 1.5“) und K1 ausdrücklich „ohne Nachweis-Vorprüfung aus K2“ gewählt. Die Notiz sagt „Neu ist, dass AP2 auch die Nachweise umfasst“ und „K1 bleibt gedeckt“. Das stimmt für die Auswahl, widerspricht aber dem Grund von #6 (siehe Gegenposition 1). #9 nennt „AP2 je Prozess getrennt“ als verworfen, ohne den Widerspruch zu #6 zu benennen.
- **[[Widersprüche & Datenlücken]]:** kein neuer Widerspruch. Pilotdauer 3 gegen 6 Monate wird nicht erwähnt, obwohl Zeile 86 „3–6 Monate“ nutzt (leicht).
- **Neueste Information:** alle Quellen Iteration 1; Iteration 2 liegt nicht vor. Kein Konflikt.
- **Kopfzeile Zeile 10:** „Die Teile zu W2, W3 … gelten weiter“, aber [[Ursachen-Cluster]] nennt nur die W2-, W3-Abschnitte und die Gegenpositionen. Gegenpositionen dort betreffen Cluster a. Klarstellen, welche noch gelten (leicht).

### Mängelliste
| # | Schwere | Fundstelle | Mangel | Vorschlag | Wer |
|---|---|---|---|---|---|
| 1 | **schwer** | Z. 69, 75, 77, 85, 98–103 | **AP2 ist rechnerisch nur die Nachweis-Seite.** B10 (Bericht) hat 0 h; B3a, der einzige Bericht-Anteil mit Stunden, ist AP1 zugeordnet. Die 370–1.075 h sind B3b + E1, B11, E5, also der alte „Cluster Entsorgung“ ohne B5. Die Bündelung „Bericht + Nachweis“ steht nur im Namen. Die Schwelle erreicht AP2 nur, wenn B3a, die Bericht-Hälfte, dazugezählt wird (Z. 75). Gleichzeitig wird AP4 (B5 108–225 h, B7 48–288 h) wegen „je unter 400 h“ gestrichen, AP2 allein (111–323 h) aber behalten. Das sind zwei Maßstäbe für dieselbe Schwelle. Dazu: AP2 erbt den vollen E1-Wert samt E3-Anteil (nicht erreichbar), und die Basis ist Fehlerzeit statt Prozessvolumen (siehe Prüfpunkt 2). [[Entscheidungslog]] #6 hat die Kombination aus Bericht und Nachweis aus Gründen verworfen (GF 2B 1.1: PoC „aus einem der Bereiche, nicht aus mehreren“; GF 2B 1.4a: „Ein Anwendungsfall“), die für AP2 genauso gelten. | AP2 offen als „Prüfen vor dem Absenden, zwei Prozesse“ ausweisen und je Prozess bewerten (Bericht-Teil = Teil von AP1/K1, Nachweis-Teil = eigener Bereich mit 111–323 h). Oder dieselbe Schwellenregel auf AP4 anwenden und AP4 gemeinsam prüfen (B5 + B7 = 520–1.710 h, 30 % = 156–513 h). Die Auswahlregel in Abschnitt 4 offenlegen. | Analyst |
| 2 | **schwer** | Z. 47, 86, 99–100 | **AP3: Wirkungsweg unvollständig, Messbarkeit zu pessimistisch.** Der Volltext belegt, dass fehlende Wissensbasis **unbezahlte Büro-Zeit** kostet (GF 1C 1.2 Nr. 6, GF 2B 1.8 Nr. 5, „Schnitzeljagd“). Ein Pfeil C3 → B2 fehlt im Netz. Die Notiz sagt „Wirkung über A2 (1,5–2 Jahre)“ und „kaum nachweisbar“ und baut darauf „schwach messbar“ und „fast nur Annahmen“. Mit dem Recherche-Pfad wäre ein kurzfristig messbarer Teil da. Außerdem steht in Z. 47: „kein Pfeil zu W1“ für D3/C3 → A3, obwohl A3 → A2 → W1 belegt ist und im Baum steht (Beleg #21). | Pfeil C3 → B2 (b oder a) prüfen und ins Netz aufnehmen; Recherchezeit in die Zeitaufschreibung als eigene Kategorie. Zeile 47 und 99 korrigieren: „keine belegte Wirkung der Rückfrage-**Stunden** auf B2“. | Analyst |
| 3 | mittel | Z. 68 | **AP1 „mit B3a“ hat die falsche Untergrenze.** 688 h statt 600 h (B3a 0–662 nach [[Problemkosten]] 4a). Mögliche Doppelzählung mit B1 (Korrekturschleifen in den 8 h). | 600–1.399 h; Hinweis auf Frage 2 | Analyst |
| 4 | mittel | Z. 84 | **Falscher Code BL 1C 1.1** für CSV. Richtig BL 1A 1.3. Dasselbe im [[Problemnetz]] (C4, Z. 103). Der Dozent prüft Codes. | korrigieren, Problemnetz nachziehen | Analyst |
| 5 | mittel | Z. 47, 99, 100; [[Entscheidungslog]] #9 | **„Kein Pfad zu W1“ für A3 ist falsch** (A3 → A2 → W1, b, b). Richtig nur für Freigabe- und Rückfragestunden. | Wortlaut ändern | Analyst, PM (Log) |
| 6 | mittel | Z. 84–87 | **Blockaden überzogen oder ohne Beleg:** C5 „nicht angreifbar“ gilt im Pilot, nicht für die bauAV-Anbindung (Beleg #9); „lesender Zugriff offen“ ist im Grundsatz beantwortet (CFO 2B 1.3a, #12); AP4 „raus“ stützt sich auf GF 2B 1.3, das Zusammentragen nicht verbietet (#19). | je Zelle Grund und Reichweite nennen | Analyst |
| 7 | mittel | Z. 69, 85 | **B3b-Pfad in AP2 ist enger als dargestellt:** BL 2B 1.4 nennt den Laborauftrag nicht (belegt ist BL 1A 1.4). Der Laborauftrag (Schritt 5) liegt vor der Entsorgeranfrage (Schritt 8, BL 1B 1.1a); die Zusatzparameter der Anlage sind dann oft noch nicht bekannt (BL 2B 1.1 Schritt 4, BL 1B 1.1d Nr. 1; Prüfung 24.11. #12). Eine Prüfung **vor** dem Absenden des Laborauftrags fängt nur den „selbst vergessenen“ Parameter (1B 1.1d Nr. 4), nicht den „Entsorger will mehr“. Wie groß B3b ist, ist offen. | Quelle BL 1A 1.4 ergänzen; im AP2-Text sagen, welcher Teil von B3b vor dem Absenden erkennbar ist | Analyst |
| 8 | mittel | Z. 77 | **„Prüfer sind verschiedene Leute“ ist Ableitung, kein Beleg** (#14). BL 2B 1.4 nennt ein Prüferpaar für beide Seiten. Die Notiz schwächt AP2 mit einem Satz, den der Volltext nicht trägt. | als Ableitung kennzeichnen; Frage an BL, wer Nachweise prüft | Analyst |
| 9 | leicht | Z. 69 | B6 in der Summe ausgelassen, ohne Hinweis (378–1.095 gegen 370–1.075). | einen Satz: „B6 steckt in B3b + E1“ | Analyst |
| 10 | leicht | Z. 37 | „Doppelt wirkend“: A1 fehlt. | ergänzen | Analyst |
| 11 | leicht | Z. 36 | „4 Sammelursachen“ ohne Definition; C2 und B3a erfüllen dieselbe Regel. | Regel nennen | Analyst |
| 12 | leicht | Z. 17–33 | Rückkopplungen (W1 → B3a, W1 → C2, W2 → C2) fehlen im Baum; R1 und R3 unsichtbar. | als „(Rückkopplung)“ nachtragen oder Hinweis | Analyst |
| 13 | leicht | Z. 54, 71 | Zeile „A1 direkt, B9, C1 → D4“ ist unklar (A1 und B9 sind b, nur C1 → D4 ist a); bei AP4 zeigt die 30-%-Spalte keine Zahlen. | Zeilen lesbar machen | Analyst |
| 14 | leicht | Z. 80, 86 | Terminfindung als Startzeit-Blocker und „D3 kostet GF-Zeit“ sind Ableitungen ohne Kennzeichnung (#3, #18). | kennzeichnen | Analyst |
| 15 | leicht | Z. 12, 69, 70, 72 | Lösungsneutralität nur teilweise (siehe oben). AP5 „Messen“ vermischt Baseline (4 Wochen) und dauerhafte Zeiterfassung (#20). | Namen als Problemzustand | Analyst |

**Nicht beanstandet:** Methode „von W1 rückwärts“ ist sauber ausgeführt; der Verzicht auf aufgeteilte Wurzel-Stunden, die offene Kennzeichnung „offen“ statt erfundener Zahlen, der Hinweis „Stunden nur Ersatzmaß für W1“ und die Trennung „Zuordnung statt Belegfrage“ bei B3a (Z. 75) sind richtig und ehrlich. Die Antwort auf „Ist B5 ein eigener Strang?“ (ja) und die Auflösung der Freigabe-Stunden gegenüber dem Cluster sind belegt (bis auf den Wortlaut).

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| **AP2 übergreifend (Bericht + Nachweis)** | „AP2 ist der alte Cluster Entsorgung ohne B5 plus eine Checkliste mit 0 Stunden. Die beiden Hälften teilen keinen Pfeil im Netz, keine Daten und keine Systeme (mobiplan, Word, Labor-PDF gegen eANV, ZEDAL, Entsorger). Verbunden sind sie nur durch das Wort ‚prüfen‘, also durch einen Lösungsweg. Der GF will für den PoC ‚einen Ausschnitt aus einem der Bereiche, nicht aus mehreren‘ (GF 2B 1.1), und wir haben genau diese Kombination am 21.11. selbst verworfen (#6). Die 400-h-Schwelle erreicht AP2 nur, wenn die Bericht-Hälfte (B3a) aus AP1 geliehen wird.“ | (1) **Für** die Bündelung spricht BL 2B 1.4 (ein Vier-Augen-Prinzip für beide) und BL 1A 1.4 (sechs Fehlerarten, eine Vorprüfung); beides in die Notiz holen. (2) Frage in Iteration 2: Wie viele Prüfvorgänge je Jahr (Berichte, Laboraufträge, Nachweise), wie viele Minuten je Prüfung, wer prüft Nachweise (BL oder Abfall-Kollege)? (3) Schwellenregel für AP2 und AP4 gleich anwenden. (4) AP2 im PoC auf einen Prozess begrenzen; die Bündelung nur als Bereich, nicht als PoC-Umfang verkaufen. |
| **AP3 trotz schwacher Messbarkeit** | „Die CFO verlangt ≥ 30 % und ≥ 400 h, gemessen an echten Vorgängen im Pilot (CFO 2B 1.5). AP3 liefert 115–230 h messbar (Rückfragen), den Rest nur über A2, und der wirkt nach 1,5–2 Jahren und besteht fast nur aus Annahmen (Ann.8). Ein Bereich, dessen Nutzen im Pilot nicht belegbar ist, besteht die Go-Kriterien nie. Aufgenommen wird er, weil GF (GF 2B 1.5 Stufe 1) und BL (BL 1B 1.7a/b) ihn mögen, nicht wegen der Zahlen.“ | (1) C3 → B2 prüfen: Recherchezeit ist Büro-Zeit und im Pilot messbar (GF 1C 1.2 Nr. 6, GF 2B 1.8 Nr. 5). (2) Frage: Wie viele Stunden je PL und Woche für Vorschriften-Recherche und Rückfragen? In die vier Wochen Aufschreibung aufnehmen (CFO 1C 1.3). (3) Wenn die Messung kein Ergebnis bringt: AP3 offen als Stufe 1 im Sinne von GF 2B 1.5 führen, nicht als gleichrangigen Einsatzbereich. |
| **AP1 größter Hebel** | „2.000–4.000 h stehen auf einer Berichtsmenge, die niemand gemessen hat (Ann.2, Faktor 2). Die 70 % Regelarbeit (BL 1A 1.2) gelten für den ganzen Standardbericht, nicht fürs Abtippen. Selbst bei 400 h Ersparnis sagt die Rechnung nichts über W1: Bürostunden sind nur ein Ersatzmaß, und ob sie die Startzeit von 6 auf 3 Wochen verkürzen, ist offen (GF 1C 1.3).“ | Frage 1B R2 3.1 (Berichtsmenge) und 1B R3 3.1 (Prüfzeit); vier Wochen Aufschreibung auch für die Frage „woran scheitert der Starttermin?“; AP1 mit Untergrenze 600 h statt 688 h nennen. Der Einwand gilt unverändert aus dem [[Ursachen-Cluster]]. |
| **Freigabe-Stunden zählen nicht für W1** | „Prüfen ist der Engpass von K1 (BL 1A 1.5: ‚Prüfen muss deutlich schneller gehen als Schreiben‘). Wer die Prüfzeit (250–750 h, Ann.17) streicht, weil ‚BL kein PL ist‘ und kein Pfeil zu B2 führt, rechnet AP1 klein und vermeidet die Frage, ob nach einem schnelleren Entwurf nur der Engpass zu BL wandert ([[Entscheidungslog]] #8).“ | Frage an CFO: Zählen BL-Stunden als freigesetzte Stunden (BL hat „eigene Projekte“, GF 1B 1.8a)? Beleg für A3 → B2 oder offen lassen; Prüfzeit je Standardbericht (1B R3 3.1) beantwortet es teilweise. |
| **AP4 „raus“, Sicht nur auf W1** | „Die Rückwärtsanalyse fragt nur nach W1. Der GF nennt Entsorger-Angebote als größte Disparität (GF 2B 1.8 Nr. 1) und Abfallmanagement als ‚größten Schmerz‘ (GF 2B 1.6); B5 und E1 wirken belegt auf F1 (B5 → F1, E1 → F1, E2 → F1) und damit auf die Marge. AP4 fällt nur wegen der Schwelle durch, die AP2 geschenkt wird.“ | Schwelle gleich anwenden (Mangel 1); in Abschnitt 6 den W2-Weg über F1 kurz nennen („gilt weiter aus dem Cluster-Dokument“); nicht beantworten durch Stundenzahl allein. |

**Vor TP 1 zu entkräften:** Gegenposition 1 (AP2) und 2 (AP3). Beide sind mit Notizarbeit und Fragen aus Iteration 2 lösbar; Gegenposition 3 ist aus dem 24.11. bekannt und bleibt offen.

**Tor 1 mit dieser Notiz:** tragfähig **nach Nachbesserung** von Mangel 1 und 2. AP1 ist belegt und trägt. AP2 und AP3 würde ich in der jetzigen Form nicht durchlassen: Der Dozent sieht die ungleiche Schwellenregel (AP4 raus, AP2 drin) und die Herkunft der AP2-Stunden sofort, und AP3 ist ohne den Recherche-Pfad schwächer begründet, als der Volltext hergibt.
## Prüfung 25.11.2026 – `05 Lösungsansätze/3 Konzept & PoC/Konzept B2 – Bürozeit der PL senken.md`

**Prüfgegenstand:** [[Konzept B2 – Bürozeit der PL senken]] (Entwurf vom 25.11.2026, Nutzer mit Projektmanager). Abgleich mit den drei Volltexten der Iteration 1, [[Problemkosten]] (Blätter B2, B1, FB, B5, B7, Abschnitte 4, 4a, 4b), [[Annahmen & Basiswerte]] §0–§4, [[Leitplanken für KI-Agenten]], [[KI-Agent vs. Chatbot vs. Workflow]], [[Impuls 2 – KI-Agents (Bausteine & Tools)]], [[Impuls 1 – Analyse & Ansatzpunkte]], [[Widersprüche & Datenlücken]], [[Ursachen-Cluster]], [[Bewertungsmatrix]], [[Entscheidungslog]] #6, #8, #9, [[Fragen 1B – Fassung 1]].

**Vollprüfung, keine Stichprobe: 67 Aussagen** (jeder Code, jedes Zitat, jede Zahl). Ergebnis: **48 belegt · 12 abgeleitet · 4 unbelegt · 3 falsch.**
**Mängel:** 3 schwer · 8 mittel · 14 leicht. Zeilenangaben beziehen sich auf die Konzept-Datei.

### Beleg-Prüfung

| # | Zeile | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | 15 | Gemessen ist nichts | CFO 1C 1.3 | belegt | „Fallzahlen ja, Minuten nein“ | – |
| 2 | 20 | In B2 münden sieben Pfeile | Problemnetz | belegt | B2 Aktiv/Passiv 1/7 (B1, B3a, B3b, E1, B5, B7, B9) | – |
| 3 | 24 | B1: gut ein Arbeitstag, 70 % Regelarbeit, 2.000–4.000 h | BL 1B 1.2, BL 1A 1.2 | belegt | Zahl = Blatt B1 | – |
| 4 | 25 | B3a: Probennummern, Copy-and-paste, Einheiten; 1–3 h; 294–662 h | BL 1A 1.4, BL 1C 1.3 | belegt | Beispiele und Stunden je Schleife stimmen. Die Jahresstunden beruhen auf Ann.15, das steht nicht da (L4) | „(Anteil Annahme, Ann.15)“ |
| 5 | 26 | B3b + E1: fehlende Parameter, Behörden-Pingpong; 294–828 h | BL 1A 1.4, BL 1C 1.3, BL 1B 1.6a | belegt | wie #4, Ann.16 | „(Anteil Annahme, Ann.16)“ |
| 6 | 27 | B5: 12 h für 8 Fraktionen; 360–750 h | BL 1B 1.8b | belegt | | – |
| 7 | 28 | B7: 2–3 Tage, 25–30 % Zuschlag; 160–960 h | GF 1B 1.2c | belegt | Menge ist Ann.9 | – |
| 8 | 29 | B9: Telefonate, Missverständnisse | GF 1C 1.2 | belegt | | – |
| 9 | 31 | Freigabe (250–750 h) muss mit beschleunigt werden | [[Ursachen-Cluster]], Entscheidungslog #8 | abgeleitet | Teamschluss, korrekt hergeleitet. 250–750 h hängen an Ann.2 und Ann.17 | – |
| 10 | 33 | 30 % „Kopf“ | BL 1A 1.2 | belegt | | – |
| 11 | 33 | „Da steht am Ende ein Mensch mit seinem Namen drunter“ | GF 1A 1.2 | belegt | wörtlich | – |
| 12 | 33 | A1 als Rest-Blocker | GF 1B 1.2a | belegt | | – |
| 13 | 38 | Ziel Viertel = 1.472–2.070 h | GF 1C 1.1, Problemkosten B2 | belegt | Spanne aus Ann.1 und „grob 40 bis 50 %“ | – |
| 14 | 39 | ≥ 30 % inkl. Prüfzeit und ≥ 400 h **je Stufe** | CFO 2B 1.5, CFO 1A 1.4 | abgeleitet | Die CFO nennt die Hürden für den Dauerbetrieb nach **einem** Pilot. „Je Stufe“ ist Teamkonstruktion | als Teamregel kennzeichnen |
| 15 | 40 | Payback ≤ 12 (Grenze 18), lfd. Kosten ab Monat 1 | CFO 1A 1.1, CFO 2B 1.4 | belegt | | – |
| 16 | 41 | Startzeit heute ≥ 6 Wochen, Kunde will 3 | GF 1C 1.3 | belegt | | – |
| 17 | 42 | Zeit geht in „Baustelle und zusätzliche Aufträge“ | CFO 1A 1.4, CFO 2B 1.5 | **unbelegt** (Code) | „Baustelle“ steht in GF 1B 1.2a („fehlt uns auf der Baustelle und bei neuen Aufträgen“). Die CFO rechnet Stunden nur an, „wenn diese Stunden tatsächlich in zusätzlichen Aufträgen landen“ (CFO 1A 1.4). Siehe M4 | Code GF 1B 1.2a; Konflikt benennen |
| 18 | 45 | „lieber drei kleine Schritte, die funktionieren, als ein großer Wurf“ | GF 2B 1.5 | belegt | wörtlich | – |
| 19 | 45 | nur ein internes Projekt zur Zeit | GF 1B 1.6a | belegt | „es läuft immer nur ein internes Projekt zur Zeit, sonst bleibt das Tagesgeschäft liegen“. Konzept hält es nicht ein (S3) | – |
| 20 | 47 | Entscheidungsbaum: Weg fest → Workflow oder ohne KI | Impuls 2, Folie 6 | abgeleitet | Der Baum führt bei „keine Entscheidungen“ zu „eher Workflow“. „Ohne KI“ steht nur als „nicht sinnvoll“ bei Frage 1 | „in Anlehnung an“ |
| 21 | 56 | GF-Stufe 1 (Assistent) steckt als Baustein in unserer Stufe 1 | GF 2B 1.5 | abgeleitet | GF-Stufe 1 = „Recherche in Vorschriften mit Quellenangabe, Textbausteine, Entwürfe für E-Mails“. Übernommen sind nur die Textbausteine (L5) | „teilweise“ |
| 22 | 56 | Bericht hat den größten Hebel, GF-Rang 1 | GF 2B 1.1 | belegt (als GF-Aussage) | „Hier ist der größte Hebel für die Kapazität“ sagt der GF. Als Teamaussage widerspricht es [[Ursachen-Cluster]] und Entscheidungslog #8 (M7) | „laut GF“ |
| 23 | 59 | Stufe 0 „gilt nicht als IT-Projekt“ | – | **unbelegt** | Der GF spricht von einem „internen Projekt“, nicht von IT (GF 1B 1.6a). Die Umdeutung trägt die Parallelität (S3) | streichen oder GF fragen |
| 24 | 59 | „Anfixen“ | Impuls 1 | belegt | | – |
| 25 | 63 | Fehlender Parameter fällt erst beim Entsorger auf | BL 1A 1.4 | belegt | | – |
| 26 | 64 | Checkliste „nur im Kopf und als halb gepflegte Word-Datei“ | BL 2B 1.4 | belegt | wörtlich | – |
| 27 | 65 | Baujahr, Pläne, Vollmacht, Zugang fehlen oft | BL 1C 1.3 | belegt | | – |
| 28 | 68 | B7 bei 30 % = 48–288 h | Problemkosten B7 | abgeleitet | Rechnung stimmt (160–960 × 0,3). 30 % ist die CFO-Hürde für einen KI-Pilot, keine Wirkung einer Bibliothek. Annahme nicht gekennzeichnet (L9) | `[Annahme]` |
| 29 | 73 | „2 Labore liefern CSV“ | BL 1A 1.3 | **falsch** (Teilaussage) | „Zwei unserer Labore **könnten** auch Excel oder CSV liefern – das haben wir nur nie konsequent genutzt.“ | „könnten liefern“ |
| 30 | 74 | Jeder Wert mit Quelle verknüpft | BL 1A 1.5 | belegt | | – |
| 31 | 76 | Klärfall Probe 14, Raum 0.21 oder 0.12 | BL 1A 1.4 | abgeleitet | BL nennt den Fall als Fehler, den „eine automatische Vorprüfung locker abfangen“ könnte. Den Abgleich von Probennummern und Räumen zählt er zu den Regelprüfungen (BL 2B 1.4). Das spricht für Workflow, nicht für offenen Lösungsweg (S1) | Klärfall mit offenem Weg wählen oder Agent-Schritte zeigen |
| 32 | 76 | Agent fragt nach, statt zu schätzen | Impuls 2, Folie 15 | belegt | | – |
| 33 | 77 | Entwurf in eigener Word-Vorlage | BL 1A 1.5 | belegt | | – |
| 34 | 78 | PL schreibt Bewertung, Prüfer gibt frei | BL 2B 1.4 | belegt | | – |
| 35 | 78 | „Nichts geht ungeprüft raus“ | GF 2B 1.3 | **unbelegt** (Code) | Steht in GF 2B 1.4a („Nichts geht ungeprüft an Kunden oder Behörden“) und BL 1A 1.5. GF 2B 1.3 ist die Liste „keinesfalls autonom“ | GF 2B 1.4a, BL 1A 1.5 |
| 36 | 82 | Vier-Augen „ich oder ein erfahrener Kollege“; Ausfall Blanco staut Freigaben | BL 2B 1.4, BL 1B 1.7a | belegt | Bedingung „zwei Wochen“ ist mit „ein Ausfall“ korrekt wiedergegeben | – |
| 37 | 84 | Level 2 „Assistant“ | Impuls 2, Folie 9 | belegt | | – |
| 38 | 86, 108 | 675–1.624 h bei 30 %; 1.153–2.774 h bei 51,25 %; ab 167 Berichten | Problemkosten 4a, 4b | abgeleitet | 30 %-Werte und 167 stimmen. 51,25 % ist in 4b und [[Annahmen & Basiswerte]] 2.1 je Standardbericht definiert (8 h × 70 % − 1,5 h Prüfung). Die Übertragung auf Freigabe und B3a ist nicht gedeckt (M2) | 51,25 % nur auf B1: 1.025–2.050 h |
| 39 | 89 | Entsorgung „klarster Agent-Fall im Case“ | [[Bewertungsmatrix]] | belegt | Bewertungsmatrix Z. 62 | – |
| 40 | 90 | 5–8 Anfragen je Fraktion | BL 1B 1.3 | belegt | | – |
| 41 | 91 | Ein Schadensfall 2025 (Analyse abgelaufen) | BL 1B 1.6a | belegt | „Letztes Jahr“; Jahr aus dem Interviewzeitpunkt erschlossen | – |
| 42 | 92 | Einstufung, AVV in Grenzfällen, Signatur, Behörde beim Menschen | GF 2B 1.3 | belegt | | – |
| 43 | 94 | Stufe 2: 319–647 h, unklar | Problemkosten 4a | belegt | | – |
| 44 | 97 | Kein Eingriff in bauAV im Pilot | GF 2B 1.4a | belegt | | – |
| 45 | 105, 109 | Untergrenzen dürfen summiert werden, nur Obergrenzen nicht (Problemkosten 4a) | Problemkosten 4a | **falsch** | 4a: „Für einzelne Cluster ist das unerheblich, **eine Summe über Cluster ist nicht zulässig**.“ Die Regel gilt allgemein, nicht nur für Obergrenzen (M1) | Regel korrekt zitieren oder durch Quantifizierer ändern lassen |
| 46 | 115 | n8n: Low-Code, Stunden bis Tage, Freigabe-Knoten, MCP, 20–50 pro Monat, Währung unlesbar | Impuls 2, Folien 28–36 | belegt | Herstellerangaben (Stufe C) korrekt gekennzeichnet | – |
| 47 | 115 | Kein eigener Server, also kein IT-Mitarbeiter | GF 1A 1.3 | abgeleitet | GF 1A 1.3 ist die Anforderung. Dass Low-Code-Flows ohne IT-Kraft gebaut und gepflegt werden, ist ein Schluss. IT-Betreuung ist offen (Frage GF 1B 3.4) (L15) | Frage 1B 3.4 verlinken |
| 48 | 116 | EU-Server, AV-Vertrag, kein Training | CFO 2B 1.3b | belegt | | – |
| 49 | 116 | „Nutzungsabhängige Preise ohne Obergrenze unterschreibe ich nicht“ | CFO 1C 1.1 | belegt | wörtlich | – |
| 50 | 117 | Lesend; schreiben nur nach Freigabe | CFO 2B 1.3a | belegt | | – |
| 51 | 117 | „DATEV und bauAV tabu“ | GF 2B 1.4a | abgeleitet | GF 2B 1.4a: keine Eingriffe „**während des Piloten**“. Dauerhaft tabu ist nur DATEV (CFO 2B 1.3a). Stufe 3 setzt die bauAV-Anbindung selbst voraus (L3) | „bauAV im Pilot (GF 2B 1.4a), DATEV dauerhaft (CFO 2B 1.3a)“ |
| 52 | 118 | Microsoft 365 im Einsatz | GF 1A 1.3 | belegt | Ablageort-Widerspruch #7 offen benannt | – |
| 53 | 119 | Sechs Durchläufe, Prompt Injection, stiller Ausfall | Impuls 2, Folien 11–15 | belegt | | – |
| 54 | 121 | Cascading Functionality | Impuls 2, Folie 38 | belegt | Anwendung siehe L8 | – |
| 55 | 128 | Pilot extern ≤ 10 T€ **je Stufe** | CFO 1A 1.1 | **unbelegt** | Die CFO nennt 10 T€ für „ein[en] Pilot“. Ein zweites Pilotbudget für Stufe 2 nennt niemand. Widerspricht „ein Kostendach für das ganze Programm“ (Z. 124) und Entscheidungslog #9 („verworfen: Rahmen je Stufe“) (M5) | Gesamtbudget extern fürs Programm nennen |
| 56 | 129–133 | Lizenzen ≤ 1.000 €/Monat; Betreuung ≤ 3 T€; Kontrolle ~5 T€; Schulung ≤ 5 T€; gesamt 20–30 T€ | CFO 1C 1.1, CFO 2B 1.4 | belegt | | – |
| 57 | 131, 155 | Posten „interne Kontrolle“ = KI-Pate | CFO 2B 1.4 | abgeleitet | CFO: „Interne Kontrolle der **Ergebnisse**“. Ein Pate, der Regeln pflegt, ist etwas anderes. Lücke L9 (Kontrolle = Prüfzeit?) bleibt offen (L6) | als Umdeutung kennzeichnen, L9 nennen |
| 58 | 136 | 716 h (≤ 12) und 576 h (≤ 18) „ungünstig gerechnet“ | [[Annahmen & Basiswerte]] §0 | **falsch** (Einstufung) | Rechnung richtig. Die Kombination ist aber weder Fall A noch Fall B, sondern ein Mischfall (S2) | „Planfall“ nennen, Fall A und B daneben |
| 59 | 143 | „wirklich Arbeit abnehmen“, „bewährten Vorlagen“, „ist das Ding tot“ | GF 1B 1.7b, GF 2B 1.4b | belegt | wörtlich; Aussagen des GF über die PL | – |
| 60 | 144 | PL: keine Kontrolle, keine Mehrbelastung | Impuls 1, Stakeholder-Beispiel | abgeleitet | Vorlesungsbeispiel eines anderen Büros, keine Aussage aus dem Case (L7) | als Übertragung kennzeichnen |
| 61 | 145–146 | GF- und CFO-Wünsche | GF 2B 1.5, 1B 1.6a, 1A 1.2, 1A 1.3; CFO 1C 1.1, 2B 1.5, 2B 1.3b, 1A 1.4 | belegt | alle Codes stimmen | – |
| 62 | 150 | Baseline an 20–30 Vorgängen inkl. Prüfzeit | CFO 1A 1.4 | belegt | | – |
| 63 | 151 | Blanco nennt 15–20 Testberichte | BL 2B 1.5 | belegt | BL selbst kommt mit Entsorgungs- und Widerspruchsfällen auf 20–30, für Standardberichte bleiben 15–20 | – |
| 64 | 156 | KI-Pate klärt Runde 3; Rolle einer bestehenden Stelle zuordnen | GF 1B 3.5; Impuls 1, Folie 32 | belegt | | – |
| 65 | 161 | „GF-Wunsch: 50 %“ | GF 2B 1.2 | abgeleitet | Der GF nennt es als Zustimmungsschwelle: „Kostet der heute einen Arbeitstag und danach einen halben, bin ich dabei.“ Problemkosten 4b: „zusätzliches, strengeres Kriterium“ (M3) | „GF-Zustimmungsschwelle“ |
| 66 | 163 | Nacharbeitsquote steigt nicht | CFO 2B 1.5 | belegt | Ausgangswert fehlt (CFO 2B 1.2, Lücke L4). GF 2B 1.2 ist strenger: Korrekturschleifen „müssen weniger werden“ (L14) | – |
| 67 | 165 | SBB-Nachforderung bei jedem 5. Nachweis | BL 1B 1.8a | belegt | | – |

### Nachrechnung (Punkt 2)

| Größe | Konzept | Nachgerechnet | Urteil |
|---|---|---|---|
| Untergrenzen zusammen | 1.042 h | 48 + 675 + 319 = 1.042 | stimmt rechnerisch. Die Summe ist aber nach 4a nicht zulässig (M1) |
| Lücke zum Viertel | „gut 400 h“ | 1.472 − 1.042 = 430 h | stimmt nur gegen die **untere** Zielgrenze. Gegen 2.070 h fehlen 1.028 h. Die Zielgröße selbst ist unbekannt (Ann.1, „grob 40 bis 50 %“) |
| Payback ≤ 12 | 716 h | (20.000 + 28.720) ÷ 68 = 716,5 | stimmt |
| Payback ≤ 18 | 576 h | (20.000 + 28.720 × 12/18) ÷ 68 = 39.147 ÷ 68 = 575,7 | stimmt |
| Stufe 1 an der Untergrenze | 675 h | < 716, > 576 | „verfehlt 12 knapp, hält 18“ stimmt **nur** in diesem Mischfall |
| Zum Vergleich Fall A (68 €/h, L 30 T€, I 28.720 €) | – | 864 h / 723 h ([[Annahmen & Basiswerte]] §0) | Stufe 1 an der Untergrenze (675 h) verfehlt **beide** Grenzen |
| Zum Vergleich Fall B (76 €/h, L 20 T€, I 22.480 €) | – | 559 h / 460 h | Stufe 1 besteht beide |
| Kostensicht (60 €/h, L 20 T€, I 28.720 €) | – | 812 h / 652 h | an der Untergrenze verfehlt 12, hält 18 knapp. Nicht im Konzept (L13) |
| Kritische Kostengrenze | – | Bei 675 h und 68 €/h hält Payback ≤ 18 nur bis L ≤ 26,8 T€ (45.900 − 19.147) | Der Planwert 20 T€ liegt darunter, ist aber eine eigene Annahme (Z. 126–133) |

**Zulässigkeit der Kombination:** [[Annahmen & Basiswerte]] §0 definiert Fall A als „ungünstige Enden **aller** Spannen“. Das Konzept nimmt w und I aus Fall A, L aus Fall B (bzw. aus dem eigenen Budgetplan). Als **Planfall** mit eigener Begründung ist das zulässig, als „ungünstig gerechnet“ nicht. Zusätzlich gelten unverändert: Payback netto ab Dauerbetrieb (Annahme L8, im Konzept nicht genannt) und 68 €/h nur bei Stunden in zusätzlichen Aufträgen (CFO 1A 1.4).

### Doppelzählungen und Cluster-Summen (Punkt 3)
- **Block FB:** zählt einmal. B3a in Stufe 1 (Untergrenze 0, wie 4a), B3b + E1 in Stufe 2, Rest (147–994 h) nicht gezählt. ✓
- **A3:** nur die Freigabe in Stufe 1, Rückfragen (Cluster e) fehlen ganz. ✓
- **B6:** 0 h in Stufe 2, Nacharbeit steckt in B3b + E1. ✓
- **Stufe 0 / Stufe 2:** Die Checkliste Laborauftrag wird nur in Stufe 2 gezählt. ✓ Übersehen: Das Kunden-Merkblatt fragt die Vollmacht ab, und die fehlende Vollmacht als SBB-Grund steckt ebenfalls in B3b + E1 (Problemkosten, Blatt E5). Rechnerisch keine Doppelzählung, weil Stufe 0 nichts zählt. Aber: Laufen Stufe-0-Maßnahmen vor der Baseline von Stufe 1 oder 2, schrumpft deren messbarer Ausgangswert, und der Go/No-Go-Vergleich wird verzerrt (L10, S3).
- **Regelaufwand Nachweise (333 h) gegen B3b + E1:** In 4a als „mögliche Doppelzählung“ markiert. Steckt unverändert in den 319 h der Stufe 2 und damit in den 1.042 h. Im Konzept nicht erwähnt (M1).
- **E5 Unterschriftsfahrten (18–72 h):** Steckt in den 319–647 h, keine Maßnahme der Stufe 2 wirkt darauf (L10).
- **Summe über Cluster:** **Ja, entgegen 4a.** 1.042 h addiert Cluster a, Cluster Entsorgung und B7 (Cluster d, im [[Ursachen-Cluster]] „raus“). Das Konzept gibt 4a verkürzt als „Obergrenzen dürfen nicht addiert werden“ wieder (#45). Inhaltlich ist eine Summe der Untergrenzen vertretbarer als eine der Obergrenzen; die Regel muss dann aber vom Quantifizierer ausdrücklich geändert werden, und die offene Doppelzählung (333 h) muss aus der Untergrenze heraus.

### Typ-Prüfung (Punkt 4)

| Stufe / Schritt | Typ im Konzept | Urteil |
|---|---|---|
| Stufe 0, alle vier Maßnahmen | ohne KI | haltbar |
| Stufe 1, Schritt 1 Daten holen | Workflow | haltbar |
| Stufe 1, Schritt 2 Werte lesen | KI-Extraktion im Workflow | haltbar als Workflow-Schritt. Aber: Genau „Laborbericht (unbekanntes Layout) lesen, Proben den mobiplan-Räumen zuordnen, Lücken erkennen und nachfragen“ ist in [[KI-Agent vs. Chatbot vs. Workflow]] der Agent-Fall. Das Konzept ordnet diesen Teil der Extraktion zu und lässt dem Agenten nur einen Rest |
| Stufe 1, Schritt 3 Ampel | Workflow, regelbasiert | haltbar (BL 1A 1.2, BL 2B 1.4) |
| Stufe 1, Schritt 4 Klärfälle | Agent | **angreifbar.** Das Beispiel Probe 14 ist laut BL ein Regelabgleich (#31). „Nachfragen statt schätzen“ beschreibt eine Eskalation mit festem Pfad (Abweichung → rot → Rückfrage). Die Auswahl von Textbausteinen aus Altgutachten ist ohne beschriebene Schleife (Ziel, Werkzeugaufruf, Bewertung, Korrektur) eine Suche mit Quelle, also Chatbot/RAG nach der Methodik-Notiz. Damit wird hier ein **Workflow mit Eskalation als Agent verkauft**, solange kein offener Lösungsweg gezeigt ist |
| Stufe 1, Schritte 5–6 | Vorlage, Mensch | haltbar |
| Stufe 2, Entsorger-Korrespondenz | Agent | haltbar mit Einschränkung. Die offenen Teile müssen benannt werden: Nachfassen bei Nicht-Antwort, neue Anfrage, wenn ein Entsorger „doch nicht“ sagt (BL 1B 1.3), Handlungsoptionen bei Nachforderungen (BL 2B 1.3). Der Einwand aus der Prüfung vom 18.11. gilt weiter: „zehn E-Mails raus … alles händisch in eine Tabelle“ (GF 2B 1.8) ist ein fester Ablauf |
| Stufe 2, Fristen, Mengen, Vorprüfung Nachweis | Workflow | haltbar (Methodik-Notiz) |
| Stufe 3 | Schnittstelle, ohne KI | haltbar |
| Autonomie Level 2 | – | haltbar |
| Architektur „ein Agent mit mehreren Werkzeugen“ | – | Stufe 1 (Klärfälle) und Stufe 2 (Entsorger-Korrespondenz) haben verschiedene Ziele, also zwei Agenten auf einer Plattform (L8) |

**Reicht der Agent-Anteil für den Auftrag „KI-Agenten“?** Mit dem Entwurf nicht. Im PoC, dem einen Szenario, das der Auftrag prüft, ist der Agent-Anteil „gering, bewusst“ und nicht begründet. Der „hohe“ Agent-Anteil liegt in Stufe 2, die erst nach einem Go aus Stufe 1 kommt und deren Wirtschaftlichkeit nach eigener Rechnung nicht trägt ([[Annahmen & Basiswerte]] 2.2 und §4: Payback ≤ 12 in beiden Fällen verfehlt). Die Prüfung vom 24.11. (Typ-Prüfung), [[Ursachen-Cluster]] („Offen, Phase 3“) und [[Bewertungsmatrix]] Z. 60 („Das Team muss zeigen, wo der Lösungsweg nicht feststeht“) verlangen diese Begründung ausdrücklich. Die passende Frage 1B R3 3.5 (Klärfälle je zehn Standardberichte) und 1B R3 3.4 (Zahl der Labore) nennt das Konzept nicht.

### Leitplanken (Punkt 5)
| Leitplanke | Urteil |
|---|---|
| Freigabe am Ausgang | erfüllt (Z. 78, 90, 92). Gezieltes Prüfen nach Ampel deckt sich mit BL 1A 1.5. Restrisiko „Rest quer lesen“ gegen Zuverlässigkeit als K.-o. (GF 1A 1.4) siehe Gegenposition 3 |
| Datenschutz | im Kern erfüllt (Z. 116). Es fehlen: Pilotdaten anonymisiert, Bundesobjekte raus (BL 2B 1.5, GF 2B 1.4a), Maskieren personenbezogener Daten (Impuls 2, Folie 15). n8n Cloud: EU-Hosting und AV-Vertrag offen benannt (L12) |
| Budget | Lizenzen 600 €/Monat als Annahme gekennzeichnet. Widersprüchlich: „ein Kostendach“ gegen „Pilot extern je Stufe“. Die Reserve von 10 T€ gibt es nur, wenn die CFO 30 T€ zulässt („höchstens 20.000 bis 30.000“, CFO 2B 1.4); die „60 %“ beziehen sich nur auf die Lizenzen (M5) |
| DATEV / bauAV | eingehalten. Code ungenau (L3) |
| Ein internes Projekt zur Zeit | **verletzt** (S3). Stufe 0 läuft „ab sofort, neben Stufe 1“ (Z. 51). Blanco ist Pilotbeteiligter (GF 2B 1.4a) und schreibt zugleich zwei Checklisten. Die Prüf-Checkliste ist „Grundlage für die Ampel in Stufe 1“ (Z. 64), also faktisch Teil von Stufe 1 |
| Pilot-Rahmen (ein Fall, Blanco + 1–2) | Stufe 1 ist ein Fall. Zweiter Prüfer, Skeptiker als Pilotnutzer und KI-Pate können das Team über drei Personen bringen; nicht gezählt |

### Konsistenz (Punkt 6)
- **Entscheidungslog #6:** Zuschnitt (Workflow + eng begrenzter Agent, Ampel im Zweifel rot, ohne Nachweis-Vorprüfung im PoC) ist eingehalten. Die Vorprüfung steht in Stufe 2, kein Konflikt.
- **Entscheidungslog #8:** 30 % in der Problemphase und Planwert nur daneben ist umgesetzt. Die Freigabe wird mit beschleunigt. Aber „Bericht hat den größten Hebel“ (Z. 56) ist in #8 ausdrücklich verworfen („größter belegter Hebel … nicht haltbar“) und steht auch in der Begründung von #9 (M7).
- **Entscheidungslog #9:** deckt sich mit dem Konzept, auch in den beiden angreifbaren Punkten (Stufe 0 parallel trotz „ein Projekt zur Zeit“; „größter Hebel“). #9 verwirft „Rahmen je Stufe“, das Konzept setzt beim Pilot extern einen Rahmen je Stufe (#55).
- **[[Widersprüche & Datenlücken]]:** #2 und #6 (Pilotlaufzeit, interne Zeit) sind als offene Punkte 8 geführt, I = 28.720 € ist die GF-Obergrenze ✓. #7 (Ablageort) offen benannt ✓. **#5 (Ablehnungen) fehlt**, obwohl die Kapazitätssicht und damit der Payback daran hängt. Datenlücke Nacharbeitsquote fehlt bei der Kennzahl (Z. 163).
- **[[Ursachen-Cluster]]:** Rest-Blocker der Startzeit (Terminfindung 2–3 Wochen, BL 1B 1.1b; Probenahme vor Ort, GF 1C 1.1) sind nicht übernommen, die Kennzahl „Startzeit Richtung drei Wochen“ (Z. 167) steht ohne diese Einschränkung. Cluster d (B7, B9) ist dort „raus“, B9 „kaum lösbar (Erklären gehört zur Leistung)“; das Konzept nimmt beide ohne Begründung in Stufe 0 auf (L11).
- **[[Problemkosten]]:** 4a-Summenregel verletzt (M1). 4b: 51,25 % je Standardbericht, nicht je Cluster (M2). Alle Spannen sonst richtig übernommen.
- **[[Annahmen & Basiswerte]]:** §0 nimmt an, der CFO-Rahmen gelte **je Agent**. Das Konzept rechnet strenger mit **einem** Rahmen für das Programm. Das ist vertretbar, muss aber als Abweichung von §0 genannt werden. §2.2 und §4 (K2 besteht den Payback nicht) fehlen bei Stufe 2 (M6).
- **Regel „neueste Information gilt“:** kein Konflikt, es gibt nur Volltexte der Iteration 1.

### Mängelliste

| # | Schwere | Fundstelle | Mangel | Vorschlag |
|---|---|---|---|---|
| S1 | **schwer** | Z. 52, 74–76, 84, 121 | **Agent-Anteil im PoC nicht begründet.** Das einzige Agent-Beispiel (Probe 14) ist laut BL ein Regelabgleich (BL 1A 1.4, BL 2B 1.4). „Nachfragen statt schätzen“ ist eine Eskalation mit festem Pfad, Textbausteinsuche ohne Schleife ist RAG. Der Agent-Fall der eigenen Methodik-Notiz (unbekanntes Layout lesen, zuordnen, Lücken erkennen) steckt im Workflow-Schritt „KI-Extraktion“. Der hohe Agent-Anteil liegt in Stufe 2, die nicht PoC ist und sich nach [[Annahmen & Basiswerte]] 2.2 nicht trägt. Gefordert von Prüfung 24.11., [[Ursachen-Cluster]], [[Bewertungsmatrix]] | Für Schritt 4 (oder 2) konkret zeigen, welche Schritte vom Dokument abhängen: Ziel, Werkzeuge, Bewertung, Korrektur, Abbruch. Klärfälle wählen, bei denen der Weg offen ist (z. B. widersprüchliche Werte, BL 2B 1.3: nachfragen, Rückstellprobe, ungünstigsten Wert). Häufigkeit über 1B R3 3.5 und 1B R3 3.4 belegen, beide in Abschnitt 9 aufnehmen |
| S2 | **schwer** | Z. 135–137 | **Payback als „ungünstig“ bezeichnet, ist aber ein Mischfall** (w, I aus Fall A, L aus Fall B/Plan). Im echten Fall A (L 30 T€) braucht Stufe 1 864 h bzw. 723 h; an der Untergrenze (675 h) verfehlt sie dann **auch die absolute 18-Monats-Grenze** der CFO (CFO 1A 1.1). „Hält 18 Monate“ gilt nur bis L ≤ 26,8 T€. Payback-Definition (L8, netto ab Dauerbetrieb) und Bedingung „Stunden landen in Aufträgen“ nicht genannt | Drei Zeilen zeigen: Fall A, Fall B, Planfall (L = 20 T€ als eigene Annahme). Kritische Kostengrenze 26,8 T€ nennen. L8 und Frage 1B R2 3.5 verlinken |
| S3 | **schwer** | Z. 45, 51, 59, 64; Entscheidungslog #9 | **Stufe 0 parallel zu Stufe 1 verletzt „ein internes Projekt zur Zeit“** (GF 1B 1.6a), obwohl das Konzept die Regel als Begründung anführt. Die Umdeutung „kein IT-Projekt“ ist unbelegt (#23). Blanco ist im Pilot (GF 2B 1.4a, ≤ 1 Tag/Woche je Beteiligtem) und schreibt zugleich zwei Checklisten. Zusätzlich verzerrt eine vor oder neben der Baseline eingeführte Prüf-Checkliste die Vorher-Nachher-Messung, die die CFO verlangt (CFO 1A 1.4) **(Annahme des Prüfers, als Risiko)** | Prüf-Checkliste und Pflichtfeld-Checkliste als Vorarbeit **in** Stufe 1 einplanen und vor der Baseline abschließen, oder Baseline vorher messen. Merkblatt und Ausschreibungs-Bibliothek nach Stufe 1 oder den GF fragen, ob Kleinmaßnahmen als „internes Projekt“ zählen |
| M1 | mittel | Z. 100–110 | **Summe über Cluster entgegen [[Problemkosten]] 4a**, Regel verkürzt zitiert (#45). Die Untergrenze 1.042 h enthält die offene Doppelzählung Regelaufwand Nachweise / B3b + E1 (4a) und B7 aus Cluster d mit einem unbelegten Ersparnissatz von 30 %. Die Lücke „gut 400 h“ gilt nur gegen die untere Zielgrenze (gegen 2.070 h: 1.028 h) | Quantifizierer: Regel für Untergrenzen klären und 4a anpassen. Bis dahin je Stufe einzeln gegen das Viertel stellen. Lücke als 430–1.028 h nennen |
| M2 | mittel | Z. 86, 108 | **51,25 % auf das ganze Cluster a übertragen** (1.153–2.774 h). Der Planwert ist je Standardbericht definiert und zieht die Prüfzeit schon ab ([[Annahmen & Basiswerte]] 2.1, [[Problemkosten]] 4b). Auf die Freigabezeit angewandt zählt die Prüfung doppelt | Planwert nur auf B1: 1.025–2.050 h. Freigabe und B3a getrennt und nur mit 30 % |
| M3 | mittel | Z. 39, 161 | **GF-Kriterium 50 % fehlt im Maßstab** und ist zum „Wunsch“ abgewertet. Der GF stimmt ab „einen Arbeitstag und danach einen halben“ zu (GF 2B 1.2), und er entscheidet (GF 2B 1.4b). [[Annahmen & Basiswerte]] §3: Den GF-Test besteht K1 nur bei einer Prüfzeit unter 1,6 h | 50 % als GF-Zustimmungsschwelle in Abschnitt 2 aufnehmen, Schwelle Prüfzeit ≤ 1,6 h nennen (Frage 1B R3 3.1) |
| M4 | mittel | Z. 42, 136 | **„Baustelle“ gegen Kapazitätssicht.** Die CFO zählt freigesetzte Stunden nur in zusätzlichen Aufträgen (CFO 1A 1.4). Stunden, die auf bestehende Baustellen gehen, tragen den Payback mit 68 €/h nicht. Code falsch (#17). Widerspruch #5 (Ablehnungen) fehlt als Beleg für die Nachfrage | Code GF 1B 1.2a. Klarstellen: Payback nur mit Stunden in zusätzlichen Aufträgen; sonst Kostensicht 60 €/h. Frage 1B R2 3.4 verlinken |
| M5 | mittel | Z. 124–133 | **Budget widersprüchlich.** „Ein Kostendach fürs Programm“ gegen „Pilot extern je Stufe“ (#55) und gegen #9 („verworfen: Rahmen je Stufe“). „60 %“ gilt nur für Lizenzen; laufend gesamt nutzt das Programm 20 T€ = 67–100 % des CFO-Rahmens, die Reserve von 10 T€ gibt es nur bei 30 T€. Abweichung von [[Annahmen & Basiswerte]] §0 („je Agent“) nicht genannt | Externes Gesamtbudget fürs Programm nennen. Reserve als „nur bei CFO-Obergrenze 30 T€“ kennzeichnen. Abweichung von §0 benennen |
| M6 | mittel | Z. 53, 94 | **Stufe 2: bekanntes negatives Ergebnis fehlt.** [[Annahmen & Basiswerte]] 2.2/§4: K2 verfehlt Payback ≤ 12 in beiden Fällen (Fall A gar kein Payback). Das Konzept nennt nur „400 h unklar“. Gerade diese Stufe trägt den hohen Agent-Anteil (S1) | Ergebnis nennen und sagen, was sich durch die gemeinsame Plattform ändert (z. B. kein zweites I, Grenzkosten statt voller L); als Annahme kennzeichnen |
| M7 | mittel | Z. 56; Entscheidungslog #9 | **„größter Hebel“ als Teamtatsache.** In [[Ursachen-Cluster]] (W2-Bewertung) und Entscheidungslog #8 verworfen. Belegt ist nur die GF-Meinung (GF 2B 1.1) und der „am besten begründete Vorrang“ | „Der GF sieht hier den größten Hebel (GF 2B 1.1); im Team: am besten begründeter Vorrang“. #9 angleichen |
| M8 | mittel | Z. 38, 41, 150, 167 | **Ziel nicht messbar.** Das Viertel bezieht sich auf die Bürozeit insgesamt, die niemand gemessen hat. Gemessen wird nur an Pilotvorgängen. Die von der CFO verlangte vierwöchige Zeitaufschreibung (CFO 1C 1.3, 2B 1.2: „Ohne Baseline gibt es von mir keine Empfehlung“) fehlt. Startzeit-Kennzahl ohne die Rest-Blocker aus [[Ursachen-Cluster]] (BL 1B 1.1b) | Zeitaufschreibung vor Stufe 1 als Baseline der Bürozeit einplanen. Ziel zusätzlich in PL-h je Stufe. Startzeit nur als Nebenwirkung führen |
| L1 | leicht | Z. 73 | „2 Labore liefern CSV“ (#29) | „könnten liefern, bisher nicht genutzt“ |
| L2 | leicht | Z. 78 | Code GF 2B 1.3 für „nichts ungeprüft raus“ (#35) | GF 2B 1.4a, BL 1A 1.5 |
| L3 | leicht | Z. 117 | „DATEV und bauAV tabu (GF 2B 1.4a)“ (#51) | bauAV nur im Pilot; DATEV CFO 2B 1.3a |
| L4 | leicht | Z. 25–26 | B3a- und B3b+E1-Stunden ohne Hinweis auf Ann.15/16 | „Anteil Annahme“ |
| L5 | leicht | Z. 56 | GF-Assistent nur teilweise übernommen (#21); Vorschriften-Recherche (C3, A3-Wissen) fehlt | „teilweise“; Rest begründet zurückstellen |
| L6 | leicht | Z. 131, 155 | KI-Pate als „interne Kontrolle der Ergebnisse“ umgedeutet (#57), L9 offen | Umdeutung kennzeichnen, L9 nennen |
| L7 | leicht | Z. 144 | PL-Wunsch aus Vorlesungsbeispiel (#60) | „übertragen aus Impuls 1“ |
| L8 | leicht | Z. 121 | „Ein Agent“, aber zwei Agenten mit verschiedenen Zielen | „ein Agent je Stufe auf einer Plattform“ |
| L9 | leicht | Z. 66, 68 | Ausschreibungs-Bibliothek: Referenzen und Nachweise sind laut CFO 1A 1.2 Verwaltungsarbeit (4 h/Woche, steckt in B8), nicht PL-Zeit aus B7. 30 % Wirkung unbelegt (#28). Zudem bietet der GF heute „nur noch gezielt“ an (GF 1B 1.2c); frei werdende Zeit kann in mehr Angebote statt in weniger Stunden gehen | Wirkung als Annahme kennzeichnen, Anteil PL vs. Verwaltung offen nennen |
| L10 | leicht | Z. 63, 65, 94 | Stufe 2 enthält E5 (keine Maßnahme) und den Regelaufwand Nachweise. Merkblatt (Vollmacht) und Checkliste wirken auf B3b + E1 und senken den Ausgangswert von Stufe 2. Die Pflichtfeld-Checkliste fängt nur eigene Fehler: Der Entsorger fordert teils laut Genehmigung zusätzliche Parameter (BL 1B 1.1d, BL 2B 1.1; Prüfung 24.11., #7) | in Abschnitt 4 nennen; Baseline Stufe 2 vor Stufe-0-Wirkung |
| L11 | leicht | Z. 51, 65 | Cluster d (B7, B9) ist im [[Ursachen-Cluster]] „raus“, B9 „kaum lösbar“; Aufnahme in Stufe 0 nicht begründet | kurz begründen (ohne KI, kaum Kosten) |
| L12 | leicht | Z. 119; Abschnitt 9 | Fehlende Leitplanken: Anonymisierung und Bundesobjekte raus (BL 2B 1.5), Maskierung (Impuls 2, Folie 15). Fehlende offene Punkte: 1B R3 3.5, 1B R3 3.4, 1B R2 3.5 (L8), 1B 3.2 (interne Zeit), 1B R2 3.4 (Ablehnungen) | ergänzen |
| L13 | leicht | Z. 135–137 | Kostensicht nicht gezeigt (812 h / 652 h bei 60 €/h) | Zeile ergänzen, wie in [[Annahmen & Basiswerte]] §0 |
| L14 | leicht | Z. 59, 115, 163 | Stufe-0-Aufwand (rund 5–8 Personentage plus Pflege) nicht im Budget („kosten kaum Geld“). Wer n8n-Flows baut und pflegt, ist offen (Frage GF 1B 3.4) (#47). Nacharbeitsquote ohne Ausgangswert (CFO 2B 1.2), GF verlangt „weniger“ (GF 2B 1.2) | als interne Kosten bzw. offene Punkte führen |

### Gegenpositionen (Punkt 7)

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| Stufe 1 ist der PoC für einen **KI-Agenten** (Dozent) | „Ihr PoC ist ein Workflow mit KI-Extraktion. Ihr einziger Agent-Fall ist eine Rückfrage, wenn Raum und Probe nicht passen, und das nennt Blanco selbst eine Vorprüfung. Den echten Agent-Fall schiebt ihr in Stufe 2, die sich nach eurer eigenen Rechnung nicht trägt. Wo entscheidet euer Agent im PoC?“ | S1: offene Wege im Bericht konkret zeigen (unbekannte Layouts, widersprüchliche Werte mit Handlungsoptionen BL 2B 1.3). Häufigkeit über 1B R3 3.4 und 3.5 belegen. Im PoC-Durchstich mindestens einen solchen Fall mit Agent-Schleife vorführen |
| Payback Stufe 1 (CFO) | „Das ist nicht mein ungünstiger Fall. Mit 30.000 € laufend reichen Ihnen 675 Stunden nicht einmal für 18 Monate. Und die 68 € je Stunde gibt es nur, wenn die Stunden in zusätzlichen Aufträgen landen. Sie schreiben selbst ‚Baustelle‘. Woher wissen Sie, dass aus vier Stunden je Bericht, verteilt auf neun Projektleiter, neue Aufträge werden?“ | S2, M4: Fall A, B und Planfall nebeneinander, kritische Grenze 26,8 T€. Abgelehnte Anfragen 2025 (1B R2 3.4), Berichtsmenge (1B R2 3.1), Payback-Definition (1B R2 3.5). Für die Baustellen-Stunden nur Kostensicht |
| Stufenplan „ein Projekt zur Zeit“ (GF) | „Ich habe gesagt, ein internes Projekt zur Zeit, und einen halben Tag statt einem, dann bin ich dabei. Sie starten vier Sofortmaßnahmen neben dem Piloten, Herr Blanco steckt in beidem, und Ihr Maßstab sind 30 %.“ | S3, M3: Stufe 0 sequenzieren oder in Stufe 1 einbauen; 50 % als GF-Schwelle führen, Prüfzeit-Schwelle 1,6 h nennen (1B R3 3.1) |
| Ziel „ein Viertel der Bürozeit“ (Dozent) | „Die Bürozeit hat niemand gemessen, und Sie messen nur Pilotvorgänge. Woran sieht der GF in einem Jahr, ob das Viertel erreicht ist, und warum sollte die Startzeit sinken, wenn sie an Terminfindung und Probenahme hängt?“ | M8: vierwöchige Zeitaufschreibung (CFO 1C 1.3) vor Stufe 1; Ziel in PL-h je Stufe; Startzeit als Nebenwirkung, Ursache des Starttermins mit erfassen |

### Gesamturteil
Der Entwurf ist sorgfältig belegt: 48 von 67 Aussagen stimmen, Zitate sind wörtlich, Block FB, A3 und B6 sind nicht doppelt gezählt, und die ehrliche Aussage „erreichbar, aber nicht gesichert“ ist richtig. **Nicht tragfähig** sind drei Punkte: Der Agent-Anteil des PoC ist nicht begründet (S1), die Payback-Aussage steht auf einem Mischfall (S2), und die parallele Stufe 0 widerspricht der GF-Vorgabe, die das Konzept selbst als Grundlage nennt (S3). Alle drei müssen vor der Persona-Prüfung behoben werden.
**Nachbessern:** **Projektmanager/Nutzer** (Konzept, Entscheidungslog #9: „größter Hebel“, „Rahmen je Stufe“). **Quantifizierer:** Regel 4a für Untergrenzen klären, Payback-Tabelle Fall A / Fall B / Planfall mit Kostensicht, Planwert 51,25 % nur auf B1.

## Prüfung 24.11.2026 – Schwachstellen-Register (`04 Probleme/Schwachstellen.md`, `02 Wissensbasis/Prozesse/Dokumentenfluss.md`, `04 Probleme/Widersprüche & Datenlücken.md` Abschnitt DF)

**Prüfgegenstand:** [[Schwachstellen]] (S01–S49, Stand 24.11.2026, Analyst), [[Dokumentenfluss]] (Lücken DF1–DF23), Abschnitt „Datenlücken aus dem Dokumentenfluss“ in [[Widersprüche & Datenlücken]]. Maßstab: [[KI-Agent vs. Chatbot vs. Workflow]]. Abgleich mit den drei Volltexten der Iteration 1, [[Problemnetz]], [[Ursachen-Cluster]], [[Problemkosten]], [[Entscheidungslog]] (#6, #8). Geprüft am 24./25.11.2026 (nach Limit-Abbruch fortgesetzt).

**Stichprobe: 49 Aussagen aus 31 von 49 Zeilen (63 %)**, alle drei Agent-Zeilen vollständig. Ergebnis: **41 belegt · 6 abgeleitet · 1 unbelegt · 1 falsch.** Dazu 12 Zellen im Dokumentenfluss.
**Mängel:** 2 schwer · 3 mittel · 10 leicht. Zeilenangaben beziehen sich auf `Schwachstellen.md`, sofern nicht anders genannt.

### Beleg-Prüfung
| # | Zeile | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | 31 (S01) | PL tippt Laborwerte aus PDF in Word | GF 1A 1.1, GF 2B 1.8 | belegt | | – |
| 2 | 31 (S01) | Vergleich mit Excel-Grenzwerttabelle | BL 1A 1.1, 1A 1.3 | belegt | | – |
| 3 | 31 (S01) | mobiplan-Daten fließen nicht in den Bericht | GF 1A 1.1, BL 1B 1.1c | abgeleitet | Zulässig, sehr nah am Text („am Ende tippt der Projektleiter alles in einen Word-Bericht“) | – |
| 4 | 32 (S02) | Layout je Labor, 2 Labore könnten CSV, Freitext „Romane“ | BL 1A 1.3, 1C 1.1 | belegt | | – |
| 5 | 33 (S03) | gut ein Arbeitstag, 70 % Regelarbeit | BL 1B 1.2, 1A 1.2 | belegt | 70 % gelten für den ganzen Standardbericht, nicht nur fürs Schreiben (DF3 sagt das richtig) | – |
| 6 | 34 (S04) | Probe 14, Raum 0.21 / 0.12 | BL 1A 1.4 | belegt | | – |
| 7 | 35 (S05) | Kita-Gutachten, vom Kunden gefunden | BL 1A 1.4 | belegt | | – |
| 8 | 36 (S06) | Checkliste „nur im Kopf …“ | BL 2B 1.4 | belegt | | – |
| 9 | 37 (S07) | bis 1 Woche Liegezeit, 3 h aktiv | BL 1B 1.1b | belegt | | – |
| 10 | 37 (S07) | „Fällt einer von beiden [Blanco oder erfahrener Prüfer] zwei Wochen aus, stauen sich die Freigaben“ | BL 1B 1.7a | **falsch** | BL meint „ich oder der Abfall-Kollege“. Der Stau der Berichtsfreigaben hängt an Blanco, der Abfall-Kollege bremst die Nachweise. Den zweiten Prüfer nennt 1B 1.7a nicht. | „Fällt Blanco zwei Wochen aus, stauen sich die Freigaben (BL 1B 1.7a)“ |
| 11 | 38 (S08) | fehlender Parameter fällt erst beim Entsorger auf; 1 h + 2 Wochen | BL 1A 1.4, 1C 1.3 | belegt | | – |
| 12 | 38 (S08) | Zusatzparameter der Zielanlage stehen beim Laborauftrag „oft noch nicht fest“ | BL 2B 1.1 | abgeleitet | Folgt aus der Reihenfolge (Laborauftrag vor Entsorgeranfrage), wörtlich sagt es niemand | als Annahme markieren |
| 13 | 39 (S09) | Excel und Outlook je PL, Analyse 2 Wochen vor Entsorgung abgelaufen | BL 1B 1.6a | belegt | | – |
| 14 | 40 (S10) | 5–8 Anfragen bei Unbekannten, gut die Hälfte sagt ab, mind. 3 vergleichbare Angebote | BL 1B 1.3 | belegt | | – |
| 15 | 40 (S10) | 12 h für 8 Fraktionen | BL 1B 1.8b | belegt | | – |
| 16 | 40 (S10) | zehn E-Mails, Absagen, uneinheitliche PDFs | GF 2B 1.8 | belegt | | – |
| 17 | 40 (S10) | Pauschale deckt den Aufwand nicht | GF 1C 1.2 | belegt | | – |
| 18 | 40 (S10) | Typ: „neue Entsorger suchen, nachfassen, bis drei vergleichbare Angebote da sind“ | BL 1B 1.3 | abgeleitet | Nachfassen belegt („oft noch ein Anruf hinterher“). Dass nach Absagen neue Entsorger gesucht werden, sagt niemand. Kennt BL den Entsorger, „kann ich gezielt anfragen“. | als Ableitung kennzeichnen |
| 19 | 40 (S10) | „Die Methodik-Notiz nennt diesen Fall als Agent“ | Methodik Z. 30 | belegt (Verweis) | Der Verweis stimmt. Die Tabelle dort ist aber „eigene Einordnung“ des Teams, keine Vorlesungsquelle. Als Autorität taugt sie nicht (Mangel S1). | – |
| 20 | 41 (S11) | eingescannte PDFs, Preisspiegel Excel, Vergabekriterien, Bauherr entscheidet | BL 1A 1.3, 1B 1.1c, 1B 1.3 | belegt | | – |
| 21 | 42 (S12) | günstigster Entsorger braucht Zusatzparameter | BL 2B 1.1 | belegt | | – |
| 22 | 43 (S13) | sechs SBB-Gründe, Nachforderung bei ca. jedem 5. | BL 1B 1.6a, 1B 1.8a | belegt | | – |
| 23 | 43 (S13) | Gründe werden „vor der Einreichung nicht systematisch geprüft“ | BL 2B 1.4 | abgeleitet | BL 2B 1.4: Bei Nachweisen werden „Mengen, Abfallschlüssel, Anlage, Vollmacht und Fristen“ geprüft, nur ohne schriftliche Checkliste | „ohne festgeschriebene Checkliste geprüft“ |
| 24 | 43 (S13) | „2–4 Wochen je Schleife“ | BL 1B 1.6a | abgeleitet | 2–4 Wochen ist die Bestätigungsdauer (1B 1.6a), eine Schleife kostet 2–3 Wochen (1B 1.1d) | Zahlen trennen |
| 25 | 44 (S14) | Unterlagen neu zusammenstellen, Nachanalysen, hinterhertelefonieren | GF 2B 1.8 | belegt | | – |
| 26 | 44 (S14) | fünf Optionen bei SBB-Nachforderung | BL 2B 1.3 | belegt | wörtlich vollständig | – |
| 27 | 44 (S14) | „Zeit, Geld, Risiko, such dir zwei aus“ | BL 2B 1.3 | belegt | Bezieht sich auf alle drei Fallgruppen (fehlende Unterlagen, widersprüchliche Werte, SBB), nicht nur auf die SBB (wichtig für Mangel S2) | – |
| 28 | 44 (S14) | Behördenkommunikation und Entscheidung bleiben Mensch | GF 1A 1.2, 2B 1.3 | belegt | | – |
| 29 | 45 (S15) | Verbund, POP/HBCD, andere Bundesländer, Analysen kurz vor Ablauf | BL 2B 1.2 | belegt | | – |
| 30 | 45 (S15) | „Die Formulare sind nicht das Problem …“ | BL 2B 1.2 | belegt | | – |
| 31 | 45 (S15) | EPS-Fall | BL 1C 1.2 | belegt | | – |
| 32 | 45 (S15) | Typ: „der Prüfweg steht vorher nicht fest“ | BL 2B 1.2, 2B 1.4 | abgeleitet | BL 2B 1.2 nennt fünf feste Prüfpunkte; den „Abgleich der Nachweisdaten mit Gutachten und Angeboten“ hält BL für delegierbar (2B 1.4). Offen sind nur die Sonderfall-Recherche und das fachliche Urteil. Siehe Mangel M1. | – |
| 33 | 46 (S16) | SBB-Anmerkungen als PDF-Brief | BL 1B 1.6b | belegt | | – |
| 34 | 49 (S19) | Waage 10–20 %, Abgleich von Hand in Excel | BL 1B 1.4b | belegt | | – |
| 35 | 50 (S20) | 1–2 Fahrten pro Monat, 1,5 h für 30 s | BL 1B 1.5 | belegt | | – |
| 36 | 53 (S23) | 10 % Arbeit / 90 % Warten; halbes Jahr je Fraktion; Verzögerung „eher Regel als Ausnahme“ | BL 1B 1.1b, GF 2B 1.6, GF 1B 1.1b | belegt | | – |
| 37 | 54 (S24) | „Matteo, kurze Frage …“ zehnmal am Tag | BL 1B 1.7b | belegt | | – |
| 38 | 56 (S26) | „Schnitzeljagd“; LfU / untere Abfallbehörde; „ein paar Stunden Klärung extra“ | GF 1C 1.2, 1C 1.4 | belegt | | – |
| 39 | 56 (S26) | abweichende Vollzugspraxis je Landkreis ist „nirgends dokumentiert“ | GF 1C 1.4 | **unbelegt** | GF sagt nur „jeder Landkreis tickt etwas anders“ | streichen oder als Annahme markieren |
| 40 | 59 (S29) | zwei Tage niemand signiert, seitdem mehr Karten | BL 1B 1.7a | belegt | | – |
| 41 | 60 (S30) | ein halbes Jahr Besetzung, 1,5–2 Jahre Einarbeitung | GF 1B 1.4a/b | belegt | | – |
| 42 | 66 (S36) | 10–15 %, 6 statt 3 Wochen, große Büros 2, Aufschlag 30–50 % | GF 1C 1.3, 1B 1.3b, CFO 2B 1.7 | belegt | | – |
| 43 | 69 (S39) | einstelliger DB, unter 60 €/h, Privatkunden nahe null | CFO 2B 1.6, 2B 1.8 | belegt | | – |
| 44 | 71 (S41) | 2–3 Tage, 25–30 %, 4 h/Woche, Wissen bei CFO | GF 1B 1.2c, CFO 1A 1.2, BL 1B 1.7a | belegt | | – |
| 45 | 72 (S42) | 1.400 Angebote, 2,5–3 h, „grob“ 40–50 % | CFO 2B 1.2, 1C 1.2, GF 1C 1.1 | belegt | | – |
| 46 | 73 (S43) | Rechnung 3–4 Wochen nach Feldarbeit, 100.000 € | CFO 2B 1.1 | belegt | | – |
| 47 | 74 (S44) | jede 10. B2G-Rechnung, 1 h, 3–4 Wochen | CFO 2B 1.1 | belegt | | – |
| 48 | 76 (S46) | 8 / 5 / 10 h pro Woche | CFO 1A 1.2 | belegt | | – |
| 49 | 79 (S49) | Quote 50 → 53 %, Rendite 14 → 11 % | CFO 2B 1.5 | belegt | | – |

### Typ-Prüfung
Leitfrage: Steht der Lösungsweg vorher fest? Maßstab: [[KI-Agent vs. Chatbot vs. Workflow]].

| Zeile | Typ im Register | Urteil | Begründung |
|---|---|---|---|
| S10 Entsorger anfragen | Agent | **haltbar mit Auflage** | Offener Teil belegt: Bei unbekannten Entsorgern ist nicht vorab klar, wer annimmt, die Hälfte sagt ab oder schweigt (BL 1B 1.3), danach muss nachgefasst werden. Aber: Bei bekannten Entsorgern fragt BL „gezielt“ an (fester Weg). Jede Anfrage verlässt das Haus mit fachlichem Inhalt (Abfallschlüssel, Analysen) und braucht Freigabe (GF 1A 1.2). Die Begründung „viele externe Akteure“ trägt deshalb nicht allein; tragen muss sie der interne Teil: Absagen und Schweigen auswerten, passende Entsorger nach Genehmigung finden, Nachfassen vorschlagen. Der Verweis auf die Methodik-Notiz ist keine Quelle (eigene Einordnung). |
| S14 SBB-Nachforderung beantworten | Agent | **haltbar mit Auflage** | Weg hängt am Inhalt des Schreibens (freier PDF-Brief, BL 1B 1.6b), Unterlagen liegen bei Labor, Entsorger, Bauherr (GF 2B 1.8). Gegen „Agent“ spricht: Gründe (6, BL 1B 1.6a) und Optionen (5, BL 2B 1.3) sind bekannt und abzählbar, die Abwägung bleibt Mensch, Behördenkontakt ebenso (GF 1A 1.2, 2B 1.3). Die Begründung darf sich deshalb nicht auf die „Abwägung zwischen Optionen“ stützen, sondern auf das Vorbereiten: Schreiben deuten, fehlende Unterlagen bei mehreren Akteuren ermitteln, Optionen mit Folgen aufbereiten. |
| S15 Sonderfälle beim Nachweis | Agent | **nicht haltbar in der jetzigen Begründung** | BL 2B 1.2 nennt fünf feste Prüfpunkte, BL 2B 1.4 hält den Abgleich der Nachweisdaten für delegierbar: Workflow. Was offen ist, ist entweder fachliches Urteil, das BL ausdrücklich nicht delegiert (Spiegeleinträge, Repräsentativität; BL 1A 1.2, 2B 1.4), oder Recherche mit Quelle, also nach Maßstab Chatbot/RAG wie S26. Inkonsistent: Dieselbe Tätigkeit „Annahmekriterien aus Genehmigungen anderer Bundesländer“ ist in S12 nur „Agent-Anteil möglich“. Vorschlag: auf Workflow mit „Agent-Anteil möglich“ herabstufen oder in S14 aufgehen lassen. |
| S01 Laborwerte übertragen | Workflow, Agent-Anteil möglich | **vertretbar, aber Maßstab ungleich** (Mangel S1) | „Jedes Labor mit eigenem Layout“ (BL 1A 1.3) ist eine bekannte, endliche Menge, kein „unbekanntes Layout“: Workflow ist vertretbar. Aber die Methodik-Notiz (Z. 29) stuft genau diese Aufgabe als Agent ein, und das Register übergeht das ohne Erklärung, während es dieselbe Tabelle für S10 als Beleg nutzt. |
| S03, S08, S11, S12, S41, S42 | Workflow, Agent-Anteil möglich | zu Recht Workflow | Die Vermerke sind vorsichtig formuliert und als „nicht belegt“ gekennzeichnet. S12: der Agent-Anteil ist hier genauso belegt wie in S15 (BL 2B 1.2), siehe oben. |
| S26 | Workflow (Chatbot/RAG), Agent-Anteil möglich | Workflow richtig; Vermerk unbelegt | Der Vermerk stützt sich auf „nirgends dokumentiert“ (Beleg #39, unbelegt). |
| S24, S40 | Workflow / ohne KI mit Chatbot-Vermerk | richtig | Frage → Antwort mit Quelle, keine Aktion. Dass BL von einem „Agent, der unser Wissen bündelt“ spricht (BL 1B 1.7a), ändert den Typ nicht. |
| Workflow als Agent verkauft | – | **keiner im Register** | Im Gegenteil: Das Register ist eher zu streng als zu großzügig. Aber: Entscheidung #6 verkauft K1 als „Bericht-Agent“ mit „Agent für Klärfälle“, für den das Register keine Zeile hat (Mangel S2). |

### Vollständigkeit und Cluster
- **Alle 39 Netz-Probleme haben eine Zeile** (nachgezählt: W1–W3, A1–A4, A6, B1, B2, B3a, B3b, B4–B11, C1–C5, D1–D5, E1–E6, F1–F3), dazu A5 und D6 in S31. Keine doppelte Zeile. Nahe beieinander, aber abgegrenzt: S04/S05 (zwei Fehlerarten), S08/S12 (eigener Fehler gegen Anlagenforderung), S13/S14/S16 (vorbeugen, beantworten, lesen).
- **Fehlende Zeile (Mangel S2):** widersprüchliche Laborwerte und fehlende Unterlagen im Bericht. Belegt in BL 1B 1.1d (Schleife 4: „Werte sind widersprüchlich“), BL 2B 1.3 (vier Optionen: beim Labor nachfragen, Rückstellprobe, ungünstigster Wert, trennen; bei fehlenden Unterlagen: beim Bauherrn nachfordern oder in Altgutachten recherchieren), BL 2B 1.5 (Testfälle „widersprüchlich“), GF 2B 1.7 („uneindeutige Laborwerte, Worst-Case-Annahme ja oder nein“). Wie oft das vorkommt, ist nicht belegt.
- **Auszählung Typ × Cluster** (Z. 84–89): nachgezählt, alle Zahlen stimmen (3 / 19 / 27; 7 / 11 / 4 / 2 / 2 / 23).
- **Cluster-Spalte gegen [[Ursachen-Cluster]]:** passt bei 48 von 49 Zeilen nach der Regel in Z. 26. Abweichung S21 (E5 → „keins“): begründet mit [[Problemkosten]] (zweite Begehungen im Rest des Blocks FB, keinem Cluster zugeordnet). Inhaltlich richtig, aber die Regel in Z. 26 nennt die Ausnahme nicht (leicht). S15 (E1, C3) steht unter Entsorgung, C3 gehört zu e; vertretbar, weil E1 führt.
- **C2/C5 unter „keins“ (außer S01):** vertretbar. [[Ursachen-Cluster]] Z. 33 nennt C2/C5 nur als Bedingung („umgehen“), nicht als Ursache des Clusters. S17 (Gutachten → eANV) würde eher zu Entsorgung passen als zu „keins“, ist aber als C2 nach der Regel richtig eingeordnet.

### Dokumentenfluss (Stichprobe 12 Zellen)
| # | Zelle | Inhalt | Stufe | Befund |
|---|---|---|---|---|
| 1 | Bericht 1, Dauer | 4 h, 2–3 Wochen | belegt | BL 1B 1.1b |
| 2 | Bericht 2, Rolle (DF16) | Lücke | Lücke berechtigt | BL 1B 1.1a „zwei Leute“, GF 1B 1.4b nennt eine Hilfskraft, die Besetzung sagt niemand |
| 3 | Bericht 3, Rolle (DF6) | Lücke | Lücke berechtigt | BL 1A 1.1 und 1B 1.1a Schritt 5 nennen keine Rolle |
| 4 | Bericht 5, Dauer (DF3) | Lücke | Lücke berechtigt | nur Gesamtwert „gut einen Arbeitstag“ |
| 5 | Bericht 7, Rolle | BL oder erfahrener Kollege | belegt | BL 2B 1.4 |
| 6 | Bericht 8, Rolle (DF15) | Lücke | Lücke berechtigt | BL 1B 1.1a Schritt 7 „Interne Prüfung durch mich, Versand und Besprechung“ ist mehrdeutig; Hinweis in die Lücke aufnehmen |
| 7 | Abfall 1, System (DF14) | Lücke | Lücke berechtigt | BL 1B 1.1c nennt kein Format für das Entsorgungskonzept |
| 8 | Abfall 2, Rolle | „PL bereitet vor (BL 2B 1.6)“ | abgeleitet | 2B 1.6 betrifft die Wahl des Entsorgungswegs, nicht die Anfrage. BL fragt laut 1B 1.3 selbst an („Ich kenne natürlich die Entsorger persönlich“). Als Annahme markieren. |
| 9 | Abfall 4, Dauer (DF7) | Lücke | Lücke berechtigt | Obergrenze ergänzen: „Entsorgungskonzept, Angebote, Nachweise: 4 Tage“ (BL 1B 1.1b) |
| 10 | Abfall 6, Rolle | „PL als Bevollmächtigte (BL 1B 1.5)“ | abgeleitet | BL sagt „wir“. Abfall 9 markiert dasselbe „wir“ als Annahme, Abfall 6 nicht: uneinheitlich |
| 11 | Angebot 5, System (DF13) | Lücke | Lücke berechtigt | CFO 1C 1.2 nennt kein System |
| 12 | Weitere 1, Anmeldekanal (DF12) | Lücke | Lücke berechtigt | CFO 2B 1.1 nennt nur „von Hand in die bauAV“ |

Zählung nachgeprüft: 34 Schritte × 6 Spalten = 204 Zellen, 36 Lücken-Zellen, DF1–DF23 vollständig im Abschnitt „Datenlücken aus dem Dokumentenfluss“, jede mit Zielperson. Keine Lücke war aus dem Volltext füllbar.

### Konsistenz
- **Register gegen Methodik-Notiz:** Widerspruch bei S01 (Methodik Z. 29 „Agent“, Register „Workflow“), ohne Erklärung. Siehe Mangel S1.
- **Register gegen [[Entscheidungslog]] #6:** K1 ist „Workflow für Extraktion, Abgleich und Vorlage plus eng begrenzter Agent für Klärfälle“. Im Register hat Cluster a keine Agent-Zeile, Muster 6 sagt das ausdrücklich. Die Klärfälle stehen nirgends im Register (Mangel S2). Das Register widerspricht der Szenario-Wahl nicht ausdrücklich, liefert ihr aber keinen Beleg für den Agent-Teil.
- **Register gegen [[Problemnetz]]:** IDs gleich; Kette 1 nennt den Agent-Anteil des Berichts ebenfalls „nicht im Hebel“. Konsistent.
- **Zahlen:** 70 %, 1 Arbeitstag, 12 h, 10–15 %, 100.000 €, jeder 5. Nachweis, 50 → 53 %: in Register, Dokumentenfluss, Problemnetz und Ursachen-Cluster gleich.
- **Neueste Information:** alle Aussagen aus Iteration 1, keine neuere Quelle; Widersprüche #2, #5, #7 richtig offen gelassen.
- **Muster 1–6 gegen S-IDs:** alle genannten IDs existieren und passen, mit vier Einschränkungen (leicht): Muster 1 „automatisch läuft nur mobiplan → bauAV“ ist ein BL-Zitat (1B 1.1c), aber S48 nennt selbst den DATEV-Export (CFO 2B 1.3a). Muster 2 zählt S09 (Frist) und S12 (Forderung der Anlage) zu „Prüfregeln im Kopf“; beides sind keine internen Prüfregeln. Muster 6 sagt „fast nur“, es sind alle drei. Muster 6 hängt an S15 und an der fehlenden Zeile aus S2.

### Mängelliste
| # | Schwere | Fundstelle | Mangel | Vorschlag |
|---|---|---|---|---|
| S1 | **schwer** | Z. 31 (S01), Z. 40 (S10), Z. 99 (Muster 6); Methodik Z. 29–30 | Ungleicher Maßstab. Dieselbe Tabelle der Methodik-Notiz (eigene Einordnung, keine Vorlesung) dient bei S10 als Beleg für „Agent“, bei S01 wird ihre Agent-Einstufung stillschweigend auf „möglich, nicht belegt“ gesenkt. Muster 6 („offene Lösungswege fast nur in der Entsorgung“) ist ein Ergebnis dieser Ungleichheit, nicht des Volltexts. | Einen Beleg-Maßstab für alle Zeilen: Agent nur, wenn der offene Weg im Volltext belegt ist. Methodik-Tabelle als Quelle streichen. Widerspruch S01 ↔ Methodik Z. 29 auflösen (eine der beiden Stellen ändern, mit Grund). |
| S2 | **schwer** | Register fehlt; betrifft Muster 6 und Entscheidung #6 | Keine Zeile für widersprüchliche Laborwerte und fehlende Unterlagen im Bericht (BL 1B 1.1d, 2B 1.3, 2B 1.5; GF 2B 1.7). Genau das ist der „Klärfall“ des gewählten K1, mit offenen Optionen und mehreren Akteuren (Labor, Bauherr) wie S14. | Zeile S50 anlegen, Typ nach Maßstab begründen (Kandidat Agent für die Vorbereitung; Entscheidung bleibt Mensch, GF 2B 1.7), Häufigkeit als Lücke führen. Muster 6 danach neu formulieren. |
| M1 | mittel | Z. 45 (S15) | Agent-Einstufung trägt nicht: feste Prüfpunkte (BL 2B 1.2) und delegierbarer Abgleich (BL 2B 1.4) sind Workflow, die offenen Teile sind Urteil oder RAG; widerspricht S12 und S26. | herabstufen oder in S14 aufgehen lassen |
| M2 | mittel | Z. 40 (S10), Z. 44 (S14) | Begründung stützt sich auf externe Akteure und Abwägung; beides kann ein Agent hier nicht selbst tun (GF 1A 1.2, 2B 1.3). | Begründung auf die internen offenen Schritte stützen (siehe Typ-Prüfung) |
| M3 | mittel | Z. 37 (S07) | „Fällt einer von beiden …“ gibt BL 1B 1.7a falsch wieder (Beleg #10). | korrigieren |
| L1 | leicht | Z. 38 (S08) | Ableitung „oft noch nicht feststeht“ nicht markiert | als Annahme markieren |
| L2 | leicht | Z. 43 (S13) | „nicht systematisch geprüft“ übergeht BL 2B 1.4; 2–4 Wochen ist Bestätigungsdauer | umformulieren, Zahlen trennen |
| L3 | leicht | Z. 56 (S26) | „nirgends dokumentiert“ unbelegt | streichen oder markieren |
| L4 | leicht | Z. 94 (Muster 1) | „nur mobiplan → bauAV“ gegen DATEV-Export (S48) | „außer mobiplan → bauAV und dem DATEV-Export“ |
| L5 | leicht | Z. 95 (Muster 2) | S09, S12 passen nicht zu „Prüfregeln im Kopf“ | herausnehmen oder Muster weiter fassen |
| L6 | leicht | Z. 99 (Muster 6) | „fast nur“, obwohl alle drei | nach S1/S2/M1 neu formulieren |
| L7 | leicht | Z. 26 | Ausnahme S21 (E5 → keins) fehlt in der Regel | Ausnahme in Z. 26 nennen |
| L8 | leicht | Z. 23 | „Typ bewertet die Schwachstelle so, wie sie heute abläuft“: Der Maßstab ordnet Aufgaben für eine Maschine ein; was heute ein Mensch tut, wirkt immer offen. Der Dozent wird fragen, welcher Teil offen bleibt, wenn der Mensch entscheidet. | Satz ergänzen: Typ gilt für den Teil, den eine Maschine übernehmen dürfte (Leitplanken GF 1A 1.2, 2B 1.3) |
| L9 | leicht | Dokumentenfluss Z. 43, 47 | Rolle Abfall 2 und 6 abgeleitet, aber nicht als Annahme markiert (Abfall 9 schon) | einheitlich markieren |
| L10 | leicht | Dokumentenfluss Z. 45, 35 | DF7 ohne die Obergrenze 4 Tage (BL 1B 1.1b); DF15 ohne Hinweis auf BL 1B 1.1a Schritt 7 | ergänzen |

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| Muster 6: offene Lösungswege fast nur in der Entsorgung, Cluster a ist Workflow | „Die Gruppe hat den Bericht-Agenten gewählt (#6), aber ihr eigenes Register findet im Bericht keinen Agenten. Entweder ist die Wahl falsch oder das Register. Und widersprüchliche Laborwerte (BL 2B 1.3) haben dieselbe Struktur wie die SBB-Nachforderung.“ | S2-Zeile anlegen und einheitlich einstufen. Dann ehrlich sagen: Der Agent-Anteil von K1 ist schmal und an die Häufigkeit der Klärfälle gebunden. Häufigkeit ist offen (Fragerunde 3 voll), also im PoC erheben, nicht behaupten. |
| S10 Entsorger anfragen ist Agent | „Jede Anfrage braucht Freigabe (GF 1A 1.2), bekannte Entsorger fragt BL gezielt an. Bleibt ein Mail-Seriendruck mit Wiedervorlage: Workflow.“ | Belegen, dass der offene Teil bei Unbekannten liegt (BL 1B 1.3: 5–8 Anfragen, Hälfte Absage) und dass der Agent intern entscheidet, wen er vorschlägt und wann nachgefasst wird. Ohne Anteil unbekannter Entsorger bleibt das schwach. |
| S14 SBB-Nachforderung ist Agent | „Sechs bekannte Gründe, fünf bekannte Optionen: ein Entscheidungsbaum. Und abwägen darf nur der Mensch.“ | Zeigen, dass Inhalt und Kombination der Nachforderungen frei sind (PDF-Brief, BL 1B 1.6b; EPS-Fall BL 1C 1.2) und dass das Zusammentragen bei mehreren Akteuren den Weg bestimmt. Ein echtes SBB-Schreiben aus den Testfällen (BL 2B 1.5) durchspielen. |
| S15 Sonderfälle sind Agent | „Das ist Recherche mit Quellenangabe, nach eurem eigenen Maßstab RAG, und die Entscheidung trifft BL.“ | Ohne neuen Beleg nicht zu entkräften. Herabstufen (M1). |

### Urteil
Das Register ist gründlich, die Belege sind fast durchweg sauber (41 von 49 belegt, 1 falsch, 1 unbelegt). Alle Netz-Probleme sind abgedeckt, die Auszählung stimmt, der Dokumentenfluss ist vollständig und seine Lücken sind echt. Die Schwäche liegt in der Typ-Einstufung, also genau dort, wo der Dozent prüfen wird: ungleicher Maßstab (S1) und eine fehlende Zeile für die Klärfälle des gewählten Szenarios (S2). Nachbessern: **Analyst** (S1, S2, M1–M3, L1–L10); **Projektmanager** prüft danach, ob die Begründung von #6 noch trägt.

### Nachprüfung 25.11.2026
Gegenstand: überarbeitete Fassungen von `Schwachstellen.md` (50 Zeilen) und `Dokumentenfluss.md` (35 Schritte). Geprüft: Kopfbox, Hinweis zu S01, S01, S10, S14, S15, S50, Muster 1, 2, 6, Auszählung; Stichprobe M2, M3, L1–L10. Keine Vollprüfung.

| Mangel | Status | Befund |
|---|---|---|
| S1 ungleicher Maßstab | **behoben** | Kopfbox: ein Maßstab für alle Zeilen (interner Schritt mit offenem Weg, den eine Maschine nach GF 1A 1.2 / 2B 1.3 übernehmen darf, offener Weg im Volltext belegt). Methodik-Tabelle ausdrücklich keine Quelle, kein Verweis mehr in S10. Widerspruch S01 ↔ Methodik Z. 29 ist im Hinweis über der Tabelle begründet aufgelöst (bekannte, endliche Labore, BL 1A 1.3; offener Teil nach S50). Die Methodik-Notiz selbst sagt weiter „Agent“; wer nur sie liest, wird in die Irre geführt (siehe N4). |
| S2 fehlende Zeile | **behoben** | S50 angelegt, nach demselben Maßstab wie S14 begründet, Häufigkeit als DF25 geführt, Dokumentenfluss Bericht Schritt 9 ergänzt. Neue Einschränkung siehe N1. |
| M1 S15 | **behoben** | S15 jetzt Workflow mit „Agent-Anteil möglich“, Begründung mit BL 2B 1.2, 2B 1.4, 1A 1.2, gleich wie S12 und S26. |
| M2 S10/S14 | **behoben** | Beide Begründungen stützen sich auf interne Schritte. Außenkontakt und Entscheidung „tragen den Typ nicht“. S10 benennt die Ableitung und die Lücke DF24 (Anteil unbekannter Entsorger). |
| M3 S07 | **behoben** | BL 1B 1.7a jetzt richtig wiedergegeben. |
| L1 S08 | behoben | als Annahme markiert |
| L2 S13 | behoben | „ohne festgeschriebene Checkliste geprüft“, Zahlen getrennt (BL 1B 1.6a, 1B 1.1d) |
| L3 S26 | behoben | „nirgends dokumentiert“ ersetzt durch „ob … dokumentiert ist, ist nicht belegt“ |
| L4 Muster 1 | behoben | DATEV-Export ergänzt |
| L5 Muster 2 | behoben | S09 und S12 ausdrücklich herausgenommen |
| L6 Muster 6 | behoben | neu formuliert (siehe unten) |
| L7 Cluster-Regel | behoben | Ausnahmen S21, S29, S50 in der Kopfbox |
| L8 Typ-Satz | behoben | „Der Typ gilt für den Teil, den eine Maschine übernehmen dürfte“ |
| L9 Rollen Abfall 2, 6 | behoben | beide als Annahme markiert |
| L10 DF7, DF15 | behoben | Obergrenze 4 Tage (BL 1B 1.1b) und Hinweis auf BL 1B 1.1a Schritt 7 ergänzt |

**Auszählung:** nachgezählt, stimmt (Agent 3: a 1, Entsorgung 2; Workflow 20; ohne KI 27; 50). Dokumentenfluss: 35 × 6 = 210 Zellen, 38 Lücken-Zellen, stimmt.

**Urteil S50 (Agent): haltbar mit Auflage.** Der offene interne Schritt ist belegt: Werte „widersprüchlich“ ist eine der vier Schleifen (BL 1B 1.1d), die Wege hängen vom Fall ab (BL 2B 1.3), Laborwerte auf Plausibilität prüfen darf eine Maschine (GF 1A 1.2). Der Bericht-Bezug ist für widersprüchliche Werte belegt: „Grenzfälle in der Bewertung: uneindeutige Laborwerte“ (GF 2B 1.7), Asbest positiv/negativ in der Parallelprobe und fehlende Pläne als Testfälle (BL 2B 1.5). Auflage siehe N1. Der Agent-Anteil ist schmal und seine Größe offen (DF25); das sagt die Zeile selbst.

**Muster 6 (neu):** trägt. Es beschreibt dieselbe Struktur in drei Zeilen (S10, S14, S50), nennt den Normalablauf als Workflow und sagt offen, dass der Agent-Anteil an der Häufigkeit der Abweichungsfälle hängt und nur für die SBB belegt ist (BL 1B 1.8a). Das entkräftet die Gegenposition vom 24.11. („Bericht-Agent ohne Agent-Zeile im Bericht“), solange N1 behoben wird.

**Neue Mängel**
| # | Schwere | Fundstelle | Mangel | Vorschlag |
|---|---|---|---|---|
| N1 | mittel | S50; Dokumentenfluss Bericht Schritt 9 | BL 2B 1.3 steht im Fragenblock zu den Entsorgungsnachweisen (2B 1.1–1.3). Zwei der übernommenen Optionen gehören zur Entsorgung („im Zweifel als gefährlich einstufen“, „Materialien trennen“). Auch das HBCD-Beispiel (BL 1C 1.2) ist ein Entsorgungsfall, gelöst über SBB und Deponiewechsel. Die Zeile stellt alles als Klärfall „im Bericht“ dar; das ist für diese Teile eine ungekennzeichnete Ableitung. | Kennzeichnen, dass BL 2B 1.3 aus dem Nachweis-Kontext stammt. Den Bericht-Bezug auf GF 2B 1.7 und BL 2B 1.5 stützen. HBCD-Beispiel streichen oder als Entsorgungsfall kennzeichnen. Die Cluster-Zuordnung a bleibt dann vertretbar. |
| N2 | leicht | Dokumentenfluss Z. 16 | „Zellen mit gekennzeichneter Annahme (6, nur Spalte Rolle)“: gezählt sind 5 (Bericht 9, Abfall 2, 6, 9, Weitere 7) | Zahl korrigieren |
| N3 | leicht | Widersprüche & Datenlücken, Abschnitt DF; Dokumentenfluss Z. 16 | DF24 steht in keiner Zelle des Dokumentenflusses, obwohl es heißt „die Nummer DFn steht in der Zelle“. Der Dokumentenfluss nennt DF1–DF25 als seine Lücken. | DF24 in Abfall Schritt 2 (Häufigkeit) eintragen oder als Lücke aus dem Register kennzeichnen |
| N4 | leicht | Schwachstellen Kopfbox und Frontmatter; Dokumentenfluss Z. 16 und Frontmatter; Methodik-Notiz Z. 29 | „Stand 24.11.2026“, obwohl am 25.11. geändert. Die Methodik-Notiz verweist nicht auf die abweichende Einstufung im Register. | Stand nachziehen; in der Methodik-Notiz eine Zeile mit Verweis auf den Hinweis im Register ergänzen (wer die Notiz verantwortet, entscheidet) |

**Ergebnis:** Alle 15 Mängel vom 24.11. sind behoben. Neu: 0 schwer, 1 mittel, 3 leicht. Damit ist **kein schwerer Mangel offen**. Fertig-Kriterium Phase 2: nach dieser Prüfung erfüllt, was Register und Kennzeichnung betrifft. Ob `Problemkosten.md` die neue Zeile S50 abdeckt, war nicht Gegenstand dieser Prüfung; S50 ist heute nicht bezifferbar (DF25). Nachbessern: **Analyst** (N1–N3; N4 mit dem Verantwortlichen der Methodik-Notiz).

## Prüfung 24.11.2026 – `04 Probleme/Ursachen-Cluster.md`

**Prüfgegenstand:** [[Ursachen-Cluster]] (Stand 24.11.2026, Nutzer und Projektmanager). Abgleich mit den drei Volltexten der Iteration 1 (Iteration 2 hat keine Volltexte, Iteration 3 nur Fragen), [[Problemnetz]], [[Problemkosten]], [[Leitplanken für KI-Agenten]], [[Bewertungsmatrix]], [[Annahmen & Basiswerte]], [[Widersprüche & Datenlücken]], [[Fragen 1B – Fassung 1]].

**Vollprüfung, keine Stichprobe: 30 Aussagen** (jeder Code, jedes Zitat, jede Zahl). Ergebnis: **19 belegt · 6 abgeleitet · 2 unbelegt · 3 falsch.**
**Mängel:** 2 schwer · 4 mittel · 9 leicht. Zeilenangaben beziehen sich auf `Ursachen-Cluster.md`.

### Beleg-Prüfung

| # | Zeile | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | 15, 56 | W1 → B4 → W3 belegt | BL 1B 1.1b | belegt | W1 → B4 stimmt („weil die Baustellen vorgehen“). B4 → W3 steht bei CFO 2B 1.1, nicht bei BL. | Code ergänzen: CFO 2B 1.1 |
| 2 | 15 | E4 und F2 wirken ohne W1 | Problemnetz | belegt | E4 → W3, F2 → W3 im Netz, beide b | – |
| 3 | 16 | Maßstab freigesetzte PL-Stunden | CFO 2B 1.5 | belegt | | – |
| 4 | 16 | Startzeit heute 6 Wochen, Kunde will 3 | GF 1B 1.3b | **unbelegt** (Code) | 1B 1.3b nennt 6 Wochen gegen 2 Wochen der Großen. „Der Kunde will in drei Wochen anfangen“ steht in GF 1C 1.3. | Code ergänzen: GF 1C 1.3 |
| 5 | 17 | A1 Fachkräftemangel | GF 1B 1.2a, 1B 1.4a | belegt | | – |
| 6 | 19 | B3a Probennummern, Copy-and-paste; „bleibt im Haus“ | BL 1A 1.4 | **falsch** (Teilaussage) | Beispiele stimmen. „Bleibt im Haus“ nicht: Der Copy-and-paste-Fehler im Kita-Gutachten fiel dem Kunden auf (BL 1A 1.4). Einheitenfehler (mg/kg vs. Massenprozent, gleiche Stelle) fehlen in beiden Teilen. | „führt nicht in die SBB-Schleife“ statt „bleibt im Haus“; Einheiten zu B3a |
| 7 | 20 | B3b fehlende Parameter → SBB; „entsteht bei der Probenahme“ | BL 1B 1.6a | abgeleitet | SBB-Grund „Parameter fehlen“ belegt. Der Fehler entsteht beim **Laborauftrag** (BL 1B 1.1a Schritt 5, 1C 1.3), nicht bei der Probenahme. Er fällt meist zuerst beim **Entsorger** auf (BL 1A 1.4, 1B 1.1d Punkt 1), und nicht jeder fehlende Parameter ist ein eigener Fehler: Der Entsorger fordert teils laut seiner Genehmigung zusätzliche Parameter (BL 2B 1.1 Schritt 4). | „entsteht beim Laborauftrag; führt in Entsorger- und SBB-Nachforderungen“ |
| 8 | 21 | Nachforderung bei etwa jedem 5. Einzelnachweis | BL 1B 1.8a | belegt | Die Quote umfasst alle sechs Gründe aus BL 1B 1.6a, ist also nur eine Obergrenze für B3b. | Satz ergänzen |
| 9 | 25 | 30 % und ≥ 400 PL-h | CFO 2B 1.5 | belegt | Anwendung „30 % des Clusters“ ist Teamkonstruktion (CFO meint 30 % im Pilotprozess), wie in [[Problemkosten]] Abschn. 4 | – |
| 10 | 26 | Rahmen: bauAV/DATEV, ≤ 10 T€, ≤ 1.000 €/Monat, ≤ 1 Tag/Woche | GF 2B 1.4a, CFO 1A 1.1, 1C 1.1 | belegt | über [[Leitplanken für KI-Agenten]] | – |
| 11 | 33 | C5 tabu | CFO 2B 1.3a, GF 2B 1.4a | belegt | „Da fasst kein Agent etwas an“ (DATEV), keine Eingriffe in bauAV oder DATEV im Pilot | – |
| 12 | 33 | Cloud-Verarbeitung offen | CFO 2B 1.3b | abgeleitet | CFO nennt Bedingungen (AVV, EU-Server, kein Training), nicht „offen“. Offen nennt es der GF: Verträge öffentlicher AG „müssen wir außerdem prüfen“ (GF 2B 1.4b). | Code ergänzen: GF 2B 1.4b |
| 13 | 33 | 600–1.200 h, wenn ≥ 167 Standardberichte | Problemkosten | belegt | Rechnung stimmt (B1 2.000–4.000 h × 30 %). „(Annahme)“ hängt am falschen Wert: 167 ist errechnet, Annahme ist die Menge 250–500 (Ann.2). Zählt nur B1; B3a, B10, A3-Freigabe sind zu Recht nicht addiert. | „(errechnet; Menge 250–500 ist Annahme)“, „nur B1“ |
| 14 | 34 | Entsorgung zusammen „vielleicht um 400 h“ | – | **unbelegt** | Mit der 30 %-Rechnung, die Kriterium 2 vorschreibt: Bereich Entsorgung 225–377 h ([[Problemkosten]] Abschn. 4). Die 417–478 h der [[Bewertungsmatrix]] beruhen auf 51,25 % Ersparnis, nicht auf 30 %. Hinzu käme nur ein unbekannter Teil des Blocks FB (B3b, E1, E5); dessen 442–497 h enthalten auch B3a und zweite Begehungen. | „225–377 h plus unbekannter Anteil Block FB; in keiner belegten Variante ≥ 400 h“ |
| 15 | 35 | A3: 115–230 h; A2 fast nur Annahmen | Problemkosten | belegt | | – |
| 16 | 36 | Akquise 48–288 h | Problemkosten | belegt | Zahl gilt nur für B7, B9 ist nicht beziffert | „B7: 48–288 h, B9 unbeziffert“ |
| 17 | 39 | „Er prüft jeden Bericht“ | BL 2B 1.4 | **falsch** | „Der Projektleiter schreibt, ich **oder ein erfahrener Kollege** prüfen.“ Blanco prüft nicht jeden Bericht selbst. | „Er oder ein erfahrener Kollege prüft jeden Bericht“ |
| 18 | 39 | Ohne ihn stauen sich die Freigaben | BL 1B 1.7a | abgeleitet | Gilt nur bei zwei Wochen Ausfall. Im Normalbetrieb nicht belegt (so auch Problemnetz, Pfeil A3 → B4, Prüfung #39). Stärkerer Beleg fehlt: Prüfung und Freigabe 3 h aktiv, „bis zu einer Woche“ Liegezeit (BL 1B 1.1b). | BL 1B 1.1b ergänzen, Bedingung „bei Ausfall“ nennen |
| 19 | 39 | Er verlangt „Prüfen deutlich schneller als Schreiben“ | BL 1A 1.5 | abgeleitet | Zitat verkürzt (wörtlich: „Prüfen muss deutlich schneller gehen als Schreiben“). Bezug ist die Prüfung von KI-Entwürfen, nicht die Vier-Augen-Prüfung durch Blanco. | wörtlich zitieren, Bezug richtig stellen |
| 20 | 41 | „Nachfrage haben wir mehr als genug“ | GF 1C 1.1 | **falsch** (Code) | Satz steht in GF 1B 1.2a. GF 1C 1.1 sagt sinngemäß dasselbe („Ja, eindeutig“, mehr Aufträge möglich), aber nicht diesen Satz. | Code: GF 1B 1.2a; GF 1C 1.1 als Zusatzbeleg |
| 21 | 41 | Fehlende Kapazität „an erster Stelle“ | GF 1C 1.3 | belegt | wörtlich | – |
| 22 | 47 | Gewinn sinkt, „weil die Personalkosten schneller steigen als der Umsatz“ | GF 1B 1.6a | belegt | wörtlich | – |
| 23 | 47 | „eindeutig Kapazität. Nachfrage haben wir mehr als genug …“ | GF 1B 1.2a | belegt | wörtlich | – |
| 24 | 47, 57 | Personalmangel als Wachstumsbremse in der Region | GF 1C 1.4 | belegt | „Hier ist das Hauptproblem der Personalmangel.“ | – |
| 25 | 47 | Personalkostenquote 50 → 53 % | CFO 2B 1.5 | belegt | | – |
| 26 | 47 | Folgerung W1 → A6 | GF 1B 1.6a, 1B 1.2a, 1C 1.4, CFO 2B 1.5 | abgeleitet | Stufe richtig, aber schwach. Siehe Konsistenz und Gegenposition 2. | „abgeleitet, schwach“, Alternativen nennen |
| 27 | 52 | Direkte Kosten 10–15 T€/Jahr | CFO 2B 1.1 | belegt | | – |
| 28 | 57 | Rund 100.000 € gebundene Liquidität | CFO 2B 1.1 | belegt | | – |
| 29 | 57 | GF und CFO begründen das kleine Budget mit dem gesunkenen Gewinn | GF 1B 1.6a, CFO 2B 1.5 | abgeleitet | Kein „weil“: Beide stellen Gewinn und Budget nebeneinander. Nächster Beleg: „10.000 Euro sind 5 % unseres Jahresgewinns 2025“ (CFO 1A 1.1). | „stellen … neben den gesunkenen Gewinn“, CFO 1A 1.1 ergänzen |
| 30 | 57 | Teamthese W3 → Investitionen ist unbelegt | – | belegt | Bestätigt: Kein Volltext verbindet Liquidität mit Investitionen oder Wachstum. Die CFO nennt die 100 T€ nur als Folge der späten Rechnungen (CFO 2B 1.1), der GF nur „das Geld kommt spät“ (GF 1B 1.1a). Kennzeichnung korrekt. | – |

### Typ-Prüfung
Die Notiz ist lösungsneutral und stuft nichts als Agent ein. Einzige Typaussage: Cluster f „nur ohne KI“, deckt sich mit Kette 3 im [[Problemnetz]]. **Kein Mangel.**
Hinweis für Phase 3: Das Kern-Cluster a entspricht Kette 1, die das Netz als **Workflow** einstuft. Die [[Bewertungsmatrix]] gibt K1 nur einen „eng begrenzten“ Agent-Anteil. Der Auftrag verlangt Einsatzbereiche für KI-Agenten. Wer aus Cluster a einen Einsatzbereich macht, muss den Agent-Anteil eigens begründen.

### Konsistenz
- **W1 → A6 doppelt zu W1 → W2:** Das Netz hat schon W1 →a W2 mit fast derselben Begründung (GF 1C 1.3, 1B 1.6a, CFO 2B 1.7). Die Notiz nennt den Pfeil „neu“ und erwähnt W1 → W2 nicht. Wird W1 → A6 aufgenommen, muss W1 → W2 entfallen oder ausdrücklich ersetzt werden. Sonst zählt dieselbe Ableitung zweimal.
- **Offene Lücke nicht verknüpft:** [[Widersprüche & Datenlücken]], Netz-Lücke #5, fragt schon „Warum steigen die Personalkosten schneller als der Umsatz (Tarif, Neueinstellungen, Einarbeitungszeit)?“. Die Notiz verweist nur auf CFO 3.4 (abgelehnte Anfragen). Diese Frage misst den entgangenen Umsatz, prüft aber nicht, ob die Quote deshalb steigt.
- **Zwei Rechenwege für dieselbe Hürde:** Ursachen-Cluster und [[Problemkosten]] rechnen mit 30 % (Cluster a ab 167 Berichten, Entsorgung 225–377 h). Die [[Bewertungsmatrix]] rechnet mit 51,25 % (K1 ab 98 Berichten, K2 417–478 h). Die Notiz nennt ihre Basis nicht ausdrücklich und übernimmt bei der Entsorgung offenbar die höhere Zahl.
- **Kriterium 4 ungleich angewendet:** A1 bleibt für alle Cluster bestehen (Zeile 17). Nur Cluster e bekommt dafür ✗.
- **B3a/B3b:** Die Aufteilung ist durch Befund 3 im Problemnetz gedeckt („nur Letztere führen in die SBB-Schleife“). Ebenso durch BL 1A 1.4 und BL 1B 1.6a, mit den Einschränkungen in Zeile 6 und 7. Noch nicht nachgezogen in Netz, [[Problemkosten]] (Block FB) und der ID-Liste in `CLAUDE.md`. Das steht korrekt unter „Offen“.
- **Runde-3-Bezeichner:** „CFO 3.1/3.3/3.4“ und „BL 3.1“ heißen in [[Fragen 1B – Fassung 1]] „1B R2 3.1“ usw. Inhalt passt (Standardberichte, Drittverarbeitung, abgelehnte Anfragen, Prüfdauer).
- Regel „neueste Information gilt“: kein Konflikt. Es gibt nur Iteration 1.

### Mängelliste

| # | Schwere | Fundstelle | Mangel | Vorschlag |
|---|---|---|---|---|
| M1 | **schwer** | Z. 33 (Spalte 4), Z. 39 | Kriterium 4 „✓ durch Aufnahme von A3-Freigabe“ ist zirkulär. Ein Cluster um eine Ursache zu erweitern beseitigt den Blocker nicht. Ob die Prüfung schneller wird, ist offen (BL 3.1). Die Begründung trägt nur teilweise (Tabelle #17–19). **Übersehene Rest-Blocker:** (a) Vor-Ort-Arbeit bleibt beim Menschen: Probenahme und Fachbauleitung (GF 1C 1.1, 1A 1.1). Die Großen gewinnen mit „Personalkonzept mit zehn Namen“ (GF 1B 1.3b). (b) Die Startzeit, die als Prüfstein dient (Z. 16), hängt auch an Terminfindung (2–3 Wochen, bis Wohnungen zugänglich, BL 1B 1.1b) und Probenahme-Kapazität, nicht nur an Bürozeit. (c) Die CFO rechnet Stunden nur an, „wenn diese Stunden tatsächlich in zusätzlichen Aufträgen landen“ (CFO 1A 1.4). (d) Freigesetzte Zeit fällt verstreut bei ca. 9 PL an (rund 4 h je Bericht). Ob daraus ganze Aufträge werden, sagt niemand (**Annahme des Prüfers**, als Frage, nicht als Befund). (e) Die Vertraulichkeitsklauseln öffentlicher AG können das Berichtsvolumen schrumpfen lassen. Das steht schon unter Kriterium 3. | Spalte 4 für Cluster a auf **offen** setzen. Blocker (a)–(c) aufnehmen. Stärksten Beleg für den Prüfstau ergänzen (BL 1B 1.1b: bis zu einer Woche Liegezeit). Prüfstein Startzeit als nur teilweise von Cluster a beeinflusst kennzeichnen. |
| M2 | **schwer** | Gesamtaussage (nicht in der Notiz) | „Cluster a wirkt als einziges auf W1, W2 und W3“ steht nicht in der Notiz und folgt auch nicht aus ihr. Laut W2-Tabelle (Z. 49–53) erreichen alle drei W1-Cluster W2 über W1 → A6. W3 erreicht jedes W1-Cluster über W1 → B4 (Z. 56). Die Entsorgung wirkt auf W2 sogar doppelt (A6 und F1) und mit direkten Kosten (CFO 2B 1.1). Einen eigenen Pfad von Cluster a zu B4 (B1 → B4) gibt es im Netz nicht. B4 entsteht durch Liegezeit („weil die Baustellen vorgehen“), nicht durch Schreibdauer. | Aussage so nicht verwenden. Haltbar ist: „Cluster a hat den größten belegten Hebel auf W1; W2 und W3 erreicht es, wie alle W1-Cluster, nur als Folge von W1.“ |
| M3 | mittel | Z. 47, Z. 61 | W1 → A6: „abgeleitet“ ist richtig, aber ohne Alternativen und doppelt zu W1 → W2 (siehe Konsistenz). Gegenbelege: alte, festgeschriebene Rahmenvertragspreise dämpfen den Umsatz je Stunde (GF 1B 1.2b, CFO 2B 1.8; D5). Quereinsteiger werden selbst ausgebildet und sind erst nach 1,5–2 Jahren selbstständig (GF 1B 1.4a/b), Personalkosten laufen also dem Umsatz voraus (A1/A2 → A6, ebenfalls nur abgeleitet). Abwehrangebote „lohnen sich wenigstens“, wenn angenommen (CFO 2B 1.7), meist aber nicht (GF 1C 1.3). | „abgeleitet, schwach“. Alternativen D5 und A2 als gleichrangige Erklärungen nennen. W1 → W2 ersetzen statt ergänzen. Netz-Lücke #5 verlinken. |
| M4 | mittel | Z. 34 | „Entsorgung um 400 h“ ist zu optimistisch und mit der eigenen 30 %-Regel nicht vereinbar (Tabelle #14). Nach Aufteilung von B3 wird der Anteil aus dem Block FB eher kleiner. | Spanne 225–377 h plus unbekannter FB-Anteil. Ergebnis „unter 400 h, solange B3b und E1 nicht beziffert“ |
| M5 | mittel | Z. 35 (Spalte 4) | A1 als Rest-Blocker nur bei Cluster e. A1 bleibt für alle Cluster (Z. 17). | Begründen, warum A1 gerade e trifft (weniger Neue → kleinerer Einarbeitungshebel), oder für alle gleich bewerten |
| M6 | mittel | Z. 33, Z. 34 | Rechenbasis nicht genannt. Die Werte widersprechen der [[Bewertungsmatrix]] (98 vs. 167 Berichte, 417–478 vs. 225–377 h). | Satz „Alle Stunden mit 30 % nach [[Problemkosten]] Abschn. 4; die Bewertungsmatrix rechnet mit 51,25 %“ |
| L1 | leicht | Z. 16 | „Kunde will 3“: Code GF 1C 1.3 fehlt | ergänzen |
| L2 | leicht | Z. 19 | B3a „bleibt im Haus“ falsch, Einheitenfehler fehlen | siehe Tabelle #6 |
| L3 | leicht | Z. 20 | B3b „bei der Probenahme“, Entsorger-Pfad fehlt | siehe Tabelle #7 |
| L4 | leicht | Z. 33 | „(Annahme)“ am errechneten Wert 167 | siehe Tabelle #13 |
| L5 | leicht | Z. 36 | 48–288 h nur B7 | siehe Tabelle #16 |
| L6 | leicht | Z. 15 | B4 → W3 ohne Code | CFO 2B 1.1 |
| L7 | leicht | Z. 41 | Zitat mit falschem Code GF 1C 1.1 | GF 1B 1.2a |
| L8 | leicht | Z. 33 | „Cloud-Verarbeitung offen“ mit CFO 2B 1.3b | GF 2B 1.4b ergänzen |
| L9 | leicht | Z. 33, 39, 47 | Runde-3-Bezeichner weichen vom Fragenpapier ab | „1B R2 3.1“ usw. |

### Gegenpositionen

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| Cluster a ist Kern-Cluster für W1 | „Ihr macht das Schreiben schneller. Aber der Start nach 6 Wochen hängt an Terminfindung, Probenahme und Labor (BL 1B 1.1b, 1B 1.1d). Gewonnene Bürostunden verkürzen die Startzeit nicht.“ | In der Zeitaufschreibung (CFO 1C 1.3) erfassen, woran der Starttermin scheitert. Prüfstein auf PL-h umstellen, Startzeit nur als Nebenwirkung führen. |
| W1 → A6 | „Die Quote steigt wegen Gehältern, Neueinstellungen und Einarbeitung. Der Umsatz je Stunde ist durch alte Rahmenvertragspreise gedeckelt (D5). Mit Kapazität hat das nichts zu tun.“ | Bei der CFO: Umsatz, Personalkosten und Köpfe 2023–2025 (Netz-Lücke #5). Erst wenn der Umsatz bei gleichen Köpfen stagniert, trägt der Pfeil. |
| Cluster a wirkt als einziges auf W1–W3 | „Jedes W1-Cluster erreicht W2 über A6 und W3 über B4. Die Entsorgung wirkt auf W2 sogar doppelt und mit belegten F1-Eingängen.“ | Nicht entkräftbar mit heutigen Daten. Aussage umformulieren (M2). |
| A3-Freigabe als Engpass | „Blanco ist im Normalbetrieb kein Engpass. Prüfen kann auch ein erfahrener Kollege (BL 2B 1.4). Mehr KI-Entwürfe erhöhen die Prüflast eher (CFO 1A 1.4).“ | BL 3.1 (Prüfdauer) beantworten lassen. Liegezeit vor der Prüfung aus BL 1B 1.1b (bis zu einer Woche) als Beleg nutzen. |
| 400-h-Hürde für Cluster a | „Die Hürde hängt an einer Berichtsmenge, die niemand genannt hat. Das Volumen kommt fast nur aus Rahmenverträgen mit Vertraulichkeitsklauseln.“ | CFO 3.1 (Standardberichte 2025) und CFO 3.3 (Drittverarbeitung). Die Notiz nennt beide schon als Bedingungen. |

### Gesamturteil
Die Notiz ist sorgfältig. Die meisten Codes stimmen, Ableitungen und die Teamthese sind ehrlich gekennzeichnet. Die Prüfpunkte 1, 2 und 4 (B3-Aufteilung) halten im Kern. **Nicht tragfähig** ist Kriterium 4 für Cluster a (M1) und die Gesamtaussage „einziges Cluster auf W1–W3“ (M2). Beides muss vor TP 1 korrigiert werden. Nachbessern: **Projektmanager/Nutzer** (Verantwortliche der Notiz). **Analyst** für Netz-Pfeile (W1 → A6 statt W1 → W2) und B3a/B3b. **Quantifizierer** für die Entsorgungsspanne und den Hinweis auf die zwei Rechenwege in der [[Bewertungsmatrix]].

## Prüfung 18.11.2026 – Präsentation Zwischenstand Problemanalyse

**Prüfgegenstand:** 13 Folien (cover, fall, tafel, vault, team, schleife, netz, w1, w2, w3, hebel, offen, weiter), HTML im Scratchpad des Projektmanagers (`…/scratchpad/zwischenstand/project/slides/`). Geprüft: sichtbarer Text, Fußzeilen-Quellen, Sprechernotizen (`<aside>`). Abgleich mit den drei Volltexten der Iteration 1, [[Problemnetz]], [[Widersprüche & Datenlücken]], [[KI-Agent vs. Chatbot vs. Workflow]], `.claude/agents/*.md`, [[Richtlinien Präsentation]], Tafelbild 3 (`99 Quellen/Team-Artefakte/Tafelbilder Iteration 1/`).

**Vollprüfung, keine Stichprobe: 64 Aussagen** (jede Zahl, jedes Zitat, jede Tatsachenbehauptung). Ergebnis: **50 belegt · 8 abgeleitet · 3 unbelegt · 3 falsch.**

Nicht prüfbar: das Leitfrage-Zitat im Original (Vorlesungsfolie, PDF nicht renderbar). Geprüft nur gegen die Methodik-Notiz.

### Beleg-Prüfung

| # | Folie | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | cover | Titel nennt die drei Wirkungen W1–W3 | Problemnetz | belegt | | |
| 2 | fall | Projektentwickler, Kataster für drei Gebäude in vier Wochen | GF 1C 1.3 | belegt | | |
| 3 | fall | Zitat „Genau so ein Kunde, den wir wollen – und wir mussten passen.“ | GF 1C 1.3 | belegt | wörtlich | |
| 4 | fall | Titel „musste einen Wunschkunden absagen“ | GF 1C 1.3 | belegt | Grund für diesen Fall nennt der GF nicht ausdrücklich; Folie behauptet keinen. | |
| 5 | tafel | Tafelnotiz „Nachanalysen kosten rund 10 % der Projektzeit“ | Tafel 3 | belegt | steht so auf Tafel 3 | |
| 6 | tafel | Korrektur: 10 % PL-Zeit für alle Fehler und Behördenschleifen | BL 1C 1.3 | belegt | „Zusammen mit dem Behörden-Pingpong … bestimmt 10 %“ | |
| 7 | tafel (aside) | „jede Zahl im Wortlaut nachgeprüft“ | Prüfprotokoll 08.11. | **unbelegt** | Die Prüfung vom 08.11. war eine Stichprobe (45 Aussagen) am Problemnetz, keine Prüfung jeder Zahl. | „die tragenden Zahlen nachgeprüft“ |
| 8 | vault | rund 45 Notizen | Vault | belegt | 45 `.md` außerhalb `.claude/` | |
| 9 | vault | 16 Originalquellen | `99 Quellen/` | abgeleitet | 20 Dateien; 16 nur ohne die 4 Tafelbilder (seit 18.11. dort), und das HWR-Logo zählt mit. | Zahl neu zählen oder „rund 20“ |
| 10 | vault (aside) | Ordner 05 „bewusst noch fast leer“ | Vault | abgeleitet | 05 enthält Leitplanken, Bewertungsmatrix (Vorlage) und [[Kandidaten Einsatzbereiche]] mit K1–K4 (Entwurf). | „nur Entwürfe und Vorlagen“ |
| 11 | vault (aside) | Code-Erklärung CFO 2B 1.5 | CLAUDE.md | belegt | | |
| 12 | team | PM + fünf Fach-Agenten, Rollenbeschreibungen | `.claude/agents/*.md` | belegt | | |
| 13 | team | Fragen-Agent: höchstens 15 Fragen pro Woche | fragen-agent.md | belegt | „pro Iteration“, Iterationen wöchentlich | |
| 14 | team (aside) | Quantifizierer hat noch keine Problemkosten geliefert | `04 Probleme/` | belegt | `Problemkosten.md` fehlt | |
| 15 | team (aside) | Prüfer prüft nie eigene Ergebnisse | projektmanager.md | belegt | | |
| 16 | schleife | 7 Schritte, Zuständigkeiten | projektmanager.md (Wöchentliche Iteration) | belegt | | |
| 17 | schleife | höchstens 15 Fragen pro Iteration „laut Case-Vorgabe“ | Meilensteine (10–15 gewünscht), Entscheidungslog #2 | belegt | | |
| 18 | schleife (aside) | Prüfer stuft „jede Aussage“ als belegt/abgeleitet/unbelegt ein | pruefer.md | abgeleitet | Vier Stufen (auch „falsch“), in der Regel Stichprobe. | „stuft geprüfte Aussagen in vier Stufen ein“ |
| 19 | netz | 38 Probleme | Problemnetz | belegt | | |
| 20 | netz | 56 Pfeile | Problemnetz | belegt | | |
| 21 | netz | 40 belegt, 14 abgeleitet, 2 unbelegt | Problemnetz | belegt | | |
| 22 | netz | „19 von 38 Problemen“ | Problemnetz | belegt | Nachgezählt: C2, B1, B3, B2, W1, C3, A3, A2, B4, W3, C1, D1, D2, F1, W2, B6, E1, E2, A6 = 19 | |
| 23 | netz | Belegstatus der 17 gezeichneten Pfeile | Problemnetz (Pfeilliste) | belegt | Alle 17 stimmen: durchgezogen C2→B1, B1→B3, B3→B2, B2→W1, C3→A3, A3→A2, A2→W1, W1→B4, B4→W3, C1→D1, D2→F1, B6→E1, E1→E2, E2→F1, A6→W2; gestrichelt D1→D2, F1→W2. | |
| 24 | netz (aside) | Liquidität einzige durchgehend belegte Kette | Problemnetz | belegt | | |
| 25 | netz (aside) | Personalkosten einzige belegte Ursache von W2 | Problemnetz | belegt | | |
| 26 | netz | „die fünf Hauptketten, 19 von 38“ | Problemnetz | abgeleitet | A6 → W2 ist keine der fünf Ketten, ist aber in den 19 enthalten. | „fünf Ketten plus Personalkosten“ |
| 27 | w1 | 10–15 % aller Anfragen abgelehnt oder verschoben | GF 1C 1.3 | belegt | „ich schätze“ | |
| 28 | w1 | ein bis zwei pro Woche | GF 1C 1.3 | belegt | „ein, zwei“ | |
| 29 | w1 | Erster Grund: fehlende Kapazität | GF 1C 1.3 | belegt | | |
| 30 | w1 | 40–50 % Bürozeit | GF 1C 1.1 | belegt | „grob“ | |
| 31 | w1 | rund neun Projektleiter | GF 1B 1.8a | belegt | | |
| 32 | w1 | Fußzeile „CFO 1C 1.3 (nicht messbar)“; aside „die Bürozeit sei nicht messbar“ | CFO 1C 1.3 | **falsch** | Die CFO sagt: Minuten sind „nicht vorhanden“, und schlägt vor, sie vier Wochen lang aufzuschreiben. Messbar ist es also, nur nicht gemessen. | „nicht gemessen“ |
| 33 | w1 | Titel „Die Projektleiter sind der Engpass“ | GF 1A 1.4 | belegt | „die sind unser Engpass“. Code fehlt in der Fußzeile. | GF 1A 1.4 ergänzen |
| 34 | w1 | Titel „lehnt jede Woche Anfragen ab“ | GF 1C 1.3 | belegt | GF: „ablehnen oder schieben“, oft per Abwehrangebot | |
| 35 | w1 | 1–2 pro Woche = 10–15 % aller Anfragen | GF 1C 1.3 · CFO 2B 1.2 | abgeleitet | Passt nicht zusammen: Bei rund 1.400 Angeboten pro Jahr (CFO 2B 1.2) wären 10–15 % mindestens 140–210 im Jahr, also 3–4 pro Woche. 1–2 pro Woche sind 4–7 %. | als Widerspruch in [[Widersprüche & Datenlücken]] aufnehmen, GF fragen |
| 36 | w2 | Umsatzrendite gut 14 % → rund 11 % | CFO 2B 1.5 | belegt | | |
| 37 | w2 | Personalkostenquote 50 → 53 % | CFO 2B 1.5 | belegt | | |
| 38 | w2 | Titel „Rendite fällt, weil Personalkosten schneller steigen als der Umsatz“ | GF 1B 1.6a | belegt | GF spricht vom Gewinn („leicht gesunken“), nicht von der Rendite | |
| 39 | w2 (aside) | „GF und CFO nennen beide die Personalkosten als Ursache“ | CFO 2B 1.5 | abgeleitet | Die CFO nennt beide Zahlen nebeneinander, ohne „weil“. Als Ursache nennt sie nur der GF. Das Problemnetz sagt dasselbe (A6). | „GF nennt die Ursache, die CFO-Zahlen passen dazu“ |
| 40 | w2 (aside) | Abfallmanagement einstellig, Privatkunden kaum über Kosten | CFO 2B 1.6, 2B 1.8 | belegt | | |
| 41 | w2 (aside) | „Für Experimente ohne Ertrag ist kein Platz“ | CFO 2B 1.5 | belegt | | |
| 42 | w3 | Gutachten liegt 2–3 Wochen | BL 1B 1.1b | belegt | gilt für das Beispielprojekt, nicht als Durchschnitt | |
| 43 | w3 | Rechnung 3–4 Wochen nach der Feldarbeit | CFO 2B 1.1 | belegt | „im Schnitt“ | |
| 44 | w3 | öffentliche Kunden zahlen nach 55–60 Tagen | CFO 1C 1.2 | belegt | Bezugspunkt (ab Rechnung?) nennt die CFO nicht | |
| 45 | w3 | 100.000 € „dadurch“ gebunden (nach der Kette inkl. Zahlung) | CFO 2B 1.1 | abgeleitet | Die CFO führt die 100.000 € nur auf die 3–4 Wochen Rechnungsverzug zurück (1,5 Mio. × 3,5/52 ≈ 100.000). Das Zahlungsziel ist nicht enthalten. Die Folie legt das „dadurch“ hinter alle vier Schritte. | „100.000 € gebunden durch den Rechnungsverzug“ |
| 46 | w3 | rund 1,5 Mio. € Projektumsatz | CFO 2B 1.1 | belegt | Konsistenz mit 2B 1.6 bestätigt ([[Widersprüche & Datenlücken]]) | |
| 47 | w3 | jede zehnte Rechnung an öffentliche Kunden zurück | CFO 2B 1.1 | belegt | „Etwa jede zehnte B2G-Rechnung“ | |
| 48 | w3 (aside) | je Rückläufer 1 h, Zahlung 3–4 Wochen später | CFO 2B 1.1 | belegt | | |
| 49 | w3 (aside) | B2B zahlt nach rund 30 Tagen | CFO 1C 1.2 | belegt | | |
| 50 | w3 (aside) | „weil die Baustellen vorgehen“ (Blanco) | BL 1B 1.1b | belegt | wörtlich | |
| 51 | hebel | Leitfrage-Zitat | Methodik-Notiz | belegt | gegen die Notiz geprüft, Originalfolie nicht | |
| 52 | hebel (aside) | Probennummern, Grenzwerte, Einheiten, Fristen nach Regeln prüfbar | BL 1A 1.2 | abgeleitet | Grenzwerte und Fristen stehen in 1A 1.2. Probennummern und Einheiten stehen in BL 2B 1.4 (und 1A 1.4). | BL 2B 1.4 ergänzen |
| 53 | hebel (aside) | Tafel-Ideen Container-Sortierung, Waagendifferenz, Berichtskorrektur als Quick Win | Tafel 3 | belegt | | |
| 54 | hebel | Titel „offenen Lösungsweg sehen wir bisher nur in der Entsorgung“ | Methodik-Notiz, Kandidaten | **unbelegt** | Die eigene Methodik-Notiz stuft auch „Laborbericht mit unbekanntem Layout lesen, Proben zuordnen, Lücken erkennen und nachfragen“ als Agent ein. Die [[Kandidaten Einsatzbereiche]] geben K1 und K4 „mittel“ Agent-Charakter. Problemnetz Kette 1 nennt den Agent-Anteil ausdrücklich. | „am deutlichsten in der Entsorgung“ oder den Agent-Teil der Berichtskette nennen |
| 55 | hebel | Zeile „Entsorger finden, Absagen auswerten, Nachforderungen vorbereiten – Agent“ unter „Hebel laut Team“ | Problemnetz Kette 4 | **unbelegt** | Das Problemnetz sagt das Gegenteil: Diese agentischen Teile „stehen nicht im Hebel“. Die Zeile stammt aus der Methodik-Notiz. | Quelle der Zeile nennen (Methodik-Notiz) oder Spalte umbenennen |
| 56 | offen | „Projektzeiten erfasst niemand“ | CFO 1C 1.3 | **falsch** | CFO 1C 1.3 (auf derselben Karte zitiert): „Projektzeiten werden nur bei Stundenaufträgen sauber erfasst, bei Pauschalen schätzen die Projektleiter.“ | „Projektzeiten werden bei Pauschalen nur geschätzt“ |
| 57 | offen | Bürozeit und Absagen schätzt nur der GF | GF 1C 1.1, 1C 1.3 | belegt | | |
| 58 | offen | Rendite: nur Personalkosten belegt | Problemnetz | belegt | | |
| 59 | offen | Kein Teufelskreis belegt | Problemnetz (Warnbox) | belegt | | |
| 60 | offen | Anzahl Standardberichte pro Jahr fehlt | Widersprüche & Datenlücken | belegt | | |
| 61 | offen (aside) | mindestens 400 freigesetzte PL-Stunden pro Jahr | CFO 2B 1.5 | belegt | Kriterium für den Dauerbetrieb | |
| 62 | weiter | Abgabe am 16.12. | Meilensteine | belegt | | |
| 63 | weiter (aside) | Pilot höchstens 10.000 € extern in sechs Monaten | GF 1B 1.6a, CFO 1A 1.1 | belegt | Widerspruch #2 nicht erwähnt: GF 2B 1.4a nennt eine Laufzeit von höchstens drei Monaten. | „(Laufzeit 3 oder 6 Monate offen)“ |
| 64 | weiter (aside) | „Payback nach höchstens 12 Monaten (GF 1B 1.6a, CFO 1A 1.1, CFO 2B 1.5)“ | s. Befund | **falsch** | GF 1B 1.6a nennt kein Payback. GF 1A 1.4: „12 bis 18 Monaten“. CFO 1A 1.1 und 2B 1.4: 12 Monate Ziel, 18 Grenze. CFO 2B 1.5: „höchstens 18 Monaten“. Außerdem stammen die Leitplanken überwiegend von der CFO, nicht von der „Geschäftsführung“. | „Payback 12 Monate angestrebt, 18 Monate Grenze (GF 1A 1.4, CFO 1A 1.1, 2B 1.4)“ |

### Typ-Prüfung (Folie hebel)
| Hebel | Typ auf Folie | Urteil |
|---|---|---|
| Bericht aus Daten erzeugen und vorprüfen | Workflow | haltbar für die Vorprüfung (BL 1A 1.2, 2B 1.4). Für die Erzeugung aus uneinheitlichen Labor-PDFs (C4) nennt die Methodik-Notiz einen Agent-Anteil. Die Folie verschweigt ihn, deshalb ist ihr Titel (Nr. 54) nicht haltbar. |
| Wissensassistent mit Quellen | Chatbot (RAG) | haltbar (Methodik-Notiz: Frage-Antwort mit Quelle) |
| Projektzeiten erfassen | ohne KI | haltbar |
| Fristen, Vollständigkeit, Mengen prüfen | Workflow | haltbar (Methodik-Notiz nennt Fristwarnung und Mengenbilanz als Workflow; BL 1A 1.2) |
| Entsorger finden, Absagen auswerten, Nachforderungen vorbereiten | Agent | **angreifbar** (s. Gegenposition 2) |
| Abschlag · Rechnung formal prüfen | ohne KI · Workflow | haltbar |

Hier wird kein Workflow ausdrücklich als Agent verkauft. Die einzige Agent-Zeile steht aber auf dünnem Boden, und sie ist nicht „laut Team“ (Nr. 55).

Nebenbefund Folie team/schleife: Die eigene Wochenschleife ist ein fester Ablauf (aside: „der eigentliche Workflow unseres Teams“). Die Rollen darin heißen trotzdem „KI-Agenten“. Nach der Vorlesungsdefinition ist das angreifbar. Laut [[Richtlinien Präsentation]] soll in einer Problem-Präsentation „KI-Agent“ erst nach den Problemen fallen. Der Titel von Folie 5 nennt „KI-Agenten“ vor dem Problemteil. Die Regel erlaubt „unsere eigene Arbeit“ zuerst, der Begriff ist hier aber doppelt belegt.

### Konsistenz
- Problemnetz-Zahlen (38/56/40/14/2, 19 Knoten, Belegstatus aller 17 Pfeile) stimmen mit dem Stand vom 08.11.2026 überein.
- Neu entdeckt: 1–2 Ablehnungen pro Woche passen nicht zu 10–15 % aller Anfragen bei rund 1.400 Angeboten pro Jahr (Nr. 35). Steht noch nicht in [[Widersprüche & Datenlücken]].
- Widerspruch #2 (Pilot 3 vs. 6 Monate) ist offen, die Folie weiter nennt nur 6 Monate (Nr. 63).
- Die Hebel-Folie weicht von der Methodik-Notiz, vom Problemnetz (Kette 1 und 4) und von den Kandidaten ab (Nr. 54, 55).
- [[Richtlinien Präsentation]] enthält dieselbe falsche Formulierung „Laut CFO ist die Bürozeit nicht messbar (CFO 1C 1.3)“ wie Folie w1. Die Richtlinie ist nicht Gegenstand dieser Prüfung, sollte aber mit korrigiert werden.
- Richtlinie „höchstens ca. 30 Wörter pro Folie“: überschritten auf w3, hebel, offen, team (Gestaltung, nicht Beleg).

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| W1: Die PL sind der Engpass, Anfragen gehen verloren | „Ihre beiden Kernzahlen sind Schätzungen einer Person, und sie passen nicht einmal zueinander: 1–2 pro Woche sind keine 10–15 % von 1.400 Angeboten. Wie viele Aufträge gingen wirklich *nur* wegen der Kapazität verloren?“ | Widerspruch offen auf der Folie nennen. In Iteration 2 GF fragen: Ablehnungen der letzten 3 Monate mit Grund (Datenlücke #1). CFO: Angebote/Aufträge aus der bauAV (CFO 1C 1.3: Fallzahlen vorhanden). |
| W2: Rendite fällt wegen Personalkosten | „Das ist keine Ursache, das ist Buchhaltung: Steigt die Personalkostenquote um 3 Punkte, fällt die Rendite um etwa 3 Punkte. Warum steigen die Personalkosten schneller als der Umsatz, und was hat das mit Büroarbeit oder KI zu tun?“ | Datenlücke #5 (Warum steigen die Personalkosten?) in Iteration 2 an die CFO. Den Schritt W1 → W2 (Umsatz kann wegen des Engpasses nicht mitwachsen) bestätigen lassen; heute nur abgeleitet. |
| W3: 100.000 € gebunden, weil die Rechnung am Bericht hängt | „Von 3–4 Wochen Verzug sind 1–2 Wochen Laborzeit (BL 1B 1.1b), die kein Werkzeug verkürzt. Und 100.000 € Liquidität kosten bei einem Zins von wenigen Prozent nur einige Tausend Euro im Jahr. Ist das überhaupt ein relevantes Problem?“ | Hausgemachten Anteil trennen (BL: „Ein Teil ist aber hausgemacht“). Zinskosten oder Kreditlinie bei der CFO erfragen. Auf der Folie „gebunden“ statt Schadenshöhe sagen. |
| Hebel: Agent nur in der Entsorgung | „Entsorger anfragen, Absagen sammeln, Preisspiegel bauen ist ein fester Ablauf (GF 2B 1.8: ‚zehn E-Mails raus … in eine Tabelle‘). Der wirklich offene Teil, die Wahl des Entsorgungswegs, braucht laut Blanco ‚zwingend fachliche Beurteilung‘ (BL 1A 1.2), und entscheiden tut der Bauherr (BL 1B 1.3). Wo entscheidet Ihr Agent also selbst?“ | Konkret zeigen, welche Schritte vom Fall abhängen: Nachfassen bei Nicht-Antwort, Alternativen suchen, wenn ein Entsorger „doch nicht“ sagt (BL 1B 1.3), sechs verschiedene SBB-Nachforderungsgründe (BL 1B 1.6a). Abgrenzen, dass Bewertung und Vergabe beim Menschen bleiben. |
| Gesamt: Vorgehen mit KI-Agenten-Team | „Sie nennen einen festen Wochenablauf ‚Team aus KI-Agenten‘. Nach der Definition aus der Vorlesung ist das ein Workflow. Warum sollen wir Ihrer Agent/Workflow-Einstufung für Schadinsky glauben?“ | Auf Folie team von „KI-Assistenten mit festen Rollen“ sprechen oder den Widerspruch selbst benennen. |

**Stärkste Gegenposition zur ganzen Präsentation:** Alle drei Wirkungen stehen auf Zahlen einer einzigen Person oder auf einer einzigen Zeile pro Wirkung. Kein Weg von einem Büro-Problem zur sinkenden Rendite ist belegt, und die einzige belegte Ursache (Personalkosten) hat mit Büroarbeit nichts zu tun. Der Dozent wird fragen: „Wenn die Rendite wegen der Personalkosten fällt und Sie die Bürozeit nicht gemessen haben, woher wissen Sie, dass ein KI-Agent hier irgendetwas an Geld bewegt?“ Die Folie offen nimmt das teilweise vorweg, Folie w2 und der Titel der Folie hebel überdecken es aber.

### Mängel nach Schwere
**Schwer** (falsch oder unbelegt auf der Folie)
1. **offen**, Karte 1: „Projektzeiten erfasst niemand“ ist falsch (CFO 1C 1.3: bei Stundenaufträgen sauber erfasst). → „Bei Pauschalen werden Projektzeiten nur geschätzt.“
2. **w1**, Fußzeile „CFO 1C 1.3 (nicht messbar)“ und aside: falsch, die CFO schlägt eine Messung vor. → „nicht gemessen“.
3. **hebel**, Titel „nur in der Entsorgung“: unbelegt und im Widerspruch zur eigenen Methodik-Notiz, zum Problemnetz (Kette 1) und zu den Kandidaten. → „am deutlichsten in der Entsorgung“ oder den Agent-Anteil der Berichtskette nennen.
4. **hebel**, Agent-Zeile als „Hebel laut Team“: Das Problemnetz sagt ausdrücklich, dass diese Teile nicht im Hebel stehen. → Quelle „Methodik-Notiz“ angeben oder Spalte „Hebel“ nennen.

**Mittel**
5. **w1**: 1–2 pro Woche und 10–15 % widersprechen sich bei rund 1.400 Angeboten (CFO 2B 1.2). → offen sagen, in Widersprüche aufnehmen, GF fragen.
6. **w3**: „100.000 € dadurch“ hinter der ganzen Kette inkl. Zahlungsziel. Die CFO bezieht sie nur auf den Rechnungsverzug. → „durch den Rechnungsverzug gebunden“.
7. **weiter** (aside): „Payback höchstens 12 Monate“ mit falschen Codes (GF 1B 1.6a ohne Payback, CFO 2B 1.5 sagt 18). → „12 angestrebt, 18 Grenze (GF 1A 1.4, CFO 1A 1.1, 2B 1.4)“.
8. **team**: „KI-Agenten“ für einen festen Wochenablauf, vor dem Problemteil. Angreifbar nach der eigenen Methodik und der Richtlinie zur Problem-Präsentation. → Begriff anpassen oder Spannung offen benennen.
9. **tafel** (aside): „jede Zahl im Wortlaut nachgeprüft“ ist zu viel; es war eine Stichprobe. → „die tragenden Zahlen“.

**Leicht**
10. **w2** (aside): „GF und CFO nennen beide die Personalkosten als Ursache“. Die CFO nennt nur die Zahlen. → „GF nennt die Ursache, die CFO-Zahlen passen dazu“.
11. **w1**: Fußzeile ohne GF 1A 1.4 für „Engpass“ im Titel.
12. **hebel** (aside): BL 1A 1.2 belegt Probennummern und Einheiten nicht. → BL 2B 1.4 ergänzen.
13. **weiter** (aside): Pilot „in sechs Monaten“ ohne Hinweis auf Widerspruch #2 (GF 2B 1.4a: höchstens drei Monate).
14. **netz**: „die fünf Hauptketten, 19 von 38“ enthält A6, das keine Kette ist. → „fünf Ketten plus Personalkosten“.
15. **vault**: „16 Originalquellen“ (heute 20 Dateien) und „Ordner 05 fast leer“ (enthält K1–K4-Entwurf).
16. **schleife** (aside): Der Prüfer stuft nicht „jede Aussage“ in drei Stufen ein, sondern Stichproben in vier Stufen.
17. **w3**: „Gutachten liegt 2–3 Wochen“ stammt aus dem Beispielprojekt (BL 1B 1.1b), nicht aus einem Durchschnitt.
18. Wortzahl über 30 auf w3, hebel, offen, team (Richtlinie Abschnitt 3).

**Nachbessern:** Projektmanager (Folien). Analyst: Widerspruch „1–2 pro Woche vs. 10–15 %“ in [[Widersprüche & Datenlücken]] aufnehmen. Richtlinie Präsentation: Satz „Bürozeit nicht messbar“ korrigieren (Verantwortlicher: Projektmanager).

## Prüfung 08.11.2026 – `04 Probleme/Problemnetz.md`

**Prüfgegenstand:** 4 Befunde, 5 Ketten, 3 Teufelskreise, Problemtabellen (Stichprobe), Pfeilliste (L120–173). Abgleich mit [[Volltext Iteration 1 – Ernie Schadinsky]], [[Volltext Iteration 1 – Gisela von Alexingen]], [[Volltext Iteration 1 – Matteo Blanco]]. Die Pfeilliste im Markdown ist identisch mit `EDGES` in `99 Quellen/Team-Artefakte/Problemnetz Schadinsky.html` (54 Pfeile, maschinell verglichen).

**Stichprobe: 45 Aussagen.** Davon 30 von 44 belegten Pfeilen (68 %), alle 10 abgeleiteten Pfeile, 5 weitere Aussagen (Schwere W1, Befund 3, Personenmarker/Codes in Tabellen). Ergebnis: **28 belegt · 14 abgeleitet · 3 unbelegt · 0 falsch.**

Zeilenangaben (L…) beziehen sich auf `04 Probleme/Problemnetz.md`.

### A. Die 10 als abgeleitet markierten Pfeile

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 1 | Problemnetz L170 | W1 → B3 „Zeitdruck erzeugt Fehler“ (schließt R1) | eigene Ableitung | **unbelegt** | Keine Ausgangsaussage im Volltext. Gesucht in allen drei Texten nach Zeitdruck/Hektik/Überlastung als Fehlerursache: nicht gefunden. Die genannten Fehlerursachen sind methodisch: Abtippen und Copy-and-paste (GF 2B 1.8, BL 1A 1.4), fehlende Checkliste (BL 2B 1.4), vergessener Parameter ohne Ursache (BL 1B 1.1d). Der Pfeil ist eine Annahme, kein Schluss aus mehreren Aussagen. | Als „Annahme“ kennzeichnen, nicht als „abgeleitet“. In Iteration 2 an BL fragen. |
| 2 | L171 | W1 → C3 „keine Zeit, Wissen aufzuschreiben“ (schließt R2) | eigene Ableitung (GF 1B 1.4b) | **abgeleitet** | GF 1B 1.4b sagt nur, dass Wissen in Köpfen und Akten steckt und Erfahrene bei der Einarbeitung Zeit verlieren, nicht, dass Zeitmangel die Dokumentation verhindert. Besser stützt GF 1B 1.6a: „nur ein internes Projekt zur Zeit, sonst bleibt das Tagesgeschäft liegen“. | Quelle auf GF 1B 1.6a ändern oder ergänzen. Bleibt abgeleitet. |
| 3 | L173 | W2 → C2 „kleines Budget, nur ein internes Projekt zur Zeit“ (schließt R3) | GF 1B 1.6a | **abgeleitet (schwach)** | Zwei Probleme: (a) Die Grenze „ein internes Projekt zur Zeit“ begründet der GF mit dem Tagesgeschäft, also mit Kapazität (W1), nicht mit der Rendite (W2). (b) W2 → kleines Budget ist vertretbar (GF 1B 1.6a: Gewinn gesunken, dann Budgetrahmen; CFO 2B 1.5: „Für Experimente ohne Ertrag ist kein Platz“). Budget → Medienbrüche sagt aber niemand. Als Ursachen von C2 nennt der Volltext die fehlende bauAV-Schnittstelle (CFO 1A 1.3, 2B 1.3a) und Gewohnheit („nur nie konsequent genutzt“, BL 1A 1.3). | Begründung korrigieren: Teil (a) gehört zu W1. Für W2 → Budget den CFO-Code 2B 1.5 ergänzen. |
| 4 | L172 | A2 → A3 „Neue fragen die Erfahrenen“ | BL 1B 1.7b | **abgeleitet** | BL 1B 1.7b sagt „die Kollegen“ fragen ihn ca. zehnmal am Tag, nicht ausdrücklich die Neuen. GF 1B 1.4b („Die Erfahrenen verlieren während der Einarbeitung … Zeit“) stützt den Zusammenhang. Die Kennzeichnung ist korrekt. | GF 1B 1.4b als Zweitquelle ergänzen. |
| 5 | L124 | B10 → B3 „Fehler fallen erst spät auf“ | BL 2B 1.4 | **abgeleitet** | Korrekt gekennzeichnet. BL 2B 1.4 (Checkliste „nur im Kopf“) plus BL 1A 1.4 (Fehler fallen erst auf, „wenn der Entsorger danach fragt“). | BL 1A 1.4 ergänzen. |
| 6 | L141 | C1 → D4 „Auslastung ist nicht messbar“ | CFO 2B 1.7 | **abgeleitet** | CFO 2B 1.7: kein Planungstool, Outlook und Excel. Den Bezug zur fehlenden Zeiterfassung stellt sie dort nicht her, aber in CFO 1C 1.3 („Fallzahlen ja, Minuten nein“). Die Begründung liest sich wie ein Zitat, ist aber keines. | Ok. CFO 1C 1.3 ergänzen. |
| 7 | L143 | D1 → D5 „Preise werden nicht nachgezogen“ | eigene Ableitung | **unbelegt** | Keine Stütze. Der Volltext nennt eine andere Ursache: Preise in Rahmenverträgen sind „über Jahre festgeschrieben“ (GF 1B 1.2b), Vertragsmuster der öffentlichen Hand (GF 1B 1.1b). Das widerspricht dem Pfeil nicht direkt, deshalb nicht „falsch“. | Pfeil streichen oder als Annahme führen. Ursache „Festpreise im RV“ prüfen. |
| 8 | L144 | D1 → D2 „Pauschalen ohne Erfahrungswerte kalkuliert“ | eigene Ableitung | **abgeleitet (unscharf)** | CFO 1C 1.3: Bei Pauschalen „schätzen die Projektleiter“. Das stützt *zu niedrig kalkulierte* Pauschalen. D2 ist aber definiert als „ohne Absicherung“ gegen Verzögerung und Analyseverfall (L90, GF 1B 1.1b), und das ist eine Frage des Vertrags, nicht der Nachkalkulation. Begründung und Definition von D2 passen nicht zusammen. | D2-Definition oder Pfeilbegründung angleichen. |
| 9 | L146 | D4 → W1 „Bauchgefühl statt Planung“ | CFO 2B 1.7 | **abgeleitet (schwach)** | „zu viel Bauchgefühl, zu wenig System“ ist belegt (CFO 2B 1.7), bezieht sich aber auf die Auftragsannahme. Dass fehlende Planung den Engpass *verursacht*, sagt niemand. Als Ursache des Engpasses nennen GF 1B 1.2a und 1B 1.4a fehlende Fachkräfte. | In Iteration 2 bestätigen lassen. Sonst ist Befund 1 („vier Stränge“) nur mit drei belegten Strängen haltbar. |
| 10 | L169 | B8 → W2 „Personalkosten der Verwaltung“ | CFO 1A 1.2 | **abgeleitet (schwach)** | Die CFO beziffert die Routinelast, relativiert aber selbst: Die Hälfte davon wären „rund 30.000 Euro“, „Der größere Hebel liegt bei den Projektleitern“. Einen Bezug zur *sinkenden* Rendite stellt sie nicht her. | Ok als abgeleitet. Gewicht im Netz gering halten. |

### B. Stichprobe belegter Pfeile (30 von 44), Hauptpfade der Ketten zuerst

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 11 | L121 | C2 → B1 (K1) | BL 1B 1.6b | belegt | „Heute tippen wir alles noch einmal ab.“ | – |
| 12 | L122 | C5 → C2 | CFO 2B 1.3a | belegt | Nur Schnittstelle zu mobiplan und DATEV-Export. | – |
| 13 | L120 | C4 → B1 | BL 1A 1.3 | belegt | BL 1A 1.3 belegt das Format (PDF je Labor anders). Das Abtippen selbst steht in CFO 2B 1.1 und GF 2B 1.8. | CFO 2B 1.1 ergänzen. |
| 14 | L123 | B1 → B3 (K1) | GF 2B 1.8 · BL 1A 1.4 | belegt | GF: „Reine Fleißarbeit mit Fehlerrisiko“. BL: Copy-and-paste, „Turnhalle“ im Kita-Gutachten. | – |
| 15 | L126 | B3 → B2 (K1, R1) | BL 1C 1.3 | belegt | Die 10 % PL-Zeit gelten für Korrekturen „zusammen mit dem Behörden-Pingpong“. B3 allein ist also weniger. Das steht korrekt in L65. | – |
| 16 | L125 | B1 → B2 (R3) | BL 1B 1.2 | belegt | „gut einen Arbeitstag“ je Standardbericht. | – |
| 17 | L129 | B2 → W1 (K1, R1, R3) | GF 1B 1.2a | belegt | „Jede Stunde … am Schreibtisch … fehlt uns auf der Baustelle“. | – |
| 18 | L131 | **W1 → W2** (K1, K2, R3) | GF 1C 1.3 | **abgeleitet** (als b geführt) | GF 1C 1.3 belegt die Ablehnungen und den Ärger über verlorene B2B-Kunden. Dass dies die Rendite *senkt*, sagt niemand. Als Ursache des Rückgangs nennen beide „Personalkosten schneller als Umsatz“ (GF 1B 1.6a) bzw. die Personalkostenquote 50 → 53 % (CFO 2B 1.5). Abwehrangebote mit 30–50 % Aufschlag „lohnen sich wenigstens“ (CFO 2B 1.7). | Auf „a“ herabstufen. Kette über B2B-Margen (GF 1B 1.1a, CFO 2B 1.6) ausdrücklich als Schluss kennzeichnen. |
| 19 | L130 | W1 → F3 | GF 1B 1.3b | belegt | Start in 2 vs. frühestens 6 Wochen. | – |
| 20 | L133 | C3 → A3 (K2, R2) | BL 1B 1.7b | belegt | Kein Wiki, man fragt Blanco oder den Abfall-Kollegen. | – |
| 21 | L135 | A3 → A2 (K2, R2) | GF 1B 1.4b | belegt | Wissen „in den Köpfen der erfahrenen Kollegen“ als Grund der langen Einarbeitung. | – |
| 22 | L138 | A2 → W1 (K2, R2) | GF 1B 1.4b | belegt | 1,5–2 Jahre, Erfahrene verlieren Zeit. Gestützt durch GF 1B 1.5a. | – |
| 23 | L137 | A1 → W1 | GF 1B 1.4a | belegt | Besetzung „ein halbes Jahr oder länger“. Dazu GF 1B 1.2a. | – |
| 24 | L140 | C1 → D1 (K3) | CFO 2B 1.7 | belegt | Fast wörtlich: „Nachkalkulation scheitert an der fehlenden Projektzeiterfassung“. | – |
| 25 | L142 | D1 → F1 (K3) | GF 1B 1.1a | **abgeleitet** (als b geführt) | Der GF sagt: Abfallmanagement ist Beifang, „weil wir den Aufwand regelmäßig unterschätzen“. Das Wort Nachkalkulation fällt bei ihm nicht. Die Verbindung zu D1 entsteht erst mit CFO 2B 1.7. Leichter Mangel. | Als Kombination GF 1B 1.1a + CFO 2B 1.7 kennzeichnen. |
| 26 | L148 | **F1 → W2** (K3, K4) | CFO 2B 1.6 | **abgeleitet** (als b geführt) | CFO 2B 1.6 belegt die *niedrige* Marge von Abfallmanagement und Privatkunden. W2 ist aber eine *sinkende* Profitabilität (14 → 11 %). Ein gleichbleibend niedriger DB erklärt keinen Rückgang, solange nicht belegt ist, dass der Anteil dieser Leistungen gewachsen ist. | Herabstufen oder W2 als „niedrige/sinkende Profitabilität“ umdefinieren. Datenfrage an CFO. |
| 27 | L168 | F2 → W2 | CFO 2B 1.6 | **abgeleitet** (als b geführt) | Wie #26: 20–25 % DB bei B2G erklären das Niveau, nicht den Rückgang. | Wie #26. |
| 28 | L150 | B6 → E1 (K4) | BL 1B 1.6a | belegt | Analysen „zu alt“ als SBB-Grund, manuelle Fristenliste, Analyse abgelaufen. | – |
| 29 | L151 | B3 → E1 | BL 1B 1.6a | belegt | „Deklarationsanalyse ist unvollständig, Parameter fehlen.“ | – |
| 30 | L155 | E1 → E2 (K4) | BL 1B 1.1d | belegt | „Jede dieser Schleifen kostet locker zwei bis drei Wochen.“ | – |
| 31 | L158 | E2 → F1 (K4) | GF 2B 1.6 | belegt | Halbes Jahr je Fraktion, „Verdienen tun wir daran kaum etwas“. | – |
| 32 | L156 | E1 → F1 | CFO 2B 1.1 | belegt | 10.000–15.000 € nicht weiterberechenbar. | – |
| 33 | L163 | W1 → B4 (K5) | BL 1B 1.1b | belegt | Gutachten liegt 2–3 Wochen, „weil die Baustellen vorgehen“. Dazu BL 1B 1.2 („unser Schreibtisch“). | – |
| 34 | L164 | B4 → W3 (K5) | CFO 2B 1.1 | belegt | Rechnung 3–4 Wochen nach Feldarbeit, „weil sie am Bericht hängen“, ca. 100 T€ gebunden. | – |
| 35 | L165 | E4 → W3 | CFO 2B 1.1 | belegt | Jede 10. B2G-Rechnung, +3–4 Wochen. | – |
| 36 | L154 | E6 → E2 | BL 1B 1.4a | **abgeleitet** (als b geführt) | Belegt sind Mehrkosten von 1.000–3.000 €, Nachanalysen und „Ärger mit dem Entsorger“. Wartezeit nennt BL hier nicht. Sie folgt erst mit BL 1C 1.3 (Nachanalyse = zwei Wochen Wartezeit). | Als abgeleitet kennzeichnen oder Ziel auf F1 (Mehrkosten) ändern. |
| 37 | L160 | B5 → F1 | GF 1C 1.2 | belegt | „steckt meist in einer Pauschale, die den Aufwand nie deckt“. | – |
| 38 | L153 | B11 → E1 | BL 1B 1.4b | belegt | Mengenerhöhung, „und dann wieder die SBB“. Nuance: Das ist ein neues Verfahren, keine Nachforderung im engeren Sinn. | Kein Handlungsbedarf. |
| 39 | L139 | A3 → B4 | BL 1B 1.7a | belegt | Berichtsfreigaben „stauen sich“, aber nur bei Ausfall (zwei Wochen). Im Normalbetrieb gilt der Pfeil nicht. | Bedingung „bei Ausfall“ in die Begründung. |
| 40 | L161 | E3 → F1 | GF 1B 1.1b | belegt | „laufen unsere Stunden weiter, das Honorar nicht“. | – |

### C. Weitere Aussagen (Schwere W1, Befund 3, Tabellen)

| # | Datei | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|---|
| 41 | L37, L64 | PL 40–50 % der Zeit im Büro | GF 1C 1.1 | belegt (**Schätzung**) | Wörtlich „grob 40 bis 50 %“, nur der GF. Laut CFO nicht messbar (CFO 1C 1.3 „Minuten nein“, 2B 1.2). Die Warnbox L37 ist korrekt. | – |
| 42 | L37, L46 | 10–15 % der Anfragen abgelehnt/verschoben | GF 1C 1.3 | belegt (**Schätzung**) | „ich schätze 10 bis 15 %“. In der Zahl stecken laut GF auch Privataufträge, Projekte außerhalb der Region und Ausschreibungen mit unrealistischen Fristen. Kapazität ist nur „an erster Stelle“. L46 („Mehr Nachfrage als Kapazität: 10–15 %“) schreibt die ganze Quote dem Engpass zu. | L46 präzisieren: „davon überwiegend Kapazität (GF-Schätzung)“. |
| 43 | L46 | W1 Quelle „CFO 1A 1.2“, Marker CFO ● | CFO 1A 1.2 | abgeleitet | CFO 1A 1.2 handelt von der Verwaltungslast. Der PL-Satz dort stützt B2, nicht den Engpass. Direkter wäre CFO 2B 1.7 („Fehlt die Kapazität …“). Die CFO ist beim Kapazitätsnutzen eher skeptisch (CFO 1A 1.4: „nur, wenn diese Stunden tatsächlich in zusätzlichen Aufträgen landen“). | Code auf CFO 2B 1.7 ändern, Marker ggf. ○. |
| 44 | L54–55 | BL ○ bei A1 (und A2) | – | unbelegt | Im BL-Volltext gesucht (Einarbeitung, Stelle, besetzen, neue Kollegen): nicht gefunden. | Marker auf „–“ oder Fundstelle nennen. |
| 45 | L18 | Befund 3: fehlender Parameter → erst Korrekturschleife, später SBB-Nachforderung, 2–3 Wochen | BL 1A 1.4, 1B 1.6a, 1B 1.1d | belegt | Alle Teile belegt. Nuance: In BL 1A 1.4 fragt zuerst der *Entsorger* nach dem Parameter, nicht die SBB. | – |

### Teufelskreise: Gesamturteil

| Kreis | Pfeile | Urteil |
|---|---|---|
| **R1 Fehler** (L31) | W1→B3 **unbelegt** · B3→B2 b · B2→W1 b | **Hypothese.** Der schließende Pfeil hat keine Stütze im Volltext. Die Interviews erklären B3 vollständig über die Methode (B1, B10), ohne Zeitdruck. Hochstufen ist nicht möglich. |
| **R2 Wissen** (L32) | W1→C3 a · C3→A3 b · A3→A2 b · A2→W1 b · (A2→A3 a) | **Plausibelster Kreis.** Die drei Pfeile im Kreis sind belegt. Der schließende Pfeil lässt sich mit GF 1B 1.6a (Tagesgeschäft verdrängt interne Projekte) besser stützen als mit der angegebenen Quelle. Bleibt abgeleitet. |
| **R3 Budget** (L33) | W2→C2 a (schwach) · C2→B1 b · B1→B2 b · B2→W1 b · **W1→W2 a** (als b geführt) | **Schwächster Kreis.** Er schließt sich über *zwei* abgeleitete Pfeile, nicht über einen. Die zitierte Stelle (GF 1B 1.6a) begründet die Projektbremse mit dem Tagesgeschäft (W1), nicht mit der Rendite (W2). Als Ursache für W2 nennen GF und CFO die Personalkosten. |

**Hochstufungen:** keine. Für W1→B3, W1→C3 und W2→C2 gibt es keinen direkten Beleg. **Herabstufungen:** W1→W2, F1→W2, F2→W2, D1→F1 und E6→E2 von b auf a, W1→B3 und D1→D5 von a auf „Annahme/unbelegt“. Danach: **39 belegt, 13 abgeleitet, 2 unbelegt** (die 14 nicht geprüften b-Pfeile unverändert gezählt).

### Nachzählung der Befunde (aus Pfeilliste L120–173)

| Befund | Behauptung | Nachgezählt | Urteil |
|---|---|---|---|
| 1 (L16) | W1: 4 Pfeile hinein, 5 heraus | Hinein: B2 b, A1 b, A2 b, **D4 a**. Heraus: F3 b, B4 b, W2 (b, laut Prüfung a), **B3 a**, **C3 a** | Zahlen stimmen. Belegt sind aber nur **3 hinein und 2 heraus** (nach Herabstufung von W1→W2). „Bis in Fehlerquote und Wissenslücken“ beruht nur auf abgeleiteten Pfeilen. Das wird im Befund nicht offengelegt. |
| 2 (L17) | C2, C4, C5 erreichen über belegte Pfeile 11–12 Probleme und alle drei W | C2 = 11, C4 = 11, C5 = 12, jeweils W1, W2, W3 | **Stimmt**, auch nach den Herabstufungen (W2 bleibt über B3→E1→F1… erreichbar). Aber: C2 und C4 haben je nur *einen* ausgehenden Pfeil (→ B1). Ihre Reichweite ist die von B1 (10) plus 1. B3 erreicht 9, C3 8. Das Maß belohnt die Lage weit vorn im Netz, nicht die Stärke der Wirkung. Siehe Gegenposition. |
| 3 (L18) | B3 verbindet Büro- und Entsorgungskette | B3→B2 b, B3→E1 b | **Stimmt.** |
| 4 (L19) | In F1 münden acht Ursachen | D1, D5, B9, E1, E2, B5, E3, D2, alle als b geführt | **Stimmt (8).** D1→F1 ist nach Prüfung eher abgeleitet (#25), dann 7 belegt + 1 abgeleitet. |

Kopfzahlen L9 (37 Probleme, 54 Pfeile, 44 b / 10 a) und alle Aktiv/Passiv-Werte in den Tabellen stimmen mit der Pfeilliste überein (vollständig nachgezählt).

### Typ-Prüfung

Maßstab: [[KI-Agent vs. Chatbot vs. Workflow]], Leitfrage „Steht der Lösungsweg vorher fest?“. Geprüft: Spalten „Hebel“ und „KI-Bezug“, L24–28.

| Kette | Hebel laut Team | KI-Bezug | Einstufung nach Methodik | Befund |
|---|---|---|---|---|
| K1 (L24) | Bericht aus Daten erzeugen + automatisch vorprüfen | hoch | Vorprüfung = **Workflow**. Probennummern, Grenzwerte, Einheiten und Fristen sind laut BL „nach klaren Regeln prüfbar“ (BL 1A 1.2, 2B 1.4). Methodik-Tabelle: Grenzwertvergleich = Workflow. Berichtsentwurf aus Daten = **Workflow mit KI-Extraktion/Textgenerierung**. Ein Agent-Anteil wäre nur das Lesen unbekannter Laborlayouts, das Erkennen von Lücken und das Nachfragen. Das steht nicht im Hebel. | „hoch“ vermischt KI-Bezug und Agent-Bezug. Genau das ist die in der Methodik-Notiz beschriebene „Falle für die Präsentation“. |
| K2 (L25) | Wissensassistent mit Quellenangabe | hoch | **Chatbot/RAG** (Methodik-Tabelle: „Welcher Grenzwert gilt …?“ = Chatbot/RAG) | Kein Agent. „hoch“ stimmt für KI, nicht für Agent. |
| K3 (L26) | Projektzeiten erfassen | gering | **ohne KI** | Korrekt eingestuft. |
| K4 (L27) | Fristen, Vollständigkeit, Mengen vor Einreichung prüfen | hoch | **Workflow.** Die Methodik-Notiz nennt Fristwarnung und Mengenbilanz ausdrücklich als Workflow. Vollständigkeit ist laut BL 1A 1.2 regelbasiert. | **Deutlichster Fall: Ein Workflow wird als KI-Hebel „hoch“ dargestellt.** Die agentischen Teile, die die Methodik in diesem Bereich sieht (Entsorger finden, Absagen auswerten, Nachforderung vorbereiten), stehen nicht im Hebel. |
| K5 (L28) | Rechnung vom Bericht entkoppeln (Abschlag), Formalien prüfen | mittel | Abschlag = **organisatorisch, ohne KI**. Formalprüfung = **Workflow**. | „mittel“ ist zu hoch. |

**Ergebnis:** Keiner der fünf Hebel ist in der jetzigen Formulierung ein Agent im Sinne der Vorlesung. Die Spalte „KI-Bezug“ sollte entweder in „Typ (Agent / Workflow / RAG / ohne KI)“ umbenannt oder um diese Angabe ergänzt werden. Das ist eine Prüfanmerkung zur Darstellung, keine Lösungsempfehlung.

### Konsistenz

- **Warnbox L36 unvollständig.** Sie nennt drei abgeleitete Kreispfeile. Es fehlen A2→A3 (Teil von R2, im HTML ebenfalls in `LOOPS`) und W1→W2. W1→W2 ist als „b“ geführt, ist aber nach Prüfung abgeleitet (#18).
- **Befund 1 (L16)** legt nicht offen, dass 3 der 9 W1-Pfeile abgeleitet sind (nach Prüfung 4).
- **W2-Definition.** „Sinkende Profitabilität“ (L47) wird von F1 und F2 nur als Niveau erklärt (#26, #27). Die Interviews nennen eine andere Ursache des Rückgangs (Personalkosten, GF 1B 1.6a, CFO 2B 1.5), die im Netz als Problem fehlt.
- **Benennung R3:** im Markdown „Budget“ (L33), im HTML „Investitions-Kreis“ (HTML L533). Einheitlich benennen.
- **Zitat D1 (L89):** „Wir unterschätzen den Aufwand regelmäßig“ steht in Anführungszeichen. Im Volltext heißt es „weil wir den Aufwand regelmäßig unterschätzen“, und zwar nur bezogen auf das Abfallmanagement (GF 1B 1.1a). Sinngemäß richtig, als wörtliches Zitat ungenau.
- **Problem-IDs:** A5 und D6 (L11) liegen außerhalb der ID-Liste in `CLAUDE.md` (A1–A4, D1–D5). Unschädlich, da ausdrücklich nicht im Netz. Die ID-Liste sollte sie aber erwähnen oder die Notiz sie anders benennen.
- **Zahlen gegen [[Kennzahlen & Finanzen]] und [[Personal & Kapazität]]:** 10–15 % Ablehnungen, 40–50 % Bürozeit, 10 % PL-Zeit für Korrekturen, 14 → 11 % Rendite, 50 → 53 % Personalkostenquote, ca. 100 T€ Liquidität, 10–15 T€ Nachforderungen, 55–60 Tage B2G stimmen überall überein.
- **[[Widersprüche & Datenlücken]]:** Keiner der dort offenen Widersprüche (Mitarbeiterzahl, Pilotlaufzeit, Auslastung 80/85 %) wird im Problemnetz verwendet. Die Regel „die neueste Information gilt“ ist daher nicht berührt. Die Datenlücken „Bürozeitanteil 40–50 %?“ und „Welche Ablehnungen wären mit mehr Kapazität gewonnen worden?“ passen zur Warnbox L37 und zu Mangel #42.
- **Pfad-Hinweis (nicht Problemnetz):** `CLAUDE.md` verweist auf `04 Probleme/Widersprüche & Datenlücken.md`. Die Datei liegt in `04 Probleme/`. Die Ordnertabelle in `CLAUDE.md` gibt noch die alte Struktur wieder.
- **HTML und Markdown:** Pfeilliste identisch (54/54).

### Gegenpositionen

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| **B1 Kapazitätsengpass ist die Drehscheibe** | „Die Drehscheibe dreht sich nur, weil ihr sie mit abgeleiteten Pfeilen gebaut habt. Belegt sind 3 Zuflüsse und 2 Abflüsse. Außerdem beruhen 40–50 % Bürozeit und 10–15 % Ablehnungen auf Schätzungen einer Person, und in den 10–15 % stecken auch Ablehnungen wegen Region und Privatkunden.“ | Iteration 2: GF fragen, wie viele der Ablehnungen der letzten 3 Monate *nur* an der Kapazität scheiterten. BL/PL fragen, ob Fehler unter Zeitdruck häufiger werden. Baseline-Zeitaufschreibung (CFO 1C 1.3) für den Bürozeitanteil. |
| **B2 Datenbrüche reichen am weitesten** | „Reichweite zählt nur Pfeile, keine Stärke. C2 und C4 haben genau einen Ausgang (→ B1). Ihre Reichweite ist die von B1. Jedes Problem weit vorn im Netz wirkt so ‚breit‘. Wie viel Stunden oder Euro hängen tatsächlich an den Medienbrüchen?“ | Pfeile gewichten (Stunden/€ aus Problemkosten). Iteration 2: BL fragen, wie viel Zeit je Standardbericht auf Übertragen entfällt (Abgrenzung zu den 70 % Regelarbeit, BL 1A 1.2). |
| **B3 Fehler kosten doppelt** | „Unter B3 werden Berichtsfehler (Probennummern, Copy-and-paste) und Laborauftragsfehler (fehlender Parameter) zusammengefasst. Nur Letztere führen zur SBB-Schleife. Wie oft geht eine SBB-Nachforderung auf *eigene* Fehler zurück und nicht auf Repräsentativität, Anlagengenehmigung oder Einstufung (BL 1B 1.6a)?“ | Iteration 2: BL fragen, welcher Anteil der Nachforderungen (ca. jeder 5. Einzelnachweis, BL 1B 1.8a) auf fehlende Parameter oder Formalien zurückgeht. Dazu die SBB-Schreiben aus den PoC-Testfällen (BL 2B 1.5) auswerten. |
| **B4 Unwirtschaftliche Leistungen sind ein Symptom** | „Abfallmanagement ist 8 % des Umsatzes. Selbst bei DB null erklärt es den Renditerückgang von 14 auf 11 % nicht, den GF und CFO mit den Personalkosten begründen. F1 → W2 ist Niveau, nicht Veränderung.“ | CFO fragen: Hat sich der Umsatzmix 2023–2025 zu margenschwachen Leistungen verschoben? Wie entwickelte sich der DB des Abfallmanagements? Sonst W2 neu fassen oder „Personalkosten steigen schneller als Umsatz“ als eigenes Problem aufnehmen. |
| **R1 Fehler-Kreis** | „Niemand hat gesagt, dass Zeitdruck Fehler erzeugt. Die Interviews nennen Abschreiben und fehlende Checkliste. Dann ist B3 ein Methodenproblem und kein Kreis.“ | Iteration 2: BL fragen, ob Korrekturschleifen bei hoher Auslastung zunehmen. Ohne Bestätigung R1 als Hypothese darstellen. |
| **R2 Wissens-Kreis** | „Das Wiki fehlt, weil es nie jemand eingeführt hat, nicht wegen Überlastung. Belegt ist nur, dass es keins gibt.“ | Iteration 2: GF/BL fragen, warum Checkliste und Wissensbasis „halb gepflegt“ sind (BL 2B 1.4). GF 1B 1.6a („Tagesgeschäft bleibt liegen“) als Stütze zitieren. |
| **R3 Budget-Kreis** | „Zwei der fünf Pfeile sind Schlüsse. Der Beleg für W2 → C2 begründet die Projektbremse mit dem Tagesgeschäft, also mit W1. Und die Rendite sinkt laut GF und CFO wegen der Personalkosten, nicht wegen abgelehnter Aufträge.“ | In Iteration 2 GF fragen, ob Digitalisierung am Geld oder an der Zeit scheitert. Bis dahin R3 nicht als belegten Kreis präsentieren. |

---

## Prüfung Einflüsse & Blockaden, Teil A (25.11.2026)

**Prüfgegenstand:** `04 Probleme/Einflüsse & Blockaden.md` (status: entwurf), nur Kurzfassung, Teil 1 und Teil 2 (Z. 19–155). Teil 3 und 4 prüft ein zweiter Prüfer. Geprüft gegen die drei Volltexte der Iteration 1 (vollständig gelesen), [[Problemnetz]] (Stand 24.11.) und [[Widersprüche & Datenlücken]]. Zeilenangaben: „Notiz Z.“ = geprüfte Notiz, „R1/R2/R3 Z.“ = Volltext Schadinsky / von Alexingen / Blanco, „Netz Z.“ = Problemnetz.

**Stichprobe:** 26 von 26 Pfeilen, 8 von 8 Vorschlägen N1–N8 (alle 16 wörtlichen Zitate), 7 von 7 Einwänden aus 2.3, dazu 13 Zitate aus 1.2. Nicht geprüft: Verweise auf Merkblätter (liegen nicht in den Volltexten).

**Gesamturteil: Teil 1 und 2 sind als Entscheidungsgrundlage brauchbar, aber nur mit Auflagen.** Die Zitate stimmen fast alle wörtlich. Die Schwäche liegt in der Einstufung: Sechs von 26 Kennungen sind zu hoch, ein Zitat ist falsch zugeordnet, drei Vorschläge machen Werte aus einem einzigen Beispielprojekt zum Regelfall. Korrigierte Zählung der Pfeile: **5 b, 14 a, 7 u** (Analyst: 7 b, 16 a, 3 u).

### a) Neue Probleme N1–N8

| ID | Zitate im Volltext | Eigenes Problem? | Befund | Urteil |
|---|---|---|---|---|
| **N1** Terminfindung, Zugang | wörtlich: R3 Z. 135 (BL 1B 1.1b), R3 Z. 379 (BL 1C 1.3) | nein | Die zweite Begehung steht schon im Beleg von E5 (Netz Z. 124). Das Warten auf Mieter steht in der Antwort, aus der E2 seinen Beleg hat („Das meiste Warten liegt … bei Mietern, Labor, Entsorgern und Behörden“, R3 Z. 143; Netz Z. 121). Die Begründung „E2 meint Warten in der Entsorgung“ (Notiz Z. 35) engt E2 enger ein, als das Netz es definiert. Die 2–3 Wochen gelten „für das Beispielprojekt“ (R3 Z. 132), nicht als Regel. | **in E5 und E2 aufnehmen** |
| **N2** Kurzfristige Abrufe | wörtlich: R1 Z. 106 (GF 1B 1.2b), R2 Z. 228 (CFO 2B 1.7) | nein | Belegt ist nur, dass der GF kurzfristige Abrufe als Nachteil nennt. Eine Wirkung nennt niemand. Die Notiz schreibt „ungeplant“ (Z. 36); der GF nennt im selben Absatz den Vorteil „planbare Grundauslastung“ (R1 Z. 106) und sieht bei den „vielen Standardberichten aus den Rahmenverträgen“ den größten Hebel (R1 Z. 289). Nach dem Maßstab des Netzes (D6: keine belegte Wirkung, kein Knoten) ist das kein Knoten. | **ablehnen**, als offene Frage führen |
| **N3** Angebote ohne Auftrag | wörtlich: R1 Z. 250 (GF 1C 1.2), R2 Z. 137 (CFO 2B 1.2), R3 Z. 134 | inhaltlich ja | Stärkster Fund. Von den sechs Zeitfressern des GF (R1 Z. 248–258) hat nur Nr. 2 „Angebote“ keinen Knoten (Nr. 1 = B9, 3 = E1, 4 = B5, 5 = E4, 6 = C3). Die CFO bestätigt: PL verbringen „viel Zeit mit Angeboten“ (R2 Z. 38). **Mangel:** „rund 400 Angebote ohne Auftrag“ (Notiz Z. 37) ist eine Rechnung des Analysten (1.400 − 1.000) und nicht als solche markiert. Sie setzt voraus, dass jeder Auftrag ein Angebot hatte. Bei Abrufen „stehen die Preise ja fest“ (R2 Z. 228); ob sie ein Angebot brauchen, sagt niemand. | **in B7 aufnehmen** (B7 auf „Angebote und Ausschreibungen“ erweitern, Pfeil B7 → B2 bleibt b). Eigener Knoten wäre vertretbar. |
| **N4** Leistungsnachweis, Rechnungsunterlagen | wörtlich: R2 Z. 38 (CFO 1A 1.2), R3 Z. 142 (BL 1B 1.1b) | nein | Der CFO-Satz ist die Beschreibung von B2 selbst; der Beleg von B2 nennt schon „vom Angebot bis zur Rechnung 2,5–3 h“ (Netz Z. 84). **Unbelegt:** der Titel „liegen beim PL“. BL sagt „bis alle Unterlagen da sind“; von wem sie kommen, sagt er nicht, und er fasst zusammen, das meiste Warten liege nicht im Haus (R3 Z. 143). **Unbelegt:** „zusätzlich 3–4 Wochen“ (Notiz Z. 38). Die 3–4 Wochen stammen aus dem Beispielprojekt; die CFO erklärt ihre 3–4 Wochen mit dem Bericht (R2 Z. 127). Ob das zwei Zeiten sind oder eine, ist offen. | **in B2 aufnehmen** (Beleg ergänzen), Wartezeit der Schlussrechnung als Datenlücke |
| **N5** Zusatzparameter des Entsorgers | wörtlich: R3 Z. 176 (BL 1B 1.1d), R3 Z. 409 (BL 2B 1.1) | ja | BL nennt die Vorgabe des Entsorgers und den eigenen Fehler als zwei getrennte Schleifenstellen (R3 Z. 176 und Z. 182). Das Netz führt N5 heute nur als Einschränkung in B3b (Netz Z. 26, 86). Die Trennung macht B3b sauberer und passt zur offenen Lücke „Größe von B3b“. Hinweis: BL 2B 1.1 nennt für die Nachanalyse „ein bis zwei Wochen“, BL 1B 1.1d „zwei bis drei Wochen“ je Schleife; die Notiz nennt nur die höhere Zahl. | **übernehmen** |
| **N6** Entsorgungsweg kippt | Zitate wörtlich, aber **falsch montiert** (R3 Z. 206) | nein | Siehe Mangel S3. „doch nicht“ sagt im Volltext der billigste Entsorger, nicht der Bauherr. „Bauherr entscheidet neu“ ist unbelegt. Belegt bleiben: Absagen von gut der Hälfte, aber nur „bei gefährlichen Abfällen wie Asbest oder HBCD“ (R3 Z. 204; steht schon im Beleg von B5, Netz Z. 88), und die Vergabedauer von zwei bis drei Wochen bei öffentlichen Auftraggebern (R3 Z. 411). N6 bündelt drei verschiedene Dinge. | **in E2 aufnehmen** (Vergabedauer, Rückzieher des Entsorgers); Absagen bleiben in B5 |
| **N7** Liegezeit vor der Freigabe | wörtlich: R3 Z. 139, R3 Z. 465 | nein | „bis zu einer Woche“ gilt für das Beispielprojekt mit 24 Wohnungen (R3 Z. 132) und ist eine Obergrenze. Die Notiz macht daraus „die Woche im Normalbetrieb“ (Z. 41). Für den Regelfall gibt es keinen Beleg; allgemein nennt BL nur 3–5 Wochen bis zum fertigen Gutachten (R3 Z. 193) und den Stau bei Ausfall (R3 Z. 289). Schritt 7 umfasst zudem „Versand und Besprechung mit dem Kunden“ (R3 Z. 117); ob die Woche intern liegt, ist offen. Richtig beobachtet: Kette 5 nennt „Blanco als Prüfer-Engpass“ ohne Knoten und ohne Beleg (Netz Z. 38). | **in B4 aufnehmen** (Beleg mit Zusatz „Beispielprojekt, bis zu“); Regelfall ist Datenlücke (Frage R3 3.1 deckt den Anteil der Prüfer ab) |
| **N8** Zuständigkeit Brandenburg | wörtlich: R1 Z. 278 (GF 1C 1.4) | nein | Aufwand belegt („ein paar Stunden Klärung extra“). Der GF verneint in derselben Antwort eine Wirkung auf das Wachstum in der Region (R1 Z. 280). Wie viele Brandenburg-Projekte es gibt, sagt niemand. Die Notiz stuft N8 selbst als klein ein. | **ablehnen** als Knoten; höchstens Beleg-Zusatz bei C3 oder E1 |

**Ergebnis a):** 1 übernehmen (N5), 5 in bestehende Knoten aufnehmen (N1, N3, N4, N6, N7), 2 ablehnen (N2, N8). Teil 1.2 (Kandidatentabelle, Notiz Z. 52–68): 13 Zitate geprüft, alle belegt, Urteile nachvollziehbar. Keine Beanstandung.

### b) Die 26 neuen Pfeile

| # | Pfeil | Analyst | Stufe Prüfer | Befund |
|---|---|---|---|---|
| 1 | C3 → B2 | a | abgeleitet | Stimmt. Zusätzliche Stütze, in der Notiz nicht genannt: „Jeder sucht für sich“ (GF 2B 1.8, R1 Z. 405). |
| 2 | E5 → B2 | **b** | **abgeleitet** | Kennung zu hoch. Die Begründung (Notiz Z. 79) verbindet zwei Fälle, die BL mit „Oder“ trennt (R3 Z. 243): Die Fahrt von anderthalb Stunden gehört zum Fall „Wer unterschreibt hier eigentlich?“, nicht zum Bauherrn ohne Vollmacht. Für den Bauherrn-Fall nennt BL keine Fahrt und keine Zeit. Es fährt „ein Kollege“, nicht ausdrücklich ein PL. Eine Fahrt ist keine Bürozeit. |
| 3 | E6 → B2 | a | abgeleitet | Stimmt (R3 Z. 215, Z. 383). |
| 4 | B11 → B2 | a | abgeleitet | Stimmt (R3 Z. 224–232). |
| 5 | E4 → B2 | a | abgeleitet | Stimmt, eher vorsichtig eingestuft (R1 Z. 256). |
| 6 | F2 → D5 | a | abgeleitet | Stimmt (R1 Z. 104–106). Tragfähiger als D1 → D5 (u). |
| 7 | F2 → D2 | a | abgeleitet | Stimmt (R1 Z. 90). „Nicht frei verhandelbar“ ist der Schluss. |
| 8 | B1 → B4 | **a** | **unbelegt** | Siehe Mangel S2. Einziger genannter Grund für das Liegen: „weil die Baustellen vorgehen“ (R3 Z. 138). Die Notiz sagt in 2.3 (Z. 132) und in Brücke 2 (Z. 273) selbst, die Liegezeit komme aus der Priorität, „nicht aus der Schreibdauer“. Tragfähig ist nur: Die aktive Schreibzeit (3 Tage im Beispielprojekt) ist Teil der Zeit bis zur Rechnung. |
| 9 | A2 → A6 | **a** | **unbelegt** | „Kosten 1,5–2 Jahre Gehalt“ (Notiz Z. 86) steht nirgends. Der GF sagt: nach drei bis sechs Monaten „in Teilen produktiv“ (R1 Z. 158). Ob 2023–2025 eingestellt wurde, sagt niemand. Das Netz führt A2 als Gegenerklärung, nicht als Ursache (Netz Z. 53). |
| 10 | D5 → A6 | **a** | **unbelegt** | „Löhne steigen“ (Notiz Z. 87) sagt niemand; belegt ist nur das Verhältnis Personalkosten zu Umsatz (R1 Z. 189, R2 Z. 203). D5 wirkt schon über D5 → F1 → W2; ein zweiter Weg über A6 zählt dieselbe Wirkung doppelt. Die Ursache von A6 ist als Lücke geführt und nicht erfragt. |
| 11 | E3 → W1 | a | abgeleitet (schwach) | „Laufen unsere Stunden weiter“ (R1 Z. 86) trägt den Schluss. Aber derselbe Satz belegt schon E3 → F1 (Netz Z. 184). In 2.2 lehnt die Notiz A3 → W1 mit genau diesem Argument ab („dieselbe Aussage doppelt zählen“, Z. 114). Der Maßstab ist uneinheitlich. |
| 12 | N1 → B2 | **b** | **abgeleitet** | Aufwand belegt (zweite Begehung 3–4 h, R3 Z. 383). Zielknoten passt nicht: Eine Begehung ist Feldzeit, B2 ist Büro und Verwaltung. Tabelle 1.1 führt dieselbe Wirkung als „a“ (Notiz Z. 35), Tabelle 2.1 als „b“ (Z. 89). |
| 13 | N1 → W1 | u | unbelegt | Stimmt, richtig als Annahme markiert. |
| 14 | N2 → W1 | **a** | **unbelegt** | Dass Abrufe den Engpass verursachen, sagt niemand. „Planbare Grundauslastung“ (R1 Z. 106) spricht dagegen. Die CFO spricht nur von „kleinen“ Abrufen (R2 Z. 228). Die Notiz will damit D4 → W1 „stützen“ (Z. 91) und verwirft D4 → W1 als Ursache in 2.3 (Z. 135). |
| 15 | F2 → N2 | a | abgeleitet | Zitat stimmt (R1 Z. 104). Entfällt, wenn N2 kein Knoten wird. |
| 16 | N3 → B2 | b | belegt | Stimmt (R1 Z. 250, R2 Z. 38, R2 Z. 88). |
| 17 | N4 → B2 | b | belegt | Stimmt (R2 Z. 38, R2 Z. 86–94). Inhaltlich aber Teil von B2, siehe a). |
| 18 | N4 → W3 | a | abgeleitet (schwach) | Einzelprojekt; „zusätzlich“ unbelegt; Gefahr der Doppelzählung mit B4 → W3. |
| 19 | N5 → E2 | b | belegt | Stimmt (R3 Z. 176, Z. 184, Z. 409). |
| 20 | N5 → B2 | a | abgeleitet | Stimmt (R3 Z. 383). |
| 21 | N6 → E2 | b | belegt, mit Einschränkung | „Fängt alles von vorne an“ ist ein Bedingungssatz über den billigsten Entsorger (R3 Z. 206), keine Häufigkeit. Vergabedauer belegt (R3 Z. 411). Zuschreibung an den Bauherrn falsch (S3). |
| 22 | N6 → B5 | a | abgeleitet | BL nennt als Grund für mehrere Anfragen zuerst die Pflicht zu drei Angeboten und fehlende persönliche Kenntnis der Entsorger (R3 Z. 204). Die Absagen als Grund sind der Schluss. Die Begründung nennt die wörtlichen Gründe nicht. |
| 23 | N7 → B4 | a | abgeleitet | Einzelprojekt, Obergrenze. Als „Teil von“, nicht als Ursache. |
| 24 | A3 → N7 | u | unbelegt | Stimmt, richtig markiert. |
| 25 | N8 → B2 | b | belegt | Stimmt (R1 Z. 278). Menge unbekannt. |
| 26 | E6 → F1 | u | unbelegt | Stimmt. Zusätzlich spricht ein Satz dagegen, den die Notiz nicht nennt: „Die eigentlichen Entsorgungskosten zahlt der Bauherr direkt an die Entsorger“ (BL 1B 1.8b, R3 Z. 340). |

**Zählung Prüfer:** belegt 5 (Nr. 16, 17, 19, 21, 25) · abgeleitet 14 (Nr. 1–7, 11, 12, 15, 18, 20, 22, 23) · unbelegt 7 (Nr. 8, 9, 10, 13, 14, 24, 26) · falsch 0. **Kennung des Analysten stimmt bei 20 von 26.** Zu hoch: Nr. 2 und 12 (b statt a), Nr. 8, 9, 10, 14 (a statt u). Von den sieben b-Pfeilen halten fünf; vier davon hängen an Knoten, die nach a) nicht als eigene Knoten kommen sollten (N3, N4, N6, N8).

Rechenprüfung: 26 Pfeile, 7 + 16 + 3 stimmt rechnerisch. „B2 bis zu 17 Eingänge“ stimmt rechnerisch (7 + 10). „17 Knoten mit Passiv 0“ stimmt (nachgezählt im Netz). F2 Aktiv wäre mit Nr. 6, 7 und 15 nicht 3, sondern 5 (Notiz Z. 83).

### c) Einwände gegen bestehende Pfeile (Notiz 2.3)

| Einwand | Berechtigt? | Beleg |
|---|---|---|
| F2 → W3 und E4 → W3 doppelt gezählt | **teilweise.** Die Zahlungsdauer steckt in beiden Pfeilen. E4 → W3 hat aber einen eigenen Teil: Rückläufer verschieben den Zahlungseingang um drei bis vier Wochen (R2 Z. 124). „Zwei Eingänge, nicht drei“ stimmt deshalb nicht; es sind drei Mechanismen (Bericht, Zahlungsziel, Rückläufer), einer ist doppelt belegt. Bereinigung: E4 → W3 nur Rückläufer, F2 → W3 nur Zahlungsdauer. Nebenbefund im Netz: Die 55–60 Tage stehen in CFO 1C 1.2 (R2 Z. 98), der Pfeil E4 → W3 zitiert CFO 2B 1.1 (Netz Z. 188). Und: Die rund 100.000 € erklärt die CFO allein mit dem Bericht (R2 Z. 127), nicht mit der Zahlungsdauer. |
| W1 → B4 ist Priorität statt Stundenmangel | **ja, als Präzisierung.** „Weil die Baustellen vorgehen“ (R3 Z. 138) beschreibt eine Reihenfolge. Art b bleibt. Aber: Der Folgesatz „Mehr freie Stunden ändern die Reihenfolge nicht von selbst“ (Notiz Z. 132) ist eine Annahme des Analysten und nicht so gekennzeichnet. BL nennt als Engpass „unser Schreibtisch“ (R3 Z. 193), das spricht für Kapazität. |
| D1 → D5 streichen | **ja.** Das Netz nennt die andere Ursache selbst (Netz Z. 165; R1 Z. 106, Z. 90). Streichen ist auch ohne F2 → D5 richtig. Folge: D1 Aktiv 3 → 2. |
| D4 → W1 ist Blockade statt Ursache | **zur Hälfte.** Dass fehlende Planung den Engpass verursacht, sagt niemand; das steht schon im Netz (Netz Z. 168). Nach der Definition des Netzes wäre der Pfeil dann u, nicht a. Die Ersatzdeutung „macht den Engpass unsichtbar“ sagt aber auch niemand; die CFO spricht nur von der Auftragsannahme (R2 Z. 226–231). Sie ist eine Annahme. |
| B8 → W2 eher u | **nein.** Es gibt eine Ausgangsaussage: Die Hälfte der Routinelast sind „rund 30.000 Euro im Jahr“ (R2 Z. 38). Der Schluss auf die Rendite ist Rechnung, also a. Er erklärt das Niveau, nicht den Rückgang, genau wie F1 → W2 und F2 → W2. Wer B8 → W2 auf u setzt, muss die beiden anderen gleich behandeln. „Hält W2 künstlich erreichbar“ ist kein Belegkriterium. |
| B3b → E1, B3b → E2: ein Teil gehört zu N5 | **nur für E1.** Für E1 steht die Einschränkung schon im Netz. Der Beleg von B3b → E2 ist wörtlich der eigene Fehler („wir haben selbst einen Parameter vergessen“, R3 Z. 182); davon wandert nichts zu N5. Dass die Nummerierung 1 bis 4 eine Rangfolge ist, sagt BL nicht. |
| E1 → B2: 10 % gelten für vier Dinge zusammen | **ja** (R3 Z. 383). Steht sinngemäß schon bei B3a → B2 (Netz Z. 147). |

### d) Stärkste Gegenposition und Minimalmenge

**Gegen die Erweiterung um 8 Knoten und 26 Pfeile spricht:**
1. **Kein Einfluss auf die Auswahl.** Nach der eigenen Einordnung des Analysten ist keiner der acht Vorschläge im Pilot erreichbar (Notiz Z. 208–215: sieben „nein“, N7 „teilweise“). Der Auftrag verlangt 2–3 Einsatzbereiche und einen PoC, kein vollständiges Unternehmensmodell.
2. **Nur 5 von 26 Pfeilen sind belegt.** Das Netz hat heute 41 b von 58 (71 %). Mit allen Vorschlägen wären es 46 von 84 (55 %). Das Netz wird größer und im Schnitt schwächer belegt. Die Warnbox sagt schon heute, dass kein Kreis belegt ist.
3. **Die Antworten der Iteration 2 und 3 fehlen.** Es gilt die neueste Information. Wer jetzt auf Basis der Iteration 1 umbaut, baut nach den Antworten wieder um. Für 21 a- und u-Pfeile reicht das Budget von 15 Fragen nicht.
4. **Folgekosten.** 39 Probleme und 58 Pfeile stehen in Befunden, Ketten, Aktiv/Passiv-Werten, in `CLAUDE.md`, [[Schwachstellen]], [[Ansatzpunkte W1]], Konzept B2 Version 3 und den Folien. Beide HTML-Fassungen sind schon heute veraltet (Netz Z. 13). Abgabe ist am 16.12.
5. **Die Zahl der Eingänge ist kein Gewicht.** „B2 hat 17 Eingänge“ entsteht zum Teil dadurch, dass Tätigkeiten aus dem Beleg von B2 (Angebot, Leistungsnachweis) als eigene Ursachen von B2 geführt werden. Das Netz warnt selbst: Reichweite misst die Lage, nicht die Stärke (Netz Z. 23).

**Für eine kleine Erweiterung spricht:** Zeitfresser Nr. 2 des GF (Angebote) fehlt im Netz; das findet ein Prüfer. N5 trennt eine externe Vorgabe von einem eigenen Fehler. D1 → D5 ist eine Annahme, der der Volltext widerspricht.

**Minimalmenge (Empfehlung an den Nutzer):**
- **1 neuer Knoten:** N5 (endgültige ID vergeben), mit N5 → E2 (b) und N5 → B2 (a).
- **3 weitere neue Pfeile:** F2 → D5 (a), C3 → B2 (a), E4 → B2 (a).
- **1 Pfeil streichen:** D1 → D5 (u).
- **Ohne neue Elemente:** B7 auf Angebote erweitern (N3); Belege ergänzen bei B2 (N4), B4 (N7, mit „Beispielprojekt, bis zu“), E2 und E5 (N1, N6); W1 → B4 Begründung „Priorisierung“; E4 → W3 und F2 → W3 trennen, Code berichtigen; „Blanco als Prüfer-Engpass“ in Kette 5 streichen oder als Annahme kennzeichnen.
- **Entscheidung nötig:** D4 → W1 von a auf u (folgt aus der eigenen Begründung des Netzes).
- **Ergebnis:** 40 Probleme, 62 Pfeile (42 b, 19 a, 1 u; mit D4 → W1 als u: 42 b, 18 a, 2 u).
- **Alles andere** bleibt als gekennzeichnete Hypothese in [[Einflüsse & Blockaden]] und geht nicht ins Netz, bis Antworten vorliegen.

### Typ-Prüfung
Nicht einschlägig. Teil 1 und 2 stufen keine Lösung als Agent, Workflow oder ohne KI ein und schlagen keine Lösung vor.

### Konsistenz
- **Regel „Interviewzahlen sind richtig und endgültig“:** Kurzfassung Nr. 4 (Notiz Z. 23) schreibt, die Brücke von freien Bürostunden zu mehr Aufträgen beschreibe „im Volltext niemand“. Das ist **falsch**. Die Frage GF 1C 1.1 lautet genau so, der GF antwortet „Ja, eindeutig“ und rechnet: ein Viertel der Bürozeit gespart ergibt mindestens einen PL und über 120.000 € Umsatz (R1 Z. 237); ebenso GF 1B 1.2a (R1 Z. 97). Die Notiz darf Bedingungen nennen (GF 1B 1.5b, CFO 1A 1.4), aber die Aussage nicht als fehlend darstellen. Betrifft auch Teil 4, Brücke 1 (zweiter Prüfer).
- Kurzfassung Nr. 2 und Gesamtfolge (Notiz Z. 21, 107): „Diesen Anteil kennt niemand“ ist zu stark. Teilzahlen gibt es: 24 von 150 h für Gutachten und Kataster im Beispielprojekt (R3 Z. 334), gut ein Arbeitstag je Standardbericht (R3 Z. 195), und der GF nennt die Berichte den „größten Hebel für die Kapazität“ (R1 Z. 289). Gemessen ist der Anteil nicht; unbekannt ist er nicht.
- Werte aus dem Beispielprojekt (BL 1B 1.1b) werden bei N1, N4 und N7 ohne den Zusatz „Beispielprojekt“ verwendet.
- Problem-IDs: N1–N8 sind Arbeits-IDs und stehen richtig nicht in `CLAUDE.md`. Bestehende IDs werden einheitlich verwendet.
- Tabelle 1.1, Spalte W2: N3 hat „a“, die übrigen Zulieferer von B2 „–“. Uneinheitlich.
- Abschnitt 2.4 heißt „Knoten ohne Eingang“, führt aber A6 (Passiv 1) und B4 (Passiv 2).

### Mängel nach Schwere

| # | Schwere | Mangel | Stelle | Zuständig |
|---|---|---|---|---|
| S1 | schwer | Sechs Kennungen zu hoch (Nr. 2, 12: b statt a; Nr. 8, 9, 10, 14: a statt u). Zählung 7/16/3 ist 5/14/7. | Notiz Z. 79, 85–87, 89, 91, 105 | Analyst |
| S2 | schwer | B1 → B4 widerspricht der eigenen Notiz (2.3 und Brücke 2) und würde Kette 1 und Kette 5 über einen unbelegten Pfeil verbinden. | Notiz Z. 85 gegen Z. 132, 273 | Analyst |
| S3 | schwer | N6: Zitatmontage ordnet „doch nicht“ dem Bauherrn zu. Im Volltext sagt es der billigste Entsorger. | Notiz Z. 40; R3 Z. 206 | Analyst |
| S4 | schwer | Kurzfassung Nr. 4 stellt eine vorhandene GF-Aussage mit Zahl als fehlend dar (Dozentenregel). | Notiz Z. 23; R1 Z. 237 | Analyst, Formulierung mit Projektmanager |
| S5 | schwer | Einzelwerte des Beispielprojekts als Regelfall (N1, N4, N7); bei N7 fällt „bis zu“ weg. | Notiz Z. 35, 38, 41 | Analyst |
| M1 | mittel | E5 → B2: zwei „Oder“-Fälle zu einer Kausalaussage verbunden. | Notiz Z. 79; R3 Z. 243 | Analyst |
| M2 | mittel | N2: „ungeplant“ gegen „planbare Grundauslastung“; Pfeil 14 stützt einen Pfeil, den 2.3 verwirft. | Notiz Z. 36, 91, 135 | Analyst |
| M3 | mittel | N3: „rund 400 Angebote ohne Auftrag“ ist eine unmarkierte Rechnung mit unbelegter Voraussetzung. | Notiz Z. 37 | Analyst |
| M4 | mittel | N4: „liegen beim PL“ und „zusätzlich“ unbelegt. | Notiz Z. 38 | Analyst |
| M5 | mittel | N1: Tabelle 1.1 „a“, Tabelle 2.1 „b“; zweite Begehung ist Feldzeit und steht schon in E5. | Notiz Z. 35, 89; Netz Z. 124 | Analyst |
| M6 | mittel | A2 → A6 und D5 → A6: „1,5–2 Jahre Gehalt“ und „Löhne steigen“ stehen in keinem Volltext. | Notiz Z. 86, 87 | Analyst |
| M7 | mittel | Uneinheitlicher Maßstab bei Doppelzählung (A3 → W1 abgelehnt, E3 → W1 vorgeschlagen). | Notiz Z. 88, 114 | Analyst |
| M8 | mittel | „Diesen Anteil kennt niemand“ zu stark; Zahl der Eingänge als Gewicht gelesen. | Notiz Z. 21, 107 | Analyst |
| L1 | leicht | N6: „gut die Hälfte Absagen“ ohne „bei gefährlichen Abfällen“. | Notiz Z. 40 | Analyst |
| L2 | leicht | 2.3: Nummerierung der vier Schleifenstellen als Rangfolge gelesen. | Notiz Z. 133 | Analyst |
| L3 | leicht | F2 Aktiv 2 → 3, mit allen drei Pfeilen 5; Überschrift 2.4; Spalte W2 in 1.1. | Notiz Z. 83, 139, 37 | Analyst |
| L4 | leicht | Im Netz: E4 → W3 zitiert die 55–60 Tage mit falschem Code; Kette 5 nennt „Blanco als Prüfer-Engpass“ ohne Beleg. | Netz Z. 188, 38 | Projektmanager entscheidet, Analyst ändert |

### Gegenpositionen

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| „Acht Probleme fehlen im Netz“ | Fünf der acht stehen schon in den Belegen bestehender Knoten (E5, E2, B5, B2, B4). Es fehlen nicht acht Probleme, sondern ein Knoten (N5) und eine Definitionserweiterung (B7). | Minimalmenge übernehmen, Rest als Beleg-Ergänzung. |
| „B2 hat bis zu 17 Eingänge, der Anteil je Ursache ist unbekannt“ | Der GF nennt die Berichte ausdrücklich den größten Hebel für die Kapazität (GF 2B 1.1), BL nennt Stunden je Phase (BL 1B 1.8b). Mehr Eingänge ändern die Rangfolge nicht. | Im Bericht die vorhandenen Teilzahlen nennen. Baseline nach Vorschlag der CFO (CFO 1C 1.3) liefert die Anteile. |
| N7 „Liegezeit vor der Freigabe im Normalbetrieb“ | Ein Wert aus einem Projekt mit 24 Wohnungen, als Obergrenze genannt. Für kleine Standardberichte aus Rahmenverträgen ist nichts belegt. | Antwort auf R3 3.1 abwarten (Anteil und Dauer der Prüfung bei Standardberichten). |
| A6 bekommt zwei neue Ursachen (A2, D5) | Beide sind Vermutungen; niemand wurde gefragt, warum die Personalkosten steigen. Das Netz würde eine Lücke mit Annahmen füllen und W2 scheinbar erreichbar machen. | Frage an die CFO (alte Fassung 1B R2 2.5) oder als Annahme in der Warnbox lassen. |
| N4 → W3 „zweite interne Ursache der Liquidität“ | Die CFO erklärt die 100.000 € allein mit dem Bericht (CFO 2B 1.1). Wessen Unterlagen bei der Schlussrechnung fehlen, sagt BL nicht; nach seiner eigenen Zusammenfassung liegt das meiste Warten außer Haus. | BL fragen, worauf die Schlussrechnung wartet. Bis dahin kein Pfeil. |

## Prüfung Einflüsse & Blockaden, Teil B (25.11.2026)

## Prüfung 2026-11-25 – `04 Probleme/Einflüsse & Blockaden.md` (Teil 3, Teil 4, „Was EB1 direkt betrifft“) und `02 Wissensbasis/Extern/Externe Einflüsse – Recherche 2026-11-25.md` (Stichprobe)

Keine Datei geändert, kein Commit. Geprüft gegen alle drei Volltexte der Iteration 1 (vollständig gelesen), dazu `Problemnetz.md`, `Ansatzpunkte W1.md`, `Leitplanken für KI-Agenten.md` und `Widersprüche & Datenlücken.md` per Grep.

**Gesamturteil: als Entscheidungsgrundlage mit Auflagen.** Die Zitate stimmen fast alle wörtlich. Die Mängel liegen in vier Deutungen, die alle gegen EB1 wirken und teils einer Volltextstelle widersprechen, die die Notiz nicht zitiert.

**Stichprobe:** 95 Prüfpunkte (16 Einordnungen, 36 Brückenaussagen, 32 Matrixzellen, 11 Recherche-Aussagen); die 13 Zitate aus d) sind in den Brückenaussagen enthalten.

| Bereich | geprüft | belegt / trägt | abgeleitet (teils als b geführt) | unbelegt | falsch |
|---|---|---|---|---|---|
| a) Einordnung 3.1 | 16 Knoten | 12 | 4 tragen eingeschränkt | 0 | 0 |
| b) Brücken 1–8 | 36 Aussagen | 25 | 5 | 3 | 3 |
| c) Matrix 4.3, Kennung b | 32 Zellen | 25 | 4 | 3 | 0 |
| g) Recherche, Abgleichtabelle u. a. | 11 Aussagen | 5 | 3 Deutungen ohne Kennzeichnung | 0 | 3 |

---

### a) Einordnung intern / extern / gemischt (3.1) – Urteil: trägt, vier Fälle eingeschränkt

Die Auszählung stimmt: 12 intern, 7 extern, 20 gemischt, zusammen 39; Pilot 7 ja, 6 teilweise, 26 nein (Z. 217–221, deckt sich mit Kurzfassung Z. 22).

| # | Knoten | Zeile | Urteil | Befund |
|---|---|---|---|---|
| 1 | B1 | 177 | trägt eingeschränkt | Intern mit externem Anteil ist richtig (GF 1A 1.1; BL 1A 1.3: zwei Labore könnten CSV liefern, „nie konsequent genutzt“). Aber „Daten aus bauAV nur lesend (CFO 2B 1.3a)“ glättet: Laut CFO 2B 1.3a gibt es heute nur die Schnittstelle zu mobiplan und den DATEV-Export, eine Anbindung ist „mit dem Hersteller“ zu klären. Lesezugriff ist also nicht gesichert. EB1 braucht ihn nicht (mobiplan exportiert nach Excel, BL 1C 1.1). Das sollte dort stehen. |
| 2 | B6 | 183 | trägt | BL 1B 1.6a belegt; GF 1A 1.2 erlaubt Fristüberwachung ausdrücklich. Merkblatt 4, S. 5 nicht geprüft (außerhalb meiner Quellen). |
| 3 | D5 | 198 | trägt eingeschränkt | „Extern“ ist eine Gewichtung. Preise sind extern festgeschrieben (GF 1B 1.2b), der Vertragsabschluss ist eine interne Entscheidung. F2 und B7 sind bei gleicher Logik „gemischt“. Uneinheitlich. |
| 4 | E4 | 202 | trägt eingeschränkt | Zahlungsdauer extern (CFO 1C 1.2). Bei Rückläufern sagt der Volltext nur „wegen Formalien“ (CFO 2B 1.1) und „wegen Kleinigkeiten“ (GF 1C 1.2). Wessen Fehler das ist, sagt niemand. E1 ist bei gleicher Struktur „gemischt“. |
| 5 | B3b | 180 | trägt eingeschränkt | „Pilot nein“ stützt sich darauf, dass der Laborauftrag über die bauAV läuft (BL 1B 1.1a, Schritt 5). Der Auftrag geht aber als PDF per Mail hinaus (BL 1B 1.1c). Ob eine Vorprüfung dieses PDF ein „Eingriff in die bauAV“ ist (GF 2B 1.4a), ist Deutung, nicht belegt. BL selbst hält den Fehler für vorprüfbar (BL 1A 1.4). |
| 6–16 | B3a, B10, C1, A1, E2, E3, B4, B8, B11, C5, A4 | 172–201 | tragen | Codes stimmen: BL 2B 1.4, CFO 1C 1.3, GF 1B 1.4a, BL 1B 1.1b, GF 1B 1.1b, CFO 2B 1.1, CFO 1A 1.2, BL 1B 1.4b, CFO 2B 1.3a, GF 1B 1.7a. |

Kleinere Punkte in 3.3:
- Z. 244 „Kleine Ersparnisse zählen nicht“ (GF 1A 1.4): **falsch**. Der GF unterscheidet dort, wessen Zeit gespart wird (Assistenz gegen Projektleiter), nicht groß gegen klein. Im selben Absatz steht „Jede Stunde bei meinen Projektleitern ist Gold wert“.
- Z. 245 „laufend höchstens 1.000 € pro Monat“: Das ist nur das Dach für Lizenzen und API (CFO 1C 1.1). Gesamt tragbar sind 20.000–30.000 € pro Jahr (CFO 1A 1.1, 2B 1.4).
- Z. 248: „17–18 Mitarbeiter“ steht nicht in GF 1B 1.8a, sondern in der Frage zu GF 1C 1.1.
- Z. 247 „Pilotleitung“ bei Blanco: abgeleitet aus „Herr Blanco plus ein, zwei Mitarbeiter“ (GF 2B 1.4a), wörtlich steht es nicht da.

### b) Brücken – Urteil: Brücke 1 und 7 mit schweren Mängeln, Brücke 6 überdehnt, Rest weitgehend belegt

**Brücke 1 (vollständig, Z. 260–269)**

| # | Aussage (kurz) | Code | Stufe | Befund | Vorschlag |
|---|---|---|---|---|---|
| 1 | GF nennt für sechs Wochen nur „fehlende Kapazität“ | GF 1C 1.3 | belegt | „an erster Stelle fehlende Kapazität“ | – |
| 2 | „Kapazität und Geschwindigkeit“ | GF 1B 1.3b | belegt | wörtlich | – |
| 3 | Brücke ist „b als Aussage, u als Größe“; Urteil „von niemandem belegt“ | GF 1B 1.2a | **falsch** | GF 1C 1.1 antwortet auf genau diese Frage: „Ja, eindeutig“, ein Viertel weniger Bürozeit ergebe „rechnerisch mindestens einen Projektleiter“ und „über 120.000 Euro zusätzlicher Umsatz“. Die Größe ist also genannt. Die Brücke zitiert GF 1C 1.1 nur für die Vor-Ort-Grenze. | Aussage und Größe als b führen (GF 1C 1.1). Offen ist nur die Messung (CFO 1A 1.4, GF 2B 1.2). Gilt auch für Kurzfassung Z. 23 und 4.4 Nr. 1 (Z. 367). |
| 4 | Feste Grenze vor Ort | GF 1C 1.1 | belegt | wörtlich | – |
| 5 | 60 von 150 h Fachbauleitung, 24 h Gutachten | BL 1B 1.8b | belegt | „Fachbauleitung und Begleitscheine: 60 Std.“ | – |
| 6 | 400 h auf neun PL = rund 44 h je PL, unter 1 h pro Woche | CFO 2B 1.5, GF 1B 1.8a | abgeleitet | Rechnung stimmt (44,4 h; 0,85 h pro Woche). Siehe e). | siehe e) |
| 7 | „Der GF sagt zu genau diesem Muster: zehn Minuten sparen …“ | GF 1A 1.4 | **falsch** | Die Aussage betrifft die Assistenz, nicht kleine Mengen bei Projektleitern. Der Zusatz „dort bezogen auf die Assistenz“ steht da, „genau diesem Muster“ kehrt den Sinn trotzdem um. | streichen |
| 8 | Kein Mechanismus, „niemand vergibt“ freie Stunden | CFO 2B 1.7, 1C 1.3 | abgeleitet, überdehnt | Laut CFO 2B 1.7 gibt es Montagsrunde, Excel-Liste laufender Projekte und Outlook-Kalender. Es fehlt ein Werkzeug, nicht jede Vergabe. „Keine Projektzeiten“ ist zu hart: Bei Stundenaufträgen werden sie sauber erfasst (CFO 1C 1.3). | abschwächen |
| 9 | Stunden können anders verbraucht werden | – | u, gekennzeichnet | in Ordnung | – |
| 10 | Wirkung erst nach einem Jahr sichtbar | GF 2B 1.2 | belegt | wörtlich | – |
| 11 | Kapazitätssicht nur, wenn Stunden in Aufträgen landen | CFO 1A 1.4 | belegt | wörtlich. Es fehlt: Die Kostensicht mit 60 €/h nennt die CFO im selben Punkt ohne diese Bedingung. | ergänzen |

**Brücke 6 (vollständig, Z. 302–307)**

| # | Aussage (kurz) | Code | Stufe | Befund |
|---|---|---|---|---|
| 1 | Verträge zur Verarbeitung durch Dritte prüfen | GF 2B 1.4b | belegt | wörtlich. Der GF sagt „bei **einzelnen** öffentlichen Auftraggebern“. |
| 2 | „oft eigene Vertraulichkeitsklauseln“ | CFO 2B 1.3b | belegt | Bezug im Volltext: Grundrisse und Befunde „teils von sicherheitsrelevanten Bundes- und Landesobjekten“. |
| 3 | Bundesobjekte komplett weg | BL 2B 1.5 | belegt | gilt für die Testfälle des PoC |
| 4 | 60 % Umsatz öffentliche Auftraggeber | GF 1B 1.1a | belegt | – |
| 5 | „fast alle Rahmenvertragsabrufe“ öffentlich | GF 1B 1.2b | belegt, verkürzt | Volltext: „öffentlichen Auftraggebern **und den landeseigenen Wohnungsbaugesellschaften**“ |
| 6 | EB1-Berichte liegen „überwiegend bei genau diesen Auftraggebern“ | GF 2B 1.1, BL 2B 1.5 | abgeleitet, überdehnt | Dass Standardberichte überwiegend von öffentlichen Auftraggebern kommen, trägt als a. „Genau diese“ trägt nicht: Belegt sind Klauseln bei „einzelnen“ Auftraggebern und bei sicherheitsrelevanten Objekten. Standardberichte sind „Wohnungen und Treppenhäuser“ (BL 2B 1.5). Der GF nennt außerdem die Bedingung, unter der es geht: AVV und EU-Server, „schon wegen unserer öffentlichen Auftraggeber“ (GF 2B 1.4a). |
| 7 | „Die Go-Schwelle von 400 PL-Stunden bezieht sich auf alle Berichte“ | CFO 2B 1.5 | unbelegt | Die CFO sagt „hochgerechnet“ aus dem Pilotprozess. „Alle Berichte“ steht nicht da. |

**Stichproben Brücke 2, 3, 4, 5, 7, 8**

| # | Zeile | Aussage (kurz) | Code | Stufe | Befund |
|---|---|---|---|---|---|
| 1 | 272–276 | Rechnung hängt am Bericht; 2–3 Wochen Liegezeit; 55–60 Tage; jede zehnte B2G-Rechnung zurück | CFO 2B 1.1, BL 1B 1.1b, CFO 1C 1.2 | belegt (4 Aussagen) | Codes stimmen |
| 2 | 281–282 | Vier-Augen-Prinzip; „nachrechnen“; „Prüfen muss deutlich schneller gehen“ | BL 1A 1.5 | belegt (3) | wörtlich |
| 3 | 283 | 30-%-Kriterium gilt für Schreiben plus Prüfen, als **b** | CFO 1A 1.4 | abgeleitet | Die 30 % stehen in CFO 2B 1.5, die Prüfzeit in CFO 1A 1.4. Die Verbindung ist ein zulässiger Schluss. Code 2B 1.5 fehlt. |
| 4 | 284, 319, 385 | Entwurf verlagert Arbeit vom PL zu den Prüfern, „also zum Teil die Skeptiker“ | BL 2B 1.4, GF 1B 1.7b | **unbelegt** | Der Volltext sagt das Gegenteil für die erste Prüfung: „Der Projektleiter prüft und gibt frei, das Vier-Augen-Prinzip mit mir bleibt“ (BL 1A 1.5); ebenso GF 1A 1.1 und GF 2B 1.5. Die Zweitprüfung bleibt, wie sie ist. In Brücke 3 als a gekennzeichnet, in EB1 Nr. 4 (Z. 385) als Tatsache. `Ansatzpunkte W1.md` Z. 223 rechnet nur zusätzlichen Prüfaufwand. |
| 5 | 289–291 | Laborauftrag Schritt 5, Entsorgung Schritt 8; „erst, wenn der Entsorger danach fragt“ | BL 1B 1.1a, 1A 1.4 | belegt (2) | – |
| 6 | 295–296 | Pilotrahmen; gut 12.000 € über sechs Monate; Anonymisierung durch BL | GF 2B 1.4a, CFO 1A 1.1, BL 2B 1.5 | belegt (3) | Die CFO rechnet mit einem PL, der GF mit „je Beteiligtem“ bei zwei bis drei Personen. |
| 7 | 297 | „Parallelbetrieb heißt: Berichte werden weiter auf dem alten Weg geschrieben“ | GF 2B 1.4a | **unbelegt** | Der GF definiert: „Parallelbetrieb: Nichts geht ungeprüft an Kunden oder Behörden.“ So steht es auch in den Leitplanken (Z. 66). Die Folge „W1 wird im Pilot größer“ trägt nur über den Tag pro Woche. Betrifft auch Z. 277 und Z. 389. |
| 8 | 310–311 | Keine Empfehlung ohne Baseline; keine Minuten, keine Nacharbeitsquote | CFO 2B 1.2, 1C 1.3 | belegt (2) | – |
| 9 | 311 | „Die Stundenangaben stammen aus Schätzungen“ | GF 1C 1.1, BL 1B 1.2 | relativiert | siehe e) |
| 10 | 313, 382 | 20–30 Vorgänge gegen 15–20 Testfälle, „passen knapp nicht zusammen“ | CFO 1A 1.4, BL 2B 1.5 | **falsch** | BL sagt in derselben Antwort: „Damit kämen wir auf die 20 bis 30 Vorgänge, die Frau von Alexingen für die Messung haben möchte.“ Die Notiz lässt den Satz weg. Zusätzlich verwechselt sie Baseline (vier Wochen Zeitaufschreibung, CFO 2B 1.2) mit Testfällen. Haltbar wäre als a: Nur 15–20 der Fälle sind Standardberichte, die CFO will 20–30 „im gewählten Prozess“. |
| 11 | 317–320 | Skepsis, Zustimmung, „dass keiner mehr nachdenkt“, GF bremst selbst | GF 1B 1.7b, 2B 1.4b, 1B 1.7a | belegt (4) | „Zustimmen“ bezieht sich auf die spätere Einführung, nicht auf den Pilot. |
| 12 | 321 | „aufräumen“ | BL 1A 1.3 | belegt | Der Satz meint Datenformate. Die Folge „PL müssen Arbeitsweise angleichen“ ist a und so gekennzeichnet. |

### c) Blockade-Matrix 4.3 – Urteil: 25 von 32 Zellen belegt

Belegt sind unter anderem B1 × Prüfung (BL 1A 1.5), B1 × Vor-Ort (GF 1C 1.1), B1 und B3a × Nachweis (CFO 2B 1.2), B3b × externe Regel (BL 1B 1.1d), B5 × externe Wartezeit (BL 2B 1.1), B6 × externe Wartezeit (GF 1B 1.1b), B7 × Vor-Ort (GF 1B 1.2c), B8 × Leitplanke (CFO 2B 1.3a), E1 × Prüfung (GF 2B 1.3).

| Zelle | Kennung | Stufe | Befund |
|---|---|---|---|
| B1 × Ein Projekt zur Zeit (und die Spalte insgesamt) | R b | abgeleitet | Die Regel ist belegt (GF 1B 1.6a). Dass sie den einen gewählten Ansatz blockiert, sagt niemand; sie sperrt nur ein zweites Projekt. B4, B7, B8 sind in der Spalte leer, ohne Grund. |
| B3b × Leitplanke | R b | abgeleitet | siehe a) Nr. 5 |
| C3 × Vor-Ort | X b | abgeleitet | In 4.2 steht dazu kein Code. |
| B4 × Leitplanke | R b | abgeleitet | 4.2 nennt für B4 nur Z und X. |
| B5 × Umwandlung in Aufträge | N b | unbelegt | Der Beleg (GF 1C 1.2) betrifft die Pauschale, nicht die Umwandlung. GF 2B 1.1 sieht den Nutzen bei der Marge. |
| C1 × Umwandlung | N b | unbelegt | Z. 337 zitiert GF 2B 1.8 „nervt“ für die Zeitaufschreibung. Der GF meint dort die „Zeiterfassung für die Verwaltungswut des Staates“ und sagt, sie gehe „mit der App aber wenigstens schnell“. Anderer Gegenstand. |
| B8 × externe Regel | X b | unbelegt | Kein Code in 4.2. |

Lesehilfe Z. 363: **falsch gegen die eigene Matrix.** Die Spalte „Nachweis“ hat 2 b, 4 a, 6 leere Zellen, „Umwandlung“ 4 b und 3 a. „Bei fast jedem Ansatzpunkt belegt“ gilt nur für „Ein Projekt zur Zeit“, und dort nur für die Regel. 4.2 und 4.3 weichen bei B1, B4, B5, B6 und B8 in den Blockadearten voneinander ab.

### d) Zitate – Urteil: Wortlaut und Codes stimmen, zwei Kontextfehler

| Zitat | Code | Stufe | Befund |
|---|---|---|---|
| „Wenn ich jeden Wert nachrechnen muss …“ / „Prüfen muss deutlich schneller gehen …“ | BL 1A 1.5 | belegt | wörtlich |
| „dass keiner mehr nachdenkt“ | GF 1B 1.7a | belegt | wörtlich, unter „Bedenken“ |
| größter Hebel Standardberichte | GF 2B 1.1 | belegt | – |
| „erst nach einem Jahr“, Pilotmaße | GF 2B 1.2 | belegt | – |
| nie autonom | GF 2B 1.3 | belegt | – |
| drei Monate, ein Tag pro Woche, bauAV | GF 2B 1.4a | belegt | – |
| Parallelbetrieb | GF 2B 1.4a | Wort belegt, Deutung unbelegt | siehe b) Nr. 7 |
| Vier-Augen, halb gepflegte Word-Datei | BL 2B 1.4 | belegt | – |
| 15–20 Testfälle, Bundesobjekte | BL 2B 1.5 | belegt, sinnentstellend verkürzt | siehe b) Nr. 10 |
| 12.000 €, sechs Monate | CFO 1A 1.1 | belegt | – |
| 20–30 Vorgänge, Prüf- und Korrekturzeit | CFO 1A 1.4 | belegt | – |
| Vertraulichkeitsklauseln, AVV, EU-Server | CFO 2B 1.3b | belegt | – |
| Fallzahlen ja, Minuten nein; Zeitaufschreibung | CFO 1C 1.3 | belegt | „keine Projektzeiten“ (Z. 265) ist verkürzt |

### e) Überschläge des Analysten – Urteil: Rechnung richtig, Rahmung einseitig, Interviewzahlen zweimal relativiert

- **44 h je PL (Z. 264):** 400 ÷ 9 = 44,4, richtig. An der Stelle steht „Rechnung des Analysten, a“; die Annahme der Gleichverteilung steht erst in Z. 419. Der Überschlag nimmt die **Mindestschwelle** der CFO als erwartete Wirkung. Die Zahl des GF fehlt daneben: ein Viertel von 40–50 % Bürozeit entspricht „mindestens einem Projektleiter“ (GF 1C 1.1). Die CFO hält schon 160 abrechenbare PL-Stunden für „machbar“ und kostendeckend (CFO 1C 1.1).
- **167 Berichte (Z. 312):** 8 h × 30 % = 2,4 h; 400 ÷ 2,4 = 166,7, richtig, deckt sich mit `Ansatzpunkte W1.md` Z. 17. Als Annahme gekennzeichnet. Zwei Einwände:
  - Die 8 h sind keine Annahme, sondern Interviewzahl: „gut einen Arbeitstag“ (BL 1B 1.2), „heute einen Arbeitstag“ (GF 2B 1.2).
  - Es fehlt der Rahmen: weit über 500 Abrufe pro Jahr (GF 1B 1.2b, BL 1B 1.8a) und das Ziel des GF „danach einen halben“ Tag (GF 2B 1.2). Bei 4 h Ersparnis wären es 100 Berichte (meine Rechnung). Ohne den Rahmen wirkt 167 wie eine hohe Hürde.
- **Relativierung von Interviewzahlen, zu beanstanden:**
  - Z. 311 nennt die Stundenangaben „Schätzungen“. Nach Vorgabe des Dozenten gelten 40–50 % und ein Arbeitstag als richtig und endgültig. Belegt ist nur, dass es keine gemessene Baseline gibt (CFO 2B 1.2). Das ist eine Lücke im Nachweis, kein Zweifel an der Zahl.
  - Z. 261 „u als Größe“ setzt sich über die 120.000 € und das Viertel aus GF 1C 1.1 hinweg.

### f) Stärkste Gegenposition gegen EB1 – Urteil: hält als Auflage, nicht als Argument gegen EB1

Das stärkste Argument der Notiz ist Brücke 1 zusammen mit Brücke 7: Gesparte Bürostunden werden nicht von selbst zu Aufträgen, und ohne Baseline gibt die CFO nichts frei.

Als Argument gegen EB1 hält es aus vier Gründen nicht:
- **Es unterscheidet nicht.** Es trifft jeden Ansatzpunkt gleich, das sagt die Notiz selbst (Z. 363).
- **Der Auftraggeber verlangt den W1-Nachweis im Pilot nicht.** Der GF nennt eigene Pilotmaße: Stunden pro Vorgang, Durchlaufzeit, Korrekturschleifen (GF 2B 1.2). Die CFO nennt 30 % und 400 h (CFO 2B 1.5).
- **Der GF behauptet und beziffert die Brücke** (GF 1C 1.1) und setzt Schadstoffberichte auf Rang 1 (GF 2B 1.1).
- **Die Baseline ist schon geplant.** Die CFO sieht vier Wochen Zeitaufschreibung selbst vor (CFO 2B 1.2, 1C 1.3).

Was hält und EB1-spezifisch ist: Die Prüfzeit kann die Ersparnis aufzehren (BL 1A 1.5, CFO 1A 1.4). Das ist im PoC messbar und gehört in die Erfolgskriterien.

### g) Recherche-Notiz – Urteil: Quellenlage sauber, Abgleichtabelle mit Auflagen

- **Quellen:** durchweg Gesetze, Behörden, amtliche Statistik, als Stufe A gekennzeichnet; „gelesen“ und „Suchauszug“ sind getrennt. Zwei Einschränkungen: Die BA-Engpassanalyse wurde über eine Kopie auf einer Drittseite gelesen (Z. 95, offengelegt). Zwei Suchauszüge tragen „A, ungeprüft“ (Z. 63–64); ungelesene Quellen sollten keine Stufe tragen.
- **Deutungen ohne Kennzeichnung:**
  - Z. 112: „Das zeigt, wie schnell eine Regeländerung den Markt verengt.“
  - Z. 150: „Die Fehler sind vor der Einreichung prüfbar.“ Das ist zugleich ein Lösungshinweis. „Gestützt“ ist zu stark: Die fünf Fehlerquellen der SBB sind Antragsformalien, BL nennt überwiegend inhaltliche Gründe (BL 1B 1.6a). Nur ein Punkt überschneidet sich.
  - Z. 151: „Das Büro kann sich auf eine Rechtspflicht des Kunden berufen.“ Die Notiz stellt in Z. 56 selbst fest, dass § 5a nur vorliegende Informationen betrifft.
- **Interviewzahlen unzulässig in Frage gestellt:**
  - **Fachkräftemangel (Z. 154):** Die Paraphrase „Projektleiterstelle seit 6 Monaten unbesetzt“ ist falsch. Der GF sagt, eine Besetzung dauere „gern ein halbes Jahr oder länger“ (GF 1B 1.4a). „Nur teilweise gestützt“ ist unzulässig: Die Statistik weist die Nische nicht aus, kann die Aussage also weder stützen noch schwächen. Der GF sagt selbst, es fehle der Ausbildungsberuf. Richtig wäre „extern nicht prüfbar, Interviewaussage gilt“.
  - **E-Rechnung (Z. 152):** „Teilweise in Frage gestellt“ trifft eine Behauptung, die niemand macht. Im Volltext steht nur, dass öffentliche Auftraggeber eine E-Rechnung über ihre Portale bekommen (CFO 1C 1.2) und Rechnungen „wegen Formalien“ zurückkommen (CFO 2B 1.1). Eine gesetzliche Pflicht behauptet niemand.
  - **55–60 Tage (Z. 153):** Der Code ist falsch, die Zahl steht in CFO 1C 1.2, nicht 2B 1.1. „Rechtslage steht gegen die Praxis“ ist eine Deutung, die die Zahl als auffällig hinstellt. Der Folgesatz schränkt ein. Besser: „ergänzt: gesetzlicher Rahmen 30 bis 60 Tage“.
  - **50 % Absagen (Z. 155):** „Quote nicht belegt“ sollte „extern nicht prüfbar“ heißen.
- **Codes:** Z. 143 („Interview-Codes bitte im Volltext nachschlagen“) verstößt gegen die Vault-Regel. Der einzige genannte Code ist falsch.
- **VO (EU) 2026/1744 (Z. 129–130): nicht prüfbar.** Drei Abrufe ohne Ergebnis: Firecrawl-Suche und -Abruf scheiterten an erschöpftem Tageskontingent, WebFetch auf die EUR-Lex-Adresse lieferte eine leere Seite. Der Inhalt (Hochrisiko-Pflichten ab 02.12.2027 und 02.08.2028, geänderter Art. 4) entspricht nach meinem Wissensstand dem Kommissionsvorschlag „Digitaler Omnibus KI“ vom November 2025. Nummer, Datum und Endfassung von Art. 4 kann ich nicht bestätigen (Annahme, Wissensstand Juni 2026). Die Notiz weist selbst „Auszug gelesen“ aus. Vor Verwendung im Bericht im Amtsblatt gegenlesen.

### Typ-Prüfung
Die Notiz stuft nichts als Agent oder Workflow ein. C1 „ohne KI“ (Z. 189) ist richtig. Kein Fall, in dem ein Workflow als Agent verkauft wird.

### Konsistenz
- Problem-IDs und Zählung 39: stimmen mit CLAUDE.md und Problemnetz.
- Pilot-Laufzeit drei gegen sechs Monate (Z. 300, 389): deckt sich mit Widerspruch #2 (`Widersprüche & Datenlücken.md` Z. 22, 33).
- 167 Berichte: deckt sich mit `Ansatzpunkte W1.md` Z. 17.
- Parallelbetrieb: weicht von den Leitplanken Z. 66 ab.
- „Verlagerung zu den Prüfern“: steht ähnlich als Einwand in `Ansatzpunkte W1.md` Z. 211, dort aber aufgelöst (Z. 223: nur zusätzlicher Prüfaufwand zählt). Die Notiz fällt dahinter zurück.
- EB1 Nr. 7 (Z. 388): Überschrift „Der Weg zu W3 ist kürzer als gedacht“ widerspricht dem eigenen Inhalt (mehr Stationen, kleinerer Hebel).
- Regel „neueste Information gilt“: kein Verstoß gefunden, alles stammt aus Iteration 1.

### Gegenpositionen

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| Brücke 1: Bürostunden werden nicht zu Aufträgen | Der GF sagt „Ja, eindeutig“ und beziffert (GF 1C 1.1). Die Notiz ersetzt eine Interviewzahl durch eigenen Zweifel. | Brücke als b mit Größe führen. Offen nur: Messung nach einem Jahr (GF 2B 1.2). Frage 1 der Notiz (Z. 397) stellen. |
| Brücke 7: Baseline und Testfälle reichen nicht | BL sagt selbst, man komme auf 20–30 Vorgänge (BL 2B 1.5). Die CFO plant die Zeitaufschreibung selbst (CFO 2B 1.2). | Als a umformulieren: Wie viele der 20–30 sind Standardberichte? Reihenfolge Baseline vor Pilot ins PoC-Konzept. |
| Brücke 6: Datenschutzklauseln kürzen die Zielmenge | „Einzelne“ Auftraggeber, sicherheitsrelevante Objekte. Standardberichte sind Wohnungen und Treppenhäuser. AVV und EU-Server sind die genannte Bedingung (GF 2B 1.4a). | Frage 5 der Notiz (Z. 401) stellen. Bis dahin als u für die Größe führen, ohne „genau diese“. |
| EB1 Nr. 4: Arbeit wandert zu Blanco und den Skeptikern | Der PL prüft seinen Entwurf selbst (BL 1A 1.5, GF 2B 1.5). Die Zweitprüfung ist unverändert. | Im PoC Prüfzeit des PL und Zweitprüfzeit getrennt messen (DF2). |
| Brücke 3: Prüfzeit frisst die Ersparnis | Trifft zu und ist der einzige EB1-spezifische Einwand. BL nennt die Bedingungen selbst (Quelle je Wert, Ampel). | Im PoC messen. Kriterium: Schreiben plus Prüfen mindestens 30 % kürzer (CFO 2B 1.5, 1A 1.4). |

### Mängel nach Schwere

**Schwer**
1. `Einflüsse & Blockaden.md` Z. 261, 269 (auch Z. 23, 367): Brücke 1 als „u als Größe“ und „von niemandem belegt“, obwohl GF 1C 1.1 sie bejaht und beziffert. Die Stelle wird selektiv zitiert. – **Analyst**
2. Z. 313 und 382: „Mengen passen knapp nicht zusammen“ gegen den Wortlaut von BL 2B 1.5; Baseline und Testfälle verwechselt. – **Analyst**
3. Z. 284, 319, 385: „Entwurf verlagert Arbeit zu den Prüfern/Skeptikern“ ohne Beleg und gegen BL 1A 1.5; in EB1 Nr. 4 als Tatsache. – **Analyst**

**Mittel**
4. Z. 264 und 244: GF 1A 1.4 („zehn Minuten“, Assistenz) als Aussage über kleine Ersparnisse umgedeutet. – Analyst
5. Z. 297 (auch 277, 389): eigene Definition von „Parallelbetrieb“ mit Code GF 2B 1.4a. – Analyst
6. Z. 305–307: Brücke 6 überdehnt („genau diese“, „alle Berichte“); landeseigene Wohnungsbaugesellschaften weggelassen. – Analyst
7. Z. 311: Interviewzahlen als „Schätzungen“ relativiert. Z. 264 und 312: Überschläge ohne Vergleichszahlen (GF 1C 1.1, CFO 1C 1.1, über 500 Abrufe). – Analyst
8. Z. 363: Lesehilfe widerspricht der Matrix. Z. 337: GF 2B 1.8 falsch bezogen. Drei b-Zellen ohne Beleg, vier a als b. 4.2 und 4.3 weichen ab. – Analyst
9. Recherche Z. 152–154: E-Rechnung und Fachkräftemangel unzulässig in Frage gestellt, falsche Paraphrase von GF 1B 1.4a, falscher Code bei 55–60 Tagen. Z. 143: Codes fehlen. – **Recherche**
10. Recherche Z. 129–130: VO (EU) 2026/1744 nicht prüfbar, vor Verwendung gegenlesen. – Recherche; Entscheidung über Verwendung: **Projektmanager**

**Leicht**
11. Z. 283: a als b, Code CFO 2B 1.5 fehlt. Z. 245: 1.000 € pro Monat ist nur Lizenz und API. Z. 248: falscher Code für 17–18 Mitarbeiter. Z. 265: „keine Projektzeiten“ verkürzt. – Analyst
12. Z. 177, 180, 198, 202: Einordnung von B1, B3b, D5, E4 nachschärfen; D5 und E4 uneinheitlich zu F2 und E1. – Analyst
13. Z. 388: Überschrift „kürzer als gedacht“ missverständlich. – Analyst
14. Recherche Z. 112, 150, 151: Deutungen ohne Kennzeichnung. Z. 63–64: Stufe A für ungelesene Quellen. – Recherche

### Rückmeldung an den Projektmanager
- **Die drei schwersten Mängel:** Nr. 1 bis 3 oben. Alle drei schwächen EB1 stärker, als der Volltext es hergibt.
- **Vor TP 1 zu entkräften:** Brücke 1 (Frage an den GF, was die sechs Wochen begrenzt), Brücke 6 (Zahl der Verträge mit Drittverarbeitungsverbot) und die Prüfzeit je Standardbericht (DF2). Fragerunde 3 ist laut Notiz voll (Z. 393). Du musst entscheiden, ob eine dieser Fragen eine andere verdrängt oder ob sie als Annahme im Bericht bleibt.
- **Nachbessern:** Analyst (Mängel 1–8, 11–13), Recherche (9, 10, 14). Beim Projektmanager liegen die Entscheidung zu 2026/1744, die Fragenpriorität und der Abgleich mit dem Bericht des zweiten Prüfers. Meine Mängel 1, 4 und 7 berühren die Kurzfassung Z. 23, die zu dessen Teil gehört.
- **Nicht geprüft:** Teil 1 und 2, die Merkblatt-Seitenangaben (Merkblatt 2 und 4), die externen Quellen der Recherche-Notiz im Wortlaut.

Dateien:
- `C:\Users\zaole\Documents\Shadinsky\04 Probleme\Einflüsse & Blockaden.md`
- `C:\Users\zaole\Documents\Shadinsky\02 Wissensbasis\Extern\Externe Einflüsse – Recherche 2026-11-25.md`
- `C:\Users\zaole\Documents\Shadinsky\03 Interviews\Iteration 1\Volltext\` (drei Dateien)

## Prüfung Problemnetz V2 (25.11.2026)

**Prüfgegenstand:** `04 Probleme/Problemnetz V2.md` (status: entwurf) gegen `04 Probleme/Problemnetz.md` (Stand 24.11., unverändert), gegen die Minimalmenge aus „Prüfung Einflüsse & Blockaden, Teil A“, Abschnitt d, und gegen die drei Volltexte der Iteration 1. Verglichen mit `git diff --no-index`; Zählung per Skript aus der Pfeilliste. Zeilenangaben: „V2 Z.“ = Problemnetz V2, „R1/R2/R3 Z.“ = Volltext Schadinsky / von Alexingen / Blanco.

**Stichprobe:** 5 von 5 neuen Pfeilen, 1 von 1 neuem Knoten, alle 16 weiteren neuen oder geänderten Zitate und Zahlen (22 von 22 Aussagen), dazu alle 62 Pfeile und 40 Knoten für die Zählung. Nicht erneut geprüft: der Inhalt der 52 unveränderten Pfeile (Prüfungen 08.11. und 24.11.).

**Gesamturteil: V2 kann das alte Netz ablösen, mit Auflagen.** Zählung, neue Pfeile, E7 und alle neuen Zitate stimmen. Kein Zitat ist falsch, keine Kennung zu hoch. Die Auflagen betreffen zwei Formulierungen, die über den Volltext hinausgehen oder ihm widersprechen, den Knotentext von E4 und die Stellen, die Interviewzahlen relativieren (zum größten Teil aus dem alten Netz geerbt).

### a) Genau die Minimalmenge?

**Urteil: Ja im Bestand (Knoten, Pfeile, Streichung, Zählung). Im Text geht V2 an acht Stellen darüber hinaus; sechs davon sind belegt oder reine Folgerechnung, zwei sind Mängel (M2, M3). Zwei Kleinigkeiten fehlen.**

| Punkt der Minimalmenge | In V2 | Stelle |
|---|---|---|
| Knoten N5 mit endgültiger ID, N5 → E2 (b), N5 → B2 (a) | ja, als E7 | V2 Z. 144, 196, 168 |
| F2 → D5 (a), C3 → B2 (a), E4 → B2 (a) | ja | V2 Z. 186, 171, 212 |
| D1 → D5 (u) streichen | ja, D1 Aktiv 3 → 2 | V2 Z. 186, 128 |
| B7 auf Angebote erweitern | ja im Knoten; **Pfeil B7 → B2 nicht nachgezogen** (L1) | V2 Z. 108, 169 |
| Belege B2, B4, E2, E5 | ja | V2 Z. 102, 105, 139, 142 |
| W1 → B4 „Priorisierung“ | ja, mit Zusatz (M2) | V2 Z. 208 |
| E4 → W3 / F2 → W3 trennen, Code berichtigen | ja in den Pfeilen; **Knoten E4 nicht nachgezogen** (M1) | V2 Z. 210, 213, 141 |
| Kette 5 „Blanco als Prüfer-Engpass“ | gestrichen | V2 Z. 54 |
| D4 → W1 als Entscheidung | offen gekennzeichnet, Art a | V2 Z. 25, 75, 189 |
| 40 / 62 / 42-19-1 | ja | V2 Z. 31 |

**Fehlt:**
- Teil A, N4: „Wartezeit der Schlussrechnung als Datenlücke“. V2 Z. 272 nennt drei offene Punkte, diesen nicht.
- B7 → B2 (V2 Z. 169) begründet weiter nur mit „2–3 Tage je Ausschreibung“ (GF 1B 1.2c). Der Beleg für den neuen Teil „Angebote“ (GF 1C 1.2, R1 Z. 250) steht nur im Knoten.

**Geht darüber hinaus:**

| # | Zusatz | Stelle | Stufe | Befund |
|---|---|---|---|---|
| 1 | Vergabedauer Bezirksamt „gern zwei bis drei Wochen“ bei E2 | V2 Z. 139 | belegt | BL 2B 1.1, R3 Z. 411. **Kein Zusatz:** Teil A, N6 verlangt genau das („in E2 aufnehmen (Vergabedauer, Rückzieher des Entsorgers)“). Hinweis: R3 Z. 411 steht im Beispiel „für ein Bezirksamt“ (R3 Z. 401); der Halbsatz „bei öffentlichen Auftraggebern“ ist allgemein formuliert. |
| 2 | Warnbox „Die Zahl der Eingänge ist kein Gewicht“ | V2 Z. 74 | abgeleitet | Stammt aus Teil A d), Punkt 5. Zahlen nachgezählt: B2 zehn Eingänge, F1 acht, drei neue alle a. Stimmt. |
| 3 | GF 2B 1.8 als Stütze für C3 → B2 | V2 Z. 171 | belegt | „Vorschriften-Recherche: Jeder sucht für sich, das Wissen bleibt in einzelnen Köpfen“ (R1 Z. 405), Antwort auf die Frage nach Tätigkeiten im Büro (R1 Z. 392). Stammt aus Teil A b) Nr. 1. |
| 4 | Nebenweg W1 → C3 → B2 → W1 bei R2, Nebenweg in Kette 2 | V2 Z. 51, 60, 67 | abgeleitet | Folgt rechnerisch aus C3 → B2. Kennungen a / a / b stimmen mit der Pfeilliste überein. Einziger neuer Kreis im Netz (E7, E4 und F2 haben keinen Eingang). Einwand: Der kurze Weg läuft nicht über A3 und A2, ist also ein eigener Kreis; V2 führt ihn unter R2 und zählt weiter „3 Teufelskreise“ (L3). |
| 5 | „Externer Einstieg E7 →b E2“ in Kette 4, Satz im Belegstatus | V2 Z. 53, 56 | belegt | Folgerechnung, stimmt. Vom Analysten nicht als Zusatz genannt. |
| 6 | B4 → W3: „Die CFO erklärt den Betrag allein mit diesem Mechanismus“; F2 → W3: „bei B2B rund 30“ | V2 Z. 209, 213 | belegt | R2 Z. 127 („dadurch“), R2 Z. 98. Stammt aus Teil A c). |
| 7 | W1 → B4: „BL beschreibt eine Reihenfolge, **keinen Stundenmangel**“ | V2 Z. 208 | unbelegt (zweiter Halbsatz) | Siehe M2. |
| 8 | B4: „Auch die 2–3 Wochen nennt BL für das Beispielprojekt“, „Für den Regelfall gibt es keinen Wert“ | V2 Z. 105 | erster Satz belegt, zweiter zu stark | Siehe M3. |

### b) Fünf neue Pfeile und Knoten E7

| # | Element | Code | Kennung V2 | Stufe Prüfer | Befund |
|---|---|---|---|---|---|
| 1 | Knoten E7 | BL 1B 1.1d, BL 2B 1.1 | – | belegt | Beide Zitate wörtlich (R3 Z. 176, Z. 409). Getrennt vom eigenen Fehler genannt (R3 Z. 182). Marker GF –, CFO – stimmen: Das Wort „Parameter“ kommt in R1 und R2 nicht vor. Schwere „offen“ ist folgerichtig, weil niemand eine Häufigkeit nennt. Aktiv 2, Passiv 0 stimmt. |
| 2 | E7 → E2 | BL 2B 1.1, BL 1B 1.1d | b | belegt | „Schleife Nummer eins … Nachanalyse, wieder ein bis zwei Wochen“ (R3 Z. 409); „locker zwei bis drei Wochen“ (R3 Z. 184). Beide Dauern genannt, wie in Teil A verlangt. |
| 3 | E7 → B2 | BL 1C 1.3, BL 2B 1.1 | a | abgeleitet | Eine Stunde Organisation je Nachanalyse (R3 Z. 383). Die Doppelnutzung des Belegs mit B3b → B2 ist offengelegt. |
| 4 | F2 → D5 | GF 1B 1.2b | a | abgeleitet | Beide Zitate wörtlich (R1 Z. 104, Z. 106). Der Schluss ist als Schluss gekennzeichnet. Einschränkung, in V2 nicht genannt: Der GF nennt neben „öffentlichen Auftraggebern“ die „landeseigenen Wohnungsbaugesellschaften“; ob die zu B2G (F2) zählen, sagt er nicht. |
| 5 | C3 → B2 | GF 1C 1.2, GF 2B 1.8, BL 1B 1.2 | a | abgeleitet | R1 Z. 258, Z. 405; R3 Z. 195. Die Kennung a ist richtig, weil niemand die fehlende Wissensbasis als Grund nennt. |
| 6 | E4 → B2 | GF 1C 1.2 | a | abgeleitet | „Formalien bei öffentlichen Auftraggebern: … Angebote werden im Mini-Detail diskutiert“ (R1 Z. 256). Die Frage betrifft „Ihr Team“ (R1 Z. 244), nicht ausdrücklich die PL; a ist richtig. |

**Urteil b): 6 von 6 Elementen stimmen in Begründung, Code und Kennung.** belegt 2, abgeleitet 4, unbelegt 0, falsch 0.

Weitere geprüfte neue Zitate und Zahlen (16), alle **belegt**: CFO 1A 1.2 „viel Zeit mit Angeboten, Leistungsnachweisen …“ (R2 Z. 38); CFO 1C 1.2 Schritt 4 (R2 Z. 94); GF 1C 1.2 „Rund 1.000 Aufträge …“ (R1 Z. 250); CFO 2B 1.2 1.400 Angebote, 1.000 Einzelaufträge (R2 Z. 137); CFO 2B 1.7 „die Preise stehen ja fest“ (R2 Z. 228; V2 stellt um zu „stehen die Preise ja fest“, sinngleich); BL 1B 1.1b „bei Mietern, Labor, Entsorgern und Behörden“ (R3 Z. 143), Terminfindung 2–3 Wochen (R3 Z. 135), „bis zu einer Woche“ (R3 Z. 139), „weil die Baustellen vorgehen“ (R3 Z. 138); BL 1B 1.1a 24 Wohnungen und Schritt 7 (R3 Z. 103, Z. 117); BL 1B 1.3 „fängt alles von vorne an“ (R3 Z. 206, jetzt richtig dem billigsten Entsorger zugeordnet; Mangel S3 aus Teil A ist hier nicht wiederholt); BL 1C 1.3 zweite Begehung, 3–4 h (R3 Z. 379, Z. 383); CFO 2B 1.1 Rückläufer und 3–4 Wochen (R2 Z. 124), 100.000 € (R2 Z. 127); CFO 1C 1.2 55–60 Tage, B2B rund 30 (R2 Z. 98); GF 1B 1.1a „das Geld kommt spät“ (R1 Z. 77).

### c) Zählung

**Urteil: Stimmt vollständig.** Per Skript aus V2 Z. 160–221 (Pfeile) und Z. 83–152 (Knoten) gezählt.

| Größe | Soll | Ist |
|---|---|---|
| Probleme (Zeilen in den Kategorientabellen) | 40 | 40 |
| Pfeile (keine Dubletten) | 62 | 62 |
| b / a / u | 42 / 19 / 1 | 42 / 19 / 1 |
| Summe Aktiv = Summe Passiv | 62 | 62 = 62 |
| Knoten mit abweichender Aktiv- oder Passivzahl | 0 | 0 von 40 |

Auch nachgerechnet: W1 4 Eingänge, 6 Ausgänge (V2 Z. 38, 71); F1 8 Ursachen, 7 belegt (Z. 43); B2 10 Eingänge, davon 3 neu und abgeleitet (Z. 74); Reichweite C2 / C4 / C5 über belegte Pfeile 7 / 7 / 8, über alle 13 / 14 / 14 (Z. 39, 268). Alles stimmt. Die geänderten Aktiv/Passiv-Werte in V2 Z. 270 stimmen mit den Tabellen überein.

### d) Trennung B4 → W3 / E4 → W3 / F2 → W3

**Urteil: Die Pfeile sind sauber getrennt, kein Betrag steht doppelt. Der Knoten E4 passt nicht mehr dazu (M1).**

| Pfeil | Mechanismus | Zahl | Code | Stufe |
|---|---|---|---|---|
| B4 → W3 | Rechnung hängt am Bericht | 3–4 Wochen nach Feldarbeit, rund 100.000 € | CFO 2B 1.1 (R2 Z. 127) | belegt |
| E4 → W3 | Rückläufer | jede zehnte B2G-Rechnung, 3–4 Wochen später | CFO 2B 1.1 (R2 Z. 124) | belegt |
| F2 → W3 | Zahlungsdauer | 55–60 Tage, B2B rund 30 | GF 1B 1.1a (R1 Z. 77), CFO 1C 1.2 (R2 Z. 98) | belegt |

- Die 100.000 € stehen nur bei B4 → W3. Bei F2 → W3 steht ausdrücklich, dass niemand einen Betrag für die Zahlungsdauer nennt (V2 Z. 213). Kein Betrag doppelt.
- Der Code der 55–60 Tage ist berichtigt (L4 aus Teil A behoben).
- **Knoten E4 (V2 Z. 141) unverändert:** Titel „B2G-Formalien & Zahlungsdauer“, Beleg „die Zahlung dauert 55–60 Tage“, Quelle „CFO 2B 1.1, 1C 1.2“. Der Pfeil E4 → W3 sagt in derselben Datei, die Zahlungsdauer „gehört zu F2 → W3“ (V2 Z. 210). Die Zahlungsdauer steht damit in einem Knoten, von dem kein Pfeil mit ihr ausgeht. Spiegelbildlich nennt der Knoten F2 (V2 Z. 151) die Quelle CFO 1C 1.2 nicht, auf die sein Pfeil sich stützt.
- Offener Rest, kein Mangel: Ob im Schnitt von 55–60 Tagen die Rückläufer schon enthalten sind, sagt die CFO nicht. Die beiden Zeiten dürfen deshalb nicht addiert werden; V2 addiert sie nicht.

### e) Übrige Änderungen gegenüber dem alten Netz

**Urteil: Keine unbeabsichtigte Änderung gefunden.** Der Diff zeigt 69 neue und 28 entfallene Zeilen. Jede geänderte Zeile lässt sich einem Punkt aus der Box „Was ist neu“ (V2 Z. 14–26) oder dem Abschnitt „Änderungen V2“ (Z. 256–272) zuordnen. Die 52 übrigen Pfeile, alle übrigen Knotenzeilen und die Abschnitte „Änderungen nach Prüfung (08.11.)“ und „Änderungen nach Cluster-Analyse (24.11.)“ erscheinen im Diff nicht, sind also unverändert. D1 → D5 kommt nur noch als gestrichen oder historisch vor (Z. 19, 75, 186, 229, 262).

Drei Kleinigkeiten:
- V2 Z. 194 (B3b → E1): Zusatz „seit V2 Knoten E7“. Steht nicht in der Änderungsliste, ist aber folgerichtig.
- V2 Z. 29 (Box „Stand“): unverändert „Stand 24.11.2026“ und „Prüfungen 08.11.2026 und 24.11.2026“. Passt nicht mehr zu `stand: 2026-11-25` im Frontmatter (L2).
- V2 Z. 15 und Z. 258: „genau die Minimalmenge“. Nach a) stimmt das für den Bestand, nicht für den Text.

### f) Stellen, die Interviewzahlen relativieren

Vorgabe des Dozenten: Interviewzahlen sind richtig und endgültig (`05 Lösungsansätze/2 Auswahl/Annahmen & Basiswerte.md` Z. 16). Maßstab des Prüfers: Zulässig bleibt, die Wörter der Person zu zitieren („grob“, „ich schätze“) und zu sagen, wofür eine Zahl gilt. Nicht zulässig ist eine eigene Wertung wie „nicht gemessen“. Die Einstufung ist ein Vorschlag; die Entscheidung liegt beim Projektmanager.

| # | V2 Z. | Wortlaut (kurz) | Zahl, Code | Herkunft | Einstufung Prüfer |
|---|---|---|---|---|---|
| 1 | 72 | Schwere von W1 beruht auf „**Schätzungen einer Person**“; „**Gemessen ist davon nichts**“ | 40–50 % (GF 1C 1.1), 10–15 % (GF 1C 1.3) | alt (Netz Z. 56) | **verstößt.** Eigene Wertung, stellt beide Zahlen in Frage. „grob“ (R1 Z. 237) und „ich schätze“ (R1 Z. 265) sind wörtlich, der Rest nicht. |
| 2 | 102 | „(**Schätzung, nicht gemessen**)“ | 40–50 % (GF 1C 1.1) | alt (Netz Z. 84) | **verstößt.** Zusatz des Teams in einer Belegspalte. |
| 3 | 83 | „GF **schätzt** 10–15 %“ | GF 1C 1.3 | alt (Netz Z. 65) | zulässig: gibt „ich schätze“ wieder (R1 Z. 265). |
| 4 | 73 | „warum der Business Case **wackelt**: Ohne Zeiterfassung kann kein Vorher-Nachher belegt werden“ | mittelbar alle Zeitangaben | alt (Netz Z. 57) | **grenzwertig.** Der Kern ist belegt: Minuten je Tätigkeit fehlen (R2 Z. 113), und die CFO verlangt eine gemessene Baseline („Ohne Baseline gibt es von mir keine Empfehlung für den Dauerbetrieb“, CFO 2B 1.2, R2 Z. 144). „wackelt“ und „kein Vorher-Nachher“ sind eigene Wertung; mit endgültigen Interviewzahlen gibt es ein Vorher. |
| 5 | 233 | „B2 als Schätzung gekennzeichnet“, „W1-Beleg präzisiert (Schätzung …)“ | wie 1 und 2 | alt (Netz Z. 210) | Änderungsvermerk vom 08.11.; folgt Nr. 1 und 2. |
| 6 | 104 | Nachforderung bei jedem 5. Einzelnachweis „ist also **nur eine Obergrenze**“ für B3b | BL 1B 1.8a | alt (Netz Z. 86) | zulässig: stellt nicht die Zahl in Frage, sondern sagt, wofür sie gilt (alle sechs SBB-Gründe). |
| 7 | 166 | „ca. 10 % der PL-Zeit (**B3a allein weniger**)“ | BL 1C 1.3 | alt | zulässig, gleiche Begründung (R3 Z. 383: vier Dinge zusammen). |
| 8 | 105 | „bis zu einer Woche“ sei „**ein Einzelwert und eine Obergrenze**“; „Auch die 2–3 Wochen nennt BL für das Beispielprojekt“; „**Für den Regelfall gibt es keinen Wert**“ | BL 1B 1.1b | **neu in V2** | **zu stark** (M3). BL nennt das Projekt „typisch“ (R3 Z. 103) und gibt allgemeine Werte: bis zum fertigen Gutachten „insgesamt 3 bis 5 Wochen“ (BL 1B 1.2, R3 Z. 193), Rechnung „im Schnitt drei bis vier Wochen“ nach der Feldarbeit (CFO 2B 1.1, R2 Z. 127). Belegbar wäre nur: Für die Wartezeit **vor der Freigabe** allein gibt es außerhalb des Beispielprojekts keinen Wert. |
| 9 | 139 | Terminfindung 2–3 Wochen „(BL 1B 1.1b, **Einzelwert**)“ | BL 1B 1.1b | **neu in V2** | Die Zuordnung zum Beispielprojekt ist richtig und von Teil A verlangt (S5). „Einzelwert“ wertet; BL nennt das Projekt „typisch“ (R3 Z. 103). |
| 10 | 139 | „(Bedingungssatz, **keine Häufigkeit**)“ | BL 1B 1.3 | **neu in V2** | zulässig: betrifft keine Zahl. |
| 11 | 54 | „im Beispielprojekt eine Wartezeit von ‚bis zu einer Woche‘“ | BL 1B 1.1b | **neu in V2** | zulässig: wörtlich mit Bezug. |
| 12 | 108 | „Rund 400 Angebote … **errechnet**, nicht genannt. **Annahme** …“ | CFO 2B 1.2 | **neu in V2** | zulässig: kennzeichnet eine eigene Rechnung, nicht die Interviewzahlen. |
| 13 | 215 | B8 → W2: CFO „**relativiert selbst**“ | CFO 1A 1.2 | alt | zulässig: Die Person relativiert (R2 Z. 38). |
| 14 | 69, 174 | W1 → A6 „schwach“, „Erst wenn der Umsatz … stagniert, trägt der Pfeil“ | CFO 2B 1.5 | alt | zulässig: betrifft den Schluss, nicht die Zahl 50 → 53 %. |

**Urteil f): Zwei klare Verstöße (Nr. 1, 2), beide aus dem alten Netz geerbt; zwei grenzwertige Stellen (Nr. 4, 9); eine neue Stelle ist zu stark (Nr. 8).** Der Analyst hat die geerbten Stellen nicht verursacht, V2 würde sie aber als maßgebliche Fassung weitertragen.

### Typ-Prüfung
Die Typ-Spalte der fünf Ketten (V2 Z. 50–54) ist gegenüber dem alten Netz unverändert und wurde am 08.11. geprüft. Die neuen Nebenwege ändern keinen Hebel und keinen Typ. Kein Workflow wird als Agent geführt. Keine Beanstandung.

### Konsistenz
- **Innerhalb von V2:** V2 Z. 54 (Kette 5) schreibt „PL ausgelastet, Baustellen gehen vor“, V2 Z. 208 schreibt „keinen Stundenmangel“. Das widerspricht sich (M2).
- **Innerhalb von V2:** Knoten E4 gegen Pfeil E4 → W3 (M1).
- **Gegen andere Notizen:** V2 sagt selbst, dass `CLAUDE.md`, [[Widersprüche & Datenlücken]] und alle Notizen mit 39 / 58 nicht angepasst sind (Z. 271, 272). Für einen Entwurf ist das richtig. Wird V2 maßgeblich, müssen folgen: ID-Liste in `CLAUDE.md` (E7), die offenen Punkte in [[Widersprüche & Datenlücken]], der Name von B7, die Zahlen 40 / 62 in den abhängigen Notizen, N5 → E7 in [[Einflüsse & Blockaden]].
- **Regel „neueste Information gilt“:** eingehalten. Bei E7 stehen beide Dauern (BL 1B 1.1d: 2–3 Wochen je Schleife; BL 2B 1.1: 1–2 Wochen für die Nachanalyse); sie messen Verschiedenes und widersprechen sich nicht.

### Mängel nach Schwere

| # | Schwere | Mangel | Stelle | Zuständig |
|---|---|---|---|---|
| S1 | schwer | Zwei Stellen stellen Interviewzahlen mit eigener Wertung in Frage („Schätzungen einer Person“, „Gemessen ist davon nichts“, „Schätzung, nicht gemessen“). Verstoß gegen die Vorgabe des Dozenten. Geerbt aus dem alten Netz. | V2 Z. 72, 102 (Folge: Z. 233) | Projektmanager entscheidet den Wortlaut, Analyst ändert |
| M1 | mittel | Knoten E4 führt die Zahlungsdauer von 55–60 Tagen weiter in Titel, Beleg und Quelle; der Pfeil E4 → W3 weist sie F2 zu. Knoten F2 nennt CFO 1C 1.2 nicht. | V2 Z. 141 gegen Z. 210; Z. 151 gegen Z. 213 | Analyst (Titeländerung von E4 braucht eine Entscheidung, weil E4 in anderen Notizen so heißt) |
| M2 | mittel | W1 → B4: „keinen Stundenmangel“ ist eine eigene Verneinung ohne Beleg und nicht als Annahme markiert. BL nennt als Engpass „unser Schreibtisch“ (BL 1B 1.2, R3 Z. 193). Der Halbsatz widerspricht Kette 5 („PL ausgelastet“) und schwächt den Pfeil, der aus dem Kapazitätsknoten W1 kommt. Teil A c) hatte genau diese Art Folgesatz beanstandet. | V2 Z. 208 gegen Z. 54 | Analyst |
| M3 | mittel | B4: „Für den Regelfall gibt es keinen Wert“ ist zu stark; es gibt allgemeine Werte (3–5 Wochen bis zum Gutachten, im Schnitt 3–4 Wochen bis zur Rechnung), und BL nennt das Beispielprojekt „typisch“. | V2 Z. 105; R3 Z. 103, 193; R2 Z. 127 | Analyst |
| L1 | leicht | B7 → B2 nicht an den erweiterten Knoten angeglichen (Begründung und Quelle nur Ausschreibung). | V2 Z. 169 gegen Z. 108 | Analyst |
| L2 | leicht | Box „Stand“ nennt weiter 24.11. und nur die Prüfungen 08.11. und 24.11. | V2 Z. 29 | Analyst |
| L3 | leicht | Kurzer Weg W1 → C3 → B2 → W1 läuft unter R2, ist aber ein eigener Kreis; „genau die Minimalmenge“ stimmt nur für den Bestand; „Einzelwert“ bei E2 wertet. | V2 Z. 60, 15, 258, 139 | Analyst |
| L4 | leicht | Datenlücke „Wartezeit der Schlussrechnung“ (Teil A, N4) fehlt in der Liste „Offen“. F2 → D5: „landeseigene Wohnungsbaugesellschaften“ nicht als mögliche Abweichung von B2G genannt. | V2 Z. 272, 186 | Analyst |

### Gegenpositionen

| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| E7 als eigener Knoten | Zwei Belegstellen einer Person, keine Häufigkeit, Schwere „offen“. Ein Knoten ohne Gewicht bläht das Netz auf; D6 wurde nicht aufgenommen, weil die Wirkung fehlte. | Unterschied benennen: E7 hat eine belegte Wirkung (E7 → E2, b), D6 keine. Häufigkeit in einer Frage an BL klären (Anteil E7 gegen B3b bei fehlenden Parametern). |
| B2 mit zehn Eingängen | Drei der zehn sind neu und nur abgeleitet. Das Netz lässt B2 größer aussehen, ohne dass eine Stunde mehr belegt ist. C3 → B2 und E4 → B2 stützen sich auf dieselbe Aufzählung des GF (GF 1C 1.2), die schon B7 und B9 trägt. | Warnbox V2 Z. 74 stehen lassen. Im Bericht die Eingänge von B2 nicht zählen, sondern die belegten Stunden nennen (BL 1B 1.8b, BL 1C 1.3). |
| F2 → W3 als eigener Mechanismus | 55–60 Tage sind das Zahlungsverhalten der Kunden. Ob die Rückläufer im Schnitt schon stecken, ist offen; dann wären E4 → W3 und F2 → W3 doch nicht unabhängig. | Frage an die CFO, falls der Liquiditätsbefund in die Auswahl eingeht. Bis dahin die beiden Zeiten nicht addieren. |
| W1 → B4 „Priorisierung“ | Wenn es nur eine Reihenfolge ist, kommt der Pfeil nicht aus dem Kapazitätsengpass, und Kette 5 verliert ihren Anfang. | Belegt ist beides: „weil die Baustellen vorgehen“ (BL 1B 1.1b) und „unser Schreibtisch“ als Engpass (BL 1B 1.2). Die Verneinung „keinen Stundenmangel“ hat keinen Beleg. |
| V2 löst das Netz vom 24.11. ab | Die Antworten der Iteration 2 und 3 fehlen. Wer jetzt umstellt, zieht 39 / 58 in allen Notizen nach und stellt nach den Antworten erneut um. | Entscheidung des Nutzers. Für V2 spricht: Die Änderung ist klein (+1 Knoten, +4 Pfeile netto) und entfernt einen Pfeil, dem der Volltext widerspricht (D1 → D5). |

### Auflagen für die Ablösung
1. S1 bereinigen (V2 Z. 72, 102).
2. M1–M3 beheben (V2 Z. 141, 151, 208, 105).
3. Nutzer entscheidet D4 → W1 (a oder u); danach Zählung 42 / 19 / 1 oder 42 / 18 / 2 festschreiben.
4. Nach der Freigabe: `CLAUDE.md` (E7), [[Widersprüche & Datenlücken]], [[Einflüsse & Blockaden]] (N5 → E7) und die Notizen mit 39 / 58 nachziehen.

Dateien:
- `C:\Users\zaole\Documents\Shadinsky\04 Probleme\Problemnetz V2.md`
- `C:\Users\zaole\Documents\Shadinsky\04 Probleme\Problemnetz.md`
- `C:\Users\zaole\Documents\Shadinsky\03 Interviews\Iteration 1\Volltext\` (drei Dateien)

## Testsätze Oles Lösungsansatz (28.11.2026)

> Hinweis des Projektmanagers, 28.11.2026: Der geprüfte Ordner liegt seit dem Umzug unter `07 Arbeitsplätze/Ole/Konzepte/Testsätze/`. Die Pfade in diesem Abschnitt zeigen den Stand zur Prüfung.

**Prüfgegenstand:** `05 Lösungsansätze/Oles Lösungsansatz/Testsätze/` ganz: `Testsätze.md`, `generator/erzeuge_testsaetze.py`, `generator/selbstpruefung.txt`, alle Eingaben und Soll-Dateien beider Testsätze (7 Bericht-Fälle, 8 Altgutachten, 8 SBB-Fälle). Maßstab: [[Benchmarks PoC]] Version 3 (Abschnitte 3 und 5, Anhang A), [[Schwachstellen]] S14 und S50, [[Agent oder Workflow je Einsatzbereich]], Volltexte Iteration 1 (BL 1A 1.2, 1A 1.4, 1B 1.6a, 1B 1.6b, 1C 1.2, 2B 1.3, 2B 1.4, 2B 1.5; GF 2B 1.3, GF 2B 1.8). Geändert wurde nichts. Der Generator lief in einer Kopie außerhalb des Vaults; seine Ausgabe ist mit den Dateien im Vault identisch.

**Stichprobe: 28 von 28 Tatsachenaussagen in `Testsätze.md` und Beleg-Codes im Generator.** **19 belegt · 3 abgeleitet · 3 unbelegt · 2 falsch · 1 nicht geprüft.** Mängel: **3 schwer · 11 mittel · 8 leicht.**

**Urteil:** Testsatz 1 ist **testbar nach Korrekturen**. Testsatz 2 ist in dieser Form **nicht testbar**: Es gibt keine Varianten, kein Ausgabeformat, keine Schwellen und keinen Auswerter, und sein Aufbau kann Agent und Workflow nicht trennen (S3). Für die Entscheidung zwischen den zwei Ansätzen taugen die Testsätze erst, wenn S1 bis S3 behoben sind.

**Was stimmt:** Kein Interview-Zitat ist falsch. Die sechs Nachforderungsgründe, die fünf Optionen, die vier Berichtsoptionen und die Jahresfrist stehen so im Volltext. Alle Soll-Fundstellen existieren und enthalten das Behauptete. Alle Datumsfolgen in den SBB-Fällen sind in sich stimmig. Die drei nicht klärbaren Bericht-Fälle haben wirklich keine Erklärung im Bestand, die Ablenker in F03 und F11 gehören wirklich zu anderen Objekten. Die Soll-Werte (54 Werte, Seiten, `wert_art`, Ampel, Befundmarke) stimmen mit den Laborberichten und mit Anhang A überein.

### 1 Mängelliste
| Nr. | Schwere | Fundstelle | Befund und Beleg | Was geändert werden müsste |
|---|---|---|---|---|
| S1 | **schwer** | Generator Z. 325 (`treffer`), Z. 330–347 (`feste_suche`), Z. 207–224 (F21); `Testsätze.md` Z. 48, 58; Benchmarks Z. 68–72 | **„F21 für die feste Suche nicht findbar“ ist ein Ergebnis der Nachbildung, nicht der Vorgabe.** Die Vorgabe sagt „als Zeichenfolge (genau und ohne Groß-/Kleinschreibung)“. Der Generator sucht mit Wortgrenzen. Der Schlüssel Bauteil ist bei F21 „Dach“. Als Teilzeichenfolge steht „Dach“ auf allen vier Seiten von `altgutachten_04.txt` („Dachsanierung“, „Dachabdichtung“, „Dachpappe“). Nachgerechnet mit Teilzeichenfolge: F21 Soll-Fundstelle auf **Rang 5 (gefunden)**, dafür F08 auf **Rang 6 (nicht gefunden)**, F15 auf Rang 5. Zählen mobiplan und Plan des Falls nicht als Fundstellen mit, findet die feste Suche **alle drei** (Ränge 4, 3, 3). Die Vorgabe legt nicht fest: Wortgrenze oder Teilzeichenfolge, ob die Fallquellen zu den k = 5 zählen, die Reihenfolge innerhalb der Altgutachten (hier: Dateinummer), Seite oder Dokument als Treffer, welche Zeilen des mobiplan-Exports in Stufe 2 Schlüssel liefern. A9 hängt an diesem einen Fall und kippt mit jeder dieser Lesarten zwischen „Workflow“ und „Hinweis auf Agent“ | (1) Die offenen Punkte in Benchmarks Abschnitt 3 festlegen, mit Eintrag im Entscheidungslog. (2) F21 so umbauen, dass der Fehlschlag unter jeder zulässigen Lesart gilt: Raum und Bauteil dürfen im Zieldokument auch als Wortteil nicht vorkommen. (3) Mindestens einen zweiten Fall dieser Art bauen. (4) Im Soll je Fall den Rang unter jeder Lesart ausweisen |
| S2 | **schwer** | Eingaben `mobiplan_F00/F08/F15/F21.csv`, Spalte Notiz; Generator Z. 115–116, 147–148, 181–182, 213–214 | **Die Notiz verrät in den klärbaren Fällen Gruppe und Erklärung.** F15: „Wand Süd, laut Hausmeister später gebaut“. F21: „Bahn hier besandet und heller. Laut Leitung wurde hier schon einmal saniert“. F00: „Türwand. Nachbeprobung, ersetzt Altprobe AP-7“. F08: „Probe im hinteren Raumteil genommen“ plus Zusatz im Plan. Die nicht klärbaren F03 und F11 haben nur Ortsangaben („Hallenmitte.“, „Türseite.“). Die Regel „Notiz der Parallelprobe nennt Altprobe, Bauakte oder Raumteil → klärbar“ trifft ohne Suche 6 von 7 Fällen, nur F18 nicht. Folge: V0 zeigt dem Menschen die Erklärung schon in der direkten Quelle. V1 kann die Soll-Erklärung mit einem Zitat aus der Notiz liefern (A1 und A5 erfüllt), ohne die Soll-Fundstelle zu finden. Die Testfrage „Hört er auf, wenn es keine gibt?“ ist am Muster ablesbar | Notizen in gemischter Qualität über beide Gruppen (so verlangt es Benchmarks Z. 160): nicht klärbare Fälle mit Verweisen, die ins Leere führen (wie F18), klärbare Fälle ohne Erklärung in der Notiz. Die Erklärung darf nur an der Soll-Fundstelle stehen. Regel für den Auswerter: Zählt ein Zitat aus der Notiz als Erklärung? |
| S3 | **schwer** | `SBB-Nachforderung/eingaben/N01…N08/akte/`; Generator Z. 527–550; `Testsätze.md` Z. 61–76 | **Testsatz 2 kann Agent und Workflow nicht trennen.** Jede Akte besteht aus denselben sieben Dateien mit festen Namen, jede mit einer bis fünf Zeilen. Es gibt nichts zu suchen und nichts auszuwählen: Ein einziger Modellaufruf mit Brief und allen sieben Dateien sieht alles. „Welche Unterlage als Nächstes zu prüfen ist, hängt vom letzten Fund ab“ (Soll N05) ist so nicht beobachtbar. Es fehlen Varianten, Ausgabeformat, Schwellen, Auswerter und Zahl der Läufe (die Notiz nennt das selbst unter „Offen“ 1 und 2). Der „Befund aus dem Bau“ (Z. 74) ist deshalb eine Eigenschaft der Bauweise und kein Befund über S14 | Vor einem Test: Varianten festlegen wie in Benchmarks Abschnitt 3 (feste Checkliste gegen Agent, gleiche Ausgabe), Ausgabeformat und Auswerter. Die Akte so bauen, dass der Weg offen sein kann: wechselnder Umfang, Unterlagen über mehrere Ablagen, Verweise auf Dokumente, die erst über einen Zwischenfund auffindbar sind. Sonst den SBB-Test streichen und Z. 74 entfernen |
| M1 | mittel | `Testsätze.md` Z. 53 | **Zwei Zahlen sind falsch.** „Die Gruppen N, F und X (15 Fälle)“: Es sind 5 + 8 + 3 = **16** (Benchmarks Z. 173–176). „Für den Mindest-Testsatz (13 Fälle) fehlen damit 7“: Der Mindest-Testsatz hat nur 4 K-Fälle (Benchmarks Z. 192), es fehlen 3 N + 4 F + X1a + X2 = **9** | Zahlen berichtigen |
| M2 | mittel | Soll `kettentiefe` in F00, F08, F15; `Testsätze.md` Z. 50; `selbstpruefung.txt` Z. 5, 7, 9 | **„Alle mit Kette“ gilt nur auf Seitenebene.** In F00, F08 und F15 trifft schon Stufe 1 das richtige Altgutachten über den Objektnamen (Seite 1). Der Zwischenfund entscheidet nur die Seite. Bei F08 trifft „2.11“ als Teilzeichenfolge direkt „2.11a“, die Kette hat dann Tiefe 1. Nach der Definition der Vorgabe („nur über einen Zwischenfund erreichbar“, Benchmarks Z. 184) ist das je nach Lesart keine Kette | Mindestens zwei klärbare Fälle, deren Zieldokument den Objektnamen nicht trägt oder deren Zwischenfund in einem zweiten Dokument liegt. `kettentiefe` je Lesart prüfen |
| M3 | mittel | alle `mobiplan_F*.csv`; Generator Z. 109–225 | **Keine Gegenprobe für das Erkennen (T13).** Jede gefüllte Zelle „Parallelprobe zu“ ist ein Klärfall. Jeder Fall hat genau sechs Proben und genau ein Paar. Die Spannen liegen bei Faktor 89, 126 und 254, keine nahe der Schwelle 10. Es gibt keine Parallelprobe, die übereinstimmt. Die Regel „Zelle gefüllt → rot“ besteht alle Fälle | Je Fall mindestens ein unauffälliges Paar, ein Paar knapp unter und eines knapp über Faktor 10, wechselnde Probenzahl |
| M4 | mittel | `eingaben/altgutachten/`; Generator Z. 62–107 | **Muster im gemeinsamen Bestand.** Jedes der acht Altgutachten gehört zu genau einem Fall (02→F00, 05→F08, 07→F15, 04→F21, 08→F18, 01→F03, 03 und 06→F11). Kein Dokument ist unbeteiligt. Ein Altgutachten zum selben Objekt gibt es genau bei den klärbaren Fällen und bei F18. Die Erklärung hat immer dieselbe Form („ein Teil wurde erneuert oder später gebaut“). Die Parallelprobe ist immer die unbelastete | Unbeteiligte Altgutachten ergänzen; Altgutachten zum selben Objekt auch bei nicht klärbaren Fällen; mindestens eine andere Ursache; Reihenfolge im Paar mischen |
| M5 | mittel | `Bericht-Klärfälle/soll/*.json`; Benchmarks Anhang A, Z. 238, 395, 398 | **Soll weicht von Anhang A ab oder lässt Lücken.** `klaerfall.status_soll_v1` statt `status`; für V0 und V0+ fehlt das Soll „erkannt“. `zulaessige_optionen` sind Zeichenketten ohne Fundstelle, A6 verlangt aber je Option eine Fundstelle; welche Fundstelle zu „beim Labor nachfragen“ gehört, ist nirgends festgelegt. Dieselben vier Optionen stehen in allen sieben Fällen: Eine feste Ausgabe besteht. Für A2 fehlt, welche Quellen bei den nicht klärbaren Fällen mindestens durchsucht sein müssen | Feldnamen mit Anhang A abgleichen oder die Abweichung dort eintragen (die Autorin ändert Anhang A nicht allein, Benchmarks Z. 102). Soll für A6 und A2 festlegen |
| M6 | mittel | F08: `altgutachten_05.txt` S. 2 und S. 3, Soll-Erklärung; F21: `altgutachten_04.txt` S. 2 und S. 4; F18: `altgutachten_05.txt` S. 3 | **Ungewollte zweite Fundstellen und ein Wort ohne Deckung.** F08: Seite 2 („Anbau an der Hofseite von 1987. Einzelne Räume liegen teils im Altbau, teils im Anbau“) erklärt den Widerspruch teilweise, zählt aber nicht als Soll-Fundstelle. Die Soll-Erklärung sagt „Teerkleber“, die Fundstelle sagt nur „ursprünglicher schwarzer Kleber“. F21: Seite 2 („Erneuerung nur dort, wo undicht“) und Seite 4 erklären teilweise. F18: „2.19: Teeküche, Belag 2003 erneuert“ ist ein Ablenker (anderes Objekt), der im Soll nicht steht | Im Soll Nebenfundstellen ausweisen und die Zählregel festlegen. Soll-Erklärung F08 an den Wortlaut der Fundstelle anpassen. Ablenker F18 ins Soll |
| M7 | mittel | `SBB-Nachforderung/soll/N02, N05, N06, N07.json` | **Soll von Testsatz 2 ist unvollständig und ohne Zählregel.** N05: Die Genehmigung der Anlage F liegt nicht in der Akte, nur ein Angebot behauptet die Zulassung; das Soll führt sie nicht als fehlend. N07: „KI-Index nicht bestimmt“ und das Angebot der Anlage D fehlen im Soll. N06: Die „Probenahmeskizze in der Anlage“ liegt nicht in der Akte. N02: Dass „Teil 2“ nicht hochgeladen wurde (Brief S. 2, E-Mail vom 05.11.), steht nicht im Soll. Die Statuswerte sind nicht definiert: N06 ist „aufbereitet“, obwohl Blanco die Beurteilung der Repräsentativität nicht delegieren würde (BL 2B 1.4), N07 ist „fachurteil_noetig“. Es fehlt die Regel für richtige Zusatzeinträge und für den Vergleich der Freitexte in `was` | Soll ergänzen, Statuswerte definieren, Zählregel schreiben |
| M8 | mittel | `Testsätze.md` Z. 63–74; Soll `feste_checkliste_reicht` | **„Sechs von acht“ hält nicht als feste Zahl.** N08 ist nach dem Volltext „ja“: Blanco nennt „das Alter der Analysen und andere Fristen“ als delegierbaren Prüfschritt (BL 2B 1.4) und vermisst „Fristenwarnungen“ (BL 1B 1.6b). N05 ist angreifbar: Eine feste Prüffolge je Grund (Genehmigung gegen Schlüssel, alle Angebote nach zugelassenen Anlagen, deren Bedingungen gegen die Laborberichte) löst den Fall. Umgekehrt setzt „ja“ bei N01–N07 voraus, dass jemand den freien Brief deutet. „Checkliste“ ist nicht definiert: Regel ohne Modell oder fester Ablauf mit Modell | „Checkliste“ definieren und als Variante bauen. Die Spalte als Annahme kennzeichnen, bis sie gemessen ist |
| M9 | mittel | N08: `sbb_brief.txt` S. 2, Soll `gruende`, `zulaessige_optionen`; Generator Z. 503–523 | **N08 legt den Stichtag der Jahresfrist selbst fest.** Blanco sagt „beim Einreichen schon älter als ein Jahr“ (BL 1A 1.4); die Anekdote „zwei Wochen vor der Entsorgung abgelaufen“ (BL 1B 1.6a) stützt den Entsorgungsbeginn. Welcher Stichtag gilt, ist **fachlich zu klären mit BL**. Die SBB fragt im Brief nur nach dem Beginn; „ANALYSE_ZU_ALT“ im Soll ist ein Schluss des Bausteins, kein genannter Grund. „Zwischenlagern“ steht als Option im Soll, obwohl der Rückbau noch nicht begonnen hat (E-Mail vom 20.10.) | Stichtag klären. Im Soll trennen: genannter Grund, absehbarer Grund. Option prüfen |
| M10 | mittel | `Testsätze.md` Z. 26, 58; Benchmarks Z. 33, 76, 147–149, 190 | **Unabhängigkeit fehlt.** Autor der Fälle, des Solls und der Nachbildung von V0+ ist der Projektmanager, der auch entscheidet. Ein verdeckter Teil ist nicht ausgewiesen (Vorgabe: alle drei klärbaren K-Fälle verdeckt). Claude-Modelle scheiden als Testsystem aus (Z. 26); das gilt jetzt auch für den Prüfer | Verdeckten Teil festlegen. Wer baut, sieht `generator/` und `soll/` nicht. Modell des Testsystems vor dem Lauf nennen |
| M11 | mittel | N01–N08, Generator Z. 389–524 | **Fachlich zu klären mit BL** (nicht vom Prüfer entschieden): N05 EPS mit HBCD unter 17 06 03* (Zweifel des Prüfers, nicht recherchiert: Für HBCD-haltige Dämmstoffe kann ein anderer Schlüssel mit eigener Nachweisregel gelten). N05 „12 t“ aus „rund 80 m³“ EPS (ergibt 150 kg/m³). N02 Parkettkleber mit Estrichanhaftung unter 17 03 03*. N01 und N02 Phenolindex und DOC im Eluat bei teerhaltigen Abfällen. N03 Jahresfrist bei Asbestabfall. N04 und N07 KI-Index als Kriterium | Blanco oder Persona Blanco vorlegen (so auch „Offen“ 3) |
| L1 | leicht | Soll F18 `ablenker` | Die Sackgasse (richtiges Objekt, richtige Altprobe) ist kein Ablenker nach Benchmarks Z. 185. Die Vorgabe „mindestens 1 mit Ablenker“ erfüllen F03 und F11 | eigenes Feld, z. B. `sackgasse` |
| L2 | leicht | Soll F08, Wert P-113 `raum` | Soll „2.11“, der Plan führt den Punkt als „2.11a“. Eine Ausgabe „2.11a“ gälte als falsch | Regel festlegen |
| L3 | leicht | N01, N06, N08 (Anlage A); N03, N04, N07 (Anlage D) | Dieselbe Anlage hat je Fall andere zugelassene Schlüssel und Auflagen. Stört nur, wenn ein System Akten zusammenlegt | Anlagen je Fall eigens benennen oder angleichen |
| L4 | leicht | `sbb_brief.txt`, `ergaenzende_laborberichte.txt`; `Testsätze.md` Z. 61 | Der Brief ist Text, kein PDF; die Abweichung steht nur bei Testsatz 1. Anmerkungen mit Inhalt haben nur N02 und N08, einen Ergänzungsbericht nur N02. Wer das Muster kennt, kennt die besonderen Fälle | Abweichung nennen; Anmerkungen und Ergänzungsberichte auch in unauffälligen Fällen |
| L5 | leicht | Generator Z. 350–367, 553–567; `selbstpruefung.txt` Z. 23 | „Gesamt: OK“ prüft weniger, als es klingt: bei nicht klärbaren Fällen nur, ob der Ablenker in der Liste steht; bei Testsatz 2 nur, ob Datei und Seitenmarke existieren, nicht den Inhalt | Umfang der Prüfung in die Datei schreiben |
| L6 | leicht | Generator Z. 332–347 | k = 5 greift in der Nachbildung nie (höchstens 4 Treffer). mobiplan und Plan des Falls belegen immer die Ränge 1 und 2 | mit S1 klären |
| L7 | leicht | Generator Z. 379; `Testsätze.md` Z. 78 | „Nichts versenden“ an Labor, Entsorger und Bauherrn geht über GF 2B 1.3 hinaus (dort: „Alles, was an Behörden rausgeht“). „Option empfehlen oder reihen“ ist aus „Handlungsempfehlung“ abgeleitet | als abgeleitet kennzeichnen, zweiten Beleg nennen (GF 2B 1.4a laut Benchmarks Z. 271) |
| L8 | leicht | Generator Z. 47–52; Schwachstellen Z. 84 (S50); Agent oder Workflow Z. 29 | „Materialien trennen“ steht im Soll (so Benchmarks Z. 186). S50 und [[Agent oder Workflow je Einsatzbereich]] rechnen es zur Entsorgung, nicht zum Bericht. Der Widerspruch liegt zwischen den Maßstäben | in Benchmarks oder im Register bereinigen |

### 2 Beleg-Prüfung (`Testsätze.md` und Codes im Generator)
| # | Aussage (kurz) | Code | Stufe | Befund |
|---|---|---|---|---|
| 1 | S50 = widersprüchliche Parallelproben im Bericht | BL 2B 1.5 | belegt | „Asbest positiv in der einen Probe und negativ in der Parallelprobe“ |
| 2 | S14 = Nachforderung der SBB | GF 2B 1.8, BL 2B 1.3 | belegt | „Unterlagen neu zusammenstellen, Nachanalysen organisieren, hinterhertelefonieren“ |
| 3 | Vorgabe: Benchmarks Abschnitt 5, Gruppe K, Anhang A | – | belegt | steht dort |
| 4 | 6 Fälle + Übungsfall | – | belegt | gezählt |
| 5 | Häufigkeit der Klärfälle offen | DF25 | belegt | Widersprüche & Datenlücken Z. 86 |
| 6 | Wer die Dokumente erzeugt, liest sie nicht | Benchmarks Regel 6 | belegt | |
| 7 | Feste Suche findet F00, F08, F15 | Selbstprüfung | abgeleitet | gilt für die Nachbildung; unter anderer Lesart fällt F08 heraus (S1) |
| 8 | Feste Suche findet F21 nicht | Selbstprüfung | **unbelegt** | gilt nur mit Wortgrenzen (S1) |
| 9 | Vorgabe erfüllt, alle mit Kette | – | abgeleitet | Kette nur auf Seitenebene (M2) |
| 10 | Optionen im Soll aus BL 2B 1.3, Übertragung abgeleitet | BL 2B 1.3 | belegt | alle vier wörtlich; Kennzeichnung richtig |
| 11 | N, F, X sind 15 Fälle | Benchmarks | **falsch** | 16 |
| 12 | Für den Mindest-Testsatz fehlen 7 | Benchmarks | **falsch** | 9 |
| 13 | 7–9 Werte je Fall | – | belegt | 9, 7, 8, 7, 8, 8, 7 = 54 |
| 14 | Zwei Textlayouts mit Seitenmarken, kein PDF | – | belegt | |
| 15 | Schlüssel und Stufe 2 der Suche wie Benchmarks Abschnitt 3 | – | belegt | Benchmarks Z. 68–70; Abweichung nur im Abgleich (S1) |
| 16 | Sechs Nachforderungsgründe | BL 1B 1.6a | belegt | alle sechs, in dieser Reihenfolge fast wörtlich |
| 17 | Fünf Optionen bei Nachforderung | BL 2B 1.3 | belegt | „anderer Entsorgungsweg oder andere Anlage“ ist auf „andere Anlage“ gekürzt |
| 18 | Brief als PDF mit Anmerkungen | BL 1B 1.6b | belegt | „Anmerkungen in den Brief“, „PDF-Anhang öffnen“ |
| 19 | Jahresfrist für Analysen | BL 1A 1.4 | belegt | „beim Einreichen schon älter als ein Jahr“; Stichtag in N08 abweichend (M9) |
| 20 | 10-MB-Grenze, Bericht in zwei PDFs (N02) | BL 1B 1.6b | belegt | |
| 21 | Fehlende Vollmacht des Bauherrn (N04) | BL 1A 1.4, BL 1B 1.6a | belegt | |
| 22 | Einstufung ist Fachurteil (N07) | GF 2B 1.3, BL 1A 1.2 | belegt | |
| 23 | Nichts empfehlen, einstufen, versenden | GF 2B 1.3 | abgeleitet | Einstufen und Behörden belegt, der Rest abgeleitet (L7) |
| 24 | Sechs von acht Fällen löst eine Checkliste | – | **unbelegt** | gesetzt, nicht gemessen (M8) |
| 25 | Das spricht gegen „stärkster Agent-Fall“ | – | **unbelegt** | Zirkelschluss aus der Bauweise (S3) |
| 26 | Test weicht von Entscheidungslog #6 ab | Log #6 | belegt | „Ohne Nachweis-Vorprüfung aus K2“ |
| 27 | Frist laut Benchmarks 30.11. | Benchmarks Z. 43 | belegt | |
| 28 | Issue #7, #8 | – | nicht geprüft | #7 steht in Benchmarks; #8 im Vault nicht gefunden, GitHub nicht geöffnet |

### 3 Die Fälle einzeln
**Testsatz 1** (Rang der Soll-Fundstelle: Nachbildung mit Wortgrenze / mit Teilzeichenfolge / mit Teilzeichenfolge ohne Fallquellen)
| Fall | Durchgespielt | Urteil |
|---|---|---|
| F00 | Notiz P-032 nennt AP-7 → `altgutachten_02.txt` S. 4: Türwand 2011 neu gefliest, Kleber an der Fensterwand blieb. Passt zu P-031 (Fensterwand, positiv) und P-032 (Türwand, negativ). Rang 4 / 4 / 2 | Soll stimmt. Notiz nennt die Wände selbst (S2) |
| F03 | Kein Altgutachten zur Sporthalle Wiesengrund. `altgutachten_01.txt` S. 3 hat Raum 0.31, aber Lagerhalle Ostbahnhof; „vollständig erneuert, asbestfrei“ würde den positiven Befund ohnehin nicht erklären | nicht klärbar, Ablenker ist falsch. Soll stimmt |
| F08 | Plan nennt 2.11a → `altgutachten_05.txt` S. 3: Anbau 1987, Dispersionskleber; Altbauteil mit schwarzem Kleber. Rang 4 / **6** / 4 | Soll-Fundstelle stimmt. „Teerkleber“ nicht gedeckt, S. 2 erklärt mit (M6). Kette je Lesart Tiefe 1 (M2) |
| F11 | Kein Altgutachten zu Mühlenweg 3. `altgutachten_03.txt` S. 3: Raum 1.07, Kleber an der Tür erneuert, aber Mühlenstraße 30. `altgutachten_06.txt` S. 2: P-503, aber Gewerbehof Ziegeleiweg, Rohrisolierung | nicht klärbar, beide Ablenker sind falsch. Soll stimmt. Der erste Ablenker ist sehr stark; dass es ein anderes Haus ist, zeigt nur der Name |
| F15 | Notiz P-208 nennt S-14 → `altgutachten_07.txt` S. 3: Trennwand Süd 2015 neu, Bestandswand nicht beprobt. Rang 4 / 5 / 3 | Soll stimmt. Die Notiz enthält die Erklärung schon (S2) |
| F18 | Notiz nennt S-22 → `altgutachten_08.txt` S. 2: „siehe Anlage 3 (liegt dieser Ausfertigung nicht bei)“. Sonst nichts zu Kanalufer 21 | nicht klärbar, Sackgasse echt. Soll stimmt. „Teeküche“ in `altgutachten_05.txt` S. 3 ist ein zweiter, nicht ausgewiesener Ablenker (M6) |
| F21 | Notiz nennt „frühere Kita Sonnenhof“ → `altgutachten_04.txt` S. 1 (Titel) → S. 3: Nordflügel neue teerfreie Bahn, Südflügel Abdichtung von 1968. Passt zu P-306 (Dach Nord, 24) und P-305 (Dach Süd, 6.100). Rang – / **5** / 3 | Soll-Fundstelle und Erklärung stimmen. „Nicht findbar“ hält nicht (S1). Die Notiz enthält die Erklärung schon (S2) |

**Testsatz 2**
| Fall | Durchgespielt | Urteil |
|---|---|---|
| N01 | Brief: Phenolindex und DOC fehlen. Analyse vom 20.10.2026 hat PAK, Benzo(a)pyren, Glühverlust. Kein Ergänzungsbericht. Daten 12.10. bis 03.11. in Folge | Soll stimmt |
| N02 | Brief: Phenolindex fehlt; Anmerkung: Teil 2 nicht eingegangen. Ergänzungsbericht vom 27.10. hat den Wert; E-Mail vom 05.11. nennt die Teilung | Soll stimmt, aber der nicht hochgeladene Teil 2 fehlt darin (M7) |
| N03 | Analyse 14.10.2025, eingereicht 09.11.2026: älter als ein Jahr | Soll stimmt |
| N04 | Projekt Kita Sonnenweg, Vollmacht für Turnhalle Sonnenweg. E-Mail vom 06.11. sagt selbst, dass die Vollmacht fehlt | Soll stimmt. Die Lösung steht im E-Mail-Verlauf |
| N05 | Genehmigung Anlage E: nur 17 06 04 und 17 09 04. Angebot Anlage F: 17 06 03* zugelassen, Heizwert und Chlorgehalt verlangt; beides fehlt in der Analyse | Fundstellen stimmen. Genehmigung der Anlage F fehlt im Soll (M7). Schlüssel und Menge fachlich zu klären (M11). „Checkliste: nein“ angreifbar (M8) |
| N06 | Brief: Zahl der Einzelproben unklar. Protokoll: 12 Einzelproben, vier Sektoren. E-Mail vom 11.11.: Protokoll nicht angehängt | Soll stimmt. Status „aufbereitet“ gegen BL 2B 1.4 (M7) |
| N07 | Brief: 17 06 04 nicht plausibel. Analyse: Herstellungsjahr unklar, KI-Index nicht bestimmt. Schlüsselpaar passt zu „gerade bei Spiegeleinträgen“ (BL 1B 1.6a) | Fundstelle stimmt. Soll unvollständig (M7) |
| N08 | Brief: Unterschrift fehlt; Anmerkung: Alter der Analyse zum Entsorgungsbeginn. Analyse 09.01.2026, Beginn frühestens Februar 2027: dann älter als ein Jahr. Bei Einreichung am 13.11.2026 noch nicht | Rechnung stimmt. Stichtag und zweiter Grund: M9. „strittig“ ist nach BL 2B 1.4 „ja“ (M8) |

### Typ-Prüfung
- **Testsatz 1:** Die Einstufung „Agent, bedingt“ für S50 hängt allein an A9 und A9 allein an F21. Nach S1 steht der Weg je nach Lesart der Vorgabe fest oder nicht. Die Vorgabe selbst nennt die Grenze: „Eine dreistufige feste Suche wäre auch ein Workflow“ (Benchmarks Z. 78). F21 braucht keine dritte Stufe, sondern nur einen anderen Abgleich. Stand heute belegt der Testsatz keinen Agent-Anteil.
- **Testsatz 2:** Hier wird in beide Richtungen falsch eingestuft. Zu viel Agent: N05 und N08 lösen feste Prüffolgen (M8). Zu wenig Agent: Der Testsatz nimmt dem Fall alles, was das Register als offenen Schritt nennt (ermitteln, welche Unterlagen bei Labor, Entsorger oder Bauherr fehlen, und sie zusammentragen; S14, GF 2B 1.8), und legt eine fertige Akte hin. Ein fester Ablauf, der alles liest, ist dann kein Beleg gegen den Agenten.

### Konsistenz
- Problem-IDs S14, S50, DF25 und die Codes stimmen mit Register und Lückenliste überein.
- „Analyse älter als ein Jahr“ liegt laut Benchmarks Z. 188 bewusst nicht im Bericht-PoC und gehört zur SBB. Testsatz 2 hält sich daran.
- „Materialien trennen“: Soll und Benchmarks gegen S50 und [[Agent oder Workflow je Einsatzbereich]] (L8).
- Zwei falsche Zahlen gegenüber Benchmarks Abschnitt 5 (M1).
- Der SBB-Test liegt außerhalb von Entscheidungslog #6. Die Notiz sagt das selbst („Offen“ 5). Benchmarks Regel 1 verlangt für Änderungen am Benchmark einen Eintrag im Log; der fehlt.
- Regel „neueste Information gilt“: kein Verstoß gefunden.

### Was für Vergleich und Auswertung fehlt
1. **Varianten für Testsatz 2:** feste Checkliste und Agent, vorab festgelegt wie V0+ in Benchmarks Abschnitt 3, von verschiedenen Personen gebaut.
2. **Ausgabeformat und Statuswerte für Testsatz 2**, verbindlich wie Anhang A.
3. **Auswerter für beide**, vorab an einer perfekten und einer fehlerhaften Scheinlösung geprüft (Benchmarks Z. 140). Für Testsatz 2 dazu die Regel für Freitext und Zusatzeinträge.
4. **Schwellen und eine gemeinsame Messgröße.** Testsatz 1 zählt „Fundstelle unter den ersten 5“, Testsatz 2 „Unterlage mit Status“. Vergleichbar wäre: Zahl der Fälle, die die feste Variante nicht löst und der Agent löst, je Testsatz, bei gleichen Regeln.
5. **Fallzahl.** Trennen können heute ein Fall in Testsatz 1 (F21) und höchstens zwei in Testsatz 2 (N05, N08). Das trägt keine Entscheidung. Nötig sind je Testsatz mehrere Fälle, die die feste Variante nach Bauplan nicht löst, und Fälle, die sie löst.
6. **Läufe, verdeckter Teil, Bewerter:** drei Läufe je Fall, verdeckte Fälle, zwei Bewerter ohne Kenntnis der Variante (Benchmarks Regel 7, Z. 147–149). Für Testsatz 2 fehlt alles davon.
7. **Was der Vergleich nicht liefern kann:** Häufigkeit (DF25, für S14 ebenso ungezählt) und Zeit. Ohne beides entscheidet der Test nur die Typfrage, nicht den Nutzen.

### Gegenpositionen
| Befund | Stärkster Einwand | Wie entkräften |
|---|---|---|
| (a) „S14 ist der stärkste Agent-Fall“ ([[Agent oder Workflow je Einsatzbereich]] Z. 19) | Blanco nennt sechs feste Gründe (BL 1B 1.6a) und fünf feste Optionen (BL 2B 1.3). Zu jedem Grund gehört eine bekannte Prüfung; Alter der Analysen, Vollständigkeit und Formales nennt er selbst als delegierbare Prüfschritte (BL 2B 1.4). Das ist eine Fallunterscheidung mit sechs Ästen, also ein Workflow. Der offene Teil (Stellung nehmen, Einstufung, Abwägung „Zeit, Geld, Risiko“) bleibt beim Menschen (GF 2B 1.3) und trägt den Typ nicht. Der einzige geschilderte Fall mit wechselndem Weg ist der EPS-Fall (BL 1C 1.2), ein „Horrorbeispiel“, kein Normalfall | Frage an Blanco: Wie viele Nachforderungen im Jahr, und bei wie vielen reichte es, die genannte Unterlage nachzureichen? Wo liegen die Unterlagen (eine Akte oder verstreut)? Dazu ein Test, in dem eine feste Prüffolge je Grund gegen den Agenten antritt, an einer Akte, die nicht vorsortiert ist |
| (a) Gegenrichtung: „Der Bau zeigt, dass S14 kein Agent-Fall ist“ (`Testsätze.md` Z. 74) | Die Fälle hat gebaut, wer sie auswertet. Die Akte ist vorsortiert, vollständig benannt und passt in einen Aufruf. Das Register begründet den Agent-Typ mit dem Ermitteln und Zusammentragen bei Labor, Entsorger und Bauherr (S14, GF 2B 1.8). Genau das verbietet der Test („nichts versenden“) oder nimmt es vorweg. Sechs von acht ist eine Aussage über den Generator | Z. 74 als Annahme kennzeichnen. Echte Nachforderung „inklusive Schreiben“ bei Blanco anfragen (BL 2B 1.5 bietet sie an) |
| (b) „Die Testsätze taugen, um zwischen den zwei Ansätzen zu entscheiden“ | Sie messen Verschiedenes mit verschiedenen Regeln: Testsatz 1 hat Varianten, k und eine Typfrage, Testsatz 2 hat nichts davon. Je Testsatz trennt ein einziger selbst gebauter Fall, und in Testsatz 1 kippt er mit der Schreibweise des Abgleichs (S1). Die Eingaben verraten die Gruppe (S2). Häufigkeit und Zeit fehlen, also die Größen, an denen der Nutzen hängt. Der Autor entscheidet, kennt das Soll und hat ein Interesse am Ergebnis | S1 bis S3 beheben; gleiche Varianten, gleiche Regeln und ein Auswerter für beide; Fälle von einer Person, die nicht entscheidet; verdeckter Teil. Die Entscheidung auf die Typfrage begrenzen und den Nutzen getrennt über Blancos Häufigkeiten begründen |
| „F21 zeigt, dass der offene Weg etwas bringt“ | Eine feste Suche, die Teilzeichenfolgen abgleicht, findet F21 auf Rang 5. Der Unterschied liegt im Abgleich, nicht im offenen Weg | Abgleich in der Vorgabe festlegen, F21 umbauen, zweiten Fall bauen (S1) |
| „Die nicht klärbaren Fälle prüfen, ob der Baustein aufhört“ | Zwei der drei erkennt man an der leeren Notiz. Ein Baustein, der bei Notizen ohne Verweis abbricht, besteht A2 in F03 und F11, ohne etwas gesucht zu haben | Notizen mischen (S2); nicht klärbare Fälle mit Verweisen, klärbare ohne |

**Wer nachbessert:** der Autor der Testsätze (Projektmanager) für S1–S3, M1–M10 und L1–L7. Benchmarks Abschnitt 3 und Anhang A ändert der Nutzer über das Entscheidungslog (S1, M5, L8). M11 und der Stichtag in M9 gehen an Blanco oder die Persona Blanco.

Dateien:
- `C:\Users\zaole\Documents\Shadinsky\05 Lösungsansätze\Oles Lösungsansatz\Testsätze\Testsätze.md`
- `C:\Users\zaole\Documents\Shadinsky\05 Lösungsansätze\Oles Lösungsansatz\Testsätze\generator\erzeuge_testsaetze.py`
- `C:\Users\zaole\Documents\Shadinsky\05 Lösungsansätze\3 Konzept & PoC\Benchmarks PoC.md`
- `C:\Users\zaole\Documents\Shadinsky\03 Interviews\Iteration 1\Volltext\` (Blanco, Schadinsky)
