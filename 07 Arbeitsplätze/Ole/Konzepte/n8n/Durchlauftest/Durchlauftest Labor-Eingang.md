---
typ: test
tags: [poc, n8n, labor-eingang, test, benchmark]
besitzer: Ole
stand: 2026-12-14
---

# Durchlauftest Labor-Eingang

Ein Durchlauf des echten Workflows *Labor-Eingang (Ole) v2* (n8n, ID `X1GclAl0H6JjZSwG`), von der Mail bzw. dem Projektordner bis zur Projekt-CSV. Er misst, was die Unit-Tests in `Testbereich/Code/` nicht messen: Stimmen die eingetragenen Werte mit dem PDF? Kommt ein falscher Wert ohne Meldung durch? Wie viele Fälle landen beim Menschen?

> [!warning] Das Soll füllt Ole, nicht Claude
> Die Berichte A–E hat Gemini erzeugt, F00 ist ungeklärt. Das Soll muss ein Mensch aus dem PDF abtippen. Erzeugt oder liest es dasselbe Modell, das später als Leser getestet wird, prüft der Test nur sich selbst (Regel 6, [[Benchmarks PoC]] §1). Claude hat die bauAV-Aufträge und die Fallliste angelegt, aber kein Soll.

## Inhalt
| Datei | Wer füllt | Inhalt |
|---|---|---|
| `Projekte/<projekt>/bauAV/bauAV_Laborauftraege.csv` | fertig | Was beauftragt ist, im Format aus `test_zuordnen.js` |
| `faelle.csv` | fertig, Grenzfälle prüfen | 14 Fälle (A–F00, G1–G7) mit Weg, Projekt, Soll-Routing, erwarteten `ausstehend`-Zeilen, Hinweisen und Klärungen (`erwartet_klaerung`, Form `Probe/parameter_code`, mehrere mit `\|`) |
| `soll/soll_<bericht>.csv` | **Ole** | Je Messwert eine Zeile: `probe;parameter;wert_roh;einheit` genau wie im PDF |
| `protokoll.csv` | **Ole**, beim Lauf | Je Fall: n8n-Lauf, Laufzeit, Problem-Mail ja/nein, Art, Gründe aus der Mail, Tokens |
| `ergebnis/` | **Ole**, nach dem Lauf | Die heruntergeladenen `<projekt>_laborwerte.csv` aus OneDrive |
| `auswerter.js`, `test_auswerter.js` | fertig | Vergleich und seine Tests (`node test_auswerter.js` → `FEHLER: 0`) |

## Die Fälle
| Fall | Bericht | Weg | Projekt | Soll | Was er prüft |
|---|---|---|---|---|---|
| A | Variante A | Mail | PRJ-2026-119 | eingetragen | Asbest mit Faserart, KMF-Index, `n. a.`, Tausenderpunkt. **Soll-Ist:** PR-03 Asbest beauftragt, nicht geliefert → `ausstehend`. PR-06 Chrom nicht beauftragt → Hinweis-Mail |
| B | Variante B | Mail | A-2026-0914 | eingetragen | Probe nur in der ersten Zeile eines Blocks, `n. n.`. MP-15 Lindan nicht beauftragt → Hinweis-Mail |
| C | Variante C | Mail | 2026-7730 | eingetragen | Zwei Seiten, `4.120mg/kg` ohne Leerzeichen, `n. b.` |
| D1 | Variante D | Mail | – | **Problem** | Nur Labor-Auftragsnummer, keine Projektnummer. Der Flow darf nicht raten (BL 1B 3.4b) |
| D2 | Variante D | Ordner | 2026-0444 | eingetragen | Matrix im Querformat. `–` heißt „nicht beauftragt“ und darf kein Wert werden |
| E | Variante E | Ordner | 2026-309 | eingetragen | Zwei Tabellen, Gehaltsklasse, zwei Faserarten. GP-09 Blei beauftragt, nicht geliefert → `ausstehend` |
| F00 | F00 | Mail | 2026-0417 | eingetragen | Vier Seiten, Probe fehlt in Folgezeilen |

