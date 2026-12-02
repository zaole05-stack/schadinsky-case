---
typ: vergleichsseite
tags: [phase-3, lösungsansatz, vergleich, ole, laborwerte]
stand: 2026-11-29
status: entwurf
---

# Vergleichsseite: Laborwerte-Workflow im Schadstoffbericht

Ansatz von Ole für den Vergleich in der Gruppe am 29.11.2026. Einzelheiten und alle Entscheidungen stehen in [[Oles Lösungsansatz]].

**Stand:** Entwurf. Nichts ist gebaut oder getestet. Der Prüfer hat die Seite am 28.11.2026 gegen die Volltexte geprüft ([[Prüfprotokoll]]); seine Mängel sind eingearbeitet. Die Personas (GF, CFO, BL) haben sie am 28.11.2026 gelesen; nur ihre am Volltext belegten Abweichungen sind eingearbeitet, simulierte Einschätzungen nicht. Am 28.11.2026 hat Ole auf A und B von Beginn an umgestellt; der Prüfer hat diese Fassung geprüft ([[Prüfprotokoll]], Prüfung 28.11.2026 (2)). Seine Belegmängel sind eingearbeitet. Auf seinen ersten schweren Mangel (niemand sieht nach 30 Berichten die grünen Werte an) antwortet die Stichprobe auf Grün (Ole, 29.11.2026). **Zwei schwere Mängel bleiben und stehen in Hindernis 2:** Der Pilot misst vor allem die Phase mit voller Prüfung; die Schwellenrechnung kennt diese Anlaufphase nicht. Die Fassung mit Stichprobe ist ungeprüft. Die Personas haben diese Fassung nicht gesehen. Kennungen: (G) = im Interview genannt, (E) = selbst errechnet, (A) = Annahme. Werkzeugangaben sind Herstellerangaben (Stufe C).

## 1 Das Problem

Der Projektleiter tippt die Laborwerte aus dem PDF des Labors von Hand in den Word-Bericht (GF 1A 1.1, Volltext Z. 22: der Projektleiter tippt „alles in einen Word-Bericht“; dass es um Laborergebnisse aus PDFs geht: GF 2B 1.8, Z. 399, und CFO, Volltext Z. 126; dass Ergebnisse als PDF kommen und der Bericht in Word entsteht: BL 1B 1.1a). Laborberichte kommen „meistens PDF, jedes Labor mit eigenem Layout“; zwei Labore könnten auch Excel oder CSV liefern, das wurde „nur nie konsequent genutzt“ (BL 1A 1.3, Volltext Z. 62). Als häufige Rückfragen nennt Blanco unter anderem vertauschte Probennummern, Copy-and-paste aus alten Berichten und falsche Einheiten (BL 1A 1.4, Volltext Z. 75–80). Die Liste gilt für Berichte allgemein, nicht nur für das Übertragen der Werte. Eine Prüf-Checkliste gibt es „nur im Kopf und als halb gepflegte Word-Datei“ (BL 2B 1.4).

- Ein Standardbericht kostet „gut einen Arbeitstag“ (G, BL 1B 1.2, Volltext Z. 195).
- Eine Korrekturschleife am Bericht kostet 1–3 Stunden (G, BL 1C 1.3, Volltext Z. 383).
- Ein Copy-and-paste-Fehler in einem Kita-Gutachten kam bis zum Kunden (BL 1A 1.4; wer ihn zuerst bemerkte, steht dort nicht).
- Wie oft Fehler vorkommen, erfasst heute niemand (CFO 2B 1.2).

## 2 Die Lösung in Kürze

Ein Workflow, kein Agent. Eine KI liest die Werte aus dem Labor-PDF in eine Tabelle mit Fundstelle. Feste Regeln in Excel vergleichen diese Tabelle mit Laborauftrag, mobiplan-Export und Grenzwerttabelle. Jeder Wert bekommt eine Ampel, im Zweifel Rot. Der Mensch bewertet und gibt frei.

