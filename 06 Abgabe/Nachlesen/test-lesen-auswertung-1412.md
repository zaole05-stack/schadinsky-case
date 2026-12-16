> **Kopie zum Nachlesen.** Original: [`07 Arbeitsplätze/Ole/Konzepte/n8n/Durchlauftest/auswertung/auswertung.md`](../../07%20Arbeitspl%C3%A4tze/Ole/Konzepte/n8n/Durchlauftest/auswertung/auswertung.md) · erstellt von Ole
> In der Kopie sind nur die Verweise an GitHub angepasst, der Inhalt ist unverändert.
> Zurück zur [Übersicht](README.md).
>
> Automatisch erzeugte Auswertung. Gewertet sind **7 von 23** Testfällen; die übrigen sind nicht gelaufen.

# Auswertung Durchlauftest Labor-Eingang

Erzeugt: 2026-12-14T20:49:39.018Z · Ist-Zeilen gelesen: 36 · gewertet: 7 von 23 Fällen

> **Achtung:** Nicht gelaufen, nicht gewertet (kein Protokoll-Eintrag, keine Zeile): A, B, C, D1, D2, E, F00, H1, H2, H3, H4, H5, H6V1, H6V2, H7, H8



> **Achtung:** Die Ergebnis-Dateien haben keine Spalte status (Stand vor dem 14.12. abends). Ob eine Zeile als Klärung markiert ist, steht dann nicht in der Datei.

## Kennzahlen

Quoten beziehen sich nur auf die 7 gelaufenen Fälle.

| Kennzahl | Wert | Ziel |
|---|---|---|
| **Stille Fehler** (falsch eingetragen, keine Mail) | **0** | 0 (GF 1B 3.1a) |
| **Asbest-Urteil falsch** (Spalte asbest_befund gegen Soll) | **0** | 0 |
| **Widerspruch in der Projektdatei ohne Klärung** | **1** | 0 |
| Asbest „unklar“, obwohl das Soll ja oder nein sagt | 0 | |
| Werte richtig | 35 von 35 (100.0 %) | |
| Wert falsch / Einheit falsch | 0 / 0 | |
| Wert fehlt / erfunden | 0 / 0 | |
| Dubletten | 0 | 0 |
| Routing falsch (eingetragen statt Problem oder umgekehrt) | 0 von 7 | 0 |
| Problemquote (Fälle mit Mail) | 4 von 7 (57.1 %) | |
| Fehlalarme | 1 | |
| Laufzeit je Fall (Mittel) | 69.4 s | |
| Tokens ein / aus (Summe) | 28674 / 19480 | |

## Je Fall

| Fall | Routing Soll → Ist | richtig | falsch | Einheit | fehlt | erfunden | Asbest falsch | still | Fehlalarm | ausstehend | Hinweis | Klärung |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | eingetragen → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |
| B | eingetragen → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |
| C | eingetragen → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |
| D1 | problem → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |
| D2 | eingetragen → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |
| E | eingetragen → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |
| F00 | eingetragen → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |
| G1 | eingetragen → eingetragen | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | – | – | – |
| G2 | eingetragen → eingetragen | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | – | – |
| G3 | eingetragen → eingetragen | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | – | – |
| G4 | eingetragen → eingetragen | 10 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | – | – |
| G5 | eingetragen → eingetragen | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1/1 | ja | – |
| G6 | problem → problem | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | – | – |
| G7 | eingetragen → eingetragen | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | – | 2/2 |
| H1 | eingetragen → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |
| H2 | eingetragen → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |
| H3 | eingetragen → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |
| H4 | eingetragen → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |
| H5 | eingetragen → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |
| H6V1 | eingetragen → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |
| H6V2 | eingetragen → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |
| H7 | problem → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |
| H8 | eingetragen → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |

## Endzustand der Projektdateien

Probe und Parameter mit Werten aus mehreren Berichten: 6, davon widersprüchlich: 1 (Asbest: 1), davon ohne Klärung in der Datei: 1.

| Projekt | Probe | Parameter | Berichte | Werte | Urteil |
|---|---|---|---|---|---|
| 2026-0412 | MP-01 | asbest | KUA-2026-1104-V2 / KUA-2026-1104 | positiv (Chrysotil, ca. 5–20 Ma.-%) [nachgewiesen] / positiv (Chrysotil, ca. 5–20 Ma.-%) [nachgewiesen] | gleich |
| 2026-0412 | MP-01 | kmf | KUA-2026-1104-V2 / KUA-2026-1104 | nicht nachgewiesen / nicht nachgewiesen | gleich |
| 2026-0412 | MP-02 | asbest | KUA-2026-1104-V2 / KUA-2026-1104 | positiv (Amosit, ca. 1–5 Ma.-%) [nachgewiesen] / positiv (Amosit, ca. 1–5 Ma.-%) [nachgewiesen] | gleich |
| 2026-0412 | MP-03 | asbest | KUA-2026-1104-V2 / KUA-2026-1104 | positiv (Chrysotil, ca. 1–5 Ma.-%) [nachgewiesen] / nicht nachgewiesen [nicht_nachgewiesen] | Widerspruch, nicht markiert |
| 2026-0412 | MP-03 | blei | KUA-2026-1104-V2 / KUA-2026-1104 | 18,4 / 18,4 | gleich |
| 2026-0412 | MP-03 | quecksilber | KUA-2026-1104-V2 / KUA-2026-1104 | < 0,1 / < 0,1 | gleich |

## Abweichungen

| Fall | Urteil | Probe | Parameter (Soll / Ist) | Soll | Ist | Asbest |
|---|---|---|---|---|---|---|
