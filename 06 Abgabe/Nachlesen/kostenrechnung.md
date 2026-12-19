> **Stand: 16.12.2026.** Diese Fassung gehört zum Empfehlungsschreiben vom 16.12.2026 und ersetzt hier die Fassung vom 15.12. Die frühere Rechnung liegt weiter im Arbeitsordner: [Kostenrechnung Team-Workflow](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Kostenrechnung%20Team-Workflow.md). Was sich geändert hat, steht in Abschnitt 9.
> Zurück zur [Übersicht](README.md).
>
> **Nachtrag vom 19.12.2026:** Die Abschnitte 10 und 11 sind nach der Abgabe ergänzt. Abschnitt 10 erklärt die zweite Rechnung aus dem Team, die auf 10,8 Monate kommt, und zeigt Schritt für Schritt den Unterschied zu den 19,7 Monaten. Abschnitt 11 trägt Belege, Formeln und Gegenproben nach. Die Abschnitte 1 bis 9 sind unverändert und gehören zum Schreiben vom 16.12.

# Kostenrechnung Team-Workflow

Rechenblatt: [kostenrechnung.xlsx](kostenrechnung.xlsx) mit den Blättern „Ergebnis“, „Kosten“, „Zeit“ und „Annahmen“. Alle Ergebnisse sind dort Formeln, die gelben Felder im Blatt „Annahmen“ sind Eingaben. Dieser Text erklärt die Rechnung Schritt für Schritt. GitHub zeigt das Rechenblatt nicht an, bitte herunterladen.

Bezug: Auftragsschritt 3, den Proof of Concept betriebswirtschaftlich prüfen. Gerechnet ist der Team-Workflow für das Teilgutachten Asbest in Berlin.

## Kurz gesagt

**Im Basisfall hat sich die Einführung nach rund 20 Monaten bezahlt. Die Vorgabe von höchstens 18 Monaten wird damit knapp verfehlt.** Auch die verlangten 400 freien Stunden im Jahr erreicht der Basisfall nicht (363 Stunden). Beides hält erst der mittlere Fall. Die Grenze liegt bei rund 1,6 Stunden Ersparnis je Bericht im störungsfreien Ablauf.

**Der größte Posten ist Arbeitszeit, nicht Software.** Von 9.480 € Einführung fließen 834 € nach außen. n8n und die KI kosten zusammen 28 € im Monat.

**Alle Ersparnisse sind geschätzt, nicht gemessen.** Belastbar wird die Rechnung erst mit der Zeitmessung im Pilot, die Frau von Alexingen verlangt (CFO 2B 1.2).

## Kennzeichnung

- **G** = von Schadinsky genannt, mit Interview-Code
- **E** = daraus errechnet
- **A** = unsere Annahme, nicht belegt
- **C** = Herstellerangabe, also ein Listenpreis

Interview-Codes wie `CFO 1B 3.4b` nennen Person, fragende Gruppe und Nummer der Frage. Die Volltexte liegen in `03 Interviews/Iteration 1/Volltext/` und `03 Interviews/Iteration 3/Volltext/`.

## So hängt die Rechnung zusammen

Die Rechnung folgt dem Weg, den Frau von Alexingen vorgibt (CFO 1B 3.4a, CFO 1B 3.4b):

1. Der Workflow spart dem Projektleiter (PL) Zeit beim Bericht.
2. Störungen fressen einen Teil davon wieder auf. Übrig bleiben die freien Stunden.
3. Ein Teil der freien Stunden wird verkauft, also für zusätzliche Aufträge genutzt.
4. Jede verkaufte Stunde bringt 72 € Deckungsbeitrag.
5. Davon gehen die laufenden Kosten ab. Was bleibt, ist der Überschuss.
6. Aus dem Überschuss muss sich die Einführung bezahlen. Die Monate zählen ab dem Dauerbetrieb, der Nutzen im Pilot zählt nicht mit (CFO 1B 3.4a).

## 1. Wie viel Zeit der Workflow spart

Blatt „Zeit“ im Rechenblatt.

**Ausgangspunkt:** Schadinsky schreibt rund 320 Standardberichte im Jahr (G, CFO 1B 3.1). Die Rechnung nimmt an, dass alle 320 einen Asbest-Teil haben und in Berlin liegen (A). Gezählt hat das niemand. Der Pilot muss den Anteil messen.

**Ersparnis im störungsfreien Ablauf:** 90 Minuten je Bericht, die Bedienung des Workflows eingerechnet (A). Das ist das untere Ende der Spanne von 1,5 bis 2,4 Stunden aus der Fassung vom 15.12. Dort ist sie hergeleitet: Der Workflow berührt rund 3,6 bis 4 Stunden eines Berichts, also knapp die Hälfte der 7,5 bis 8 Stunden (G, BL 1B 3.2c).

| Schritt | Rechnung | Stunden im Jahr | Kennung |
|---|---|---|---|
| Ersparnis vor Störungen | 320 Berichte × 90 min | 480,0 | E aus G und A |
| Berichte von Hand | 10 % der Berichte laufen ohne Workflow | −48,0 | A |
| Zusammenführen mit anderen Schadstoffen | 320 × 65 % × 12 min | −41,6 | A |
| Fehlalarme | 320 × 0,02 h | −6,4 | A |
| Nacharbeit an Laborberichten, Anteil PL | 640 Laborberichte × 20 % × 20 min, davon die Hälfte | −21,3 | A |
| **freie Stunden der Projektleiter** | | **362,7** | E |

