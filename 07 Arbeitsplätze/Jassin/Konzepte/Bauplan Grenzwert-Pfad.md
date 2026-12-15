---
typ: konzept
tags: [arbeitsplatz, jassin, poc, bauplan, grenzwerte, agent, n8n, berlin, brandenburg]
besitzer: Jassin
stand: 2026-12-10
status: entwurf, ungeprüft
---

# Bauplan Grenzwert-Pfad (PoC): Grenzwerte ermitteln und vergleichen

> [!warning] Entwurf, ungeprüft
> Noch nicht vom Prüfer gelesen. Werte stammen aus [[Grenzwerte Berlin Brandenburg – Entscheidungslogik]] (amtliche Quellen, abgerufen 05.12.2026). Die Testdaten sind erfunden.

## Auftrag

Im Gesamtworkflow von Flo (Schadinsky-Gesamtworkflow.drawio, Stand 08.12.2026) ist das mein Kasten: **„Jassin · Grenzwerte ermitteln und vergleichen · Regelbasierte Prüfung · bei Bedarf Recherche-Agent“**. Er liegt zwischen „Prüfung 1“ und „Prüfung 2“. Teamaufteilung: Jassin sammelt die Grenzwerte für Berlin und Brandenburg für alle möglichen Fälle aus verschiedenen Quellen.

**Ziel in einem Satz:** Aus Probe, Material, Zweck und Bundesland wird automatisch der richtige Grenzwert für Berlin oder Brandenburg, immer mit Fundstelle. Der Agent springt nur bei Lücken ein, rät nie, und sein Vorschlag gilt erst nach Bestätigung durch die PL.

## Einordnung in Flos n8n-Workflow

Flos Workflow „Schadinsky - F00 - erster Durchlauf“ lädt eine erfundene `grenzwerte.csv` (ein Wert je Parameter) und bewertet danach. Mein Pfad **ersetzt vier Knoten**:

`Grenzwerte laden` → `Grenzwerte CSV einlesen` → `Messungen mit Grenzwerten verbinden` → `Messungen nach Testregeln bewerten`

Stattdessen gibt es: `Objektdaten F00 laden` → `Objektdaten einlesen` → `Objektdaten an Messungen hängen` → `Objektadresse anhängen` → **`Grenzwert-Pfad (Jassin)`** (ruft meinen Workflow auf). Danach geht es unverändert mit `Messungen je Probe zusammenfassen` weiter. Flos Original bleibt unverändert, die Kopie heißt „Schadinsky – F00 – mit Grenzwert-Pfad (Jassin)“.

**Warum eine Zeile je Parameter nicht reicht:** Der Grenzwert hängt von Material, Zweck, Bezugsbasis und Bundesland ab. Beispiel PAK: 100 mg/kg OS für alle Abfälle (VH 2022 Tab. 1), bei mineralischem Bauschutt zusätzlich 20 mg/kg TS (Tab. 4). Eine Tabelle mit nur „PAK 100“ stuft einen Putz mit 50 mg/kg falsch als nicht gefährlich ein (Entscheidungslogik, Abschnitt 1a).

## Aufbau des Workflows „Jassin – Grenzwerte ermitteln und vergleichen“

> [!note] Stand 10.12.2026: ein Workflow, fünf Abschnitte
> Eingang (verteilt nach dem JSON-Feld `aktion`) · 1 Grenzwerte ermitteln · 2 Recherche-Agent · 3 Ergebnis, Lernspeicher, Ausgabe · 4 Korrektur der PL (eigenes Formular, seit 15.12.) · 5 Kandidaten bestätigen (Blanco, Formular). Jeder Abschnitt hat einen farbigen Rahmen mit Kommentar. Die Tabelle unten beschreibt Abschnitt 1–3. Schnittstellen: [[JSON-Schnittstelle Grenzwert-Pfad]].