> [!question] Vor dem Lauf entscheiden
> 1. **Grenzfälle bei der Projektnummer:** B („Auftragszeichen A-2026-0914“), C („Auftragsnummer / Referenz: 2026-7730“) und F00 („Auftrag: 2026-0417“) nennen eine Nummer, aber nicht eindeutig als *unsere* Projektnummer. Im Soll steht `eingetragen`. Falls du meinst, der Flow soll dort nicht zuordnen, ändere in `faelle.csv` `soll_routing` auf `problem` und leere `soll`. **Vor dem Lauf festlegen, nicht danach.**
> 2. **Herkunft F00:** Hat Claude die Datei erzeugt, ist F00 mit Claude als Leser kein gültiger Fall. Dann den Lauf mit Mistral machen oder F00 im Bericht als Einschränkung nennen.

## Ablauf
1. **Soll abtippen** (vor dem Lauf, ohne die Ausgabe des Flows anzusehen): `soll/soll_A.csv` bis `soll_F00.csv`. Je Messwert eine Zeile, Werte wörtlich (`< 0,2`, `nicht nachgewiesen`, `4.820`). Was im PDF `–` ist, kommt **nicht** ins Soll. Eine Zeile ohne eigene Probe bekommt die Probe der Zeile darüber. In Excel speichern als *CSV UTF-8*. Semikolon ist in Ordnung.
2. **Projektordner hochladen:** `Projekte/` in den OneDrive-Ordner kopieren, den der Workflow liest. Die vorhandenen Testprojekte vorher wegräumen, sonst stören deren bauAV-Proben die Zuordnung. Danach die Ordner-IDs im Workflow prüfen.
3. **Workflow-Version festhalten:** Version und KI-Schalter (`claude` oder `mistral`) in `protokoll.csv` beim ersten Fall unter `gruende` notieren. Während des Tests nichts mehr am Flow ändern.
4. **Fälle einspielen**, einen nach dem anderen:
   - **Mail (A, B, C, D1, F00):** PDF als Anhang ans Testpostfach. **Dateiname unverändert lassen**, der Auswerter findet die Zeilen über `datei`.
   - **Ordner (D2, E):** PDF in `Projekte/<projekt>/manuell_eingetragene_laborberichte/` legen.
   - Nach jedem Fall in `protokoll.csv` eintragen: Lauf-ID, Laufzeit in Sekunden (n8n *Executions*), `problem_mail` = ja/nein, `art` = problem/hinweis/keine, `gruende` = die Gründe aus der Mail, Tokens, falls ablesbar.
5. **Ergebnis holen:** jede `laborberichte/<projekt>_laborwerte.csv` aus OneDrive nach `ergebnis/` laden.
6. **Auswerten:** im Ordner `Durchlauftest` ausführen: `node auswerter.js`. Das Ergebnis steht in `auswertung/auswertung.md`, jede Abweichung einzeln in `auswertung/details.csv`.
7. **Optional, Wiederholung:** Fall A ein zweites Mal schicken und neu auswerten. `Dubletten` muss 0 bleiben.

## Was der Auswerter zählt
| Kennzahl | Bedeutung | Ziel |
|---|---|---|
| **Stille Fehler** | Wert falsch, Einheit falsch, Wert fehlt oder erfunden, **und** keine Mail zu diesem Fall | 0, Abbruchgrund (GF 1B 3.1a) |
| **Asbest-Urteil falsch** | Spalte `asbest_befund` gegen das Soll: `nachgewiesen` statt nein, `nicht_nachgewiesen` statt ja, leer, oder ja/nein, obwohl eine Klärung erwartet ist. Nur eine alte Datei ohne diese Spalte wird noch über den Text in `wert_roh` gelesen (PoC-Umfang Asbest, [[Feedback Prof 10.12.]]) | 0 |
| **Widerspruch in der Projektdatei ohne Klärung** | Endzustand der Datei: Werte aus mehreren Berichten für dieselbe Probe und denselben Parameter widersprechen sich, und keine der Zeilen steht als `klaerung`. Eine Datei ohne Spalte `status` gilt als nicht markiert | 0 |
| Asbest „unklar“ | `asbest_befund` = `unklar`, obwohl das Soll ja oder nein sagt. Kein falsches Urteil, aber Arbeit für den Menschen | |
| richtig / falsch / fehlt / erfunden | Vergleich je Messwert: Probe + Parameter, dann Wert wörtlich (Leerzeichen egal), dann Einheit | |
| Routing falsch | eingetragen statt Problem-Mail oder umgekehrt, nur gelaufene Fälle | 0 |
| Problemquote, Fehlalarme | Fälle mit Mail, bezogen auf die gelaufenen Fälle; Mail, obwohl alles richtig war und weder Hinweis noch Klärung erwartet | Eingang für den Business Case (Benchmarks §9a) |
| `ausstehend`, Hinweis, Klärung | Ob die erwarteten Soll-Ist-Zeilen, Hinweis-Mails und Klärungen kamen | alle |

