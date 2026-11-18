---
typ: analyse
tags: [analyse, problemnetz, ursache-wirkung, vester]
quelle: "99 Quellen/Team-Artefakte/Problemnetz Schadinsky.html"
quelldateien:
  - "[[99 Quellen/Team-Artefakte/Problemnetz Schadinsky.html]]"
---

# Problemnetz

Team-Artefakt aus den drei Interviews der Iteration 1: **37 Probleme, 54 Pfeile** (44 belegt, 10 abgeleitet), **5 Ketten**, **3 Teufelskreise**. Interaktive Version: `99 Quellen/Team-Artefakte/Problemnetz Schadinsky.html` (im Browser öffnen).

**Methode:** Ein Pfeil gilt als belegt, wenn eine Person den Zusammenhang selbst beschreibt. Abgeleitete Pfeile sind Schlussfolgerungen aus mehreren Aussagen und sollten in Iteration 2 bestätigt werden. Nicht im Netz: **A5** (Skepsis erfahrener PL) ist eine Umsetzungshürde, keine Ursache; **D6** (keine Rollenmatrix) hat keine belegte Wirkung.

Legende Personen: ● = stark genannt · ○ = erwähnt · – = nicht genannt. Aktiv = verursacht direkt n andere Probleme, Passiv = wird von n verursacht (Einflussprofil nach Vester, vereinfacht).

## 4 Befunde
1. **Der Kapazitätsengpass ist die Drehscheibe.** W1 ist Folge und Ursache zugleich. Vier Stränge münden hinein (Bürozeit, Fachkräftemangel, Einarbeitung, fehlende Planung), fünf Pfeile gehen heraus: bis in Liquidität, Fehlerquote und Wissenslücken.
2. **Die Datenbrüche reichen am weitesten.** C2, C4 und C5 erreichen über belegte Pfeile 11–12 andere Probleme und alle drei Wirkungen.
3. **Fehler kosten doppelt.** B3 verbindet Büro- und Entsorgungskette: Ein fehlender Parameter kostet erst eine Korrekturschleife, später eine SBB-Nachforderung mit 2–3 Wochen Wartezeit.
4. **Unwirtschaftliche Leistungen sind ein Symptom.** In F1 münden acht Ursachen. Preise oder Leistungen direkt zu ändern reicht nicht, solange Nachkalkulation, Pauschalverträge und Behördenschleifen bleiben.

## 5 Ketten
| # | Kette | Hauptpfad | Kurz | Hebel (laut Team) | KI-Bezug |
|---|---|---|---|---|---|
| 1 | **Bürozeit** | C2 → B1 → B3 → B2 → W1 → W2 | Daten nicht verbunden → Bericht wird abgeschrieben → Zeit + Fehler → fehlt auf Baustelle | **B1, B3:** Bericht aus Daten erzeugen und automatisch vorprüfen (GF-Priorität 1) | hoch |
| 2 | **Wissen & Personal** | C3 → A3 → A2 → W1 → W2 | Keine Wissensbasis, alles am GF → Wissen an wenigen Köpfen → 1,5–2 Jahre Einarbeitung; Nebenwirkung Schatten-KI | **C3:** Wissensassistent mit Quellenangabe (GF-Stufe 1) | hoch |
| 3 | **Blindflug (Steuerung)** | C1 → D1 → D2 → F1 → W2 | Keine Projektzeiten → keine Nachkalkulation → Pauschalen und RV-Preise werden nicht korrigiert | **C1:** Projektzeiten erfassen. **Kein KI-Thema**, aber Voraussetzung für die Baseline | gering (Voraussetzung) |
| 4 | **Entsorgungs-Schleife** | B6 → E1 → E2 → F1 → W2 | Abgelaufene Analysen, fehlende Parameter, Vollmachten, Mengen → SBB-Nachforderung → 2–3 Wochen je Schleife | **B6, B3:** Fristen, Vollständigkeit, Mengen vor Einreichung prüfen | hoch |
| 5 | **Liquidität** | W1 → B4 → W3 | PL ausgelastet, Blanco als Prüfer-Engpass → Gutachten liegt → Rechnung verspätet; B2G-Rückläufer | **B4:** Rechnung vom Bericht entkoppeln (Abschlag), Formalien vor Versand prüfen | mittel |