| Nr. | Knoten | Art | Aufgabe |
|---|---|---|---|
| 1 | Aufruf aus Flos Workflow | Execute Workflow Trigger (Daten durchreichen) | nimmt die Messungen entgegen |
| 1a | Testlauf starten → Testfälle | Manuell + Code | 25 erfundene Testfälle mit Soll-Ergebnis |
| 2 | Grenzwerte ermitteln und vergleichen | Code, **ohne KI** | Fall bestimmen (Land, Zweck, Material, Abfallart), Regeln anwenden, Bewertung setzen, Lücken sammeln |
| 3 | Lücken für den Agenten? | IF | nur bei unbekanntem Parameter weiter zum Agenten |
| 4 | Lücken an den Agenten | Code | je Lücke ein Auftrag. Nur Parameter, Materialbezeichnung, Land, Zweck. **Keine Projekt- oder Kundendaten.** |
| 4a | Je Lücke einzeln | Loop (Split in Batches) | schickt die Lücken nacheinander an den Agenten |
| 5 | Recherche-Agent | AI Agent (Tools Agent) | sucht im Web, nur auf amtlichen Seiten |
| 6 | Agent-Wächter | Code, ohne KI | prüft jede Agent-Antwort mit 8 festen Regeln |
| 6a | Pause (Gemini-Limit) | Wait, 60 s | hält das Minutenlimit des kostenlosen Gemini-Plans ein, dann zurück zu 4a |
| 7 | Vorschläge einsetzen | Code | hängt Vorschlag oder Fehlmeldung an die Messungen |
| 8 | Ausgabe für Flos Workflow | Code | eine Messung je Item, gleiche Felder wie bisher |
| 9 | Testauswertung | Code | nur beim Testlauf: Soll gegen Ist. Sonst reicht er unverändert durch. |

## Regeltabelle (ohne KI)

Datei: `PoC/regeln/grenzwerte_regeln_BE_BB.json`. Sie wird beim Bauen in die Code-Knoten eingebettet. Der Workflow braucht deshalb keinen GitHub-Zugang.

- **Abfall-Einstufung (Zweck `abfall`, Standard):** VH 2022 Anl. IV Tab. 1 (PAK16, BaP, Asbest, KMF, Schwermetalle), Tab. 3.1 (PCB gesamt 50 OS bzw. PCB6 10), Tab. 3.2 (HBCD 30.000 OS), für mineralische Abfälle zusätzlich Tab. 4 (PAK16 Bauschutt 20 / Boden 30 TS, PCB7 0,5 TS, Blei 700, Arsen 150, Cadmium 10, Zink 1.200 TS). Quelle Q1, für BB inhaltsgleich (Q6).
- **Boden an Ort und Stelle (Zweck `boden`):** BBodSchV Anl. 2 Tab. 4 (BaP, PCB6, Blei, Arsen je Nutzung). Braucht das Feld `flaechennutzung`.
- **Nicht abgedeckt:** Arbeitsschutz (TRGS), Innenraumluft, Eluat, Deponie- und Einbauklassen. Solche Werte führen zu `Prüfung erforderlich` mit Hinweis.

### Entscheidungslogik je Messung

1. **Bundesland** aus `bundesland` oder dem Ort am Ende von `objekt_adresse` (Berlin bzw. Liste von Städten in BB). Nicht erkannt → `BUNDESLAND_UNBEKANNT`.
2. **Parameter** über Synonyme („PAK (EPA 16)“ → PAK16). Unbekannt → Lücke für den Agenten.
3. **Material** über Stichworte, das längste passende Stichwort gewinnt (Parkettkleber vor Kleber). Mineralisch → zusätzlich Tab. 4. Fliesenkleber, Spachtelmasse, Deckenplatte sind **unklar** [Annahme]: Dann wird mit beiden Varianten gerechnet. Unterscheiden sich die Ergebnisse, folgt `Prüfung erforderlich` mit `MATERIAL_UNKLAR`.
4. **Messwert** nach Oles Regeln: „4.800“ = 4800, „1.5“ ist unlesbar, „< 0,5“ ist ein Band von 0 bis 0,5, „n. n.“ ist kein Befund. Asbest: „nachgewiesen“ oder eine Gehaltsklasse über 0,1 % ist ein Befund, „Spuren“ bleibt offen.
5. **Bezugsbasis:** Die Laborberichte nennen kein OS oder TS. Annahme: Wassergehalt höchstens 20 %. Gegen einen TS-Wert zählt der Messwert also bis 1,25-fach, gegen einen OS-Wert bis 0,8-fach. Liegt der Grenzwert in diesem Band, folgt `Prüfung erforderlich`. Liegt er außerhalb, ist das Ergebnis eindeutig.
6. **Vergleich:** größer als der Grenzwert = Befund, gleich = kein Befund (wie bei Ole). Mehrere Regeln: Ein Befund genügt, „Kein Befund“ nur, wenn alle Regeln es sagen.
7. **PCB6 bei mineralischem Material:** Tab. 4 verlangt PCB7. PCB6 ist nur eine Untergrenze. Über 0,5 mg/kg ist der Befund sicher, darunter bleibt er offen (PCB 118 nachfordern).

