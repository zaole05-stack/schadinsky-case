> **Kopie zum Nachlesen.** Original: [`05 Lösungsansätze/3 Konzept & PoC/Kostenrechnung Team-Workflow.md`](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Kostenrechnung%20Team-Workflow.md) · Stand: 2026-12-15 · Status: Entwurf, Neufassung 15.12. (ersetzt die reine Werkzeugrechnung vom 14.12.); nach Prüfung 15.12. (Prüfer, CFO-Sicht, Codex) nachgebessert; 16.12. Rückwärtstest und Messdesign ergänzt
> In der Kopie sind nur die Verweise an GitHub angepasst, der Inhalt ist unverändert.
> Zurück zur [Übersicht](README.md).

# Kostenrechnung Team-Workflow

Rechenblatt: `Kostenrechnung Team-Workflow.xlsx` (gleicher Ordner). Alle Ergebnisse sind dort Formeln. Blaue Zahlen sind Eingaben, gelb hinterlegt sind Annahmen mit großer Wirkung. Das Blatt „Ergebnis“ steht vorn. Gebaut wird die Datei mit `07 Arbeitsplätze/Elouan/Konzepte/kostenrechnung_build.py`.

Bezug: Auftragsschritt 3, PoC betriebswirtschaftlich prüfen. Gerechnet ist der Team-Workflow für das Teilgutachten Asbest in Berlin (Ole Labor-Eingang → Flo, Jassin, Carlo), auf n8n Cloud Starter ([Entscheidungslog](../../01%20Auftrag%20%26%20Projekt/Entscheidungslog.md) #31).

## Kurz gesagt

**Der Workflow kann sich rechnen, aber nur im mittleren oder günstigen Fall, und nur, wenn die Schulungskosten deutlich unter der Obergrenze der CFO bleiben.** Im mittleren Fall hat sich die Einführung nach 16 Monaten bezahlt gemacht, wenn keine Schulungskosten anfallen. Setzt man die Obergrenze der CFO für Schulung voll an, sind es 31 Monate. Mit unserer eigenen Schätzung aller Posten sind es 7 Monate. Die CFO sagt selbst: „Einen Agenten, der sich erst im dritten Jahr trägt, brauchen wir nicht“ (CFO 2B 1.4).

**Der größte Kostenblock ist Arbeitszeit, nicht Software.** Die Einführung besteht zu rund 90 % aus Stunden von Blanco und den Projektleitern. Die Werkzeuge (n8n und KI) kosten nur 25 bis 33 € im Monat.

**Alle Ersparnisse sind geschätzt, nicht gemessen.** Belastbar wird die Rechnung erst mit der Zeitmessung im Pilot, die die CFO verlangt (CFO 2B 1.2).

## So hängt die Rechnung zusammen

Die Rechnung folgt dem Weg, den die CFO selbst vorgibt (CFO 1B 3.4a/b):

1. **Der Workflow spart dem Projektleiter (PL) Zeit** beim Schreiben des Berichts.
2. **Ein Teil dieser freien Zeit wird verkauft**, also für zusätzliche Aufträge genutzt. Die CFO hält 60 bis 70 % für realistisch.
3. **Jede verkaufte Stunde bringt 72 €.** Der Kunde zahlt 90 €, davon bleiben nach den Fremdkosten (vor allem Labore) 80 %. Das ist zusätzlicher Deckungsbeitrag, kein Umsatz.
4. **Davon gehen die laufenden Kosten ab**, die jedes Jahr anfallen, solange der Workflow läuft. Was übrig bleibt, ist der Überschuss.
5. **Aus dem Überschuss muss sich die Einführung bezahlen.** Payback heißt: Einführungskosten geteilt durch den Überschuss pro Monat. Der Nutzen im Pilot zählt nicht mit (CFO 1B 3.4a).

Jeder Schritt ist in drei Fällen gerechnet: **vorsichtig, mittel, günstig.** Der mittlere Fall ist unsere Schätzung.

## Kennzeichnung

- **G** = genannt von Schadinsky, mit Interview-Code
- **E** = daraus errechnet
- **A** = unsere Annahme, **interpretiert und nicht belegt**
- **C** = Herstellerangabe, also ein Listenpreis

**Regel für Obergrenzen:** Wo die CFO nur eine Obergrenze oder einen Richtwert nennt, steht ihre Zahl in der Spalte „CFO-Werte“. Unsere eigene Schätzung steht in der Spalte „eigen“ daneben. Das betrifft drei Posten: die 200 Pilotstunden, die externe Betreuung mit 3.000 € und die Schulung mit 5.000 €. So kann uns niemand vorwerfen, wir hätten uns die Zahlen schöngerechnet.

## 1. Wie viel Zeit der Workflow spart

**Ausgangspunkt:** Schadinsky schreibt rund 320 Standardberichte im Jahr (G, CFO 1B 3.1). Ein Bericht kostet den PL 7,5 bis 8 Stunden (G, BL 1B 3.2c).

**Welcher Teil davon Asbest ist, nennt niemand.** Wir leiten es ab (A):
- Blanco sagt, rund 70 % der Arbeit seien Regelarbeit und 30 % Kopfarbeit (BL 1A 1.2).
- Asbest macht etwa die Hälfte der Proben aus, denn Labor A für Asbest und KMF bekommt rund 50 % (BL 1B 3.4a).
- Daraus folgt: Rund 2,6 Stunden je Bericht hängen am Asbest, davon 1,4 h Daten und 1,2 h Urteil. Dazu kommen 1 bis 1,4 h allgemeine Teile wie Deckblatt und Objektbeschreibung, die der Workflow ebenfalls füllt.
- **Der Workflow berührt also knapp die Hälfte eines Berichts**, rund 3,6 bis 4 Stunden.

**Davon spart er nicht alles.** Die Daten übernimmt er fast ganz, der PL prüft sie nur. Bei den allgemeinen Teilen spart er gut die Hälfte, beim Urteil wenig, denn das bleibt beim PL. Bei einem Bericht ohne Störung spart der PL so **1,5 bis 2,4 Stunden** (A).

**Im Alltag läuft nicht jeder Bericht glatt.** Vier Dinge kosten wieder Zeit:
- **Andere Schadstoffe:** Der Workflow schreibt nur den Asbest-Teil. Hat ein Bericht auch PAK oder PCB, fügt der PL beides zusammen.
- **Problemfälle in Oles Teil:** Ein Laborbericht wird nicht erkannt, etwa weil Labor C keine Projektnummer angibt (BL 1B 3.4b). Die Nacharbeit teilen sich PL und Assistenz je zur Hälfte (Festlegung im Team 15.12.).
- **Fehlalarme:** Der Workflow meldet „Prüfung erforderlich“, wo es nicht nötig ist.
- **Berichte von Hand:** Unter Termindruck oder bei einem Ausfall schreibt der PL ohne Workflow.

**Fehlt ein Laborergebnis wirklich, verliert der Workflow keine Zeit.** Der Entwurf bleibt gesperrt, und die Statusseite zeigt „stehen aus“. Zeit verliert er nur, wenn das Ergebnis da ist, aber nicht erkannt wird. Das steckt in den Problemfällen.

**Ergebnis (A, auf 0,1 h gerundet):**

| | vorsichtig | mittel | günstig |
|---|---|---|---|
| Ersparnis je Bericht | 0,7 h | 1,5 h | 2,2 h |
| freie PL-Stunden im Jahr (× 320) | 224 h | 480 h | 704 h |

Im vorsichtigen Fall drücken vor allem viele Problemfälle die Ersparnis. Wie häufig sie sind, zeigt nur ein Test mit echten Laborberichten. Oles Durchlauftest hatte 4 Problemfälle bei 7 Fällen, die Fälle waren aber absichtlich schwer.

## 2. Was die gesparte Zeit wert ist

Im mittleren Fall: 480 freie Stunden, davon 65 % verkauft, sind 312 Stunden. Mal 72 € ergibt das **22.464 € zusätzlichen Deckungsbeitrag im Jahr.**

| | vorsichtig | mittel | günstig |
|---|---|---|---|
| verkaufte Stunden | 134 h | 312 h | 493 h |
| Nutzen im Jahr | 9.677 € | 22.464 € | 35.482 € |

Verkaufen lässt sich nur, was Kunden nachfragen. 2025 hat Schadinsky rund 80 Aufträge abgesagt (CFO 1B 3.5a). Wir schätzen daraus, dass höchstens 290 bis 840 Stunden im Jahr verkaufbar sind (A). In keinem der drei Fälle greift diese Grenze.

## 3. Was der Workflow im laufenden Betrieb kostet

Die CFO zählt selbst auf, was dazugehört: „Lizenzen, externe Betreuung, interne Kontrolle, Pflege“ (CFO 1B 3.4b). Dazu kommen Schulung (CFO 2B 1.4) und die Assistenzzeit für Problemfälle.

| Posten im mittleren Fall | CFO-Werte | eigen | Woher |
|---|---|---|---|
| Interne Kontrolle: Blanco prüft Stichproben, Fehlerliste, Freigabe von Regeländerungen | 5.000 € | 5.000 € | G, CFO 1B 3.4c |
| Schulung und Weiterentwicklung | 5.000 € | 920 € | CFO: Obergrenze (CFO 2B 1.4) · eigen: nur Schulung (Auffrischung, neue PL, Vorbereitung), Weiterentwicklung nicht geschätzt (A) |
| Externe Betreuung: Zugänge, Updates, Fehlersuche | 3.000 € | 800 € | CFO: Obergrenze (CFO 2B 1.4) · eigen: 8 h × 100 € (A) |
| Pflege durch Blanco: Grenzwerte, Regeln, Vorlagen | 2.730 € | 2.730 € | E aus G, 3,5 h im Monat (GF 1B 3.2a) × 65 € |
| Assistenz für Problemfälle | 853 € | 853 € | E aus A |
| Werkzeuge: n8n und KI | 326 € | 326 € | E aus A und C |
| **Summe L im Jahr** | **16.910 €** | **10.630 €** | |

Kontrolle und Pflege können sich überschneiden, denn die Freigabe von Regeländerungen nennt die CFO bei der Kontrolle (CFO 1B 3.4c). Wir zählen beide voll, das ist eher zu hoch.

Über alle Fälle liegt L mit CFO-Werten bei 15.697 bis 20.723 € und mit eigener Schätzung bei 8.557 bis 15.483 €.

**Bei der externen Betreuung ist unsere Schätzung bewusst knapp.** Den Server betreibt n8n selbst, das steckt im Abo. OneDrive nutzt Schadinsky schon, also gibt es dort Wissen im Haus. Große n8n-Updates kommen mit einem Bericht, was sich ändert; unsere Knoten stehen nicht auf der Liste der entfernten Knoten (n8n 3.0). Neue Laborformate liest die KI schon heute. Deshalb rechnen wir mit 4 bis 12 Stunden im Jahr. Den Stundensatz von 100 € haben wir angenommen, eine Quelle gibt es nicht.

**Die Werkzeuge sind der kleinste Posten.** n8n Cloud Starter kostet 24 € im Monat, egal wie viele PL den Workflow nutzen. Die PL brauchen kein eigenes n8n-Konto, sie nutzen das Formular (C, n8n.io/pricing, abgerufen 15.12.2026). Die KI in Oles und Jassins Teil kostet je nach Fall 13 bis 113 € im Jahr. Zusammen sind das 25 bis 33 € im Monat. Das Kostendach der CFO liegt bei 1.000 € im Monat (CFO 1C 1.1).

**KI-Kosten in zwei Varianten** (Blatt „Werkzeuge“, Preise mit EU-Hosting):
- **Wie gebaut** (Claude für Ole, Gemini für Jassin, auf EU-Endpunkte umgestellt): 13 / 38 / 113 € im Jahr.
- **Alles mit Mistral** (OCR plus Mistral Large 4): 6 / 19 / 47 € im Jahr.
- Der Unterschied liegt bei höchstens 66 € im Jahr. **Für den Payback ist die Modellwahl ohne Bedeutung.** Sie kann nach Qualität und Datenschutz entschieden werden.

## 4. Was die Einführung kostet

**Die „rund 22.000 € Einführung“ der CFO sind ein Rahmen, kein Preis** (CFO 1B 3.4b). Sie bestehen aus 10.000 € extern, ausdrücklich „Obergrenze, nicht der Startwert“ (CFO 1A 1.1), und gut 12.000 € interner Pilotzeit. Wir rechnen deshalb von unten, Posten für Posten.

**Der größte Posten ist die Pilotzeit.** Im Pilot läuft der Workflow parallel zum normalen Ablauf (CFO 1B 3.4a). Der PL schreibt seinen Bericht wie immer und vergleicht ihn mit dem Entwurf. Blanco prüft die Abweichungen. Dazu kommen Zeitmessung, Einweisung, Wochenrunden, der Rückwärtstest und der Abschlussbericht. Diese Stunden fehlen für Aufträge, deshalb zählen sie als Kosten.

**Rückwärtstest vor dem Live-Pilot** (Ergänzung 16.12., nach Diskussion mit Codex): Herr Blanco prüft den Ablauf an fünf abgeschlossenen Projekten, davon zwei schwierige. Die Eingangsdaten (Laborbericht, bauAV-Auftrag, mobiplan-Export) werden anonymisiert, das echte Gutachten bleibt im Haus und dient intern als Vergleich. Blanco bietet solche Fälle selbst an (BL 2B 1.5). Anonymisierte Altfälle gelten als echte Daten (GF 1B 3.4b), deshalb erst nach Datenschutzberater, EU-Anbieter und den nötigen Zustimmungen (CFO 1B 3.3). Er misst Werte, Zuordnung, Regeln und Problemfälle, aber keine Zeitersparnis. Rund 6–10 h (A), er ersetzt den bisherigen Posten „Testfälle vorbereiten“. In der CFO-Sicht liegt er innerhalb der 200 Stunden. Warum nur fünf Fälle: Vermeidbar sind bei einem negativen Ergebnis nur rund 1.200–1.700 € (erste Live-Vergleiche, Einweisung, ggf. Baseline). Ein Test mit 25 Fällen (~1.500 €) lohnt sich dafür nicht, fünf Fälle (~500 €) schon ab 30–40 % Fehlerwahrscheinlichkeit (E aus A).

**Einweisung:** Gerechnet sind alle 9 PL. Im Pilot ist das nur das Pilotteam (Blanco plus ein, zwei PL, GF 2B 1.4a), die übrigen werden vor dem Dauerbetrieb eingewiesen. Beides gehört zur Einführung.
- **Die CFO setzt dafür 200 Stunden an** (G, CFO 1B 3.4d), je zur Hälfte Blanco und PL. Das sind 12.500 €.
- **Unsere Schätzung liegt bei 56 bis 116 Stunden, im Mittel 83** (A). Gerechnet sind 20 bis 40 gemessene Pilotberichte, nicht alle Berichte im Quartal (siehe Abschnitt 5b). Unser Workflow ist nicht kompliziert: Er füllt einen Teil des Berichts, das Urteil bleibt beim PL.

**Die übrigen Posten sind klein:** Installation durch Blanco 10 bis 15 h (A), Prüfung durch den Datenschutzberater 600 bis 900 € (G, GF 1B 3.5), Werkzeuge im Pilot rund 75 bis 100 € (3 Monate).

| Einführung I | vorsichtig | mittel | günstig |
|---|---|---|---|
| mit 200 Pilotstunden (CFO) | 14.475 € | 14.144 € | 13.825 € |
| mit eigenen Pilotstunden | 9.225 € | 6.832 € | 4.815 € |
| davon extern | 1.000 € | 832 € | 675 € |

Extern fallen höchstens rund 1.000 € an. Die Grenze der CFO von 10.000 € (CFO 1A 1.1) wird weit unterschritten. **Nicht eingerechnet** sind die Umstellung der KI auf EU-Anbieter, der Umzug der Projektordner nach SharePoint, das Einholen der Zustimmungen und die Reparatur der Schnittstellen bis zum ersten Lauf der ganzen Kette. Die 10–15 Installationsstunden sind deshalb schwach abgesichert.

## 5. Wann sich die Einführung bezahlt hat

Ziel der CFO: Payback nach 12 Monaten, höchstens 18 (CFO 1A 1.1, CFO 1B 3.4b).

| Payback in Monaten | vorsichtig | mittel | günstig |
|---|---|---|---|
| **CFO-Werte** (200 h, Betreuung 3.000 €, Schulung 5.000 €) | nie | 30,6 | 8,4 |
| CFO-Werte, falls keine Schulung anfällt | nie | 16,1 | 6,7 |
| **eigene Schätzung** | nie | 6,9 | 2,2 |
| zum Vergleich: 22.000 € als Einführung | nie | 47,5 | 13,3 |

**So liest man die Tabelle:**
- **Im günstigen Fall** hält der Workflow die 12 Monate in jeder Rechnung, außer mit den vollen 22.000 €.
- **Im mittleren Fall** entscheidet die Schulung. Mit der vollen Obergrenze von 5.000 € im Jahr bleibt nur ein Überschuss von rund 460 € im Monat, und der Payback liegt bei 31 Monaten. Ohne Schulungskosten sind es 16 Monate, also innerhalb der 18. Mit unserer eigenen Schätzung aller Posten sind es 7 Monate. 18 Monate hält der mittlere Fall mit CFO-Werten nur, wenn Schulung und Weiterentwicklung höchstens rund 1.100 € im Jahr kosten.
- **Im vorsichtigen Fall** gibt es keinen Payback. Die laufenden Kosten sind höher als der Nutzen, egal wie günstig die Einführung ist.

**Die Pilotstunden sind der zweite Hebel.** Mit CFO-Werten ohne Schulung hält der mittlere Fall die 12 Monate, wenn der Pilot höchstens rund 140 Stunden braucht (genau 143 h). Unsere Schätzung von 100 Stunden liegt darunter.

## 5a. Schwellen für das Go nach dem Pilot

Was muss der Pilot messen, damit der Dauerbetrieb die Vorgabe hält? Gerechnet mit den CFO-Werten im mittleren Fall (Blatt „Ergebnis“, Abschnitt „Schwellen“):
- **Für höchstens 18 Monate** braucht es rund **1,8 Stunden** Ersparnis je Bericht, Prüfung eingerechnet. Bei 1,5 Stunden reicht es nur, wenn Schulung und Weiterentwicklung höchstens rund **1.100 €** im Jahr kosten.
- **Für 12 Monate** braucht es rund **2,1 Stunden**.
- **Nachfrage als Test:** Wären nur 290 Stunden im Jahr verkaufbar (untere Grenze unserer Annahme), läge der mittlere Fall bei 43 Monaten.

Dazu kommen Bedingungen ohne Geld: keine höhere Fehlerquote und keine zusätzlichen Haftungsrisiken (CFO 2B 1.5), kein unmarkiert falscher Wert bis zur Freigabe (GF 1B 3.1a).

**Grundgesamtheit:** Gerechnet ist, als hätten alle 320 Berichte einen Asbest-Teil und lägen in Berlin. Beides ist nicht gezählt ([Widersprüche & Datenlücken](../../04%20Probleme/Widerspr%C3%BCche%20%26%20Datenl%C3%BCcken.md) UA24, UA25). Bei 1,5 Stunden reichen 267 passende Berichte für 400 Stunden. Die Baseline soll beides zählen.

## 5b. Wie der Pilot misst (Ergänzung 16.12., nach Diskussion mit Codex)

Die CFO will die Zeit an „mindestens 20 bis 30 echten Vorgängen“ messen, vorher und im Pilot, Prüfung und Korrektur eingerechnet (CFO 1A 1.4). Daraus folgen drei getrennte Stichproben:

| Stufe | Fälle | Zweck |
|---|---|---|
| Baseline | mindestens 20 passende Berichte | Zeit vorher. Start 4 Wochen vor dem Pilot (CFO 2B 1.2), verlängern, bis 20 erreicht sind |
| Rückwärtstest | 5 Altprojekte, davon 2 schwierige | Freigabetor, misst keine Zeit (Abschnitt 4) |
| Live-Pilot | mindestens 20, Ziel 30–40 passende Berichte | Zeit nachher, Korrekturen, Problemfälle |

„Passend“ heißt: Berlin, mit Asbest-Teil. Gemessen werden alle Arbeitsschritte, die der Workflow berührt, mit Prüfung, Korrektur und Nacharbeit, nicht nur der Asbest-Teil. Jeder Projektleiter wird mit sich selbst verglichen, vorher gegen nachher. Ein zweiter Projektleiter, der denselben Bericht noch einmal schreibt, wäre genauer, verdoppelt aber die Arbeit und reißt die Grenze von einem Tag pro Woche je Beteiligtem (GF 2B 1.4a).

**Die 20 Fälle sind nur mit Zuteilung erreichbar.** 320 Berichte im Jahr (CFO 1B 3.1) bei rund 9 Projektleitern sind etwa 9 Berichte je Projektleiter im Quartal. Das Pilotteam aus Blanco und ein, zwei Projektleitern (GF 2B 1.4a) schreibt in drei Monaten also nur rund 18 Berichte, davon nicht alle passend. Deshalb werden passende Berichte aus dem ganzen Büro dem Pilotteam zugeteilt. Dann reichen 20 Fälle, wenn mindestens jeder vierte Bericht passt (E aus G und A). Bei der Baseline gilt dasselbe: Vier Wochen bei drei, vier Mitarbeitern (CFO 1C 1.3) ergeben nur 8 bis 11 Berichte. Sie läuft deshalb über alle Projektleiter oder länger ([Widersprüche & Datenlücken](../../04%20Probleme/Widerspr%C3%BCche%20%26%20Datenl%C3%BCcken.md)).

**Freigabetor nach den fünf Altprojekten:** kein unmarkierter falscher Wert, keine falsche Zuordnung, richtiger Stand der Grenzwerttabelle mit Quelle, fehlende Pflichtdaten sperren den Entwurf, widersprüchliche Befunde stehen auf der Prüfliste. Sonst nachbessern und mit neuen Fällen erneut testen.

**Entscheidung nach drei Zonen.** 20 Fälle trennen 1,5 von 1,8 Stunden nicht sicher. Je nach Streuung bräuchte das 30 bis 90 Fälle je Phase (Annahme Reststreuung 0,4–0,7 h, E). Deshalb gilt um die Schwelle von 1,8 h (Abschnitt 5a):

| gemessene Ersparnis je Bericht | Entscheidung |
|---|---|
| ab etwa 2,1 h | Go, wenn die übrigen Kriterien erfüllt sind |
| etwa 1,5 bis 2,1 h | unsicher: bis Pilotende weitermessen, sonst Dauerbetrieb zurückstellen |
| unter etwa 1,5 h | No-Go |

Die Grenzen sind ±0,3 h um 1,8 h bei 20 Fällen je Phase und 0,5 h Reststreuung (A). Die genauen Werte folgen aus der Streuung, die die Baseline misst. Für die Problemquote („höchstens jeder fünfte Laborbericht“) reichen 40 Laborberichte nur für eine grobe Aussage: 8 von 40 heißt 9 bis 36 %.

## 6. Gegen die Vorgaben der CFO

| Vorgabe | vorsichtig | mittel | günstig |
|---|---|---|---|
| ≥ 400 freie PL-Stunden im Jahr (CFO 2B 1.5) | nein (224) | ja (480) | ja (704) |
| ≥ 30 % Zeitersparnis (CFO 2B 1.5), bezogen auf den Teil, den der Workflow berührt | nein (19 %) | ja (39 %) | ja (55 %) |
| dasselbe, bezogen auf den ganzen Bericht | nein (9 %) | nein (19 %) | nein (28 %) |
| Laufende Kosten ab Monat 1 gedeckt, im Jahresmittel (CFO 2B 1.4) | nein | ja | ja |
| Werkzeuge ≤ 1.000 € im Monat (CFO 1C 1.1) | ja | ja | ja |
| Pilot extern ≤ 10.000 € (CFO 1A 1.1) | ja | ja | ja |
| Payback ≤ 12 Monate, mit CFO-Werten | nein | nein (31; ohne Schulung 16) | ja (8) |
| Payback ≤ 12 Monate, mit eigener Schätzung | nein | ja (8) | ja (2) |

**Bei den 30 % ist offen, worauf sie sich beziehen.** Auf den ganzen Bericht erreicht der Workflow sie in keinem Fall, denn er übernimmt nur den Asbest-Teil. Auf den Teil, den er berührt, erreicht er sie im mittleren und günstigen Fall. Das müssen wir im Bericht offen sagen. Erst der Ausbau auf PAK, PCB und Schwermetalle würde die Ersparnis auf den ganzen Bericht deutlich erhöhen.

## Der größte Posten ist Arbeitszeit

Das ist die wichtigste Aussage für den Bericht. **Software kostet fast nichts, Zeit kostet viel.**
- **Einführung:** 87 bis 95 % sind Stunden von Blanco und den PL, also Pilotzeit und Installation.
- **Laufende Kosten:** Mit CFO-Werten sind 47 bis 60 % interne Arbeitszeit (Kontrolle, Pflege, Assistenz), die Schulung nicht mitgezählt. Mit unserer Schätzung sind es rund 90 %.
- **Werkzeuge:** nur 2 bis 4 % der laufenden Kosten.

Daraus folgt: **Wer die Rechnung verbessern will, muss Stunden sparen, nicht Lizenzen.** Die Hebel sind ein schlanker Pilot, wenig Schulung und wenige Problemfälle in Oles Teil.

## Was angenommen ist

Genannt (G) sind nur: die 320 Berichte, die 7,5 bis 8 Stunden je Bericht, die 60 bis 70 % Verkaufsquote, die 72 € je Stunde, die Kostensätze, die Kontrolle, die Pflege, die Pilotstunden und die Obergrenzen der CFO.

**Alles andere ist unsere Annahme (A).** Die größte Wirkung haben (gelb im Blatt „Eingaben“):
- welcher Teil des Berichts Asbest ist und wie viel der Workflow davon übernimmt
- wie oft der PL Asbest mit anderen Schadstoffen zusammenfügt
- wie oft in Oles Teil Problemfälle auftreten
- die eigene Schätzung für Betreuung, Schulung und Pilotstunden

**Messen im Pilot:** Zeit je Bericht vorher und nachher (Baseline, CFO 2B 1.2), Problemfälle je Laborbericht, Token und Läufe je Bericht (in n8n mitschreiben).

## Offene Punkte

- **Schulung:** Wie viel Schulung ein Workflow mit festen Regeln braucht, sollten wir mit Blanco klären. Der Posten entscheidet im mittleren Fall zwischen 16 und 31 Monaten.
- **Nicht beziffert:**
  - Ausbau auf PAK, PCB und Schwermetalle
  - Umzug der Projektordner vom Dateiserver in eine gemeinsame SharePoint-Bibliothek (CFO 1B 3.2a)
  - Zustimmung der Auftraggeber vor dem Pilot
  - Anteil der Berliner Berichte an den 320
- **Kostendach bei der KI** (CFO 1C 1.1: „Nutzungsabhängige Preise ohne Obergrenze unterschreibe ich nicht“): Mistral lässt sich laut Hersteller hart deckeln (Ausgabelimit je API-Key, danach HTTP 402; Stufe C, docs.mistral.ai, abgerufen 14.12.2026). Ob das bei Vertex AI und Bedrock für Claude und Gemini ebenso geht, ist nicht geprüft.
- **EU-Hosting:** So wie gebaut laufen Oles Claude und Jassins Gemini noch über US-Endpunkte. Gerechnet sind die EU-Preise. Oles Mistral-Modell `magistral-medium-latest` ist abgeschaltet. Beides steht in [Vor der Prüfung – zu beachten und zu diskutieren](../../07%20Arbeitspl%C3%A4tze/Elouan/Konzepte/Vor%20der%20Pr%C3%BCfung%20%E2%80%93%20zu%20beachten%20und%20zu%20diskutieren.md).

## Quellen

- Interviews: `03 Interviews/Iteration 1/Volltext/` und `03 Interviews/Iteration 3/Volltext/`
- Preise: [Recherche Preise je Modell (EU-Hosting)](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Recherche%20Preise%20je%20Modell%20%28EU-Hosting%29.md) (Abruf 12.12.2026); Mistral Large 4 auf docs.mistral.ai und n8n auf n8n.io/pricing am 15.12.2026 nachgeprüft (Stufe C)
- Tokenmenge: Oles Durchlauftest (rund 4.100 Token Eingabe und 2.800 Ausgabe je Fall)
- Regeln für den Payback: [Annahmen & Basiswerte](../../05%20L%C3%B6sungsans%C3%A4tze/2%20Auswahl/Annahmen%20%26%20Basiswerte.md) §7–8. **Achtung:** §8.4 enthält noch die alte Einführung mit 22.000 € und ist nicht nachgezogen.
- Werkzeugwahl: [Entscheidungslog](../../01%20Auftrag%20%26%20Projekt/Entscheidungslog.md) #30 (EU-Hosting), #31 (n8n Cloud Starter)
- Prüfung: [Prüfprotokoll](../../01%20Auftrag%20%26%20Projekt/Pr%C3%BCfprotokoll.md) 15.12. (Empfehlungsschreiben), Zweitmeinung Codex 15.12. (bestätigt alle Hauptzahlen)

**Bekannte Schwächen der Methode** (nach Codex 15.12.): Die Ersparnis wird vor der Hochrechnung auf 0,1 h gerundet (ungerundet 238 / 483 / 693 h). Abzüge wie Zusammenfügen und Fehlalarme treffen alle Berichte, auch die von Hand geschriebenen; das ist leicht zu vorsichtig. Die Kostensicht (freie Stunden × 60 €) ist nicht gerechnet, weil die CFO den Nutzen nach Deckungsbeitrag bewertet (CFO 1B 3.4b).
