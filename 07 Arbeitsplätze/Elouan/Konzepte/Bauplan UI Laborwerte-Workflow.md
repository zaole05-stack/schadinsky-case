---
typ: konzept
tags: [arbeitsplatz, elouan, konzept, ui, n8n, laborwerte-workflow, entwurf]
besitzer: Elouan
stand: 2026-12-08
status: richtung-festgelegt
---

# Bauplan UI – Laborwerte-Workflow

Zurück: [[Arbeitsplatz Elouan]] · Grundlage: Gesamtworkflow-Diagramm (Team, 08.12.2026), [[Ist-Prozess Laborwerte bis Gutachten]], F00-Flow „Schadinsky - F00 - erster Durchlauf“

> [!warning] Status: Entwurf, ungeprüft
> Die Richtung steht (Elouan mit Projektmanager, 08.12.2026). Die Einzelheiten passen sich an, sobald Ole, Flo, Jassin und Carlo ihre Ergebnisse liefern. Einträge mit *Annahme* sind nicht belegt.

## 1. Richtung (entschieden)
**Option C: Im PoC eine Formular-Kette in n8n bauen, die Projektübersicht als Mockup fürs Zielbild zeigen.**
- **PoC:** Jede Stelle, an der die PL eingreift, ist eine n8n-Formularseite. Wartet der Lauf auf die PL, bekommt sie eine Mail mit dem Link zur richtigen Seite.
- **Zielbild (nur Mockup):** Eine Seite „Meine Projekte“ mit dem Status je Projekt (*wartet auf Labor B* · *2 Klärpunkte* · *Entwurf bereit*). Damit wäre auch Lücke L8 gelöst. Sie gehört ins Kapitel Dauerbetrieb und auf die Folien.
- Verworfen: eine eigene Web-App im PoC (braucht einen Speicher und Hosting, bis zum 11.12. nicht realistisch).

## 2. Grundentscheidungen
| # | Entscheidung | Folge |
|---|---|---|
| 1 | **Pull:** Die PL startet den Lauf mit der Projektnummer | Es gibt nur einen Startpunkt |
| 2 | Fehlen Befunde, **pausiert** der Lauf und zeigt eine Statusmeldung („Es fehlen: P03 PAK, Labor B“) | Der Lauf bleibt offen, bis der Bericht nachgereicht wird |
| 3 | **PoC: Die PL lädt den Laborbericht hoch.** Zielbild: Sammelpostfach (löst L7) | Der Eingang muss austauschbar gebaut sein: Hochladen und Mail werden gleich verarbeitet |
| 4 | **Schlüssel:** Projektnummer (Hauptschlüssel) · Laborauftragsnummer (Ersatz bei fehlendem Projektbezug, nur im Konzept) · Probennummer + Parameter (innerhalb des Projekts) | Die PL gibt die Projektnummer ein |
| 5 | *Annahme:* **1 Projektnummer = 1 Gutachten (Standard-Kurzbericht).** Abgeleitet aus Ist-Prozess Schritt 1 und Muster KB 25-0815 | Unter „Grenzen“ im Bericht. Mehrere Gutachten je Projekt bräuchten eine Berichtsnummer als zweiten Schlüssel |
| 6 | **Kein eigener Speicher im PoC.** Die Daten bleiben im pausierten n8n-Lauf | ⚠️ mit Ole und Flo abstimmen. Risiko im Dauerbetrieb: Ein Neustart der Instanz kann pausierte Läufe verlieren |

## 3. Die fünf UI-Schritte
| # | Seite | Auslöser | Eingabe der PL | Ausgabe an den Workflow |
|---|---|---|---|---|
| U1 | **Gutachten anfordern** | PL startet | Projektnummer | Projektnummer → Laden von bauAV, mobiplan, Laborberichten |
| U2 | **Laborbericht nachreichen** | Prüfung 1 → Fehlt | Datei (PDF, CSV, Excel) | Datei → Laborbericht konvertieren (Ole), danach Prüfung 1 erneut |
| U3 | **Zuordnung klären** | Prüfung 1 → Widerspruch | Auswahl je Punkt (Abschnitt 4) | korrigierte Zuordnung → Prüfung 1 erneut |
| U4 | **Klärungsliste bearbeiten** | Prüfung 2 → unklar, oder Klärungsliste nicht leer | Auswahl oder Eintrag je Punkt (Abschnitt 5) | Angaben → Grenzwerte (Jassin) oder weiter zum Entwurf |
| U5 | **Abschluss** | Entwurf fertig (Carlo) | — | Download Word/PDF. Die Freigabe macht ein Mensch außerhalb des Workflows |

