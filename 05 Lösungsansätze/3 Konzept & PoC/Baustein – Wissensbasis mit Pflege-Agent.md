---
typ: baustein
tags: [baustein, dynamisch, konzept, wissensbasis, eb2, stufe-1a, pflege-agent, entwurf]
besitzer: Elouan
stand: 2026-11-28
status: entwurf, Codex R1 🟡 → R2 🟡, Rest dokumentiert (keine 3. Runde)
herkunft: "[[Arbeitsplatz Elouan]], übernommen 28.11.2026"
einordnung: "Ausarbeitung von EB2 (Entscheidungslog #10) und Stufe 1a im Konzept B2 (#12). PoC bleibt K1. Übernahme: #20."
---

# Baustein – Wissensbasis mit Pflege-Agent

Herkunft: [[Arbeitsplatz Elouan]] · Problem: [[Idee – Wissensbasis aus Outlook]]

> [!abstract] Dynamischer Baustein
> Dieser Baustein ist **kein fertiges Einzelprojekt**. Er kann in andere Workflows eingebunden werden, zum Beispiel in den Bericht-Agenten K1 oder in die Entsorgeranfragen (EB3), und er darf verändert werden: Abläufe, Werkzeuge, Felder und Regeln sind anpassbar. Fest sind nur die Grundsätze: Original und Interpretation getrennt, Ampel mit Quelle, Interpretation nur auf Originalen, Vorschriften und bestätigten Einträgen, Grenzfälle immer an einen Menschen. Wer ihn einbindet oder ändert, trägt das unten unter „Einbindungen und Änderungen“ ein.

> [!warning] Entwurf aus dem Grill-Gespräch vom 28.11.2026
> Vom Arbeitsplatz Elouan ins Projekt übernommen am 28.11.2026. **Nicht vom Prüfer gelesen**, gilt deshalb noch nicht als geprüftes Teamergebnis. Simulierte Aussagen gibt es hier keine. Was nicht belegt ist, steht als *Annahme* oder *offen* da.

