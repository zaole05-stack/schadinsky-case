> **Kopie zum Nachlesen.** Original: [`05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow – Überblick.md`](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Gesamtworkflow%20%E2%80%93%20%C3%9Cberblick.md) · Stand: 2026-12-15 · Status: Entwurf, aus den Arbeitsplätzen zusammengestellt, ungeprüft
> In der Kopie sind nur die Verweise an GitHub angepasst, der Inhalt ist unverändert.
> Zurück zur [Übersicht](README.md).
>
> **Achtung, in zwei Punkten überholt (Stand 15.12.).** Der Überblick sagt, es gebe noch keinen Lauf von Anfang bis Ende und Teile seien nicht im Repo oder nicht ausgeführt. Das ist seit dem 16.12. erledigt: siehe [test-gesamtkette-1612.md](test-gesamtkette-1612.md) und [test-zuordnung-entwurf-1512.md](test-zuordnung-entwurf-1512.md). Als Überblick über die fünf Schritte bleibt er brauchbar. Ungeprüft.

# Gesamtworkflow: vom Laborbericht zum Gutachtenentwurf

> **Achtung:** Entwurf
> Diese Notiz beschreibt, was in den Arbeitsplätzen liegt (Stand 15.12., nach dem Pull). Sie ist kein Testergebnis. Ein Lauf durch die ganze Kette ist nicht belegt.

> **Wichtig:** Nachtrag 15.12. nachmittags
> In Elouans n8n-Instanz liegt seit 15.12., 14:34 Uhr, der **verbundene Team-Workflow** „Schadinsky | Projektassistenz und Teilgutachten Asbest“ (71 Knoten): Flo (Formular, OneDrive, Prüfung 1, Berichtsversionen, Status) → Jassin (Asbest in Materialproben, Regelbasis 10.12., optionale Lerntabellen) → Flo (Status oder Entwurf, Rückfragen-Formular) → Carlo (Teilgutachten + Prüfliste) → Flo (ZIP-Download, optionale Ablage). **Er enthält keinen KI-Knoten und keinen Agenten.** Oles Labor-Eingang bleibt getrennt und liefert über OneDrive. Nicht im Repo, nicht ausgeführt. Die Abschnitte unten beschreiben die Einzelbausteine.

## In einem Satz
Ein Laborbericht kommt an. Die KI liest die Werte. Der Workflow ordnet sie dem Projekt zu, verbindet sie mit den Auftragsdaten, vergleicht sie mit den Berliner Grenzwerten und baut daraus einen Gutachtenentwurf. Die Projektleitung prüft und gibt frei.

Alles läuft in **n8n**. KI steckt nur an zwei Stellen: beim **Lesen** (Ole) und bei **fehlenden Grenzwerten** (Jassin). Der Rest folgt festen Regeln. Das ist Absicht, denn dort steht der Lösungsweg vorher fest.

## Die Schritte

### 1 Laborbericht kommt an und wird gelesen (Ole)
- **Eingang:** Der Bericht kommt als Mail-Anhang ins Testpostfach. Oder die PL legt ihn in den Projektordner (`manuell_eingetragene_laborberichte`).
- **Lesen:** Claude liest PDF, CSV oder Excel. Mistral ist für den Pilot vorgesehen, der Schalter ist eingebaut.
- **Gegenprobe ohne KI:** Jeder gelesene Wert muss wörtlich im Dokument stehen. Sonst wird der Bericht ein Problemfall.
- **Zuordnen:** Das Projekt kommt aus der Projektnummer im Bericht (BL 1B 3.4b). Die Proben werden gegen den Laborauftrag aus bauAV geprüft. Passt etwas nicht, rät der Workflow nicht. Er meldet einen Problemfall.
- **Ergebnis:** eine CSV je Projekt, eine Zeile je Messwert, mit Status `vollstaendig`, `ausstehend` oder `klaerung`. Kommt ein Korrekturbericht, ersetzt er den alten.
- **Problemfälle:** Claude stuft den Fall ein und schreibt einen Prüfvorschlag. Dann geht eine Mail an die Sammeladresse. Die KI entscheidet nichts.
- **Stand:** Live-Flow v2 (55 Knoten), Unit-Tests grün. Durchlauftest: 7 von 23 Fällen ausgewertet, 35 von 35 Werten richtig, keine stillen Fehler. Die H-Fälle sind gelaufen, aber noch nicht ausgewertet.