## 3 Teufelskreise
- **R1 Fehler:** W1 → B3 → B2 → W1. Zeitdruck erzeugt Fehler, Fehler fressen Zeit. Günstigste Unterbrechung: **B3** (Vorprüfung).
- **R2 Wissen:** W1 → C3 → A3 → A2 → W1 (plus A2 ↔ A3). Wer ausgelastet ist, dokumentiert kein Wissen, also bleibt die Einarbeitung lang. Unterbrechung: **C3** (Wissensbasis).
- **R3 Budget:** W2 → C2 → B1 → B2 → W1 → W2. Sinkende Rendite hält das Budget klein, die Digitalisierung stockt, die Bürozeit bleibt hoch.

> [!warning] Kritische Prüfung des Netzes
> - **Alle drei Kreise schließen sich nur über abgeleitete Pfeile** (W1 → B3, W1 → C3, W2 → C2). Niemand hat z. B. „Zeitdruck erzeugt Fehler“ so gesagt. Vor einer Präsentation in Iteration 2 bestätigen lassen.
> - Die Schwere „hoch“ von W1 beruht auf GF-Schätzungen (40–50 % Bürozeit, 10–15 % Ablehnungen). **Gemessen ist davon nichts** (C1).
> - Kette 3 ist der eigentliche Grund, warum der Business Case wackelt: Ohne Zeiterfassung kann kein Vorher-Nachher belegt werden.

## Probleme nach Kategorie

### W – Wirkung

| ID | Problem | Schwere | GF | CFO | BL | Aktiv | Passiv | Beleg | Quelle |
|---|---|---|---|---|---|---|---|---|---|
| **W1** | Kapazitätsengpass Projektleiter | hoch | ● | ● | ● | 5 | 4 | Mehr Nachfrage als Kapazität: 10–15 % der Anfragen werden abgelehnt oder verschoben, Start frühestens nach 6 Wochen. | GF 1B 1.2a, 1C 1.3 · CFO 1A 1.2 · BL 1B 1.2 |
| **W2** | Sinkende Profitabilität | hoch | ● | ● | – | 1 | 4 | Umsatzrendite 14 % (2023) → 11 % (2025), Personalkostenquote 50 → 53 %. | CFO 2B 1.5 · GF 1B 1.6a |
| **W3** | Gebundene Liquidität | hoch | ● | ● | – | 0 | 3 | Rund 100.000 € dauerhaft gebunden, B2G zahlt nach 55–60 Tagen. | CFO 2B 1.1, 1C 1.2 · GF 1B 1.1a |

### A – Mensch & Personal

| ID | Problem | Schwere | GF | CFO | BL | Aktiv | Passiv | Beleg | Quelle |
|---|---|---|---|---|---|---|---|---|---|
| **A1** | Fachkräftemangel Projektleiter | hoch | ● | – | ○ | 2 | 0 | Eine Stelle zu besetzen dauert ein halbes Jahr oder länger, deshalb Quereinsteiger. | GF 1B 1.4a |
| **A2** | Lange Einarbeitung | hoch | ● | – | ○ | 2 | 2 | Neue PL nach 3–6 Monaten teilweise produktiv, selbstständig erst nach 1,5–2 Jahren. Erfahrene verlieren Zeit. | GF 1B 1.4b |
| **A3** | Wissen & Freigaben an wenigen Köpfen | hoch | ● | ○ | ● | 2 | 3 | „Matteo, kurze Frage …“ ca. 10-mal am Tag. Fällt Blanco aus, stauen sich die Freigaben. Signaturkarten sind personengebunden. | BL 1B 1.7a/b · GF 1B 1.4b |
| **A4** | Schatten-KI & WhatsApp | mittel–hoch | ● | ○ | ● | 0 | 1 | ChatGPT inoffiziell für E-Mails, Vorschriften und Berichtstexte (Risiko veralteter Grenzwerte), WhatsApp-Gruppen mit Bauleitern. | GF 1B 1.7a · BL 1B 1.7b, 2B 1.7 |