Das sind **68 Minuten je Bericht** nach allen Abzügen.

Zur Nacharbeit: Die Rechnung nimmt zwei Laborberichte je Gutachten an. Bei jedem fünften gibt es ein Problem, das 20 Minuten kostet. Projektleiter und Assistenz teilen sich diese Zeit je zur Hälfte. Der Anteil des Projektleiters mindert die freie Zeit. Der Anteil der Assistenz steht bei den laufenden Kosten (Abschnitt 4).

## 2. Was die freie Zeit wert ist

| Schritt | Rechnung | Ergebnis | Kennung |
|---|---|---|---|
| verkaufte Stunden | 362,7 h × 65 % | 235,7 h | E; 60 bis 70 % nennt die CFO (G, CFO 1B 3.4b), 65 % ist die Mitte |
| Deckungsbeitrag je Stunde | 90 € × 80 % | 72 € | G, CFO 1B 3.4b |
| **zusätzlicher Deckungsbeitrag im Jahr** | 235,7 h × 72 € | **16.973 €** | E |

Das Rechenblatt nennt bei diesen drei Werten das Kürzel CFO 1B 3.4a. Die Zahlen stehen in der Antwort CFO 1B 3.4b.

Die 65 % gelten nur, wenn es genug Aufträge für die freien Stunden gibt. Ob die Stunden wirklich in Aufträgen landen, zeigt erst der Betrieb (CFO 1B 3.5b).

## 3. Was die Einführung kostet

Blatt „Kosten“ im Rechenblatt. Arbeitszeit ist zum internen Satz bewertet: Projektleiter 60 € je Stunde, Herr Blanco 65 € (G, CFO 1B 3.4d).

**Der Pilot:** drei Monate, drei Projektleiter, je zehn Gutachten, zusammen 30 (A, unsere Planung). Höchstens drei Monate gibt Herr Schadinsky vor (G, GF 2B 1.4a). Als Team nennt er Herrn Blanco plus ein, zwei Mitarbeiter. Unsere Planung setzt drei Projektleiter an, also einen mehr.

| Posten im Pilot | Menge | Satz | Betrag |
|---|---|---|---|
| Durchführung: PL bedient den Workflow und vergleicht, 40 min je Gutachten | 20 h | 60 € | 1.200,00 € |
| Kontrolle: Herr Blanco prüft jeden Entwurf, 20 min je Gutachten | 10 h | 65 € | 650,00 € |
| Zeitmessung für den Vergleich, 30 min je Gutachten | 15 h | 60 € | 900,00 € |
| Vorbereitung der Einweisung durch Herrn Blanco | 2 h | 65 € | 130,00 € |
| Einweisung der drei Pilot-PL, 1,5 h je Person | 4,5 h | 60 € | 270,00 € |
| Schulungsleitung durch Herrn Blanco | 1,5 h | 65 € | 97,50 € |
| Wochenrunden Herr Blanco, 13 Termine zu 45 min | 9,75 h | 65 € | 633,75 € |
| Wochenrunden der drei Pilot-PL | 29,25 h | 60 € | 1.755,00 € |
| Rückwärtstest an fünf abgeschlossenen Projekten | 8 h | 65 € | 520,00 € |
| Auswertung und Korrekturen am Ende | 12,5 h | 65 € | 812,50 € |
| **Arbeitszeit im Pilot** | **112,5 h** | | **6.968,75 €** |
| Software: n8n und KI, drei Monate | 3 | 28 € | 84,00 € |
| **Pilot gesamt** | | | **7.052,75 €** |

Alle Mengen im Pilot sind unsere Planung (A).

**Einrichtung und Schulung der übrigen Projektleiter:**

| Posten | Menge | Satz | Betrag | Kennung |
|---|---|---|---|---|
| Installation durch Herrn Blanco | 16 h | 65 € | 1.040,00 € | A |
| Datenschutzberater, extern | pauschal | | 750,00 € | G, GF 1B 3.5: 600 bis 900 €, gerechnet ist die Mitte |
| Einweisung der übrigen sechs PL, 1,5 h je Person | 9 h | 60 € | 540,00 € | A; rund neun PL insgesamt |
| Schulungsleitung durch Herrn Blanco | 1,5 h | 65 € | 97,50 € | A |

**Einführung insgesamt: 9.480,25 €**, einmalig. Davon fließen **834 € nach außen**: 750 € für den Datenschutzberater und 84 € für Software im Pilot. Die übrigen 91 % sind Arbeitszeit im Haus.

**Zum Vergleich:** Frau von Alexingen nennt rund 22.000 € Einführung (CFO 1B 3.4b). Darin stecken 200 interne Pilotstunden zu gut 12.000 € (CFO 1B 3.4d) und 10.000 € extern, die sie selbst eine Obergrenze nennt (CFO 1A 1.1). Unsere Planung kommt mit 112,5 Pilotstunden und 834 € extern aus.

## 4. Was der Workflow im Dauerbetrieb kostet

