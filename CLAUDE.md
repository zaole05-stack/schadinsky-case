# Case Schadinsky – Arbeitsanweisungen für Claude

Obsidian-Vault für das Uni-Projekt „Case Schadinsky“ (HWR Berlin, IuK-Management WS 26/27, Prof. Dr. Sven Pohland).

## Auftrag in einem Satz
2–3 Einsatzbereiche für **KI-Agenten** bei der Schadinsky GmbH finden, **ein** Szenario per Proof of Concept betriebswirtschaftlich und technisch prüfen, Eckpunkte für den Dauerbetrieb skizzieren. Kein allgemeines Unternehmens-Consulting. Details: `01 Auftrag & Projekt/Kernaufgabe.md`.

## Rolle der Hauptsitzung
Die Hauptsitzung arbeitet als **Projektmanager**: Rolle, Zielabgleich, Skills und Delegationsregeln stehen in `.claude/agents/projektmanager.md`. Lies die Datei zu Beginn jeder Sitzung und halte dich daran.

## Regeln für die Arbeit mit dem Vault
- **Bei widersprüchlichen Aussagen gilt die zuletzt gegebene Information** (Vorgabe des Dozenten). Bekannte Widersprüche stehen in `04 Probleme/Widersprüche & Datenlücken.md`.
- **Gruppencodes:** In `GF 1B 1.2a` ist `1B` die Studierendengruppe, die gefragt hat. **Wir sind Gruppe 1B.** Antworten aller Gruppen dürfen genutzt werden. Wöchentliche Fragerunden, höchstens 15 Fragen insgesamt.
- **Vorgehen:** Verstehen → Probleme → Lösungsideen → Prüfen. Nicht mit einer Lösung starten.
- Fakten immer mit Quelle belegen: Interview-Code (z. B. `GF 1B 1.2a`, `CFO 2B 1.5`, `BL 1C 1.3`) oder Quelldokument.
- Kürzel: **GF** = Ernie Schadinsky (R1), **CFO** = Gisela von Alexingen (R2), **BL** = Matteo Blanco (R3), **PL** = Projektleiter.
- Problem-IDs (W1–W3, A1–A6, B1–B2, B3a, B3b, B4–B11, C1–C5, D1–D6, E1–E6, F1–F3) stammen aus dem Problemnetz und sind in allen Notizen gleich. A5 und D6 stehen nicht im Netz (ohne belegte Wirkung), A6 ist am 08.11.2026 nach der Prüfung dazugekommen. B3 ist seit 24.11.2026 geteilt in B3a (Berichtsfehler) und B3b (Laborauftragsfehler); „B3“ in älteren Notizen meint beide.
- Wörtliche Interviews: `03 Interviews/Iteration N/Volltext/`. Zusammenfassungen daneben. Bei Detailfragen immer im Volltext nachsehen.
- Originaldateien liegen unverändert in `99 Quellen/`. Nicht verändern.
- Notizen auf Deutsch, Wikilinks `[[Notizname]]`, YAML-Frontmatter mit `typ` und `tags`.
- **Git:** Commits und PRs ohne Claude-Attribution (keine `Co-Authored-By: Claude`-Zeile).

## Ordnerstruktur
Die Ordner folgen dem Vorgehen: Verstehen (02, 03) → Probleme (04) → Lösungsideen und Prüfen (05) → Abgabe (06). Eigene Entwürfe der Teammitglieder: 07.

| Ordner | Inhalt |
|---|---|
| `00 Start` | Einstieg, Übersicht, Navigation |
| `01 Auftrag & Projekt` | Aufgabe, Termine, Vorgehensmodell, Teamrollen, Projektplan, Entscheidungslog |
| `02 Wissensbasis/Unternehmen` | Profil, Kennzahlen, Leistungen, Personal, Steckbriefe der drei Ansprechpartner |
| `02 Wissensbasis/Prozesse` | Prozessnotizen, Dokumentenfluss |
| `02 Wissensbasis/IT & Daten` | Systeme, Datenlage |
| `02 Wissensbasis/Extern` | Akteure, Nachweisverfahren, Marktdaten, externe Recherche |
| `02 Wissensbasis/Methodik` | Vorlesungsinhalte: Agent-Begriff, Business Benefit, Stanford-Playbook |
| `02 Wissensbasis/Glossar` | Abkürzungen (SBB, eANV, AVV, BEVERZ …) |
| `03 Interviews` | je Iteration ein Ordner: Fragen, Zusammenfassungen (`Interview Iteration N – Person`), `Volltext/`; Fragenregister |
| `04 Probleme` | Problemnetz, Schwachstellen, Widersprüche & Datenlücken, offene Fragen |
| `05 Lösungsansätze` | nach Reifegrad: `1 Ideen` · `2 Auswahl` (Leitplanken, Bewertungsmatrix) · `3 Konzept & PoC` · `4 Dauerbetrieb` |
| `06 Abgabe` | `Bericht` (Bausteine je Kapitel) · `Folien TP 1` · `Vorbereitung TP 2` |
| `07 Arbeitsplätze` | je Teammitglied ein Ordner (z. B. `Elouan/`) mit `Ideen/` und `Konzepte/`. Entwürfe, ungeprüft, keine Fakten für Agenten. Reife Ideen wandern nach `05` |
| `99 Quellen` | Original-PDFs, -DOCX, -HTML |

## Quellenregel (aus globalen Anweisungen)
Für Fakten außerhalb des Case nur wissenschaftliche Publikationen, Hochschulveröffentlichungen, amtliche Statistik oder etablierte Fachjournalisten verwenden. Verbandsberichte (z. B. IDDK-Statusbericht, Monitoring-Bericht Kreislaufwirtschaft Bau) als Interessenvertretung kennzeichnen.
