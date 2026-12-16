---
typ: entscheidungsvorlage
tags: [pilot, empfehlung, go-no-go, risiken, erweiterung, codex, business-case]
stand: 2026-12-16
status: Entwurf, Ergebnis Projektmanager + Codex (GPT-6.3-Astra, Stufe max, 3 Runden); nicht vom Prüfer geprüft; Team entscheidet
grundlagen:
  - "[[Empfehlungsschreiben an Schadinsky – Entwurf 1]]"
  - "[[Kostenrechnung Team-Workflow]]"
  - "[[Leitplanken für KI-Agenten]]"
  - "[[Entscheidungsvorlage Asbest-Regel]]"
  - "[[Datenvertrag Team-PoC]]"
---

# Pilotempfehlung: Ja oder Nein?

**Frage (Elouan, 16.12.):** Empfehlen wir Schadinsky, mit unserem n8n-Workflow (Teilgutachten Asbest, nur Berlin) einen Pilot zu starten? Dazu Risiken und Erweiterungen.

Bezug: Auftragsschritt 3 (PoC prüfen) und 4 (Eckpunkte Dauerbetrieb).

## Ergebnis

**Ja, als gestuftes Ja: Ja zur Vorbereitung jetzt, Live-Start erst nach bestandenen Toren, heute kein Ja zum Dauerbetrieb.**

Codex und Projektmanager kamen unabhängig voneinander zu „Ja unter Bedingungen“ und haben sich in drei Runden auf die Tore geeinigt. Die simulierten Sichten von GF, CFO und BL sagen ebenfalls „Ja unter Bedingungen“ (keine Quelle, nur Hinweis; ihre Interview-Codes sind im Volltext geprüft).

## Warum Ja

1. **Das Problem ist groß und belegt.** Rund 320 Standardberichte im Jahr (CFO 1B 3.1) zu je 7,5–8 h (BL 1B 3.2c) sind rund 2.400–2.560 PL-Stunden (E). Der GF setzt den Bericht auf Platz 1 (GF 2B 1.1).
2. **Das Geldrisiko ist klein.** Extern fließen rund 700–1.000 € (E, [[Kostenrechnung Team-Workflow]] §4), Grenze 10.000 € (CFO 1A 1.1). Der große Posten ist Arbeitszeit: 200 Pilotstunden, gut 12.000 € (CFO 1B 3.4d).
3. **Nur der Pilot liefert die fehlende Zahl.** Alle Ersparnisse sind geschätzt (A). Die CFO verlangt selbst eine Vorher-Nachher-Messung an 20–30 echten Vorgängen (CFO 1A 1.4).
4. **Die Technik läuft im Grundsatz.** Gesamttest 16.12.: Laborbericht → Werte → Zuordnung → Bewertung → Entwurf → Korrekturmeldung, einmal mit erfundenen Daten durchgelaufen; Widerspruch der Parallelproben P-075/P-076 erkannt (`06 Abgabe/Nachlesen/test-gesamtkette-1612.md`).

## Warum kein Ja zum Dauerbetrieb: die Mindestmenge

Neues Argument von Codex, vom Projektmanager und der CFO-Sicht nachgerechnet.

**Zusammenhang:** Damit sich die Einführung in 18 Monaten bezahlt macht (CFO 1B 3.4b), muss der Workflow jedes Jahr eine bestimmte Zahl freier PL-Stunden schaffen. Diese Stunden kommen nur aus Berichten, die er bearbeiten kann: Berlin und mit Asbest-Teil. Wie viele das sind, hat niemand gezählt ([[Widersprüche & Datenlücken]] UA24, UA25). Die 320 sind alle Standardberichte aus Rahmenverträgen (CFO 1B 3.1).