| Posten im Jahr | Menge | Satz | Betrag | Kennung |
|---|---|---|---|---|
| Kontrolle durch Herrn Blanco: Stichproben und Fehlerlisten, 5 % von 1.650 h | 82,5 h | 65 € | 5.362,50 € | G, CFO 1B 3.4c |
| Grenzwerte pflegen, 3,5 h im Monat | 42 h | 65 € | 2.730,00 € | G, GF 1B 3.2a: drei bis vier Stunden im Monat |
| Auffrischung für alle neun PL, je 1 h | 9 h | 60 € | 540,00 € | A |
| Einarbeitung eines neuen PL | 2 h | 60 € | 120,00 € | A |
| Schulungsleitung durch Herrn Blanco | 4 h | 65 € | 260,00 € | A |
| Nacharbeit an Laborberichten, Anteil Assistenz | 21,3 h | 40 € | 853,33 € | A |
| externe Betreuung bei technischen Problemen | 10 h | 100 € | 1.000,00 € | A |
| Software: n8n 24 € und KI 4 € im Monat | 12 | 28 € | 336,00 € | C und A |
| **laufende Kosten im Jahr** | | | **11.201,83 €** | E |

Das sind 933 € im Monat. Die Prüfung jedes einzelnen Entwurfs durch den Projektleiter ist kein Posten in dieser Tabelle. Sie gehört nach Frau von Alexingen in die Bearbeitungszeit (CFO 1B 3.4c) und steckt in der Ersparnis je Bericht.

**Wo wir unter den Obergrenzen der CFO bleiben:** Für Schulung und Weiterentwicklung nennt sie höchstens 5.000 € im Jahr, für externe Betreuung und Wartung höchstens 3.000 € (CFO 2B 1.4). Unsere Planung setzt 920 € und 1.000 € an. Was die vollen Obergrenzen bedeuten, steht in Abschnitt 7.

## 5. Wann sich die Einführung bezahlt hat

Blatt „Ergebnis“ im Rechenblatt. Die drei Fälle unterscheiden sich nur in der Ersparnis je Bericht im störungsfreien Ablauf. Alle anderen Annahmen bleiben gleich.

| | Basis | mittel | günstig |
|---|---|---|---|
| Ersparnis je Bericht, störungsfrei | 90 min (1,5 h) | 105 min (1,75 h) | 120 min (2,0 h) |
| Ersparnis vor Störungen im Jahr | 480 h | 560 h | 640 h |
| freie Stunden im Jahr, nach Störungen | 362,7 h | 434,7 h | 506,7 h |
| das sind je Bericht | 68 min | 81,5 min | 95 min |
| zusätzlicher Deckungsbeitrag im Jahr | 16.972,80 € | 20.342,40 € | 23.712,00 € |
| laufende Kosten im Jahr | 11.201,83 € | 11.201,83 € | 11.201,83 € |
| **Überschuss im Jahr** | **5.770,97 €** | **9.140,57 €** | **12.510,17 €** |
| **Einführung bezahlt nach** | **19,7 Monaten** | **12,4 Monaten** | **9,1 Monaten** |

Rechenweg am Basisfall: 9.480,25 € Einführung geteilt durch 480,91 € Überschuss im Monat ergibt 19,7 Monate.

Im Empfehlungsschreiben stehen diese Werte gerundet: 363 / 435 / 507 Stunden, 17.000 / 20.300 / 23.700 €, 5.800 / 9.100 / 12.500 €, 20 / 12 / 9 Monate.

## 6. Gegen die Vorgaben der CFO

Basisfall, wie im Blatt „Ergebnis“:

| Vorgabe | Quelle | Basisfall | Ergebnis |
|---|---|---|---|
| mindestens 400 freie PL-Stunden im Jahr | CFO 2B 1.5 | 363 h | verfehlt |
| Einführung nach 12 Monaten bezahlt | CFO 1A 1.1 | 19,7 Monate | verfehlt |
| spätestens nach 18 Monaten | CFO 1A 1.1, CFO 1B 3.4b | 19,7 Monate | verfehlt |
| mindestens 30 % Zeitersparnis | CFO 2B 1.5 | 28 % bei 4 h Bezug, 31 % bei 3,6 h | offen, hängt am Bezug |

**Zu den 30 %:** 68 Minuten sind 28 % von 4 Stunden und 31 % von 3,6 Stunden. Das ist der Teil des Berichts, den der Workflow berührt (A). Bezogen auf den ganzen Bericht mit 7,5 bis 8 Stunden wären es 14 bis 15 % (E). Worauf sich die 30 % beziehen, muss vor dem Pilot festgelegt werden.

Im mittleren und im günstigen Fall werden die 400 Stunden und die 18 Monate eingehalten. Die 12 Monate hält nur der günstige Fall.

Nicht gerechnet sind zwei weitere Vorgaben: keine höhere Fehlerquote als heute (CFO 2B 1.5) und laufende Kosten, die ab dem ersten Monat gedeckt sind (CFO 2B 1.4). Im Jahresmittel liegt der Deckungsbeitrag mit 1.414 € im Monat über den laufenden Kosten von 933 €. Ein Jahresmittel reicht als Nachweis aber nicht. Beides muss der Pilot an echten Aufträgen zeigen.

## 7. Schwellen und Gegenrechnungen

Diese Werte stehen nicht im Rechenblatt. Wir haben sie mit denselben Formeln und Annahmen errechnet (E).