## Einordnung
- Arbeitet **EB2 Vorschriften- und Wissensrecherche** aus ([[Entscheidungslog]] #10) und ist **Stufe 1a** im [[Konzept B2 – Bürozeit der PL senken]] (#12).
- **Der PoC bleibt K1** (Bericht). Diese Wissensbasis ist ein Baustein für den Bericht und den Dauerbetrieb, nicht der PoC.
- **Neu gegenüber #12:** EB2 bekommt einen agentischen Kern, den Pflege-Agenten. Er kann den „KI-Paten“ aus #9 bei der **Übertragung** von Korrekturen ersetzen. Fachliche Verantwortung und Betriebsverantwortung bleiben bei Menschen.

## Ziel
Blanco und der Abfall-Kollege werden seltener unterbrochen. Die PL bekommen schnell eine fundierte Antwort. Ist sich das System nicht sicher, sagt es das.
- Rückfragen: ~10 am Tag an Blanco (BL 1B 1.7b), „meistens bei mir oder beim erfahrenen Abfall-Kollegen“ (Volltext BL It. 1 Z. 298)
- Prüfkriterien nur „im Kopf und als halb gepflegte Word-Datei“ (Volltext BL It. 1 Z. 465)

## Aufbau: zwei Schichten
| Schicht | Inhalt | Quelle | Pflege |
|---|---|---|---|
| **Regeln** | Vorschriften, Grenzwerte, Merkblätter | TRGS, LAGA-Mitteilungen, Vollzugshinweise der Senatsverwaltung, Merkblätter der SBB (Volltext BL It. 1 Z. 303) | wöchentliche Prüfung auf Änderungen |
| **Erfahrung** | Prüfkriterien, Einstufungen, Absprachen, Altgutachten | Mails, freigegebene Berichte, Blancos Korrekturen | Pflege-Agent, ausdrückliche Bestätigung durch Blanco oder einen benannten erfahrenen Kollegen |

Die Regeln-Schicht wird zuerst aufgebaut, weil der Agent gegen sie prüft.

## Wie Wissen hineinkommt
1. **Grundstock:** Mails aus Outlook, gefiltert **vor** der KI mit festen Regeln:
   - nur Mails von Blanco und dem Abfall-Kollegen an PL, mit Projektnummer im Betreff
   - nur Projekte, die vorher **ausdrücklich freigegeben** sind (Liste), ohne Bundesobjekte, ohne Personalthemen
   - **zitierte Mailketten und Anhänge** werden mitgeprüft; im Grundstock werden Anhänge nicht eingelesen
   - **unklare Zuordnung → Stopp.** Die Mail geht nicht an die KI, sondern auf eine Liste für einen Menschen
   - Der Filter gilt für **alle Eingänge**, nicht nur für Mails (auch Berichte, Korrekturen, Fragen).
   - Absender und Projektnummer allein schließen vertrauliche Inhalte nicht sicher aus. Deshalb die Freigabeliste und der Stopp.

   Das CRM bringt wenig („kaum gepflegt“, S25).
2. **Laufend, ohne zusätzliche Felder:**
   - freigegebene Berichte
   - **Blancos Korrekturen, schriftlich in Word** (Kommentare oder Änderungsverfolgung). Blanco wünscht, dass ein Agent „aus Korrekturen lernt“ (BL 1A 1.5). **Ob er heute schriftlich korrigiert, ist offen** (Frage 1). Korrigiert er bisher mündlich, kostet die schriftliche Korrektur ihn zusätzlich Zeit.
   - jede Frage, die die Wissensbasis nicht beantworten konnte, samt Blancos Antwort
3. **Keine zusätzlichen Felder** in bauAV oder anderswo. Das System liest, was ohnehin entsteht.

## Kennzeichnung (Ampel)
Alle Einträge werden angezeigt, jeder mit Quelle, Datum und Status:
- **grün:** **ausdrücklich bestätigt** von Blanco oder einem benannten erfahrenen Kollegen (das Vier-Augen-Prinzip kennt beide, Volltext BL It. 1 Z. 465). Bestätigt wird der **konkrete Eintrag samt Geltungsbereich**, nicht nur der Bericht.
- **gelb:** vom Agenten gegen die aktuelle Vorschrift geprüft. Das heißt nicht „richtig“.
- **grau:** Erfahrungswissen, ungeprüft. Wird angezeigt, weil Erfahrungswissen wichtig und nicht automatisch falsch ist.
- **Zusatzvermerk „in Freigabe nicht beanstandet“:** Wurde ein Eintrag in einem Bericht genutzt und an dieser Stelle nicht korrigiert, zählt das als **Hinweis, nicht als Bestätigung**. Eine Berichtsfreigabe prüft den Bericht, nicht die Allgemeingültigkeit des Eintrags und nicht die KI-Interpretation. Der Vermerk hebt den Eintrag in der Prüfliste nach oben, macht ihn aber nicht grün. Nur grüne Einträge dürfen Interpretationen tragen.

Die Verantwortung bleibt bei dem Menschen, der freigibt und unterschreibt (GF 1A 1.2).

## Nutzung
- Die Frage geht zuerst an die Wissensbasis, über Teams oder Outlook, auch auf der Baustelle („Teams und Outlook auf allen Geräten“, Volltext BL It. 1 Z. 521).
- Gibt es keine Antwort, geht die Frage automatisch an Blanco. Seine Antwort fließt zurück.
- **Blanco spielt mit:** Bei direkten Fragen verweist er auf die Wissensbasis bzw. antwortet über sie. Manche wollen die Antwort lieber von der Person. Das bleibt erlaubt, die Antwort muss aber festgehalten werden.

## Agent oder Workflow
| Teil | Einordnung |
|---|---|
| Suche und Antwort mit Quelle und Ampel | Workflow (RAG) |
| Weiterleitung an Blanco bei fehlender Antwort | Workflow |
| Wöchentliche Prüfung der amtlichen Quellen | Workflow |
| **Bei einer Änderung: Welche Einträge betrifft sie, was folgt daraus?** | **Agent** |
| **Mails, Berichte und Korrekturen lesen: Ist das wiederverwendbares Wissen, gibt es den Eintrag schon, widerspricht er einem anderen?** | **Agent** |

**Der Kern ist die Pflege, nicht die Antwort.** Daran hängt, ob die Antworten stimmen. CRM und Checkliste werden kaum bzw. nur halb gepflegt (S25, Volltext BL It. 1 Z. 465). Dass Zeitmangel (W1) die Ursache ist, ist abgeleitet.

**Was den Pflege-Agenten agentisch macht** (Vorschlag, noch nicht gezeigt):
- **Ziel:** aus einer neuen Quelle richtige, richtig gekennzeichnete Einträge machen, ohne bestehende zu beschädigen.
- **Werkzeuge, frei gewählt:** Einträge suchen, Quelle und Vorschrift nachlesen, verwandte Einträge über ihre IDs öffnen, Widerspruch markieren, Prüfauftrag anlegen.
- **Ergebnisprüfung:** Steht der Originalteil wörtlich in der Quelle? Hat jede Interpretation eine nachvollziehbare Herleitung, und stützt sie sich nur auf Originale, Vorschriften oder grüne Einträge?
- **Nachsuche:** Bei Widerspruch oder unklarem Geltungsbereich sucht er weiter, bevor er schreibt.
- **Abbruch:** Nach einer festen Zahl Schritte oder bei Unsicherheit schreibt er nichts und legt einen Prüfauftrag an.

Dass das mehr bringt als feste Schritte mit KI-Aufrufen, ist **nicht belegt**. Es muss sich im Vergleich zeigen: fester Workflow gegen Pflege-Agent, an denselben Fällen. Seit #19 ist ein Workflow zulässig; Agentik ist kein Selbstzweck.

Ob ein neuer Grenzwert eine Einstufung ändert, ist eine fachliche Bewertung. Die bleibt bei Blanco (Leitplanken, Abschnitt 1).

## Leitplanken
| Leitplanke | Umsetzung | Stand |
|---|---|---|
| Server in der EU, AV-Vertrag, kein Training (CFO 2B 1.3b) | Modell: AWS Bedrock mit `eu.`-Profil, nicht Claude Team. **Der gesamte Datenweg** (Speicher, Runner, Protokolle, Sicherung, Rechte) muss ebenso festgelegt sein; das EU-Profil deckt nur das Modell | [[Claude Team – AVV und Datenstandort]], ungeprüft · Datenweg **offen** |
| Personalthemen tabu (CFO 2B 1.3b), Bundesobjekte raus (BL 2B 1.5) | fester Filter vor der KI für alle Eingänge, Freigabeliste der Projekte, Stopp bei unklarer Zuordnung | Projektnummer im Betreff: **offen**; Wirksamkeit des Filters nicht nachgewiesen |
| Keine Eingriffe in bauAV (GF 2B 1.4a) | nur Microsoft 365; bauAV höchstens später, Weg **ungeklärt** (ein CSV/Excel-Export ist nur für das gleichnamige Handwerksprodukt genannt, für die Case-bauAV unbelegt) | [[bauAV – Schnittstellen für KI]] |
| Fehlerquote darf nicht steigen (CFO 2B 1.5) | Ampel, Regeln-Schicht zuerst, grün nur nach ausdrücklicher Bestätigung | Messung offen |
| Lizenzen ≤ 1.000 €/Monat (CFO 1C 1.1) | Kosten pro Lauf | **offen** (Mengen fehlen) |

## Schnittstellen (für die Einbindung in andere Workflows)
| Richtung | Was | Beispiel |
|---|---|---|
| **Eingang** | neue Quelle (Mail, Bericht, Korrektur, Antwort von Blanco) | Bericht-Agent K1 legt den freigegebenen Bericht ab |
| **Eingang** | Frage mit Kontext (Projekt, Material, Thema) | PL im Teams-Bot; K1 fragt nach Prüfkriterien für ein Material |
| **Ausgang** | Antwort: Zitat aus dem Original, markierte Interpretation, Ampel, Link zur Quelle | K1 übernimmt den Grenzwert mit Quelle in den Entwurf |
| **Ausgang** | Prüfauftrag an einen Menschen (`offen/`) | Grenzfall oder nichts gefunden → Blanco |
| **Rückmeldung** | Eintrags-ID, Version, genutzte Passage, Korrektur ja/nein, Prüfer | K1 meldet nach der Freigabe zurück → Vermerk „nicht beanstandet“ oder Prüfauftrag (nie automatisch grün) |

## Ablauf auf einen Blick
```mermaid
flowchart TD
  Q1[Mails, Filter vor der KI] --> PA
  Q2[Berichte, freigegeben] --> PA
  Q3[Korrekturen Blanco, Word] --> PA
  Q4[Vorschriften TRGS, LAGA, SBB] --> RP
  PA[Pflege-Agent: Wissen erkennen, prüfen]:::agent --> WB
  RP[Regel-Prüfung: wöchentlich, Folgen abschätzen]:::agent --> WB
  WB[(Wissensbasis: Original + Interpretation, Ampel, Quelle)] --> PL
  WB --> BL
  PL[PL oder anderer Workflow fragt]:::wf -->|Grenzfall, nur grau auf Wunsch, nichts gefunden| BL
  BL[Blanco: Grenzfälle, bestätigt ausdrücklich, max. 10 pro Woche]:::mensch -->|Antworten und Korrekturen werden neue Quellen| PA
  classDef agent fill:#EEEDFE,stroke:#534AB7,color:#3C3489
  classDef wf fill:#E1F5EE,stroke:#0F6E56,color:#085041
  classDef mensch fill:#FAECE7,stroke:#993C1D,color:#712B13
```
Lila = Agent · grün = Workflow · orange = Mensch

## Arbeitsabläufe und Werkzeuge (Grill-Gespräch 28.11.2026)
Im PoC ist jedes Werkzeug erlaubt, auch außerhalb der Vorgaben (siehe Haltung unten). Gewählt wird je Ablauf das beste Werkzeug, am Ende muss es auf eine Plattform passen (#9).

### Speicher
- **PoC: Git-Repo mit Markdown-Dateien. Zielprodukt: Postgres mit Vektorsuche (pgvector).** Der Aufbau eines Eintrags ist in beiden gleich.
- Der Speicher ist **für die KI gebaut** (sie schreibt, bearbeitet und liest ihn), menschliche Lesbarkeit ist zweitrangig.
- Verworfen: fertige Wissenssuche (Copilot Studio, Langdock). Sie löst die Suche, aber nicht die Pflege. Verworfen fürs Zielprodukt: lokale Vaults (zentraler Zugriff von der Baustelle nur mit Zusatzaufwand, Kopie auf jedem Gerät).
- Gleicher Eintragsaufbau heißt **nicht**, dass Postgres gleichwertig ist: Suche, Rechte, Versionen, gleichzeitige Änderungen, Sicherung und Wiederherstellung brauchen eigene Prüfungen. Bei approximativen pgvector-Indizes können Filter die Treffermenge verkleinern (laut Codex-Review, pgvector-Doku, Stufe C, nicht selbst geprüft).
- Ordner: `quellen/` (ganzer Originaltext, unverändert) · `eintraege/` (eine Datei je Eintrag) · `offen/` (Fragen und Prüfaufträge für Blanco)

### Aufbau eines Eintrags
- Teil **Original:** wörtlicher Ausschnitt aus der Quelle, mit Link
- Teil **Interpretation (KI):** klar markiert, mit Begründung und den Einträgen, auf die sie sich stützt
- YAML, Pflichtfelder: **feste ID**, Version, Art (Regel/Erfahrung), Quelle, Vorschrift, Status, zuletzt geprüft, stützt sich auf (IDs), widerspricht (IDs), **gültig ab / bis**, **Region** (z. B. Berlin), **Material / Bauteil**, **Projektbindung** (nur Projekt X oder allgemein), **ersetzt** (ID der älteren Fassung)
- **Projektbindung schützt vor Verallgemeinerung:** Eine Absprache aus einem Projekt wird nur dann allgemein, wenn Blanco das ausdrücklich bestätigt.
- **Eine Interpretation stützt sich nur auf Originale, Vorschriften und grüne Einträge** (bestätigt von Blanco oder einem benannten erfahrenen Kollegen), nie auf ungeprüfte Interpretationen. Sonst entstehen Fehlerketten.

### Testsatz für den PoC
- Echte Daten von Schadinsky haben wir nicht. **20–30 erfundene Quellen**, angelehnt an Fälle aus den Interviews, schwierige Fälle eingebaut (veralteter Grenzwert, Widerspruch, projektgebundener Hinweis, Dublette, Bundesobjekt für den Filter).
- **Quellen sind noch keine Prüffälle.** Zu jeder Quelle wird vorher das **Soll-Ergebnis** festgelegt: welche Einträge entstehen, mit welchem Status, Geltungsbereich und Widerspruch. Dazu Soll-Antworten für Testfragen und Schwellen (z. B. kein unbegründet grüner Eintrag).
- **Ein Teil bleibt zurückgehalten** und wird erst nach dem Bau verwendet, damit der Agent nicht auf bekannte Fälle zugeschnitten wird.
- **Mindestens 5 Korrekturen als echte Word-Dateien** mit Kommentaren und Änderungsverfolgung. Die Quell-DOCX bleiben erhalten.
- Ein Agent erzeugt den Satz, Elouan prüft ihn, festgelegt **vor** dem Bau (wie #15).
- Die Regeln-Schicht ist echt (öffentliche Vorschriften).
- **Übertragbarkeit:** dieselben 5–10 Fälle laufen einmal auf dem Zielprodukt (#14).

### Die fünf Abläufe
| # | Ablauf | PoC | Zielprodukt | Agent? |
|---|---|---|---|---|
| 1 | **Grundstock:** Quellen filtern und einlesen | Test-Mails liegen als Markdown vor, keine Outlook-Anbindung nötig | Microsoft Graph / Power Automate / n8n, Regelfilter vor der KI | Filter: Workflow · Wissen erkennen: Agent |
| 2 | **Pflege** aus Berichten und Korrekturen | Pandoc `--track-changes=all` (primär, hält Einfügungen, Löschungen, Kommentare fest), python-docx/docx2python ergänzend; Claude als Agent, jede Änderung als Commit | gleich, Speicher Postgres | **Agent** (zu zeigen) |
| 3 | **Frage und Antwort** | Chat mit Claude über das Repo, Volltextsuche (ripgrep); Suchqualität mit vorher unbekannten Fragen prüfen | Teams-Bot, pgvector | Workflow (RAG) |
| 4 | **Regel-Prüfung**, wöchentlich | GitHub Actions (Cron), Prüfsumme und Textvergleich; Änderung simuliert mit alter und neuer Fassung eines Merkblatts; **Ausfall sichtbar, Wiederholung eingebaut** (geplante Läufe können sich verzögern oder ausfallen) | n8n-Zeitplan oder Cron, gleiche Ausfallregel | Erkennen: Workflow · Folgen abschätzen: **Agent** (zu zeigen) |
| 5 | **Bestätigung** durch Blanco | wöchentliche Seite „Zur Prüfung“ | Teams-Karte: bestätigen / korrigieren / verwerfen | Workflow |

### Grenzen der Werkzeugkette (aus Codex-Review, nicht selbst geprüft)
- Pandoc liefert Markierungen, aber **keine fertige Lernkorrektur**. Die Zuordnung „diese Änderung betrifft Eintrag X“ muss eigener Code leisten. Der Word-Test muss den Bezug zur Textstelle abdecken.
- python-docx: Die normale Absatzliste lässt Absätze innerhalb von Änderungsmarkierungen aus; Kommentarantworten und Erledigt-Status sind nicht vollständig unterstützt (python-docx-Doku laut Codex, Stufe C).

### Regeln in den Abläufen
- **Rückmeldung aus dem Bericht:** K1 meldet je genutztem Eintrag ID, Version, Passage, Korrektur ja/nein und Prüfer. Korrigiert der Prüfer diese Stelle → Prüfauftrag. Keine Korrektur → nur Vermerk „in Freigabe nicht beanstandet“, **nicht grün**.
- **Weiterleitung:** Nichts gefunden → an Blanco. Nur graue Einträge → Antwort mit grauem Eintrag, **der PL entscheidet** („Reicht mir“ / „An Blanco weiterleiten“). **Einstufungen und Grenzfälle gehen immer an Blanco** (Leitplanken, Abschnitt 1).
- **Geänderte Vorschrift:** Betroffene Einträge bekommen sofort „Vorschrift geändert – prüfen“, jede Antwort damit zeigt eine Warnung. Gelöscht wird nichts. **Auch Einträge, die sich auf betroffene Einträge stützen**, werden über die IDs mitmarkiert. Weil die Prüfung wöchentlich läuft, kann eine Änderung bis zu einer Woche unbemerkt bleiben; das steht in jeder Antwort mit Regelbezug („Vorschriften geprüft am …“). Ist ein Lauf ausgefallen, zeigt die Antwort das.
- **Prüfzeit Blanco:** höchstens 10 Einträge pro Woche. Bei *Annahme* 1–2 min je Eintrag sind das 10 × 1–2 min × 46 Wochen = **7,7–15,3 h im Jahr** (errechnet). Ob eine fachliche Prüfung so schnell geht, ist **unbelegt**; bei 5 min je Eintrag wären es rund 38 h. Reihenfolge: erst „Vorschrift geändert“, dann Einträge mit Vermerk „nicht beanstandet“, dann die meistgenutzten grauen. Selten Gefragtes darf grau bleiben.

## Haltung zu Werkzeugen (Elouan, 28.11.2026)
> [!note] Position Elouan
> Es gibt Werkzeug-Vorgaben des Teams (#9: n8n Cloud + Mistral) und Vorgaben von Schadinsky (EU-Server, GF 1A 1.3, CFO 2B 1.3b). **Sie schließen andere Werkzeuge nicht aus.** Im PoC dürfen auch Ansätze erarbeitet werden, die nicht in den Vorgaben stehen, auch solche, die gegen Aussagen des GF laufen, z. B. Server in den USA. Stimmen PoC und Kosten-Nutzen-Rechnung, kann man den GF und andere überzeugen.

**Einordnung durch den Projektmanager:**
- **Gedeckt:** Andere Werkzeuge als die Team-Vorgabe sind jederzeit erlaubt. Entwicklung und Test mit erfundenen Daten dürfen auf jedem Werkzeug laufen, auch mit Servern in den USA ([[Entscheidungslog]] #14).
- **Nicht gedeckt:** echte Vorgänge auf Servern außerhalb der EU, auch anonymisiert (#14, GF 2B 1.4a, CFO 2B 1.5).
- **Gegen die Position spricht:**
  1. Die EU-Regel ist nicht nur Ernies Vorliebe. Sie soll „auch gegenüber unseren öffentlichen Auftraggebern vertretbar“ sein (Volltext GF It. 1 Z. 49), und deren Verträge zur Drittverarbeitung sind zu prüfen (GF 2B 1.4b). Eine gute Kosten-Nutzen-Rechnung ändert keinen Vertrag mit einem Dritten.
  2. Für Claude gibt es eine EU-Variante (Bedrock, `eu.`-Profil). Ein Vorteil der US-Server ist nicht benannt.
- **Wenn eine Abweichung vorgeschlagen wird,** dann nur als bewusste Abweichung mit benanntem Vorteil, mit gerechneter EU-Alternative daneben und mit Prüfung der Auftraggeber-Verträge.

## Nutzen
| Posten | Stunden pro Jahr | Stand |
|---|---|---|
| Rückfragen an Blanco, beide Seiten, **heutiger Aufwand** | 383–767 h | errechnet mit Annahme 5–10 min (Ann.7, [[Problemkosten]]). Das ist Aufwand, keine Ersparnis |
| davon Ersparnis bei 30 % | 115–230 h brutto (Blancos Seite 58–115 h) | errechnet |
| minus Prüfzeit Blanco | − 7,7–15,3 h (bei 5 min/Eintrag − 38 h) | errechnet aus Annahme |
| **netto, vorläufig** | **rund 100–222 h** | Eskalationen, Nacharbeit, Festhalten direkter Antworten und Regeländerungen noch nicht abgezogen |
| Wiedereinstieg nach einer Unterbrechung | nicht beziffert | Recherche offen |
| Vorschriften-Recherche aller PL („Schnitzeljagd“, GF 1C 1.2) | nicht beziffert | Frage an GF/BL |
| Wartezeit der PL | keine Arbeitszeit, nicht gezählt | abgeleitet, Gegenerklärung Aufgabenwechsel |

**Allein erreicht das Konzept die 400 h nicht.** Darum ist es ein Baustein und kein PoC. Die 400-h-Hürde gilt nach #10 für den Dauerbetrieb des gewählten Szenarios und verbietet diesen Baustein nicht.

**Für Kosten pro Lauf fehlen:** Modell und EU-Preis, Ein- und Ausgabetokens, Werkzeugaufrufe, Wiederholungen, Suchumfang. **Für Monatskosten:** Mengen, Hosting, Datenbank, Überwachung, Betreuung. Alles muss ins gemeinsame Kostendach passen (Pilot extern ≤ 10 T€, Lizenzen/API ≤ 1.000 €/Monat, Programmziel ≤ 600 €/Monat nach #9). Nutzen und Kosten von K1 und Wissensbasis werden ohne Doppelzählung ausgewiesen. Payback ist noch nicht prüfbar.

## Abgleich mit den Prüffragen (Projektmanager, 28.11.2026)
| # | Prüffrage | Stand |
|---|---|---|
| 1 | Auftragsschritt | erfüllt: EB2 (Schritt 1) und Eckpunkte Dauerbetrieb (Schritt 4) |
| 2 | Agent statt Workflow | **beschrieben, nicht gezeigt** für Pflege und Folgenabschätzung; Suche und Antwort sind Workflow. Seit #19 ist ein Workflow zulässig (mündliche Vorgabe des Dozenten). Nachweis über Vergleich Workflow gegen Agent |
| 3 | Leitplanken | teilweise: Filter vor der KI, Grenzfälle beim Menschen. EU nur für das Modell (Bedrock) geklärt, übriger Datenweg offen; Haltung zu Werkzeugen siehe oben |
| 4 | CFO-Kriterien | **nicht erfüllt** allein (115–230 h). Deshalb Baustein, kein PoC |
| 5 | Belege | **teilweise:** Volltextstellen von Codex geprüft (stimmen), drei Überdehnungen korrigiert; tragende Betriebsannahmen (Prüfzeit, schriftliche Korrektur, Filterwirkung) unbelegt; Recherche-Notizen ungeprüft |
| 6 | Widersprüche | offen: Ablage auf Server oder SharePoint (CFO Z. 50 gegen Z. 153) |
| 7 | Zeitplan | PoC bleibt K1. Ein Test dieses Bausteins ist im Team **nicht eingeplant**. Vorschlag (Codex): enger Durchlauf bis 16.12., Rest als ungetestet kennzeichnen. Entscheidung beim Team |

## Was ein Test mindestens messen muss (Vorschlag aus Codex-Review)
1. **Wissensqualität:** richtige Aussagen, Quellen und Geltungsbereiche an vorab festgelegten Fällen (Widerspruch, Dublette, Projektwissen). Kein unbegründet grüner Eintrag.
2. **Rückkanal:** mindestens fünf Word-Fälle durch K1 verfolgen. Richtiger Eintrag und richtige Version werden aktualisiert, andere nicht beschädigt.
3. **Regeländerung:** betroffene und unbetroffene Einträge korrekt unterscheiden, einschließlich abhängiger Einträge. Warnung, erneute Prüfung und Ausfall der Quellenprüfung testen.
4. **Mehrwert und Aufwand:** fester Workflow gegen Pflege-Agent. Prüfminuten, Nacharbeit, Eskalationen, Rückstau, Kosten je abgeschlossenem Lauf.
5. **Übertragbarkeit:** dieselben 5–10 Fälle auf dem Zielprodukt (#14). Synthetische Ergebnisse klar begrenzen. Baseline und Nachweis von ≥ 30 %, ≥ 400 PL-h und Payback gehören in den Pilot.

## Gegenposition (Codex-Review 28.11.2026)
Schadinsky braucht zunächst eine kleine, fachlich gepflegte Sammlung aus Regeln und Prüfkriterien. Dafür reichen eine feste Suche und ein klarer Rückfrageweg. Der Pflege-Agent schafft zusätzliche Prüfaufträge bei genau der Person, die schon der Engpass ist. Seit #19 muss das Team keine Agentik erzwingen. **Der Agent lohnt sich erst, wenn er gegenüber dem einfachen Ablauf nachweislich mehr brauchbares Wissen liefert und insgesamt weniger Prüfzeit verursacht.** → Test Punkt 4.

## Offene Punkte nach Codex R2 (vom Projektmanager entschieden, 28.11.2026)
R2 urteilt 🟡: zentrale Fehlannahmen behoben, alle Mängel „teilweise“. Zwei neue Fehler (Prüferregel, Wörtlichkeit der Interpretation) und die bauAV-Exportstelle sind korrigiert. Der Rest lässt sich auf dem Papier nicht schließen, nur durch einen Test oder durch das Team:
- **Nachweis fehlt** (nur im Test): funktionierender Rückkanal Word → Eintrag, Agentik im Vergleich zum festen Workflow, Absicherung übersehener Abhängigkeiten
- **Noch zu klären:** Rechte, Anonymisierung und gesamter Datenweg; Postgres-Betriebsregeln; Einführungs- und Gesamtkosten, Payback
- **Entscheidung beim Team:** ob und wann der Baustein getestet wird (Codex nennt den Vergleich bis 05.12. wie bei K1, #15)

Review-Dateien: [[Codex-Review-Baustein-Wissensbasis-20261128-152456]] (R1) · [[Codex-Review-Baustein-Wissensbasis-R2-20261128-163423]] (R2)

## Einbindungen und Änderungen
| Datum | Wer | Was |
|---|---|---|
| 28.11.2026 | Elouan | angelegt auf dem Arbeitsplatz, ins Projekt übernommen |
| 28.11.2026 | Projektmanager | Codex R1 🟡 eingearbeitet ([[Codex-Review-Baustein-Wissensbasis-20261128-152456]]): grün nur nach ausdrücklicher Bestätigung, Filter erweitert, Pflichtfelder, Nutzenrechnung korrigiert, Testplan, Agentik als Nachweisfrage |
| 28.11.2026 | Projektmanager | Codex R2 🟡: Prüferregel vereinheitlicht, Wörtlichkeit nur für den Originalteil, bauAV-Export als ungeklärt markiert; Rest als offene Punkte dokumentiert |

## Offen
**Fragen für die nächste Runde** (an den Fragen-Agenten, Regel: nur Fehlendes oder Widersprüche):
1. BL: Wie halten Sie Korrekturen bei der Freigabe heute fest: in Word, mündlich oder auf Papier?
2. BL: Wären Sie bereit, Rückfragen über ein System statt direkt zu beantworten?
3. GF/BL: Wie viele Stunden pro Woche sucht ein PL nach Vorschriften?
4. BL/CFO: Tragen Projektmails eine Projektnummer im Betreff?
5. CFO/BL: Hersteller, Version und Zusatzmodule der bauAV?

**Weitere offene Punkte:**
- Gibt es ältere Fassungen der Berliner Merkblätter (SBB) für die simulierte Änderung in Ablauf 4? (Recherche, nicht geprüft)
- Erfolgskriterien des PoC: Wann ist ein Eintrag „richtig“, wann richtig gekennzeichnet? (Benchmarks wie bei K1, #15)
- Kosten pro Lauf für Ablauf 2 und 4
- Recherche: Was kostet eine Unterbrechung, inklusive Wiedereinstieg? (nur wissenschaftliche Quellen)
- Kosten pro Lauf auf Bedrock EU, sobald Mengen bekannt sind
- Liegen die Berichte auf einem lokalen Server oder in SharePoint? (CFO Z. 50 gegen Z. 153)
- Prüfer: [[Claude Team – AVV und Datenstandort]], [[bauAV – Schnittstellen für KI]]
- Zielprodukt Postgres: Rechte, Versionen, gleichzeitige Änderungen, Sicherung, Wiederherstellung
- Gesamter Datenweg in der EU: Speicher, Runner, Protokolle
