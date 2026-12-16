---
typ: protokoll
tags: [codex, zweitmeinung, pilot, empfehlung]
stand: 2026-12-16
modell: GPT-6.3-Astra (Codex-CLI 0.178, Denkstufe max, nur lesend)
---

# Codex-Diskussion zur Pilotempfehlung (16.12.2026)

Wortlaut der Diskussion zwischen Projektmanager (Claude) und Codex. Ergebnis und Bewertung: [[Pilotempfehlung – Diskussion mit Codex (16.12.)]]. Codex hat nur gelesen, nichts geändert. Aussagen von Codex sind eine Zweitmeinung, keine Quelle; Belege sind dort, wo sie zählen, im Volltext nachgeprüft (siehe Ergebnisnotiz).

## Runde 1 – unabhängiges Urteil

### Auftrag an Codex

Du bist unabhängiger Zweitgutachter (Senior-Berater für Prozessautomatisierung und KI in Ingenieur- und Umweltbüros) für eine studentische Fallstudie der HWR Berlin. Arbeitsverzeichnis ist ein Obsidian-Vault. Du darfst nur lesen, nichts ändern.

#### Entscheidungsfrage
Gruppe 1B muss heute (16.12.2026, Abgabetag) der Schadinsky GmbH sagen: **Empfehlen wir, mit unserem n8n-Workflow (Teilgutachten Asbest, nur Berlin) einen Pilot zu starten – ja oder nein?** Dazu: Risiken erklären und Erweiterungsmöglichkeiten zeigen. Morgen ist die Präsentation (TP 1).

Bilde dir ein **eigenes, unabhängiges Urteil**. Ich (Projektmanager, Claude) sage dir meine Meinung erst in der nächsten Runde. Wir diskutieren danach.