### 2 Auftragsdaten liefern und zusammenführen (Flo)
- **bauAV:** Projekt, Objekt, Adresse und Laborauftrag (welche Probe auf welchen Parameter).
- **mobiplan:** Probendaten aus der Begehung: Material, Bauteil, Raum, Parallelprobe.
- **Zusammenführen:** Laborwerte und Auftragsdaten werden über den Schlüssel `projekt_id` + `probe_id` + `parameter_code` verbunden ([Datenvertrag Team-PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Datenvertrag%20Team-PoC.md)).
- **Prüfung 1:** passen Auftrag und Laborwerte zusammen? Bei einem Widerspruch muss die PL die Zuordnung klären.
- **Keine KI.**
- **Stand (in n8n gesehen am 15.12., nicht im Repo):** Workflow „Schadinsky | Phase 2 | Projektassistenz und Prüfung 1 (Flo)“, 36 Knoten, von Elouan in seine eigene Instanz importiert und dort noch nie ausgeführt. Ablauf:
  1. **Projektassistenz (Formular):** Die PL wählt Aktion, Asbest und Projekt aus der Projektliste.
  2. **Dateien aus OneDrive** unter `Projekte/<Projekt-ID>`: bauAV (XLSX mit Auftragsdaten, CSV mit Sollpositionen), mobiplan (XLSX) und Oles zusammengefasste Labor-CSV.
  3. **Einlesen und vereinheitlichen:** Spalten und Projekt-ID prüfen. Eine falsche Projekt-ID sperrt die Datei. Bei mehreren Aufträgen wählt die PL einen aus.
  4. **Prüfung 1:** Je Sollposition müssen Projekt, Auftrag, Laborauftrag, Probe und Parameter zusammenpassen. Offene Zeilen sind keine Befunde. Dazu kommt eine Prüfung des Asbest-Formats. Keine fachliche Bewertung.
  5. **Ausgang:** „Übergabe an Jassin“ ist nur ein Platzhalter. Laut Notiz im Flow soll Jassins erster Knoten ihn ersetzen. Bis dahin endet der Lauf auf einer **Statusseite**. Ein Item enthält Auftrag, Proben, Sollpositionen, Quellen und `messungen[]`, je Messung mit Laborwert und Ortsdaten.
- Damit gibt es auch eine **einfache Oberfläche**: Formular und Statusseite. Ob die Statusseite den Zwischenstand zeigt, den der Prof wollte, ist nicht geprüft.
- **Flo fehlt am 16.12.**