**Rechenweg am Beispiel (CFO-Obergrenzen, mittlerer Fall):**
- Laufende Kosten 16.910 € im Jahr, Einführung 14.144 € (E, [[Kostenrechnung Team-Workflow]] §3–4).
- Für 18 Monate muss die Einführung zu zwei Dritteln im ersten Jahr zurückfließen: 14.144 € × 12/18 = 9.429 €.
- Nötiger Deckungsbeitrag im Jahr: 16.910 € + 9.429 € = 26.339 €.
- Eine freie Stunde bringt im Mittel 0,65 × 72 € = 46,80 € (65 % werden verkauft, je 72 €, CFO 1B 3.4b).
- Nötige freie Stunden: 26.339 € ÷ 46,80 € = **rund 563 h im Jahr** (E).
- Bei 1,8 h Ersparnis je Bericht braucht das 563 ÷ 1,8 = **313 passende Berichte**, also 98 % aller 320.

| Kostenansatz (mittlerer Fall) | nötige freie h/Jahr | passende Berichte bei 1,5 h | bei 1,8 h | bei 2,2 h |
|---|---|---|---|---|
| CFO-Obergrenzen | 563 | 376 | 313 | 256 |
| CFO-Werte ohne Schulung | 456 | 304 | 254 | 208 |
| eigene Schätzung (hier greift die 400-h-Hürde, CFO 2B 1.5) | 400 | 267 | 223 | 182 |

Alle Werte E, vereinfacht mit festen laufenden Kosten. Allein die laufenden Kosten zu decken (CFO 2B 1.4: „ab dem ersten Monat“) braucht mit CFO-Obergrenzen bei 1,5 h schon rund 241 passende Berichte (E).

**Folge:** Der Asbest-Teil allein trägt den Dauerbetrieb wahrscheinlich nur, wenn sehr viele Berichte passen oder Schulung und Betreuung deutlich unter den Obergrenzen bleiben. Der größere Nutzen liegt im Ausbau auf den ganzen Bericht. Der GF misst Erfolg selbst als „Kostet der heute einen Arbeitstag und danach einen halben, bin ich dabei“ (GF 2B 1.2). Das schafft nur der ganze Bericht. Die CFO nennt zusätzlich rund 60 gleichartige Berichte für private Kunden, will aber ausdrücklich mit 320 gerechnet haben (CFO 1B 3.1).

**Zwei getrennte Entscheidungen (Einigung mit Codex):**
- Asbest dauerhaft einsetzen nur, wenn Asbest allein die CFO-Kriterien erfüllt.
- Verfehlt Asbest allein Tor 0, wird der Ausbau auf den ganzen Bericht **vor** dem Pilot grob beziffert (Ausbaukosten und Zusatznutzen ohne Doppelzählung). Ohne diese Zahl kein Pilot. Eine unbezifferte Ausbauchance rechtfertigt die Pilotstunden nicht.

## Die Tore

