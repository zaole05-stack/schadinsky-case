# Auswertung Durchlauftest Labor-Eingang

Erzeugt: 2026-12-14T19:05:06.717Z · Ist-Zeilen gelesen: 24

> [!warning] Ohne Soll, nicht gewertet: A, B, C, D2, E, F00

> [!warning] Protokoll fehlt (problem_mail leer): A, B, C, D1, D2, E, F00, G1

## Kennzahlen

| Kennzahl | Wert | Ziel |
|---|---|---|
| **Stille Fehler** (falsch eingetragen, keine Mail) | **0** | 0 (GF 1B 3.1a) |
| **Asbest-Urteil falsch** | **0** | 0 |
| Werte richtig | 23 von 23 (100.0 %) | |
| Wert falsch / Einheit falsch | 0 / 0 | |
| Wert fehlt / erfunden | 0 / 0 | |
| Dubletten | 0 | 0 |
| Routing falsch (eingetragen statt Problem oder umgekehrt) | 9 von 14 | 0 |
| Problemquote (Fälle mit Mail) | 3 von 14 (21.4 %) | |
| Fehlalarme | 1 | |
| Laufzeit je Fall (Mittel) | 57.0 s | |
| Tokens ein / aus (Summe) | 24014 / 16930 | |

## Je Fall

| Fall | Routing Soll → Ist | richtig | falsch | Einheit | fehlt | erfunden | Asbest falsch | still | Fehlalarm | ausstehend | Hinweis |
|---|---|---|---|---|---|---|---|---|---|---|---|
| A | eingetragen → nichts ❌ | kein Soll | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0/1 | fehlt |
| B | eingetragen → nichts ❌ | kein Soll | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | fehlt |
| C | eingetragen → nichts ❌ | kein Soll | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | – |
| D1 | problem → nichts ❌ | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | – |
| D2 | eingetragen → nichts ❌ | kein Soll | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | – |
| E | eingetragen → nichts ❌ | kein Soll | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0/1 | – |
| F00 | eingetragen → nichts ❌ | kein Soll | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | – |
| G1 | eingetragen → nichts ❌ | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | – |
| G2 | eingetragen → eingetragen | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | – |
| G3 | eingetragen → nichts ❌ | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | – |
| G4 | eingetragen → eingetragen | 10 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | – |
| G5 | eingetragen → eingetragen | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1/1 | ja |
| G6 | problem → problem | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | – |
| G7 | eingetragen → eingetragen | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | – | – |

## Abweichungen

| Fall | Urteil | Probe | Parameter (Soll / Ist) | Soll | Ist | Asbest |
|---|---|---|---|---|---|---|
