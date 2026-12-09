---
typ: konzept
tags: [poc, n8n, labor, schnittstelle, entwurf]
status: Entwurf, Feldnamen mit Flo und Jassin abstimmen
---

# Schnittstelle: Labor-Eingang (Ole) → Projekt-JSON → Flo

**Stand 09.12., Variante B:** Zwei getrennte Ordner. Flo schreibt die Projektdaten nach `Projekte/BauAV`, Ole liest dort nur. Oles Workflow schreibt je Projekt eine Ergebnis-JSON nach `Projekte/LaborOutput`. Keiner schreibt in die Dateien des anderen. Flo bekommt Zugriff über das geteilte OneDrive-Credential in n8n (gleiche Ordner-IDs). Workflow: *Labor-Eingang (Ole) v2* (n8n, ID `X1GclAl0H6JjZSwG`). Die alte Fassung *Labor-Eingang (Ole)* bleibt als Sicherung, bis Ole sie archiviert.

## Ablauf
1. **Eingang:** Laborbericht kommt als Mail-Anhang ins Outlook-Testpostfach **oder** wird von Hand im OneDrive-Ordner `Projekte/Labor berichte` abgelegt.
2. **Lesen:** PDF mit Textebene, CSV/Text, Excel. Scans ohne Textebene und andere Dateitypen gehen an die Sammeladresse.
3. **KI liest:** Es liest immer nur eine KI. Welche, legt der Schalter *KI wählen* direkt hinter *Eingang* fest: `claude` oder `mistral`. Er gilt für alle Formate, die Problembewertung und die Fehlermeldung. Zum Testen reicht es, den Wert dort zu ändern.
   - **PDF mit Claude:** Claude bekommt die PDF-Datei direkt.
   - **PDF mit Mistral:** Mistral OCR liest das PDF mit Layout, Tabellen werden dabei zu Markdown. Danach füllt Mistral das Schema.
   - **CSV/Excel:** Die gewählte KI liest den Text mit Spaltennamen.
   - **Prüfung danach (alle Formate):** Jeder Wert muss wörtlich in der Textebene des Dokuments stehen. Bei PDFs liest die KI diese Textebene nicht, sie dient nur der Kontrolle.
   - **Grenze:** Ein Wert, der der falschen Probe zugeordnet wurde, aber irgendwo im Text vorkommt, fällt nicht auf. Der frühere Abgleich zweier Leser (Weg 2) ist entfernt und steht noch im Versionsverlauf des Workflows.
4. **Zuordnen:** Über die Labor-Auftragsnummer wird das passende Projekt in `Projekte/BauAV` gesucht (Feld `labor_auftragsnummern`, sonst `projektnummer`, sonst die Projektreferenz aus dem Bericht).
5. **Eintragen:** In `Projekte/LaborOutput/<projektnummer>.json` kommt der Bericht in den Abschnitt `laborberichte`. Fehlt die Datei, wird sie angelegt. Die Kopfdaten (Projektnummer, Objekt, Adresse, Labor-Auftragsnummern) werden bei jedem Lauf frisch aus BauAV übernommen. Kommt derselbe Bericht noch einmal (gleiche Prüfberichtsnummer oder gleicher Dateiname), wird er ersetzt, nicht doppelt angelegt.
6. **Problemfälle** (nicht zu 100 % gelesen, kein passendes Projekt):
   - Eine KI stuft jedes Problem ein (z. B. Fehlalarm oder Wertabweichung), bewertet seine Schwere und schreibt einen Prüfvorschlag in einfacher Sprache. Sie entscheidet nichts.
   - Danach geht eine Mail mit Anhang an die Sammeladresse `shadinskytest@outlook.de`, mit der Dringlichkeit im Betreff.
   - Es wird keine Ergebnis-JSON angelegt.
7. **Technische Abbrüche** (z. B. Zugang abgelaufen): Der Zweig *Fehlermeldung* im selben Workflow schickt eine verständliche Mail an die Sammeladresse. Siehe [[Fehlermeldungen verständlich machen]].

**Testbereich:** Bis Flos Dateien in BauAV liegen, kommen dort Oles Test-JSONs hinein (`Testbereich/Projekte/`, eine je Testfall F00–F21). Zum Anknüpfen werden nur die Ordner-ID im Knoten *BauAV-Ordner lesen* und die drei Feldnamen oben im Knoten *Zuordnen und eintragen* angepasst.

## Ergebnis-JSON in LaborOutput (vorläufig)

```json
{
  "projektnummer": "2026-0417",
  "objekt": "Grundschule am Lindenhof, Haus B",
  "adresse": "Lindenhofweg 12, Berlin",
  "labor_auftragsnummern": ["2026-0417"],
  "laborberichte": [
    {
      "pruefbericht_nr": "LB-0417",
      "labor": "Prüflabor Muster (erfunden)",
      "labor_auftragsnummer": "2026-0417",
      "datei": "laborbericht_F00.pdf",
      "absender": "labor@example.com",
      "eingang": "2026-12-09T10:15:00Z",
      "eingetragen_am": "2026-12-09T10:16:02Z",
      "messungen": [
        { "probe": "P-031", "parameter": "Asbest", "wert_roh": "nachgewiesen", "wert_art": "positiv", "wert_zahl": null, "einheit": "–", "labornummer": "L26001", "seite": 2 },
        { "probe": "P-033", "parameter": "PCB (Summe 6)", "wert_roh": "< 0,5", "wert_art": "kleiner_bg", "wert_zahl": 0.5, "einheit": "mg/kg", "labornummer": "L26004", "seite": 2 }
      ]
    }
  ]
}
```

| Feld | Wer schreibt | Bedeutung |
|---|---|---|
| `projektnummer`, `objekt`, `adresse` | Flo in BauAV, Ole übernimmt sie | Kopfdaten des Projekts |
| `labor_auftragsnummern` | Flo in BauAV | Nummern, unter denen das Labor die Aufträge führt. Schlüssel für die Zuordnung |
| `laborberichte` | **nur Ole**, nur in LaborOutput | ein Eintrag je Prüfbericht |
| `wert_roh` | Ole | genau wie im Bericht, für den Nachweis |
| `wert_art` | Ole | `zahl`, `kleiner_bg` (unter Bestimmungsgrenze), `nn` (nicht nachweisbar), `positiv`, `negativ` |
| `wert_zahl` | Ole | Zahl mit Punkt als Dezimaltrenner (`4.800` → 4800, `12,4` → 12.4). Bei `kleiner_bg` die Bestimmungsgrenze. Bei qualitativen Werten `null` |

## Offen
- Feldnamen in BauAV mit Flo abstimmen. Flos Dateien müssen mindestens `projektnummer` und `labor_auftragsnummern` enthalten. `probe` und `parameter` mit Jassin abstimmen, weil sie der Schlüssel für die Grenzwerte sind.
- Zwei Läufe gleichzeitig auf dieselbe Ergebnis-JSON überschreiben sich (letzter gewinnt). Im Test unkritisch, für den Dauerbetrieb klären.
- Upload in OneDrive höchstens 4 MB je Datei.
- Gemeinsamer Ordner im PoC: OneDrive im Microsoft-Testkonto (kein SharePoint, das gibt es nur mit M365-Firmenkonto), weil n8n Cloud keinen Firmenserver erreicht. Belege für Dateiserver und M365: CFO 1B 3.2a–e, CFO 2B 1.3a.