### 3 Grenzwerte ermitteln und vergleichen (Jassin)
- **Regeltabelle ohne KI:** Berliner Vollzugshinweise 2022 und BBodSchV, mit Fundstelle. Welcher Wert gilt, hängt von Material, Zweck und Bezugsbasis ab.
- **Ergebnis je Messwert:** `Befund`, `Kein Befund` oder `Prüfung erforderlich`, dazu Grenzwert, Quelle und Grund.
- **Recherche-Agent, nur bei Lücken:** Fehlt ein Parameter in der Tabelle, sucht ein Agent auf amtlichen Seiten. Er bekommt nur Parameter, Material, Land und Zweck, keine Kundendaten. Ein Wächter mit 8 festen Regeln prüft jede Antwort, zum Beispiel ob das Zitat wörtlich auf der Seite steht. Der Vorschlag gilt nie automatisch. Er bleibt `Prüfung erforderlich`, bis die PL bestätigt.
- **Das ist der einzige echte Agent im Workflow.** Er lohnt sich, weil vorher nicht feststeht, wo der Wert steht.
- **Stand:** 25 von 25 Regeltests und 28 von 28 mit Agent bestanden (08.12., Gemini Flash Lite + Tavily, kostenlos). Beide laufen in den USA. In der Kostenrechnung ist er als Gemini über Vertex AI EU und **ohne Websuche** gerechnet (Log #30). Der neuere Flow „Grenzwerte Berlin Schule1“ liegt nicht im Repo.

### 4 Gutachtenentwurf bauen (Carlo)
- Aus den geprüften Daten entstehen zwei Word-Dateien: der **Gutachtenentwurf** nach dem Muster KB 25-0815 und eine **Prüfliste** (offene Werte, Klärfälle, fehlende Felder, Annahmen). Beide kommen zusammen als ZIP.
- **Keine KI.** Der Baustein bewertet nichts, schlägt keinen Abfallschlüssel vor und lässt Prüfer und Datum leer. Fehlende Angaben erscheinen als gelbe Lücke.
- **Stand:** läuft mit Jassins Format (Block `gutachten`). Getestet mit dem Mustergutachten und einem Stresstest mit 28 Proben. Offen: nur ein Projekt je Lauf, Darstellung in Word noch nicht geprüft.

### 5 Mensch prüft und gibt frei (PL)
- Die PL bekommt die Problem-Mails, klärt die Fälle mit `klaerung`, bestätigt Agent-Vorschläge und gibt das Gutachten frei. Nichts geht automatisch an den Kunden.
- **Bedienoberfläche:** Flos Projektassistenz bietet ein Formular (Projekt wählen) und eine Statusseite. Eine Klärungsliste und das Bestätigen von Agent-Vorschlägen fehlen. Elouan hatte die Oberfläche bis 12.12. Der Prof wollte den Zwischenstand per Klick (Feedback Prof 10.12.).

### Begleitend: Kosten (Elouan)
- [Kostenrechnung Team-Workflow](kostenrechnung.md) (Neufassung 15.12.): nur EU-Hosting (Log #30), Werkzeuge 25–33 €/Monat (n8n Starter plus KI bei Ole und Jassin). Das liegt weit unter dem Dach von 1.000 €/Monat (CFO 1C 1.1). Der größte Kostenblock ist Arbeitszeit, nicht Software.
- Achtung: Die Rechnung enthält noch einen KI-Schritt bei Carlo (Word-Entwurf mit Mistral) und Carlos Klärfall-Agent S50. Carlos aktueller Baustein nutzt keine KI. Ob S50 noch Teil der Kette ist, ist unklar.

## Wer macht was

| Schritt | Verantwortlich | KI? | Stand |
|---|---|---|---|
| 1 Eingang, Lesen, Zuordnen | Ole | ja: Claude liest, stuft Problemfälle ein | gebaut, Durchlauftest teilweise ausgewertet |
| 2 Projektassistenz, bauAV, mobiplan, Zusammenführen, Prüfung 1 | Flo | nein | in n8n gebaut (36 Knoten), nicht im Repo, Ausgang zu Jassin nur Platzhalter |
| 3 Grenzwerte und Vergleich | Jassin | Agent nur bei Lücken | gebaut, Tests 28/28 (08.12.) |
| 4 Gutachtenentwurf + Prüfliste | Carlo | nein | gebaut, getestet |
| 5 Prüfen, Klären, Freigeben | PL (Formular und Statusseite bei Flo) | nein | Klärungsliste offen |
| Kosten | Elouan | – | gerechnet, lokal noch nicht committet |

## Was die Kette noch nicht zeigt
1. **Kein Lauf von Anfang bis Ende.** Jeder Baustein ist für sich getestet. Die Übergaben nicht. Flos Ausgang zu Jassin ist ein Platzhalter (Stand 15.12. in n8n).
2. **Datenvertrag nicht abgezeichnet.** Bekannte Brüche: Jassin liest `ergebnis_roh`, Ole liefert `wert_roh`. Jassin wertet `asbest_befund` nicht aus.
3. **Parallelproben prüft niemand.** Ole liest mobiplan nicht. Ein Widerspruch zwischen zwei Berichten (Asbest MP-03 in Projekt 2026-0412) blieb im Test ohne Klärung.
4. **Klärungsliste fehlt.** Flo hat ein Formular zur Projektauswahl und eine Statusseite. Wo die PL Klärfälle abarbeitet und Agent-Vorschläge bestätigt, ist offen.
5. **Agent-Anteil ist klein.** Nur Jassins Recherche ist ein Agent. Der Bericht muss begründen, warum der Rest ein Workflow ist.
