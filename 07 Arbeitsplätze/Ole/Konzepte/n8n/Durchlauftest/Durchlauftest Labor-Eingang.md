---
typ: test
tags: [poc, n8n, labor-eingang, test, benchmark]
besitzer: Ole
stand: 2026-12-10
---

# Durchlauftest Labor-Eingang

Ein Durchlauf des echten Workflows *Labor-Eingang (Ole) v2* (n8n, ID `X1GclAl0H6JjZSwG`), von der Mail bzw. dem Projektordner bis zur Projekt-CSV. Er misst, was die Unit-Tests in `Testbereich/Code/` nicht messen: Stimmen die eingetragenen Werte mit dem PDF? Kommt ein falscher Wert ohne Meldung durch? Wie viele Fälle landen beim Menschen?

> [!warning] Das Soll füllt Ole, nicht Claude
> Die Berichte A–E hat Gemini erzeugt, F00 ist ungeklärt. Das Soll muss ein Mensch aus dem PDF abtippen. Erzeugt oder liest es dasselbe Modell, das später als Leser getestet wird, prüft der Test nur sich selbst (Regel 6, [[Benchmarks PoC]] §1). Claude hat die bauAV-Aufträge und die Fallliste angelegt, aber kein Soll.

## Inhalt
| Datei | Wer füllt | Inhalt |
|---|---|---|
| `Projekte/<projekt>/bauAV/bauAV_Laborauftraege.csv` | fertig | Was beauftragt ist, im Format aus `test_zuordnen.js` |
| `faelle.csv` | fertig, Grenzfälle prüfen | 7 Fälle mit Weg, Projekt, Soll-Routing, erwarteten `ausstehend`-Zeilen und Hinweisen |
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
| **Asbest-Urteil falsch** | ja/nein aus Soll und Ist weichen ab (PoC-Umfang Asbest, [[Feedback Prof 10.12.]]) | 0 |
| richtig / falsch / fehlt / erfunden | Vergleich je Messwert: Probe + Parameter, dann Wert wörtlich (Leerzeichen egal), dann Einheit | |
| Routing falsch | eingetragen statt Problem-Mail oder umgekehrt | 0 |
| Problemquote, Fehlalarme | Fälle mit Mail; Mail, obwohl alles richtig war und kein Hinweis erwartet | Eingang für den Business Case (Benchmarks §9a) |
| `ausstehend`, Hinweis | Ob die erwarteten Soll-Ist-Zeilen und Hinweis-Mails kamen | alle |

**Grenzen:**
- Gibt es zu einem Fall eine Mail, zählt jeder Fehler darin als gemeldet. Ob die Mail den richtigen Wert nennt, prüft der Auswerter nicht. Bei Fehlern in einem gemeldeten Fall in die Mail schauen.
- Parameternamen gelten als gleich, wenn alle Wörter des einen im anderen stehen (`PAK` = `PAK (EPA 16)`). Zwei Parameter mit fast gleichem Namen an derselben Probe können verwechselt werden. Bei Zweifeln `details.csv` ansehen.
- Sieben Fälle aus sechs erfundenen Berichten zeigen, ob der Flow durchläuft und wo er Fehler macht. Für eine belastbare Fehlerquote reichen sie nicht.
