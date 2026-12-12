# Case Schadinsky – Arbeitsanweisungen für Codex

Obsidian-Vault für das Uni-Projekt „Case Schadinsky“ (HWR Berlin, IuK-Management WS 26/27, Prof. Dr. Sven Pohland).

## Auftrag in einem Satz
2–3 Einsatzbereiche für **KI-Agenten** bei der Schadinsky GmbH finden, **ein** Szenario per Proof of Concept betriebswirtschaftlich und technisch prüfen, Eckpunkte für den Dauerbetrieb skizzieren. Kein allgemeines Unternehmens-Consulting. Details: `01 Auftrag & Projekt/Kernaufgabe.md`.

## Rolle der Hauptsitzung
Die Hauptsitzung arbeitet als **Projektmanager**: Rolle, Zielabgleich, Skills und Delegationsregeln stehen in `.Codex/agents/projektmanager.md`. Lies die Datei zu Beginn jeder Sitzung und halte dich daran.

## Regeln für die Arbeit mit dem Vault
- **Bei widersprüchlichen Aussagen gilt die zuletzt gegebene Information** (Vorgabe des Dozenten). Bekannte Widersprüche stehen in `04 Probleme/Widersprüche & Datenlücken.md`.
- **Gruppencodes:** In `GF 1B 1.2a` ist `1B` die Studierendengruppe, die gefragt hat. **Wir sind Gruppe 1B.** Antworten aller Gruppen dürfen genutzt werden. Wöchentliche Fragerunden, höchstens 15 Fragen insgesamt.
- **Vorgehen:** Verstehen → Probleme → Lösungsideen → Prüfen. Nicht mit einer Lösung starten.
- Fakten immer mit Quelle belegen: Interview-Code (z. B. `GF 1B 1.2a`, `CFO 2B 1.5`, `BL 1C 1.3`) oder Quelldokument.
- Kürzel: **GF** = Ernie Schadinsky (R1), **CFO** = Gisela von Alexingen (R2), **BL** = Matteo Blanco (R3), **PL** = Projektleiter.
- Problem-IDs (W1–W3, A1–A4, B1–B11, C1–C5, D1–D5, E1–E6, F1–F3) stammen aus dem Problemnetz und sind in allen Notizen gleich.
- Wörtliche Interviews: `03 Interviews/Iteration N/Volltext/`. Zusammenfassungen daneben. Bei Detailfragen immer im Volltext nachsehen.
- Originaldateien liegen unverändert in `99 Quellen/`. Nicht verändern.
- Notizen auf Deutsch, Wikilinks `[[Notizname]]`, YAML-Frontmatter mit `typ` und `tags`.
- **Git:** Commits und PRs ohne Codex-Attribution (keine `Co-Authored-By: Codex`-Zeile).

## Ordnerstruktur
| Ordner | Inhalt |
|---|---|
| `00 Start` | Einstieg, Übersicht, Navigation |
| `01 Auftrag` | Aufgabe, Termine, Vorgehensmodell, Teamrollen |
| `02 Unternehmen` | Profil, Kennzahlen, Leistungen, Personal, IT, Prozesse |
| `03 Personen` | Steckbriefe der drei Ansprechpartner |
| `04 Interviews` | Iteration 1: Zusammenfassungen + `Volltext/` |
| `05 Analyse` | Problemnetz, Leitplanken für KI, Kandidaten, offene Fragen |
| `06 Branche & Umfeld` | Akteure, Nachweisverfahren, Marktdaten |
| `07 Methodik` | Vorlesungsinhalte: Agent-Begriff, Business Benefit, Stanford-Playbook |
| `08 Glossar` | Abkürzungen (SBB, eANV, AVV, BEVERZ …) |
| `99 Quellen` | Original-PDFs, -DOCX, -HTML |

## Quellenregel (aus globalen Anweisungen)
Für Fakten außerhalb des Case nur wissenschaftliche Publikationen, Hochschulveröffentlichungen, amtliche Statistik oder etablierte Fachjournalisten verwenden. Verbandsberichte (z. B. IDDK-Statusbericht, Monitoring-Bericht Kreislaufwirtschaft Bau) als Interessenvertretung kennzeichnen.

## Tool-Inventar (Kostenrechnung)
Am Ende jeder Sitzung `python3 .github/tool-inventar/chat_sammler.py` ausführen. Es hält fest, über welche Tools und KI-Modelle im Chat gesprochen wurde (nur kurze Auszüge, Schlüssel geschwärzt), und schreibt nach `.github/tool-inventar/chats/`. Claude Code macht das per Hook automatisch.