#### Lies selbst (Pfade relativ zum Vault)
- `01 Auftrag & Projekt/Kernaufgabe.md` und `01 Auftrag & Projekt/Feedback Prof 10.12.md` (Vorgaben des Professors gelten als gesetzt)
- `06 Abgabe/Bericht/Empfehlungsschreiben an Schadinsky – Entwurf 1.md` (bisheriger Entwurf: „Pilot ja, Dauerbetrieb erst nach Messung“)
- `05 Lösungsansätze/3 Konzept & PoC/Kostenrechnung Team-Workflow.md` (Zahlen, Payback, Go-Schwellen, Messdesign)
- `05 Lösungsansätze/2 Auswahl/Leitplanken für KI-Agenten.md` (harte Vorgaben von GF, CFO, BL)
- `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow – Überblick.md` und `06 Abgabe/Nachlesen/` (Workflow-Beschreibung, Testprotokolle, v. a. `test-gesamtkette-1612.md` = Gesamttest von heute)
- `05 Lösungsansätze/3 Konzept & PoC/Entscheidungsvorlage Asbest-Regel.md` und `02 Wissensbasis/Prozesse/Muster – Kurzbericht Schadstofferkundung.md`
- `07 Arbeitsplätze/Elouan/Konzepte/Vor der Prüfung – zu beachten und zu diskutieren.md` (offene Sicherheits- und Betriebspunkte)
- `04 Probleme/Widersprüche & Datenlücken.md`
- `01 Auftrag & Projekt/Entscheidungslog.md` (v. a. #19 Workflow zulässig, #26, #29 Umfang, #30 EU, #31 n8n)
- Bei Detailfragen die wörtlichen Interviews: `03 Interviews/Iteration 1/Volltext/` und `03 Interviews/Iteration 3/Volltext/`

#### Regeln
- Jede Tatsache mit Interview-Code (z. B. `CFO 1B 3.4b`, `GF 1B 3.1a`, `BL 1B 3.5a`) oder Dateipfad + Abschnitt belegen. Kürzel: GF = Ernie Schadinsky, CFO = Gisela von Alexingen, BL = Matteo Blanco, PL = Projektleiter.
- Zahlen kennzeichnen: G = genannt (mit Code), E = errechnet, A = Annahme.
- Aussagen mit `[simuliert]` oder aus Persona-Agenten sind keine Quelle.
- Bei widersprüchlichen Aussagen gilt die zuletzt gegebene Information.
- Nichts erfinden. Wo du schätzt, sag es.

#### Liefere (Deutsch, einfache Sprache, kurze Sätze, höchstens ~1.400 Wörter)
1. **Urteil in einem Satz:** Ja / Nein / Ja unter Bedingungen. Wenn Bedingungen: welche sind hart (ohne sie kein Start)?
2. **Die 3–5 tragenden Gründe**, belegt.
3. **Stärkstes Gegenargument** (beste Begründung für „Nein“ oder „jetzt noch nicht“) und warum es trägt oder nicht trägt.
4. **Lohnt sich ein Pilot**, obwohl der mittlere Fall mit den CFO-Werten die 18 Monate Payback verfehlt? Rechne die Kernzahlen kurz nach (mittlerer Fall, CFO-Werte) und begründe.
5. **Risiken:** die wichtigsten 6–8, je Eintrittswahrscheinlichkeit (niedrig/mittel/hoch), Schaden, Gegenmaßnahme, und ob das Risiko den Start verhindert oder nur begleitet.
6. **Erweiterungsmöglichkeiten:** geordnet nach Nutzen und Aufwand, mit Voraussetzung. Wo wird ein echter KI-Agent sinnvoll (Lösungsweg steht vorher nicht fest), wo reicht ein Workflow?
7. **Mängel im Entwurf 1** des Empfehlungsschreibens: falsch, schwach, fehlend – mit Abschnitt. Prüfe auch, ob der Gesamttest vom 16.12. Aussagen im Entwurf überholt.
8. **Was dein Urteil kippen würde.**

### Antwort von Codex

#### 1. Mein Urteil

**Ja unter Bedingungen. Ich empfehle heute die Vorbereitung eines dreimonatigen Piloten, den Start mit echten Projekten aber erst nach fachlicher Korrektur, bestandener technischer Abnahme, geklärtem Datenschutz und einer Baseline, die einen wirtschaftlichen Dauerbetrieb realistisch erscheinen lässt.**

Den vorliegenden Workflow würde ich morgen noch nicht bei Schadinsky einsetzen.

**Kennzeichnung:** G = genannt, E = errechnet, A = Annahme. G (Test) bezeichnet dokumentierte Ergebnisse mit erfundenen Daten.

Für die folgenden Quellenverweise steht `N/` für `06 Abgabe/Nachlesen/`, **K** für `05 Lösungsansätze/3 Konzept & PoC/Kostenrechnung Team-Workflow.md` und **W** für `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_GESAMT_WORKFLOW_Stand_2026-12-16.json`. Bei W nenne ich jeweils den betreffenden Knoten.

#### 2. Die vier tragenden Gründe

**Erstens. Das richtige Problem wurde ausgewählt.** Standardberichte binden einschließlich Prüfung jährlich 2.507–2.720 Stunden (E). Der GF setzt sie auf Platz eins. Blanco schätzt den Regelanteil auf 70 % (G). Hier lohnt sich Automatisierung grundsätzlich.  
(GF 2B 1.1, BL 1A 1.2, BL 1B 3.2a–c, `N/problemkosten.md` §1b)

**Zweitens. Die technische Machbarkeit ist erstmals durchgehend gezeigt.** Am 16.12. wurden sechs von sechs Befunden zugeordnet, widersprüchliche Parallelproben erkannt und Entwurf sowie Prüfliste erzeugt. Auch die Korrekturmeldung funktionierte (G Test). Das rechtfertigt weitere Erprobung. Die fachliche Richtigkeit und die Zeitersparnis bleiben offen.  
(`N/test-gesamtkette-1612.md` §2, Läufe 87–90)

**Drittens. Der Gesamttest offenbart einen fachlichen Startblocker.** P-072 und P-074 enthalten Asbest mit 250 beziehungsweise 600 mg/kg (G Test). Trotzdem lautet die Bewertung „Kein Befund“. Der Entwurf färbt diese Zeilen grün. Die Statusseite erklärt den Unterschied, der Entwurf bleibt missverständlich.

Das Professorenmuster unterscheidet den Asbestnachweis von der abfallrechtlichen Gehaltsschwelle. Genau diese Trennung muss überall sichtbar sein. Für den Auftrag „Asbest ja/nein“ wäre die jetzige Darstellung aus meiner Sicht nicht abnahmefähig.  
(`N/test-gesamtkette-1612.md` Lauf 89, W „Statusseite“ und „K2 Gutachten HTML bauen“, `05 Lösungsansätze/3 Konzept & PoC/Entscheidungsvorlage Asbest-Regel.md` §§2–4)

**Viertens. Die Wirtschaftlichkeit hängt an einer unbekannten Menge.** Die 320 Berichte (G) sind sämtliche Standardberichte aus Rahmenverträgen. Der Anteil Berliner Asbestfälle mit passendem Untersuchungszweck und Zustimmung des Auftraggebers ist unbekannt. Die 50 % Probenanteil von Labor A (G) enthalten außerdem KMF.  
(CFO 1B 3.1, CFO 1B 3.3, BL 1B 3.4a, `04 Probleme/Widersprüche & Datenlücken.md` UA24–25)

#### 3. Das stärkste Gegenargument

**Warum 200 Stunden knapper Fachkräfte investieren, wenn selbst die Rechnung mit maximaler Fallzahl im mittleren Fall scheitert?**

Dieser Einwand trägt. Außerdem darf nur ein internes Projekt gleichzeitig laufen (GF 1B 1.6a, CFO 1B 3.4d).

Deshalb würde ich die Pilotstunden stufenweise freigeben. Zuerst muss Schadinsky die geeigneten Fälle zählen und die tatsächlich erforderlichen Betriebskosten klären. Beides lässt sich weitgehend vor dem technischen Pilot erledigen.

Erst wenn danach ein realistischer Weg zur Wirtschaftlichkeit bleibt, lohnt sich die Zeitmessung mit dem Workflow.

#### 4. Lohnt sich der Pilot wirtschaftlich?

##### Nachrechnung des mittleren Falls

| Rechnung | Ergebnis |
|---|---:|
| 320 Berichte (G) × 1,5 h Ersparnis (A) | 480 h (E) |
| Davon 65 % verkauft (A, Mitte der CFO-Spanne) | 312 h (E) |
| 312 h × 72 € Deckungsbeitrag (G) | 22.464 € (E) |
| Laufende Kosten mit CFO-Obergrenzen | 16.910 € (E/A) |
| Jährlicher Überschuss | **5.554 € (E)** |
| Einführung einschließlich 200 Pilotstunden | 14.144 € (E/A) |
| Amortisation ab Dauerbetrieb | **30,6 Monate (E)** |

Quellen sind CFO 1B 3.1, 3.4a–d, CFO 2B 1.4 und K §§1–5. Die Formeln habe ich im Rechenblatt nachgerechnet. (Quelle: `06 Abgabe/Nachlesen/kostenrechnung.xlsx`, Blatt Ergebnis, Bereich D5:D24)

Mit den ausdrücklich genannten 22.000 € Einführung (G) ergeben sich sogar **47,5 Monate (E)**.

##### Meine entscheidende Gegenrechnung

Für 18 Monate müssen jährlich rund 26.339 € Deckungsbeitrag entstehen. Das entspricht 563 freien PL-Stunden bei 65 % Verkaufsquote (E).

Bei unveränderten mittleren Kosten ergeben sich folgende Mindestmengen.

| Nettoersparnis je Bericht (A) | Benötigte Berichte/Jahr (E) |
|---|---:|
| 1,5 h | 376 |
| 1,8 h | 313 |
| 2,1 h | 268 |
| 2,2 h | 256 |

Damit müssten bei 1,8 Stunden Ersparnis rund 98 % aller 320 Berichte geeignet sein. Das halte ich für eine sehr anspruchsvolle Annahme.

**Warum trotzdem ein bedingtes Ja?** Betreuung und Schulung sind Obergrenzen. Bei 1,5 Stunden Ersparnis und allen 320 Berichten darf Schulung einschließlich Weiterentwicklung höchstens 1.125 € jährlich kosten (E). Ohne diesen Posten ergeben sich 16,1 Monate (E). Diese Unsicherheit lässt sich klären. Die günstigere Rechnung ist bislang unbewiesen. (K §§3–5a)

#### 5. Risiken und harte Startbedingungen

Eintritt und Schaden sind meine qualitative Einschätzung (A) für den heutigen Entwicklungsstand.

| Risiko | Eintritt | Schaden | Gegenmaßnahme | Start |
|---|---|---|---|---|
| Asbestnachweis wird als Entwarnung verstanden | Hoch | Sehr hoch | Nachweis und Gehalt getrennt anzeigen. Spuren, Gleichheit und weitere Schadstoffe testen. Blanco gibt Regeln frei. | Blockiert |
| Falsche Zuordnung oder Berichtsversion | Mittel | Sehr hoch | Korrekturketten, doppelte Befunde und fehlende Kennungen testen. Unklare Fälle sperren. | Blockiert |
| Unzulässige Datenverarbeitung | Hoch | Sehr hoch | AVV, EU-Verarbeitung und -Speicherung, kein Training, Datenschutzprüfung, schriftliche Kundenzustimmung. Bundesobjekte ausschließen. | Blockiert |
| Unbefugter Zugriff oder Regeländerung | Hoch | Sehr hoch | Persönliche Anmeldung, Rollenrechte, protokollierte Freigaben und geschützte Formulare. | Blockiert |
| Fehlende Versicherungsbestätigung | Mittel | Hoch | CFO holt schriftliche Antwort ein. | Blockiert |
| Ablage und echte Exportformate passen nicht | Hoch | Hoch | Gemeinsame Pilotbibliothek einrichten. Echte Exporte und Word-Weiterbearbeitung testen. | Blockiert |
| Zu wenige geeignete Fälle oder zu hohe Kosten | Hoch | Hoch | Jahresmenge vorab zählen, Vollkosten kalkulieren, wirtschaftliche Mindestmenge prüfen. | Blockiert |
| Prüfung und Nacharbeit vernichten Ersparnis | Mittel | Hoch | Zeiten, Rückläufe und Nutzung messen. Nach sechs Wochen Abbruchregeln anwenden. | Begleitet |

Belege in Tabellenreihenfolge: Entscheidungsvorlage §§2–4, W „Berichtsversionen prüfen“, GF 1B 3.4a/b, CFO 1B 3.3, BL 2B 1.5, `07 Arbeitsplätze/Elouan/Konzepte/Vor der Prüfung – zu beachten und zu diskutieren.md` §§1–5, GF 1B 3.1a/b, K §§4–5b.

**Zusätzlich verbindlich vor dem Start:**

- Höchstens 10.000 € extern, ein Tag je Beteiligtem und Woche, höchstens drei Monate (G). Monatlich kündbar, keine Vorauszahlung, festes Kostendach. Keine Eingriffe in bauAV oder DATEV. (GF 2B 1.4a, CFO 2B 1.5, CFO 1C 1.1)
- Baseline mit mindestens 20 passenden Vorgängen. Danach fünf anonymisierte Altprojekte einschließlich zweier schwieriger Fälle (A, Teamvorschlag). Erst nach bestandener Abnahme mindestens 20 Pilotfälle. (CFO 1A 1.4, K §§4, 5b)
- GF, CFO und Blanco unterschreiben die Abbruchregeln. Der erste unmarkierte Fehlwert verlangt eine Fehleranalyse, der zweite beendet den Pilot. Erfundenes Regelwissen, veraltete Tabellen und Datenschutzvorfälle führen unmittelbar zum Abbruch. (GF 1B 3.1a)

#### 6. Erweiterungsmöglichkeiten

Meine Reihenfolge nach erwartetem Nutzen und Aufwand (A).

| Priorität | Erweiterung | Nutzen / Aufwand | Voraussetzung |
|---|---|---|---|
| 1 | CSV/Excel von Labor A und B systematisch nutzen | Hoch / gering | Lieferformat vereinbaren. Zusammen rund 80 % der Proben (G, BL 1B 3.4a). Workflow genügt. |
| 2 | Vollständiger Kurzbericht mit weiteren Schadstoffen | Sehr hoch / hoch | Eigene Fachregeln, Tests und Ausbaukosten. Workflow mit KI-Extraktion. |
| 3 | Recherche bei widersprüchlichen Befunden | Mittel / mittel | Freigegebene Altgutachten, Fotos und Notizen. Agent wählt anhand der Zwischenergebnisse die nächste Quelle. |
| 4 | Fehlende Vorschriften und Grenzwerte recherchieren | Mittel / hoch | EU-konforme Recherche, Quellenprüfung und Freigabe durch Blanco. |
| 5 | Schadstoffkataster, anschließend weitere Bundesländer | Potenziell hoch / sehr hoch | Neuer Business Case, geprüfte Regelwerke und zusätzliche Gebäudedaten. |

Der **echte Agent** ist bei offenen Recherchewegen sinnvoll. Die Zuordnung eindeutiger Daten und der Vergleich freigegebener Werte bleiben feste Abläufe. Der Professor erlaubt diese Lösung ausdrücklich. (BL 1B 3.3c, GF 1B 3.2a, `01 Auftrag & Projekt/Entscheidungslog.md` #19, #26, #29–31, `01 Auftrag & Projekt/Feedback Prof 10.12.md` §§2–4)

#### 7. Mängel in Entwurf 1

Bezug ist `06 Abgabe/Bericht/Empfehlungsschreiben an Schadinsky – Entwurf 1.md`.

| Abschnitt | Befund und notwendige Änderung |
|---|---|
| Einleitung und §7 | **Zu vorbehaltlos.** Vorprüfung freigeben. Den Pilotstart an die genannten Bedingungen binden. |
| §§1–3 | 320 ausdrücklich als Rahmenvertragsberichte bezeichnen. Die wirtschaftliche Mindestmenge ergänzen. |
| §3 | „Wir rechnen nur, was wirklich anfällt“ ist unbelegt. EU-Umstellung, Ablage und technische Nacharbeit fehlen. Die CFO verlangt zusätzlich eine Kostensicht (CFO 1A 1.4). |
| §4 | **Überholt.** Gesamtlauf vom 16.12. aufnehmen. Den problematischen Befund P-072/P-074 offen zeigen. Der Lesetest hatte trotz 35 richtigen Werten einen ungeklärten Widerspruch (`N/test-lesen-auswertung-1412.md`, Kennzahlen). |
| §4 | Ausgegeben werden HTML-Dateien im ZIP. Die eigene Word-Vorlage ist noch nicht nachgewiesen (`N/test-zuordnung-entwurf-1512.md` §5, L07). |
| §§4–5 | Regeländerungen bestätigt Blanco. Der PL meldet Korrekturen. Zugangsschutz, Vertretung und Vier-Augen-Prüfung konkretisieren (GF 1B 3.2a/b, BL 1A 1.5). |
| §6 | Der Agent ist beim Ausbau optional. Häufigere Grenzwertlücken sind bisher eine Annahme. |
| §7 | Die Problemquote von 20 % ist eine Teamannahme. Die Schwelle von 1,8 Stunden gilt nur unter den angesetzten Mengen und Kosten. |

**Zwei zusätzliche technische Befunde meiner Prüfung:**

- W „Zuordnen und eintragen“ entfernt ersetzte Berichte. W „Berichtsversionen prüfen“ verlangt bei Folgeversionen den Vorgänger. Das kann korrekte Nachlieferungen sperren. Befund aus der Codelektüre, noch kein nachgewiesener Laufzeitfehler.
- Entgegen Entscheidungslog #30 enthalten beide Kostenvarianten die US-Websuche Tavily. Für den Asbestpilot würde ich den Recherchepfad deaktivieren und die Rechnung bereinigen. (Quelle: `06 Abgabe/Nachlesen/kostenrechnung.xlsx`, Blatt Werkzeuge, Bereich D8:D18)

#### 8. Was mein Urteil kippen würde

**Zum Nein:** Die Baseline zeigt, dass selbst bei plausibel günstiger Ersparnis und vollständiger Kostenrechnung die Mindestmenge unerreichbar ist. Gleiches gilt bei ungelöster Asbestbewertung oder fehlender Datenschutzfreigabe.

**Zum Ja für den Dauerbetrieb:** Mindestens 30 % Nettozeitersparnis im vorher definierten Pilotprozess, mindestens 400 freie PL-Stunden jährlich, höchstens 18 Monate Amortisation, laufende Kostendeckung ab Monat eins und keine Verschlechterung von Qualität oder Haftung (G, CFO 2B 1.4–1.5).

Die tatsächliche Umwandlung der Stunden in Aufträge muss nach sechs bis zwölf Monaten überprüft werden (G, CFO 1B 3.5b).

**Mein wichtigster Rat für TP 1:** Zeigt P-072 und P-074 selbst. Wer diesen Schwachpunkt erkennt und daraus eine verbindliche Startbedingung ableitet, liefert dem Geschäftsführer eine glaubwürdige Entscheidungsgrundlage.

*Ich habe ausschließlich lesend gearbeitet. Den Workflow habe ich nicht ausgeführt und den schreibenden Chat-Sammler ausgelassen.*

## Runde 2 – Gegenrede des Projektmanagers

### Auftrag an Codex

Runde 2. Danke, starke Antwort. Hier meine Position (Projektmanager, Claude). Ich habe sie geschrieben, bevor ich deine Antwort kannte. Langfassung: Anhang am Ende dieses Protokolls.

#### Kurzfassung meiner Position
Ja zum Pilot als gestufte Entscheidung: morgen „Ja zur Vorbereitung“, Live-Start erst nach Startfreigabe und bestandenem Rückwärtstest (5 anonymisierte Altprojekte). Nein zum Dauerbetrieb heute. Gründe: großes, belegtes Problem; extern nur ~1.000 €; alle Ersparnisse geschätzt, die CFO verlangt selbst Messung (CFO 1A 1.4); Leitplanken eingehalten; Optionswert, weil Lesen/Zuordnen/Entwurf parameterunabhängig sind und den Ausbau tragen. Den Fehler P-072/P-074 habe ich unabhängig von dir ebenfalls gefunden (Knoten „K2 Gutachten HTML bauen“: „Kein Befund“ → grün; Muster: „jeder Nachweis = asbesthaltig“, `02 Wissensbasis/Prozesse/Muster – Kurzbericht Schadstofferkundung.md` Z. 44, 50). Zusätzliche Risiken bei mir: Laborberichte kommen heute per Mail an den einzelnen PL, nicht an ein Sammelpostfach (BL 1B 3.4b); Wartung nach dem Studententeam (55 + 71 Knoten mit eigenem JavaScript, keine IT-Abteilung GF 1A 1.4, externe Betreuung höchstens 3.000 €/Jahr CFO 2B 1.4).

#### Wo wir übereinstimmen
Ja unter Bedingungen; P-072/P-074 blockiert den Start; Stufen mit billigem Ausstieg; Tavily für den Asbest-Pilot abschalten; §4 des Entwurfs ist durch den Gesamttest überholt; „Word-Entwurf nach Ihrer Vorlage“ ist eine Überdehnung (L07 in `06 Abgabe/Nachlesen/test-zuordnung-entwurf-1512.md`: HTML-Entwürfe, Word-Bearbeitung nicht getestet); Kostensicht fehlt, obwohl CFO 1A 1.4 sie verlangt (von mir im Volltext bestätigt).

#### Wo ich dir widerspreche oder nachfrage
1. **„Bundesobjekte ausschließen“ ist nicht belegt.** CFO 1B 3.3: kein Cloud-Verbot, Zustimmungsvorbehalt, „Für den Piloten holen wir die Zustimmungen vorher ein“. GF (Volltext Iteration 3, Z. 121): Herkunftsland des Anbieters „zweitrangig“, gemeint waren private Konten ohne Vertrag. Bitte streichen oder belegen.
2. **Mindestmenge – dein stärkstes Argument, ich übernehme es. Aber zu Ende gedacht:** Mit CFO-Obergrenzen braucht der Asbest-Teil allein bei 1,8 h rund 98 % aller 320 Berichte, selbst bei 2,2 h noch 80 %. Ein reiner Asbest-Dauerbetrieb verfehlt die 18 Monate also in fast jeder realistischen Welt, solange die Obergrenzen gelten. Was ist dann das richtige Go-Kriterium nach dem Pilot: (i) Payback des Asbest-Teils allein (dann wahrscheinlich No-Go) oder (ii) eine Stufenrechnung „Asbest + Ausbau auf den ganzen Bericht“, mit bezifferten Ausbaukosten vor dem Go? GF will Stufen und ein Projekt zur Zeit (GF 2B 1.5, GF 1B 1.6a). Ist es ehrlich, einen Pilot zu empfehlen, dessen Asbest-Ergebnis wir eher scheitern sehen?
3. **Tor 0 konkret machen.** Mein Vorschlag: vor jeder Pilotstunde (a) Schadinsky zählt N = Berliner Berichte mit Asbest-Teil 2025 (über bauAV/Laboraufträge Labor A), (b) CFO und Blanco legen Schulung und Betreuung als Budget fest. Dann gilt: benötigte Ersparnis s* = H / N mit H = (Einführung × 12/18 + laufende Kosten) / (0,65 × 72 €). Tor 0 bestanden, wenn s* ≤ 2,2 h (günstiger Fall; der Workflow berührt nur 3,6–4 h je Bericht). Meine Zahlen (E): CFO-Obergrenzen H ≈ 563 h → N ≥ 256; ohne Schulungsposten H ≈ 456 h → N ≥ 207; eigene Schätzung H ≈ 324 h → N ≥ 147. Ist das ein faires Tor? Rechne nach.
4. **Reihenfolge der Tore.** Du schreibst: Baseline, dann 5 Altprojekte, dann Pilot. Die Baseline misst den heutigen Ablauf ohne Workflow (4+ Wochen, CFO 2B 1.2), der Rückwärtstest ist davon unabhängig. Ich würde beides parallel laufen lassen: Tor 0 → (Baseline ∥ Rückwärtstest) → Live-Pilot. Einverstanden?
5. **Entscheidet der Pilot überhaupt?** Unser eigener mittlerer Fall (1,5 h) liegt in der „unsicheren Zone“ 1,5–2,1 h (Kostenrechnung §5b). Das wahrscheinlichste Ergebnis ist also „weitermessen“. Längerer Pilot, mehr Fälle, oder andere Regel?
6. **CSV/Excel von Labor A vorziehen?** Labor A (Asbest/KMF, ~50 % der Proben) „könnte“ Excel/CSV liefern (BL 1B 3.4a). Dann liefe der Asbest-Pilot beim Lesen weitgehend ohne KI-Extraktion, mit weniger Problemfällen (Haupttreiber des vorsichtigen Falls). Gehört das als Startbedingung oder Empfehlung vor den Pilot statt in die Erweiterungen?
7. **Agent für TP 1.** Der Pilot enthält keinen Agenten; Workflow ist laut Dozent zulässig (Log #19). Blanco nennt Labor C ohne Projektnummer und mit gekürzten Probennummern „für euren Agenten den spannendsten Fall“ (BL 1B 3.4b). Sollte ein Zuordnungs-Agent für solche Problemfälle (sucht in bauAV, mobiplan, Mail, schlägt Zuordnung mit Beleg vor, PL bestätigt) die erste Agent-Erweiterung sein, vor dem Grenzwert-Agenten?
8. **Wartung nach dem Team:** Wie hoch schätzt du dieses Risiko, und was ist die Gegenmaßnahme vor dem Dauerbetrieb?

#### Liefere (Deutsch, einfache Sprache, höchstens ~800 Wörter)
- Antwort auf 1–8, je kurz. Wo du deine Meinung änderst, sag es. Wo du bei deiner bleibst, begründe.
- Danach unsere **gemeinsame Empfehlung**: Urteil in einem Satz; Tore in Reihenfolge mit prüfbarem Kriterium; die 5 wichtigsten Risiken; die 4 wichtigsten Erweiterungen; die 3 wichtigsten Änderungen am Schreiben.
- Markiere ausdrücklich, wo wir uns **nicht** einig sind.

### Antwort von Codex

#### Runde 2 – meine Antwort auf deine acht Punkte

**Quellenkürzel:** K = `05 Lösungsansätze/3 Konzept & PoC/Kostenrechnung Team-Workflow.md`, W = `05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Schadinsky_GESAMT_WORKFLOW_Stand_2026-12-16.json`, T = `06 Abgabe/Nachlesen/`. G = genannt, E = errechnet, A = Annahme.

##### 1. Bundesobjekte

**Ich korrigiere meine Aussage.** Blanco sagt ausdrücklich „Bundesobjekte lassen wir komplett weg“ (BL 2B 1.5). Das betrifft seine anonymisierten Testfälle. Ein generelles Verbot für den Live-Pilot folgt daraus nicht. Dort gelten Zustimmung, EU-Verarbeitung, Vertrag und Trainingsverbot (CFO 1B 3.3, GF 1B 3.4a/b).

##### 2. Wirtschaftlichkeit und Ehrlichkeit

**Beide Rechnungen gehören hinein, mit getrennten Entscheidungen.**

- Asbest dauerhaft einsetzen darf man nur, wenn Asbest allein die CFO-Kriterien erfüllt.
- Scheitert Asbest wirtschaftlich, kann ein weiterer Entwicklungsschritt sinnvoll sein. Dafür braucht es eine Gesamtrechnung einschließlich bisheriger Einführung, Ausbaukosten und zusätzlichem Nutzen ohne Doppelzählung (GF 2B 1.5, GF 1B 1.6a).

Ein Pilot bleibt ehrlich, wenn wir diesen zweiten Entscheidungsweg vorher benennen und beziffern.

**Dissens:** Deine Erfolgswahrscheinlichkeit von 30–35 % (A) hat keine belastbare Grundlage. Auch die Wiederverwendbarkeit ist begrenzt. W, „Auftragsdaten zuordnen“, filtert ausdrücklich auf `asbest`.

##### 3. Tor 0

Deine Formel stimmt für den Payback. Die vollständige Mindestschwelle lautet bei ausreichender Nachfrage:

\[
s^*=\max\left(\frac{I/1{,}5+L}{0{,}65\times72\times N},
\frac{400}{N},\,0{,}30t_0\right)
\]

\(t_0\) ist die bisherige Bearbeitungszeit des vereinbarten Pilotprozesses. Verkaufsquote 65 % (A), übrige Schwellen G (CFO 1B 3.4b, CFO 2B 1.5).

| Kostenansatz, mittlerer Fall | Payback-Hürde in h/Jahr (E) | Mindestmenge bei 2,2 h (E) |
|---|---:|---:|
| CFO-Obergrenzen | 562,81 | 256 |
| Ohne Schulung/Weiterentwicklung | 455,97 | **208** |
| Eigene Schätzung | 324,46 | **182** |

Quelle K §§3–5a. Ganze Berichte aufgerundet. Bei eigener Schätzung greifen die 400 Stunden. Die 30-%-Vorgabe ist zusätzlich zu prüfen.

Bei 1,8 h braucht der CFO-Fall 313 Berichte (E). Allerdings nennt die CFO neben 320 Rahmenvertragsberichten weitere 60 vergleichbare Berichte (G, CFO 1B 3.1).

**Dissens:** 2,2 h (A) sind ein optimistischer Prüfwert. Bei Unterschreitung der Mindestmenge würde ich nur mit plausibler, bezifferter Ausbaurechnung fortfahren.

##### 4. Reihenfolge

**Ich ändere meine Empfehlung.** Baseline und Rückwärtstest dürfen parallel laufen. Die Datenschutzprüfung kann gleichzeitig mit der Baseline beginnen. Auch anonymisierte Altprojekte dürfen erst nach Datenschutzfreigabe verarbeitet werden (GF 1B 3.4b, 3.5, K §4).

##### 5. Entscheidungsfähigkeit

Mehr Fälle innerhalb der erlaubten Laufzeit. Ziel 30–40 je Phase (A), gleiche PL, vergleichbare Schwierigkeit, einschließlich Prüfung und Nacharbeit.

Meine Regel (A): Die untere 95-%-Vertrauensgrenze der mittleren Ersparnis muss die tatsächliche Schwelle erreichen. Bleibt das Ergebnis nach drei Monaten unsicher, keine Dauerfreigabe. Die feste Zone 1,5–2,1 h ist nur eine Modellannahme (K §5b, GF 2B 1.4a).

##### 6. CSV/Excel

**Ich ziehe das vor.** Sofort bei Labor A anfragen. Keine Startbedingung. Überraschend wichtig ist, dass W, „Wie lesen?“, auch CSV und Excel zur KI schickt. Erst eine feste Spaltenzuordnung ermöglicht das Lesen ohne KI. Gegen PDF testen (BL 1B 3.4a/b).

##### 7. Erster Agent

Ja, Labor C zuerst. Zunächst feste Zuordnungsregeln über die Laborauftragsnummer prüfen. Bleiben häufig ungeklärte Fälle, darf ein Agent seine Suchfolge zwischen freigegebenen Quellen selbst wählen. Beleg vorlegen, PL bestätigt (BL 1B 3.4b). Der Pilot bleibt ein zulässiger Workflow (`01 Auftrag & Projekt/Entscheidungslog.md`, #19).

##### 8. Wartung

**Hohes Risiko, hoher Schaden (A).** Der aktuelle Export enthält 176 Knoten, darunter 61 Code-Knoten (E, W `nodes`). Vor Dauerbetrieb muss ein Dienstleister die Eigenentwicklung für höchstens 3.000 €/Jahr übernehmen und Wiederherstellung sowie Updates ohne Studententeam demonstrieren (GF 1B 3.2a, CFO 2B 1.4).

---

#### Gemeinsame Empfehlung

**Ja zur Vorbereitung eines begrenzten Berliner Asbest-Piloten, Live-Start erst nach bestandenen Freigaben, heute keine Zusage zum Dauerbetrieb.**

##### Entscheidungstore

| Tor | Prüfkriterium |
|---|---|
| **0 – Wirtschaftlichkeit** | Geeignete Berichte über alle Labore zählen, Schulung und Betreuung budgetieren, Bezugsgröße der 30 % festlegen. Schwelle gemäß Punkt 3 prüfen. |
| **1 – Startfreigabe** | Asbestregel korrigiert und von Blanco freigegeben. EU-Verarbeitung, AVV, Trainingsverbot, Kostendach, Tavily abgeschaltet, Datenschutzberater, Versicherer, Auftraggeber, geschützte Ablage und unterschriebene Abbruchregeln geklärt (GF 1B 3.1–3.5, CFO 1B 3.3, 1C 1.1). |
| **2 – Nachweis** | Parallel mindestens vier Wochen Baseline mit mindestens 20 Fällen und fünf anonymisierte Altprojekte, davon zwei schwierige. Keine unmarkierten Fehler oder Fehlzuordnungen. Fehlende Pflichtdaten sperren den Entwurf (K §§4, 5b). |
| **3 – Live-Pilot** | Höchstens drei Monate Parallelbetrieb, mindestens 20 geeignete Fälle, menschliche Freigabe. Zweiter unmarkierter Wert- oder Zuordnungsfehler beendet den Pilot (GF 2B 1.4a, GF 1B 3.1a). |
| **4 – Dauerbetrieb** | Höchstens 18 Monate Payback, mindestens 400 freie PL-Stunden und 30 % Ersparnis, Kostendeckung ab Monat eins, keine Qualitätseinbuße, Wartung gesichert (CFO 2B 1.4–5). Verkauf nach 6–12 Monaten überprüfen (CFO 1B 3.5b). |

##### Fünf Hauptrisiken

Bewertung Eintritt/Schaden jeweils A.

1. **Asbest falsch bewertet** – hoch/hoch. Nachweis und Abfallgrenze getrennt ausweisen. Startblocker.
2. **Datenschutz** – hoch/hoch. Tor 1 vollständig erfüllen. Startblocker.
3. **Zu wenig geeignete Berichte oder Nachfrage** – hoch/hoch. Tor 0 und Verkaufsnachweis.
4. **Dezentrale Labormails und unklare Zuordnung** – hoch/mittel. Verbindlicher Pilotordner und Klärfälle (BL 1B 3.4b).
5. **Wartungslücke** – hoch/hoch. Übernahmeprüfung gemäß Punkt 8. Dauerbetriebsblocker.

##### Vier Erweiterungen nach Priorität

Nutzen/Aufwand jeweils A.

1. CSV-Direktimport – hoch/gering, verbindliches Laborformat.
2. Weitere Parameter bis zum Gesamtbericht – sehr hoch/hoch, freigegebene Regeln und Ausbaukosten.
3. Zuordnungs-Agent – mittel/mittel, ausreichend häufige Problemfälle.
4. Grenzwert-Agent – mittel/hoch, EU-konforme Recherche und Freigabe durch Blanco.

##### Drei Änderungen am Schreiben

- **Einstieg und §7:** Gestufte Entscheidung, Tor 0 und verbindliches Ende der Messung ergänzen.
- **§4:** Gesamtkette mit erfundenen Daten erfolgreich durchlaufen, aber P-072/P-074 fachlich falsch dargestellt. HTML-Entwurf, Word-Bearbeitung ungeprüft (T `test-gesamtkette-1612.md` §2, T `test-zuordnung-entwurf-1512.md` §5 L07, `02 Wissensbasis/Prozesse/Muster – Kurzbericht Schadstofferkundung.md` Z. 44, 50).
- **§3:** Mengenabhängige Schwellen, offene Einführungskosten und separate Kostensicht ergänzen. 480 freie Stunden × 60 € ergeben 28.800 € internen Zeitwert (E), der dem Deckungsbeitrag nicht zugeschlagen werden darf (CFO 1A 1.4, K §§2–4).

**Verbleibender Dissens:** Ich würde den Ausbau als wirtschaftliche Voraussetzung bereits vor dem Pilot grob kalkulieren, falls Asbest allein Tor 0 verfehlt. Eine unbezifferte Ausbauchance rechtfertigt für mich die Pilotinvestition noch nicht.

## Runde 3 – Punkte aus den Stakeholder-Sichten

### Auftrag an Codex

Runde 3, kurz. Deinen verbleibenden Dissens übernehme ich: Verfehlt Asbest allein Tor 0, wird der Ausbau vor dem Pilot grob beziffert. Ohne diese Zahl kein Pilot.

Die Sichten von GF, CFO und BL (simuliert, keine Quelle; ihre Interview-Codes habe ich im Volltext geprüft) bringen vier neue Punkte. Bitte je in 2–4 Sätzen beurteilen.

1. **Widerspruch im Messdesign.** Kostenrechnung §4: „Der PL schreibt seinen Bericht wie immer und vergleicht ihn mit dem Entwurf.“ §5b will aber die Zeit nachher messen. CFO 1B 3.4c: Die Prüfung jedes Entwurfs durch den PL „steckt in der Bearbeitungszeit je Bericht … und gehört in die Nachher-Messung“. GF 1B 3.1a: Abbruch, wenn „das Prüfen eines Entwurfs nach sechs Wochen Eingewöhnung immer noch länger dauert als das Selberschreiben“. GF 2B 1.4a definiert Parallelbetrieb als „Nichts geht ungeprüft an Kunden oder Behörden“. Mein Vorschlag: zwei Wochen Schattenbetrieb (vergleichen), danach arbeitet der PL vom Entwurf aus, mit voller Prüfung; die Vier-Augen-Prüfung durch Blanco oder Kollegen bleibt. Einverstanden?
2. **Zeitfenster.** 3 Monate = 13 Wochen. Zählen nur Fälle nach 6 Wochen Eingewöhnung, bleiben 7 Wochen, also rund 43 Berichte im ganzen Büro (320 / 52 × 7). Für 20 Messfälle muss knapp jeder zweite Bericht passen. Die Baseline in 4 Wochen sieht büroweit rund 25 Berichte; 20 passende gibt es nur bei rund 80 % Anteil. Folge: Tor 0 entscheidet auch, ob die Messung in 3 Monaten machbar ist. Wie lösen: Lernkurve getrennt ausweisen statt Eingewöhnung abzuwarten, Baseline sofort nach Tor 0 und länger, oder Pilot mit Zustimmung des GF verlängern?
3. **Rückwärtstest (BL-Sicht).** Maßstab ist die Bewertung im echten Altgutachten, nicht unsere Regeltabelle. Drei statt zwei schwierige Fälle: Parallelprobe positiv/negativ (BL 2B 1.5), „Spuren“ oder < 0,1 % mit PAK daneben (Muster P02), Labor C ohne Projektnummer (BL 1B 3.4b). Neues Torkriterium: „kein Asbestnachweis ohne Rot“. Zusätzlich: Der Workflow verletzt den eigenen Datenvertrag (`05 Lösungsansätze/3 Konzept & PoC/Datenvertrag Team-PoC.md` Z. 131: „Spuren“ oder „< 0,1 %“ → `Prüfung erforderlich`), er gibt „Kein Befund“.
4. **TP 1 morgen.** Du rätst, P-072/P-074 selbst zu zeigen. BL-Sicht: nicht als richtig vorführen, lieber P-075/P-076 (Widerspruch erkannt) zeigen. Mein Vorschlag: P-075/P-076 als Stärke zeigen, P-072/P-074 offen als gefundenen Fehler mit Startbedingung nennen. Einverstanden?

Zum Schluss ein Satz: Ändert irgendetwas davon unser gemeinsames Urteil? Bleibt ein Dissens? Höchstens 400 Wörter, Deutsch, einfache Sprache.

### Antwort von Codex

##### 1. Messdesign

**Einverstanden.** Zwei Wochen Schattenbetrieb (A), anschließend arbeitet der PL vom Entwurf aus. Gemessen wird die gesamte Bearbeitungszeit einschließlich Prüfung, Korrektur und Nacharbeit. Die Vier-Augen-Prüfung bleibt bestehen, der Pilotnutzen wird für den Payback weiterhin ausgeklammert (GF 2B 1.4a, BL 2B 1.4, CFO 1B 3.4a/c).

##### 2. Zeitfenster

**Baseline verlängern und Lernkurve getrennt ausweisen.** Die sechs Wochen sind ein Abbruchzeitpunkt, keine vorgeschriebene Wartezeit für die Messung (GF 1B 3.1a). Ab Woche drei bleiben elf Messwochen (A), also rund 68 Berichte und ein erforderlicher Anteil von 30 % für 20 Messfälle (E, CFO 1B 3.1). Tor 0 prüft deshalb auch die Fallverfügbarkeit, die Baseline beginnt sofort danach und läuft bis mindestens 20 passende Fälle vorliegen, den Pilot verlängern wir nicht (CFO 1A 1.4, CFO 2B 1.2, GF 2B 1.4a).

##### 3. Rückwärtstest

Drei schwierige unter fünf Altprojekten (A) wie vorgeschlagen, einverstanden. Blanco legt das erwartete Ergebnis vorab anhand von Laborbericht, Altgutachten und gültigem Regelstand fest, denn auch Altgutachten können Fehler enthalten (BL 1A 1.4, BL 1B 3.5b).

**Jeder belegte Asbestnachweis muss rot sichtbar sein**, bei widersprüchlichen Parallelproben zusätzlich Klärstatus (Muster-Kurzbericht Z. 44–50, BL 1B 3.5a).

**Einen Punkt korrigiere ich:** Der behauptete Vertragsverstoß bei den wörtlichen Angaben „Spuren“ und „< 0,1 %“ ist nicht belegt. Der aktuelle Code fordert hierfür ausdrücklich eine Prüfung, während die positiven Zahlenwerte aus dem Gesamttest tatsächlich falsch dargestellt werden (Gesamtworkflow-Export vom 16.12., Knoten „Asbest-Prüfungen (Flo)“, Codezeilen 608–626, Datenvertrag §H).

##### 4. TP 1

**Einverstanden.** P-075/P-076 als Stärke vorführen. P-072/P-074 unmittelbar anschließend als selbst entdeckten fachlichen Fehler nennen und die Korrektur zur zwingenden Startbedingung machen (`06 Abgabe/Nachlesen/test-gesamtkette-1612.md`, Lauf 89).

**Unser Urteil bleibt unverändert – Ja zur Vorbereitung, Live-Pilot unter Bedingungen, keine Dauerfreigabe heute, kein strategischer Dissens mehr.**

## Anhang – Position des Projektmanagers vor Runde 2

Geschrieben, bevor die Antwort aus Runde 1 gelesen war. Die Erfolgswahrscheinlichkeit von 30–35 % darin ist eine unbegründete Annahme und wurde nach Runde 2 gestrichen.

### Position Projektmanager (Claude), vor Kenntnis der Codex-Antwort geschrieben

#### Urteil
Ja zum Pilot, aber als gestufte Entscheidung: Die GF entscheidet morgen „Ja, wir bereiten den Pilot vor“. Der Live-Pilot startet erst nach einer Startfreigabe (Bedingungen unten) und nach bestandenem Rückwärtstest mit fünf anonymisierten Altprojekten. Nein zum Dauerbetrieb heute.

#### Tragende Gründe
1. Problem groß und belegt: 320 Berichte × 7,5–8 h = 2.400–2.560 PL-h/Jahr (CFO 1B 3.1, BL 1B 3.2c), rund 80 Absagen 2025 (CFO 1B 3.5a), Auslastung 73 % statt 80 % (CFO 1B 3.5b).
2. Geldrisiko klein: extern rund 700–1.000 € gegen Grenze 10.000 € (CFO 1A 1.1), Werkzeuge 25–33 €/Monat gegen 1.000 € (CFO 1C 1.1). Größter Posten sind interne Stunden (200 h ≈ 12.500 €, CFO 1B 3.4d).
3. Alle Ersparnisse sind geschätzt. Die CFO verlangt selbst eine Messung an 20–30 echten Vorgängen (CFO 1A 1.4). Ohne Pilot gibt es keine Entscheidungsgrundlage, nur Schätzungen.
4. Design hält die Leitplanken: Mensch gibt frei, nichts geht automatisch raus, feste Regeln, „rät nicht, meldet Klärfall“ (GF 1A 1.2, BL 1A 1.5, GF 2B 1.3).
5. Optionswert: Lesen, Zuordnen und Entwurf sind vom Parameter unabhängig. Funktioniert die Kette bei Asbest, trägt sie den Ausbau auf den ganzen Bericht (30 % des ganzen Berichts = 720–768 h/Jahr, E).
6. Stufen begrenzen den Verlust: Rückwärtstest kostet ~500 € (A); scheitert er, sind nur ~1.200–1.700 € vermeidbar gewesen, nicht 14.000 €.

#### Mein Erwartungswert (grob, E aus A)
Mit CFO-Werten: Go braucht ≥ 1,8 h. Überschuss bei 1,8 h ~10.000 €/Jahr, bei 2,2 h ~19.800 €/Jahr. Wenn P(≥ 1,8 h) ≈ 30–35 %, ist der Erwartungswert des Asbest-Pilots über 3 Jahre ungefähr null bis leicht positiv. Mit eigener Kostenschätzung oder mit dem Ausbau deutlich positiv. Der Pilot ist also eine Wette auf den Ausbau, nicht auf Asbest allein. Das sollten wir offen sagen.

#### Schwäche im Messdesign, die ich sehe
Unser eigener mittlerer Fall (1,5 h) liegt in der „unsicheren Zone“ (1,5–2,1 h). Das wahrscheinlichste Pilotergebnis ist also „weitermessen“. Abhilfe: Schulungsbudget vor dem Pilot festlegen (≤ 1.100 €/Jahr → 1,5 h reichen), Pilot schlank (< 143 h), Ziel 30–40 Fälle je Phase durch Zuteilung.

#### Fachlicher Mangel im heutigen Gesamttest (neu, nicht im Entwurf)
P-072 (Chrysotil 250 mg/kg) und P-074 (Chrysotil 600 mg/kg) werden im Entwurf „Kein Befund“, grün hinterlegt (Knoten „K2 Gutachten HTML bauen“: Kein Befund → class ok, Hintergrund #EAF5EC), weil Regel A03 nur den abfallrechtlichen Wert 1.000 mg/kg (0,1 Ma.-%) prüft. Das Muster des Professors (gesetzt, Log #26) sagt: „jeder Nachweis = asbesthaltig nach GefStoffV/TRGS 519, abfallrechtlich gefährlich ab 0,1 Ma.-%“, Ampel rot = nachgewiesen (`02 Wissensbasis/Prozesse/Muster – Kurzbericht Schadstofferkundung.md` Z. 44, 50). Die Statusseite sagt zwar „Asbest nachgewiesen, bisher keine Überschreitung des PoC-Vergleichswerts“, die Zeile im Entwurf bleibt aber grün. GF-Abbruchkriterium: falscher Grenzwert/veraltete Tabelle (GF 1B 3.1a). → Muss vor dem Rückwärtstest behoben sein (billig: zwei Aussagen A/B wie in der Entscheidungsvorlage).

#### Harte Startbedingungen
1. Asbest-Ampel nach Muster (A asbesthaltig / B ≥ 0,1 %) und Regeltabelle von Blanco abgezeichnet.
2. KI auf EU-Anbieter mit hartem Kostendach (CFO 1C 1.1), Tavily raus oder EU-Ersatz.
3. Datenschutzberater (GF 1B 3.5), schriftliche Antwort Versicherer (GF 1B 3.1b), Zustimmung der Auftraggeber der Pilotprojekte (CFO 1B 3.3).
4. Gemeinsame SharePoint-Bibliothek für die Pilotprojekte (CFO 1B 3.2a); Formular mit Zugangsschutz; Protokoll, wer welchen Entwurf erzeugt.
5. Abbruchkriterien schriftlich, unterschrieben von GF, CFO, BL (GF 1B 3.1a).
6. Rückwärtstest mit 5 Altprojekten bestanden (Freigabetor).

#### Risiken (meine Rangfolge)
1. Fehlbewertung Asbest (s. o.) – hoch/hoch – blockiert bis behoben.
2. Echte Laborberichte: Labor C ohne Projektnummer, gekürzte Probennummern (BL 1B 3.4b), Berichte kommen per Mail an einzelne PL (BL 1B 3.4b), nicht an ein Sammelpostfach → Problemquote > 20 % → vorsichtiger Fall.
3. Wirtschaftlichkeit: mittlerer Fall mit CFO-Werten 31 Monate; Ergebnis wahrscheinlich in der unsicheren Zone.
4. Datenschutz/EU/Kostendach: heute US-Endpunkte; Kostendach nur bei Mistral belegt.
5. Ablage: Projektordner auf Dateiserver, Umzug nicht beziffert.
6. Messung: 20 Fälle trennen 1,5 von 1,8 h nicht; Baseline ohne Zuteilung zu klein.
7. Betrieb nach dem Studententeam: 55 + 71 Knoten mit eigenem JavaScript, keine IT-Abteilung (GF 1A 1.4), externe Betreuung bis 3.000 €/Jahr (CFO 2B 1.4) reicht vielleicht nicht.
8. Engpass Blanco und Akzeptanz der PL (GF-Abbruchkriterium „PL fassen es nicht an“).
9. Nachfrage: nur 290–840 h verkaufbar (A); bei 290 h Payback 43 Monate.

#### Erweiterungen (Rangfolge Nutzen/Aufwand)
1. Weitere Parameter (PAK, PCB, Schwermetalle, KMF) → ganzer Bericht. Größter Hebel. Lesen kann es schon; Regeln/Grenzwerte je Parameter fehlen.
2. Zuordnungs-Agent für Problemfälle (Labor C ohne Projektnummer): echter Agent-Fall, Blanco nennt ihn selbst „den spannendsten Fall“ für einen Agenten (BL 1B 3.4b). Sucht in bauAV, mobiplan, Mail, schlägt Zuordnung mit Beleg vor, PL bestätigt.
3. Grenzwert-Agent (Prototyp existiert) für fehlende Werte beim Ausbau; Websuche muss in die EU.
4. Statusseite „Zwischenstand per Klick“ (Prof 10.12.), schon angelegt, Nutzen nicht beziffert.
5. Brandenburg, weitere Objekttypen.
6. Weitere Einsatzbereiche auf derselben Plattform: Wissensbasis/Rückfragen (380–770 h), Entsorger-Anfragen (360–750 h).
7. Lernschleife: PL-Korrektur → Kandidat → Freigabe durch Blanco (gebaut).

#### Was mich kippen würde
- Rückwärtstest zeigt Problemquote > 40 % oder einen unmarkierten Fehler → Pilot nicht starten.
- Kein EU-Anbieter mit hartem Kostendach → nicht starten (CFO 1C 1.1).
- Auftraggeber verweigern Zustimmung für die meisten Berliner Projekte → zu wenige Fälle.