| | Teil A: Gegenleser | Teil B: Vorausfüller |
|---|---|---|
| Ablauf | Der Workflow vergleicht jeden Wert mit Laborauftrag, mobiplan-Export und Grenzwerttabelle und meldet dem PL Abweichungen, bevor der Bericht zum Prüfer geht. | Der Workflow liefert die gelesene Wertetabelle für die Word-Vorlage. Der PL tippt die Werte nicht mehr ab. |
| Nutzen | weniger Korrekturschleifen, erstmals eine Fehlerquote, Vertrauen | Zeit beim Übertragen der Werte |
| Risiko | Fehlalarme kosten Zeit | Lesefehler landen im Entwurf, Misstrauen |

**A und B laufen von Beginn an zusammen (Ole, 28.11.2026).** Es gibt keinen Stufenwechsel mehr. Grund: Der Nutzen beim Übertragen liegt in B, und ein Pilot von höchstens drei Monaten hätte sonst vor allem A gemessen. Die Sicherung, die vorher der Stufenwechsel war, liegt jetzt in der Prüftiefe: Zu Beginn prüft der PL jeden vorausgefüllten Wert gegen die Fundstelle im Labor-PDF. Der GF verlangt für den ganzen Pilot: „Parallelbetrieb: Nichts geht ungeprüft an Kunden oder Behörden“ (GF 2B 1.4a, Volltext Z. 333); die volle Prüfung der ersten 30 Berichte ist die Auslegung dieses Ansatzes. Die Teambasis liest dieselbe Stelle strenger: im Pilot kein Nutzen ([[Annahmen & Basiswerte]]). Nach 30 Berichten in Folge ohne falschen Wert auf Grün und mit Freigabe von Blanco prüft er Gelb und Rot ganz und Grün in einer Stichprobe: jeden fünften grünen Wert, mindestens fünf je Bericht (A, gesetzt). Ein falscher Wert auf Grün setzt den Zähler auf null, die volle Prüfung gilt wieder. Der Prüfer (Blanco) sieht bei den Werten weiter hin, das Vier-Augen-Prinzip bleibt (BL 1A 1.5, Volltext Z. 93). Die Stichprobe ist seit dem 29.11.2026 Teil des Ablaufs (Ole), als Antwort auf den Mangel des Prüfers, dass sonst niemand mehr die grünen Werte ansieht. Die Zahl 30 ist gesetzt (A). Folge: In den ersten 30 Berichten ist die Ersparnis klein, weil die volle Prüfung Zeit kostet. Umfang: nur Standardberichte aus der Vorlage.

## 3 Bereich im Problemnetz und Einflüsse

**Knoten:** Teil A trifft B10 (keine Prüf-Checkliste) und B3a (Berichtsfehler); der Pfeil B10 → B3a ist im Netz abgeleitet, nicht belegt. Teil B trifft B1 (Abschreiben). Der KI-Baustein setzt an C4 an (Labor-PDFs je Labor anders, C4 → B1). Über B3a → B2 und B1 → B2 wirkt beides auf die Bürozeit der Projektleiter und damit auf W1 (Kapazität). Der Ansatz verspricht keine Wirkung auf W3: Berichte liegen, weil Baustellen Vorrang haben (BL 1B 1.1b).

