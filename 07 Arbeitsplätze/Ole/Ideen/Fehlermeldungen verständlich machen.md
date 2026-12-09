---
typ: idee
tags: [idee, poc, n8n, fehlerbehandlung, nutzerfreundlichkeit, entwurf]
besitzer: Ole
stand: 2026-12-09
status: in Oles Workflow eingebaut, ungetestet
---

# Idee: Fehlermeldungen für Nicht-Techniker verständlich machen

## Problem
Wenn ein automatischer Ablauf abbricht, meldet n8n etwa „NodeApiError: 401 Unauthorized“. Diese Meldung steht nur in n8n, und niemand bekommt sie zugeschickt. Eine Sachbearbeiterin ohne Technikkenntnisse kann damit nichts anfangen. Im Dauerbetrieb muss aber genau diese Person merken, dass etwas nicht läuft, und wissen, was zu tun ist.

Es gibt zwei Arten von Problemen:

| Art | Beispiel | Lösung |
|---|---|---|
| Inhaltlicher Problemfall | Wert steht so nicht im Dokument, kein Projekt gefunden | Problem-Mail. Die KI stuft jedes Problem ein und bewertet es (Knoten *KI bewertet Problem* im Labor-Eingang) |
| Technischer Fehler | Zugang zu Mistral abgelaufen, OneDrive nicht erreichbar | **diese Idee:** Fehler-Zweig im selben Workflow |

## Lösung
Eigener Zweig **„Fehlermeldung“** direkt in *Labor-Eingang (Ole) v2*, kein separater Workflow:

1. **Ablauf gestoppt:** Der Fehler-Auslöser startet automatisch, sobald ein Knoten im selben Workflow abbricht. Enthält ein Workflow einen Fehler-Auslöser, nutzt n8n ihn ohne weitere Einstellung als eigenen Fehler-Workflow.
2. **Fehler aufbereiten:** Eine feste Liste übersetzt den Knotennamen in einen Arbeitsschritt, zum Beispiel *Mistral OCR* in „Mistral erkennt den Text im PDF“. Die Art des Fehlers wird grob erkannt: Zugang, nicht erreichbar, Kontingent, nicht gefunden oder sonstiges.
3. **KI erklärt Fehler:** Die KI schreibt in einfacher Sprache vier Punkte:
   - Was ist passiert?
   - Was bedeutet das?
   - Was ist zu tun?
   - Wer kümmert sich?

   Sie soll keine Fachbegriffe verwenden und keine Ursachen erfinden.
4. **Mail an die Sammeladresse:** Oben steht die Erklärung, unten die technischen Angaben für die Betreuung, also Knoten, Rohmeldung und Link zum Lauf.

Fällt die KI aus, steht statt ihrer Erklärung ein fester Standardtext passend zur Fehlerart in der Mail. Die Rohmeldung ist immer dabei, eine Meldung geht also nicht verloren.

**Flo und Jassin:** Wenn ihre Teile mit Oles Workflow zusammengeführt werden, deckt der Zweig sie automatisch mit ab. Ihre Arbeitsschritte kommen dann in die Liste `SCHRITTE` im Knoten *Fehler aufbereiten*. Ohne Eintrag erscheint in der Mail der Knotenname.

## Grenzen
- Der Fehler-Workflow läuft nur bei **aktiven** Workflows. Bei Testläufen per Klick erscheint der Fehler weiter direkt in n8n.
- Bei einem Abbruch kennt n8n nicht sicher, welcher Bericht betroffen war. Den Bericht findet man über den Link zum Lauf.
- Bricht der Versand der Fehler-Mail selbst ab (Outlook-Zugang abgelaufen), kommt keine Meldung an. Dafür bräuchte es einen zweiten Meldeweg.
- Welche KI erklärt, legt der Schalter *KI wählen* fest (`claude` oder `mistral`). Weil der Fehlerlauf *KI wählen* nicht ausführt, liest *KI-Modell wählen (Erklärung)* den eingestellten Wert direkt aus dem Knoten. Fehlt er, nimmt sie Claude. Fehlermeldungen können Dateinamen enthalten. Mit echten Daten muss deshalb nach Issue #14 `mistral` eingestellt sein. Ungetestet: ob das Auslesen im Fehlerlauf klappt.

## Einordnung für den Bericht
- **Agent oder Workflow (Prüffrage 2):** Das ist ein Workflow mit einem KI-Schritt, kein Agent. Der Ablauf steht fest, die KI formuliert nur.
- **Bezug zum Auftrag:** Schritt 4, Eckpunkte für den Dauerbetrieb, Teil Betrieb und Überwachung. Ohne verständliche Fehlermeldung braucht der Dauerbetrieb jemanden, der n8n regelmäßig kontrolliert.
- **Kosten:** Ein KI-Aufruf je Abbruch. Bei seltenen Abbrüchen ist das vernachlässigbar. *Annahme*, nicht gemessen.

## Code
`Konzepte/n8n/Testbereich/Code/`:
- `fehler.js` (Fehler aufbereiten)
- `mailtext.js` (Mail-Text bauen)
- `test_fehler.js` (8 Tests)
