---
typ: baustein
tags: [baustein, dynamisch, konzept, wissensbasis, eb2, stufe-1a, pflege-agent, entwurf]
besitzer: Elouan
stand: 2026-11-28
status: entwurf, Prüfer offen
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
- **Neu gegenüber #12:** EB2 bekommt einen agentischen Kern, den Pflege-Agenten. Der Agent kann den „KI-Paten“ aus #9 ersetzen, der Korrekturen bisher monatlich von Hand übernehmen sollte.

## Ziel
Blanco und der Abfall-Kollege werden seltener unterbrochen. Die PL bekommen schnell eine fundierte Antwort. Ist sich das System nicht sicher, sagt es das.
- Rückfragen: ~10 am Tag an Blanco (BL 1B 1.7b), „meistens bei mir oder beim erfahrenen Abfall-Kollegen“ (Volltext BL It. 1 Z. 298)
- Prüfkriterien nur „im Kopf und als halb gepflegte Word-Datei“ (Volltext BL It. 1 Z. 465)

## Aufbau: zwei Schichten
| Schicht | Inhalt | Quelle | Pflege |
|---|---|---|---|
| **Regeln** | Vorschriften, Grenzwerte, Merkblätter | TRGS, LAGA-Mitteilungen, Vollzugshinweise der Senatsverwaltung, Merkblätter der SBB (Volltext BL It. 1 Z. 303) | wöchentliche Prüfung auf Änderungen |
| **Erfahrung** | Prüfkriterien, Einstufungen, Absprachen, Altgutachten | Mails, freigegebene Berichte, Blancos Korrekturen | Pflege-Agent, Bestätigung über die Freigabe |

Die Regeln-Schicht wird zuerst aufgebaut, weil der Agent gegen sie prüft.

## Wie Wissen hineinkommt
1. **Grundstock:** Mails aus Outlook, gefiltert **vor** der KI mit festen Regeln: nur Mails von Blanco und dem Abfall-Kollegen an PL, mit Projektnummer im Betreff, ohne Bundesobjekte, ohne Personalthemen. Das CRM bringt wenig („kaum gepflegt“, S25).
2. **Laufend, ohne Zusatzaufwand:**
   - freigegebene Berichte
   - **Blancos Korrekturen, schriftlich in Word** (Kommentare oder Änderungsverfolgung). Blanco fordert selbst, dass ein Agent „aus Korrekturen lernt“ (BL 1A 1.5).
   - jede Frage, die die Wissensbasis nicht beantworten konnte, samt Blancos Antwort
3. **Keine zusätzlichen Felder** in bauAV oder anderswo. Das System liest, was ohnehin entsteht.

## Kennzeichnung (Ampel)
Alle Einträge werden angezeigt, jeder mit Quelle, Datum und Status:
- **grün:** von Blanco bestätigt, entweder durch eine Stichprobe oder durch eine Freigabe ohne Korrektur an dieser Stelle
- **gelb:** vom Agenten gegen die aktuelle Vorschrift geprüft. Das heißt nicht „richtig“.
- **grau:** Erfahrungswissen, ungeprüft. Wird angezeigt, weil Erfahrungswissen wichtig und nicht automatisch falsch ist.

Die Haftung bleibt beim PL (GF 1A 1.2).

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

**Der Kern ist die Pflege, nicht die Antwort.** Daran hängt, ob die Antworten stimmen. CRM und Checkliste sind an der Pflege gescheitert (S25; W1 als Ursache abgeleitet).

Ob ein neuer Grenzwert eine Einstufung ändert, ist eine fachliche Bewertung. Die bleibt bei Blanco (Leitplanken, Abschnitt 1).

