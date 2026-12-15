---
typ: notiz
tags: [poc, n8n, grenzwerte, export]
stand: 2026-12-15
---

# Export Grenzwert-Pfad (Stand 15.12.2026, abends)

**Datei:** `Jassin – Grenzwerte ermitteln und vergleichen (n8n-Export 15.12.2026).json`. Das ist die Anwendungsversion für echte Daten, mit Jassins aufgeräumtem Layout. Sie ist inhaltlich gleich mit dem Workflow `cSA4mgegNFkJXqjX` in n8n (geprüft 15.12.: Code, Einstellungen, Verbindungen, Layout).

**Importieren:** In n8n „Import from File“ wählen. Danach:
1. Bei *Google Gemini Chat Model* und *tavily_suche* das eigene Konto auswählen. Die Verknüpfungen in der Datei passen nur auf Jassins n8n.
2. Drei Datentabellen anlegen (alle Spalten als Text):
   - `gw_regeln`: regel_id, art, haerte, status, daten, bestaetigt_von, bestaetigt_am, kandidat_id
   - `gw_kandidaten`: kandidat_id, quelle, status, projekt_id, parameter, materialklasse, bundesland, bewertung_alt, bewertung_neu, grund, geltung, person, daten, entschieden_von, entschieden_am
   - `gw_faelle`: signatur, projekt_id
3. Optional: Bei *Mail an Blanco* ein Gmail-Konto verbinden, die Adresse eintragen und den Knoten einschalten.
4. Die Formulare (*PL meldet Korrektur*, *Blanco öffnet das Formular*) nur mit Basic Auth aktivieren.

**Schnittstellen:**
- **Eingang:** Flos Format `flo-1.0`, also seine Hülle mit `auftrag`, `proben` und `messungen`, unverändert. Getestet mit Flos echtem Output (2026-0043) und 7 Varianten davon.
- **Ausgang:** dieselbe Hülle zurück, die Messungen ergänzt um Grenzwert, Bewertung, Status und Klärung. Dazu `grenzwerte` (Zählung) und der Block `gutachten` in Carlos Eingabeformat. Geprüft am 15.12. mit Carlos echtem Code (K1 + K2 aus „Gutachtenentwurf (Baustein Carlo)“): Das Gutachten-HTML entsteht ohne Fehler, Projektnummer, Auftrags-ID, Datum der Beauftragung und Bearbeiter sind gefüllt. Was Flo nicht liefert (z. B. Baujahr, Probenehmer, Prüfer), zeigt Carlo als gelbe Lücke.

**Getestet:** siehe `../anwendungstest/Anwendungstest 15.12.md`, Abschnitt „Gesamttest nach dem Aufräumen“.