| Tor | Was passiert | Bestanden, wenn |
|---|---|---|
| **0 Zählen und Kosten** | Am Schreibtisch, ohne Workflow: passende Berichte 2025 zählen (Berlin, mit Asbest; Laborrechnungen von Labor A geben nur eine Obergrenze, weil Labor A auch KMF misst, BL 1B 3.4a). CFO und Blanco legen Schulung und Betreuung als Budget fest. Bezug der 30 % festlegen | die nötige Ersparnis je Bericht (nötige freie h ÷ gezählte Berichte) liegt bei höchstens rund 2,2 h; sonst erst Ausbau beziffern |
| **1 Startfreigabe** | Asbest-Regel nach Muster korrigiert und von Blanco freigegeben; KI auf EU-Anbieter mit hartem Kostendach (CFO 1C 1.1); Tavily (US-Websuche) aus; Datenschutzberater (GF 1B 3.5); Versicherer schriftlich (GF 1B 3.1b); Zustimmung der Auftraggeber (CFO 1B 3.3); eigener Pilotordner statt Umzug aller Projektordner (CFO 1B 3.2a); Formular mit Zugangsschutz, Protokoll, wer welchen Entwurf erzeugt; Abbruchkriterien von GF, CFO und Blanco unterschrieben (GF 1B 3.1a) | alles erledigt |
| **2 Nachweis (parallel)** | Baseline: heutige Zeit je passendem Bericht, startet sofort nach Tor 0 und läuft, bis 20 Fälle da sind (CFO 1A 1.4) · Rückwärtstest: 5 anonymisierte Altprojekte, davon 3 schwierige (Parallelprobe positiv/negativ BL 2B 1.5; „Spuren“ oder < 0,1 % mit PAK daneben, Muster P02; Labor C ohne Projektnummer BL 1B 3.4b). Das erwartete Ergebnis legt Blanco vorher fest, aus Laborbericht, Altgutachten und gültigem Regelstand, denn auch Altgutachten können Fehler enthalten (BL 1B 3.5b). Altfälle erst nach Datenschutzfreigabe (GF 1B 3.4b) | kein unmarkierter Fehler, keine falsche Zuordnung, jeder Asbestnachweis rot sichtbar (bei widersprüchlichen Parallelproben zusätzlich Klärstatus), fehlende Pflichtdaten sperren den Entwurf |
| **3 Live-Pilot** | höchstens 3 Monate, Blanco plus ein, zwei PL, ein Tag pro Woche je Person (GF 2B 1.4a). Zwei Wochen Schatten, dann arbeitet der PL vom Entwurf aus (Messdesign unten) | Abbruch beim zweiten unmarkierten Wert- oder Zuordnungsfehler (GF 1B 3.1a) |
| **4 Dauerbetrieb** | Go/No-Go | Payback ≤ 18 Monate, ≥ 400 freie PL-h, ≥ 30 % Ersparnis, Kosten ab Monat 1 gedeckt, keine höhere Fehlerquote (CFO 2B 1.4, 2B 1.5); Wartung durch einen Dienstleister gesichert. Nach 6–12 Monaten prüfen, ob die Stunden in Aufträgen landen (CFO 1B 3.5b) |

**Messdesign im Live-Pilot** (Widerspruch aus der CFO-Sicht): [[Kostenrechnung Team-Workflow]] §4 sagt „Der PL schreibt seinen Bericht wie immer und vergleicht ihn mit dem Entwurf“. So entsteht keine Nachher-Zeit. Die CFO verlangt aber, dass die Prüfung jedes Entwurfs in die Nachher-Messung gehört (CFO 1B 3.4c), und der GF bricht ab, wenn „das Prüfen eines Entwurfs nach sechs Wochen Eingewöhnung immer noch länger dauert als das Selberschreiben“ (GF 1B 3.1a). Parallelbetrieb heißt beim GF: „Nichts geht ungeprüft an Kunden oder Behörden“ (GF 2B 1.4a). → **Einigung (Runde 3):** zwei Wochen Schattenbetrieb (vergleichen, A), danach arbeitet der PL vom Entwurf aus. Gemessen wird die ganze Bearbeitungszeit mit Prüfung, Korrektur und Nacharbeit. Die Vier-Augen-Prüfung bleibt. Der Nutzen im Pilot zählt für den Payback nicht (CFO 1B 3.4a/c, GF 2B 1.4a). [[Kostenrechnung Team-Workflow]] §4 ist entsprechend zu ändern.

**Zeitfenster:** 3 Monate sind 13 Wochen. Würde man erst nach 6 Wochen Eingewöhnung messen, sähe das ganze Büro noch rund 43 Berichte (320 ÷ 52 × 7, E); für 20 Messfälle müsste knapp jeder zweite passen. Die 6 Wochen sind aber ein Prüfzeitpunkt für den Abbruch, keine Wartezeit für die Messung (GF 1B 3.1a). **Einigung:** Messung ab Woche 3, Lernkurve getrennt ausweisen. Dann bleiben rund 11 Wochen, rund 68 Berichte im Büro; für 20 Messfälle muss knapp jeder dritte passen (E). Die Baseline sieht in 4 Wochen nur rund 25 Berichte (E); sie startet deshalb sofort nach Tor 0 und läuft, bis 20 passende Fälle da sind. Der Pilot wird nicht verlängert (GF 2B 1.4a). Tor 0 prüft also auch, ob genug Fälle für die Messung da sind.