**Wo im Workflow welche Seite erscheint** (Abschnitte wie im Gesamtworkflow-Diagramm):

| Workflow-Abschnitt | Wer baut | UI für die PL |
|---|---|---|
| 1 Gutachten anfordern | Elouan | U1 |
| 2 Daten holen und umwandeln | Flo, Ole | keine, läuft automatisch |
| 3 Prüfung 1 | offen | Mail + U2 (Ausgang „Fehlt“) · Mail + U3 (Ausgang „Widerspruch“) · „vollständig“: keine |
| 4 Grenzwerte | Jassin | keine; Vorschläge des Agenten landen in U4 |
| 5 Prüfung 2 | offen | Mail + U4 (Ausgang „Unklar“) · „plausibel“: keine |
| 6 Gutachtenentwurf | Carlo | U5 |
| 7 Endprüfung und Freigabe | Mensch | außerhalb des Workflows, keine UI im PoC |

Jede Wireframe-Seite zeigt diese sieben Abschnitte als Leiste und markiert, wo sie steht.

## 4. Prüfung 1: Fälle und Aktionen auf U3
| Fall | Beispiel | Ausgang | Was die PL tun kann |
|---|---|---|---|
| A bestellt, kein Messwert | P03 PAK, Labor B noch offen | **Fehlt** → U2 | Bericht hochladen |
| B Messwert ohne Laborauftrag | PCB gemessen, PAK bestellt | Widerspruch | übernehmen · verwerfen |
| C Probe nicht in mobiplan | Labor meldet P14 | Widerspruch | richtige mobiplan-Probe auswählen (Vorschlag: Proben ohne Messwert) · *ohne Ortsangabe, im Gutachten markiert* |
| D ohne Projektbezug | Labor C: „P7“ (BL 1B 3.4b) | Widerspruch | Vorschlag nach fester Regel bestätigen („P7“ → „25-0412-P07“, wenn eindeutig) · andere Probe |
| E doppelt, unterschiedliche Werte | korrigierter Bericht (L6) | Widerspruch | Wert wählen; Vorschlag: der neuere Bericht (*Annahme*) |
| F in mobiplan, aber in keinem Laborauftrag | Rückstellprobe oder vergessen | **weiter, Punkt auf die Klärungsliste (K6)** | siehe K6 |
| G alles passt | — | weiter zu den Grenzwerten | — |

Prüfung 1 prüft nur, ob alles da ist und zusammengehört. Ob es fachlich stimmt, prüft Prüfung 2.

## 5. Klärungsliste (U4)
| # | Klärpunkt | Regel / Beleg | Was die PL tun kann | Danach |
|---|---|---|---|---|
| K1 | Parallelproben widersprechen sich | Regeln unten (BL 1B 3.5a) | **Vorschlag des Such-Agenten** (Fundstelle in Altgutachten oder mobiplan-Notiz) übernehmen oder verwerfen · gültigen Wert wählen · ungünstigsten nehmen · Nachanalyse (→ „ausstehend“) | weiter |
| K2 | Einheit passt nicht | mg/l statt mg/kg (BL 1A 1.4) | Einheit bestätigen · Rückfrage beim Labor (→ „ausstehend“) | Vergleich neu |
| K3 | Kein Grenzwert in der Tabelle, der Agent schlägt einen vor | gelb, bis die PL bestätigt | Vorschlag bestätigen · anderen Wert mit Quelle eintragen | zurück zu Grenzwerte |
| K4 | Merkmal für die Grenzwertwahl fehlt | [[Grenzwerte Berlin Brandenburg – Entscheidungslogik]] | Merkmal wählen (mineralisch, OS/TS, Nutzung) | zurück zu Grenzwerte |
| K5 | Ergebnis nicht auswertbar | Text statt Zahl | Wert eintragen · Rückfrage beim Labor | Vergleich neu |
| K6 | Probe ohne Laborauftrag (Fall F) | *Annahme*, kein Beleg dafür, dass es vorkommt; L2 | Rückstellprobe (→ „nicht analysiert“) · wird nachbeauftragt (→ „ausstehend“) · gehört nicht dazu | weiter |