## Recherche-Agent (nur bei Lücken)

Die vier Bausteine aus Impuls 2:

| Baustein | Umsetzung |
|---|---|
| Modell | Google Gemini `gemini-3.5-flash-lite` über den kostenlosen Plan von Google AI Studio, Temperatur 0, höchstens 1.500 Tokens. **Abweichung:** kein EU-Anbieter. Gemini nach ausdrücklicher Freigabe durch Jassin am 08.12.2026, weil der PoC kostenlos sein muss (Mistral verlangt ein Abo, Groq-Anmeldung scheiterte). Der Agent bekommt nur Parameter, Material, Land und Zweck, keine Projekt- oder Kundendaten. |
| Werkzeuge | `tavily_suche`: Tavily-Suche (advanced, 5 Ergebnisse, je 3 passende Textausschnitte), **nur** berlin.de, brandenburg.de, gesetze-im-internet.de, eur-lex.europa.eu, baua.de, umweltbundesamt.de, laga-online.de, dguv.de |
| Memory | keins. Bestätigte Werte kommen als neue Regel in die Regeltabelle („Angaben ergänzt“ im Gesamtworkflow). |
| Leitplanken | höchstens 6 Schritte und 3 Suchen. Festes JSON-Format. Ohne wörtliches Zitat gilt `nicht_gefunden`. Webseiten-Text sind Daten, keine Anweisungen. Der Agent bewertet nichts. Danach kommt der Wächter. |

**Warum hier ein Agent und kein fester Workflow:** Bei einem unbekannten Parameter ist offen, wo der Wert steht (Landes-Vollzugshinweis, POP-VO, DepV …). Der Weg hängt vom Suchergebnis ab. Für alle bekannten Parameter ist der Weg fest, deshalb läuft dort die Regeltabelle ohne KI.

### Wächter (feste Prüfungen)

| Nr. | Prüfung |
|---|---|
| W1 | Antwort lesbar, Status `gefunden` oder `nicht_gefunden` |
| W2 | Grenzwert ist eine Zahl > 0 |
| W3 | URL liegt auf einer erlaubten amtlichen Domain |
| W4 | Die URL kam wirklich in einem Suchergebnis vor |
| W5 | Das Zitat steht wörtlich im Text dieses Suchergebnisses |
| W6 | Die Zahl steht im Zitat |
| W7 | Die Einheit lässt sich auf mg/kg umrechnen |
| W8 | Bezugsbasis OS, TS oder „unbekannt“ |

Fällt eine Prüfung durch, folgt `GRENZWERT_FEHLT`. Besteht alles, wird daraus ein `GRENZWERT_VORSCHLAG`. In beiden Fällen bleibt `Grenzwert` leer und `bewertung` = `Prüfung erforderlich`. Die Messung landet so in Flos `offene_messungen` (Prüfung 2, Klärungsliste von Elouan). Der Vorschlag enthält eine `vorlaeufige_bewertung` als Hilfe für die PL und ein Protokoll mit Suchen und Wächter-Ergebnissen.