### B – Methode & Prozess

| ID | Problem | Schwere | GF | CFO | BL | Aktiv | Passiv | Beleg | Quelle |
|---|---|---|---|---|---|---|---|---|---|
| **B1** | Bericht entsteht durch Abschreiben | hoch | ● | ● | ● | 2 | 2 | Ein Standardbericht kostet gut einen Arbeitstag, davon ca. 70 % Regelarbeit. | GF 1A 1.1 · CFO 2B 1.1 · BL 1A 1.2, 1B 1.2 |
| **B2** | PL-Zeit in Büro & Verwaltung | hoch | ● | ● | ○ | 1 | 6 | PL sind 40–50 % ihrer Zeit im Büro. Vom Angebot bis zur Rechnung 2,5–3 h je kleinem Auftrag. | GF 1C 1.1 · CFO 1C 1.2 |
| **B3** | Fehler & Korrekturschleifen | hoch | ○ | ○ | ● | 2 | 3 | Vertauschte Probennummern, Copy-and-paste, Einheiten, fehlende Parameter. Zusammen mit Behördenschleifen ca. 10 % der PL-Zeit. | BL 1A 1.4, 1C 1.3 |
| **B4** | Rechnung hängt am liegenden Bericht | hoch | ○ | ● | ● | 1 | 2 | Gutachten liegen 2–3 Wochen, „weil die Baustellen vorgehen“. Die Rechnung geht 3–4 Wochen nach der Feldarbeit raus. | CFO 2B 1.1 · BL 1B 1.1b |
| **B5** | Entsorger-Angebote von Hand | mittel–hoch | ● | ● | ● | 2 | 0 | 5–8 Anfragen je Fraktion, ca. 50 % Absagen bei gefährlichen Abfällen, Preisspiegel von Hand. | GF 2B 1.8 · CFO 2B 1.8 · BL 1B 1.3 |
| **B6** | Fristen manuell überwacht | mittel–hoch | ● | – | ● | 1 | 0 | Excel-Liste und Outlook je PL. Eine Analyse lief zwei Wochen vor der Entsorgung ab. | BL 1B 1.6a · GF 1A 1.2 |
| **B7** | Aufwendige Ausschreibungen | mittel | ● | ● | – | 1 | 0 | 2–3 Tage je Angebot bei 25–30 % Erfolgsquote. | GF 1B 1.2c · CFO 2B 1.8 |
| **B8** | Routinelast Verwaltung | mittel | – | ● | – | 1 | 1 | Ca. 33 h pro Woche für Rechnungen, Lehrgänge, Personal, Eingangsrechnungen und Ausschreibungsformalien. | CFO 1A 1.2 |
| **B9** | Unbezahlter Erklärungsaufwand | mittel | ● | ● | – | 2 | 0 | Privatkunden: 600–800 € Auftrag bei ca. 10 h Aufwand. Auch Architekten brauchen viel Erklärung. | GF 1C 1.2 · CFO 2B 1.8 |
| **B10** | Keine Prüf-Checkliste | mittel | – | – | ● | 1 | 0 | Die Checkliste gibt es „nur im Kopf und als halb gepflegte Word-Datei“. | BL 2B 1.4 |
| **B11** | Mengenabgleich von Hand | mittel | – | – | ● | 1 | 0 | Waagendifferenzen von 10–20 % sind normal. Abgleich in Excel, bei Bedarf Mengenerhöhung. | BL 1B 1.4b |

### C – Daten & Systeme

