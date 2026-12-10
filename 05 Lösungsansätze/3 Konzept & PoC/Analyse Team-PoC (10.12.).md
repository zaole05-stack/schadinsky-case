---
typ: analyse
tags: [poc, n8n, team, pruefung, zeitplan]
stand: 2026-12-10
---

# Analyse Team-PoC: alle Stränge, Stand 10.12.2026

> [!info] Grundlagen der Analyse
> - **Prüfungen:** Der Prüfer hat Jassin sowie Carlo, Flo und Elouan geprüft, die Persona BL hat die Fachsicht beigesteuert (simuliert). Die Gesamtsicht hat der Projektmanager selbst erstellt, weil der Berater-Lauf abgebrochen ist.
> - **Stichproben** gegen Code und Vault hat der Projektmanager selbst gezogen.
> - **Nur Repo-Stand:** Was nicht im Repo liegt, heißt hier „im Repo nicht nachweisbar“. Es kann trotzdem in n8n Cloud oder OneDrive existieren.
> - **Oles Strang:** Details in [[Analyse Labor-Eingang v2 (10.12.)]].

## Kurzurteil
1. **Die Kette hat keinen Vertrag.** Ole schreibt CSV mit `wert_roh`. Jassin liest `ergebnis_roh`. Laut Grobplan ist JSON das gemeinsame Format. Flos Format ist im Repo nicht nachweisbar. Heute würde jeder Wert bei Jassin `WERT_UNLESBAR` (Prüfer-Probe mit `kern.js` Z. 184).
2. **Kein Strang enthält einen echten KI-Agenten.**
   - Oles Teil ist ein Workflow mit KI-Extraktion.
   - Jassins Recherche ist RAG-artig: feste Domains, höchstens 3 Suchen, festes JSON.
   - Der Auftrag heißt „Einsatzbereiche für **KI-Agenten**“ (Kernaufgabe). Benchmarks v5.2 (Log #23) misst „Agent oder Workflow“ am Klärfall-Agenten S50. Den baut nach der Umstellung niemand mehr.
   - Log #19 erlaubt „Workflow“ als Ergebnis. Dann muss der Bericht es aber begründet so sagen, und die Agent-Frage braucht trotzdem eine Prüfung.
3. **Für die Abgabe fehlt ein Verantwortlicher.** P4 (Business Case, Dauerbetrieb, Agent-oder-Workflow-Begründung, Folien TP 1) lag bei Flo (Projektplan). Flo macht jetzt bauAV. Es bleiben 6 Tage.
4. **Die Vault-Dokumentation ist veraltet.** Der Projektplan zeigt die Rollenverteilung vom 05.12. Für die Umstellung am 08.12. gibt es keinen Eintrag im Entscheidungslog. Für den Dozenten ist die neue Aufteilung nicht belegt.

## Datenkette
| Übergabe | Format heute | Abgestimmt? | Bruchstelle |
|---|---|---|---|
| bauAV → Ole | `Projekte/<p>/bauAV/bauAV_Laborauftraege.csv` mit `projekt_id, probe_id, parameter_code, laborauftrag_id` | nur Oles Entwurf („Feldnamen mit Flo abstimmen“) | Datei fehlt im Repo. Testdaten `laborauftrag_F*.csv` haben nur `Probe;Parameter`. Der bauAV-Export ist Herstellerangabe (Stufe C, [[bauAV – Schnittstellen für KI]]) und muss als `[Annahme]` gekennzeichnet werden. |
| Ole → Flo | `laborberichte/<p>_laborwerte.csv`, 21 Spalten | Entwurf | Medium, Bezug (OS/TS), BG als Zahl und Prüfbericht-Datum fehlen. Für Korrekturberichte gibt es keine Version. |
| Flo → Jassin | laut Teamtext JSON, Feldnamen `ergebnis_roh, Raum, Bauteil, Material` (Jassin-Bauplan, Schnittstelle) | nein | Feldname `wert_roh` gegen `ergebnis_roh`. Jassin ignoriert `wert_art`/`wert_zahl` und klassifiziert neu. Material und Adresse kommen nur über den mobiplan-Merge. |
| Jassin → Flo/Carlo | JSON mit Grenzwert, Bewertung, Quelle | nein | Flos Knoten „Messungen je Probe zusammenfassen“ übernimmt nur Grenzwert und Bewertung. Quelle, Bezug und Stand gehen verloren, die Fundstelle fehlt dann im Gutachten (Leitplanken §8). |
| → Carlo (Gutachten) | – | nein | Für Word/PDF gibt es keine Feldliste und keine Vorlage. |
| → Elouan (Klärungsliste) | Problem-Mails von Ole, `offene_messungen` von Flo/Jassin | nein | Offen ist, was die Liste speist und wohin eine Klärung zurückgeschrieben wird. |

**Vorschlag:** Heute eine Notiz „Datenvertrag Team-PoC“ anlegen: eine Messung = ein Datensatz mit festen Feldnamen. Ole, Flo und Jassin zeichnen ab. Die Felder Medium, Bezug und BG gehören von Anfang an hinein.

## Je Person
### Ole: Labor-Eingang
Siehe [[Analyse Labor-Eingang v2 (10.12.)]].
- **Kern stimmt.**
- **Nie bis zur CSV gelaufen:** Die Ordner-IDs sind Platzhalter.
- **Stille Fehler in der Prüfung:**
  - „nachgewiesen“ steckt als Teilstring in „nicht nachgewiesen“,
  - vertauschte Proben werden nicht erkannt,
  - Faktor 1.000 bei „3.100“.
- **Fehlende Werte** werden nicht als `ausstehend` gemeldet.

### Jassin: Grenzwerte und Vergleich
**Stark:**
- Die Regeltabelle stimmt mit der amtlichen Quelle überein: 38 Werte belegt, 1 abgeleitet und gekennzeichnet (Prüfer gegen VH 2022 Anl. IV und BBodSchV 2023).
- `<BG` über dem Grenzwert wird richtig zu „Prüfung erforderlich“.
- Ein Vorschlag des Agenten setzt nie selbst einen Grenzwert.

**Mängel:**
| Schwere | Mangel | Beleg |
|---|---|---|
| schwer | **Tab. 4 Cu, Ni, Cr, Hg, Tl fehlen.** Bauschutt mit Cu 400 mg/kg TS bekommt „Kein Befund“ (gegen 2.500 OS aus Tab. 1), obwohl nach VH Tab. 4 Verdacht auf „gefährlich“ besteht. | `grenzwerte_regeln_BE_BB.json`: Kupfer nur A06 (2.500, Tab. 1) |
| schwer | Feldname `ergebnis_roh` gegen Oles `wert_roh` | `kern.js` Z. 184, 241, 257 |
| mittel–schwer | **Wächter lässt erfundene Werte durch.** W5 verwirft Zitatteile unter 10 Zeichen, W6 prüft die Zahl nur als Teilstring im Zitat („14“ aus „HP 14“). Es gibt keinen Abgleich von Parameter und Bezug. Das berührt das Abbruchkriterium GF 1B 3.1a. | `waechter.js` Z. 49–54 |
| mittel | POP (PCB, HBCD): „Erreichen“ ist laut VH schon Befund, der Code wertet `lo > g` | `kern.js` Z. 120 |
| mittel | „n. n.“ und „negativ“ werden vor der Einheit geprüft. Ein Eluat- oder Raumluft-Befund wird so zu „Kein Befund“ gegen einen Feststoffwert. | `kern.js` Z. 33 |
| mittel | Teilstring „boden“ macht aus Fußbodenestrich und Bodenfliese die Abfallart Boden (PAK 30 statt 20) | `kern.js` `abfallart()` |
| mittel | Die Tests (28/28) sind zirkulär: Soll und Code stammen aus derselben Tabelle. Testfälle 30/31 prüfen den Wert nicht. Negativtests für den Wächter fehlen. | `testfaelle.js` |

**Typ:** Der Recherche-Schritt ist ein Workflow mit begrenztem KI-Suchschritt (die Methodik-Notiz ordnet „Welcher Grenzwert gilt?“ als RAG ein). In F00–F21 gibt es keine echte Lücke, der Nutzen ist nicht gezeigt.

**Leitplanken:** Gemini und Tavily (USA) sind im PoC zulässig (Log #14). Der Lauf auf dem Zielprodukt (5–10 Fälle) ist offen.

### Flo: bauAV, mobiplan, Zusammenführen, „Prüfung 1“
- **Im Repo nicht nachweisbar:** eigener Ordner, Beispiel-CSV, Definition von „Prüfung 1“, Zusammenführungs-Workflow.
- **Vorhanden:**
  - Oles Stub `Flo – Eingang Laborwerte (Stub).json` (2 Knoten),
  - die Vorlage `Vorlage – Schadinsky - F00 - erster Durchlauf (Flo).json` bei Jassin.
- **Risiko 11.12.:** Ohne Flos CSV wird jede Mail-Zuordnung bei Ole zum Problemfall. Dann gibt es keinen Durchstich.
- **Dringend:**
  1. Beispiel-CSV F00 ins Repo legen.
  2. Datenvertrag mitzeichnen.
  3. „Prüfung 1“ in 3–5 Regeln festlegen.
  4. Im Zusammenfassungsknoten Quelle, Bezug und Stand mitgeben.

### Carlo: Gutachtenentwurf
- **Alles Vorhandene ist veraltet:** Alles im Repo stammt vom 29.11./02.12. und gehört zum alten Klärfall-Agenten S50 (V0/V0+/V1).
- **Der alte Bauplan schließt Word sogar aus:** „nur ein eigener Test S1 am Ende, wenn Zeit bleibt“.
- **Im Repo nicht nachweisbar:** Vorlage, Feldliste und Ausgabedatei.
- **Risiko 11.12. (größtes technisches Risiko des Durchstichs):** Der Meilenstein verlangt einen Word-Entwurf. In n8n Cloud gibt es keinen dokumentierten Weg, eine .docx-Vorlage zu füllen; der Code-Knoten hat keine npm-Module ([[Recherche Word-Ausgabe und Wissenssuche je Stack]]).
- **Möglicher Ausgangspunkt:** Oles python-docx-Ausgaben `07 Arbeitsplätze/Ole/PoC/ausgabe/referenz/F00_entwurf.docx` aus dem alten Weg.
- **Dringend:**
  1. Ausgabeweg heute festlegen. Fallback zuerst: HTML oder Markdown aus n8n, Umwandlung außerhalb.
  2. Feldliste „Gutachten ← Jassin-JSON“ schreiben.
  3. Klären, ob S50 weiterlebt.
- **Inhalt:** Vom Original nur das Layout übernehmen, keine Inhalte (nur erfundene Daten, Projektplan).

### Elouan: Oberfläche
- **Im Repo nicht nachweisbar:** Entwurf, Werkzeugwahl, Felder der Klärungsliste. Letzter Commit 28.11.
- **Risiko 11.12.:** gering. Mail und manueller Ordner ersetzen die Oberfläche im Durchstich.
- **Risiko 16.12.:** Ohne festgelegte Datenquelle wird die Oberfläche eine Attrappe.
- **Dringend:**
  1. n8n Form in derselben Instanz.
  2. Datenquelle festlegen (Problem-Mails und/oder `offene_messungen`).
  3. Die Aktion „Zuordnung klären“ definieren: was sie wohin schreibt und welchen Lauf sie neu auslöst.
- **Typ:** Ein Mensch entscheidet. Das ist Workflow mit Mensch und kein KI-Anteil.

## Abgleich mit dem Auftrag
| Auftragsschritt | Stand | Lücke |
|---|---|---|
| 1 2–3 Einsatzbereiche | im Vault vorhanden (05/1–2) | – |
| 2 ein Szenario begründet | K1 / Laborwerte-Workflow (Log #24) | Begründung muss zum jetzigen PoC passen und nicht mehr zu S50 |
| 3 PoC betriebswirtschaftlich + technisch | technisch: Stränge einzeln, kein Gesamtlauf. Betriebswirtschaftlich: **niemand zuständig** | Messgrößen fehlen im Flow (Soll-Vergleich, Problemquote, Prüfzeit je Problem-Mail, Kosten je Bericht). Ohne sie gibt es keinen Business Case gegen die CFO-Kriterien (≥ 30 %, ≥ 400 PL-h, Payback ≤ 12 Monate). |
| 4 Dauerbetrieb | Gliederung steht ([[Prüfraster Dauerbetrieb]], Log #25) | Text schreiben, **niemand zuständig** |
| Agent oder Workflow | kein Strang ist ein Agent | Entscheidung nötig, siehe unten |

## Zeitplan
- **11.12. Durchstich** (zwei zeitversetzte Berichte → Word-Entwurf mit Ampel und „ausstehend“): **nicht realistisch** in voller Form.
  - Ole ist nie bis zur CSV gelaufen.
  - Flos CSV fehlt.
  - Der Feldvertrag fehlt.
  - Der Word-Weg ist ungeklärt.
  - „ausstehend“ ist nirgends eingebaut.
- **Kritischer Pfad:** Datenvertrag → Ole lauffähig → Flo-CSV → Jassin liest `wert_roh` → Carlo-Ausgabe.
- **Vorschlag zum Streichen bzw. Verschieben auf „Ausblick“:**
  - OCR,
  - Excel-Eingang,
  - Elouans Oberfläche über ein n8n-Formular hinaus,
  - Boden-Pfad (BBodSchV),
  - Eluat und Luft im Vergleich. Diese bleiben als Feld im Datenformat, ohne Vergleich.
- **12.12. Messen:** nur möglich, wenn vorher je Testbericht ein Soll abgetippt ist. Das kann heute schon jemand parallel machen.
- **Puffer:** Für Bericht und Folien bleiben 13.–15.12. Dieser Teil hat heute keinen Verantwortlichen.

## Zielkonflikte (nicht weggemittelt)
- **Fachlich gegen Zeit:** Die Fachsicht verlangt Medium, Bezug, BG, Versionierung und „null stille Fehler“ (BL 1A 1.5, GF 1B 3.1a). Die Zeit reicht nicht für alles. Felder ins Format aufnehmen ist billig, Logik dafür bauen ist teuer.
- **Auftrag gegen Ehrlichkeit:** Der Auftrag fragt nach Agenten. Der PoC ist ein Workflow. Ein Agent-Etikett ohne Agent fällt in TP 1 auf. Kein Agent-Anteil schwächt die Antwort auf den Auftrag.
- **Datenschutz gegen Tempo:** Claude, Gemini und Tavily sind im PoC zulässig. Ohne die 5–10 Fälle auf dem Zielprodukt (Mistral EU) bleibt die Aussage zum Zielprodukt offen (Log #14).

## Fünf Entscheidungen für das Team heute
1. **Datenvertrag:** ein Format (CSV oder JSON), feste Feldnamen inkl. Medium, Bezug, BG und Status `ausstehend`. Wer zeichnet ab?
2. **Wer übernimmt P4** (Business Case, Dauerbetrieb, Agent-Begründung, Folien)?
3. **Agent-Frage:**
   - Variante (a): offen „Workflow“ berichten und begründen (Log #19).
   - Variante (b): einen kleinen echten Agent-Anteil bauen und messen, etwa Klärung einer Zuordnung bei mehrdeutiger Probe „P7“ mit offenem Lösungsweg.
4. **Durchstich verkleinern:** Was ist am 11.12. Pflicht, was „Ausblick“?
5. **Projektplan und Entscheidungslog** mit den neuen Rollen nachziehen (Projektmanager, nach Freigabe).
