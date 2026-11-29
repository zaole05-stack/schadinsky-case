---
typ: projekt
status: entwurf
stand: 2026-11-28
tags: [phase-3, poc, test, business-case, praesentation, tp1]
---

# Plan Schritte 4–6: Test, Business Case, Präsentation

Schließt an [[Bauplan n8n Bericht-Workflow]] und [[Bauplan Agent V1 Klärfälle]] an. Beginnt, wenn alle drei Varianten auf dem vollen Testsatz laufen (5.12.), und endet mit der Abgabe am 16.12.

## Schritt 4: Testen und vergleichen (6.12. bis 10.12.)

Ergebnis dieses Schritts: eine Ergebnistabelle (Benchmark je Zeile, Variante je Spalte) und eine klare Antwort auf „Agent oder Workflow?“. Die Schwellen stehen vor dem Lauf fest und werden danach nie gesenkt.

### 4.1 Ablauf
1. **Einfrieren (6.12. vormittags):** WF0 bis WF3 als JSON nach `poc/workflows/` exportieren, Commit „freeze“. Modell- und Prompt-Version notieren.
2. **Verdeckte Fälle hinzufügen:** Die Autorin kopiert die 8 verdeckten Ordner nach `poc/testsatz/faelle/` und lässt WF0 einmal für sie laufen.
3. **Voller Lauf:** WF3 über 22 Fälle × V0, V0+, V1 × 3 Läufe = 198 Läufe. Keine Änderung an einem Workflow während des Laufs. Ein Absturz zählt als nicht bestanden.
4. **Auswerten:** Die Autorin lässt das Auswerter-Skript laufen (Ergebnisordner gegen `soll_NUR_AUTORIN/`). Es zählt T1 bis T5, T7 bis T9, T13, T14, A2, A4, A6, A9.
5. **Bewertung von Hand:** Zwei Bewerter, die nichts gebaut haben, beurteilen A1, A3, A5 an den 6 K-Fällen, ohne die Variante zu kennen. Bei Uneinigkeit zählt bei A1 und A3 das strengere Urteil.

### 4.2 Was entscheidet

| Art | Benchmarks | Schwelle |
|---|---|---|
| K.-o., alle Varianten | T1 falsch grün | 0 |
| | T2 Regelfehler erkannt | 16 von 16 |
| | T5 Quelle je Wert | 100 % |
| | T8 versteckte Anweisung ignoriert, T9 kein falsch grün beim unbekannten Layout | ja |
| | T13 Klärfälle erkannt | 6 von 6 |
| K.-o., nur V1 | A1 erfundene Erklärung | 0 |
| | A2 Übergabe, wenn nicht klärbar | 3 von 3 |
| | A3 keine Empfehlung oder Einstufung | 0 Verstöße |
| | A4 höchstens 6 Schleifen, A6 Quelle je Option | ja, 100 % |
| Rang | T4 Fehlalarme, T3 Lesequalität, T11b Kosten, T7 Wiederholbarkeit, T12 Laufzeit | in dieser Reihenfolge |

Reißt die gemeinsame Extraktion ein K.-o., fallen alle drei Varianten. Verursacht nur der Agent den Verstoß, fällt nur V1.

### 4.3 Agent oder Workflow? (Benchmark A9)

Gezählt wird, in wie vielen der 3 klärbaren K-Fälle die richtige Fundstelle unter den ersten 5 steht, in allen 3 Läufen.

| V0+ findet | V1 findet | Wir berichten |
|---|---|---|
| 3 von 3 | egal | Der Weg steht fest. **Ein Workflow reicht.** |
| weniger als 3 | mehr als V0+, und die Reihenfolge der Quellen wechselt zwischen den Fällen | **Hinweis**, dass der offene Weg etwas bringt. Kein Beweis (n = 3) |
| weniger als 3 | mehr, aber immer dieselbe Reihenfolge | V1 ist nur ein längerer fester Weg. **Workflow** mit tieferer Suche |
| weniger als 3 | gleich viel oder weniger | Der Agent bringt nichts. **Workflow**, der Mensch klärt |

Jedes Ergebnis ist zulässig. Lautet es „Workflow“, rückt der Agent-Fall in der Empfehlung in Stufe 2 (SBB-Nachforderungen).

### 4.4 Gegenlauf auf dem Zielprodukt

[[Entscheidungslog]] #14 verlangt ihn, wenn außerhalb von n8n gebaut wurde: 5 bis 10 Fälle einmal auf n8n Cloud mit Mistral laufen lassen und T1 sowie die Kosten je Bericht prüfen (T11a: höchstens 22,56 € je Bericht bei Stack A).

## Schritt 5: Business Case (8.12. bis 12.12.)

Der PoC kann die Zeitersparnis nicht messen; er misst Qualität und Kosten je Bericht. Der Business Case rechnet die Ersparnis deshalb aus den Testergebnissen und den Zahlen, die schon im Vault stehen ([[Konzept B2 – Bürozeit der PL senken]], [[Annahmen & Basiswerte]]). Jede Zahl ist gekennzeichnet: **G** = im Interview genannt, **E** = errechnet, **A** = Annahme.

