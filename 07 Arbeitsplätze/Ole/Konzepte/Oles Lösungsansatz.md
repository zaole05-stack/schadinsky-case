---
typ: arbeitsstand
tags: [phase-3, lösungsansatz, ranking, einsatzbereiche, ole]
stand: 2026-11-28
status: entwurf
---

# Oles Lösungsansatz

Teil von [[Arbeitsplatz Ole]] (`07 Arbeitsplätze/Ole/Konzepte/`), angelegt am 28.11.2026. Hier wird ein eigener Lösungsansatz ausgearbeitet. **Entwurf, ungeprüft:** weder der Prüfer noch die Personas (GF, CFO, BL) haben ihn gesehen. Maßgeblich für das Team bleiben [[Kandidaten Einsatzbereiche]], [[Bewertungsmatrix]] und [[Konzept B2 – Bürozeit der PL senken]], bis das Team etwas anderes entscheidet ([[Entscheidungslog]] #6: K1 gewählt).

## 1 Ausgangspunkt: Ranking von drei Ansätzen
Kriterien von Ole: Kosten, Aufwand, Umsetzbarkeit und Wirkung im Problemnetz, **ohne dass der Nutzen an anderer Stelle hängen bleibt**.

| | **Rang 1 Bericht** (EB1) | **Rang 2 Entsorgung + Nachweise** (EB3 + Vorprüfung + SBB-Nachforderung) | **Rang 3 Wissensassistent** (EB2) |
|---|---|---|---|
| Was | Laborwerte übernehmen, prüfen, Entwurf in der Vorlage; Agent nur für Klärfälle (S50) | Entsorger anfragen, Preisspiegel, Nachweise vorprüfen, SBB-Nachforderung vorbereiten (S10, S14) | Suche in Vorschriften und Altgutachten mit Quellenangabe |
| Knoten im Netz | B1, B3a, B10 ganz; B2, C4 teilweise (Kette Bürozeit) | B6, B11 ganz; B5, B3b, E1 teilweise (Entsorgungs-Schleife) | C3 ganz; A3, A4 teilweise (Kette Wissen) |
| Wirkung bei 30 % | 600–1.399 h/Jahr | 219–548 h/Jahr (E), davon Anfragen allein 108–225 h | Rückfragen 115–230 h; Recherchezeit nie beziffert |
| In Euro, Kostensicht 60 €/h (E) | 36.000–83.940 € | 13.140–32.880 € | 6.900–13.800 € |
| 400-h-Hürde | ja, ab 167 Berichten/Jahr | nur mit Nachweis-Teil, der vorläufig ist | nicht nachweisbar |
| Kosten | Einführung 22,5–28,7 T€, laufend bis 20,2 T€/Jahr | trägt sich nicht als eigenes Projekt, nur auf schon bezahlter Plattform | nicht gerechnet; vermutlich am niedrigsten (A) |
| Payback | ≤ 12 Monate ab 233–360 Berichten/Jahr | 16,5 Monate im besten Fall, sonst keiner | nicht rechenbar |
| Aufwand | mittel: Benchmarks und Testsatz angelegt | hoch: viele Bausteine, externe Partner, Laborauftrag über bauAV (im Pilot tabu) | technisch klein, aber Wissen muss aufbereitet werden |
| Agent-Anteil | schmal, Häufigkeit ungezählt (DF25) | am stärksten belegt (S14; BL 1B 1.3) | keiner, RAG |

Kennung: (E) = selbst errechnet aus Vault-Zahlen, (A) = Annahme. Quellen der Zahlen: [[Ansatzpunkte W1]], [[Konzept B2 – Bürozeit der PL senken]], [[Bewertungsmatrix]], [[Agent oder Workflow je Einsatzbereich]]. Die Berichtsmenge (250–500/Jahr) ist eine Annahme; die Antworten aus Runde 3 fehlen.

## 2 Was den Nutzen jeweils aufhält
Aus [[Einflüsse & Blockaden]], Abschnitte 4.2–4.4.

**Bericht**
- Prüfung des Entwurfs kann die Ersparnis aufzehren (BL 1A 1.5).
- Ob aus freien Stunden Aufträge werden, sieht man erst nach einem Jahr (GF 2B 1.2). Sicher ist nur die Kostensicht.
- Ohne Baseline keine Empfehlung der CFO für den Dauerbetrieb (CFO 2B 1.2).
- W3 wird nicht besser: Berichte liegen, weil Baustellen Vorrang haben (BL 1B 1.1b).

**Entsorgung + Nachweise**
- Bei gefährlichen Abfällen sagt gut die Hälfte der Entsorger ab; der Bauherr entscheidet (BL 1B 1.3). SBB-Wartezeit 2–4 Wochen.
- Der Aufwand steckt in einer Pauschale, die ihn nie deckt (GF 2B 1.1): Der Ansatz senkt Verlust, bringt keinen Umsatz.
- Vergabeempfehlung und Behördenkontakt bleiben beim Menschen.

**Wissensassistent**
- Einarbeitung dauert 1,5–2 Jahre, die Wirkung kommt spät.
- Freigabe bleibt bei Blanco. Niemand hat Zeit, Wissen aufzuschreiben.
- Nur ein internes Projekt zur Zeit (GF 1B 1.6a).

**Befund:** Kein Ansatz ist frei von Blockaden. Beim Bericht sind sie intern und lassen sich bearbeiten (Prüfzeit getrennt messen, B10 vorziehen, Baseline zuerst). Bei der Entsorgung liegen sie außerhalb der Firma.

## 3 Offene Spannung
Der Auftrag verlangt KI-**Agenten**. Rang 1 hat den schwächsten Agent-Fall, Rang 2 den stärksten. Bisherige Linie: Bericht als Workflow mit Agent-Baustein, dessen Zusatznutzen der PoC misst ([[Benchmarks PoC]]).

**Stand 28.11.2026:** Die Spannung ist entschärft. Laut Dozent darf die Lösung ein Workflow sein ([[Entscheidungslog]] #19, mündlich, ohne schriftlichen Beleg).

## 4 Oles Ansatz
Festgelegt von Ole am 28.11.2026 (grill-me). Mit der Gruppe noch nicht abgestimmt.

- **Welches Problem zuerst?** Der Bericht (EB1, Rang 1).
- **Welcher Ansatz?** Ein **Workflow**: Laborwerte übernehmen, prüfen, Entwurf. Rote Fälle klärt der Mensch (Variante V0 in [[Benchmarks PoC]]).
- **Was ist daran ein Agent?** Vorerst nichts. Der Agent-Baustein für Klärfälle (S50) ist **zurückgestellt**. Er kommt nur dazu, wenn ein Test zeigt, dass er mehr findet als eine feste Suche. Reicht die Zeit bis zum 05.12. nicht, steht er als Ausbaustufe im Dauerbetrieb.
- **Warum Workflow?** Größter Hebel (600–1.399 h/Jahr bei 30 %), leichter zu testen, und dem GF ist Kontrolle wichtig (GF 2B 1.3).
- **Abweichung von der Teamlinie:** V0+, V1 und die Typfrage A9 (Log #16–#18) ruhen. Das muss die Gruppe bestätigen.
- **Wie wird verhindert, dass der Nutzen hängen bleibt?** Durch die Reihenfolge in 4.1: erst Gegenleser (nicht blockiert), dann Vorausfüller. Baseline (C1) bleibt Bedingung der Firma (CFO 2B 1.2).

### 4.1 Entwurf: Laborwerte-Workflow (28.11.2026, brainstorm)
**Entwurf. Nicht gebaut, vom Prüfer und den Personas nicht geprüft, mit der Gruppe nicht abgestimmt.**

**Prinzip von Ole:** klein anfangen, so wenig lösen wie möglich, so viel wie nötig. Der erste Schritt darf nicht von einem anderen Problem im Netz blockiert sein und soll Grundgerüst für den nächsten sein.

**Kern: eine Wertetabelle mit Fundstelle.** Je Zeile: Probe, Parameter, Wert, Einheit, Raum, Quelle (Dokument und Seite). Format wie [[Benchmarks PoC]] Anhang A.

| Baustein | Was er tut | KI? |
|---|---|---|
| 1 Einlesen | Laborbericht-PDF → Wertetabelle | ja, einziger KI-Teil |
| 2 Abgleich | Tabelle gegen Laborauftrag, mobiplan-Export und Plan, nach festen Regeln | nein |
| 3 Ampel | grün / gelb / rot je Wert, im Zweifel rot; Fehlerliste | nein |
| 4 Ausgabe | Prüfblatt für den PL | nein |

Die Grenzwerttabellen pflegt Blanco selbst in Excel (BL 1A 1.3). Eine Prüf-Checkliste gibt es heute „nur im Kopf und als halb gepflegte Word-Datei“ (BL 2B 1.4); sie ist der Rohstoff für die Regeln. Der Workflow bewertet nicht und gibt nichts frei.

**Zwei Stufen auf denselben Bausteinen**
| | Stufe A Gegenleser (Start des Pilots) | Stufe B Vorausfüller (später) |
|---|---|---|
| Ablauf | PL schreibt wie heute. Der Workflow liest auch die Tabelle im Word-Entwurf und meldet Abweichungen. Er schreibt nichts. | Der Workflow liefert die geprüfte Tabelle für den Bericht. Der PL prüft nur gelb und rot. |
| Knoten | B10, B3a | zusätzlich B1 |
| Blockade | keine interne (nur N, F; [[Einflüsse & Blockaden]] 4.2) | Prüfzeit kann die Ersparnis aufzehren (BL 1A 1.5); braucht C1 und B10 vorher |
| Nutzen | spart kaum Zeit; liefert erstmals eine Fehlerquote und Vertrauen. Korrekturschleife heute 1–3 h je Fall, Häufigkeit unbekannt (BL 1C 1.3) | 600–1.399 h/Jahr bei 30 % (E) |
| Risiko | gering, der Bericht bleibt Handarbeit | Lesefehler, Misstrauen |

**Umstellkriterium A → B (Ole, 28.11.2026):**
1. 30 Berichte in Folge ohne einen falschen Wert auf Grün. Ein falscher grüner Wert setzt den Zähler auf null. Gelb und Rot zählen nicht als Fehler.
2. Blanco gibt den Wechsel frei. Die Zahl allein schaltet nicht um.

Begründung: Bei 15–20 Werten je Bericht ([[Benchmarks PoC]], gesetzt) sind das 450–600 Werte. Null Fehler heißt dann: Fehlerquote mit 95 % Sicherheit unter etwa 0,5–0,7 % (Dreierregel 3/n) (E). Die Zahl 30 ist gesetzt, nicht belegt. Offen bleibt, wie viel Gelb und Rot Stufe B verträgt, bevor die Prüfzeit die Ersparnis aufzehrt; das misst der PoC als Anteil, die Zeit dazu erst der Pilot.

Der PoC baut die Bausteine einmal und zeigt beide Stufen.

**Annahmen, im Volltext geprüft**
- Der Bericht ist ein Word-Dokument, der PL tippt die Werte ab (GF 1A 1.1; BL 1B 1.1a; BL 1B 1.2). Das Ergebnis soll in der Word-Vorlage bleiben, kein neues Programm (BL 1A 1.5).
- mobiplan lässt sich exportieren (BL 1A 1.3).
- Der Laborauftrag kommt aus der bauAV und geht als PDF per Mail ans Labor (BL 1B 1.1c). Der Workflow liest dieses PDF und greift nicht in die bauAV ein.
- Laborergebnisse kommen als PDF (BL 1B 1.1a).
- Testmaterial ist angeboten: 15–20 Standardberichte mit mobiplan-Export, Laborbericht und Gutachten (BL 2B 1.5). Nie angefragt.

**Maßstab: Reihenfolge des GF (GF 1A 1.4)**
1. Zuverlässigkeit, K.-o.: kein falscher Wert auf Grün.
2. Wirkung auf PL-Stunden: erst Stufe B. **Stufe A allein erreicht die CFO-Hürde (≥ 30 %, ≥ 400 PL-h) nicht.**
3. Umsetzbarkeit im Büro ohne IT-Abteilung: Regeln in Excel, kein Eingriff in bauAV und DATEV.
4. Wirtschaftlichkeit: Payback zählt erst mit Stufe B.

**Akzeptanz zählbar [Vorschlag]:** Anteil grüner Werte, die der PL trotzdem nachschlägt, und Prüfzeit je Bericht. Beides misst erst der Pilot.

**Offen im Entwurf:** Werkzeug; Umfang des PoC; Testfälle N, F, X (wer sie schreibt, baut nicht); Abbruch und Rückweg (GF 2B 1.4a).

### 4.2 Konzeptplan: Struktur, Ressourcen, Stack, Ansprechpartner, Fragen (28.11.2026)
**Entwurf des Projektmanagers.** Weder `berater-ki` noch Prüfer noch Personas haben ihn gesehen. Kein Werkzeug ist getestet. `[PM]` = eigene Einschätzung ohne Quelle.

**Struktur in vier Ebenen** ([[Entscheidungslog]] #14, [[Abgleich Probleme – Tool-Stacks]] Abschnitt 0)
| Ebene | Was | Daten | Werkzeug |
|---|---|---|---|
| PoC (wir, bis 16.12.) | Bausteine 1–3 lauffähig, Prüfblatt als Tabelle, Word nur lesen | erfunden | freie Wahl |
| Gegenlauf | dieselben 5–10 Fälle einmal auf dem Zielwerkzeug | erfunden | Zielwerkzeug |
| Pilot Stufe A (Firma) | Gegenleser im Parallelbetrieb, 20–30 Vorgänge (CFO 1A 1.4) | echt, anonymisiert, ohne Bundesobjekte (BL 2B 1.5) | Zielwerkzeug mit AV-Vertrag und EU-Server (GF 2B 1.4a) |
| Stufe B und Dauerbetrieb | Vorausfüller nach dem Umstellkriterium | echt | Zielwerkzeug, Kostendach (CFO 1C 1.1) |

**Was der Stufenplan an der Werkzeugfrage ändert `[PM]`**
- Stufe A schreibt nichts in Word. Die Fähigkeit „Word-Vorlage füllen“ (F3) wird erst für Stufe B gebraucht. Sie war der Grund, warum der Microsoft-Stack vorn lag, und ihre Hürde (MFA-Richtlinie) fällt für den Pilotstart weg.
- Ohne Agent braucht es keine Agent-Plattform. Copilot Studio mit dem vorab bezahlten Paket (173,30 €/Monat) entfällt. Damit schrumpft der Konflikt „keine Vorauszahlung“ gegen „hartes Kostendach“.
- Neu kritisch: die Wertetabelle aus dem Word-Entwurf **lesen**. Für keinen Stack recherchiert. Möglicher Weg: Word in PDF wandeln und durch Baustein 1 schicken. Ungeprüft.

**Kandidaten für das Zielwerkzeug**
| | A-schlank: n8n Cloud + Mistral | B-schlank: Power Automate + Lesedienst von Microsoft |
|---|---|---|
| Kosten Pilot | 60 €/Monat + Modell mit Limit [R28] | Premium 13 €/Monat, nur jährlich gelistet [R30]; Lesedienst nicht gerechnet |
| Kostendach | hart über das Mistral-Limit | offen |
| Neue Verträge | 2 | 0 neue Anbieter |
| Stufe B (Word füllen) | kein dokumentierter Weg [R2, R4] | dokumentiert, nicht getestet; gesperrt bei MFA-Richtlinie [R1] |
| „Keine neue Insel“ (GF 1A 1.3) | neue Plattform | im Tenant |
| Screening K1–K7 | bestanden | Power Automate nicht geprüft |

**Empfehlung `[PM]`:** Kein Zielwerkzeug festlegen, bevor die Firma zu M365 und Ablageort geantwortet hat. Der PoC wird werkzeugneutral gebaut (Wertetabelle als JSON, Regeln als Excel/CSV). Im Bericht stehen beide Kandidaten mit der Bedingung, an der die Wahl hängt. B-schlank liegt vorn, wenn der M365-Plan passt, weil Stufe B dort einen dokumentierten Weg hat. A-schlank ist der Rückweg.

**Ressourcen**
| Wer | Was | Beleg / Stand |
|---|---|---|
| Wir, PoC | 4 Rollen: Testfälle schreiben, bauen, auswerten, Business Case. Wer Testfälle schreibt, baut nicht | Issue #7, Rollen offen |
| Wir, PoC | Material: Labor-PDFs in echten Layouts, Word-Vorlage, mobiplan-Export, Laborauftrag-PDF, Grenzwerttabelle, Checkliste | angeboten (BL 2B 1.5, BL 1B 1.8b), **nie angefragt** |
| Firma, Pilot | Blanco plus ein, zwei Mitarbeiter, höchstens 1 Tag/Woche je Person | GF 2B 1.4a; Widerspruch zu GF 1B 1.6a, Frage 1B 3.2 |
| Firma, Pilot | extern ≤ 10.000 €; Laufzeit 3 oder 6 Monate | CFO 1A 1.1; Frage 1B 3.1 |
| Firma, Pilot | Baseline an 20–30 Vorgängen mit Prüfzeit | CFO 1A 1.4 |
| Firma, einmalig | Checkliste und Regeln aufschreiben (Blanco). Aufwand unbekannt | BL 2B 1.4 |
| Firma, Dauerbetrieb | ≤ 1.000 €/Monat Lizenzen, ≤ 3 T€ Betreuung, ~5 T€ interne Kontrolle | CFO 1C 1.1, CFO 2B 1.4 |

**Wen sprechen wir an?**
| Person | Wofür |
|---|---|
| Blanco (BL) | Regeln, Checkliste, Grenzwerttabelle, Testmaterial, Pilotteam, Freigabe des Wechsels A → B |
| von Alexingen (CFO) | M365-Plan, Ablageort, Verträge, AV-Vertrag, Budget, Baseline |
| Schadinsky (GF) | Go/No-Go, Abbruchkriterien, Freigabe anonymisierter Daten (BL 1B 1.8b), Verantwortlicher im Betrieb |
| externer Datenschutzberater | Prüfung vor echten Daten (GF 2B 1.4b) |
| wer die IT betreut | unbekannt, Frage 1B 3.4 |
| die PL | Akzeptanz (GF 2B 1.4b) |
| Labore | CSV statt PDF, zwei könnten es (BL 1A 1.3) |

**Fragen an die Firma (Runde 3, letzte Runde, Versand bis 28.11.)**
Der Entwurf [[Fragen 1B – Fassung 1]] deckt den Workflow fast ganz:
| Was der Entwurf braucht | Frage |
|---|---|
| Berichtsmenge | R2 3.1 |
| Ablageort | R2 3.2 |
| M365-Plan, MFA, Azure | R2 3.7 (steht im Tausch gegen R2 3.6) |
| Prüfdauer, wer prüft | R3 3.1 |
| Korrekturquote = Ausgangswert für Stufe A | R3 3.2 |
| Anteil CSV-Labore, Zahl der Labore | R3 3.3, R3 3.4 |
| Anteil Fälle mit Rückfrage = Anteil Gelb/Rot in Stufe B | R3 3.5 |
| Abbruch, IT-Betreuung, Verantwortlicher, Pilotzeit | 1B 3.1–3.5 |

- **R2 3.6 (Vorauszahlung) kann raus, R2 3.7 rein.** 3.6 betraf das Paket von Copilot Studio, das ohne Agent entfällt.
- **Nicht gefragt:** Zahl der Laborwerte je Standardbericht (15–20 ist gesetzt). Lässt sich aus dem Testmaterial ablesen.
- **Keine Frage, sondern Bitte:** die 15–20 anonymisierten Standardberichte (BL 2B 1.5). Über welchen Weg, ist offen.

### 4.3 Gemeinsam festgelegt (grill-me, 28.11.2026)
Abschnitt 4.2 ist ein Vorschlag des Projektmanagers. Was hier steht, hat Ole entschieden und geht 4.2 vor.

| Punkt | Entscheidung |
|---|---|
| Ablauf Stufe A | PL schreibt in Word wie heute → Workflow vergleicht → zeigt dem PL die Abweichungen → PL korrigiert → erst dann geht der Bericht an den Prüfer. Der heutige Ablauf (PL schreibt, Blanco oder ein Kollege prüft) ist belegt (BL 2B 1.4) |
| Wer sieht die Hinweise | nur der PL |
| Wer vergleicht | KI liest die Werte aus dem PDF, feste Regeln vergleichen. Gründe: gleiches Ergebnis bei gleichem Eingang, jeder Hinweis nennt seine Regel, Blanco pflegt die Regeln ohne IT |
| Umfang | nur Standardberichte aus der Vorlage (BL 1A 1.1, BL 2B 1.5) |
| Regeln | Entwurf von uns aus den Fehlerarten (BL 1A 1.4), der Checkliste (BL 2B 1.4) und der Grenzwerttabelle (BL 1A 1.3); Blanco bestätigt |
| Form des Hinweises | PoC: getrenntes Prüfblatt mit Fundstelle. Pilot: markierte Kopie des Berichts, das Original bleibt unberührt. Ob ein Zielwerkzeug Marker setzen kann, ist nicht recherchiert |

| Prüfer (Blanco oder Kollege) | bekommt zum korrigierten Bericht einen **Prüfnachweis im Endzustand** („18 Werte geprüft, 18 stimmen; offen: keine“). Er zeigt nicht, was der PL vorher falsch hatte. Grund (Ole): Die erfahrenen Kollegen sind der Engpass und würden sonst nicht entlastet. Wer wie viel prüft, ist unbekannt (Frage R3 3.1) |
| Zählen im Pilot | **zweiter Lauf** über den fertigen Bericht kurz vor der Freigabe, keine Strichliste. Wurde ein grüner Wert nach dem ersten Lauf noch geändert, zählt das als Fehler des Gegenlesers und setzt den Zähler des Umstellkriteriums auf null. Im PoC zählt der Auswerter gegen das Soll |
| Zwei Phasen für den Prüfer | Die ersten 30 Berichte prüft er grüne Werte wie heute. Wird nichts gefunden, sieht er danach nur noch Gelb und Rot an. Damit entlastet schon Stufe A den Engpass `[Erwartung, nicht gemessen]` |

Folge für 4.1: Stufe A spart nach den ersten 30 Berichten Prüfzeit. Wie viel, hängt an R3 3.1.

**Offen:** Ressourcen, Stack, Ansprechpartner, Fragen.

Die [[Testsätze]] vom 28.11. (Klärfälle, SBB-Nachforderung) prüfen nur den Agent-Teil und ruhen ebenfalls. Für den Workflow fehlen die Fallgruppen N, F und X.

## 5 Offen
- Prüfer und Personas (GF, CFO, BL) einholen, sobald Abschnitt 4 steht.
- Codes GF 2B 1.2, GF 2B 1.1 und CFO 2B 1.2 sind aus den Vault-Notizen übernommen; der Wortlaut ist im Volltext geprüft, die Zuordnung der Codes nicht.
- Antworten aus Runde 3 (Berichtsmenge, Prüfzeit) einarbeiten, sobald sie da sind.
