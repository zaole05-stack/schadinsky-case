---
typ: konzept
tags: [poc, n8n, labor, schnittstelle, entwurf]
status: Entwurf, Feldnamen mit Flo und Jassin abstimmen
---

# Schnittstelle: Labor-Eingang (Ole) → Projekt-CSV → Flo

**Stand 09.12., Projektordner:** Je Projekt ein Ordner `Projekte/<projekt>/` (z. B. `F00-SIM`) mit den Unterordnern `bauAV`, `laborberichte`, `manuell_eingetragene_laborberichte` und `mobiplan`. Flo schreibt in `bauAV`, Ole liest dort nur. Oles Workflow schreibt nur nach `laborberichte`. Workflow: *Labor-Eingang (Ole) v2* (n8n, ID `X1GclAl0H6JjZSwG`).

## Ablauf
1. **Eingang:** Laborbericht kommt als Mail-Anhang ins Outlook-Testpostfach **oder** ein Nutzer legt ihn in `Projekte/<projekt>/manuell_eingetragene_laborberichte` ab. Der Ordner-Trigger überwacht `Projekte` mit allen Unterordnern. Weiter geht nur, was im manuellen Ordner liegt. Das Projekt kommt dann aus dem Ordnerpfad.
2. **Lesen:** PDF mit Textebene, CSV/Text, Excel. Scans ohne Textebene und andere Dateitypen gehen an die Sammeladresse.
3. **KI liest:** Es liest immer nur eine KI. Welche, legt der Schalter *KI wählen* direkt hinter *Eingang* fest: `claude` oder `mistral`. Er gilt für alle Formate, die Problembewertung und die Fehlermeldung. Zum Testen reicht es, den Wert dort zu ändern.
   - **PDF mit Claude:** Claude bekommt die PDF-Datei direkt.
   - **PDF mit Mistral:** Mistral OCR liest das PDF mit Layout, Tabellen werden dabei zu Markdown. Danach füllt Mistral das Schema.
   - **CSV/Excel:** Die gewählte KI liest den Text mit Spaltennamen.
   - **Prüfung danach (alle Formate):** Jeder Wert muss wörtlich in der Textebene des Dokuments stehen. Bei PDFs liest die KI diese Textebene nicht, sie dient nur der Kontrolle.
   - **Grenze:** Ein Wert, der der falschen Probe zugeordnet wurde, aber irgendwo im Text vorkommt, fällt nicht auf. Der frühere Abgleich zweier Leser (Weg 2) ist entfernt und steht noch im Versionsverlauf des Workflows.
4. **Zuordnen:** Bei manueller Ablage gilt der Projektordner. Bei Mail werden die Proben des Berichts mit `bauAV/bauAV_Laborauftraege.csv` aller Projekte verglichen (`P-030` = `SIM-P-030`). Es gewinnt das Projekt mit den meisten Treffern. Kein Treffer oder Gleichstand → Problemfall.
5. **Eintragen:** Je Projekt eine Datei `laborberichte/<projekt>_laborwerte.csv`, eine Zeile je Messwert. Sie wird fortgeschrieben: Bisherige Zeilen bleiben, kommt derselbe Bericht noch einmal (gleiche Prüfberichtsnummer, sonst gleicher Dateiname), werden seine alten Zeilen ersetzt. Die Datei kann von Hand bearbeitet werden, der nächste Lauf liest sie wieder ein.
6. **Problemfälle** (nicht zu 100 % gelesen, kein passendes Projekt, kein Ordner `laborberichte`):
   - Eine KI stuft jedes Problem ein (z. B. Fehlalarm oder Wertabweichung), bewertet seine Schwere und schreibt einen Prüfvorschlag in einfacher Sprache. Sie entscheidet nichts.
   - Danach geht eine Mail mit Anhang an die Sammeladresse `shadinskytest@outlook.de`, mit der Dringlichkeit im Betreff.
   - Es wird nichts in die CSV geschrieben.
7. **Technische Abbrüche** (z. B. Zugang abgelaufen): Der Zweig *Fehlermeldung* im selben Workflow schickt eine verständliche Mail an die Sammeladresse. Siehe [[Fehlermeldungen verständlich machen]].

## Ergebnis-CSV in laborberichte (vorläufig)

Trenner Komma, Dezimalwerte im Feld `wert_roh` stehen in Anführungszeichen (`"3,1"`).

```csv
projekt_id,pruefbericht_nr,labor,labor_auftragsnummer,laborauftrag_id,probe_id,probe,labornummer,parameter,parameter_code,wert_roh,einheit,wert_art,wert_zahl,seite,im_laborauftrag,quelle,datei,eingang,eingetragen_am,ki
F00-SIM,LB-0417,Prüflabor Muster (erfunden),2026-0417,SIM-LA-B,SIM-P-034,P-034,L26005,PAK (EPA 16),pak_16,"3,1",mg/kg,zahl,3.1,2,ja,mail,laborbericht_F00.pdf,2026-12-09T10:15:00Z,2026-12-09T10:16:02Z,claude
```

| Feld | Herkunft | Bedeutung |
|---|---|---|
| `projekt_id` | Projektordner bzw. `bauAV_Laborauftraege.csv` | Projekt, dem der Bericht zugeordnet wurde |
| `laborauftrag_id`, `probe_id`, `parameter_code` | Flo in `bauAV_Laborauftraege.csv` | aus dem passenden Laborauftrag übernommen, leer wenn nicht beauftragt |
| `probe`, `parameter`, `wert_roh`, `einheit`, `labornummer`, `seite` | Ole (aus dem Bericht) | genau wie im Bericht, für den Nachweis |
| `wert_art` | Ole | `zahl`, `kleiner_bg` (unter Bestimmungsgrenze), `nn` (nicht nachweisbar), `positiv`, `negativ` |
| `wert_zahl` | Ole | Zahl mit Punkt (`4.800` → 4800, `12,4` → 12.4). Bei `kleiner_bg` die Bestimmungsgrenze. Bei qualitativen Werten leer |
| `im_laborauftrag` | Ole | `ja`, wenn Probe und Parameter in bauAV beauftragt sind, sonst `nein` |
| `quelle` | Ole | `mail` oder `ordner` |

## Offen
- Spalten von `bauAV_Laborauftraege.csv` mit Flo festhalten. Gebraucht werden `projekt_id`, `probe_id`, `parameter_code`, `laborauftrag_id`. `probe` und `parameter` mit Jassin abstimmen, weil sie der Schlüssel für die Grenzwerte sind.
- Zwei Läufe gleichzeitig auf dieselbe Ergebnis-CSV überschreiben sich (letzter gewinnt). Im Test unkritisch, für den Dauerbetrieb klären.
- Upload in OneDrive höchstens 4 MB je Datei.
- Ungetestet: ob der Ordner-Trigger (Ereignis „Datei geändert“, Unterordner eingeschlossen) auch neu angelegte Dateien meldet.
- Gemeinsamer Ordner im PoC: OneDrive im Microsoft-Testkonto (kein SharePoint, das gibt es nur mit M365-Firmenkonto), weil n8n Cloud keinen Firmenserver erreicht. Belege für Dateiserver und M365: CFO 1B 3.2a–e, CFO 2B 1.3a.