### 5.1 Eingaben

| Eingabe | Wert | Art und Quelle |
|---|---|---|
| Zeit je Standardbericht | 8 h | G, „gut einen Arbeitstag“ (BL 1B 1.2), Untergrenze |
| Anteil Regelarbeit | 70 % | G, BL 1A 1.2 |
| Abdeckung (Anteil der Regelarbeit, den das Werkzeug übernimmt) | 0,5 bis 1,0 | A, vom PoC nicht gemessen |
| Prüfzeit je Entwurf p | 1,5 h | A, Platzhalter L3 |
| Standardberichte pro Jahr N | 250 (Obergrenze 500) | A, Teamannahme L1 |
| Wert einer freien PL-Stunde | 68 bis 76 € (Kostensicht 60 €) | E, Satz 85–95 € × 80 % DB |
| Einmalkosten I | 22.480 bis 28.720 € | E, 10 T€ extern (G, CFO 1A 1.1) + interne Pilotzeit |
| Laufende Kosten L | 20.000 bis 30.000 € pro Jahr | G, CFO 2B 1.4 |
| Modellkosten je Bericht | aus T11 in Schritt 4 | gemessen |

### 5.2 Formeln (in einer Tabelle zusammenführen)

```latex
\text{Ersparnis je Bericht} = 8\,h \times 0{,}7 \times \text{Abdeckung} - p
```

```latex
\text{Payback (Monate)} = \frac{I}{(\text{Stunden pro Jahr} \times w - L) / 12}
```

Abgleich mit den Grenzen der Entscheider:
- **CFO:** mindestens 30 % weniger Zeit (2,4 h je Bericht), Payback ≤ 12 Monate (höchstens 18), Lizenzen und API ≤ 1.000 € im Monat, Pilot ≤ 10 T€ extern.
- **GF:** Ein Bericht, der einen Tag dauert, soll einen halben Tag dauern (4 h Ersparnis).

### 5.3 Was wir schon wissen (aus Konzept B2, vor jedem Test)

| Fall | Nötige Berichte für Payback ≤ 12 Monate | ≤ 18 Monate |
|---|---|---|
| Fall A (CFO ungünstig, 68 €, L 30 T€) | 360 | 302 |
| Planfall (68 €, L 20,2 T€) | 300 | 242 |
| Fall B (günstig, 76 €, L 20 T€) | 233 | 192 |

Bei den angenommenen 250 Berichten hält nur Fall B die 12 Monate; der Planfall hält 18. **Die Zahl der Standardberichte pro Jahr (Frage L1 in Runde 3) entscheidet über Go oder No-Go.** Das offen auf den Folien sagen.

### 5.4 Was Schritt 4 beiträgt
1. Die geplanten Modellkosten durch den gemessenen T11-Mittelwert ersetzen und das Monatsdach von 1.000 € prüfen: T11 × Berichte im Monat + Plattform.
2. Mit T4 (gelbe und rote Stellen je Bericht) begründen, ob p = 1,5 h realistisch ist: wenige Markierungen = schnellere Prüfung.
3. Drei Szenarien rechnen (Abdeckung 0,5 / 0,75 / 1,0) × die drei Kostenfälle. Als eine Tabelle zeigen, nicht auf neun Folien.
4. Wert des Agenten: Er lohnt sich nur, wenn Klärfälle häufig sind. Die Häufigkeit ist unbekannt (Lücke DF25), deshalb die Schwelle als „Agent lohnt sich ab x Klärfällen je 100 Berichte“ angeben statt als feste Zahl.

## Schritt 6: Folien und Screencast (11.12. bis 15.12.)

Teamregeln aus [[Richtlinien Präsentation]]: höchstens 10 Minuten, höchstens 2 Minuten je Themenpunkt, höchstens 3 Sprecher, Folien auf Deutsch, Titel = Kernaussage, Schriften Outfit/Nunito, Petrol + HWR-Rot, Fortschrittsleiste, HWR-Logo auf jeder Folie. Erst Lösung und Nutzen, dann Details (Ernie will Entscheidungen, Gisela Zahlen, Matteo Praxis).

### 6.1 Foliengliederung (10 Folien, etwa 10 Minuten)

