🟡 **Kritisch:** Die Richtung trägt als Baustein für K1, doch Freigabe, Nutzenrechnung und Prüfplan reichen noch nicht als belastbare PoC-Grundlage.

**Stärken**

- Das Problem ist belegt. Wissen steckt in Köpfen, Postfächern und schlecht gepflegten Unterlagen.
- Die Abgrenzung passt zu #10, #12 und #20: EB2 wird ausgearbeitet. K1 bleibt der PoC.
- Original und Interpretation werden getrennt. Quellen und Abhängigkeiten sollen sichtbar bleiben.
- Fachliche Entscheidungen bleiben beim Menschen.
- Git und Markdown erlauben einen kleinen, nachvollziehbaren Test.

**Mängel**

Die Stellen beziehen sich auf den [geprüften Baustein](/Users/elouanhusgen/Desktop/Schadinsky-Case/05%20Lösungsansätze/3%20Konzept%20&%20PoC/Baustein%20–%20Wissensbasis%20mit%20Pflege-Agent.md).

| Nr | Schwere | Stelle | Befund | Vorschlag |
|---|---|---|---|---|
| 1 | schwer | „Kennzeichnung“; „Rückmeldung aus dem Bericht“ | **Keine Korrektur bedeutet keine Bestätigung.** Eine Berichtfreigabe bestätigt weder die allgemeine Gültigkeit eines Eintrags noch dessen KI-Interpretation. Zudem darf laut BL auch ein erfahrener Kollege prüfen. Daraus wird hier eine Bestätigung durch Blanco. So können Fehler grün werden und weitere Interpretationen tragen. | Grün nur nach ausdrücklicher Bestätigung des konkreten Eintrags samt Geltungsbereich. Berichtfreigabe getrennt speichern. K1 muss Eintrags-ID, Version, verwendete Passage, Korrektur und Prüfer zurückmelden. |
| 2 | schwer | „Grundstock“; „Leitplanken“ | Absender und Projektnummer schließen vertrauliche Inhalte nicht aus. Mailketten und Anhänge können Personalthemen, Bundesobjekte oder fremde Projekte enthalten. Der Filter gilt außerdem nicht ausdrücklich für alle anderen Eingänge. Bedrock allein klärt die gesamte Datenverarbeitung nicht. | Nur freigegebene Projektbestände einlesen. Unklare Zuordnung vor der KI stoppen. Anhänge und zitierte Mails einbeziehen. Rechte, Anonymisierung, Speicher, Runner und Protokolle für den gesamten Datenweg festlegen. Automatisches Schreiben und menschliche Freigabe klar abgrenzen. |
| 3 | schwer | „Aufbau eines Eintrags“; „Geänderte Vorschrift“; „Speicher“ | Es fehlen Gültigkeitsdatum, Region, Material, Projektbindung und ersetzte Fassung. Eine frühere Projektabsprache darf keine allgemeine Regel werden. Eine Wochenprüfung erkennt Änderungen verzögert. Nur erkannte Abhängigkeiten zu markieren reicht bei übersehenen Verknüpfungen nicht. | Diese Felder verbindlich machen. Abhängigkeiten über feste IDs führen. Betroffene Einträge und daraus abgeleitete Inhalte erneut prüfen. Prüfausfälle sichtbar machen. Für Postgres zusätzlich Rechte, Versionen, gleichzeitige Änderungen, Sicherung und Wiederherstellung beschreiben. |
| 4 | mittel | „Die fünf Abläufe“; Werkzeugwahl | Die Werkzeuge sind grundsätzlich brauchbar. Ihre Kombination ist aber noch kein funktionierender Rückkanal. Pandoc liefert Markierungen, keine verlässlich zugeordnete Lernkorrektur. ripgrep belegt keine vollständige Suche. GitHub-Cron garantiert keinen erfolgreichen Wochenlauf. „Lokale Vaults haben keinen Baustellenzugriff“ ist zu pauschal. | Word-Änderungen samt Bezug zur Textstelle testen. Quell-DOCX erhalten. Suchqualität mit unbekannten Fragen prüfen. Ausfälle und Wiederholung einbauen. Den Wechsel zu pgvector gesondert testen. Betrieb und Betreuung benennen. |
| 5 | mittel | „Agent oder Workflow“; Selbstbewertung | **Agentik ist möglich, aber nicht gezeigt.** Wissen erkennen, Dubletten suchen und Widersprüche bewerten können feste Schritte mit KI-Aufrufen sein. Auch eine Folgenabschätzung kann aus Abhängigkeitssuche und festem Prüfauftrag bestehen. Fachliche Schwierigkeit allein macht keinen Agenten. | Ziel, freie Werkzeugwahl, Ergebnisprüfung, Nachsuche und Abbruchregel beschreiben. Einen konkreten Fall vorführen. Gegen einen festen Workflow vergleichen. Nach #19 ist ein Workflow zulässig; Agentik muss deshalb keinen Selbstzweck erfüllen. |
| 6 | schwer | „Prüfzeit Blanco“; „Nutzen“ | **192–383 h sind heutiger Antwortaufwand, keine Ersparnis.** Die 12 h Prüfung sind rechnerisch möglich, fachlich unbelegt. Eskalationen, Nacharbeit, Regeländerungen und das Festhalten direkter Antworten fehlen. Einmalige Kosten, laufende Gesamtkosten und Payback sind offen. | Nutzen netto rechnen. Prüfzeiten nach Fallart messen. Suchzeit der PL einbeziehen. Kosten und Nutzen von K1 und Wissensbasis ohne Doppelzählung ausweisen. Den KI-Paten nur bei der Übertragung von Korrekturen ersetzen; fachliche Verantwortung und Betriebsverantwortung bleiben nötig. |
| 7 | schwer | „Testsatz“; „Offen“; Zeitplan | 20–30 erfundene **Quellen** sind keine 20–30 unabhängigen Prüffälle. Sollantworten, Schwellen und Wiederholung fehlen. Ein eigener Test ist ausdrücklich nicht eingeplant. Damit bleibt die Einbindung in K1 ungeprüft. | Vor dem Bau Fälle und Sollwerte festlegen. Einen unbekannten Prüfungsteil zurückhalten. Bis 05.12. den vereinbarten Vergleich durchführen. Dieselben 5–10 Fälle auf dem Zielprodukt wiederholen (#14). Bis 16.12. einen engen Durchlauf prüfen; den übrigen Ausbau als ungetestet kennzeichnen. |

Zur Technik: Pandoc `--track-changes=all` erhält Einfügungen, Löschungen und Kommentare mit Markierungen. Das passt zum Vorhaben. Die Zuordnung zur richtigen Wissensaussage muss eigener Code leisten. python-docx unterstützt Kommentare. Seine gewöhnliche Absatzliste lässt jedoch Absätze innerhalb von Änderungsmarkierungen aus. Kommentarantworten und Erledigt-Status sind ebenfalls nicht vollständig unterstützt. Das muss der Word-Test abdecken. ([Pandoc](https://pandoc.org/MANUAL.html#option--track-changes), [python-docx: Dokumente](https://python-docx.readthedocs.io/en/latest/api/document.html), [Kommentare](https://python-docx.readthedocs.io/en/latest/user/comments.html))

Git und Markdown sind für den kleinen PoC plausibel. Derselbe Eintragsaufbau macht Postgres/pgvector aber noch nicht gleichwertig. Suche, Rechte und Aktualisierung brauchen eigene Prüfungen. Bei approximativen pgvector-Indizes können Filter die Treffermenge zusätzlich verkleinern. GitHub weist bei Zeitplänen auf Verzögerungen und mögliche ausgefallene Jobs hin. ([pgvector](https://github.com/pgvector/pgvector#filtering), [GitHub Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule))

**Wirtschaftliche Einordnung:** 10 Einträge × 1–2 Minuten × 46 Wochen ergeben **7,7–15,3 h/Jahr**. Rund 12 h passen in diese Annahme. Ob eine fachliche Prüfung so schnell gelingt, ist offen. Schon fünf Minuten je Eintrag ergeben rund 38 h. Bei 30 % Entlastung sinkt Blancos Antwortaufwand zunächst nur um **58–115 h**, nicht um 192–383 h. Beide Seiten zusammen ergeben **115–230 h brutto**. Nach zusätzlichen 12 Prüfstunden bleiben rechnerisch **103–218 h**, weitere Zusatzarbeit noch nicht abgezogen.

Für Kosten pro Lauf fehlen Modell und EU-Preis, Eingabe- und Ausgabetokens, Werkzeugaufrufe, Wiederholungen, Suchumfang und Prüfzeit. Für Monatskosten fehlen Mengen, Hosting, Datenbank, Überwachung und Betreuung. Das muss in das gemeinsame Kostendach passen: Pilot extern ≤ 10 T€, Lizenzen/API ≤ 1.000 €/Monat; #9 nennt zusätzlich 600 € als Programmziel. Payback ≤ 12 Monate lässt sich bisher nicht prüfen. Die 400-h-Hürde gilt nach #10 für den Dauerbetrieb des gewählten Szenarios. Sie verbietet diesen Baustein nicht.

**„Haltung zu Werkzeugen“:** Die anschließende Einordnung ist sachlich richtig. Erfundenes Testmaterial darf nach #14 auch auf US-Systemen laufen. Echte Vorgänge brauchen die vereinbarten EU- und Vertragsbedingungen. Ein geografisches Bedrock-EU-Profil ist dafür ein möglicher Modellzugang. Es ersetzt keine Prüfung des gesamten Datenwegs. Die vorgeschriebene Wiederholung auf dem Zielprodukt fehlt im Baustein. ([AWS zur geografischen Verarbeitung](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html))

**Belegprüfung**

Geprüft wurden die Volltexte von [Blanco](/Users/elouanhusgen/Desktop/Schadinsky-Case/03%20Interviews/Iteration%201/Volltext/Volltext%20Iteration%201%20–%20Matteo%20Blanco.md), [Schadinsky](/Users/elouanhusgen/Desktop/Schadinsky-Case/03%20Interviews/Iteration%201/Volltext/Volltext%20Iteration%201%20–%20Ernie%20Schadinsky.md) und [Alexingen](/Users/elouanhusgen/Desktop/Schadinsky-Case/03%20Interviews/Iteration%201/Volltext/Volltext%20Iteration%201%20–%20Gisela%20von%20Alexingen.md).

| Stelle | Ergebnis (stimmt/überdehnt/falsch) |
|---|---|
| BL Z. 139: 3 h Prüfung, bis zu einer Woche Warten | **stimmt.** Gilt für das beschriebene Mehrfamilienhaus. Belegt keine Prüfzeit je Wissenseintrag. |
| BL Z. 298 / BL 1B 1.7b: ungefähr zehn Rückfragen täglich | **stimmt.** Dauer und automatisierbarer Anteil bleiben unbekannt. |
| BL Z. 303: TRGS, LAGA, Vollzugshinweise, SBB | **stimmt.** Die genannten Quellen stehen dort. |
| BL Z. 465: halb gepflegte Word-Checkliste | **stimmt.** Prüfer ist Blanco **oder ein erfahrener Kollege**. |
| BL Z. 521: Teams und Outlook auf allen Geräten | **stimmt.** Belegt weder eine fertige Bot-Anbindung noch zuverlässigen Empfang auf jeder Baustelle. |
| BL 1A 1.5: Korrekturen sollen zurückfließen | **stimmt.** Das ist ein Wunsch. |
| Daraus: laufende schriftliche Word-Korrekturen „ohne Zusatzaufwand“ | **überdehnt.** Die heutige Korrekturpraxis ist ausdrücklich noch offen. |
| CFO Z. 51 / S25: CRM kaum gepflegt | **stimmt.** |
| „CRM und Checkliste sind an der Pflege gescheitert“ | **überdehnt.** Mangelhafte Pflege ist belegt. Scheitern und dessen Ursache sind nicht belegt. Zeitmangel bleibt eine Ableitung. |
| GF 1A 1.2: „Haftung bleibt beim PL“ | **überdehnt.** Belegt ist menschliche Verantwortung bei Freigabe und Unterschrift. Keine pauschale Zuordnung allein an den PL. |
| GF Z. 49 und GF 2B 1.4b: EU und öffentliche Auftraggeber | **stimmt.** Auch die Vertragsprüfung ist ausdrücklich genannt. |
| CFO Z. 50 gegenüber Z. 153: Server versus Microsoft 365 | **stimmt.** Beide Aussagen stehen dort. Der genaue Ablageweg bleibt offen. |
| CFO Z. 154: bauAV-Schnittstellen | **stimmt.** Genannt sind mobiplan und DATEV-Export. Ein allgemeiner CSV/Excel-Export für diese Einbindung ist damit nicht belegt. |
| CFO 2B 1.3b, BL 2B 1.5: Datenschutz und Bundesobjekte | **stimmt.** Der vorgeschlagene Filter erfüllt diese Vorgaben noch nicht nachweislich. |
| Problemkosten A3: 383–767 h; davon 30 % = 115–230 h | **stimmt.** Rechenszenario mit angenommenen Tagen, Minuten und gleicher Gesprächsdauer beider Seiten. |
| „192–383 h Ersparnis auf der Antwortseite“ | **falsch.** Das ist das gesamte angenommene heutige Zeitvolumen dieser Seite. |
| Selbstbewertung „Belege erfüllt“ | **überdehnt.** Mehrere tragende Schlüsse und Betriebsannahmen sind noch ungeprüft. |

**Stärkste Gegenposition**

Schadinsky braucht zunächst eine kleine, fachlich gepflegte Sammlung aus Regeln und Prüfkriterien. Dazu reichen eine feste Suche und ein klarer Rückfrageweg. Der Pflege-Agent schafft zusätzliche Prüfaufträge bei genau der Person, die bereits der Engpass ist. Seit #19 muss das Team Agentik nicht erzwingen. Der Agent lohnt sich erst, wenn er gegenüber diesem einfachen Ablauf nachweislich mehr brauchbares Wissen liefert und insgesamt weniger Prüfzeit verursacht.

**Was der PoC mindestens messen muss**

1. **Wissensqualität:** richtige Aussagen, Quellen und Geltungsbereiche. Vorab festgelegte Fälle für Widersprüche, Dubletten und Projektwissen. Kein unbegründet grüner Eintrag im Testsatz.
2. **Vollständiger Rückkanal:** mindestens fünf Word-Fälle durch K1 verfolgen. Richtigen Eintrag und richtige Version aktualisieren. Korrekturen dürfen keine anderen Einträge beschädigen.
3. **Regeländerungen:** betroffene und unbetroffene Einträge korrekt unterscheiden. Warnung, erneute Prüfung und Ausfall der Quellenprüfung testen.
4. **Mehrwert und Aufwand:** fester Workflow gegen Pflege-Agent. Prüfminuten, Nacharbeit, Eskalationen, Rückstau und Kosten pro abgeschlossenem Lauf erfassen.
5. **Übertragbarkeit:** dieselben 5–10 Fälle auf dem Zielprodukt prüfen. Synthetische Ergebnisse klar begrenzen. Die echte Baseline und den Nachweis von ≥ 30 %, ≥ 400 PL-h und Payback im Pilot einplanen.