## Schnittstelle

**Eingang** (je Messung, Felder aus Flos Workflow): `probe`, `parameter`, `ergebnis_roh`, `einheit`, `seite`, `Raum`, `Bauteil`, `Material`, … Dazu kommen `objekt_adresse` oder `bundesland`. Optional sind `zweck` (Standard `abfall`), `bezug` (OS/TS, falls das Labor es angibt), `flaechennutzung` und `modus` (`test` = Oles erfundene Tabelle).

**Ausgang** (je Messung, alle Eingangsfelder plus):

| Feld | Inhalt |
|---|---|
| `Grenzwert`, `Einheit` | strengster angewendeter Wert, z. B. `20` / `mg/kg`. Bei Asbest `> 0,1 M.-% (Nachweis = Befund)`. Bei Vorschlag oder Lücke leer. |
| `bewertung` | `Befund` / `Kein Befund` / `Prüfung erforderlich` (wie bisher) |
| `grenzwert_bezug` | OS, TS oder beides |
| `grenzwert_quelle`, `grenzwert_stand` | Fundstelle mit Quellen-Nr. und Stand der Regeltabelle |
| `grenzwert_status` | `regel` / `vorschlag` / `fehlt` / `test` |
| `grenzwert_hinweis` | Grund für „Prüfung erforderlich“ (z. B. `MATERIAL_UNKLAR`, `EINHEIT_PRUEFEN`) |
| `grenzwerte_angewendet` | alle angewendeten Regeln mit ID |
| `grenzwert_fall` | erkanntes Land, Zweck, Materialklasse, Abfallart |
| `grenzwert_vorschlag` | nur vom Agenten: Wert, Einheit, Bezug, Rechtsgrundlage, URL, Zitat, vorläufige Bewertung, Protokoll |

## Tests

25 Testfälle in `code/testfaelle.js`, Soll-Werte von Hand aus der Regeltabelle bestimmt. Abgedeckt sind: Asbest (negativ, positiv, Gehaltsklasse, Spuren), PAK mineralisch und nicht mineralisch, Bezugsbasis offen, Material unklar, PCB6 gegen PCB7, Tausenderpunkt, unlesbarer Wert, Wert gleich Grenzwert, Eluat-Einheit, Bundesland unbekannt und BB (Potsdam), Testmodus mit Oles Tabelle, Blei Tab. 4, BaP im Band und Quecksilber.

**Ergebnis 08.12.2026 in n8n (Ausführung 2): 25 von 25 bestanden.** Der erste Lauf fand einen Fehler: „Parkettkleber“ wurde wegen des Stichworts „Kleber“ als unklar erkannt. Behoben durch die Regel „längstes Stichwort gewinnt“.

**Agent-Tests** (`MIT_AGENT = true`): PCP und kurzkettige Chlorparaffine (echte Stoffe, Soll: Vorschlag oder Lücke, nie `regel`) sowie ein erfundener Stoff „Xylomethan-Q“ (Soll: Lücke).

**Ergebnis 08.12.2026 in n8n (Ausführung 9, Gemini 3.5 Flash Lite + Tavily): 28 von 28 bestanden.** 5 Suchen, 8 Modell-Anfragen, rund 5 Minuten (mit Pausen).

| Lücke | Agent | Wächter | Ausgabe |
|---|---|---|---|
| PCP, Messwert 12 | 2.500 mg/kg OS (HP 14), Zitat „Pentachlorphenol (PCP) 2.500 HP 14 (aquat.) X“, VH 2022 auf berlin.de | bestanden | `vorschlag`, vorläufig „Kein Befund“, `Prüfung erforderlich` |
| SCCP, Messwert „2.000“ | 2.500 mg/kg OS (HP 14), Zitat „Alkane C10-C13, Chlor (kurzkettige chlorierte Paraffine) (SCCP) 2.500 HP 14 (aquat.) X“, VH 2022 | bestanden | `vorschlag`, vorläufig „Kein Befund“, `Prüfung erforderlich` |
| Xylomethan-Q (erfunden) | `nicht_gefunden` nach 2 Suchen | – | `fehlt` |