**Nicht gelaufene Fälle** (kein Eintrag in `protokoll.csv`, keine Zeile in `ergebnis/`) wertet der Auswerter nicht. Er nennt sie oben in `auswertung.md`. Alle Quoten beziehen sich nur auf gelaufene Fälle. Bis zum 14.12. zählten sie als „Routing falsch“.

**Grenzen:**
- Bei einer erwarteten Klärung prüft der Auswerter den Status `klaerung` in der Datei. Hat die Datei keine Spalte `status` (Läufe bis 14.12.), reicht es, dass die Mail die Probe nennt.
- Gibt es zu einem Fall eine Mail, zählt jeder Fehler darin als gemeldet. Ob die Mail den richtigen Wert nennt, prüft der Auswerter nicht. Bei Fehlern in einem gemeldeten Fall in die Mail schauen.
- Parameternamen gelten als gleich, wenn alle Wörter des einen im anderen stehen (`PAK` = `PAK (EPA 16)`). Zwei Parameter mit fast gleichem Namen an derselben Probe können verwechselt werden. Bei Zweifeln `details.csv` ansehen.
- Sieben Fälle aus sechs erfundenen Berichten zeigen, ob der Flow durchläuft und wo er Fehler macht. Für eine belastbare Fehlerquote reichen sie nicht.

## Offene Punkte aus den Läufen
Stand 14.12.2026. Gefunden im Durchlauftest. Zwei Punkte sind im Code behoben und seit dem 14.12. (20:46 Uhr) in n8n eingespielt, n8n-Version `3bb1e5a9` „Status und Klärung speichern“. Mit dieser Version liefen am 14.12. die Prüfläufe 47–50 (siehe unten). Rückweg: Version `e03f5fa7` in n8n wiederherstellen.
- **Veraltete Fassung erkennen (Lauf 46):** Kommt ein Bericht nach seiner Korrektur an (G1 nach G2), sieht der Flow nicht, dass `KUA-2026-1104` die ältere Fassung von `KUA-2026-1104-V2` ist. Die alten Werte landen als Klärung in der Liste, statt abgewiesen zu werden. Die Hinweis-Mail nennt bei Doppelungen nur den alten Wert aus der Liste, nicht den neuen aus dem Bericht. Ein Widerspruch (MP-03 Asbest) fällt so nur über die KI-Bewertung auf.
- **Archivierung im Ordnerweg (Lauf 46):** G3 lag nach Lauf 45 noch in `manuell_eingetragene_laborberichte` und wurde in Lauf 46 erneut gelesen. Folgen hatte das keine (gleiche Zeilen ersetzt), es kostet aber bei jedem Lauf einen KI-Aufruf.
- **Abschluss trotz Klärung:** „Abschluss prüfen“ schreibt `_abgeschlossen_<projekt>.txt`, auch wenn Zeilen mit Status `klaerung` offen sind (0431, 0412 in Lauf 46). **Behoben am 14.12. abends** (`abschluss.js`, Tests AB7, AB8 und A15). In den Läufen 47 und 48 entstand für 0412 keine Merkdatei, für 0418 schon. Die Merkdatei von 0412 aus Lauf 46 wurde vorher von Hand umbenannt (`_pausiert2_abgeschlossen_2026-0412.txt`). Die von 0431 liegt weiter in OneDrive. Solange sie dort liegt, überspringt der Flow 0431.
- **Klärung geht beim nächsten Lauf verloren:** Die Datei hatte nur 8 Spalten ohne `status`. Beim Wiedereinlesen wurde jede Zeile mit Wert `vollstaendig`. **Behoben am 14.12. abends** (`zuordnen.js` schreibt `einheit`, `status`, `klaerung_grund`; Tests A7–A15). Seit Lauf 47 hat die Datei von 0412 in OneDrive 11 Spalten. Die 6 V1-Zeilen stehen auf `klaerung`. Bei den V2-Zeilen ist `einheit` leer, weil sie aus der alten Datei mit 8 Spalten stammen. Die Dateien in `ergebnis/` sind noch der alte Stand mit 8 Spalten.
- **Widerspruch im Endzustand (2026-0412):** MP-03 Asbest steht einmal als `nachgewiesen` (V2) und einmal als `nicht_nachgewiesen` (V1) in der Datei, Nach Lauf 46 stand das ohne Markierung in der Datei. Der Auswerter zeigt das als „Widerspruch ohne Klärung: 1“. Seit Lauf 47 ist die V1-Zeile in OneDrive als `klaerung` markiert. `ergebnis/` ist noch nicht neu geladen.
- **Noch offen im Code:** `version` wird nicht gespeichert. Bei einem doppelten Wert wird nur die neue Zeile zur Klärung, die ältere bleibt `vollstaendig`.
- **Fälle A–F00 sind nie gelaufen.** Gewertet sind nur G1–G7. G1 lief nach G2 (falsche Reihenfolge), sein Fehlalarm bleibt bis zum Neulauf stehen.