| Einfluss | Art | Wie der Ansatz damit umgeht |
|---|---|---|
| Labore: eigenes PDF-Layout je Labor (BL 1A 1.3) | extern | Die KI liest das PDF, feste Regeln je Layout braucht es nicht. Unsichere Werte werden Rot. Ob das genau genug liest, zeigt erst der PoC. |
| Datenschutz: AVV, Server in der EU, kein Training (CFO 2B 1.3b); der externe Datenschutzberater sieht es sich vorher an (GF 2B 1.4b) | extern | PoC nur mit erfundenen Dokumenten. Betrieb im vorhandenen Microsoft 365. Ob der KI-Baustein dort in der EU verarbeitet, ist nicht belegt. |
| Vertraulichkeitsklauseln öffentlicher Auftraggeber (CFO 2B 1.3b) | extern | Offen, Frage R2 3.3. Kann die Zahl der nutzbaren Berichte senken. |
| Hersteller der bauAV, DATEV | extern | Keine Anbindung. Der Workflow liest nur das PDF des Laborauftrags (BL 1B 1.1c). |
| Freigabe und Vier-Augen-Prinzip bleiben (GF 1A 1.2; BL 1A 1.5) | intern | Der Workflow gibt nichts frei. Er füllt nur den Entwurf vor. Der Prüfer bekommt einen Prüfnachweis und prüft weiter wie heute. Nach 30 fehlerfreien Berichten prüft der PL Gelb und Rot ganz und Grün in einer Stichprobe. Ob das dem Prüfer Zeit spart, ist Erwartung, nicht gemessen. |
| Prüfung kann die Ersparnis aufzehren (BL 1A 1.5) | intern | Größtes Risiko seit der Umstellung auf A und B zusammen. Anfangs prüft der PL jeden Wert, dazu liest er die Meldungen, auch Fehlalarme. Diese Zeit muss mitgemessen werden (CFO, Volltext Z. 64). Bleibt die Prüfung so lang wie das Abtippen, gibt es keinen Nutzen. |
| Akzeptanz: erfahrene PL sind skeptisch (GF 1B 1.7b; GF 2B 1.4b) | intern | Der Workflow nimmt von Beginn an das Abtippen ab und meldet nicht nur Fehler. Hinweise sieht nur der PL, der Prüfer bekommt nur den Endzustand. Nicht erprobt. |
| mobiplan-Freitexte uneinheitlich (BL 1C 1.1) | intern | Verglichen werden nur Probennummer, Raum, Wert und Einheit, keine Freitexte. |
| Kein IT-Personal (GF 1A 1.3; GF 1A 1.4) | intern | Regeln in Excel, gepflegt von Blanco, der die Grenzwerttabelle schon heute pflegt (BL 1A 1.3). Werkzeug im vorhandenen M365. Externe IT-Person kommt gelegentlich (mündliche Auskunft im Unterricht, festgehalten von Ole am 28.11.2026). |
| Ohne Baseline keine Empfehlung der CFO (CFO 2B 1.2) | intern | Die Baseline muss **vor** dem Piloten gemessen sein, an mindestens 20–30 echten Vorgängen (CFO, Volltext Z. 62 und Z. 195). Das ist Arbeit der Firma vor dem Start und im Zeitplan einzuplanen. Der Workflow liefert danach die Fehlerquote als Nebenprodukt. |
| Ein internes Projekt zur Zeit (GF 1B 1.6a) | intern | Bleibt. Der Ansatz ist das eine Projekt. |
| Aus freien Stunden müssen Aufträge werden (GF 1B 1.5b) | intern | Bleibt. Sichtbar frühestens nach einem Jahr (GF 2B 1.2). Gerechnet wird nur die Kostensicht mit 60 €/h. |

## 4 Hindernisse

