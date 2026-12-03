---
typ: arbeitsstand
tags: [phase-3, lösungsansatz, ranking, einsatzbereiche, ole]
stand: 2026-12-02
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
- **1B 3.4 (wer betreut die IT):** im Kern beantwortet (externe Person, siehe 4.3). Entweder streichen oder enger fassen: „Was betreut diese Person heute, und wie schnell ist sie erreichbar?“
- **Neu, an die CFO (Ole will sie stellen, 28.11.; gesetzt, kein Streichkandidat):** „Sie verlangen Anbieter mit AVV und Servern in der EU (CFO 2B 1.3b). Gilt das auch für Dokumente, aus denen Kunde, Objektadresse und Personen vorher entfernt wurden, oder dürften solche Dokumente auch von anderen Diensten gelesen werden?“ Hinweis: Der GF spricht von „Kundendaten“ (GF 2B 1.4a); ob anonymisierte Dokumente darunter fallen, ist Auslegung.

#### Sammlung Runde 3 mit 20 Fragen (28.11.2026, auf Wunsch von Ole)
17 Fragen stehen unverändert in [[Fragen 1B – Fassung 1]] (GF 1B 3.1–3.5, CFO R2 3.1–3.7, BL R3 3.1–3.5). Drei kommen dazu. **20 Fragen sind erlaubt** (Ole, 28.11.2026), es wird nicht gekürzt. Versand bis Montag, 30.11. Offen: Die Vorlage hat je 5 Felder für GF, CFO und BL; die Verteilung ist 5 / 8 / 7.

| Nr | An | Frage (Entwurf) | Zweck | Bezug |
|---|---|---|---|---|
| R2 3.7 (neuer Wortlaut, Ole 28.11.; ersetzt den Text in Fassung 1, kein neuer Platz) | CFO | Sie nennen Microsoft 365 mit Outlook, SharePoint/OneDrive und Teams als am einfachsten anzubinden. Erzwingt dort eine Richtlinie für bedingten Zugriff die Anmeldung mit zweitem Faktor? Welches Microsoft-Paket nutzt Schadinsky, so wie es auf der Rechnung steht, und sind darin oder zusätzlich Werkzeuge wie Power Automate enthalten? Kaufen Sie die Lizenzen direkt bei Microsoft oder stellt ein Händler oder IT-Dienstleister das Paket für Sie zusammen? | Fehlt ganz. Entscheidet, ob Power Automate wählbar ist (Word-Aktion bei MFA-Richtlinie nicht nutzbar, Premium-Lizenz nötig) und wer Lizenz und Konto verwaltet (Betreuung im Dauerbetrieb). Teil zu Copilot-Lizenz und Azure-Abo gestrichen, weil Copilot Studio nicht mehr gewählt ist. Schwäche: drei Teile | CFO 2B 1.3a; GF 1A 1.3 |
| R2 3.8 | CFO | Sie verlangen Anbieter mit Auftragsverarbeitungsvertrag und Servern in der EU. Gilt das auch für Dokumente, aus denen Kunde, Objektadresse und Personen vorher entfernt wurden, oder dürften solche Dokumente auch von anderen Diensten gelesen werden? | Fehlt ganz. Entscheidet, welche Modelle für PoC und Betrieb in Frage kommen. Von Ole gesetzt | CFO 2B 1.3b; GF 2B 1.4a |
| R3 3.6 | BL | Den Laborauftrag schicken Sie per Mail ans Labor, das Ergebnis kommt als PDF. Auf welchem Weg kommt der Laborbericht bei Ihnen an, und steht auf Laborauftrag, Laborbericht und Gutachten dieselbe Projekt- oder Auftragsnummer? | Fehlt ganz. Trägt den Eingang „Postfach + Ordner“ und die Zuordnung der Dokumente (4.3) | BL 1B 1.1d (R3 Z. 171) |
| R3 3.7 | BL | Für das Gutachten über 24 Wohnungen nennen Sie rund 30 Proben. Wie viele Proben und wie viele Laborwerte enthält ein typischer Standardbericht? Eine grobe Zahl reicht. | Fehlt ganz. „15–20 Werte je Bericht“ ist bisher gesetzt; davon hängen das Umstellkriterium und der Nutzen je Bericht ab | R3 Z. 111 (Code vor Versand prüfen) |

