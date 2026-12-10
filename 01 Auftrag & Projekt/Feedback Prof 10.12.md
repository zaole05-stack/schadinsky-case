---
typ: projekt
tags: [projekt, feedback, dozent, abgabe, poc]
stand: 2026-12-10
---

# Feedback Prof 10.12.2026

Mündliches Feedback im Unterricht, mitgeschrieben vom Team. Gilt als gesetzt (Entscheidungslog #26), zitiert als `Prof 10.12.`. Eigene Schlüsse sind als `[abgeleitet]` markiert.

## 1 Schriftliche Leistung
- **Umfang:** 10.000 Zeichen. Kein Template.
- **Leser ist der GF, und der hat keine Zeit.** Stichwort „Elevator-Pitch“.
- Keine strengen Regeln des wissenschaftlichen Arbeitens, aber eine grundlegende Form.
- Kernbotschaft nachvollziehbar und kompakt.
- Für Nachfragen: Verweise geben, wo man nachlesen kann (Anhang, Vault).

`[abgeleitet]` 10.000 Zeichen sind etwa 3–4 Seiten. Business Case, Agent-oder-Workflow-Begründung und Dauerbetrieb müssen darin je auf wenige Absätze passen. Details wandern in Anhänge. Offen: mit oder ohne Leerzeichen, zählen Anhänge mit?

## 2 Zum Modell (PoC-Prozess)
- **Input- und Output-Daten je Schritt ergänzen.** `[abgeleitet]` Das ist der [[Datenvertrag Team-PoC]] in lesbarer Form.
- **Teilgutachten reicht.** Konkreter Auftrag, z. B. „Asbest ja oder nein“. Genau dafür bauen wir den Workflow.
- **Gesamtgutachten / Schadstoffkataster** mit mehreren Teilberichten betrifft das ganze Projekt. Das ist eine mögliche **Erweiterung des PoC** (Ausblick, Elevator-Pitch).
- **Zwischenbericht / Zwischenstand einbauen.** Der aktuelle Stand eines Projekts soll abrufbar sein, z. B.:
  - Begehung fand statt
  - Proben ans Labor
  - Proben zurück
  - Laborberichte noch nicht eingegangen
- **Warum wichtig:** In der Praxis fragt der Kunde ständig nach. Der PL muss heute manuell nachsehen. Ziel: mit einem Klick Überblick für den PL.

## 3 Business Case
- Kosten nicht vergessen.

## 4 Grenzwerte
- Für PoC und Pilot **nur Berlin**. Erweiterung später möglich.
- Gleiches ggf. für **Objekttypen** (noch offen, ob und welche).

## Entscheidung des Teams
„Asbest ja/nein“ ist der **feste Umfang** des PoC, nicht nur ein Beispiel (Entscheidungslog #29).

## Folgen für das Team `[abgeleitet]`
| Punkt | Folge | Betrifft |
|---|---|---|
| 10.000 Zeichen, GF-Leser | Bericht neu zuschneiden: Kernbotschaft, Empfehlung, Zahlen, Verweise. Lange Textbausteine (z. B. [[Kapitel Dauerbetrieb – Textbausteine]]) nur noch als Anhang | P4 Bericht |
| I/O je Schritt | Prozessbild mit Ein- und Ausgabe je Station | Datenvertrag, Folien |
| Teilgutachten | Scope des Durchstichs verkleinert. Entscheiden, welcher Auftragstyp (Asbest ja/nein?) | alle Stränge |
| Zwischenstand | neue Funktion, bisher nicht im Schwachstellen-Register. Statusfelder (`ausstehend` usw.) sind die Datenbasis | Elouan (Oberfläche), Ole/Flo (Status), Analyst (neue Schwachstelle) |
| nur Berlin | Brandenburg aus Regeltabelle und Tests nehmen | Jassin |
| Kosten | Business Case braucht Kostenseite (Lizenzen, API, Aufbau, Betrieb) gegen die CFO-Kriterien | P4 |