**Welche Ersparnis je Bericht nötig ist** (störungsfreier Ablauf):

| Ziel | nötige Ersparnis je Bericht | freie Stunden im Jahr |
|---|---|---|
| Überschuss von null | 64 min (1,1 h) | 239 h |
| Einführung in 18 Monaten bezahlt | 92 min (1,5 h) | 374 h |
| 400 freie Stunden im Jahr | 98 min (1,6 h) | 400 h |
| Einführung in 12 Monaten bezahlt | 107 min (1,8 h) | 442 h |

**18 Monate und 400 Stunden zusammen verlangen also rund 1,6 Stunden je Bericht.** Diese Zahl steht im Empfehlungsschreiben. Unter rund 1,1 Stunden bleibt kein Überschuss, dann bezahlt sich die Einführung nie.

**Mit 22.000 € Einführung**, wie Frau von Alexingen sie nennt (CFO 1B 3.4b): Basis 45,7 Monate, mittel 28,9, günstig 21,1. Für 18 Monate wären 130 Minuten je Bericht nötig, also rund 2,2 Stunden.

**Mit den vollen Obergrenzen der CFO für Schulung und Betreuung** (5.000 € und 3.000 € statt 920 € und 1.000 €, CFO 2B 1.4) steigen die laufenden Kosten auf 17.281,83 € im Jahr:

| | Basis | mittel | günstig |
|---|---|---|---|
| Überschuss im Jahr | −309 € | 3.061 € | 6.430 € |
| Einführung bezahlt nach | nie | 37,2 Monaten | 17,7 Monaten |

Im Basisfall bliebe dann kein Überschuss. Das steht so im Empfehlungsschreiben.

## 8. Was angenommen ist und was die Rechnung nicht enthält

**Genannt (G) sind nur:** die 320 Berichte, die 7,5 bis 8 Stunden je Bericht, die 60 bis 70 % Verkaufsquote, die 72 € je Stunde, die Kostensätze von 60 und 65 €, die Kontrolle mit 5 %, die Pflege der Grenzwerte, die Spanne für den Datenschutzberater und die Vorgaben der CFO.

**Alles andere ist unsere Annahme (A).** Die größte Wirkung haben:
- die Ersparnis je Bericht im störungsfreien Ablauf (90, 105 oder 120 Minuten)
- der Anteil der Berichte mit Asbest in Berlin, gerechnet mit 100 %
- die Abzüge für Handarbeit, Zusammenführen, Fehlalarme und Nacharbeit
- die Planung des Pilots mit 112,5 Stunden
- Schulung und externe Betreuung im Dauerbetrieb

**Schwächen dieser Rechnung:**
- **Es gibt keinen vorsichtigen Fall.** Der schlechteste gerechnete Fall ist der Basisfall. Liegt die Ersparnis darunter, verlängert sich die Zeit schnell: Bei 64 Minuten bleibt kein Überschuss.
- **Passen nicht alle 320 Berichte, sinkt der Nutzen im gleichen Verhältnis.** Die laufenden Kosten bleiben fast gleich.
- **Der Satz der Assistenz (40 € je Stunde) und die Zahl von neun Projektleitern** sind aus der Fassung vom 15.12. übernommen.

**Nicht beziffert:**
- Umstellung der KI auf einen Anbieter in der EU. Im Test laufen die Modelle noch bei Anbietern aus den USA, nur mit erfundenen Daten. Gerechnet ist der Preis eines EU-Anbieters (Mistral).
- Umzug der Projektordner vom Dateiserver in die Microsoft-Cloud (CFO 1B 3.2a)
- Zustimmung der Auftraggeber vor dem Pilot (CFO 1B 3.3)
- Ausbau auf weitere Schadstoffe und die Erlöse daraus
- Qualität und Haftung

**Messen im Pilot:** den Anteil passender Berichte, die Zeit je Bericht vorher und nachher (CFO 2B 1.2), die Problemfälle je Laborbericht und die KI-Kosten je Bericht.

## 9. Was sich gegenüber der Fassung vom 15.12. geändert hat

| | Fassung 15.12. | diese Fassung |
|---|---|---|
| Fälle | vorsichtig, mittel, günstig: 0,7 / 1,5 / 2,2 h je Bericht, nach Störungen | Basis, mittel, günstig: 1,5 / 1,75 / 2,0 h störungsfrei, das sind 1,1 / 1,4 / 1,6 h nach Störungen |
| freie Stunden im Jahr | 224 / 480 / 704 | 363 / 435 / 507 |
| Einführung | rund 14.100 €, mit den 200 Pilotstunden der CFO | 9.480 €, mit 112,5 geplanten Pilotstunden |
| laufende Kosten im Jahr | 15.700 bis 20.700 €, mit den Obergrenzen der CFO für Schulung und Betreuung | 11.202 €, mit eigener Planung für Schulung und Betreuung |
| bezahlt nach | nie / 31 / 8 Monaten | 20 / 12 / 9 Monaten |
| Schwelle für 18 Monate | rund 1,8 h je Bericht, nach Störungen | rund 1,6 h je Bericht, störungsfrei |