## Risiken

| # | Risiko | Eintritt / Schaden (A) | Gegenmaßnahme | Wirkung |
|---|---|---|---|---|
| 1 | **Asbest falsch dargestellt.** Im Gesamttest werden P-072 (Chrysotil 250 mg/kg) und P-074 (600 mg/kg) „Kein Befund“ und grün, weil Regel A03 nur den Abfallwert 1.000 mg/kg (0,1 Ma.-%) prüft. Das Muster sagt: „jeder Nachweis = asbesthaltig nach GefStoffV/TRGS 519, abfallrechtlich gefährlich ab 0,1 Ma.-%“, Ampel rot = nachgewiesen ([[Muster – Kurzbericht Schadstofferkundung]] Z. 44, 50). Der [[Datenvertrag Team-PoC]] (Z. 131) regelt nur die Schreibweisen „Spuren“ und „< 0,1 %“; die setzt der Code richtig auf `Prüfung erforderlich` (Export 16.12., Knoten „Asbest-Prüfungen (Flo)“, Z. 608–626). Für eine Zahl unter 0,1 % mit Nachweis fehlt eine Regel. Die Statusseite erklärt es, die Zeile im Entwurf bleibt grün (Knoten „K2 Gutachten HTML bauen“) | hoch / sehr hoch; „Ein falscher Grenzwert im Bericht kostet mehr als jede Ersparnis“ (GF 1A 1.4) | zwei Aussagen wie in der [[Entscheidungsvorlage Asbest-Regel]]: A asbesthaltig (rot bei jedem Nachweis), B Gehalt ≥ 0,1 % (unter 0,1 %: gelb, Einstufung durch PL); Blanco gibt frei | blockiert den Start |
| 2 | **Datenschutz.** Im Test laufen Claude, Gemini und Tavily über US-Dienste. Echte Daten in den USA: nein (GF 1B 3.4b); AVV, EU, kein Training (GF 1B 3.4a). Kostendach bisher nur bei Mistral belegt | hoch / sehr hoch | EU-Endpunkt mit hartem Kostendach, Tavily aus, Datenschutzberater | blockiert den Start |
| 3 | **Zu wenig passende Berichte** (siehe Mindestmenge) und Nachfrage: nur 290–840 h verkaufbar (A, [[Kostenrechnung Team-Workflow]] §2) | hoch / hoch | Tor 0; Ausbau beziffern; Verkauf nach 6–12 Monaten prüfen | blockiert, wenn Tor 0 scheitert |
| 4 | **Echte Laborberichte.** Jedes Labor mit eigenem Layout (BL 1A 1.3); Labor C lässt die Projektnummer weg und kürzt Probennummern (BL 1B 3.4b); Berichte kommen per Mail an den einzelnen PL, nicht an ein Sammelpostfach (BL 1B 3.4b); Korrekturberichte können im Workflow gesperrt werden (Codex, Codelektüre: „Berichtsversionen prüfen“) | mittel bis hoch / hoch | Rückwärtstest mit schwierigen Fällen; fester Pilotordner; Labor A und B um CSV/Excel bitten | begleitet |
| 5 | **Messung entscheidet nicht.** 20 Fälle trennen 1,5 von 1,8 h kaum ([[Kostenrechnung Team-Workflow]] §5b); Zeitfenster knapp (oben) | hoch / mittel | Baseline früh und lang, Ziel 30–40 Fälle, festes Ende der Messung: bleibt es nach 3 Monaten unsicher, kein Dauerbetrieb | begleitet |
| 6 | **Wartung ohne das Studententeam.** Der Gesamt-Workflow hat 176 Knoten, davon 61 mit eigenem Code (E, Export 16.12.); keine IT-Abteilung (GF 1A 1.4); externe Betreuung höchstens 3.000 €/Jahr (CFO 2B 1.4) | hoch / hoch | vor dem Dauerbetrieb Übergabe an einen Dienstleister, der Wiederherstellung und Updates ohne uns vorführt; Testsuite und Doku mitgeben | blockiert den Dauerbetrieb |
| 7 | **Engpass Blanco.** Er prüft heute 6 von 10 Standardberichten selbst (BL 1B 3.2a); im Pilot trägt er die Hälfte der 200 Stunden (CFO 1B 3.4d), rund 8 h pro Woche | mittel / mittel | Pilotteam klein, Stunden fest einplanen | begleitet |

