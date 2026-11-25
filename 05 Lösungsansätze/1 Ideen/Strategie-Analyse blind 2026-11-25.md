---
typ: analyse
tags: [strategie, w1, blind, vergleich]
stand: 2026-11-25
status: entwurf
---

# Strategie-Analyse W1 (blind), 25.11.2026

> [!warning] Blind erstellt
> Diese Analyse ist **ohne Kenntnis der bisherigen Lösungsarbeit** entstanden. Sie beruht nur auf Firmendaten, Interviews und den freigegebenen Problemnotizen.
> **Bewusst nicht gelesen:**
> - `05 Lösungsansätze/3 Konzept & PoC/` (ganzer Ordner)
> - `05 Lösungsansätze/1 Ideen/Kandidaten Einsatzbereiche.md`
> - `05 Lösungsansätze/2 Auswahl/Bewertungsmatrix.md` und `Simulation 2026-11-21 – Szenario-Pitch.md`
> - `04 Probleme/Ansatzpunkte W1.md`, `Ursachen-Cluster.md` und alle Review- und Codex-Dateien in `04 Probleme/`
> - `01 Auftrag & Projekt/Entscheidungslog.md`, `Tor-1-Paket.md`, `Prüfprotokoll.md` und alle Review-Dateien dort
> - `.claude/`, `.codex/`, `06 Abgabe/`
>
> Verweise auf diese Dateien in erlaubten Notizen wurden ignoriert und nicht verfolgt.
>
> **Gelesen:** [[Kernaufgabe]], [[Meilensteine & Termine]], [[Leitplanken für KI-Agenten]], [[Annahmen & Basiswerte]] (nur Zahlen), [[Annahme Standardberichte pro Jahr]], [[Problemnetz]], [[Problemkosten]], [[Widersprüche & Datenlücken]], [[Fragen 1B – Fassung 1]], [[Impuls 2 – KI-Agents (Bausteine & Tools)]] und die Volltexte von Iteration 1 (GF, CFO, BL).

## Rechenregeln für alle Strategien

- **Kennzeichnung der Zahlen:**
  - **G** = genannt, mit Code.
  - **E** = errechnet, mit Rechnung.
  - **A** = Annahme. Die ID stammt aus [[Annahmen & Basiswerte]] oder [[Problemkosten]]. Neue Annahmen heißen **A-neu** und haben eine eigene ID.
- **Wert einer freien PL-Stunde:** 68–76 €/h (E). Rechnung: 85–95 €/h Verrechnungssatz × 80 % DB, siehe [[Annahmen & Basiswerte]].
  - Der Wert zählt nur, wenn die Stunde in zusätzliche Aufträge geht (CFO 1A 1.4, GF 1A 1.4).
  - Bleibt die Stunde ungenutzt, gilt die Kostensicht von 60 €/h ([[Problemkosten]]).
- **Zwei Kostenfälle** (aus [[Annahmen & Basiswerte]]):
  - Fall A: einmalig I = 28.720 € (E: 10.000 extern + 18.720 intern). Laufend L = 30 T€ pro Jahr. w = 68 €/h.
  - Fall B: I = 22.480 € (E: 10.000 extern + 12.480 intern). L = 20 T€ pro Jahr. w = 76 €/h.
  - Herkunft der Werte:
    - 10 T€ Pilot: G, CFO 1A 1.1, GF 1B 1.6a.
    - Interne Pilotzeit: E, Widerspruch #6, hängt an **1B 3.2**.
    - 20–30 T€ Dauerbetrieb: G, CFO 2B 1.4.
- **Payback:**
  - Formel: Payback = I ÷ ((Stunden × w − L) ÷ 12).
  - Es ist ein Netto-Payback ab Start des Dauerbetriebs (Annahme L8). Hängt an **1B R2 3.5**.
- **Schwellen** (E, [[Annahmen & Basiswerte]]):
  - Payback ≤ 12 Monate braucht 559 h (Fall B) bis 864 h (Fall A).
  - Die laufenden Kosten sind ab 263 h (B) bzw. 441 h (A) gedeckt.
- **30 %-Fall und 51,25 %-Fall:**
  - 51,25 % ist der Planwert L3: 70 % Regelarbeit (BL 1A 1.2) minus 18,75 % Prüfanteil (1,5 h von 8 h).
  - Für Berichte heißt das: Der 30 %-Fall entspricht einer Prüfzeit von 3,2 h je Entwurf (E: 5,6 − 0,3 × 8). Das liegt nahe an den 3 h Prüfung beim 24-WE-Gutachten (BL 1B 1.1b).
  - Für andere Prozesse wird 51,25 % nur übertragen (**A-neu X-1**). Dafür gibt es keinen Beleg.
- **Pflichtziel:** Der GF will die Bürozeit der PL um ein Viertel senken (GF 1C 1.1).
  - Das sind **1.472–2.070 PL-h pro Jahr** (E, [[Problemkosten]]: ¼ von 5.888–8.280 h).
  - Die Basis „40–50 % Bürozeit“ ist eine Schätzung des GF und nicht gemessen (C1).
- **Wirkung auf W1:** Gezählt wird nur über die Pfeile in W1: B2 → W1, A1 → W1, A2 → W1, D4 → W1 ([[Problemnetz]]).
  - Alle vier Strategien wirken über X → B2 → W1.
  - B3a überschneidet B1 und wird nicht extra gezählt.
  - Die Eurobeträge von E1 (10–15 T€, CFO 2B 1.1) überschneiden die Personalstunden. Sie werden nicht addiert (L10).
- **Laufende Kosten je Schritt:** Lizenz, Support, Kontrolle und Schulung sind ein gemeinsamer Block. Er wird nach einem Schlüssel auf die Schritte verteilt (**A-neu X-2**).
  - Payback gibt es nur je Strategie, nicht je Schritt.
  - Grund: Bei Berichten fällt die Prüfzeit für den ganzen Entwurf an. Einzelne Schritte lassen sich nicht einzeln abrechnen.

## 1. Ergebnis auf einen Blick