**Regel K1 (BL 1B 3.5a, Volltext Iteration 3):**
1. Ein Wert über, einer unter dem Grenzwert → Klärpunkt (immer)
2. Asbest „nachgewiesen“ gegen „nicht nachgewiesen“ → Klärpunkt (immer)
3. Asbest mit unterschiedlichen Gehaltsklassen → automatisch der ungünstigere Wert
4. Chemie, beide Werte ≥ 3 × Bestimmungsgrenze (*Annahme*, Blanco sagt nur „deutlich über“): ab 50 % Abweichung Klärpunkt, 30–50 % Vermerk im Entwurf, unter 30 % nichts
5. Chemie, ein Wert unter 3 × BG → nichts

**Kein Klärpunkt:** Werte unter der Bestimmungsgrenze („< 0,5“, „n. n.“) gelten automatisch als „kein Befund“.

## 6. Gestaltungsregeln
1. Eine Aufgabe pro Seite. Oben stehen Projektnummer und Objekt.
2. Herkunft sichtbar: Labor, Prüfbericht und Seite stehen bei jedem Wert.
3. Vorschläge von Agent oder Regel sind gelb abgesetzt und gelten erst, wenn die PL bestätigt (Leitplanke Freigabe).
4. Ampel rot/gelb/grün wie im Muster KB 25-0815.
5. Weiter geht es erst, wenn alle Punkte erledigt sind. Ein Zähler zeigt „3 von 5 erledigt“.

## 7. Offen im Team
| Punkt | Mit wem |
|---|---|
| Kein eigener Speicher im PoC: einverstanden? | Ole, Flo |
| Wer baut Prüfung 1 und Prüfung 2? | Team |
| Wer baut den Such-Agenten für K1 (Altgutachten)? Im Diagramm hat ihn niemand. Ohne ihn hängt der ganze Agent-Anteil an der Grenzwert-Suche | Team |
| Datenformat der Klärpunkte (Felder je Punkt) | Jassin, Ole |
| Kennzeichen „ausstehend“ und „Rückstellprobe, nicht analysiert“ im Entwurf | Carlo |
| Testdaten: echtes Nummernformat (25-0412-P07), ein Bericht mit „P7“, eine Probe ohne Laborauftrag | Ole |
| F00-Flow: „< 0,5“ und „n. n.“ als kein Befund werten; Parallelproben auswerten; Ausgänge von „Laborauftrag mit Messungen abgleichen“ verdrahten; Merge mit mobiplan auf „alle behalten“ | Ole / wer Prüfung 1 baut |

## 8. Grenzen des PoC (für den Bericht)
- Nur ein Gutachten je Projekt (*Annahme*)
- Den Papierfall (Akku leer, BL 1B 1.2) gibt es nicht als Testfall: Die PL kann Ortsangaben nicht von Hand eintragen
- Ersatzschlüssel Laborauftragsnummer und Sammelpostfach nur im Konzept
- Fall F erkennt nur eine ganz vergessene Probe, keinen vergessenen Parameter (S08 nur zum Teil abgedeckt)
- Berichtsnummer des Gutachtens: Herkunft unbelegt, im Entwurf ein Platzhalter

## 9. Nächste Schritte
1. ~~Wireframes U1–U5 skizzieren~~ erledigt 08.12.: [Wireframes UI Laborwerte-Workflow](https://claude.ai/artifact/5WfSxtQnWwvFMuWHDFR4k1) (privat, Freigabe fürs Team über Teilen). Dazu gehört die Mail an die PL.
2. ~~Mockup „Meine Projekte“ fürs Zielbild~~ erledigt 08.12., gleiche Leinwand, Abschnitt „Zielbild Dauerbetrieb“: Kacheln je Status, Zeile für das Sammelpostfach, Filter, Projekttabelle mit dem nächsten Schritt. Braucht einen Speicher je Projekt und löst L8.
3. In n8n prüfen: Formular mit HTML-Feld für Tabellen, Datei-Upload, Abschlussseite mit Download, Mail mit Link zum Fortsetzen