## Leitplanken
| Leitplanke | Umsetzung | Stand |
|---|---|---|
| Server in der EU, AV-Vertrag, kein Training (CFO 2B 1.3b) | AWS Bedrock mit `eu.`-Profil, nicht Claude Team | [[Claude Team – AVV und Datenstandort]], ungeprüft |
| Personalthemen tabu (CFO 2B 1.3b), Bundesobjekte raus (BL 2B 1.5) | fester Filter vor der KI | Projektnummer im Betreff: **offen** |
| Keine Eingriffe in bauAV (GF 2B 1.4a) | nur Microsoft 365; bauAV höchstens später über CSV/Excel-Export | [[bauAV – Schnittstellen für KI]] |
| Fehlerquote darf nicht steigen (CFO 2B 1.5) | Ampel, Regeln-Schicht zuerst, Bestätigung über die Freigabe | Messung offen |
| Lizenzen ≤ 1.000 €/Monat (CFO 1C 1.1) | Kosten pro Lauf | **offen** (Mengen fehlen) |

## Schnittstellen (für die Einbindung in andere Workflows)
| Richtung | Was | Beispiel |
|---|---|---|
| **Eingang** | neue Quelle (Mail, Bericht, Korrektur, Antwort von Blanco) | Bericht-Agent K1 legt den freigegebenen Bericht ab |
| **Eingang** | Frage mit Kontext (Projekt, Material, Thema) | PL im Teams-Bot; K1 fragt nach Prüfkriterien für ein Material |
| **Ausgang** | Antwort: Zitat aus dem Original, markierte Interpretation, Ampel, Link zur Quelle | K1 übernimmt den Grenzwert mit Quelle in den Entwurf |
| **Ausgang** | Prüfauftrag an einen Menschen (`offen/`) | Grenzfall oder nichts gefunden → Blanco |
| **Rückmeldung** | Welche Einträge wurden genutzt, und wurden sie bei der Freigabe korrigiert? | K1 meldet nach der Freigabe zurück → Status grün oder prüfen |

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
  BL[Blanco: Grenzfälle, 10 Einträge pro Woche]:::mensch -->|Antworten und Korrekturen werden neue Quellen| PA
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
- Verworfen: fertige Wissenssuche (Copilot Studio, Langdock). Sie löst die Suche, aber nicht die Pflege. Verworfen fürs Zielprodukt: lokale Vaults (kein Zugriff von der Baustelle, Kopie auf jedem Gerät).
- Ordner: `quellen/` (ganzer Originaltext, unverändert) · `eintraege/` (eine Datei je Eintrag) · `offen/` (Fragen und Prüfaufträge für Blanco)

### Aufbau eines Eintrags
- Teil **Original:** wörtlicher Ausschnitt aus der Quelle, mit Link
- Teil **Interpretation (KI):** klar markiert, mit Begründung und den Einträgen, auf die sie sich stützt
- YAML: Art (Regel/Erfahrung), Quelle, Vorschrift, Status, zuletzt geprüft, stützt sich auf, widerspricht
- **Eine Interpretation stützt sich nur auf Originale, Vorschriften und von Blanco bestätigte Einträge**, nie auf ungeprüfte Interpretationen. Sonst entstehen Fehlerketten.

