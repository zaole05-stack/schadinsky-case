> **Kopie zum Nachlesen.** Original: [`06 Abgabe/Bericht/Kapitel Dauerbetrieb – Textbausteine.md`](../../06%20Abgabe/Bericht/Kapitel%20Dauerbetrieb%20%E2%80%93%20Textbausteine.md) · Stand: 2026-12-12 · Status: entwurf · geprüft: nein
> In der Kopie sind nur die Verweise an GitHub angepasst, der Inhalt ist unverändert.
> Zurück zur [Übersicht](README.md).
>
> **Achtung, ältere Zahlen (Stand 12.12.).** Die Abschnitte zu Kosten, Einführung und Payback rechnen noch mit einer Einführung von 22.000 bis 22.500 € und kommen zu dem Satz, der Asbest-Teil allein trage sich nicht. Die Kostenrechnung vom 15.12. ([kostenrechnung.md](kostenrechnung.md)) rechnet mit rund 14.000 € Einführung und ersetzt diese Zahlen. Für Geld und Payback gilt die Kostenrechnung. Ausführlich beschrieben sind hier Stufen, Verantwortung, Messung und Abbruch. Der Text ist nicht vom Prüfer des Teams geprüft.

# Kapitel Dauerbetrieb – Textbausteine

> **Hinweis:** Wie diese Bausteine zu lesen sind
> - **Zweck:** Anhang zum Bericht. Der Bericht selbst hat höchstens 10.000 Zeichen und richtet sich an den GF (Prof 10.12.). Sätze mit ★ sind Kernsätze für den Haupttext. Alles andere ist Nachweis für Rückfragen.
> - Text ohne Markierung ist belegt. Der Beleg steht in Klammern (Interview-Code, Notiz oder `Prof TT.MM.`).
> - `[Vorschlag]` ist unsere Empfehlung an Schadinsky. `[abgeleitet]` ist ein eigener Schluss aus Belegen. `[offen]` ist eine Lücke und wird im Bericht ehrlich so genannt.
> - **Gegenstand** ist der Teilgutachten-Workflow „Asbest ja/nein“ im Material, nur Berlin, mit „Zwischenstand per Klick“ für den PL (Log #28/#29, Prof 10.12.). Er liest Laborberichte, ordnet die Werte den Proben zu, wendet die Asbest-Regel an, setzt eine Ampel und schreibt einen Entwurf. Andere Parameter liest er mit, bewertet sie aber nicht (Log #29). Im Text heißt er „das System“.
> - Das Kapitel beantwortet **Auftragsschritt 4**: Eckpunkte für den Dauerbetrieb. Es setzt voraus, dass der PoC (Schritt 3) bestanden ist.

> **Achtung:** `[offen]` Typ des Systems (UR45)
> Ob das System ein **Workflow mit KI-Extraktion** ist oder einen **benannten Agenten-Anteil** hat, entscheidet das Team ([Widersprüche & Datenlücken](../../04%20Probleme/Widerspr%C3%BCche%20%26%20Datenl%C3%BCcken.md) UR45, [Entscheidungslog](../../01%20Auftrag%20%26%20Projekt/Entscheidungslog.md) „Offene Entscheidungen“). Asbest ja/nein ist eine Tabellenregel; der Lösungsweg steht vorher fest ([KI-Agent vs. Chatbot vs. Workflow](../../02%20Wissensbasis/Methodik/KI-Agent%20vs.%20Chatbot%20vs.%20Workflow.md)). Ein Workflow ist als Ergebnis zulässig (Log #19). Die Abschnitte 6 und 7 hängen an dieser Entscheidung und sind dort markiert.

---

## 1 Grundsatz: Der Mensch unterschreibt

★ Das System schreibt Entwürfe. Es gibt nichts frei. „Da steht am Ende ein Mensch mit seinem Namen drunter – und der haftet.“ (GF 1A 1.2)

Daraus folgen drei Regeln für den Betrieb:
- Alles, was das Haus verlässt und eine fachliche Aussage enthält, geht über einen Menschen (GF 1A 1.2, GF 2B 1.3, Leitplanken §1).
- Das System schreibt nur dorthin, wo es nach einer Freigabe schreiben darf (CFO 2B 1.3a).
- DATEV bleibt tabu. Das System nutzt höchstens Exporte (CFO 2B 1.3a).

---

## 2 Was das System nicht tut (Out of Scope)

Die Vorlesung verlangt eine klare Liste dessen, was außerhalb des Auftrags liegt (Checkliste K2). Für Schadinsky ergibt sie sich aus den Vorgaben der Geschäftsführung und dem PoC-Umfang.

| Das System tut das nicht | Beleg |
|---|---|
| Fachliche Bewertung der Befunde (Kapitel 5 des Berichts) | GF 2B 1.3; `Muster KB 25-0815`: „Kern der Ingenieurleistung“ |
| Handlungsempfehlung, Maßnahmen je Bauteil, Abfallschlüssel (Kapitel 6) | GF 2B 1.3; `Muster KB 25-0815` |
| Gesamtaussage „gefährlicher Abfall ja/nein“. Andere Parameter (z. B. PAK) können das Material gefährlich machen, auch wenn Asbest nur in Spuren vorkommt | `Muster KB 25-0815`, Probe P02; [Entscheidungsvorlage Asbest-Regel](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Entscheidungsvorlage%20Asbest-Regel.md) §2–3 |
| AVV-Schlüssel in Grenzfällen festlegen | GF 2B 1.3 |
| Andere Parameter als Asbest bewerten. Sie werden mitgelesen; der Entwurf sagt immer, dass sie nicht bewertet sind | Log #29; [Datenvertrag Team-PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Datenvertrag%20Team-PoC.md) Abschnitt H; [Entscheidungsvorlage Asbest-Regel](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Entscheidungsvorlage%20Asbest-Regel.md) §3 |
| Grenzwerte außerhalb Berlins anwenden | Prof 10.12. |
| Repräsentativität der Probenahme beurteilen | BL 2B 1.4 |
| Unterschreiben, Signaturen im eANV | GF 2B 1.3 |
| Versand an Kunden oder Behörden | GF 1A 1.2, GF 2B 1.3, Leitplanken §1 |
| Preise, Angebote, Vergabeempfehlungen, Verträge | GF 2B 1.3 |
| E-Mails und allgemeine Texte schreiben | GF 1B 3.3b: „Das sind zwei verschiedene Dinge.“ |
| Daten in bauAV oder DATEV ändern | CFO 2B 1.3a; für den Pilot GF 2B 1.4a, für den Dauerbetrieb `[abgeleitet]` |

**Was das System darf:**
- Laborwerte übernehmen und auf Plausibilität prüfen, Fristen überwachen (GF 1A 1.2, BL 2B 1.4).
- Die Asbest-Regel anwenden und die Ampel setzen. Die Regel trennt zwei Aussagen wie das Mustergutachten: „asbesthaltig ja/nein“ und „Gehalt ≥ 0,1 %“ (`Muster KB 25-0815`, Legende Tab. 2). Welche Fälle gelb werden, legt das Team noch fest ([Entscheidungsvorlage Asbest-Regel](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Entscheidungsvorlage%20Asbest-Regel.md) §4, `[offen]`).
- Den Stand eines Projekts anzeigen: Begehung, Proben im Labor, Proben zurück, Laborbericht fehlt (Prof 10.12.; Felder in [Datenvertrag Team-PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Datenvertrag%20Team-PoC.md) Abschnitt G).
- Bei Kapitel 5 und 6 höchstens Textbausteine vorschlagen. `[Vorschlag]`

---

## 3 Einführung in Stufen

Zwei Stufenpläne, die man nicht verwechseln darf:
- **Stufenplan des GF = welche Aufgaben dazukommen:** interner Recherche-Assistent → Berichtsentwurf für Standardfälle → Abfallmanagement → Anbindung an bauAV. Nach jeder Stufe: weiter, anpassen oder stoppen (GF 2B 1.5). Das System gehört zur zweiten Stufe `[abgeleitet]`. Die erste Stufe geht im allgemeinen KI-Werkzeug auf (Abschnitt 12) `[abgeleitet]`.
- **Stufen der Vorlesung = wie viel das System selbst darf:** Schatten → Vorschlag → Teilautonomie → Vollbetrieb (Checkliste E7).

★ **Der Umfang wächst in zwei Schritten** `[Vorschlag]`. Der PoC baut nur Asbest ja/nein (Log #29). Nach unserer Rechnung trägt sich ein Dauerbetrieb nur mit dem Asbest-Teil bei 30 % Ersparnis nicht. Erst der ganze Kurzbericht kommt an die Kriterien der CFO heran, und auch er nicht in jedem Fall: 18 Monate Payback im günstigen und mittleren Fall, 12 Monate nur im günstigen (Abschnitt 10, [Annahmen & Basiswerte](../../05%20L%C3%B6sungsans%C3%A4tze/2%20Auswahl/Annahmen%20%26%20Basiswerte.md) §8.7). Ob das Team diesen Stufenplan empfiehlt, ist noch nicht entschieden ([Entscheidungslog](../../01%20Auftrag%20%26%20Projekt/Entscheidungslog.md) „Offene Entscheidungen“).

| Stufe | Was passiert | Wann weiter | Beleg |
|---|---|---|---|
| 0 PoC | Asbest ja/nein, nur Berlin, erfundene Fälle, kein echter Kunde | PoC bestanden, Go der GF | Log #28/#29, Prof 10.12., GF 1B 3.4b |
| 1 Schatten | Das System läuft neben der heutigen Arbeit. Der PL schreibt wie bisher. Die Entwürfe werden nur verglichen. Gemessen wird auch, wie viel der Berichtsarbeit der Asbest-Teil ausmacht (UP8) | Datenschutz, Versicherer, Zustimmung der Auftraggeber geklärt; Baseline gemessen | GF 1B 3.5, GF 1B 3.1b, CFO 1B 3.3, CFO 2B 1.2; UP8 |
| 2 Vorschlag | Der PL arbeitet mit dem Entwurf, prüft ihn und gibt ihn frei. Das Vier-Augen-Prinzip mit Blanco oder einem erfahrenen Kollegen bleibt. Gemessen wird die Zeit je Bericht, die Prüfung eingerechnet | Go-Kriterien der CFO erfüllt | BL 1A 1.5, BL 1B 3.2a, CFO 1B 3.4c, CFO 2B 1.5 |
| 2a Ausbau zum ganzen Kurzbericht | Weitere Parameter (z. B. PAK, KMF, Schwermetalle) mit Regeln und Tests, dann der ganze Kurzbericht. Eigene Go-Entscheidung | Stufe 2 für Asbest bestanden; Ausbaukosten beziffert | `[Vorschlag]`; Prof 10.12. („Erweiterung“); Kosten `[offen]` (UR44) |
| 2b Ausbau auf Brandenburg | Regeltabelle für Brandenburg, neu getestet | nach Bedarf | Prof 10.12. („Erweiterung später möglich“); `[Vorschlag]` |
| 3 Teilautonomie, nur intern | Interne Schritte ohne Rückfrage: Ablage, Fristen-Erinnerung, Plausibilitätsmeldung, Zwischenstand | Fehlerliste unauffällig `[Vorschlag]` | GF 1A 1.2, BL 2B 1.4 |
| Vollbetrieb | **Ausgeschlossen.** Jeder Bericht braucht die Unterschrift eines Ingenieurs | – | GF 1A 1.2, GF 1B 3.1b |

★ **Ziel des Dauerbetriebs ist Stufe 2**, für interne Schritte Stufe 3. Vollbetrieb ist kein Ziel, das wir später erreichen. Er ist durch die Haftung ausgeschlossen. `[Vorschlag]`

**Voraussetzungen vor Stufe 1** (alle belegt):
- Der externe Datenschutzberater prüft AVV, Unterauftragnehmer, technische und organisatorische Maßnahmen und das Löschkonzept. 600–900 €, Antwort nach 2–3 Wochen. Drei Wochen vor dem Pilot einplanen (GF 1B 3.5).
- AVV, Verarbeitung und Speicherung in der EU, kein Training mit den Eingaben. „Fehlt eins davon, ist das Thema durch.“ (GF 1B 3.4a) Das gilt für **jeden** Dienst im System, siehe Abschnitt 5.
- Schriftliche Antwort des Versicherers. „Ohne diese Antwort starten wir nicht.“ (GF 1B 3.1b)
- Zustimmung der Auftraggeber (CFO 1B 3.3).
- Abbruchkriterien schriftlich, unterschrieben von Blanco, CFO und GF (GF 1B 3.1a).
- Baseline: vier Wochen Zeiterfassung (CFO 2B 1.2), 20–30 Vorgänge (CFO 1A 1.4).
- Blanco räumt die Textbausteine vor dem Pilot einmal komplett auf. Freigegeben wird nur die Fassung in SharePoint (BL 1B 3.1).

**Pilotdauer: 3 Monate** mit Blanco und einem PL, 200 interne Stunden ([Widersprüche & Datenlücken](../../04%20Probleme/Widerspr%C3%BCche%20%26%20Datenl%C3%BCcken.md) UA1). Früher sprach die CFO von sechs Monaten (CFO 1A 1.1), zuletzt von „einem dreimonatigen Pilot“ (CFO 1B 3.5b). Der GF nennt höchstens drei Monate (GF 2B 1.4a). Es gilt die neuere Aussage.

---

## 4 Rollen und Verantwortung

### Wer was macht (belegt)
- **Fachlich: Blanco.** Er pflegt Grenzwerttabelle, Vorlagen und Textbausteine, also auch die Regeln des Systems, darunter die Asbest-Regel. Er gibt jede Änderung frei, bevor sie gilt. Er sammelt die Rückmeldungen der PL. Dafür 3–4 h im Monat, fest eingeplant (GF 1B 3.2a).
- **Kaufmännisch: CFO.** Vertrag, Kosten, Benutzer und Rechte (GF 1B 3.2a).
- **Technik, Updates, Störungen: Anbieter.** Schadinsky hat keinen eigenen IT-Mitarbeiter (GF 1B 3.2a).
- **Vertretung:** Fällt Blanco aus, geben ein benannter erfahrener PL und der GF dringende Änderungen gemeinsam frei. Alles andere wartet. Das System arbeitet mit dem letzten freigegebenen Stand weiter und schreibt diesen Stand in jeden Entwurf (GF 1B 3.2b).
- **Entscheidung über die Einführung:** GF, mit CFO, Blanco, Datenschutzberater und den PL (GF 2B 1.4b).

### Einordnung in die drei Ebenen der Governance `[Vorschlag]`
Die Vorlesung unterscheidet eine strategische, eine taktische und eine operative Ebene (KI-Governance, Folie 2). Bei 17–18 Mitarbeitenden ([Widersprüche & Datenlücken](../../04%20Probleme/Widerspr%C3%BCche%20%26%20Datenl%C3%BCcken.md) Widerspruch #1: neuere Angabe gilt) braucht es dafür keine eigenen Gremien. Die Ebenen fallen auf Personen, die es schon gibt:

| Ebene | Vorlesung | Bei Schadinsky |
|---|---|---|
| Strategisch | KI-Board | GF entscheidet Go/No-Go, Prioritäten. Ohne Zustimmung der CFO (Budget, Verträge, Datenschutz) unterschreibt er nicht (GF 2B 1.4b) |
| Taktisch | KI-Center of Excellence | CFO mit externem Datenschutzberater: KI-Regel, Verträge, Inventar. Blanco: fachliche Regeln des Systems (GF 1B 3.2a) |
| Operativ | Fachbereich | PL und Blanco: Betrieb, Prüfung, Rückmeldungen |

Das entspricht der **Linienorganisation** unter den vier Organisationsformen der Vorlesung: Linie/Stabsstelle, Center of Excellence, Task Force, Programm (Impuls 3, Folie 22). Ein Center of Excellence oder eine Task Force wäre für ein Werkzeug in einem Büro dieser Größe zu schwer. Ein Programm bündelt mehrere Vorhaben; Schadinsky führt nur ein internes Projekt zur Zeit (GF 1B 1.6a) `[abgeleitet]`. `[offen]` Die Merkmale der vier Formen stehen nur im Bild der Folie 22 und sind noch nicht gegen unseren Vorschlag geprüft.

**Risiko: Blancos Zeit.** Blanco trägt die Pflege (3–4 h/Monat, GF 1B 3.2a) und die Qualitätssicherung (gut 80 h/Jahr, CFO 1B 3.4c). Beide enthalten die Freigabe von Regeländerungen, überschneiden sich also teilweise. Im ungünstigsten Fall sind es 116–128 h im Jahr. Dazu kommt die Pflege des Testsatzes (Abschnitt 8). Das geht nur auf, wenn Blancos heutige Prüfzeit je Bericht durch das System sinkt `[abgeleitet]`. Heute prüft er etwa 6 von 10 Standardberichten selbst, den Rest zwei erfahrene Kollegen (BL 1B 3.2a). `[Vorschlag]` Die Stichproben mit diesen Kollegen teilen.

**Vertretung ist eine Übergangslösung.** Der Vertreter wird vor dem Pilot benannt. Der GF hat ihn schon im Blick: den Kollegen, der seit fast 20 Jahren das Abfallmanagement macht (GF 1B 3.2b). Dass der GF selbst mit freigibt, war sein Vorschlag. Das Haus soll aber nicht an ihm hängen (GF 1B 1.5a).

---

## 5 Rechte, Zugänge und Daten

Die Vorlesung verlangt, lesende und schreibende Werkzeuge zu trennen und jedem Werkzeug nur die nötigen Rechte zu geben (Checkliste E3, Governance Folie 4: Least Privilege).

| Quelle oder Ziel | Recht des Systems | Beleg |
|---|---|---|
| bauAV (Auftragsdaten, Laborauftrag) | nur lesen, über Export | CFO 2B 1.3a; im Pilot GF 2B 1.4a |
| mobiplan (Proben, Notizen) | nur lesen | CFO 2B 1.3a |
| Laborberichte | nur lesen | `[Vorschlag]` |
| Asbest-Regel und Grenzwerttabelle Berlin | nur lesen, **nur der freigegebene Stand** in SharePoint | GF 1B 3.2b, BL 1B 3.5b; nur Berlin: Prof 10.12. |
| Textbausteine | nur lesen, nur die Fassung in SharePoint | BL 1B 3.1 |
| Projektstatus (Zwischenstand) | schreiben, nur die eigenen Statusfelder | Prof 10.12.; [Datenvertrag Team-PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Datenvertrag%20Team-PoC.md) Abschnitt G; `[Vorschlag]` |
| Berichtsentwurf (Word-Vorlage) | schreiben, nur in einen Entwurfsordner | BL 1A 1.5; Ordner `[Vorschlag]` |
| DATEV | kein Zugriff | CFO 2B 1.3a |
| eANV | kein Zugriff | GF 2B 1.3 |
| E-Mail-Versand | kein Zugriff | GF 2B 1.3, GF 1B 3.3b |

Das System liest also nur und schreibt an zwei Stellen: Entwurfsordner und Statusfelder. Ein Fehler kann damit höchstens einen Entwurf oder eine Statusanzeige verderben, nie ein Stammsystem. `[Vorschlag]`

**Kein neues Stammsystem, aber neue Dienste.** An bauAV, mobiplan und DATEV ändert sich nichts. Das passt zur Vorgabe, keine neue Insel zu schaffen (GF 1A 1.3). Der Business Case rechnet aber mit **Stack A**: n8n Cloud, Mistral über den EU-Endpunkt und Supabase als Datenspeicher ([Annahmen & Basiswerte](../../05%20L%C3%B6sungsans%C3%A4tze/2%20Auswahl/Annahmen%20%26%20Basiswerte.md) §8.4, [Recherche Lizenz- und Nutzungskosten K1](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Recherche%20Lizenz-%20und%20Nutzungskosten%20K1.md)). Das sind drei neue Dienste. Jeder muss die drei Bedingungen des GF erfüllen (GF 1B 3.4a). Stand der Recherche (K1):
- Mistral: Verarbeitung in der EU nur über `api.eu.mistral.ai`; Speicherung in der EU und AV-Vertrag sind **offen**.
- n8n Cloud: AV-Vertrag zum Gegenzeichnen.
- Supabase: Region `eu-central-1` fest wählen.

`[offen]` Ob Stack A alle drei Bedingungen vollständig erfüllt, ist nicht geklärt. Das prüft der Datenschutzberater vor Stufe 1.

**Wechsel des Modells vor dem Pilot.** Im PoC laufen mit erfundenen Daten auch Modelle außerhalb der EU-Bedingungen ([Widersprüche & Datenlücken](../../04%20Probleme/Widerspr%C3%BCche%20%26%20Datenl%C3%BCcken.md) UR40). Für den Pilot mit echten Daten wechselt das Modell. Der Wechsel löst den Regressionstest aus (Abschnitt 8). `[abgeleitet]`

**Zugänge und Schlüssel** `[Vorschlag]`: API-Schlüssel und Dienstkonten laufen auf Schadinsky, nicht auf Personen. Die CFO verwaltet sie, weil sie auch Benutzer und Rechte verwaltet (GF 1B 3.2a). Schlüssel liegen nur im Tresor des Dienstes, nie in Dateien oder E-Mails. Verlässt jemand das Haus, werden seine Zugänge am selben Tag gesperrt.

**Eingangskanal** `[Vorschlag]`: Laborberichte gehen heute an den PL, der den Auftrag ausgelöst hat (BL 1B 3.4b). Für den Dauerbetrieb braucht es ein Sammelpostfach, sonst hängt der Eingang an einzelnen Personen ([Widersprüche & Datenlücken](../../04%20Probleme/Widerspr%C3%BCche%20%26%20Datenl%C3%BCcken.md) UR25, Annahme).

**Vertragsende**: Die Rahmenverträge verlangen Rückgabe oder Löschung der Unterlagen nach Vertragsende (CFO 1B 3.3). Für die Dienste im System heißt das `[abgeleitet]`: Vor Vertragsschluss klären, wie Daten gelöscht und Regeln, Vorlagen und Protokolle exportiert werden (siehe auch Abschnitt 13, Ausstieg).

---

## 6 Anweisung an das Modell (System-Prompt)

Die Vorlesung verlangt einen sauber formulierten System-Prompt mit **Rolle, Vorgehen, Format und Eskalation** (Checkliste K5). Im System nutzt nur ein Schritt ein Sprachmodell: das Lesen der Laborberichte. Zuordnung, Asbest-Regel und Ampel sind feste Regeln ([Datenvertrag Team-PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Datenvertrag%20Team-PoC.md) Abschnitt H). Für diesen Schritt gilt im Dauerbetrieb dieser Rahmen: `[Vorschlag]`

| Teil | Inhalt |
|---|---|
| Rolle | Du liest Laborberichte für einen Schadstoffbericht aus. Du bewertest nicht und empfiehlst nicht. |
| Vorgehen | Probennummer, Parameter, Wert oder Gehaltsklasse und Einheit aus dem Laborbericht lesen. Nichts ergänzen, nichts umrechnen. |
| Format | Festes Ausgabeformat nach [Datenvertrag Team-PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Datenvertrag%20Team-PoC.md). Jeder Wert mit Fundstelle (Dokument und Seite, bei Tabellen Zeile). |
| Eskalation | Text nicht eindeutig lesbar, Wert fehlt, Probennummer unklar: als `unklar` markieren. Nie raten. |

Typische Fälle für `klaerung` aus dem Alltag (alle belegt):
- Laborbericht ohne Projektnummer, Probennummer gekürzt (z. B. „P7“). Labor C macht das manchmal (BL 1B 3.4b).
- Asbest positiv in einer Probe, „nicht nachgewiesen“ in der Parallelprobe. Das wird immer geklärt (BL 1B 3.5a).

Belege für die Inhalte: Fundstelle je Wert (BL 1A 1.5), Stand der Regeltabelle in jedem Entwurf (GF 1B 3.2b), eigene Word-Vorlage (BL 1A 1.5), kein erfundener Grenzwert als Abbruchkriterium (GF 1B 3.1a), Ampel (BL 1A 1.5).

**Grün kommt nie vom Modell selbst.** Grün setzt nur die feste Regel, und nur wenn der gelesene Text wirklich im Laborbericht steht ([Benchmarks PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Benchmarks%20PoC.md) §4).

**Gedächtnis:** Das System merkt sich zwischen zwei Fällen nichts außer dem Projektstatus. So bleibt es klein, wie die Vorlesung es verlangt (Checkliste K6). `[Vorschlag]`

`[offen: UR45]` Baut das Team einen Agenten-Anteil, etwa für die Zuordnung gekürzter Probennummern, bekommt dieser Anteil einen eigenen Prompt mit Werkzeugen und Eskalation. Der Prompt des PoC kommt nach dem Gesamtlauf in den Anhang.

---

## 7 Grenzen für Lauf und Kosten

Die Vorlesung verlangt harte Grenzen für Durchläufe, Zeit und Budget (Checkliste K7).
- **Durchläufe:** Der Workflow hat feste Schritte und keine Schleifen. Pro Laborbericht ruft er das Modell höchstens einmal auf, bei unlesbarem Text höchstens ein zweites Mal; danach geht der Fall als `klaerung` an den PL. `[Vorschlag]` `[offen: UR45]` Bei einem Agenten-Anteil gilt für diesen Anteil die Grenze von höchstens sechs Schleifen je Fall ([Benchmarks PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Benchmarks%20PoC.md), A4).
- **Kosten:** Lizenzen und API zusammen höchstens 1.000 € im Monat, als festes Kostendach (CFO 1C 1.1). `[Vorschlag]` Das Dach im Vertrag oder als harte Grenze beim Anbieter festlegen, nicht nur als Warnung.
- **Vertrag:** Für den Pilot verlangt die CFO monatlich kündbar, keine Vorauszahlung für Lizenzen (CFO 2B 1.5). `[Vorschlag]` Dasselbe für den Dauerbetrieb.

---

## 8 Qualität sichern

### Laufende Prüfung (belegt)
Die CFO plant 5 % einer PL-Stelle für die Qualitätssicherung des Systems, gut 80 h im Jahr, rund 5.000 €. Das ist **nicht** die Prüfung jedes Entwurfs. Es sind Stichproben, bei denen Blanco Entwürfe vollständig gegen die Quellen prüft, die Auswertung von Rückmeldungen und einer Fehlerliste und die Freigabe von Regeländerungen (CFO 1B 3.4c). Die Prüfung jedes Entwurfs durch den PL zählt in die Bearbeitungszeit (CFO 1B 3.4c).

### Regressionstest `[Vorschlag]`
Die Vorlesung verlangt Regressionstests bei Änderungen (Checkliste K8) und eine regelmäßige Re-Evaluation mit dem Testsatz (Governance, Phase 5). Der Testsatz aus dem PoC wird dafür weiter genutzt. Er enthält mindestens die drei Prüffälle der Asbest-Regel: Spuren mit hohem PAK-Wert, widersprüchliche Parallelproben, „nicht nachgewiesen“ in Fliesenkleber oder Spachtel ([Entscheidungsvorlage Asbest-Regel](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Entscheidungsvorlage%20Asbest-Regel.md) §4).

Der Testsatz läuft erneut, **bevor** eine der folgenden Änderungen gilt:
- neuer Stand der Asbest-Regel oder der Grenzwerttabelle Berlin,
- geänderter System-Prompt,
- neues Modell oder neue Modellversion, auch der Wechsel vom PoC- zum Pilot-Modell (Abschnitt 5),
- neues Laborformat,
- jeder Ausbau: weitere Parameter (Stufe 2a) oder Brandenburg (Stufe 2b).

Die Änderung gilt erst, wenn kein Messwert schlechter ist als im abgenommenen Lauf. Blanco gibt sie danach frei (GF 1B 3.2a).

**Wichtig:** Ändert sich die Regeltabelle, ändert sich auch das richtige Ergebnis mancher Testfälle. Blanco muss dann zuerst das Soll im Testsatz anpassen, sonst misst der Test das Falsche `[abgeleitet]`. Inhaltlich ändern sich fünf bis acht Zeilen im Jahr, dazu alle paar Jahre ein großer Umbau (BL 1B 3.5b). Das ist überschaubar, gehört aber in Blancos Zeitbudget. Warum das nötig ist: Eine veraltete Grenzwerttabelle ist ein Abbruchkriterium (GF 1B 3.1a). Grenzwerte hängen außerdem von Ort, Objekt und Nutzung ab (Prof vor dem 05.12., Log #24). Jede neue Variante der Tabelle ist also eine Änderung, die getestet werden muss.

`[offen]` Der PoC-Testsatz besteht aus erfundenen Fällen (GF 1B 3.4b). Blanco hat anonymisierte echte Fälle angeboten (BL 2B 1.5). `[Vorschlag]` Ab Stufe 1 den Testsatz um solche Fälle ergänzen.

### Wann abgebrochen wird
Der GF hat Abbruchkriterien für den Pilot gesetzt (GF 1B 3.1a). `[Vorschlag]` Sie gelten im Dauerbetrieb weiter, zwei davon angepasst:
- ein falscher Wert oder eine falsche Probenzuordnung rutscht unmarkiert bis in die Freigabeprüfung durch, und das mehr als einmal,
- das System erfindet einen Grenzwert oder eine Quelle oder nutzt eine veraltete Tabelle,
- das Prüfen eines Entwurfs dauert länger als das Selberschreiben (im Pilot: nach sechs Wochen Eingewöhnung),
- die Korrekturschleifen bei Blanco werden mehr statt weniger,
- ein Datenschutzvorfall,
- die Lizenzen und API überschreiten das Kostendach von 1.000 € im Monat (CFO 1C 1.1; im Pilot: die 10.000 € extern reichen nicht),
- die PL nutzen das Werkzeug nach der Eingewöhnung nicht.

### Ablauf bei einem Vorfall `[Vorschlag]`
Nach der Governance der Vorlesung meldet die operative Ebene Vorfälle (KI-Governance, Folie 2).
- Wer einen Fehler oder einen möglichen Datenschutzvorfall bemerkt, meldet ihn sofort an Blanco und die CFO.
- Die CFO zieht den externen Datenschutzberater hinzu (GF 1B 3.5). Eine Meldung an die Aufsichtsbehörde muss nach Art. 33 DSGVO binnen 72 Stunden erfolgen, wenn ein Risiko für Betroffene besteht.
- Bis zur Klärung arbeiten die PL ohne das System. Ein Datenschutzvorfall ist Abbruchkriterium (GF 1B 3.1a); ob es weitergeht, entscheidet der GF.

---

## 9 Monitoring

Die Vorlesung verlangt die Überwachung von KPIs, Kosten und Fehlerquote (Checkliste E9) und eine Protokollierung jedes Laufs (Governance, Phase 4).

| Kennzahl | Ziel oder Grenze | Wer, wie oft | Beleg |
|---|---|---|---|
| Bearbeitungszeit je Bericht, Prüfung eingerechnet | **Go-Kriterium: mindestens 30 % weniger** (CFO). Der GF erwartet mehr: „Kostet der heute einen Arbeitstag und danach einen halben, bin ich dabei.“ | CFO, monatlich `[Vorschlag]` | CFO 2B 1.5, CFO 1B 3.4c, GF 2B 1.2 |
| Anteil des Asbest-Teils an der Berichtsarbeit | messen, Grundlage für den Ausbau | CFO, in Baseline und Pilot | UP8; [Annahmen & Basiswerte](../../05%20L%C3%B6sungsans%C3%A4tze/2%20Auswahl/Annahmen%20%26%20Basiswerte.md) §8.2 |
| Freigesetzte PL-Stunden, hochgerechnet | mindestens 400 h im Jahr; für den Payback mehr (Abschnitt 10) | CFO | CFO 2B 1.5 |
| Durchlaufzeit Laborergebnis bis Bericht beim Kunden | kürzer | Blanco `[Vorschlag]` | GF 2B 1.2 |
| Fehler laut Stichprobe | nicht höher als vorher; Ausgangswert siehe unten | Blanco, laufend | CFO 2B 1.5, CFO 1B 3.4c |
| Korrekturschleifen bei Blanco | sinkend | Blanco | GF 1B 3.1a |
| Nutzung durch die PL | alle PL im Pilotprozess `[Vorschlag]`; Abbruch, wenn sie das Werkzeug nicht anfassen | Blanco | GF 1B 3.1a |
| Fälle mit `klaerung` je Monat | beobachten, Grund je Fall | Blanco `[Vorschlag]` | [Datenvertrag Team-PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Datenvertrag%20Team-PoC.md) Abschnitt F |
| Kosten Lizenzen und API | ≤ 1.000 €/Monat | CFO, monatlich | CFO 1C 1.1 |
| Fakturierbare Auslastung der PL | von rund 73 % auf 80 % (Hauptgröße) | CFO, monatlich, Vergleich zum Vorjahr | CFO 1B 3.5b |
| Absagen und Abwehrangebote | sinkend | CFO, monatlich (Liste wird neu eingeführt) | CFO 1B 3.5b |
| Angenommene B2B-Aufträge und deren Umsatz; Vorlauf bis Projektstart | steigend; kürzer | CFO, monatlich | CFO 1B 3.5b |

Die ersten acht Zeilen zeigen, ob das System funktioniert. Die letzten vier zeigen, ob die gewonnene Zeit in Aufträgen landet. Das zeigt sich laut CFO erst nach 6–12 Monaten Dauerbetrieb. Kürzere Startzeiten allein sind für sie „kein Ertrag“ (CFO 1B 3.5b).

**Zwischenstand per Klick:** Der PL sieht je Projekt, wie viele Proben ausstehen und wie viele in Klärung sind (Prof 10.12.; [Datenvertrag Team-PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Datenvertrag%20Team-PoC.md) Abschnitt G). `[offen]` Wie viel Zeit das spart, ist nicht beziffert. Der GF nennt Erklären, Telefonate und E-Mails nur allgemein (GF 1C 1.2); deshalb rechnen wir diesen Nutzen nicht in den Business Case ein ([Annahmen & Basiswerte](../../05%20L%C3%B6sungsans%C3%A4tze/2%20Auswahl/Annahmen%20%26%20Basiswerte.md) §8.6).

**Protokoll je Lauf:** Datum, Fall, Modell mit Version, Prompt-Version, Stand der Regeltabelle, Kosten, Dauer, geöffnete Quellen, Fehler ([Benchmarks PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Benchmarks%20PoC.md) Anhang A; Stand der Tabelle `[Vorschlag]`). So lässt sich jeder Entwurf nachvollziehen. `[offen]` Wie lange Protokolle aufbewahrt werden, legt das Löschkonzept fest, das der Datenschutzberater prüft (GF 1B 3.5).

**Fehlerquote heute:** Gezählt hat sie bisher keiner. Blanco schätzt: Etwa 3 von 10 Standardberichten gehen mit Korrekturen zurück, etwa 1 von 10 in eine zweite Runde (BL 1B 3.2b). Diese Schätzung ist der Ausgangswert für „Fehler nicht höher als vorher“ ([Widersprüche & Datenlücken](../../04%20Probleme/Widerspr%C3%BCche%20%26%20Datenl%C3%BCcken.md) UR5). `[Vorschlag]` Die vier Wochen Zeiterfassung (CFO 2B 1.2) erfassen Korrekturen mit, damit es vor dem Pilot einen gezählten Wert gibt.

---

## 10 Kosten im Dauerbetrieb

> **Achtung:** Zahlen überholt (Hinweis 15.12.2026)
> Kosten, Einführung und Payback in diesem Abschnitt sind älter als die [Kostenrechnung Team-Workflow](kostenrechnung.md) vom 15.12. Dort gilt: Einführung rund 14.000 € (200 Pilotstunden + bekannte externe Posten), Werkzeuge 25–33 €/Monat, Payback im mittleren Fall 31 Monate mit CFO-Obergrenzen. Für die Abgabe gilt die neue Rechnung; dieser Abschnitt ist noch nicht angeglichen.


Die CFO hält für den Dauerbetrieb höchstens 20–30 T€ im Jahr für tragbar (CFO 2B 1.4). Die Tabelle zeigt ihre Obergrenzen je Posten und die Werte im Business Case (Stack A und andere Stacks):

| Posten | Grenze | Business Case | Beleg |
|---|---|---|---|
| Lizenzen und API | ≤ 12 T€ (≤ 1.000 €/Monat) | 1.020–5.580 € | CFO 1C 1.1; [Annahmen & Basiswerte](../../05%20L%C3%B6sungsans%C3%A4tze/2%20Auswahl/Annahmen%20%26%20Basiswerte.md) §7.2 |
| Externe Betreuung | ≤ 3 T€ | 3.000 € | CFO 2B 1.4 |
| Interne Kontrolle (Qualitätssicherung) | ~5 T€, gut 80 h | 4.950–5.362,50 € | CFO 2B 1.4, CFO 1B 3.4c |
| Schulung und Weiterentwicklung | ≤ 5 T€ | 0–5.000 € | CFO 2B 1.4 |
| Pflege durch Blanco | 2.340–3.120 € (3–4 h/Monat × 65 €/h) | 2.340–3.120 € | GF 1B 3.2a, CFO 1B 3.4d; eigener Posten nach CFO 1B 3.4b |
| **Summe** | **rund 28 T€** | **11.310–22.062,50 €** | `[errechnet]`, [Annahmen & Basiswerte](../../05%20L%C3%B6sungsans%C3%A4tze/2%20Auswahl/Annahmen%20%26%20Basiswerte.md) §8.4 |

Die Obergrenzen ergeben zusammen rund 28 T€ `[errechnet]`, also im Rahmen von 20–30 T€. Im Business Case sind es 11,3–22,1 T€, vor allem weil Lizenzen und API weit unter dem Dach bleiben. Die laufenden Kosten sinken nicht, wenn das System nur den Asbest-Teil macht: Kontrolle, Pflege, Betreuung und die festen Lizenzen für n8n und Supabase hängen nicht an der Zahl der Berichte ([Annahmen & Basiswerte](../../05%20L%C3%B6sungsans%C3%A4tze/2%20Auswahl/Annahmen%20%26%20Basiswerte.md) §8.4) `[errechnet]`. Die CFO zählt die Pflege als eigenen Posten neben der internen Kontrolle auf (CFO 1B 3.4b). Ob sich beide bei der Freigabe von Regeländerungen überschneiden, ist nicht geklärt; wir rechnen vorsichtig getrennt.

**Drei Kriterien der CFO** gelten zugleich: Die Einführung muss sich nach 12 Monaten rechnen, spätestens nach 18 (CFO 1B 3.4b). Die laufenden Kosten müssen **ab dem ersten Monat** des Dauerbetriebs durch den Nutzen gedeckt sein (CFO 2B 1.4). Und es müssen mindestens 400 PL-Stunden im Jahr frei werden (CFO 2B 1.5).

**Was die 400 Stunden decken** `[errechnet]`, Rechnung in [Annahmen & Basiswerte](../../05%20L%C3%B6sungsans%C3%A4tze/2%20Auswahl/Annahmen%20%26%20Basiswerte.md) §8.5:
- Die CFO sagt, mit 400 freigesetzten Stunden seien „knapp 30.000 Euro“ laufende Kosten gedeckt (CFO 2B 1.5). Das stimmt nur, wenn jede freigesetzte Stunde verkauft wird: 400 h × 72 € Deckungsbeitrag = 28.800 €.
- Neuer ist: Verkauft werden 60–70 % der freien Stunden (CFO 1B 3.4b). Bei Widersprüchen gilt die neuere Aussage. Dann bringen 400 h nur **17,3–20,2 T€**.
- Das deckt die laufenden Kosten im Business Case ab dem ersten Monat, **außer im ungünstigen Fall** (22,1 T€). Dort verletzen genau 400 h das Kriterium „ab dem ersten Monat gedeckt“. Die Obergrenzen von 28 T€ decken 400 h nicht; dafür bräuchte es 556–648 freigesetzte Stunden.
- Den Payback von 18 Monaten erreicht bei 400 h kein Fall. Dafür braucht es 515–858 Stunden, für 12 Monate 661–1.032 Stunden. ★ **Die 400 h sind eine Untergrenze, nicht das Ziel.**

**Was das für den Umfang heißt** `[errechnet]`, [Annahmen & Basiswerte](../../05%20L%C3%B6sungsans%C3%A4tze/2%20Auswahl/Annahmen%20%26%20Basiswerte.md) §8.3, §8.7:
- ★ **Asbest allein trägt sich nicht.** Bei 30 % Ersparnis erreicht ein Dauerbetrieb nur mit dem Asbest-Teil die 400 h erst, wenn der Asbest-Teil mehr als 52–56 % der Berichtsarbeit abdeckt. Den Payback in 12 Monaten erreicht er nie. 18 Monate schafft er nur im günstigen Fall und erst ab 67 %. Die laufenden Kosten deckt er im ungünstigen Fall nicht.
- **Der ganze Kurzbericht** kommt auf 9,6 Monate Payback im günstigen Fall, 12,2 im mittleren und 29,9 im ungünstigen. Die 12 Monate hält also nur der günstige Fall, die 18 Monate der günstige und der mittlere. Die laufenden Kosten deckt er in allen drei Fällen.
- Wie groß der Asbest-Anteil wirklich ist, beruht auf einer schwach begründeten Annahme. Er wird in Baseline und Pilot gemessen (UP8).
- Daraus folgt der Stufenplan in Abschnitt 3 `[Vorschlag]`.

Nicht in der Tabelle, aber in den Business Case gehören:
- **Einführung, einmalig:** 22.000–22.500 €. Die CFO nennt „rund 22.000 €“; gerechnet sind es 12.500 € interne Pilotzeit plus 10.000 € extern (CFO 1B 3.4b, CFO 1B 3.4d, CFO 1A 1.1, [Annahmen & Basiswerte](../../05%20L%C3%B6sungsans%C3%A4tze/2%20Auswahl/Annahmen%20%26%20Basiswerte.md) §8.4). Die 10.000 € sind eine Obergrenze, nicht der Startwert (CFO 1A 1.1). `[offen]` Der Ausbau vom Asbest-Teil zum ganzen Kurzbericht ist darin nicht beziffert ([Widersprüche & Datenlücken](../../04%20Probleme/Widerspr%C3%BCche%20%26%20Datenl%C3%BCcken.md) UR44). Für den ganzen Kurzbericht ist der Payback damit zu günstig gerechnet.
- **Azure-Abo oder größeres M365-Paket:** gibt es heute nicht. Setzt die Lösung es voraus, gehört es in die Kosten (CFO 1B 3.2e). Stack A braucht keins.
- `[offen]` Das allgemeine KI-Werkzeug (Abschnitt 12) hat noch keinen Kostenposten.

Gerechnet wird netto: Nutzen minus diese laufenden Kosten. Die Amortisation zählt ab Start des Dauerbetriebs, nicht ab Pilotstart (CFO 1B 3.4a, CFO 1B 3.4b). Die Rechnung selbst steht im Business Case.

---

## 11 Recht: EU AI Act

**Risikoklasse:** Das System ist kein Hochrisiko-System. Es fällt weder unter Anhang I noch unter Anhang III des AI Act. Nach der Einteilung der Vorlesung hat es minimales Risiko ([EU AI Act – Einordnung PoC](../../02%20Wissensbasis/Extern/EU%20AI%20Act%20%E2%80%93%20Einordnung%20PoC.md), Stufe A). Die Leitlinien der Kommission zu Art. 6 liegen bisher nur als Entwurf vor (ebd.). Am Asbest-Zuschnitt ändert das nichts.

**Neu prüfen bei neuem Zweck** `[Vorschlag]`: Jeder Ausbau mit neuem Zweck, etwa die Stufe Abfallmanagement im Plan des GF (GF 2B 1.5), braucht eine neue Einordnung.

**Was trotzdem Pflicht ist:** Art. 4, KI-Kompetenz. Er gilt seit 02.02.2025. Seit 27.07.2026 verlangt er, dass das Unternehmen Maßnahmen ergreift, aber kein bestimmtes Niveau (VO (EU) 2026/1744, [EU AI Act – Einordnung PoC](../../02%20Wissensbasis/Extern/EU%20AI%20Act%20%E2%80%93%20Einordnung%20PoC.md)). Das trifft auch die heutige inoffizielle Nutzung von ChatGPT (GF 1B 3.3a, GF 1B 3.3b). `[Vorschlag]` Eine kurze Schulung für alle, die das System oder das allgemeine KI-Werkzeug nutzen: was rein darf, was nicht, warum jeder Entwurf geprüft wird. Teilnehmerliste als Nachweis. Bezahlt aus dem Posten Schulung (≤ 5 T€, CFO 2B 1.4).

**Rolle von Schadinsky:** Baut Schadinsky das System selbst zusammen, ist das Unternehmen wohl nicht nur Betreiber, sondern auch Anbieter ([EU AI Act – Einordnung PoC](../../02%20Wissensbasis/Extern/EU%20AI%20Act%20%E2%80%93%20Einordnung%20PoC.md)).

`[offen]` **Art. 50 Abs. 2 (Kennzeichnung):** Offen ist, ob eine Kennzeichnung nötig wird, wenn das System Text erzeugt. Das betrifft nicht nur Bewertungstexte, sondern auch vorbefüllten Fließtext im Entwurf. Die Pflicht entfällt wahrscheinlich, soweit das System nur unterstützt und die Eingabedaten nicht wesentlich verändert (ebd., 2b). Bei unserem Zuschnitt (Ampel und Standardsätze, keine Bewertung, Abschnitt 2) ist eine Pflicht unwahrscheinlich, aber nicht abschließend geprüft.

**Was keine Pflicht ist:** KI-Inventar, Testsatz, Protokolle und das Freigabe-Gate empfehlen wir als gute Praxis aus der Vorlesung. Der AI Act verlangt sie für ein System mit minimalem Risiko nicht (Log #25).

---

## 12 KI-Regel und KI-Inventar

Die Geschäftsführung plant eine Seite KI-Regel: was rein darf, was nicht, wer verantwortlich ist. Entwurf von der CFO, Blick vom Datenschutzberater. Sie kommt unabhängig vom System (GF 1B 3.3b). Daneben soll ein offizielles Werkzeug für allgemeine Texte die inoffizielle Nutzung ablösen (GF 1B 3.3b).

Die Vorlesung verlangt ein KI-Inventar, ein Verzeichnis aller KI-Systeme (Governance, Folie 2 und Phase 1). `[Vorschlag]` Bei Schadinsky reicht dafür eine Tabelle unten auf der KI-Regel:

| System | Zweck | Verantwortlich | Daten | Anbieter, Serverort | Risikoklasse | Letzte Prüfung |
|---|---|---|---|---|---|---|
| Teilgutachten Asbest ja/nein (Berlin) mit Zwischenstand | Entwurf „Asbest ja/nein“ aus Laborberichten; Projektstatus für den PL | Blanco | Projektdaten, Probennummern, Laborwerte | Stack A: n8n Cloud, Mistral EU-Endpunkt, Supabase `eu-central-1`; EU-Bedingungen `[offen]` bis zur Prüfung (Abschnitt 5) | minimal (Einteilung der Vorlesung) | Datum des letzten Regressionstests |
| Allgemeines KI-Werkzeug | E-Mails, Formulierungen, Zusammenfassungen | `[offen]` | keine Namen, Adressen, Objektbefunde | `[offen]`, mit Firmenanmeldung, ohne Training | `[offen]` | – |

Die Spalte „Daten“ der zweiten Zeile übernimmt die heutige mündliche Regel des GF (GF 1B 3.3a). Welches Werkzeug es wird, soll unsere Empfehlung sagen (GF 1B 3.3b). Wer dafür verantwortlich ist, hat niemand gesagt.

---

## 13 Weiterentwicklung und Review

- **Ein Projekt zur Zeit.** Schadinsky führt nur ein internes Projekt gleichzeitig (GF 1B 1.6a). Ein zweiter Einsatzbereich kommt erst nach dem Go für den ersten. `[Vorschlag]` Der Ausbau zum ganzen Kurzbericht (Stufe 2a) ist kein neues Projekt, sondern die nächste Stufe desselben Systems `[abgeleitet]`. `[offen]` Die KI-Regel kommt laut GF unabhängig vom System (GF 1B 3.3b). Ob die Einführung des allgemeinen Werkzeugs als zweites Projekt zählt, ist nicht geklärt.
- **Anbindung bei Wachstum.** Im Dauerbetrieb reichen zunächst Exporte und Dateien. Die Anbindung an bauAV ist die letzte Stufe im Plan des GF (GF 2B 1.5). Werden bauAV, mobiplan, die Regeltabelle und mehrere Labore dann live angebunden, spricht die Rechnung der Vorlesung für einen zentralen Knoten statt Einzelschnittstellen (m + n statt m × n, z. B. über MCP; Impuls 3, Folien 14–19). `[Vorschlag]` Ob bauAV eine Schnittstelle bietet, ist offen ([bauAV – Schnittstellen für KI](../../02%20Wissensbasis/Extern/bauAV%20%E2%80%93%20Schnittstellen%20f%C3%BCr%20KI.md)).
- **Jährlicher Review** `[Vorschlag]`: GF, CFO und Blanco sehen sich einmal im Jahr die Kennzahlen aus Abschnitt 9 an und entscheiden: weiter, ausbauen oder stilllegen (Governance, Phase 5).
- **Ausstieg:** `[Vorschlag]` Monatlich kündbar wie im Pilot (Abschnitt 7). Vor Vertragsschluss klären, wie Vorlagen, Regeln und Protokolle exportiert und die Daten gelöscht werden (Abschnitt 5, Vertragsende).

---

## Was noch fehlt, bevor das Kapitel fertig ist
1. **Typ festlegen (UR45)** und die Abschnitte 6 und 7 daran anpassen. Entscheidung des Teams.
2. Asbest-Regel entscheiden ([Entscheidungsvorlage Asbest-Regel](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Entscheidungsvorlage%20Asbest-Regel.md) §4) und den Stufenplan Asbest → ganzer Kurzbericht bestätigen ([Entscheidungslog](../../01%20Auftrag%20%26%20Projekt/Entscheidungslog.md) „Offene Entscheidungen“).
3. Folie 22 (vier Organisationsformen) auslesen und Abschnitt 4 dagegen prüfen.
4. Prompt des Asbest-PoC nach dem Gesamtlauf als Anhang einfügen (Abschnitt 6).
5. Erfüllung der drei EU-Bedingungen für Stack A belegen, sobald das Team den Stack für den Pilot bestätigt (Abschnitt 5, K3, Log #24).
6. Kernsätze (★) in den Haupttext des Berichts übernehmen; das Kapitel selbst geht in den Anhang.
7. Zweite Prüfung durch den Prüfer nach der Überarbeitung vom 12.12. (erste Prüfungen: 05.12. und 11.12., [Prüfprotokoll](../../01%20Auftrag%20%26%20Projekt/Pr%C3%BCfprotokoll.md)).
8. Go/No-Go-Vorlage für den GF auf einer Seite (GF 1A 1.3). Sie fasst Abschnitte 3, 9 und 10 zusammen, gehört aber zum Business Case.

> **Hinweis:** Überarbeitung 12.12.2026
> Nach der Prüfung vom 11.12. ([Prüfprotokoll](../../01%20Auftrag%20%26%20Projekt/Pr%C3%BCfprotokoll.md), „Prüfung 11.12.2026 (2)“) auf den PoC-Umfang Asbest-Berlin mit Zwischenstand umgestellt (S1). S2 bleibt offen bis zur Entscheidung über UR45. Eingearbeitet: M1–M3, M5–M9 und die leichten Mängel L1–L16, soweit sie das Kapitel betreffen. M1 steckt noch in [Leitplanken für KI-Agenten](../../05%20L%C3%B6sungsans%C3%A4tze/2%20Auswahl/Leitplanken%20f%C3%BCr%20KI-Agenten.md) §1.

> **Hinweis:** Persona-Sichten 05.12.2026
> Blanco, CFO und GF (simuliert) haben den Entwurf gelesen. Eingearbeitet wurde nur, was im Volltext belegt ist: Vier-Augen-Prinzip (BL 1A 1.5), zwei fehlende Abbruchkriterien (GF 1B 3.1a), SharePoint-Fassung (BL 1B 3.1), Gelb-Fälle (BL 1B 3.4b, 3.5a), Stufenplan GF ≠ Autonomie-Stufen (GF 2B 1.5), Pflege als eigener Posten (CFO 1B 3.4b), Vertragsbedingungen nur für den Pilot belegt, GF-Messgrößen (GF 2B 1.2), Einführungskosten und Azure (CFO 1B 3.4b, 3.2e). Simulierte Aussagen sind nicht übernommen.

Siehe auch: [Prüfraster Dauerbetrieb](../../05%20L%C3%B6sungsans%C3%A4tze/4%20Dauerbetrieb/Pr%C3%BCfraster%20Dauerbetrieb.md), [Leitplanken für KI-Agenten](../../05%20L%C3%B6sungsans%C3%A4tze/2%20Auswahl/Leitplanken%20f%C3%BCr%20KI-Agenten.md), [KI-Governance & EU AI Act](../../02%20Wissensbasis/Methodik/KI-Governance%20%26%20EU%20AI%20Act.md), [Checkliste für KI-Agenten](../../02%20Wissensbasis/Methodik/Checkliste%20f%C3%BCr%20KI-Agenten.md), [Impuls 3 – Einbettung KI-Agent](../../02%20Wissensbasis/Methodik/Impuls%203%20%E2%80%93%20Einbettung%20KI-Agent.md), [Annahmen & Basiswerte](../../05%20L%C3%B6sungsans%C3%A4tze/2%20Auswahl/Annahmen%20%26%20Basiswerte.md), [Datenvertrag Team-PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Datenvertrag%20Team-PoC.md)