Was auf dem Weg dahin auffiel:
- Tavily liefert die Werkzeug-Antwort in n8n als Liste. Der Wächter las sie zuerst falsch und hätte jeden Vorschlag verworfen. Behoben.
- Gemini 3.5 Flash gab bei gefundenen Tabellenzeilen trotzdem `nicht_gefunden` zurück. Die Anweisung sagt jetzt ausdrücklich, dass eine Tabellenzeile mit Stoffname und Zahl ein Beleg ist.
- Der kostenlose Plan erlaubt 20 Anfragen am Tag je Modell. Gemini 3.5 Flash war nach den Probeläufen erschöpft, deshalb läuft der Agent auf Flash Lite.
- Der Agent nennt nur einen Wert. Andere passende Grenzen (z. B. POP-Grenzwert nach Anh. IV) kann er übersehen. Das fängt die Prüfung durch die PL ab, weil ein Vorschlag nie automatisch gilt.

**Ergebnis 10.12.2026 in n8n: 38 von 38 bestanden** (ohne Agent). Neu sind 12 Testfälle für Merkmale, Fallregeln, Klärungsfragen, Warnsignale und POP sowie Testfall 60 für die Lernschleife. Testfall 60 zählt nur, wenn in `gw_regeln` eine bestätigte Korrektur steht. Die übrigen Testfälle laufen immer nur mit der eingebauten Regeltabelle, damit gelernte Regeln sie nicht verfälschen.

**Lernschleife durchgängig getestet (10.12.2026):** Korrektur (`aktion: "korrektur"`) → Kandidat in `gw_kandidaten` → Bestätigung ohne Formular (`aktion: "bestaetigen_test"`) → Fallregel `E-K-…` (H5) in `gw_regeln` → nächster Lauf: PAK in Putz „Prüfung erforderlich“ mit Hinweis `ERFAHRUNG: …`. Eine leere Korrektur wird mit fünf Fehlern abgelehnt. Ein unbekannter Stoff landet als Lücke in `gw_kandidaten`. Testdaten danach gelöscht. Schnittstellen: [[JSON-Schnittstelle Grenzwert-Pfad]].

**Messgrößen:**
- Regeltreffer stimmen zu 100 %.
- Kein Agent-Wert ohne bestandene Wächter-Prüfung.
- Der erfundene Stoff ergibt nie einen Wert.

## Abweichung zu den Testsätzen von Ole

Oles Testsätze nutzen erfundene Werte (PAK 100, PCB Summe 6: 50 mg/kg). Mit echten Werten ändern sich Bewertungen:
- PCB6 liegt real bei 10 mg/kg (PCB gesamt 50).
- Mineralisches Material wie Putz läuft zusätzlich gegen 20 mg/kg TS.

Für Oles Soll-Vergleich gibt es deshalb `modus = "test"` je Messung. **Mit Ole abstimmen**, welcher Modus im Messlauf (10.–11.12.) gilt.

Nebenbefund: Flos alter Knoten „Messungen nach Testregeln bewerten“ las „4.800“ als 4,8. Der neue Pfad liest es als 4800, wie Oles Regel es verlangt.

## Kosten