Der Hauptunterschied liegt bei den Kosten: Die Fassung vom 15.12. setzte die Obergrenzen der CFO voll an. Diese Fassung plant Pilot, Schulung und Betreuung einzeln und kommt auf niedrigere Beträge. Die Gegenrechnung mit den Obergrenzen steht in Abschnitt 7. Bei der Ersparnis ist diese Fassung vorsichtiger als der frühere mittlere Fall: 363 statt 480 freie Stunden.

## 10. Nachtrag vom 19.12.2026: die zweite Rechnung mit 10,8 Monaten

Am Abend des 16.12.2026 sind im Team zwei Rechenblätter entstanden. Beide hat Elouan aus unserer Gruppe gebaut, beide nutzen dieselben Grunddaten.

| | Rechnung des Schreibens | zweite Rechnung |
|---|---|---|
| Datei | [kostenrechnung.xlsx](kostenrechnung.xlsx), erklärt in den Abschnitten 1 bis 9 | [Kostenrechnung Elouan – Endfassung.xlsx](../../07%20Arbeitspl%C3%A4tze/Elouan/Konzepte/Kostenrechnung%20Elouan%20%E2%80%93%20Endfassung.xlsx) im Arbeitsordner, bitte herunterladen |
| Hauptfall | Basisfall: 19,7 Monate | mittlerer Fall: 10,8 Monate |
| Ersparnis je Bericht im Hauptfall | 1,5 Stunden, davon gehen Störungen ab | 1,5 Stunden, Störungen gehen nicht ab |
| freie Stunden im Jahr | 362,7 | 480 |

**Kurz gesagt:** Beide Rechnungen nehmen 1,5 Stunden Ersparnis je Bericht an. Die Rechnung des Schreibens zieht davon Handarbeit, Zusammenführen und Fehlalarme ab. Die zweite Rechnung zieht sie nicht ab. Das erklärt fast den ganzen Unterschied von rund neun Monaten. Das Empfehlungsschreiben stützt sich auf die Abschnitte 1 bis 9. Wer die Zahl 10,8 Monate aus der Präsentation des Teams kennt, findet hier die Herleitung.

Die Werte dieses Abschnitts haben wir mit den Formeln und Eingaben des zweiten Rechenblatts nachgerechnet (E). Das Blatt selbst zeigt die Ergebnisse erst nach dem Öffnen in Excel.

### 10.1 Was die zweite Rechnung ansetzt

**Der Pilot.** Rahmen wie in Abschnitt 3: drei Monate, drei Projektleiter, 30 Gutachten (A).

| Posten im Pilot | Menge | Satz | Betrag | Unterschied zu Abschnitt 3 |
|---|---|---|---|---|
| Durchführung: PL bedient den Workflow und vergleicht, 40 min je Gutachten | 20 h | 60 € | 1.200,00 € | gleich |
| Kontrolle: Herr Blanco prüft jeden Entwurf, 10 min je Gutachten | 5 h | 65 € | 325,00 € | 10 statt 20 Minuten: −325,00 € |
| Zeitmessung für den Vergleich, 30 min je Gutachten | 15 h | 60 € | 900,00 € | gleich |
| Vorbereitung der Einweisung durch Herrn Blanco | 2 h | 65 € | 130,00 € | gleich |
| Einweisung der drei Pilot-PL, 1,5 h je Person | 4,5 h | 60 € | 270,00 € | gleich |
| Schulungsleitung durch Herrn Blanco | 0 h | 65 € | 0,00 € | nicht angesetzt: −97,50 € |
| Wochenrunden Herr Blanco, 13 Termine zu 45 min | 9,75 h | 65 € | 633,75 € | gleich |
| Wochenrunden der drei Pilot-PL | 29,25 h | 60 € | 1.755,00 € | gleich |
| Rückwärtstest an fünf abgeschlossenen Projekten | 8 h | 65 € | 520,00 € | gleich |
| Auswertung und Korrekturen am Ende | 12,5 h | 65 € | 812,50 € | gleich |
| **Arbeitszeit im Pilot** | **106 h** | | **6.546,25 €** | −6,5 h, −422,50 € |
| Software: n8n und KI, drei Monate | 3 | 28 € | 84,00 € | gleich |
| **Pilot gesamt** | | | **6.630,25 €** | −422,50 € |

Zur Schulungsleitung: Das zweite Rechenblatt führt als offene Frage, ob Herr Blanco die Einweisung selbst hält. Der Schalter dafür steht auf „nein“. Hält er sie selbst, kommen 97,50 € dazu.

**Einrichtung und Schulung der übrigen Projektleiter:** Installation 1.040,00 €, Datenschutzberater 750,00 € (5 Stunden zu 150 €, G, GF 1B 3.5), Einweisung der übrigen sechs PL 540,00 €. Zusammen 2.330,00 €. Die Schulungsleitung durch Herrn Blanco (97,50 € in Abschnitt 3) ist auch hier nicht angesetzt.

**Einmalige Kosten insgesamt: 8.960,25 €.** Das sind 520,00 € weniger als in Abschnitt 3 (325,00 € + 97,50 € + 97,50 €). Nach außen fließen wie dort 834 €.

**Laufende Kosten im Jahr:** alle Posten aus Abschnitt 4 (11.201,83 €) und ein weiterer:

| Posten im Jahr | Menge | Satz | Betrag | Kennung |
|---|---|---|---|---|
| Summe aus Abschnitt 4 | | | 11.201,83 € | E |
| Nacharbeit an Laborberichten, Anteil PL | 21,3 h | 60 € | 1.280,00 € | A |
| **laufende Kosten im Jahr** | | | **12.481,83 €** | E |

Das sind 1.040 € im Monat. Die Rechnung des Schreibens zieht diese 21,3 Stunden von der freien Zeit ab (Abschnitt 1). Die zweite Rechnung lässt die Zeit stehen und setzt dafür Kosten an.

**Nutzen im mittleren Fall:**

| Schritt | Rechnung | Ergebnis | Kennung |
|---|---|---|---|
| freie Stunden | 320 Berichte × 1,5 h | 480 h | E aus G und A |
| verkaufte Stunden | 480 h × 65 % | 312 h | E; 60 bis 70 % nennt die CFO (G, CFO 1B 3.4b) |
| zusätzlicher Deckungsbeitrag im Jahr | 312 h × 72 € | 22.464,00 € | E |
| laufende Kosten im Jahr | | 12.481,83 € | E |
| **Überschuss im Jahr** | | **9.982,17 €** | E |
| **Einführung bezahlt nach** | 8.960,25 € ÷ 831,85 € im Monat | **10,8 Monaten** | E |

**Die drei Fälle der zweiten Rechnung.** Sie unterscheiden sich in der Ersparnis und im verkauften Anteil. Die Werte 0,7 / 1,5 / 2,2 Stunden stammen aus der Fassung vom 15.12. (Abschnitt 9), die Kosten aus der zweiten Rechnung.

| | vorsichtig | mittel | günstig |
|---|---|---|---|
| Ersparnis je Bericht | 0,7 h (42 min) | 1,5 h (90 min) | 2,2 h (132 min) |
| verkaufter Anteil der freien Stunden | 60 % | 65 % | 70 % |
| freie Stunden im Jahr | 224 h | 480 h | 704 h |
| verkaufte Stunden im Jahr | 134,4 h | 312 h | 492,8 h |
| zusätzlicher Deckungsbeitrag im Jahr | 9.676,80 € | 22.464,00 € | 35.481,60 € |
| laufende Kosten im Jahr | 12.481,83 € | 12.481,83 € | 12.481,83 € |
| **Überschuss im Jahr** | **−2.805,03 €** | **9.982,17 €** | **22.999,77 €** |
| **Einführung bezahlt nach** | **nie** | **10,8 Monaten** | **4,7 Monaten** |

Anders als die Rechnung des Schreibens hat die zweite Rechnung also einen vorsichtigen Fall. In ihm deckt der Nutzen die laufenden Kosten nicht.

**Wie stark das Ergebnis schwankt.** Monate, bis die Einführung bezahlt ist, je nach Ersparnis und verkauftem Anteil (Blatt „Payback“ des zweiten Rechenblatts):

| Ersparnis je Bericht | 60 % verkauft | 65 % verkauft | 70 % verkauft |
|---|---|---|---|
| 1,0 h | 80,1 | 43,1 | 29,5 |
| 1,25 h | 22,4 | 17,2 | 14,0 |
| 1,5 h | 13,0 | 10,8 | 9,2 |
| 2,0 h | 7,1 | 6,2 | 5,4 |

**Schwellen der zweiten Rechnung** bei 65 % verkauftem Anteil (E, von uns mit ihren Formeln errechnet):

| Ziel | nötige Ersparnis je Bericht | freie Stunden im Jahr |
|---|---|---|
| Überschuss von null | 50 min (0,8 h) | 267 h |
| Einführung in 18 Monaten bezahlt | 74 min (1,2 h) | 394 h |
| 400 freie Stunden im Jahr | 75 min (1,25 h) | 400 h |
| Einführung in 12 Monaten bezahlt | 86 min (1,4 h) | 458 h |

### 10.2 Von 19,7 auf 10,8 Monate in drei Schritten

| Schritt | freie Stunden | Deckungsbeitrag im Jahr | laufende Kosten im Jahr | Überschuss im Jahr | Einführung | bezahlt nach |
|---|---|---|---|---|---|---|
| Rechnung des Schreibens, Basisfall | 362,7 h | 16.972,80 € | 11.201,83 € | 5.770,97 € | 9.480,25 € | 19,7 Monaten |
| 1. Die Abzüge für Berichte von Hand (48 h), Zusammenführen (41,6 h) und Fehlalarme (6,4 h) entfallen | 458,7 h | 21.465,60 € | 11.201,83 € | 10.263,77 € | 9.480,25 € | 11,1 Monaten |
| 2. Die Nacharbeit des PL (21,3 h) zählt als Kosten statt als Zeitabzug | 480,0 h | 22.464,00 € | 12.481,83 € | 9.982,17 € | 9.480,25 € | 11,4 Monaten |
| 3. Die Einführung ist 520,00 € niedriger | 480,0 h | 22.464,00 € | 12.481,83 € | 9.982,17 € | 8.960,25 € | **10,8 Monaten** |

**Was die Schritte zeigen:**
- **Schritt 1 trägt fast alles.** 96 Stunden mehr freie Zeit verkürzen die Dauer um 8,6 Monate.
- **Schritt 2 wirkt leicht dagegen.** Eine Stunde Nacharbeit kostet als Arbeitszeit 60 €. Als entgangene freie Stunde hätte sie 46,80 € gekostet (65 % von 72 €). Deshalb steigt die Dauer um 0,3 Monate.
- **Schritt 3 ist klein.** 520 € weniger Einführung verkürzen die Dauer um 0,6 Monate.