| ID | Problem | Schwere | GF | CFO | BL | Aktiv | Passiv | Beleg | Quelle |
|---|---|---|---|---|---|---|---|---|---|
| **C1** | Keine Projekt-Zeiterfassung | hoch | ○ | ● | ○ | 2 | 0 | Crewmeister erfasst nur die Anwesenheit. Es gibt keine Minuten je Tätigkeit und keine Nacharbeitsquote. | CFO 1A 1.3, 1C 1.3, 2B 1.2 |
| **C2** | Medienbrüche zwischen Systemen | mittel–hoch | ○ | ● | ● | 1 | 2 | Nur mobiplan → bauAV läuft automatisch. Gutachten, Analysen und eANV sind nicht verbunden. | BL 1B 1.1c, 1B 1.6b · CFO 2B 1.1 |
| **C3** | Keine Wissensbasis | mittel–hoch | ● | ● | ● | 2 | 1 | Kein Wiki. Vorschriften-Recherche ist eine „Schnitzeljagd“, Wissen liegt in Postfächern, das CRM wird kaum gepflegt. | GF 1C 1.2 · CFO 1A 1.3 · BL 1B 1.7b |
| **C4** | Uneinheitliche Datenformate | mittel | ○ | ● | ● | 1 | 0 | Labor-PDFs je Labor anders (CSV wäre möglich, wird nicht genutzt). Word-Vorlagen aus vielen Jahren. | CFO 1A 1.3 · BL 1A 1.3, 1C 1.1 |
| **C5** | Offene Schnittstellen (bauAV, DATEV) | mittel–hoch | ● | ● | – | 1 | 0 | Die Anbindung der bauAV ist ungeklärt, DATEV ist tabu. | CFO 1A 1.3, 2B 1.3a · GF 1A 1.3 |

### D – Steuerung & Management

| ID | Problem | Schwere | GF | CFO | BL | Aktiv | Passiv | Beleg | Quelle |
|---|---|---|---|---|---|---|---|---|---|
| **D1** | Keine Nachkalkulation | hoch | ● | ● | – | 3 | 1 | „Wir unterschätzen den Aufwand regelmäßig“ (GF). Die Nachkalkulation scheitert an der Zeiterfassung (CFO). | GF 1B 1.1a · CFO 2B 1.7 |
| **D2** | Pauschalen ohne Absicherung | hoch | ● | ○ | ● | 1 | 1 | Pauschalen gelten für die geplante Bauzeit. Die Gültigkeit von Analysen ist oft nicht im Vertrag geregelt. | GF 1B 1.1b · BL 1C 1.4 |
| **D3** | Alles hängt am Geschäftsführer | hoch | ● | ○ | ● | 1 | 0 | „Der Geschäftsführer kann, weiß und macht alles.“ | GF 1B 1.5a · BL 1B 1.7a |
| **D4** | Keine Kapazitätsplanung | mittel–hoch | ● | ● | – | 1 | 1 | Outlook, Excel und Einschätzung der PL. Abwehrangebote mit 30–50 % Aufschlag. | CFO 2B 1.7 · GF 1C 1.3 |
| **D5** | Veraltete Rahmenvertragspreise | mittel | ● | ● | – | 1 | 1 | Abrufe zu Preisen von vor ca. 3 Jahren, dazu Fahrzeit. | GF 1B 1.2b · CFO 2B 1.8 |

### E – Externe Beteiligte

| ID | Problem | Schwere | GF | CFO | BL | Aktiv | Passiv | Beleg | Quelle |
|---|---|---|---|---|---|---|---|---|---|
| **E1** | Nachforderungen von SBB & Behörden | hoch | ● | ● | ● | 3 | 5 | Bei ca. jedem 5. Einzelnachweis. 10–15 T€ pro Jahr lassen sich nicht weiterberechnen. | BL 1B 1.8a · CFO 2B 1.1 · GF 1C 1.2 |
| **E2** | Warte- und Schleifenzeiten | hoch | ● | – | ● | 1 | 2 | „10 % Arbeit, 90 % Warten“. Jede Schleife kostet 2–3 Wochen, eine Abfallfraktion bis zu einem halben Jahr. | BL 1B 1.1b/d · GF 2B 1.6 |
| **E3** | Bauzeitverzögerungen | hoch | ● | ○ | ● | 2 | 0 | Verzögerungen um ein halbes Jahr sind „eher Regel als Ausnahme“, Analysen verfallen. | GF 1B 1.1b · BL 1B 1.1d |
| **E4** | B2G-Formalien & Zahlungsdauer | mittel–hoch | ● | ● | – | 2 | 0 | Jede 10. B2G-Rechnung kommt zurück, die Zahlung dauert 55–60 Tage. | CFO 2B 1.1, 1C 1.2 · GF 2B 1.6 |
| **E5** | Fehlende Kundeninfos & Vollmachten | mittel | – | – | ● | 1 | 0 | Kein Baujahr, keine Pläne, keine Vollmacht. Zweite Begehungen und Fahrten nur für eine Unterschrift. | BL 1C 1.3, 1B 1.5 |
| **E6** | Fehlwürfe auf der Baustelle | mittel | – | – | ● | 1 | 0 | Auf fast jeder größeren Baustelle, 1.000–3.000 € je Fall plus Nachanalysen. | BL 1B 1.4a |