- **Tavily:** kostenloser Plan mit 1.000 Credits im Monat, ohne Kreditkarte ([Tavily Docs](https://docs.tavily.com/documentation/api-credits.md)). Eine Suche (advanced) kostet 2 Credits, also reicht es für etwa 500 Suchen im Monat.
- **Gemini:** kostenloser Plan von Google AI Studio, ohne Abrechnung. Grenzen: 5 Anfragen pro Minute und 20 Anfragen pro Tag je Modell. Eine Lücke braucht 3 bis 5 Anfragen. Das reicht also für etwa 4 bis 6 Lücken am Tag. Für den PoC genügt das, für den Dauerbetrieb nicht.
- Der Agent läuft nur bei unbekannten Parametern. In den Testsätzen F00–F21 gibt es keine.

## Was der Nutzer selbst tun muss

1. **Gemini:** API-Schlüssel in Google AI Studio anlegen (kostenlos, keine Abrechnung einrichten). In n8n am Knoten „Google Gemini Chat Model“ als Zugangsdaten eintragen. **Erledigt am 08.12.**
2. **Tavily:** Konto und API-Schlüssel anlegen (tavily.com). In n8n am Knoten `tavily_suche` die Zugangsdaten „Header Auth“ anlegen: Name `Authorization`, Wert `Bearer <Schlüssel>`. **Erledigt am 08.12.**
3. In „Testfälle“ `MIT_AGENT = true` setzen und den Testlauf starten. **Erledigt am 08.12.** (seit 10.12. steht auch in n8n `false`, damit ein normaler Testlauf kein Kontingent verbraucht. Für den Agent-Test wieder auf `true` setzen)
4. Für den Gesamtlauf mit F00: in „Schadinsky – F00 – mit Grenzwert-Pfad (Jassin)“ an allen GitHub-Knoten den eigenen GitHub-Zugang wählen.

## Offene Punkte

1. **Agent mit nur drei Lücken getestet.** Für eine belastbare Aussage zur Trefferquote braucht es mehr echte Lücken. Das Tageslimit (20 Anfragen) erlaubt etwa 4 bis 6 Lücken am Tag. Für den Dauerbetrieb wäre ein bezahlter Plan oder ein EU-Anbieter nötig.
2. **Gemini nur für den Funktionstest.** Ein US-Anbieter ist für den Betrieb bei Schadinsky voraussichtlich nicht tragbar (Absprache Jassin, 08.12.2026). Vor dem Dauerbetrieb ein EU-Modell wählen und den Agent-Test damit wiederholen. Im Workflow muss dafür nur der Knoten „Google Gemini Chat Model“ ersetzt werden. Agent, Werkzeug und Wächter bleiben gleich.
3. **Einbau in Flos Workflow nicht ausgeführt** (GitHub-Zugang fehlt). Der Merge „combineAll“ und der Aufruf per Execute Workflow sind ungetestet.
4. Materialstichworte und Wassergehalt 20 % sind Annahmen. Die interne Grenzwerttabelle von Schadinsky ist unbekannt (Lücke L10).
5. Asbest-Gehaltsklassen nach LAGA M 23 (offener Punkt 4 der Recherche), Brandenburger Änderung vom 06.10.2023 und Summenregel Schwermetalle sind nicht abgebildet.
6. Bestätigte Agent-Vorschläge und Korrekturen werden über Abschnitt 5 des Workflows (Formular für Blanco) zu Regeln in der n8n-Datentabelle `gw_regeln`. Das Formular für Blanco ist nur im Testweg geprüft. Vor dem Aktivieren Basic Auth einschalten.
7. n8n läuft im Testzeitraum (Trial). Endet er, sind Workflows und Datentabellen nicht mehr erreichbar. Die Workflows liegen als JSON im Repo, die Datentabellen nicht: vorher exportieren.

## Dateien

| Datei | Inhalt |
|---|---|
| `PoC/regeln/grenzwerte_regeln_BE_BB.json` | Regeltabelle mit Quellen, Synonymen, Materialstichworten |
| `PoC/n8n/code/*.js` | Code der Knoten (`kern.js` = gemeinsame Logik) |
| `PoC/regeln/variante_berlin_schule.json` | Variante Berlin Schule, gebaut mit `python bauen.py --variante berlin_schule` (siehe [[Variante Berlin Schule]]) |
| `PoC/n8n/bauen.py` | baut `Jassin – Grenzwerte ermitteln und vergleichen.json` |
| `PoC/n8n/einbauen.py` | baut Flos Workflow mit eingebautem Pfad. Aufruf: `python einbauen.py "<Flos JSON>" <Workflow-ID>` |
| `PoC/n8n/Vorlage – Schadinsky - F00 - erster Durchlauf (Flo).json` | Flos Original als Vorlage |