### 10.3 Wie die beiden Rechnungen zu lesen sind

**Die zweite Rechnung ist die günstigere Lesart.** Sie nimmt an, dass alle 320 Berichte ohne Störung durch den Workflow laufen. Ihr eigenes Blatt „Annahmen“ nennt die Ersparnis deshalb „eher zu hoch“ und zählt auf, was nicht abgezogen ist: die Prüfung jedes Entwurfs durch den Projektleiter, Berichte von Hand, das Zusammenführen mit anderen Schadstoffen und Fehlalarme. Die letzten drei Punkte zieht die Rechnung des Schreibens ab. Die Prüfung des Entwurfs rechnet sie in die 90 Minuten ein (Abschnitt 4).

**Bei 1,5 Stunden Ersparnis liegt das Ergebnis also zwischen rund 11 und rund 20 Monaten.** Wo in dieser Spanne, hängt daran, wie viel Zeit die Störungen wirklich kosten. Die Abzüge sind Annahmen (A), gemessen hat sie niemand.

**Die beiden Grenzen meinen dasselbe Ziel.** Das Schreiben nennt rund 1,6 Stunden Ersparnis je Bericht im störungsfreien Ablauf. Die zweite Rechnung kommt für 400 freie Stunden auf 1,25 Stunden. Beides ist dieselbe Vorgabe, einmal vor und einmal nach den Störungen: 98 Minuten störungsfrei sind nach den Abzügen aus Abschnitt 1 rund 75 Minuten je Bericht, also 400 Stunden im Jahr.

**Gegen die Vorgaben der CFO, mittlerer Fall der zweiten Rechnung:**

| Vorgabe | Quelle | zweite Rechnung | Ergebnis |
|---|---|---|---|
| mindestens 400 freie PL-Stunden im Jahr | CFO 2B 1.5 | 480 h | eingehalten |
| Einführung nach 12 Monaten bezahlt | CFO 1A 1.1 | 10,8 Monate | eingehalten |
| spätestens nach 18 Monaten | CFO 1A 1.1, CFO 1B 3.4b | 10,8 Monate | eingehalten |
| mindestens 30 % Zeitersparnis | CFO 2B 1.5 | 38 % bei 4 h Bezug, 42 % bei 3,6 h, 19 bis 20 % des ganzen Berichts | hängt am Bezug, wie in Abschnitt 6 |

Eingehalten sind die Vorgaben nur, solange keine Störungen auftreten. Mit den Abzügen aus Abschnitt 1 gilt die Tabelle in Abschnitt 6.

**Was beide Rechnungen gemeinsam haben:** Die Ersparnis je Bericht ist geschätzt. Belastbar wird keine der beiden vor der Zeitmessung im Pilot (CFO 2B 1.2). Der Pilot muss deshalb zwei Dinge getrennt messen: die Ersparnis im störungsfreien Ablauf und den Anteil der Berichte mit Störung.

## 11. Nachtrag vom 19.12.2026: Belege, Formeln und Gegenproben zu den Abschnitten 1 bis 9

### 11.1 Belege, die oben fehlen

| Wert | Wo verwendet | Beleg | Kennung |
|---|---|---|---|
| Assistenz 40 € je Stunde | Abschnitt 4, Nacharbeit | „Assistenz rund 40 €/h“ (CFO 2B 1.2) | G |
| Projektleiter 60 € je Stunde | Abschnitte 3 und 4 | CFO 2B 1.2 und CFO 1A 1.1; in CFO 1B 3.4d steht der Wert in der Frage, die Antwort rechnet damit | G |
| rund neun Projektleiter | Abschnitte 3 und 4, Einweisung und Auffrischung | „Rund neun Projektleiter“ (GF 1B 1.8a) | G |
| 1.650 Stunden im Jahr | Abschnitt 4, Kontrolle | „5 % von 1.650 Stunden sind gut 80 Stunden, rund 5.000 Euro“ (CFO 1B 3.4c) | G |
| Datenschutzberater 600 bis 900 € | Abschnitt 3 | vier bis sechs Stunden zu rund 150 € (GF 1B 3.5). Der Betrag zählt zu den höchstens 10.000 € extern, nicht obendrauf | G |

Abschnitt 8 nennt den Satz der Assistenz und die Zahl der Projektleiter als aus der Fassung vom 15.12. übernommen. Beide Werte sind von Schadinsky genannt.

### 11.2 Die Formeln hinter den Schwellen in Abschnitt 7

Mit m als Ersparnis je Bericht in Minuten, störungsfrei:

- **freie Stunden im Jahr** = 320 × m ÷ 60 × 90 % − 41,6 − 6,4 − 21,3 = 4,8 × m − 69,3
- **Überschuss im Jahr** = freie Stunden × 65 % × 72 € − 11.201,83 €. Eine freie Stunde bringt also 46,80 €.
- **nötige freie Stunden für ein Ziel von T Monaten** = (11.201,83 € + 9.480,25 € × 12 ÷ T) ÷ 46,80 €