### Prüfläufe mit der Version `3bb1e5a9` (14.12.2026)
Diese Läufe prüfen die Korrektur. Sie sind keine Fälle und stehen deshalb nicht in `protokoll.csv`. Die Uhrzeiten sind in Berliner Zeit angegeben.

| Lauf | Uhrzeit | Lage vorher | Ergebnis |
|---|---|---|---|
| 47 | 20:51–20:54 | G1 im manuell-Ordner von 0412, G3 im Ordner von 0418, Merkdatei von 0412 umbenannt | Datei von 0412 mit 11 Spalten, 6 V1-Zeilen `klaerung` mit Grund „doppelt zu Bericht KUA-2026-1104-V2“. „Abschluss prüfen“ gibt nur 0418 aus. ✅ |
| 48 | 20:57–20:59 | unverändert | Gleiches Ergebnis. Beweist das Erhalten nicht, weil G1 wieder gelesen und die Klärung neu berechnet wurde. |
| 49 | 21:04 (2 s) | G1 nach `Durchlauftest_erledigt` verschoben (`G1_KUA-2026-1104_V1_lauf46.pdf`) | Leerlauf, vermutlich durch das Verschieben ausgelöst. Ohne Folgen. |
| 50 | 21:04–21:06 | nur G3 im Ordner | Nur die Datei von 0418 wurde geschrieben. 0412 blieb unberührt, weil es keinen neuen Bericht gab. Beweist das Erhalten ebenfalls nicht. |

**Ergebnis:** Status und Klärung werden geschrieben, und eine offene Klärung verhindert den Abschluss (Läufe 47 und 48). Dass eine gespeicherte Klärung das Wiedereinlesen übersteht, belegt nur der Test A15 in `test_umbau.js`. Er schlägt mit dem alten Code fehl (5 → 0 Klärungen, Merkdatei für 0412) und läuft mit dem neuen durch. Einen echten Lauf gibt es dafür nicht, weil kein dritter Bericht für 0412 vorliegt.

**Nebenbefund:** G3 wurde in den Läufen 46 bis 50 jedes Mal neu gelesen, weil der Bericht das Projekt nennt (Ausnahme für Korrekturen) und die Datei im Ordner bleibt. Siehe „Archivierung im Ordnerweg“.