## Erweiterungen

| # | Erweiterung | Nutzen / Aufwand (A) | Voraussetzung | Agent oder Workflow |
|---|---|---|---|---|
| 1 | **CSV/Excel direkt von Labor A und B.** Die beiden „könnten“ liefern, rund 80 % der Proben (BL 1B 3.4a), „nur nie konsequent genutzt“ (BL 1A 1.3) | hoch / gering | sofort anfragen; feste Spaltenzuordnung, denn heute schickt der Workflow auch CSV/Excel an die KI (Codex, Codelektüre „Wie lesen?“) | Workflow, weniger KI, weniger Lesefehler |
| 2 | **Weitere Parameter bis zum ganzen Kurzbericht** (PAK, PCB, Schwermetalle). Bei 30 % des ganzen Berichts 720–768 h im Jahr (E, [[Empfehlungsschreiben an Schadinsky – Entwurf 1]] §6) | sehr hoch / hoch | freigegebene Regeln je Parameter, Kosten beziffert (UR44); „Auftragsdaten zuordnen“ filtert heute fest auf Asbest | Workflow |
| 3 | **Zuordnungs-Agent für Problemfälle** (Labor C ohne Projektnummer). Erst feste Regeln über die Laborauftragsnummer; was offen bleibt, sucht ein Agent in bauAV, mobiplan und Mail, legt einen Beleg vor, der PL bestätigt. Blanco: „Das ist für euren Agenten der spannendste Fall!“ (BL 1B 3.4b) | mittel / mittel | Problemfälle häufig genug (zeigt der Pilot) | **Agent**, weil der Suchweg vorher nicht feststeht |
| 4 | **Grenzwert-Agent** (Prototyp gebaut): sucht fehlende Grenzwerte auf amtlichen Seiten, PL bestätigt | mittel / hoch | Ausbau; Websuche in der EU; Freigabe durch Blanco, immer mit freigegebener Tabelle und Stand (BL 1B 3.5b) | **Agent** |
| – | Statusseite „Zwischenstand per Klick“ (Prof 10.12.) ist schon angelegt; Nutzen nicht beziffert (UA23) | – | – | Workflow |

## Änderungen am Empfehlungsschreiben (für Entwurf 2)

Das Schreiben hat schon rund 9.800–10.000 Zeichen. Jede Ergänzung braucht eine Kürzung.
1. **Einstieg und §7:** gestuftes Ja mit Tor 0; Dauerbetrieb nur, wenn Asbest allein die CFO-Kriterien erfüllt, sonst Ausbau beziffern; festes Ende der Messung.
2. **§4 ist überholt:** Gesamttest 16.12. aufnehmen; P-072/P-074 offen nennen; „Word-Entwurf nach Ihrer Vorlage“ ersetzen, denn ausgegeben werden HTML-Entwürfe, die Bearbeitung in Word ist nicht getestet (`06 Abgabe/Nachlesen/test-zuordnung-entwurf-1512.md` L07).
3. **§3 und §5:** nötige Ersparnis von der Zahl passender Berichte abhängig machen statt fester 1,8 h; im Pilot arbeitet der PL vom Entwurf aus; Kostensicht in einem Satz (480 h × 60 € = 28.800 € interner Zeitwert, nicht zum Deckungsbeitrag addieren; CFO 1A 1.4 verlangt beide Sichten); kurze Risikoliste.