| Kriterium | **S1 Bericht aus Daten** | **S2 Entsorgungs-Schreibtisch** | **S3 Anfrage bis Angebot** | **S4 Ohne KI: Baseline + Delegation** |
|---|---|---|---|---|
| **1 Wirkung auf W1** (PL-h/Jahr, netto) | 30 %: **600–1.200** · 51,25 %: **1.025–2.050**. Pfad B1 → B2 → W1 | 30 %: **314–626** · 51,25 %: **536–1.069**. Pfade B5 → B2, B11/B3b/E5 → E1 → B2 → W1 | 30 %: **210–840** · 51,25 %: **359–1.435**. Pfad B9 → B2 → W1, D4 → W1 (schwach, nicht beziffert) | 30 %: **443–914** · 51,25 %: **756–1.562**. Pfade B1 → B2, B11 → E1 → B2 → W1 |
| **2 CFO-Hürden** | ≥ 30 %: nur bei Prüfzeit ≤ 3,2 h (**1B R3 3.1**). ≥ 400 h: ja, wenn mindestens 167 Berichte nutzbar sind (**1B R2 3.1, 3.3**). Payback ≤ 12 bei 30 %: ab 233 (B) bis 360 (A) Berichten. Spanne 3,8–31,9 Monate | ≥ 400 h bei 30 %: nur an der Obergrenze. Payback bei 30 %: 9,8 Monate bis nie | ≥ 400 h bei 30 %: nur, wenn ein PL ≥ 1 h je Angebot braucht. Payback 6,2 Monate bis nie | ≥ 400 h: ja. Payback 1,8–13,0 Monate. **Aber:** Die laufenden Personalkosten von 17,5–46,9 T€ liegen über dem Dauerbetriebsrahmen von 20–30 T€ |
| **3 Leitplanken** | Erfüllbar. Offen sind die Vertragsklauseln öffentlicher AG (L2) und der Ablageort (#7, **1B R2 3.2**) | Erfüllbar ohne eANV-Eingriff. Gescannte PDFs, ZEDAL-Import offen | Rechnungsteil stößt an DATEV (tabu). Preis- und Annahmeentscheid bleibt beim GF | Keine KI-Leitplanke berührt. Personalaufbau liegt außerhalb des Pilotbudgets |
| **4 Agent-Anteil** | **klein, 0 h gerechnet:** Klärfälle (BL 2B 1.3). Rest ist Workflow (BL 2B 1.4, 1A 1.2) | **größter:** Entsorgerwahl, Angebotsvergleich, SBB-Optionen, Abwägung Entsorgungsweg (BL 2B 1.3, 2B 1.6, 1B 1.3; GF 2B 1.7) | **gering:** Einordnen der Anfrage, Basis fürs Angebot. Der Rest ist Assistent oder Workflow | **keiner** |
| **5 Belegdichte** (Zahlen in der Kostentabelle) | G 6 · E 9 · A 6 → ca. 29 / 43 / 29 % | G 5 · E 7 · A 7 → ca. 26 / 37 / 37 % | G 4 · E 5 · A 8 → ca. 24 / 29 / 47 % | G 5 · E 7 · A 6 → ca. 28 / 39 / 33 % |
| **6 PoC bis 16.12.2026** | **ja, als Demo.** 15–20 Standardberichte (BL 2B 1.5). Die 30 % lassen sich bis dahin nicht messen | **teilweise.** Ein vollständiger Fall (Dachpappe) und ein SBB-Fall (BL 2B 1.5) | **fraglich.** Keine Testdaten angeboten | **nein.** 4 Wochen Zeitaufschreibung enden frühestens am 23.12. |
| **7 Engpässe, Neben- und Folgewirkungen** | Prüfzeit bei Blanco, Liegezeit bleibt, Fehlerquote, Akzeptanz (siehe S1) | Kleines Volumen, Wartezeit ist extern, Beifang-Marge (siehe S2) | Mehr Nachfrage verschärft W1, Datenlage dünn (siehe S3) | Personalkosten ↑ (A6 → W2), kein Agent (siehe S4) |
| **Pflichtziel ¼ (1.472–2.070 h) bei 30 %** | **nein** (600–1.200) | **nein** (314–626) | **nein** (210–840) | **nein** (443–914) |
| **Pflichtziel bei 51,25 %** | **teilweise:** Die Untergrenze 1.472 h ist ab 359 Berichten pro Jahr erreicht, die Obergrenze 2.070 h erst ab 505 | **nein** (≤ 1.069) | **nein** (≤ 1.435) | **teilweise:** nur an der Obergrenze (1.562 ≥ 1.472) |
| **„Pflicht erfüllt“** | **nein** | **nein** | **nein** | **nein** |

> [!important] Klartext zum Pflichtziel
> **Keine Strategie erreicht das GF-Viertel im 30 %-Fall. Auch eine planbare Kombination schafft es nicht.**
> - **Rechnung:** Bei 30 % braucht das Viertel ein Prozessvolumen von 4.907–6.900 h (E: 1.472 ÷ 0,3 bis 2.070 ÷ 0,3). Das ist fast die ganze geschätzte Bürozeit von 5.888–8.280 h.
> - **Beste Kombination:** S1 + S2 ergibt bei 30 % 914–1.826 h (E).
>   - Die Untergrenze verfehlt das Ziel.
>   - Obergrenzen dürfen nicht addiert werden ([[Problemkosten]]).
>   - Der GF erlaubt „immer nur ein internes Projekt zur Zeit“ (GF 1B 1.6a). S2 käme also erst nach S1.
> - **S1 + S4** überschneiden sich in B1 und sind nicht additiv.
> - Das Viertel ist nur im Planfall 51,25 % mit **S1 allein** erreichbar, und nur ab etwa 359 Standardberichten pro Jahr (E: 1.472 ÷ 4,1 h). Die Zahl der Berichte ist nicht bekannt (L1: 250 angenommen). Hängt an **1B R2 3.1** und **1B R3 3.1**.

## 2. Strategien im Einzelnen

### S1 – Bericht aus Daten

**Idee:**
- Laborwerte (PDF/CSV) werden automatisch gelesen.
- Der Abgleich mit den Grenzwerten läuft automatisch, und Überschreitungen werden markiert.
- Der Text entsteht als Entwurf in der eigenen Word-Vorlage.
- Ein schmaler Agent bearbeitet nur die Klärfälle.
- Die Freigabe bleibt beim Vier-Augen-Prüfer.
- Die Strategie folgt der Priorität des GF: „Berichte vor Abfall vor Angebote“ (GF 2B 1.1). Sein Ziel: „von einem Tag auf einen halben Tag“ (GF 2B 1.2).

**Probleme und Pfade:**
- C4 → B1 → B2 → W1.
- B10 → B3a → B2 (nicht extra gezählt, Überschneidung mit B1).
- Nebenpfad W1 → B4 → W3 (Liquidität), nicht in Stunden gezählt.

**Kosten Schritt für Schritt** (N = Standardberichte pro Jahr = 250–500; 250 = L1 (A), 500 = Ann.2 (A))

| Schritt | IDs | Stunden heute (N × h) | Einsparung 30 % | Einsparung 51,25 % | einmalig | laufend/Monat |
|---|---|---|---|---|---|---|
| 1 Laborwerte einlesen (PDF, CSV von 2 Laboren) | B1, C4 | 2,0 h × N = **500–1.000** (h je Schritt: A-neu S1-1) | 500–1.000 brutto | 500–1.000 brutto | 4.000 € (A-neu S1-2) | ~600–890 € (A-neu X-2) |
| 2 Grenzwertvergleich, Tabellen, Probennummern und Einheiten prüfen | B1, B3a, B10 | 1,5 h × N = **375–750** (A-neu S1-1) | 375–750 brutto | 375–750 brutto | 1.500 € (A-neu S1-2) | ~450–670 € |
| 3 Textentwurf aus Bausteinen und Altgutachten | B1, A3 | 2,1 h × N = **525–1.050** (A-neu S1-1) | 525–1.050 brutto | 525–1.050 brutto | 2.500 € (A-neu S1-2) | ~620–940 € |
| 4 Klärfälle (Agent): fehlende Unterlagen, widersprüchliche Werte | B1, E5 | 0,5 h × N = **125–250** (A-neu S1-1; Häufigkeit unbekannt, DF25) | **0 gerechnet** | **0 gerechnet** | 2.000 € (A-neu S1-2) | in Lizenz enthalten |
| 5 Fachliche Bewertung, Empfehlung (Kopfarbeit) | – | 1,9 h × N = 475–950 | 0 | 0 | – | – |
| 6 Prüfung des Entwurfs (neu) | A3 | – | **−3,2 h × N = −800 bis −1.600** (E) | **−1,5 h × N = −375 bis −750** (L3, A) | – | – |
| **Summe** | | **8 h × N = 2.000–4.000** (8 h: G, BL 1B 1.2; 70 % Regelarbeit = 5,6 h: G, BL 1A 1.2) | **2,4 h × N = 600–1.200** (E) | **4,1 h × N = 1.025–2.050** (E) | 10.000 € extern (G-Deckel) + 12.480–18.720 € intern (E, #6) | **1.667–2.500 €** (E: 20–30 T€ ÷ 12; G, CFO 2B 1.4). Davon Lizenz ≤ 1.000 € (G-Deckel, CFO 1C 1.1). Beispiel n8n Business 667/Monat: **Herstellerangabe** (Impuls 2, Stufe C) |

**Payback** (E, Formel siehe oben):

| Fall | N = 250 | N = 500 |
|---|---|---|
| 30 %, Kostenfall A | 600 h × 68 € = 40.800 €. Minus 30.000 € = 10.800 € pro Jahr → **31,9 Monate** | 1.200 h → 51.600 € pro Jahr → **6,7 Monate** |
| 30 %, Kostenfall B | 600 h × 76 € = 45.600 €. Minus 20.000 € = 25.600 € pro Jahr → **10,5 Monate** | 1.200 h → 71.200 € pro Jahr → **3,8 Monate** |
| 51,25 %, A / B | 1.025 h → **8,7 / 4,7 Monate** | 2.050 h → **3,2 / 2,0 Monate** |

- Laufende Kosten je frei gewordener PL-Stunde:
  - 30 %: 16,7–50 €/h (E: 20.000–30.000 ÷ 1.200–600).
  - 51,25 %: 9,8–29,3 €/h (E).
- Nutzbarer Anteil a (L2): Bei N = 250 dürfen höchstens 33 % der Berichte wegen Klauseln wegfallen. Sonst fällt die Strategie unter 400 h (E: 400 ÷ 600 = 67 %). Hängt an **1B R2 3.3**.

**Agent-Anteil:**
- **Echt offen ist nur Schritt 4.** Fehlen Unterlagen, gibt es mehrere Wege:
  - beim Bauherrn nachfordern oder in Altgutachten suchen;
  - nachbeproben;
  - im Zweifel als gefährlich einstufen.
- Bei widersprüchlichen Laborwerten gibt es ebenfalls mehrere Wege:
  - beim Labor nachfragen;
  - die Rückstellprobe nachanalysieren;
  - mit dem ungünstigsten Wert rechnen;
  - die Materialien trennen (BL 2B 1.3).
- BL nennt das eine Abwägung zwischen Zeit, Geld und Risiko. Der Agent schlägt einen Weg vor und entwirft die Anfrage. Der PL entscheidet (GF 2B 1.3: nie autonom).
- Die Schritte 1–3 sind **Workflow**. Blanco zählt genau diese Prüfungen als delegierbare Regelprüfungen auf: Probennummern, Grenzwerte, Einheiten, Vollständigkeit (BL 2B 1.4).
- Die Suche in Altgutachten („Hatten wir nicht mal so eine Schule in Spandau?“, BL 1B 1.2) ist Recherche, keine Entscheidung.
- **Ehrlich gesagt:** Der Agent bringt in der Rechnung **0 h**. Seine Größe hängt an **1B R3 3.5** (Klärfälle je 10 Berichte).

**Wirkungen:**
- ✚ Schnellere Berichte könnten Rechnungen früher auslösen (B4 → W3). [abgeleitet: BL 1B 1.1b, CFO 2B 1.1]
- ✖ Die Liegezeit von 2–3 Wochen entsteht, „weil die Baustellen vorgehen“. Ein kürzerer Schreibschritt verkürzt die Liegezeit nur, wenn der PL den Bericht auch früher anfasst. [belegt: BL 1B 1.1b]
- ✚ Weniger Abschreibfehler durch den automatischen Abgleich (B3a). [abgeleitet: BL 1A 1.4, BL 2B 1.4]
- ✖ Neue Fehlerart: falsch gelesene Werte. Die Fehlerquote darf nicht steigen. [belegt: GF 2B 1.2] Die Fehlerart selbst ist eine [Annahme].
- ✖ **Engpass Prüfung:** Die Arbeit verschiebt sich vom Schreiben zum Prüfen bei Blanco und erfahrenen Kollegen (A3). „Prüfen muss deutlich schneller gehen als Schreiben“. [belegt: BL 1A 1.5] Prüfen sie so lange wie beim 24-WE-Projekt (3 h), fällt S1 auf die 30 %-Grenze. [abgeleitet: BL 1B 1.1b, L3]
- ✖ Weniger nutzbare Berichte wegen Klauseln zur Drittverarbeitung bei öffentlichen AG. [belegt: GF 2B 1.4b, CFO 2B 1.3b] Die Größe ist offen. [Annahme L2]
- ✖ Erfahrene PL sind skeptisch. Ziehen sie nicht mit, „ist das Ding tot“. [belegt: GF 1B 1.7b, GF 2B 1.4b]
- ✚ Weniger Schatten-ChatGPT für Berichtstexte, wenn es ein offizielles Werkzeug gibt (A4). [abgeleitet: GF 1B 1.7a]
- ✚ Neue PL kommen mit Vorlage und Entwurf schneller zum ersten Bericht (A2 → W1). [Annahme]
- ✖ Frei gewordene Stunden zählen nur, wenn daraus Aufträge werden. Der nächste Engpass ist die Außenarbeit: Begehung, Probenahme, Hilfskräfte. [abgeleitet: CFO 1A 1.4, GF 1B 1.2a, GF 1B 1.4b]
- ✖ Labor-PDFs sehen je Labor anders aus. Nur 2 Labore könnten CSV liefern. [belegt: BL 1A 1.3] Der Anteil dieser Labore ist offen (**1B R3 3.3, 3.4**).
- ✚/✖ Teufelskreis R1 (W1 → B3a) würde gebrochen. Der Pfeil ist aber unbelegt. [Annahme, Netz-Lücke #4]

**Stärkste Gegenposition:** S1 ist fast ganz ein Workflow mit Agenten-Etikett. Der einzige echte Agent-Anteil bringt in der Rechnung keine Stunde. Der Nutzen steht und fällt mit zwei Zahlen, die niemand gemessen hat: der Berichtsmenge und der Prüfzeit. Prüft Blanco 3 h wie beim 24-WE-Gutachten, liegt S1 genau auf der 30 %-Hürde. Bei 250 Berichten reißt S1 dann im Kostenfall A den Payback deutlich (31,9 Monate).

### S2 – Entsorgungs-Schreibtisch

**Idee:**
- Ein Agent führt die Entsorgerseite einer Abfallfraktion vor:
  - Er wählt Entsorger aus und fragt sie an.
  - Er liest uneinheitliche, oft gescannte Angebote und erstellt Preisspiegel und Vergabeempfehlung.
  - Er bereitet Antworten auf SBB-Nachforderungen mit Optionen vor.
- Ein Workflow überwacht Fristen und erstellt die Mengenbilanz der Begleitscheine.
- Kein Eingriff in eANV, ZKS oder ZEDAL.

**Probleme und Pfade:**
- B5 → B2 → W1.
- B11 → E1, B6 → E1, B3b → E1, dann E1 → B2 → W1.
- E5 → E1 bleibt außen vor: Unterschriftsfahrten sind nicht automatisierbar.
- Nebenpfad B6 → E1 → E2 → F1 (Abfall-Schleife).

**Kosten Schritt für Schritt**

| Schritt | IDs | Stunden heute | Einsparung 30 % | Einsparung 51,25 % | einmalig | laufend/Monat |
|---|---|---|---|---|---|---|
| 1 Entsorger anfragen, Angebote lesen, Preisspiegel, Vergabeempfehlung (Agent) | B5 | **360–750** (E, [[Problemkosten]]: 240–500 Fraktionen (Ann.3, A) × 1,5 h (E: 12 h ÷ 8, G BL 1B 1.8b)). Darin liegt der Wert aus [[Annahmen & Basiswerte]]: 480–600 (40–50 Projekte G BL 1B 1.8a × 8 Fraktionen) | 108–225 | 185–384 | 4.000 € (A-neu S2-1) | ~670–1.000 € (A-neu X-2) |
| 2 Einzelnachweise vorbereiten und mit Gutachten und Angebot abgleichen | B5, E1 | **333** (E: 100 EN (A) × 3,33 h (E: 10 h ÷ 3 EN, [[Annahmen & Basiswerte]])) | 100 | 171 | 2.000 € | ~250–375 € |
| 3 SBB-Nachforderungen: Optionen und Antwortentwurf (Agent) | E1, B3b | **294–828** (A: Ann.16, Teil von Block FB, BL 1C 1.3) | 88–248 | 151–424 | 2.500 € | ~500–750 € |
| 4 Begleitscheine abgleichen, Mengenbilanz, Fristenliste (Workflow) | B11, B6 | **58–175** (E: 700 Begleitscheine (A) × 5–15 min (Ann.11, A)). B6 ist nicht beziffert | 17–53 | 30–90 | 1.500 € | ~250–375 € |
| **Summe** | | **1.045–2.086** (E; [[Problemkosten]] nennt mit E5: 1.063–2.158) | **314–626** (E) | **536–1.069** (E; 51,25 % übertragen, A-neu X-1) | 10.000 € + 12.480–18.720 € intern | **1.667–2.500 €** (E) |

**Payback** (E):

| Fall | Untergrenze | Obergrenze |
|---|---|---|
| 30 %, A | 314 h × 68 € = 21.352 € < 30.000 € → **nie** | 626 h → 12.568 € pro Jahr → **27,4 Monate** |
| 30 %, B | 314 h × 76 € = 23.864 € → 3.864 € pro Jahr → **69,8 Monate** | 626 h → 27.576 € pro Jahr → **9,8 Monate** |
| 51,25 %, A / B | 536 h → **53,5 / 13,0 Monate** | 1.069 h → **8,1 / 4,4 Monate** |

- Laufende Kosten je frei gewordener PL-Stunde bei 30 %: 32–96 €/h (E).
- Die 10–15 T€ vermiedene Kosten (CFO 2B 1.1) sind **nicht addiert**, weil sie die Personalstunden überschneiden (L10).

**Agent-Anteil:** Hier ist der Lösungsweg am deutlichsten offen.
- **Entsorgerwahl:** 5–8 Anfragen je Fraktion, rund 50 % Absagen bei gefährlichen Abfällen. Die Angebote sind uneinheitlich und oft gescannt. [belegt: BL 1B 1.3, BL 1A 1.3]
  - Offen ist der Weg aber nur bei **unbekannten** Entsorgern. Bekannte fragt das Team gezielt an. [belegt: BL 1B 1.3] Wie oft das vorkommt, ist offen (DF24).
- **SBB-Nachforderung:** BL nennt mehrere Optionen [belegt: BL 2B 1.3]:
  - nachliefern oder Stellung nehmen;
  - nachanalysieren;
  - einen anderen Entsorgungsweg wählen;
  - eine Ausnahmegenehmigung beantragen;
  - zwischenlagern.
- **Entsorgungsweg:** Abzuwägen sind Kosten, Logistik, Zeit und das Risiko späterer Nachforderungen. [belegt: BL 2B 1.6, GF 2B 1.7]
  - Der Agent bereitet die Abwägung vor. Entscheiden müssen PL und Blanco. BL: „Ganz ohne Erfahrung geht das nicht“ (BL 2B 1.6).
- Fristen und Mengenbilanz sind **Workflow**. [belegt: BL 2B 1.4, BL 1B 1.4b]

**Wirkungen:**
- ✚ Weniger SBB-Nachforderungen (E1). Damit weniger Schleifen von je 2–3 Wochen (E2) und kürzere Durchlaufzeit. [abgeleitet: BL 1B 1.6a/b, BL 1B 1.1c]
- ✖ Die Wartezeit liegt bei Entsorgern und SBB. Der Agent verkürzt sie nicht. „10 % Arbeit, 90 % Warten“ bleibt. [belegt: Problemnetz E2, BL 1B 1.1c]
- ✖ Abfallmanagement ist Beifang mit einstelligem DB. Effizienz dort verbessert eher F1 als W1. [belegt: CFO 2B 1.6; abgeleitet für W1]
- ✖ Wird Abfall billiger, nimmt Schadinsky mehr margenschwache Abfallarbeit an. Das verschärft W1. [Annahme]
- ✖ eANV, ZKS und SBB sind nicht gestaltbar ([[Kernaufgabe]]). Ob ZEDAL XML-Entwürfe annimmt, ist offen. [belegt: BL 2B 1.7 nennt ZEDAL; Lücke in [[Widersprüche & Datenlücken]]]
- ✖ Der GF stellt Abfall an die zweite Stelle (GF 2B 1.1). S2 käme wegen „ein internes Projekt zur Zeit“ erst nach einem Berichtspilot. [belegt: GF 2B 1.1, GF 1B 1.6a]
- ✚ Weniger Fehlwürfe und Mengenstreit durch die Mengenbilanz („Mengenbilanz wäre Gold wert“). [belegt: BL 1B 1.4b]
- ✖ Die Größe von B3b + E1 ist unbekannt (Netz-Lücke #7). Ohne diese Zahl ist offen, ob S2 die 400-h-Hürde nimmt. [belegt: [[Widersprüche & Datenlücken]]]
- ✖ Kunden- und Objektnamen in Entsorger-Angeboten müssen anonymisiert werden. Bundesobjekte fallen ganz weg. [belegt: BL 2B 1.5]

**Stärkste Gegenposition:** S2 hat den besten Agenten-Fall, aber das kleinste Volumen. Selbst im Planfall verfehlt S2 das Viertel. Im 30 %-Fall erreicht S2 die 400 h nur, wenn die unbekannte Größe von B3b + E1 am oberen Rand liegt. Der Hebel trifft einen Bereich, den der GF selbst Beifang nennt. Der größte Zeitfresser dort ist externe Wartezeit, und die bleibt.

### S3 – Anfrage bis Angebot

**Idee:**
- Ein Assistent oder Agent ordnet eingehende Anfragen ein und erkennt fehlende Angaben.
- Er erstellt Standardangebote aus Rahmenvertragspreisen und Altangeboten.
- Er entwirft Erklärtexte für Privatkunden und Architekten.
- Grundlage: CFO sieht den „größeren Hebel bei den Projektleitern“ bei Angeboten, Leistungsnachweisen und Rechnungsvorbereitung (CFO 1A 1.2).

**Probleme und Pfade:**
- B9 → B2 → W1.
- D4 → W1 (schwach, nicht beziffert).
- B7 → B2 (Ausschreibungen) wird nur als Option geführt und nicht gezählt.

**Kosten Schritt für Schritt**

| Schritt | IDs | Stunden heute | Einsparung 30 % | Einsparung 51,25 % | einmalig | laufend/Monat |
|---|---|---|---|---|---|---|
| 1 Anfrage einordnen, fehlende Angaben anfordern (Agent) | B9, E5, D4 | **350** (E: 1.400 Angebote (G, CFO 2B 1.2) × 0,25 h (A-neu S3-2)) | 105 | 179 | 3.000 € (A-neu S3-4) | ~500–750 € (A-neu X-2) |
| 2 Standardangebot entwerfen | B2 | **350–2.450** (E: 1.400 × 0,25–1,75 h; gesamt je Angebot 0,5–2 h, A-neu S3-1. Die 2 h sind G, BL 1B 1.1b, aber für ein großes 24-WE-Projekt, also eine Obergrenze) | 105–735 | 179–1.256 | 5.000 € | ~830–1.250 € |
| 3 Erklärtexte Privatkunden und Architekten (optional, nicht in der Summe) | B9 | 200–500 (E: 20–50 Privataufträge (A-neu S3-3) × ~10 h (G, CFO 2B 1.8, GF 1C 1.2)) | (60–150) | (103–256) | 2.000 € | ~330–500 € |
| 4 Leistungsnachweis und Rechnungsvorbereitung | B4, E4 | unbekannt (DF13) | **0**, DATEV tabu (CFO 2B 1.3a) | 0 | – | – |
| **Summe (Schritte 1–2)** | | **700–2.800** (E) | **210–840** (E) | **359–1.435** (E; übertragen, A-neu X-1) | 10.000 € + 12.480–18.720 € intern | **1.667–2.500 €** (E) |

**Payback** (E):

| Fall | Untergrenze | Obergrenze |
|---|---|---|
| 30 %, A / B | 210 h → **nie** (14.280 € < 30.000 €; 15.960 € < 20.000 €) | 840 h → **12,7 / 6,2 Monate** |
| 51,25 %, A / B | 359 h → **nie / 37,0 Monate** | 1.435 h → **5,1 / 3,0 Monate** |

- Gegenprobe: Den Weg vom Angebot bis zur Zahlung beziffert [[Problemkosten]] mit 1.250–3.000 h. Darin steckt aber Verwaltungszeit (B8). Diese hat keinen Kapazitätswert (GF 1A 1.4) und wird deshalb nicht genutzt.
- Schwelle: Für 400 h müssen je Angebot 17 min PL-Zeit wegfallen ([[Annahmen & Basiswerte]]). Bei 30 % heißt das: Ein PL braucht heute ≥ 57 min je Angebot (E: 17 ÷ 0,3). Das ist unbekannt (DF10).

**Agent-Anteil:**
- **Gering.** Offen ist das Einordnen der Anfrage: Welche Leistung? Was fehlt? Lohnt sie sich?
- Der GF zählt „Welchen Auftrag nehmen wir an, und zu welchem Preis?“ ausdrücklich zu den Erfahrungsentscheidungen (GF 2B 1.7). Der Agent darf das nur vorbereiten.
- Standardangebote aus Rahmenverträgen sind **Workflow**: Preis × Menge.
- Erklärtexte sind eher Chatbot-Arbeit als Agentenarbeit.

**Wirkungen:**
- ✖ **Der Engpass ist die Kapazität, nicht die Nachfrage.** [belegt: GF 1B 1.2a] Schnellere Angebote bringen mehr Zusagen, also mehr Arbeit für dieselben PL. Das verschärft W1. [abgeleitet: GF 1B 1.2a, GF 1C 1.3]
- ✚ Weniger Abwehrangebote mit 30–50 % Aufschlag, wenn die Einordnung schneller geht. [abgeleitet: CFO 2B 1.7] Ob mehr Kapazität entsteht, hängt an S1, S2 oder S4. [Annahme]
- ✖ Die Rechnungsseite stößt an DATEV (tabu). [belegt: CFO 2B 1.3a]
- ✖ Haftungsrisiko bei falschen Aussagen gegenüber Privatkunden. [Annahme]
- ✖ Der GF nennt Angebote als dritte Priorität (GF 2B 1.1). [belegt]
- ✖ Die Rahmenvertragspreise sind etwa 3 Jahre alt (D5). Ein Workflow schreibt alte Preise nur schneller fort. [belegt: GF 1B 1.2b, CFO 2B 1.8]
- ✚ Kürzerer Weg vom Angebot zur Zahlung, wenn Angebot und Leistungsnachweis zusammenpassen. Das hilft bei W3. [Annahme]

**Stärkste Gegenposition:** S3 löst ein Problem, das Schadinsky nicht hat. Anfragen gibt es genug, es fehlen die Leute (GF 1B 1.2a). Die Stundenbasis ist zu fast der Hälfte eine Annahme. Die 2 h je Angebot stammen aus einem großen Projekt und gelten nicht für Rahmenvertragsabrufe. Der Agent-Anteil ist klein, und die Entscheidung über den Preis bleibt beim GF.

### S4 – Ohne KI: Baseline + Delegation

**Idee:** Organisatorische Maßnahmen ohne Agenten. Diese Strategie ist der **Maßstab**, den jede Agenten-Strategie schlagen muss.
1. Die 4-wöchige Zeitaufschreibung starten, die die CFO selbst vorschlägt (CFO 1C 1.3).
2. Die zwei Labore um CSV bitten (BL 1A 1.3) und eine Excel-Importvorlage bauen.
3. Die Regelarbeit am Bericht an eine Assistenz oder Hilfskraft geben: Werte übertragen, Tabellen, Vorlage füllen.
4. Begleitscheine und Mengenabgleich an die Assistenz geben.
5. Vollmachten und Kundenunterlagen per Checkliste schon bei der Beauftragung anfordern.

**Probleme und Pfade:**
- B1 → B2 → W1.
- B11 → E1 → B2 → W1, E5 → E1 → B2 → W1.
- C1 → D4 → W1 (schwach, nicht beziffert).
- C4 → B1.

**Kosten Schritt für Schritt**

| Schritt | IDs | Stunden heute | Einsparung 30 % | Einsparung 51,25 % | einmalig | laufend/Monat |
|---|---|---|---|---|---|---|
| 1 Zeitaufschreibung 4 Wochen, 4 Personen | C1 | – | 0 (wirkt nur über die Messung) | 0 | 1.200 € (E: 4 × 20 Tage × 15 min (A-neu S4-1) = 20 h × 60 €/h) | – |
| 2 CSV von 2 Laboren, Importvorlage | C4 | in Schritt 3 enthalten | – | – | 960–1.440 € (E: 16–24 h (A-neu) × 60 €/h) | – |
| 3 Regelarbeit Bericht an Assistenz | B1 | **1.400–2.800** (E, [[Problemkosten]]: 70 % von 2.000–4.000 h) | 420–840 | 718–1.435 | 3.000–5.000 € Einstellung und Einarbeitung (A-neu S4-3) | Assistenzkosten, siehe unten |
| 4 Begleitscheine, Mengenabgleich an Assistenz | B11 | **58–175** (E, Ann.11) | 17–53 | 30–90 | – | siehe unten |
| 5 Checkliste Vollmacht und Unterlagen bei Auftrag | E5 | **18–72** (E, [[Problemkosten]], Ann.12) | 5–22 | 9–37 | – | – |
| **Summe** | | **1.476–3.047** (E) | **443–914** (E) | **756–1.562** (E) | **ca. 5.200–7.600 €** (E) | **1.458–3.911 €** (E; Rechnung unten) |

**Assistenzkosten** (E):
- Formel: verlagerte Stunden × Faktor f × Stundensatz der Assistenz.
- f = 1,0–1,3. Die Assistenz ist langsamer, und es gibt Übergaben (A-neu S4-2).
- Stundensatz 39,5 €/h (E). Rechnung: Die halbe Verwaltungszeit kostet ≈ 30 T€ (G, CFO 1A 1.2). Die halbe Verwaltungszeit sind 33 h/Woche × 46 Wochen ÷ 2 = 759 h. 30.000 € ÷ 759 h ≈ 39,5 €/h.
- Ergebnis:
  - 30 %: 17,5–46,9 T€ pro Jahr.
  - 51,25 %: 29,9–80,2 T€ pro Jahr.

**Payback** (E; Nutzen = h × 68–76 € minus Assistenzkosten; einmalig 5–8 T€):

| Fall | Untergrenze | Obergrenze |
|---|---|---|
| 30 % | 443 h → **3,7–13,0 Monate** | 914 h → **1,8–6,3 Monate** |
| 51,25 % | 756 h → **2,2–7,6 Monate** | 1.562 h → **1,1–3,7 Monate** |

- **Vergleich mit Agenten:**
  - Eine frei gewordene PL-Stunde kostet bei S4 laufend **39,5–51,4 €/h**.
  - Bei S1 kostet sie 16,7–50 €/h (30 %) bzw. 9,8–29,3 €/h (51,25 %).
  - S1 ist also nur dann klar billiger als eine Assistenz, wenn die Prüfzeit kurz bleibt oder es viele Berichte gibt.

**Agent-Anteil:** **keiner.** S4 erfüllt den Auftrag „KI-Agenten“ nicht ([[Kernaufgabe]]). Es ist der Vergleichsmaßstab.

**Wirkungen:**
- ✚ Die Zeitaufschreibung liefert die Baseline, ohne die die CFO keinen Dauerbetrieb empfiehlt. Das hilft allen Strategien. [belegt: CFO 1C 1.3, CFO 2B 1.2]
- ✖ **Mehr Personalkosten.** GF und CFO nennen Personalkosten als Ursache dafür, dass die Rendite von gut 14 auf rund 11 % gefallen ist (A6 → W2). [belegt: GF 1B 1.6a, CFO 2B 1.5]
- ✖ Die laufenden Kosten von 17,5–46,9 T€ sprengen an der Obergrenze den Dauerbetriebsrahmen von 20–30 T€ (CFO 2B 1.4). [abgeleitet]
- ✖ Eine PL-Stelle zu besetzen dauert 6+ Monate. [belegt: GF 1B 1.4a] Für Assistenzen gibt es keine Angabe. [Annahme]
- ✖ Die Assistenz braucht Anleitung durch PL und Blanco. Das erhöht A3 am Anfang. [Annahme]
- ✖ Abschreibfehler bleiben möglich (B3a), weil weiter von Hand übertragen wird. [abgeleitet: BL 1A 1.4]
- ✚ Kein Datenschutz- und KI-Risiko, keine Lizenz, keine Akzeptanzfrage bei KI-skeptischen PL. [abgeleitet: GF 1B 1.7b]
- ✚ Passt zum Wachstumsziel von 22–25 Personen (GF 1B 1.5a). [abgeleitet]
- ✖ Die Messung ist bis zum 16.12. nicht fertig (4 Wochen ab frühestens 25.11.). [abgeleitet: CFO 1C 1.3]

**Stärkste Gegenposition:** S4 ist kein Agenten-Projekt und damit am Auftrag vorbei. Es erhöht genau die Kostenart, die die Rendite drückt. Dagegen spricht: Wenn eine Assistenz für 40–51 €/h dieselbe Regelarbeit macht, muss jeder Agent billiger sein. Sonst ist er nicht begründbar.

## 3. Engpässe für alle Strategien

- **Keine Baseline.** Es gibt keine Minuten je Tätigkeit (C1). Die Hürde „≥ 30 % inklusive Prüfzeit“ ist bis zum 16.12. nicht messbar, nur demonstrierbar. [belegt: CFO 2B 1.2, CFO 1A 1.4]
- **Ein internes Projekt zur Zeit.** Kombinationen laufen nacheinander, nicht parallel. [belegt: GF 1B 1.6a]
- **Freie Stunden müssen in Aufträge gehen.** Sonst gilt nur die Kostensicht von 60 €/h. Mit 60 €/h verfehlt S1 bei 30 % und N = 250 den Payback deutlich: 16,9–57,4 Monate (E: 600 h × 60 € = 36.000 € minus 20–30 T€). Ob Ablehnungen wirklich an der Kapazität liegen, ist offen. [belegt: CFO 1A 1.4; Netz-Lücke #1]
- **Freigabe-Engpass Blanco.** Jede KI-Strategie verlagert Arbeit vom Schreiben zum Prüfen. Fällt Blanco aus, staut sich alles (A3). [belegt: BL 2B 1.4, GF 2B 1.3]
- **Der Engpass wandert.** Nach dem Büro kommen Außendienst, Labor, SBB und Entsorger. Diese sind nicht gestaltbar ([[Kernaufgabe]]). [abgeleitet: BL 1B 1.1b/c]
- **Akzeptanz.** Ohne die erfahrenen PL scheitert jede Strategie. [belegt: GF 2B 1.4b, GF 1B 1.7b]
- **Datenschutz und Ablage.** Unklar ist, ob die Berichte auf dem Server oder in M365 liegen (#7). Die Klauseln öffentlicher AG sind offen (L2). [belegt: CFO 1A 1.3, CFO 2B 1.3a/b, GF 2B 1.4b]
- **Kein IT-Personal.** Selbst gehostete Werkzeuge (z. B. n8n Community, Herstellerangabe) brauchen Betrieb, den es nicht gibt. [belegt: GF 1A 1.3; Impuls 2]
- **Pilotdauer** 3 oder 6 Monate (#2) und interne Zeit 1–3 Tage pro Woche (#6). Beides ändert I und damit jeden Payback. [belegt: GF 2B 1.4a, CFO 1A 1.1]
- **Das Pflichtziel steht auf einer Schätzung.** 40–50 % Bürozeit sind nicht gemessen. Ist der Anteil kleiner, schrumpft das Viertel in Stunden, aber auch das Volumen jeder Strategie. [belegt: GF 1C 1.1, Problemnetz W1]

## 4. Offene Fragen

| An | Frage | Wofür |
|---|---|---|
| GF | Wie viele Anfragen der letzten 3 Monate scheiterten **nur** an der Kapazität? | Kapazitätswert 68–76 €/h oder nur 60 €/h (alle Strategien) |
| GF | Ist das Viertel als Stundenziel gemeint oder als Richtung? Würde er 51,25 % mit S1 bei ≥ 359 Berichten als erfüllt ansehen? | Pflichtziel |
| GF | Wäre eine zusätzliche Assistenz (0,25–0,5 Stelle) denkbar, oder ist Personalaufbau wegen der Rendite ausgeschlossen? | S4 als Maßstab |
| GF | Welches Projekt zuerst, wenn nur eins zur Zeit läuft? | Reihenfolge S1 → S2 |
| CFO | Anzahl Standardberichte 2025 (= **1B R2 3.1**) | S1 und das Pflichtziel |
| CFO | Anteil der Berichte mit Klauseln zur Drittverarbeitung (= **1B R2 3.3**) | S1, Faktor a |
| CFO | Ist 39,5 €/h als Vollkosten einer Assistenzstunde richtig? | S4 |
| CFO | Wie viel PL-Zeit steckt in einem Standardangebot aus dem Rahmenvertrag? | S3 (heute A-neu S3-1) |
| CFO | Startet die Zeitaufschreibung vor dem Pilot? | Baseline für alle |
| BL | Prüfzeit je Standardbericht (= **1B R3 3.1**) | S1: 30 % oder 51,25 % |
| BL | Klärfälle je 10 Berichte (= **1B R3 3.5**) | Größe des Agent-Anteils in S1 |
| BL | Anteil der Proben bei CSV-fähigen Laboren, Zahl der Labore (= **1B R3 3.3, 3.4**) | S1 Schritt 1, S4 Schritt 2 |
| BL | Wie teilt sich der Arbeitstag je Bericht auf: Werte übertragen, Grenzwertvergleich, Text? (DF3) | S1 Schritte 1–3 (heute A-neu S1-1) |
| BL | Wie oft werden unbekannte Entsorger angefragt? (DF24) | Agent-Anteil S2 |
| BL | Zeit je Begleitschein und Größe von B3b (DF8, Netz-Lücke #7) | S2 Schritte 3–4 |
| BL | Könnte eine geschulte Assistenz Laborwerte und Tabellen zuverlässig übertragen? | S4 Schritt 3 |

## 5. Was von Runde 3 abhängt

| Bewertung | Hängt an | Wenn die Antwort … |
|---|---|---|
| S1 erreicht ≥ 30 % | **1B R3 3.1** (Prüfzeit) | … > 3,2 h: S1 fällt unter 30 % und reißt die CFO-Hürde |
| S1 erreicht ≥ 400 h und Payback ≤ 12 | **1B R2 3.1** (Berichte), **1B R2 3.3** (Klauseln) | … unter 167 nutzbaren Berichten: keine 400 h. Für Payback ≤ 12 bei 30 %: mindestens 233 (Fall B) bzw. 360 (Fall A) nutzbare Berichte |
| Pflichtziel mit S1 bei 51,25 % | **1B R2 3.1**, **1B R3 3.1** | … ≥ 359 Berichte und Prüfung ≤ 1,5 h: Untergrenze des Viertels erreicht |
| Agent-Anteil in S1 bringt Stunden | **1B R3 3.5** (Klärfälle), **1B R3 3.2** (Korrekturen) | … selten: S1 ist faktisch ein Workflow |
| Aufwand für das Lesen der Laborwerte | **1B R3 3.3, 3.4** | … wenig CSV und viele Labore: Schritt 1 wird teurer und fehleranfälliger |
| Payback-Basis netto oder brutto | **1B R2 3.5** | … brutto: alle Paybacks verlängern sich um die Pilotmonate |
| Interne Pilotkosten (I) | **1B 3.2** (Tage pro Woche), **1B 3.1** (Dauer) | … 3 Tage pro Woche und 6 Monate: Fall A gilt |
| Ablageort, also Datenzugang | **1B R2 3.2** (#7) | … Server statt M365: höherer Integrationsaufwand |
| Wer betreibt die IT im Dauerbetrieb | **1B 3.4**, **1B 3.5** | … niemand: nur Cloud-Werkzeuge möglich (Lizenzdeckel 1.000 €/Monat) |
| S2 und S3 | nicht in Runde 3 gefragt (DF24, DF8, DF10, Netz-Lücke #7) | bleiben Annahmen und müssen im PoC oder in der Zeitaufschreibung erhoben werden |

## Neue Annahmen (A-neu)

| ID | Annahme | Wirkung |
|---|---|---|
| X-1 | Der Planwert 51,25 % (Berichte) wird auf Abfall- und Angebotsprozesse übertragen | S2, S3: 51,25 %-Spalte ohne Beleg |
| X-2 | Laufende Kosten (Block 20–30 T€) werden nach geschätztem Nutzen auf die Schritte verteilt | nur Darstellung, ändert keinen Payback |
| S1-1 | 8 h je Bericht = 2,0 Werte + 1,5 Vergleich + 2,1 Text + 0,5 Klärung + 1,9 Bewertung | Verteilung auf die Schritte; die Summe 5,6 h Regelarbeit ist belegt |
| S1-2 | 10 T€ extern = 4,0 / 1,5 / 2,5 / 2,0 T€ je Schritt | nur Verteilung |
| S2-1 | 10 T€ extern = 4,0 / 2,0 / 2,5 / 1,5 T€ je Schritt | nur Verteilung |
| S3-1 | PL-Zeit je Angebot 0,5–2 h | trägt das ganze Volumen von S3 |
| S3-2 | Einordnen einer Anfrage 0,25 h | S3 Schritt 1 |
| S3-3 | 20–50 Privataufträge pro Jahr | S3 Schritt 3 (nicht in der Summe) |
| S3-4 | 10 T€ extern = 3 / 5 / 2 T€ je Schritt | nur Verteilung |
| S4-1 | Zeitaufschreibung 15 min pro Tag und Person | Kosten S4 Schritt 1 |
| S4-2 | Assistenz braucht das 1,0- bis 1,3-Fache der PL-Zeit | Assistenzkosten S4 |
| S4-3 | Einstellung und Einarbeitung 3–5 T€ | einmalige Kosten S4 |
