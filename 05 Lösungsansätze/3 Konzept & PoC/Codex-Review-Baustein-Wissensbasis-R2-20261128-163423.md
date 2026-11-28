🟡 Die Überarbeitung behebt zentrale Fehlannahmen; Datenweg, technische Nachweise und verbindliche Testplanung bleiben offen.

| Mangel-Nr | behoben/teilweise/nicht | Kurzbegründung |
|---|---|---|
| 1 | teilweise | Grün verlangt jetzt eine ausdrückliche Eintragsfreigabe. Berichtfreigabe und K1-Rückmeldung sind sauber getrennt. Bei den zulässigen Prüfern bleibt ein Widerspruch. |
| 2 | teilweise | Filter gelten für alle Eingänge, einschließlich Mailketten und Anhängen. Freigabeliste und Stopp sind ergänzt. Rechte, Anonymisierung und der gesamte Datenweg bleiben ungeklärt (Z. 40–46, 94). |
| 3 | teilweise | Pflichtfelder, feste IDs, abhängige Einträge und Prüfausfälle sind berücksichtigt. Übersehene Abhängigkeiten sind damit noch nicht abgesichert. Postgres-Betriebsregeln bleiben offen (Z. 135–143, 170). |
| 4 | teilweise | Werkzeuggrenzen sind richtig eingeordnet. Word-, Such- und Ausfalltests sind vorgesehen. Ein funktionierender Rückkanal ist weiterhin nicht nachgewiesen (Z. 158–165, 213). |
| 5 | teilweise | Ziel, Werkzeugwahl, Nachsuche und Abbruch sind beschrieben. Die Selbstbewertung ist korrigiert. Konkreter Fall und Workflow-Vergleich fehlen noch (Z. 80–87, 204). |
| 6 | teilweise | Die Rechnung stimmt: 115–230 h brutto minus 7,7–15,3 h ergeben rund 100–222 h. Fünf Prüfminuten ergeben 38,3 h/Jahr. Weitere Aufwände sind ausdrücklich ausgeschlossen; Einführungskosten, Gesamtkosten und Payback bleiben offen (Z. 171, 188–198). |
| 7 | teilweise | Soll-Ergebnisse, verdeckte Fälle und Zielprodukt-Wiederholung sind vorgesehen. Der Test ist weiterhin nicht eingeplant. Der Vergleichstermin 05.12. aus Runde 1 fehlt (Z. 145–152, 209). |
| Belegstellen | teilweise | Word-Korrekturpraxis, Pflegeursache und menschliche Verantwortung sind angemessen eingegrenzt. Der CSV-/Excel-Export bleibt für die **Case-bauAV** unbelegt; Z. 96 sollte ihn ausdrücklich als ungeklärte Option kennzeichnen. |

**Neue Probleme**

1. **Uneinheitliche Freigaberegel:** Z. 57 erlaubt Blanco oder einen benannten erfahrenen Kollegen. Z. 143 erlaubt als Grundlage dagegen nur „von Blanco bestätigte Einträge“. Die Regel muss dieselben Prüfer zulassen. [Stelle im Baustein](</Users/elouanhusgen/Desktop/Schadinsky-Case/05 Lösungsansätze/3 Konzept & PoC/Baustein – Wissensbasis mit Pflege-Agent.md:143>)

2. **Zu strenge Ergebnisprüfung:** „Jede Aussage wörtlich in der Quelle“ schließt eigenständige Interpretationen aus. Wörtlichkeit muss für den Originalteil gelten; Interpretationen brauchen eine nachvollziehbare Herleitung. [Stelle im Baustein](</Users/elouanhusgen/Desktop/Schadinsky-Case/05 Lösungsansätze/3 Konzept & PoC/Baustein – Wissensbasis mit Pflege-Agent.md:83>)