## Für TP 1

- P-075/P-076 als Stärke zeigen: Widerspruch erkannt, der Mensch entscheidet (BL 1B 3.5a: positiv gegen „nicht nachgewiesen“ ist „immer widersprüchlich“).
- P-072/P-074 nicht als richtig vorführen, sondern selbst als gefundenen Fehler mit Startbedingung nennen. Die GF-Sicht (simuliert) stellt genau das als erste Frage: „Wer hat entschieden, dass unter 1.000 mg/kg ‚Kein Befund‘ steht, und kennt Herr Blanco das?“
- Die 7 Monate Payback (eigene Schätzung) nicht als Botschaft verwenden, die 14.000 € nicht als vollständig darstellen (offene Posten: EU-Umstellung, Ablage, Zustimmungen, Reparaturen). Sonst Nein der CFO-Sicht (simuliert).

## Verlauf der Diskussion mit Codex

- **Runde 1 (unabhängig):** Codex „Ja unter Bedingungen“, fand P-072/P-074 selbst, brachte die Mindestmenge, Tavily trotz Log #30 in der Rechnung, HTML statt Word, fehlende Kostensicht.
- **Runde 2 (Gegenrede):** Codex korrigierte „Bundesobjekte ausschließen“ (gilt nur für Blancos Testfälle, BL 2B 1.5). Codex änderte: Baseline und Rückwärtstest parallel; CSV/Excel vorziehen; Zuordnungs-Agent vor Grenzwert-Agent. Codex widersprach: Die Erfolgswahrscheinlichkeit von 30–35 % des Projektmanagers ist unbegründet (gestrichen); Wiederverwendung begrenzt, weil die Zuordnung fest auf Asbest filtert. Codex schlägt als Entscheidungsregel vor: Die untere 95-%-Grenze der gemessenen Ersparnis muss die Schwelle erreichen.
- **Runde 3 (Punkte aus den Stakeholder-Sichten):** Einigung auf das Messdesign (Schatten, dann vom Entwurf aus), Messung ab Woche 3 mit getrennter Lernkurve, drei schwierige Altprojekte mit Soll von Blanco, Vorgehen für TP 1. Codex korrigierte den Projektmanager: Der Datenvertrag wird nicht verletzt, denn er regelt nur die Schreibweisen „Spuren“ und „< 0,1 %“, und die behandelt der Code richtig; falsch dargestellt sind die Zahlenwerte (im Code nachgeprüft). Schlusssatz Codex: „Unser Urteil bleibt unverändert – Ja zur Vorbereitung, Live-Pilot unter Bedingungen, keine Dauerfreigabe heute, kein strategischer Dissens mehr.“
- **Offen geblieben (kein Dissens, nur nicht entschieden):** Entscheidungsregel nach dem Pilot. Codex: untere 95-%-Grenze der gemessenen Ersparnis muss die Schwelle erreichen; bisher im Team: drei Zonen um 1,8 h ([[Kostenrechnung Team-Workflow]] §5b). Die strengere Regel verhindert ein falsches Go, macht aber ein Go seltener. Die CFO-Sicht (simuliert) verlangt dazu Zonengrenzen aus der gemessenen Streuung, vor dem Live-Pilot unterschrieben.

Wortlaut der drei Codex-Antworten: [[Codex-Pilotempfehlung-20261216]].

## Offen

- Die Asbest-Regel ist Teamsache (Jassin, Carlo); die Entscheidungsvorlage steht seit 11.12. offen (UR33). Wie LAGA M 23 „Spuren“ und „< 0,1 M.-%“ wertet, ist ungeprüft.
- Codex-Funde aus Codelektüre (Berichtsversionen, CSV zur KI) sind nicht durch einen Lauf belegt.
- Ob das Team diese Empfehlung übernimmt, ist nicht entschieden (kein Eintrag im [[Entscheidungslog]]).