Stand der 17 alten: 1B 3.4 ist im Kern beantwortet (externe Person). R3 3.5 (Klärfälle) dient dem zurückgestellten Agent-Teil. R2 3.6 nützt nur beim Microsoft-Stack mit Copilot Studio, der ohne Agent entfällt.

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
| Vergleichsdokumente, erste Version | Laborbericht (PDF), Laborauftrag (PDF), mobiplan-Export, Grenzwerttabelle (Excel). **Ohne den Plan** (Zeichnung, schwer zu lesen). Grund: Die häufigen Fehler laut BL 1A 1.4 brauchen mobiplan und den Laborauftrag. mobiplan exportiert nach Excel (BL 1C 1.1) |
| Eingang zum Pilotstart | **direkte Eingänge:** gemeinsames Postfach holt Laborauftrag und Laborbericht ab, der Bericht wird aus einem Ordner gelesen. Der PL meldet nur „Bericht fertig“. Belegt: Auftrag per Mail, Ergebnis als PDF (BL 1B 1.1d). **Nicht belegt:** dass das Ergebnis per Mail kommt, eine gemeinsame Auftragsnummer auf allen Dokumenten, der Ablageort (R2 3.2) |
| bauAV | keine Anbindung im Pilot (GF 2B 1.4a). Schnittstellen-Konzept als Ausbaustufe im Dauerbetrieb, Bedingung: Klärung mit dem Hersteller (CFO 2B 1.3a). Wird ausgearbeitet, wenn Zeit bleibt |
| Bei Rot | kein Halt. Der PL kann widersprechen, der Mensch ist die letzte Instanz, gerade am Anfang. Vorschlag PM, von Ole nicht bestätigt: Der offene Punkt steht im Prüfnachweis, Widersprüche kommen auf eine Liste, Blanco passt danach die Regeln an („Lernen“ = ein Mensch ändert die Regel, BL 1A 1.5) |
| Pflege fachlich | Blanco pflegt Regeln und Grenzwerte (pflegt die Grenzwerttabelle schon heute, BL 1A 1.3) |
| Pflege technisch | Wer einrichtet und betreut, ist vorerst egal. **Entwurfsziel: so wenig Wartung wie möglich.** Rahmen: keine IT-Abteilung (GF 1A 1.4), externe Betreuung ≤ 3.000 €/Jahr (CFO 2B 1.4). Ole: Die Firma hat eine externe Person, die gelegentlich vorbeikommt, nicht fest angestellt (mündliche Auskunft im Unterricht, festgehalten von Ole am 28.11.2026) |
| Daten und Modell | **PoC:** mit dem, was wir haben, auf anonymisierten oder erfundenen Dokumenten; für die Präsentation zum Beispiel Claude. **Konzept:** schlägt den Dienst für den Betrieb vor; Mindestregel AVV, Server in der EU, kein Training (CFO 2B 1.3b, GF 2B 1.4a). Ob anonymisierte Dokumente auch zu anderen Diensten dürfen, wird gefragt (Sammelliste 4.2). Anonymisieren im Betrieb bleibt offen bis zur Antwort; Einwand PM: kostet PL-Zeit oder Wartung |
| Stack PoC und Präsentation | **Langflow lokal + Claude.** Regeln und Grenzwerte in Excel, Ergebnis als Prüfblatt in einem Ordner. Daten anonymisiert oder erfunden. Einschränkung: Claude hat am 28.11. Testfälle geschrieben; für die Messung kommen die Testdokumente von anderer Seite |
| Stack Betrieb | **offen.** Ob Langflow + Claude auch im Betrieb taugen, wird geprüft, nicht ausgeschlossen. Bekannt: Langflow nur noch im Selbst-Hosting ([[Tool-Screening Impuls 2]] Q17), das beißt sich mit „wenig Wartung“; Claude in der EU über Bedrock Frankfurt möglich (Q34, Q35). Nicht recherchiert: betreutes Hosting für Langflow durch Dritte, Postfach- und Dateianbindung in Langflow, AVV und EU-Verarbeitung bei Anthropic direkt. Vergleichskandidaten: n8n Cloud, Power Automate (4.2) |
| Ablage der Ergebnisse | PoC: Ordner auf dem Rechner. Betrieb: folgt dem Zielwerkzeug; Empfehlung PM: Projektordner neben dem Bericht (GF 1A 1.3 „keine neue Insel“) |
| Business Case | **Stufe A und B zusammen**, mit zwei Zahlen: Nutzen von A allein und von A plus B. Payback zählt ab Pilotstart |
| **Korrektur PM (28.11.)** | Die Zahl „600–1.399 h/Jahr bei 30 %“ in 4.1 gehört zum **ganzen** Standardbericht (250–500 Berichte × 8 h × 30 %, [[Problemkosten]] B1), nicht zu Stufe B. Stufe B spart nur das Übertragen und Gegenprüfen der Laborwerte. Wie viele Minuten das je Bericht sind, steht in keinem Interview. Für 400 h/Jahr müsste Stufe B je Bericht 96 min sparen (250 Berichte) oder 48 min (500 Berichte) (E: 400 ÷ Menge). Die 600–1.399 h gelten erst für das ausgebaute Grundgerüst |
| Zahlenbasis (Ole) | Wo es eine Angabe gibt, ist sie gesetzt, damit wird gerechnet. Keine Zusatzfrage nach Minuten je Schritt. Die Firma hat diese Zahl selbst nicht („Fallzahlen ja, Minuten nein“, CFO 1A 1.4); sie entsteht in der Baseline des Piloten an 20–30 Vorgängen (CFO 1A 1.4) |
| Rechnung rückwärts (E) | Statt die Ersparnis zu schätzen, zeigt der Business Case, was nötig ist. Bei 60 €/h (E, [[Problemkosten]]): Pilot mit vollem Budget 10.000 € extern (CFO 1A 1.1) + rund 12.000 € intern = 22.000 € → 367 h in 12 Monaten → 88 min je Bericht bei 250, 44 min bei 500 Berichten. Schlanker Pilot 3 Monate (GF 2B 1.4a): intern 13 Tage × 8 h × 60 € = 6.240 €, extern 2.000 € `[Annahme]` = 8.240 € → 137 h → 33 min bei 250, 16 min bei 500. Laufende Kosten kommen dazu (Recherche läuft). Berichtsmenge 250–500 ist Annahme (R2 3.1) |
| Recherche 28.11. (Stufe C, vom PM nicht gegengelesen) | [[Recherche Claude im Betrieb – EU, AVV, Kosten]]: Anthropic direkt ohne EU-Verarbeitung und mit Vorauszahlung, also nur für den PoC; EU-Verarbeitung über Bedrock oder Vertex, dort kein hartes Kostendach vom Anbieter; Modellkosten im Beispiel 0,27–24 €/Monat. [[Recherche Langflow im Betrieb]]: kein buchbarer Dienst des Herstellers, Dritt-Hoster in der EU ab 49 €/Monat; Selbst-Hosting mit Updates im Wochentakt; sechs aktiv ausgenutzte Sicherheitslücken (CISA, Stufe A), in 1.13.4 behoben; Mail-Anhänge, Schreiben nach SharePoint und Word/PDF-Ausgabe nicht ohne eigenen Code; **PDF geht im Standard nur als Text ans Modell, nicht als Seitenbild** |
| Bewertung PM zum Betrieb | Langflow im Betrieb: möglich, aber nicht empfohlen (eigener Code für die Eingänge, kleiner Hoster, Sicherheitsupdates). Claude im Betrieb: möglich über Bedrock oder Vertex, braucht ein Cloud-Konto und einen eigenen Zähler als Kostendach. Entscheidung offen |
| n8n als Alternative, Prüfung 28.11. (docs.n8n.io, n8n.io/pricing, GitHub-Sicherheitshinweise; Stufe C, Abruf 28.11.2026) | **Bestätigt:** Mail-Anhänge als Binärdaten (IMAP-Auslöser, Option „Download Attachments“; Outlook-Knoten, „Message Attachment → Download“); Claude-Knoten mit Operation „Analyze Document“ und „Analyze Image“; Knoten für Claude über AWS Bedrock mit wählbarem Inferenzprofil; OneDrive hoch- und herunterladen (Upload bis 4 MB); Server in Frankfurt; Starter 20 €/Monat (2.500 Ausführungen), Pro 50 €/Monat, beides bei Jahreszahlung. **Nicht auf den Seiten:** ob „Analyze Document“ einen Anhang direkt nimmt und das PDF als Seitenbild schickt; gemeinsames Postfach; Auslöser für neue Dateien in OneDrive; Monatspreis bei monatlicher Zahlung; Verhalten bei Überschreitung. **Sicherheit:** 19 Hinweise der Stufe „High“ vom 16.09. bis 26.11.2026, keiner „Critical“ in diesem Zeitraum; ältere Seiten nicht gelesen; ob n8n Cloud betroffen war, steht nicht da |
| Power Automate, Prüfung 28.11. (Herstellerseiten learn.microsoft.com und Preisseite, Stufe C, nichts getestet) | **Mail-Anhänge:** Outlook-Konnektor ist Standard, Auslöser „When a new email arrives (V3)“ mit „Include Attachments“, eigener Auslöser für gemeinsames Postfach. **Word füllen (Stufe B):** Aktion „Populate a Microsoft Word template“ füllt Inhaltssteuerelemente, auch Wiederholungsabschnitte für Tabellenzeilen; Konnektor ist in Power Automate Premium; Vorlage muss in OneDrive oder SharePoint liegen (nicht auf lokalem Server, siehe Widerspruch #7); kein Rich Text, keine Datums- und Kontrollkästchen-Felder; bei MFA-Richtlinie (Conditional Access) nicht nutzbar; Eingabedatei höchstens 10 MB; „Convert Word Document to PDF“ vorhanden. **PDF ans Modell:** Prompt nimmt PDF, PNG, JPG (unter 25 MB, unter 50 Seiten, 100 Sekunden), Auswertung „textual and visual“; gescannte PDFs nicht ausdrücklich genannt; Warnung des Herstellers: bei großen Dokumenten können Tabellenzeilen ungenau oder unvollständig sein; Modell nur GPT über Azure OpenAI, **kein Claude**; JSON-Zwang, Region und EU Data Boundary stehen nicht auf den Seiten. **Zwischenwerkzeug zum Lesen:** Azure Document Intelligence (Layout) liefert Tabellenzellen mit Zeile, Spalte, Seitenzahl und Position, auch für Scans; EU-Region steht nicht auf der Seite. **Preis:** Premium 13,00 € je Nutzer und Monat bei jährlicher Abrechnung; Monatszahlung und enthaltene KI-Credits stehen nicht auf der Seite. |
| Vergleich an den drei Punkten (PM, 28.11.) | Seitenbild: Langflow nein (nur Text), n8n offen, Power Automate laut Hersteller ja, mit Warnung bei Tabellen. Mail-Anhänge: Langflow nein, n8n ja, Power Automate ja. Word-Vorlage füllen: Langflow nein, n8n nicht dokumentiert, Power Automate ja. **Bewertung PM:** Für den Betrieb erfüllt nur Power Automate alle drei Punkte laut Dokumentation, und es liegt im vorhandenen M365 (GF 1A 1.3 „keine neue Insel“). Preis dafür: Modell im Betrieb ist GPT, nicht Claude; ein PoC mit Claude belegt die Lesegenauigkeit für den Betrieb dann nicht. Bedingungen: M365-Plan (R2 3.7), Vorlage in SharePoint oder OneDrive (Widerspruch #7), MFA-Richtlinie. Zwischenwerkzeug Document Intelligence nur, wenn der Test Tabellenfehler zeigt. Entscheidung von Ole offen. |
| **Stack Betrieb, entschieden (Ole, 28.11.)** | **Power Automate** im vorhandenen Microsoft 365 als Vorschlag für den Betrieb. Modell dort GPT über Azure. Azure Document Intelligence nur als Zwischenwerkzeug, falls der Test Tabellenfehler zeigt. PoC bleibt Langflow + Claude; die Lesegenauigkeit wird im Piloten mit dem Betriebsmodell neu gemessen. Vorbehalte: M365-Plan (R2 3.7), Vorlage in SharePoint oder OneDrive (Widerspruch #7), MFA-Richtlinie, Monatszahlung und KI-Credits ungeklärt, EU-Verarbeitung des Prompt-Bausteins nicht belegt. n8n Cloud bleibt Ausweichkandidat. |
| Laufende Kosten mit Power Automate (E, PM 28.11.) | Lizenz 13 € × 12 = 156 €/Jahr (ein Nutzer, KI-Credits unbekannt) + externe Betreuung ≤ 3.000 € + interne Kontrolle ~5.000 € = ~8.156 €/Jahr = 136 h bei 60 €/h. Mit schlankem Pilot (8.240 €) im ersten Jahr zusammen 16.396 € = 273 h: 66 min je Bericht bei 250 Berichten, 33 min bei 500. Die CFO-Schwelle 400 h (96 bzw. 48 min) ist strenger als der Payback. |
| PoC-Werkzeug, Stand 28.11. | Ole will den PoC direkt in Power Automate bauen. Der Zugang zum HWR-Konto fehlt für einige Tage; die Desktopanwendung ist ein anderes Produkt (Desktop-Flows) und prüft das Betriebswerkzeug nicht. Vorschlag PM: Zugangsprüfung im Webportal bis Mittwoch, 02.12.; klappt sie nicht, PoC in Langflow + Claude und Lücke im Bericht nennen. |
| Zugangsprüfung Power Automate, 30.11. (HWR-Konto, im Portal gesehen) | Anmeldung geht, Umgebung „hwr-berlin.de (default)“. Lizenz **Power Automate Free**: Standard-Connectors ja, **Premium-Connectors nein**. Word Online (Business) ist als Premium gekennzeichnet, die Aktion zum Füllen der Vorlage ist damit laut Lizenzanzeige nicht nutzbar (Lauf nicht versucht). KI-Prompt-Editor öffnet und antwortet (GPT-4.1 mini, 0,2 Copilot-Guthaben je Testlauf). Zwei Textläufe: einmal grundlos abgelehnt, einmal drei erfundene Werte richtig als Tabelle. Eingabe „Bild oder Dokument“ wird angeboten. Angezeigte Modelle (GPT-4.1 mini, GPT-4.1, GPT-5 chat, GPT-5 reasoning) werden laut Portal am 02.12.2026 eingestellt, GPT-4.1 mini wird durch GPT-6 Luna ersetzt; Messungen davor gelten danach nicht. **Nicht getestet:** Flow speichern, Prompt-Aktion im Flow mit Free-Lizenz, Mail-Auslöser (PDF-Eingabe: nächste Zeile). Sagt nichts über das M365 von Schadinsky. |
| PDF-Test im Prompt-Editor, 30.11. (HWR-Konto, GPT-4.1 mini, ein Lauf) | Erfundener Laborbericht nach F00 (4 Seiten, Text-PDF, 9 Ergebnisse auf Seite 2 und 3), von Claude erzeugt, nur Funktionsprobe und keine Messung. Ergebnis: 9 von 9 Werten, Parametern, Einheiten, Labor-Nummern und Seiten richtig, auch „< 0,5“ und „n. n.“; Kopf- und Hinweisseite nicht als Werte gelesen. Bei zwei Zeilen mit leerer Probenzelle (L26004 gehört zu P-033, L26008 zu P-035) steht „-“ statt der Probe; die Anweisung sagte „nichts ergänzen“. 4,6 s, 0,7 Copilot-Guthaben. **Nicht getestet:** Scan, anderes Layout, große Tabellen, zweiter Lauf, Nachfolgemodell ab 02.12. |
| Flow-Test, 30.11. (HWR-Konto, ein Lauf) | Flow „TEST Laborwerte Flow“ (Start von Hand mit PDF → „Einen Prompt ausführen“ mit Prompt „TEST Laborwerte lesen“, Dataverse-Verbindung) ließ sich mit Power Automate Free bauen, speichern und starten. **Lauf gescheitert im Prompt-Schritt nach 4 s (Forbidden): „Kein Copilot- oder AI Builder-Guthaben: Sie verfügen über kein Copilot- oder AI Builder-Guthaben in dieser Umgebung.“** Das PDF kam am Schritt an. Im Prompt-Editor läuft derselbe Prompt, im Flow nicht. **Folge: Auf diesem Konto ist der KI-Schritt im Flow ohne zugewiesenes Guthaben nicht vorführbar.** Über Schadinskys Microsoft 365 sagt das nichts. |
| Stufe A als Schwelle (E, PM 28.11.) | Eine Korrekturschleife am Bericht kostet 1–3 h (G, BL 1C 1.3). Laufende Kosten 136 h/Jahr = 45–136 verhinderte Schleifen pro Jahr; im ersten Jahr mit schlankem Pilot 273 h = 91–273 Schleifen. Zum Vergleich: B3a Berichtsfehler 294–662 h bzw. 98–662 Schleifen pro Jahr (E, Anteil ist Annahme Ann.15, [[Problemkosten]]); nur ein Teil davon sind Laborwerte. **Folge:** A allein trägt seine laufenden Kosten, wenn es 21–46 % der Berichtsschleifen verhindert, erreicht aber die 400 h der CFO nur am oberen Rand (60 % von 662 h). A ist die Sicherheitsstufe (Zuverlässigkeit als K.-o., GF 1A 1.4), der Business Case ruht auf A+B. Offen: Häufigkeit der Schleifen (R3 3.2) und ob sie in den 8 h je Bericht stecken (Frage 2 in Problemkosten). |
| **Business Case als Schwellenfall, entschieden (Ole, 28.11.)** | Keine geschätzte Ersparnis, sondern Schwellen (E, 60 €/h): laufende Kosten decken 136 h = 33 min je Bericht bei 250 Berichten / 16 min bei 500; Payback 12 Monate mit schlankem Pilot 273 h = 66 / 33 min; mit vollem Pilotbudget 503 h = 121 / 60 min; **Go-Kriterium CFO 400 h = 96 / 48 min** (maßgeblich). Verhinderte Korrekturschleifen (1–3 h, BL 1C 1.3) zählen mit. Zeit je Standardbericht: „gut einen Arbeitstag“ (BL 1B 1.2, Volltext Z. 195); eine Angabe „60 Minuten je Bericht“ gibt es in keinem Volltext. Offen: Bezug der 30 % (ganzer Bericht = 144 min oder nur Laborwerte-Schritt), Anteil der Laborwerte am Arbeitstag (nie genannt), KI-Credits. Annahmen PM: 13 interne Tage und 2.000 € extern im Pilot, 5.000 € interne Kontrolle, 3.000 € Betreuung pro Jahr. Vorschlag PM, nicht bestätigt: breiterer Schnitt von Stufe B (Probenliste, Raumzuordnung) als Ausbaustufe und dritte Zahl. |
| Korrektur PM zum Bezug der 30 % (28.11.) | Der Bezug ist belegt, nicht offen: „Mindestens 30 % weniger Bearbeitungszeit **im Pilotprozess**, nachgewiesen an echten Vorgängen“ (CFO, Volltext Iteration 1, Z. 199; laut Matrix CFO 2B 1.5). Gemeint ist also der Schritt, den der Pilot abdeckt (Laborwerte übertragen und prüfen), nicht der ganze Bericht; die 144 min entfallen. Hart bleibt die 400-h-Schwelle (Z. 200). Dieselbe Stelle nennt „Amortisation der Einführung in höchstens 18 Monaten“ (Z. 202); die Matrix rechnet mit den strengeren 12 Monaten (CFO 1A 1.1). Pilot: „interner Aufwand höchstens ein Tag pro Woche“ (Z. 193) stützt die 13 internen Tage bei 3 Monaten. |
| Welche Antworten der Ansatz braucht (PM, 28.11., korrigiert nach Vorgabe Ole: Zahlen und Zahlen-Annahmen sind final, Fragen nur für neue Erkenntnis) | **Von der Firma (Runde 3), sieben Fragen ohne Zahl:** R2 3.7 M365-Plan und MFA-Richtlinie (entscheidet, ob Power Automate wählbar ist), R2 3.2 Ablageort der Vorlagen (Word-Aktion braucht SharePoint/OneDrive), R2 3.3 Vertraulichkeitsklauseln zur Drittverarbeitung, R2 3.8 Anonymisierung der Testdaten, R3 3.6 Weg des Laborberichts und gemeinsame Nummer, R2 3.5 Rechenweise Payback, 1B 3.3 Abbruchkriterium. **Für diesen Ansatz nicht nötig, weil Zahlenfrage (es gilt die Annahme):** R2 3.1, R2 3.4, R3 3.1, R3 3.2, R3 3.3, R3 3.4, R3 3.5, R3 3.7, 1B 3.1, 1B 3.2. **Für diesen Ansatz ohne Wirkung:** 1B 3.4 (beantwortet durch mündliche Auskunft: externe IT-Person), 1B 3.5 (Konzept setzt Blanco), R2 3.6 (156 €/Jahr). Die 17 Fragen der Fassung 1 gehören der Gruppe, hier wird nichts gestrichen. **Vom Hersteller (Recherche):** EU-Verarbeitung des Prompt-Bausteins, Monatszahlung, Preis der KI-Credits. **Durch eigenen Versuch:** Zugang HWR-Konto (bis 02.12.), Lesegenauigkeit bei Labor-PDFs und Tabellen. **Im Piloten zu messen, nicht zu fragen:** Dauer des Laborwerte-Schritts (Baseline an 20–30 Vorgängen, CFO 1A 1.4). **Von Gruppe und Dozent:** Workflow statt Agent, Wahl am 29.11. |
| Plan, Entwurf PM 28.11. (nicht abgestimmt) | Mo 30.11. Fragen Runde 3 verschicken · bis Mi 02.12. Zugang Power Automate prüfen, PoC-Werkzeug festlegen · bis Fr 04.12. Testdokumente (nicht von Claude) und Grenzwertregeln in Excel · 05.–09.12. PoC Stufe A bauen · 10.–11.12. messen, zwei Läufe · 12.–13.12. Konzept, Schwellenfall und Dauerbetrieb schreiben, Antworten Runde 3 einarbeiten · 14.12. Prüfer und Personas · 15.12. Puffer · 16.12. Abgabe. **Vergleich in der Gruppe: So 29.11.2026 (Ole, 28.11.).** Folge: Der Bau beginnt erst nach der Wahl; bis morgen braucht es eine vergleichbare Seite (Problem, Ablauf, Stack, Schwellenfall, offene Punkte). Der Plan ab 30.11. gilt nur, wenn dieser Ansatz gewählt wird. |
| **Pilotgröße, entschieden (Ole, 28.11.)** | Gerechnet wird mit dem Pilot nach GF: 3 Monate, Blanco plus ein bis zwei Mitarbeiter, je 1 Tag/Woche (GF 2B 1.4a, Volltext Z. 329–331) = 26–39 Tage × 480 € + 2.000 € extern (A) = 14.480–20.720 €. Mit laufenden Kosten 8.156 € im ersten Jahr 22.636–28.876 € = 377–481 h = 91–115 min je Bericht bei 250, 45–58 min bei 500 (E). Ersetzt den schlanken Pilot (8.240 €, 273 h) als Hauptfall. Anlass: Prüfung 28.11. ([[Prüfprotokoll]]), fertige Fassung in [[Vergleichsseite Laborwerte-Workflow]]. Dort auch korrigiert: 5.000 € interne Kontrolle ist genannt (CFO, Z. 182), nicht Annahme; „Fallzahlen ja, Minuten nein“ steht bei CFO Z. 105–113, nicht bei CFO 1A 1.4; R2 3.5 ist durch CFO Z. 184 beantwortet; Baseline vor dem Piloten (CFO Z. 62, Z. 195). |
| **A und B von Beginn an, entschieden (Ole, 28.11.2026)** | Kein Stufenwechsel mehr. Der Workflow füllt die Werte von Beginn an vor (B) und prüft sie (A). Grund: Die Personas (simuliert) und die Rechnung zeigen, dass ein Pilot von höchstens drei Monaten sonst vor allem A misst, der Nutzen aber in B liegt. Sicherung statt Stufenwechsel: Der PL prüft die ersten 30 Berichte Wert für Wert gegen die Fundstelle, danach mit Freigabe von Blanco nur noch Gelb und Rot. Folgen: Word-Vorlage, M365-Paket und MFA sind von Beginn an Bedingung; der PoC muss auch das Füllen zeigen; „schreibt nichts in den Bericht“ gilt nicht mehr. R2 3.5 ist wieder in der Fragenliste (sieben Fragen). Diese Zeile geht allen Stellen mit „erst Stufe A, dann Stufe B“ in dieser Notiz vor; die Abschnitte darüber sind nicht umgeschrieben. Stand der Kurzfassung: [[Vergleichsseite Laborwerte-Workflow]]. |
| **Stichprobe auf Grün, entschieden (Ole, 29.11.2026)** | Nach den 30 Berichten prüft der PL Gelb und Rot ganz und jeden fünften grünen Wert, mindestens fünf je Bericht (A, gesetzt). Ein falscher Wert auf Grün setzt den Zähler auf null. Der Prüfer prüft die Werte weiter. Anlass: Mangel N1 im [[Prüfprotokoll]], Prüfung 28.11.2026 (2). Offen bleiben N2 (Pilot misst vor allem die Phase mit voller Prüfung) und N3 (Anlaufphase fehlt in der Schwelle; 103–131 statt 91–116 min bei 250 Berichten). Korrektur: Die Pilotgröße nach GF ist eine Setzung von Ole, kein geklärter Widerspruch; beide GF-Aussagen sind aus Iteration 1 (Widersprüche #6 offen). |
| Reihenfolge der Arbeit (Ole) | genaue Struktur → Stack → Kosten und Nutzen → Plan → erst dann Testen |
| Gruppe | Jedes Mitglied arbeitet einen Ansatz aus, danach wird verglichen. Diesen Ansatz hat nur Ole |

Beleg für die Regeln: Blanco nennt selbst, was heute geprüft wird („Probennummern gegen Laborbericht und Plan, Werte gegen Grenzwerte“) und was sich abgleichen lässt („Probennummern, Räumen, Werten und Einheiten“) (BL 2B 1.4).

Folge für 4.1: Stufe A spart nach den ersten 30 Berichten Prüfzeit. Wie viel, hängt an R3 3.1.

**Offen:** Ressourcen, Stack, Ansprechpartner, Fragen.

Die [[Testsätze]] vom 28.11. (Klärfälle, SBB-Nachforderung) prüfen nur den Agent-Teil und ruhen ebenfalls. Für den Workflow fehlen die Fallgruppen N, F und X.

### 4.4 Stand nach Runde 3 (brainstorm, 02.12.2026)
**Geht allen älteren Zahlen und Abläufen in 4.1–4.3 vor.** Abschnitte darüber sind nicht umgeschrieben.

**Entschieden (Ole, 02.12.2026):** Der Ansatz bleibt eigenständig, nicht als Baustein im Team-PoC. Stufe B wird breiter geschnitten (Bericht-Entwurf statt nur Laborwerte). PoC-Umfang „Muss + Soll“. Einwand PM (einmal notiert): Der breite Schnitt deckt fachlich dieselbe Strecke wie V0 im Team ([[Benchmarks PoC]], #21); Unterschied sind Betriebs-Stack, Gegenleser mit Prüfnachweis und Schwellenrechnung.

**Neue Rechenbasis (E, Teambasis [[Annahmen & Basiswerte]] §7):** 320 Standardberichte (CFO 1B 3.1), netto 72 € je verkaufter h, 60–70 % verkauft → 43–50 € je freigesetzter h (CFO 1B 3.4b), Payback ab Dauerbetrieb (CFO 1B 3.4a), Einführung ~22.000 € (CFO 1B 3.4b). Laufend mit Power Automate: 156 € Lizenz + 3.000 € Betreuung + 5.000 € interne Kontrolle + 2.730 € Pflege Blanco (GF 1B 3.2a) = ~10.900 €/Jahr, **ohne KI-Guthaben** (Preis unbekannt). Nötige Nettoersparnis je Bericht: 400 PL-h 75 min; Payback 18 Monate 95–111 min; **12 Monate 122–143 min** = 27–32 % des ganzen Berichts (7,5 h, BL 1B 3.2c). Ersetzt Schwellen und Pilotgröße aus 4.3. Stufe A allein höchstens 160–320 h/Jahr (Korrektur 0,5–1 h je Bericht, BL 1B 3.2c).

**Stufe B, breiter Schnitt** (Regelarbeit nach BL 1A 1.2; Kopf-Teil bleibt beim Menschen: Probenahmestrategie, Grenzfälle, Handlungsempfehlung, Sanierungskonzept als leere, markierte Felder)

| # | Baustein | Ampel | PoC |
|---|---|---|---|
| B1 | Laborwerte übernehmen, Grenzwertvergleich inkl. Parallelproben-Regeln (BL 1B 3.5a) | wie bisher | Muss |
| B2 | Probenliste/Raumbuch aus mobiplan-Export (BL 1A 1.3, BL 1C 1.1) | Rot bei nicht zuordenbarer Probe | Muss |
| B4 | Kopfteil: Objekt, Datum, Auftraggeber, Projekt-/Berichts-/Abrufnummer (BL 1B 3.4b) | Rot bei Widerspruch | Muss |
| B7 | Vollständigkeit: alle Proben, alle Fotos (BL 1A 1.2) | Rot | Muss |
| B3 | Abfallschlüssel nur in eindeutigen Fällen (BL 1A 1.2) | Grenzfall/Spiegeleintrag immer Gelb | Soll |
| B5 | Textbaustein je Befund vorschlagen, nur SharePoint-Fassung (BL 1B 3.1) | immer Gelb, PL bestätigt | Soll |
| B6 | Fotos je Raum/Probe einsetzen | Rot bei fehlendem Foto | nur Konzept (Bilder in Word-Aktion nicht recherchiert) |

Die Schwelle 27–32 % misst erst der Pilot; sie wird Abbruchkriterium neben den sieben Kriterien des GF (GF 1B 3.1a, ersetzt den Zähler „auf null“: zweiter unmarkierter Fehler = Ende).

**Weitere Folgen aus Runde 3**
- Stack Betrieb: kein bedingter Zugriff (CFO 1B 3.2b) → MFA-Hindernis der Word-Aktion fällt weg; Vorlagen, Bausteine, Grenzwerttabelle in SharePoint (CFO 1B 3.2a). Business Standard ohne Premium, Copilot, Azure (CFO 1B 3.2c, 3.2e) → Premium, KI-Guthaben, ggf. Document Intelligence in die Kosten. **K.-o. offen:** EU-Verarbeitung und kein Training beim KI-Baustein (GF 1B 3.4a). Zustimmung der größten Wohnungsbaugesellschaft vor dem Pilot (CFO 1B 3.3).
- Eingang: Laborbericht per Mail an den auslösenden PL (BL 1B 3.4b), kein gemeinsames Postfach; Projektordner auf dem Dateiserver (CFO 1B 3.2a), Zugriff eines Cloud-Flows nicht geklärt. Labor C ohne Projektnummer, „P7“ → eigene Regel. Labore A und B (~80 % der Proben) könnten CSV liefern (BL 1B 3.4a).
- Grenzwerttabelle: Versionsstand in jedes Ergebnis (GF 1B 3.2b); veraltete Tabelle = Abbruch (GF 1B 3.1a).
- Pilot: 3 Monate (CFO 1B 3.5b), 6 Wochen Eingewöhnung (GF 1B 3.1a); 30 voll geprüfte Berichte füllen ihn vermutlich ganz (E, ~80 Berichte/Quartal firmenweit). Vorlauf: Datenschutzberater 2–3 Wochen, 600–900 € aus den 10.000 € (GF 1B 3.5); Anfrage beim Versicherer (GF 1B 3.1b).
- PoC mit erfundenen Daten: Anbieter egal (GF 1B 3.4b). PoC-Ausgabe als Word über Code-Baustein (python-docx), weil HWR-Konto ohne Premium/Guthaben und Langflow Word nicht ohne Code füllt; Lücke zum Betriebs-Stack im Bericht nennen.

## 5 Offen
- Prüfer und Personas (GF, CFO, BL) einholen, sobald Abschnitt 4 steht.
- Codes GF 2B 1.2, GF 2B 1.1 und CFO 2B 1.2 sind aus den Vault-Notizen übernommen; der Wortlaut ist im Volltext geprüft, die Zuordnung der Codes nicht.
- ~~Antworten aus Runde 3 einarbeiten~~ → 4.4 (02.12.2026). [[Vergleichsseite Laborwerte-Workflow]] noch nicht nachgezogen.
- Recherche: EU-Verarbeitung und Preis KI-Guthaben Power Automate; Zugriff Cloud-Flow auf lokalen Dateiserver; Bilder in der Word-Aktion.
- Regeltabellen für B3 (Abfallschlüssel) und B5 (Baustein je Befund) entwerfen; Testfälle für B2–B7 (wer sie schreibt, baut nicht).