### F – Markt & Geschäftsmodell

| ID | Problem | Schwere | GF | CFO | BL | Aktiv | Passiv | Beleg | Quelle |
|---|---|---|---|---|---|---|---|---|---|
| **F1** | Unwirtschaftliche Leistungen | hoch | ● | ● | ○ | 1 | 8 | Abfallmanagement mit einstelligem Deckungsbeitrag, Privatkunden nahe null. | CFO 2B 1.6, 2B 1.8 · GF 1B 1.1a |
| **F2** | B2G: viel Volumen, wenig Marge | mittel | ● | ● | – | 2 | 0 | 60 % des Umsatzes bei 20–25 % Deckungsbeitrag, das Geld kommt spät. | GF 1B 1.1a · CFO 2B 1.6 |
| **F3** | Nachteil ggü. großen Büros | mittel | ● | – | – | 0 | 1 | Große Büros sagen einen Start in 2 Wochen zu, Schadinsky kann frühestens in 6 Wochen anfangen. | GF 1B 1.3b |

## Alle Ursache-Wirkungs-Pfeile

`b` = belegt (Person beschreibt den Zusammenhang selbst), `a` = abgeleitet (sollte bestätigt werden)

| Von | → Nach | Art | Begründung | Quelle |
|---|---|---|---|---|
| C4 | B1 | b | PDFs und alte Vorlagen müssen abgetippt werden | BL 1A 1.3 |
| C2 | B1 | b | keine Verbindung, alles wird neu getippt | BL 1B 1.6b |
| C5 | C2 | b | nur Schnittstellen zu mobiplan und DATEV | CFO 2B 1.3a |
| B1 | B3 | b | Abtippen und Copy-and-paste mit Fehlerrisiko | GF 2B 1.8 · BL 1A 1.4 |
| B10 | B3 | a | Fehler fallen erst spät auf | BL 2B 1.4 |
| B1 | B2 | b | gut ein Arbeitstag je Standardbericht | BL 1B 1.2 |
| B3 | B2 | b | Korrekturen ca. 10 % der PL-Zeit | BL 1C 1.3 |
| B7 | B2 | b | 2–3 Tage je Ausschreibung | GF 1B 1.2c |
| B9 | B2 | b | Telefonate, Missverständnisse ausräumen | GF 1C 1.2 |
| B2 | W1 | b | fehlt auf der Baustelle und für neue Aufträge | GF 1B 1.2a |
| W1 | F3 | b | Start erst nach 6 statt 2 Wochen | GF 1B 1.3b |
| W1 | W2 | b | 10–15 % der Anfragen abgelehnt, B2B-Wunschkunden verloren | GF 1C 1.3 |
| D3 | A3 | b | GF als einziger Wissensträger für Kunden und Behörden | BL 1B 1.7a |
| C3 | A3 | b | alle Fragen landen bei Blanco | BL 1B 1.7b |
| C3 | A4 | b | ChatGPT als Ersatz-Nachschlagewerk | BL 1B 1.7b |
| A3 | A2 | b | Wissen nur in Köpfen und alten Akten | GF 1B 1.4b |
| A1 | A2 | b | Quereinsteiger müssen selbst ausgebildet werden | GF 1B 1.4a |
| A1 | W1 | b | Stellen bleiben 6 Monate oder länger unbesetzt | GF 1B 1.4a |
| A2 | W1 | b | 1,5–2 Jahre bis zur Selbstständigkeit | GF 1B 1.4b |
| A3 | B4 | b | Freigaben stauen sich, wenn Blanco ausfällt | BL 1B 1.7a |
| C1 | D1 | b | keine Ist-Stunden je Projekt | CFO 2B 1.7 |
| C1 | D4 | a | Auslastung ist nicht messbar | CFO 2B 1.7 |
| D1 | F1 | b | Aufwand wird regelmäßig unterschätzt | GF 1B 1.1a |
| D1 | D5 | a | Preise werden nicht nachgezogen | eigene Ableitung |
| D1 | D2 | a | Pauschalen ohne Erfahrungswerte kalkuliert | eigene Ableitung |
| D5 | F1 | b | Abrufe zu Preisen von vor 3 Jahren | CFO 2B 1.8 |
| D4 | W1 | a | Bauchgefühl statt Planung | CFO 2B 1.7 |
| B9 | F1 | b | 10 h Aufwand für 600–800 € | CFO 2B 1.8 |
| F1 | W2 | b | Abfallmanagement und Privatkunden ohne Marge | CFO 2B 1.6 |
| E3 | E1 | b | Analysen älter als ein Jahr | BL 1B 1.1d |
| B6 | E1 | b | Ablauf wird zu spät bemerkt | BL 1B 1.6a |
| B3 | E1 | b | fehlende Parameter, unvollständige Deklaration | BL 1B 1.6a |
| E5 | E1 | b | fehlende Vollmacht | BL 1B 1.6a |
| B11 | E1 | b | Mengenerhöhung, dann erneut zur SBB | BL 1B 1.4b |
| E6 | E2 | b | Nachanalysen und Ärger mit dem Entsorger | BL 1B 1.4a |
| E1 | E2 | b | jede Schleife kostet 2–3 Wochen | BL 1B 1.1d |
| E1 | F1 | b | 10–15 T€ pro Jahr nicht weiterberechenbar | CFO 2B 1.1 |
| E1 | B2 | b | Hin und Her mit Behörden bindet PL | BL 1C 1.3 |
| E2 | F1 | b | halbes Jahr je Fraktion, kaum Ertrag | GF 2B 1.6 |
| B5 | B2 | b | 12 h für 8 Fraktionen | BL 1B 1.8b |
| B5 | F1 | b | steckt in der Pauschale, nie gedeckt | GF 1C 1.2 |
| E3 | F1 | b | Stunden laufen weiter, Honorar nicht | GF 1B 1.1b |
| D2 | F1 | b | Verzögerung ist nicht abgesichert | GF 1B 1.1b |
| W1 | B4 | b | Baustelle geht vor, Gutachten bleibt liegen | BL 1B 1.1b |
| B4 | W3 | b | Rechnung 3–4 Wochen nach der Feldarbeit | CFO 2B 1.1 |
| E4 | W3 | b | Rückläufer +3–4 Wochen, Zahlung nach 55–60 Tagen | CFO 2B 1.1 |
| E4 | B8 | b | 1 h Verwaltung je Rückläufer | CFO 2B 1.1 |
| F2 | W3 | b | 60 % des Umsatzes zahlt spät | GF 1B 1.1a |
| F2 | W2 | b | 20–25 % Deckungsbeitrag im größten Segment | CFO 2B 1.6 |
| B8 | W2 | a | Personalkosten der Verwaltung | CFO 1A 1.2 |
| W1 | B3 | a | Zeitdruck erzeugt Fehler | eigene Ableitung |
| W1 | C3 | a | keine Zeit, Wissen aufzuschreiben | eigene Ableitung (GF 1B 1.4b) |
| A2 | A3 | a | Neue fragen die Erfahrenen | BL 1B 1.7b |
| W2 | C2 | a | kleines Budget, nur ein internes Projekt zur Zeit | GF 1B 1.6a |