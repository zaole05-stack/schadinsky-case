---
typ: notiz
tags: [poc, n8n, grenzwerte, präsentation]
stand: 2026-12-15
---

# Notizen für Präsentation und Aufräumen des Workflows

Gesammelt beim Durchgehen des Workflows [[Bauplan Grenzwert-Pfad|Jassin – Grenzwerte ermitteln und vergleichen]] am 15.12.2026. Punkt 1 und 3 betreffen nur die Darstellung. Punkt 2 betrifft den echten Betrieb, die Bewertungslogik bleibt dabei gleich.

| # | Punkt | Was tun | Hinweis |
|---|---|---|---|
| 1 | Unter dem Recherche-Agenten stehen zwei weiße Kästchen (Steckplätze „Memory“ und „Tool“). Sie lenken ab und sind für die Erklärung unnötig. | Für die Präsentation wegmachen. | n8n blendet freie Steckplätze immer ein, löschen lassen sie sich nicht. Möglich: im Screenshot wegschneiden oder kurz sagen „freie Steckplätze, bewusst leer“. |
| 2 | Der Knoten „Testauswertung“ tut bei echten Daten nichts, er reicht das Paket nur durch. Was an Flo und Carlo geht, steht schon fertig in „Ausgabe (JSON)“. | Im echten Betrieb weglassen. Dasselbe gilt für „Testlauf starten“ und „Testfälle“. | Gefahrlos: Ohne den Knoten ist „Ausgabe (JSON)“ der letzte Knoten, und dessen Ausgabe geht an Flos Workflow zurück. Die Testknoten aber nicht ganz löschen, sondern in einer Testkopie des Workflows behalten. Nach jeder Änderung an Regeln oder Code sollten die 66 Testfälle wieder laufen. |
| 3 | Der lila Kasten (Recherche-Agent) wirkt eng und unaufgeräumt, die Linien kreuzen sich. | Knoten für die Präsentation weiter auseinanderziehen. | Nur die Position ändern, nicht die Verbindungen. Die Reihenfolge der Zweige hängt an der Lage auf der Arbeitsfläche (execution order v1), deshalb die Zeilen oben und unten nicht vertauschen. Danach einmal Testlauf. |