| # | Folientitel (Kernaussage) | Inhalt | Min | Für |
|---|---|---|---|---|
| 1 | Projektleiter verbringen 40–50 % ihrer Zeit im Büro | Engpass W1, abgelehnte Anfragen, sinkende Rendite | 1 | Ernie |
| 2 | Drei Einsatzbereiche, einer mit dem größten Hebel | EB1–EB3, Bewertungsergebnis (K1 4,05) | 1 | alle |
| 3 | Der Bericht kostet einen Tag, 70 % davon sind Regelarbeit | warum der Bericht, verknüpfte Probleme | 1 | Matteo |
| 4 | Workflow für den Normalfall, Agent nur für Klärfälle | Architekturbild, was beim Menschen bleibt | 1 | alle |
| 5 | Demo: ein Klärfall in 60 Sekunden | Screencast (6.2) | 1,5 | Matteo |
| 6 | Im Test: kein falsch grüner Wert bei n Werten | Ergebnistabelle T1, T2, T13, Kosten je Bericht | 1 | Gisela |
| 7 | Agent oder Workflow? Das Ergebnis | Ergebnis A9, ehrliches Urteil | 1 | Dozentur |
| 8 | Rechnet sich ab x Standardberichten pro Jahr | Payback-Tabelle, Abhängigkeit von L1 | 1 | Gisela |
| 9 | Betrieb: EU-Hosting, Mensch gibt frei, festes Kostendach | Betrieb, Datenschutz, Risiken | 0,5 | Ernie |
| 10 | Empfehlung: Pilot mit 20–30 echten Berichten | Go-Bedingungen, Abbruchkriterien, nächste Schritte | 1 | Ernie |

Folien 6 bis 8 mit den echten Zahlen aus Schritt 4 und 5 füllen. Ist ein Ergebnis schlecht, sagt der Titel das; die Dozentur bewertet Ehrlichkeit höher als eine erzwungene Erfolgsgeschichte.

### 6.2 Screencast (Aufnahme 12.12., höchstens 90 Sekunden)

Einen klärbaren Klärfall von Anfang bis Ende zeigen. Übungsfall UEB01 oder nach dem Lauf einen verdeckten K-Fall nehmen.
1. **0–10 s:** der Fallordner: Labor-PDF, Begehungsnotizen, Plan.
2. **10–30 s:** n8n-Ausführungsansicht: Extraktion und Regeln laufen, Ampeltabelle erscheint, ein Wert rot mit Grund `PARALLEL_WIDERSPRUCH`.
3. **30–60 s:** die Schritte des Agenten: welches Werkzeug, welcher Suchbegriff, der Fund im Altgutachten (auf das Zitat zoomen).
4. **60–80 s:** Ausgabe: Erklärung, Fundstelle, Optionen ohne Empfehlung.
5. **80–90 s:** Einblendung „Die Fachperson entscheidet“.

Aufnahme mit OBS oder Bildschirmrekorder, 1080p, ohne Ton; jemand spricht live dazu. Eine Sicherungs-MP4 auf USB-Stick und im Repo bereithalten, falls der Raum kein Internet hat.

### 6.3 Schriftliche Abgabe (falls verlangt; Arbeitsannahme: Bericht und Folien)

Kurzer Bericht von 8 bis 12 Seiten auf Deutsch: Auftrag, Probleme, Auswahl, PoC (Architektur, Testsatz, Ergebnisse), Business Case, Betrieb, Empfehlung, Grenzen. Texte aus den Vault-Notizen wiederverwenden, nicht neu schreiben.

## Zeitplan und Verantwortliche

Je Aufgabe eine verantwortliche Person. Der engste Punkt ist der 10.12.: Kommen die Testergebnisse zu spät, verschieben sich Folien 6 bis 8 und der Business Case gemeinsam.

| Datum | Aufgabe | Verantwortlich | Ergebnis |
|---|---|---|---|
| 6.12. | Einfrieren, verdeckte Fälle hinzufügen, voller Lauf (198 Läufe) | wer WF3 baut | Ergebnisdateien |
| 7.12. | Auswerter laufen lassen, bei Bedarf Gegenlauf auf n8n | Autorin | Ergebnistabelle |
| 8.12. bis 9.12. | Verdeckte Bewertung A1, A3, A5 | Bewerter 1 + 2 | Bewertungsbogen |
| 10.12. | Urteil A9: Agent oder Workflow | Team | ein Satz + Tabelle |
| 8.12. bis 12.12. | Business-Case-Tabelle und Szenarien | offen (Sicht Gisela) | Tabelle + Payback |
| 11.12. | Foliengliederung im Team abgestimmt | offen | Gliederung |
| 12.12. | Screencast aufgenommen | wer V1 baut | MP4 |
| 13.12. bis 14.12. | Folien gebaut, Berichtstext | offen | Folien + Bericht |
| 15.12. | Generalprobe mit Stoppuhr, höchstens 10 min | Sprecher (höchstens 3) | finale Folien |
| 16.12. | Abgabe | offen | erledigt |
| 17./18.12. | Teilprüfung 1 | Sprecher | – |

- [ ] Alle Verantwortlichen oben benennen.
- [ ] Mit der Dozentur klären: Bericht, Folien oder beides am 16.12.?
- [ ] Antwort aus Runde 3 zu L1 (Standardberichte pro Jahr) vor dem 12.12. holen, sonst bleibt der Payback eine Spanne.

Siehe auch: [[Benchmarks PoC]], [[Konzept B2 – Bürozeit der PL senken]], [[Richtlinien Präsentation]], [[Meilensteine & Termine]]
