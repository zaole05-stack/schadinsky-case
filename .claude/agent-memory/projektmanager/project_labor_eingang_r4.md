---
name: project-labor-eingang-r4
description: Stand von Oles n8n-Workflow „Labor-Eingang (Ole) v2“ nach Analyse Runde 4 (11.12.2026) – was umgesetzt, was nie gelaufen, was Ole entscheiden muss
metadata:
  type: project
---

Oles n8n-Workflow „Labor-Eingang (Ole) v2“ (ID `X1GclAl0H6JjZSwG`) wurde am 10./11.12.2026 analysiert (Runde 4) und von einer Opus-Sitzung umgebaut. Live-Version danach: `732c4a42` („Runde 4: Kommentar-Nummern“). Auftragszettel und Protokoll: `07 Arbeitsplätze/Ole/Konzepte/n8n/Analyse Labor-Eingang v2 – Runde 4 (10.12. abends).md` (Abschnitt 9 Umsetzung, Abschnitt 10 meine Gegenprüfung).

Stand 11.12.: nur per Unit-Test und Repo-Live-Vergleich geprüft. Kein Lauf in n8n seit Nr. 28 (10.12.), Workflow inaktiv, nichts committet. Durchlauftest (7 Fälle) nicht gefahren, Soll-Dateien leer.

Stand 13.12.: Kein Commit am Workflow seit `30cff12` (11.12. früh). Soll-Dateien und `protokoll.csv` weiter leer. Live-Stand am 13.12. abends geprüft (n8n-Zugang ging wieder): Version `732c4a42`, alle 50 Knoten, Verbindungen und 16 Code-Knoten gleich dem Repo (`Testbereich/Code/`, Export „Live-Stand Runde 4“). Unveröffentlicht, inaktiv, letzter Lauf weiter Nr. 28 (10.12. 13:40). In Lauf 28 kommt „Ergebnis-CSV speichern“ nicht vor, die KI-Einschätzung fiel aus. `Testbereich/live/*.js` ist trotz Namen die veraltete Kopie. Seitdem sind Asbest-Regel (`f8286ea`) und Kapitel Dauerbetrieb (`5febe55`) am Workflow vorbeigezogen: `asbest_befund`, `medium_labor`, `version`, `verfahren_labor`, Status `klaerung` fehlen; „Spuren“ wird `positiv` ohne Kennzeichnung; das Kapitel verspricht „kein E-Mail-Versand“, „ein KI-Schritt“, Mistral EU + Supabase, der Workflow hat zwei Sendeknoten, drei KI-Schritte, Claude + OneDrive. Ole hat am 13.12. die Empfehlung bekommen: erst Fall A laufen lassen, dann anpassen; Abweichungen zum Kapitel als PoC-Grenze benennen statt nachbauen.

Stand 13.12. mittags, auf Oles Auftrag „passe den workflow an den datenvertrag an“: Live-Version jetzt `f80316eb` („Datenvertrag Team-PoC umgesetzt“). Geändert nur vier Knoten: „Werte prüfen“, „Zuordnen und eintragen“ (Code), „KI liest Bericht“ (Schema), „Claude liest PDF“ (Prompt). CSV hat 33 Spalten: `medium` heißt `medium_labor`, neu hinten `version`, `asbest_befund`, `verfahren_labor`, `klaerung_grund`; Status `vollstaendig`/`ausstehend`/`klaerung` statt `eingetragen`. Live = Repo geprüft, Tests grün (außer Altbestand `test_b.js`), Export und Schnittstellen-Notiz nachgezogen. Rückweg: Version `732c4a42` wiederherstellen. Weiter kein Lauf in n8n, nichts committet. Der Datenvertrag ist nur Entwurf (nicht abgezeichnet). Offen fürs Team: vier `wert_art`-Werte außerhalb des Vertrags, Pflichtfelder bleiben leer, wenn der Bericht sie nicht nennt, Korrekturbericht ersetzt alle alten Zeilen, Parallelproben nicht geprüft, Jassins `kern.js` liest `ergebnis_roh` und kein `asbest_befund`. Liste steht in der Schnittstellen-Notiz unter „Offen“.

**Why:** Ohne Durchlauf gibt es zur Abgabe am 16.12. keine Kennzahl für den PoC. Der PDF-Weg (einziger belegt funktionierender Weg) wurde auf `simplify: false` umgestellt, ohne Lauf.

**How to apply:** Bei Fragen zum Workflow zuerst prüfen, ob inzwischen ein Lauf existiert (`search_workflow_executions`). Erster Lauf muss Fall A sein. Offene Entscheidungen von Ole: R4-07 (Gegenprobe manuelle Ablage), R4-10 (Filter „ungelesen“), Altdateien löschen, Commit. Der Baustein ist ein Workflow mit KI-Extraktion, kein Agent, siehe [[project-workflow-erlaubt]]. Mistral ist geparkt (kein Zugang); Schalter „KI wählen“ nicht auf `mistral` stellen.
