---
typ: methodik
tags: [methodik, agent, definition, vorlesung]
quelle: "99 Quellen – IuKWI_WS2627 Vorgehensmodell, Folie 3"
quelldateien:
  - "[[99 Quellen/Case & Vorlesung/IuKWI_WS2627 Vorgehensmodell.pdf]]"
---

# KI-Agent vs. Chatbot vs. Workflow

Begriffsabgrenzung aus der Vorlesung (Pohland, Folie „Was ist ein AI Agent?“).

| | Chatbot | Workflow | AI Agent |
|---|---|---|---|
| Was er tut | beantwortet Fragen in natürlicher Sprache, **führt keine Aktionen aus** | führt einen **fest programmierten Ablauf** Schritt für Schritt aus | bekommt ein **Ziel** und entscheidet selbst, welche Schritte nötig sind |
| Wissen / Steuerung | weiß nur, was im Prompt oder Trainingswissen steht | Entwickler legt **jede Verzweigung vorher** fest | ruft **Werkzeuge** auf, **bewertet Ergebnisse** und **korrigiert sich** |
| Folien-Beispiel | FAQ-Bot erklärt die Retourenfrist | Mail eingegangen → Ticket anlegen → Eingangsbestätigung | liest die Mail, ermittelt die Bestellung, prüft den Versand |

> [!important] Faustregel des Dozenten
> „Ein Agent lohnt sich erst, wenn der Lösungsweg vorher nicht feststeht. Steht er fest, ist ein klassischer Workflow billiger, schneller und leichter zu testen.“

## Übertragen auf Schadinsky (eigene Einordnung)

> [!warning] Keine Quelle für Einstufungen
> Diese Tabelle ist eine Einordnung des Teams, keine Vorlesungsquelle. Seit 25.11.2026 gilt für Einstufungen der Maßstab in [[Schwachstellen]] (Kopfbox): Agent nur bei einem belegten internen Schritt mit offenem Weg, den eine Maschine übernehmen darf. Abweichung: Das Lesen der Laborberichte ist dort Workflow (S01), der offene Teil steht als Klärfall in S50.
| Aufgabe | Typ | Begründung |
|---|---|---|
| Analyse wird bald 1 Jahr alt → Warnung | **Workflow** | feste Regel, Datum + Schwelle |
| Laborwert > Grenzwert → markieren | **Workflow** | Tabellenvergleich |
| Mengenbilanz pro Nachweis | **Workflow** | Summe Begleitscheine vs. EN |
| „Welcher Grenzwert gilt für PAK in BB?“ | **Chatbot / RAG** | Frage-Antwort mit Quelle |
| Laborbericht (unbekanntes Layout) lesen, Proben den mobiplan-Räumen zuordnen, Lücken erkennen und nachfragen | **Agent** | Weg hängt vom Dokument ab |
| Entsorger finden, Absagen auswerten, Alternativen suchen, Nachforderung der SBB beantworten vorbereiten | **Agent** | offener Lösungsweg, mehrere Akteure (→ [[Praxisbeispiel EPS-Dämmung mit HBCD]]) |

> [!warning] Falle für die Präsentation
> Ein „Agent“, der nur Daten abtippt und Grenzwerte vergleicht, ist nach dieser Definition ein **Workflow mit KI-Extraktion**. Der Dozent wird fragen, wo der Agent **entscheidet**. Ein gutes Konzept kombiniert beides: deterministische Prüfschritte als Werkzeuge, die der Agent aufruft.

> [!tip] Vorauswahl-Baum
> Impuls 2 enthält einen Entscheidungsbaum mit fünf Fragen, u. a. „Sind 90 % Genauigkeit akzeptabel?“ → [[Impuls 2 – KI-Agents (Bausteine & Tools)]]

Siehe auch: [[Kandidaten Einsatzbereiche]], [[Business Benefit & AI Benefit Matrix]], [[Vorgehensmodell]], [[Impuls 3 – Einbettung KI-Agent]] (CoT vs. ReAct)