Beispiel 18 Monate: (11.201,83 € + 6.320,17 €) ÷ 46,80 € = 374,4 Stunden. Daraus m = (374,4 + 69,3) ÷ 4,8 = 92,4 Minuten.

### 11.3 Weitere Vorgaben von Schadinsky, gegen die Planung gehalten

Abschnitt 6 prüft die vier Vorgaben für den Dauerbetrieb. Diese Vorgaben kommen dazu:

| Vorgabe | Quelle | unsere Planung | Ergebnis |
|---|---|---|---|
| Pilot: höchstens 10.000 € extern | CFO 1A 1.1, CFO 2B 1.5 | 834 € | eingehalten |
| Pilot: höchstens drei Monate, kleines Team | GF 2B 1.4a | drei Monate, Herr Blanco und drei PL | Laufzeit eingehalten, ein PL mehr als genannt |
| Pilot: 200 interne Stunden | CFO 1B 3.4d | 112,5 h | darunter |
| Pilot: interner Aufwand höchstens ein Tag je Woche | CFO 2B 1.5 | 112,5 h in 13 Wochen, also 8,7 h je Woche | knapp darüber, wenn ein Tag 8 Stunden hat (A): 104 h wären die Grenze |
| laufende Kosten höchstens 20.000 bis 30.000 € im Jahr, alles zusammen | CFO 1A 1.1, CFO 2B 1.4 | 11.202 € | eingehalten |
| Lizenzen und API höchstens 1.000 € im Monat | CFO 1C 1.1 | 28 € | eingehalten |
| festes Kostendach, keine Preise nach Nutzung ohne Obergrenze | CFO 1C 1.1 | n8n zum festen Monatspreis; die KI rechnet nach Verbrauch ab | offen: Für die KI muss vor dem Pilot eine feste Ausgabengrenze eingerichtet werden. Das ist nicht getestet |
| keine langen Verträge, monatlich kündbar | CFO 2B 1.5 | n8n Cloud Starter mit monatlicher Zahlung ([Entscheidungslog](../../01%20Auftrag%20%26%20Projekt/Entscheidungslog.md) Nr. 31) | eingehalten laut Herstellerangabe (C) |

Zum Tag je Woche: Die Angabe stammt aus der ersten Fragerunde. In der dritten nennt Frau von Alexingen 200 interne Pilotstunden (CFO 1B 3.4d). Von den 112,5 Stunden liegen 10 vor dem ersten Pilotgutachten: der Rückwärtstest und die Vorbereitung der Einweisung.

**Nicht als eigener Posten gerechnet:** Frau von Alexingen verlangt vor dem Pilot vier Wochen Zeitaufschreibung bei einigen Mitarbeitern als Ausgangswert (CFO 2B 1.2). Die Rechnung enthält dafür nur die 15 Stunden Zeitmessung im Pilot (A). Reicht das nicht, steigen die Pilotkosten.

### 11.4 Gegenprobe mit der Rechnung der CFO

Frau von Alexingen rechnet für ihre Vorgabe von 400 freien Stunden so: 400 Stunden zu 90 € bei rund 80 % Deckungsbeitrag decken knapp 30.000 € laufende Kosten (CFO 2B 1.5). Das sind 400 × 72 € = 28.800 €. Dabei ist jede freie Stunde verkauft.

In der dritten Fragerunde nennt sie 60 bis 70 % als realistisch (CFO 1B 3.4b). Es gilt die spätere Angabe. Mit 65 % bringen 400 freie Stunden 18.720 € Deckungsbeitrag. Nach unseren laufenden Kosten von 11.201,83 € bleiben 7.518,17 € im Jahr. Die Einführung von 9.480,25 € wäre dann nach 15,1 Monaten bezahlt (E).

**Das heißt:** Wer genau 400 freie Stunden erreicht, hält mit unseren Kosten auch die 18 Monate. Die 12 Monate hält er nicht.

## Quellen

- Interviews: `03 Interviews/Iteration 1/Volltext/` und `03 Interviews/Iteration 3/Volltext/`
- Zweite Rechnung (Abschnitt 10, ergänzt am 19.12.2026): [Kostenrechnung Elouan – Endfassung.xlsx](../../07%20Arbeitspl%C3%A4tze/Elouan/Konzepte/Kostenrechnung%20Elouan%20%E2%80%93%20Endfassung.xlsx), Blätter „Annahmen“, „Pilot“, „Einführung“, „Dauerbetrieb“, „Nutzen“, „Payback“ und „Szenarien“
- Herleitung der Ersparnis je Bericht und der Abzüge: [Kostenrechnung Team-Workflow, Fassung 15.12.](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Kostenrechnung%20Team-Workflow.md), Abschnitt 1. Das Rechenblatt nennt sie „Team-Excel“; gemeint ist das [Rechenblatt vom 15.12.](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Kostenrechnung%20Team-Workflow.xlsx).
- Preise: n8n Cloud Starter 24 € im Monat (C, n8n.io/pricing, abgerufen 15.12.2026); KI 4 € im Monat als geschätzter Verbrauch (A)
- Werkzeugwahl: [Entscheidungslog](../../01%20Auftrag%20%26%20Projekt/Entscheidungslog.md) Nr. 30 (EU-Hosting) und Nr. 31 (n8n Cloud Starter)