### Testsatz für den PoC
- Echte Daten von Schadinsky haben wir nicht. **20–30 erfundene Quellen**, angelehnt an Fälle aus den Interviews, schwierige Fälle eingebaut (veralteter Grenzwert, Widerspruch, projektgebundener Hinweis, Bundesobjekt für den Filter).
- **Mindestens 5 Korrekturen als echte Word-Dateien** mit Kommentaren und Änderungsverfolgung.
- Ein Agent erzeugt den Satz, Elouan prüft ihn, festgelegt **vor** dem Bau (wie #15).
- Die Regeln-Schicht ist echt (öffentliche Vorschriften).

### Die fünf Abläufe
| # | Ablauf | PoC | Zielprodukt | Agent? |
|---|---|---|---|---|
| 1 | **Grundstock:** Quellen filtern und einlesen | Test-Mails liegen als Markdown vor, keine Outlook-Anbindung nötig | Microsoft Graph / Power Automate / n8n, Regelfilter vor der KI | Filter: Workflow · Wissen erkennen: Agent |
| 2 | **Pflege** aus Berichten und Korrekturen | Pandoc `--track-changes=all`, python-docx/docx2python für Kommentare, Claude als Agent, jede Änderung als Commit | gleich, Speicher Postgres | **Agent** |
| 3 | **Frage und Antwort** | Chat mit Claude über das Repo, Volltextsuche (ripgrep) reicht bei 20–30 Quellen | Teams-Bot, pgvector | Workflow (RAG) |
| 4 | **Regel-Prüfung**, wöchentlich | GitHub Actions (Cron), Prüfsumme und Textvergleich; Änderung simuliert mit alter und neuer Fassung eines Merkblatts | n8n-Zeitplan oder Cron | Erkennen: Workflow · Folgen abschätzen: **Agent** |
| 5 | **Bestätigung** durch Blanco | wöchentliche Seite „Zur Prüfung“ | Teams-Karte: bestätigen / korrigieren / verwerfen | Workflow |

### Regeln in den Abläufen
- **Rückmeldung aus dem Bericht:** Der Agent muss wissen, welcher Eintrag in einem Bericht genutzt wurde. Korrigiert Blanco diese Stelle, wird der Eintrag geprüft. Freigabe ohne Korrektur an dieser Stelle → grün.
- **Weiterleitung:** Nichts gefunden → an Blanco. Nur graue Einträge → Antwort mit grauem Eintrag, **der PL entscheidet** („Reicht mir“ / „An Blanco weiterleiten“). **Einstufungen und Grenzfälle gehen immer an Blanco** (Leitplanken, Abschnitt 1).
- **Geänderte Vorschrift:** Betroffene Einträge bekommen sofort „Vorschrift geändert – prüfen“, jede Antwort damit zeigt eine Warnung. Gelöscht wird nichts.
- **Prüfzeit Blanco:** höchstens 10 Einträge pro Woche, etwa 15 min (*Annahme* 1–2 min je Eintrag), also rund 12 h im Jahr gegen 192–383 h Ersparnis auf der Antwortseite. Reihenfolge: erst „Vorschrift geändert“, dann die meistgenutzten grauen Einträge. Selten Gefragtes darf grau bleiben.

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
| Rückfragen an Blanco, beide Seiten | 383–767 h, bei 30 %: 115–230 h | errechnet mit Annahme 5–10 min (Ann.7, [[Problemkosten]]) |
| Wiedereinstieg nach einer Unterbrechung | nicht beziffert | Recherche offen |
| Vorschriften-Recherche aller PL („Schnitzeljagd“, GF 1C 1.2) | nicht beziffert | Frage an GF/BL |
| Wartezeit der PL | keine Arbeitszeit, nicht gezählt | abgeleitet, Gegenerklärung Aufgabenwechsel |

**Allein erreicht das Konzept die 400 h nicht.** Darum ist es ein Baustein und kein PoC.

## Abgleich mit den Prüffragen (Projektmanager, 28.11.2026)
| # | Prüffrage | Stand |
|---|---|---|
| 1 | Auftragsschritt | erfüllt: EB2 (Schritt 1) und Eckpunkte Dauerbetrieb (Schritt 4) |
| 2 | Agent statt Workflow | erfüllt für Pflege und Folgenabschätzung, Suche und Antwort sind Workflow. Seit #19 ist ein Workflow-Anteil zulässig (mündliche Vorgabe des Dozenten). Prüfer offen |
| 3 | Leitplanken | teilweise: Filter vor der KI, Grenzfälle beim Menschen. EU nur über Bedrock geklärt, Haltung zu Werkzeugen siehe oben |
| 4 | CFO-Kriterien | **nicht erfüllt** allein (115–230 h). Deshalb Baustein, kein PoC |
| 5 | Belege | erfüllt mit markierten Annahmen; Recherche-Notizen ungeprüft |
| 6 | Widersprüche | offen: Ablage auf Server oder SharePoint (CFO Z. 50 gegen Z. 153) |
| 7 | Zeitplan | PoC bleibt K1. Ein eigener Test dieses Bausteins bis 16.12. ist nicht eingeplant |

## Einbindungen und Änderungen
| Datum | Wer | Was |
|---|---|---|
| 28.11.2026 | Elouan | angelegt auf dem Arbeitsplatz, ins Projekt übernommen |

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
- Prüfer: diese Notiz, [[Claude Team – AVV und Datenstandort]], [[bauAV – Schnittstellen für KI]]