1. **Kein Agent.** Der Auftrag nennt KI-Agenten, die [[Bewertungsmatrix]] hat „echter Agent“ als K.-o. Laut Dozent ist ein Workflow zulässig (mündliche Auskunft im Unterricht, [[Entscheidungslog]] #19). Die Gruppe muss das für alle Ansätze gleich entscheiden.
2. **Kein gestufter Einstieg mehr.** Seit der Umstellung schreibt der Workflow von Beginn an Werte in den Entwurf. Das Argument „schreibt nichts in den Bericht“ entfällt. Ein Lesefehler auf Grün, den PL und Prüfer übersehen, kommt in den Bericht. Dagegen stehen: volle Prüfung der ersten 30 Berichte, danach Stichprobe auf Grün mit Rückfall auf volle Prüfung bei einem Fehler, Fundstelle je Wert, im Zweifel Rot, Prüfung durch Blanco, Freigabe durch den Menschen. Ein Rest bleibt: 30 fehlerfreie Berichte und eine Stichprobe schließen einen falschen grünen Wert nicht aus. Der GF nennt Zuverlässigkeit ein K.-o.-Kriterium (GF 1A, Volltext Z. 62) und zieht kleine Schritte vor (GF 2B 1.5, Z. 354). Der Pilot von höchstens drei Monaten misst trotzdem vor allem die Phase mit voller Prüfung; den Nutzen danach zeigt er nur in Ansätzen. Die Schwellen in Abschnitt 5 rechnen diese Anlaufphase nicht ein: Sparen die ersten 30 Berichte nichts, steigt die Schwelle im Hauptfall bei 250 Berichten auf 103–131 Minuten (E). Die CFO verlangt, dass die laufenden Kosten „ab dem ersten Monat des Dauerbetriebs“ gedeckt sind (Z. 184): Das sind 680 € oder 11,3 Stunden im Monat (E).
3. **Die Ersparnis ist nicht belegt, nur die Schwelle.** Wie lange das Übertragen der Laborwerte heute dauert, steht in keinem Interview. Die Firma hat diese Zahl selbst nicht („Fallzahlen ja, Minuten nein“, CFO, Volltext Z. 105–113; ausdrücklich nicht vorhanden sind „Bearbeitungsminuten je Tätigkeit“, Z. 142, und eine Nacharbeitsquote, Z. 143).
4. **Nichts ist getestet.** Lesegenauigkeit bei Labortabellen ist offen; der Hersteller warnt selbst vor ungenauen Tabellenzeilen bei großen Dokumenten.
5. **Drei Bedingungen für das Werkzeug:** Sie gelten jetzt vom ersten Tag an, weil Teil B die Word-Aktion braucht: passendes Microsoft-Paket, Vorlage in SharePoint oder OneDrive (Widerspruch #7), keine MFA-Richtlinie, die die Word-Aktion sperrt. Sonst Ausweichkandidat n8n Cloud.
6. **Kein Testmaterial.** Blanco hat 15–20 Standardberichte angeboten (BL 2B 1.5), angefragt wurden sie nie. Sein Angebot nennt mobiplan-Export, Laborbericht und fertiges Gutachten, keinen Laborauftrag (Volltext Z. 485), und GF und CFO müssen die Herausgabe freigeben (Z. 489). Der PoC läuft mit erfundenen Dokumenten. Der GF wollte einen PoC „mit echten, gern anonymisierten Daten“ (GF 1A 1.3, Volltext Z. 44).
7. **Der CSV-Einwand.** Zwei Labore könnten Excel oder CSV liefern (BL 1A 1.3). Für deren Berichte braucht das Einlesen keine KI. Antwort des Ansatzes: Abgleich, Ampel und Prüfblatt bleiben gleich, nur der Lesebaustein wird einfacher; für alle anderen Labore bleibt das PDF. Welcher Anteil der Proben an diese zwei Labore geht, ist unbekannt.
8. **Der Gegenleser findet nicht alle Fehler aus Blancos Liste.** Er vergleicht Probennummer, Raum, Wert und Einheit. Einen Parameter, der schon im Laborauftrag fehlt (Z. 76), findet er ohne Soll-Liste je Material nicht. Textreste wie „Turnhalle“ im Kita-Gutachten (Z. 77) sind kein Wert und werden nicht geprüft. Analysenalter und Unterlagen für den Nachweis (Z. 79–80) liegen außerhalb.
9. **Pflege der Regeln ist nicht zugesagt.** Belegt ist nur, dass Blanco die Grenzwerttabellen in Excel pflegt (BL 1A 1.3, Z. 63). Dass er Regeln und Checkliste aufschreibt und pflegt, ist ein Vorschlag dieses Ansatzes. Fällt er zwei Wochen aus, stauen sich schon heute die Berichtsfreigaben (Z. 289).
10. **PoC-Werkzeug offen.** Der Zugang zu Power Automate über das Hochschulkonto ist erst bis 02.12. geklärt. Ersatz: Langflow mit Claude; dann misst der PoC nicht das Betriebsmodell.

## 5 Kosten und Nutzen als Schwellenfall

Die Ersparnis wird nicht geschätzt. Die Rechnung zeigt, wie viel der Workflow je Bericht sparen muss. Kostensatz 60 €/h (G, CFO 1A 1.1 und 1A 1.4, laut [[Problemkosten]]). Berichtsmenge 250–500 im Jahr (E aus einer Annahme, [[Problemkosten]]).

**Kosten**

| Posten | Betrag | Kennung |
|---|---|---|
| Lizenz Power Automate Premium, 1 Nutzer | 156 €/Jahr | Hersteller, ohne KI-Credits |
| Externe Betreuung und Wartung | 3.000 €/Jahr | G, Obergrenze (CFO, Volltext Iteration 1, Z. 181) |
| Interne Kontrolle, rund 5 % eines PL | 5.000 €/Jahr | G (CFO, Z. 182) |
| **Laufend** | **8.156 €/Jahr** | E |
| Pilot schlank, 3 Monate, eine Person 1 Tag/Woche: 13 interne Tage + 2.000 € extern | 8.240 € | A |
| Pilot nach GF, 3 Monate, Blanco plus ein bis zwei Mitarbeiter, je 1 Tag/Woche (GF 2B 1.4a, Volltext Z. 329–331): 26–39 Tage + 2.000 € extern | 14.480–20.720 € | E, darin 2.000 € extern als Annahme |
| Pilot mit vollem Budget: 10.000 € extern + rund 12.000 € intern | 22.000 € | Obergrenze (CFO 1A 1.1) |

**Schwellen**

| Ziel | Stunden/Jahr | je Bericht bei 250 | je Bericht bei 500 |
|---|---|---|---|
| Laufende Kosten decken | 136 | 33 min | 16 min |
| Payback 12 Monate, schlanker Pilot | 273 | 66 min | 33 min |
| **Payback 12 Monate, Pilot nach GF (2–3 Personen) – Hauptfall** | **377–481** | **91–116 min** | **45–58 min** |
| Payback 12 Monate, volles Pilotbudget | 503 | 121 min | 60 min |
| **Go-Kriterium CFO: 400 PL-Stunden** | **400** | **96 min** | **48 min** |

Die 400 Stunden sind das Go-Kriterium der CFO („mindestens 400 freigesetzte Projektleiterstunden pro Jahr“, CFO, Volltext Iteration 1, Z. 200). **Gerechnet wird mit dem Pilot nach GF (Ole, 28.11.2026):** drei Monate, Blanco plus ein bis zwei Mitarbeiter. Der GF nennt Obergrenzen („höchstens“); bei der internen Zeit ist also der ungünstige Fall gerechnet. Extern sind 2.000 € gesetzt (A), die Obergrenze liegt bei 10.000 €. Damit liegt die Schwelle bei 377–481 Stunden im ersten Jahr; mit drei Personen ist der Payback strenger als die 400 Stunden. Das sind 19–24 % eines Arbeitstags von 8 Stunden je Bericht bei 250 Berichten und 9–12 % bei 500 (E). Der schlanke Pilot und das volle Budget stehen als Vergleich in der Tabelle. Laufzeit und interne Zeit sind in den Interviews widersprüchlich (Widersprüche #2 und #6). Verhinderte Korrekturschleifen zählen mit: Bei 1–3 Stunden je Schleife decken 46–136 verhinderte Schleifen die laufenden Kosten (E).

Die 156 € setzen jährliche Abrechnung voraus. Für den Pilot verlangt die CFO „monatlich kündbar, keine Vorauszahlung für Lizenzen“ (Z. 194). Der Preis bei Monatszahlung ist nicht belegt.

Nicht eingerechnet: Schulung und Weiterentwicklung, laut CFO höchstens 5.000 €/Jahr (Z. 183). Mit diesem Höchstwert steigen die laufenden Kosten auf 13.156 € = 219 h (53 / 26 min je Bericht); der Payback mit schlankem Pilot liegt dann bei 357 h (86 / 43 min), im Hauptfall (Pilot nach GF) bei 461–565 h (111–136 / 55–68 min) (E).

Die 30 % der CFO gelten „im Pilotprozess“ (Z. 199). Auslegung dieses Ansatzes: Gemeint ist der Schritt, den der Pilot abdeckt, also die Laborwerte, nicht der ganze Bericht. Der GF misst dagegen am ganzen Standardbericht (GF 2B 1.2). Die Frist nennt die CFO selbst: Die Einführungskosten müssen sich „nach 12 Monaten rechnen, spätestens nach 18“, die laufenden Kosten müssen „ab dem ersten Monat des Dauerbetriebs durch den Nutzen gedeckt sein“ (Z. 184). Gerechnet wird hier mit 12 Monaten.

## 6 Tech-Stack

| Aufgabe | Werkzeug | Warum |
|---|---|---|
| Ablauf, Eingang von Mail-Anhängen | Power Automate im vorhandenen Microsoft 365 | Outlook-Auslöser mit Anhängen ohne Eigenbau; „keine neue Insel“ (GF 1A 1.3); kein neuer Anbieter |
| Werte aus dem PDF lesen | KI-Baustein von Power Automate (GPT über Azure) | nimmt PDF als Dokument mit Text und Bild |
| Falls Tabellen falsch gelesen werden | Azure Document Intelligence | liefert Tabellenzellen mit Zeile, Spalte und Seite, auch bei Scans |
| Regeln und Grenzwerte | Excel | Blanco pflegt sie ohne IT |
| Teil B: Word-Vorlage füllen | Word-Aktion von Power Automate (Premium) | einziger Kandidat mit dokumentiertem Weg |

Geprüft und verworfen für den Betrieb: Langflow (kein buchbarer Dienst, Mail-Anhänge und Word nur mit eigenem Code, PDF nur als Text). n8n Cloud bleibt Ausweichkandidat (Mail-Anhänge ja, Word-Vorlage nicht dokumentiert). Nicht belegt bei Power Automate: Verarbeitung in der EU, Preis bei Monatszahlung, Kosten der KI-Credits.

## 7 Zeitaufwand

**Wir bis zur Abgabe am 16.12.** (gilt nur, wenn der Ansatz gewählt wird)

| Wann | Was |
|---|---|
| Mo 30.11. | Fragen Runde 3 verschicken |
| bis Mi 02.12. | Zugang Power Automate prüfen, PoC-Werkzeug festlegen |
| bis Fr 04.12. | Testdokumente, Word-Vorlage mit Feldern und Grenzwertregeln in Excel; wer Testfälle schreibt, baut nicht |
| 05.–09.12. | PoC bauen: Lesen, Abgleich mit Ampel, Vorlage füllen. Reihenfolge so, dass Lesen und Abgleich zuerst stehen; das Füllen der Vorlage ist der Teil, der bei Zeitnot wegfällt |
| 10.–11.12. | Messen, zwei Läufe |
| 12.–13.12. | Konzept, Schwellenfall, Dauerbetrieb schreiben |
| 14.–15.12. | Prüfer, Personas, Puffer |

**Die Firma:** im Pilot nach GF 26–39 Tage (zwei bis drei Personen, je höchstens ein Tag pro Woche, drei Monate; GF 2B 1.4a). Die CFO nennt „interner Aufwand höchstens ein Tag pro Woche“ ohne „je Beteiligtem“ (Z. 193), das wären rund 13 Tage. Beide Aussagen stammen aus Iteration 1, der Widerspruch ist offen (Widersprüche #6). Gerechnet wird mit der Angabe des GF (Entscheidung Ole, 28.11.2026). Nicht in den Kosten: die Baseline vor dem Piloten, das Aufschreiben von Checkliste und Regeln, das Anonymisieren. Der Aufwand dafür ist unbekannt.

## 8 Fragen, an denen der Ansatz hängt

Nur Fragen, deren Antwort etwas Neues bringt. Zahlen werden nicht nachgefragt, dort gelten die Annahmen.

| Frage (Runde 3) | Was daran hängt |
|---|---|
| R2 3.7 Microsoft-Paket, Händler, MFA-Richtlinie | ob Power Automate wählbar ist; seit der Umstellung von Beginn an |
| R2 3.2 Ablageort der Vorlagen | Teil B, von Beginn an |
| R2 3.3 Vertraulichkeitsklauseln | Datenschutz, nutzbare Berichte |
| R2 3.8 Anonymisierte Dokumente | Testdaten, Wahl des Modells |
| R3 3.6 Weg des Laborberichts, gemeinsame Nummer | Eingang und Zuordnung |
| 1B 3.3 Abbruchkriterium | Messplan |
| R2 3.5 Rechenweise der Amortisation | ob netto oder brutto gerechnet wird und ab wann gezählt wird |

R2 3.5 ist wieder aufgenommen (Ole, 28.11.2026): Die CFO nennt Fristen (12, spätestens 18 Monate; laufende Kosten ab dem ersten Monat gedeckt, Z. 184), aber nicht, ob netto oder brutto gerechnet wird und ab wann gezählt wird. Die Teambasis führt das als Lücke L8 ([[Annahmen & Basiswerte]]).

**Für den Vergleich:** Die Teambasis rechnet den Payback mit 10.000 € extern und 20.000–30.000 € laufenden Kosten und kommt auf 708–979 Stunden ([[Annahmen & Basiswerte]]). Diese Seite rechnet mit eigenen, niedrigeren Kosten (2.000 € extern, 8.156 € laufend). Beim Vergleich müssen alle Ansätze auf derselben Basis stehen.

Nicht von der Firma zu klären: EU-Verarbeitung, Monatszahlung und KI-Credits (Hersteller); Lesegenauigkeit (eigener Versuch); Workflow statt Agent (Gruppe).

## 9 Einordnung für die Bewertungsmatrix

Ohne Punkte. Die setzt die Gruppe, nicht der Autor.

| Kriterium | Stand dieses Ansatzes |
|---|---|
| K.-o. echter Agent | nein, Workflow; hängt an Hindernis 1 |
| K.-o. Bewertung und Signatur beim Menschen | erfüllt |
| K.-o. kein Eingriff in bauAV und DATEV | erfüllt |
| K.-o. Datenschutz lösbar | offen (EU-Verarbeitung, R2 3.3) |
| K.-o. Pilot ≤ 10 T€ extern, Lizenzen ≤ 1.000 €/Monat | offen: Lizenz 13 €/Monat nur bei Jahresabrechnung belegt, KI-Credits ohne Preis, Kostendach nicht belegt |
| K.-o. anonymisierte Testdaten | im PoC nicht erfüllt (erfundene Dokumente); der GF erwartet für den PoC echte, anonymisierte Daten (GF 1A 1.3, Volltext Z. 44) |
| 400 PL-Stunden | nur als Schwelle: 96 / 48 min je Bericht |
| 30 % Zeit im Pilotschritt | misst erst der Pilot |
| Payback ≤ 12 Monate | nur als Schwelle: 91–116 / 45–58 min je Bericht (Pilot nach GF) |
| Fehler- und Haftungsrisiko | Der Workflow schreibt Werte in den Entwurf; gesichert durch volle Prüfung der ersten 30 Berichte, danach Stichprobe auf Grün, Fundstelle, Ampel, Prüfer und Freigabe. Nicht getestet |
| Priorität des GF | Bericht ist Rang 1 (GF 2B 1.1) |
| Machbarkeit bis 16.12. | eigene Einschätzung: Lesen und Abgleich als PoC machbar, Füllen der Vorlage knapp; Werkzeugzugang und Testdokumente fehlen noch |
