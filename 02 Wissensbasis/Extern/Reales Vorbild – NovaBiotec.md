---
typ: extern
tags: [vorbild, novabiotec, plausibilität, poc-testdaten]
quelle: "novabiotec.de (Startseite, Über uns, Gefahrstoffe, Abfallmanagement), Auftragsformular_AG_neu.pdf, PN-Protokoll_Feststoffproben.pdf, Referenzliste_Gefahrstoffe_2024.pdf; abgerufen 10.12.2026"
stand: 2026-12-10
---

# Reales Vorbild – NovaBiotec Dr. Fechter GmbH

> [!info] Reales Vorbild des Case
> Der Case beruht auf der NovaBiotec Dr. Fechter GmbH (Berlin). Der Dozent hat mit deren GF einen Fachartikel geschrieben → [[Pohland & Kühl 2025 – Abfallmanagement am Bau]]. Die Broschüre 2016 nennt **gegründet 1997, ca. 15 Mitarbeitende, vor allem Berlin und Brandenburg**, also dieselben Eckdaten wie im Case.
> Entscheidung Ole (10.12.2026): Die Angaben gelten als zutreffend und dürfen genutzt werden. Quelle immer als „novabiotec.de“ bzw. Dokumentname angeben. Bei Widerspruch zu einem Interview gilt weiter die neueste Case-Information. Namen echter Mitarbeitender stehen hier bewusst nicht.

## Übereinstimmungen mit dem Case
| Merkmal | NovaBiotec (Website) | Schadinsky (Case) |
|---|---|---|
| Typ, Ort | Ingenieur- und Planungsbüro für Gebäudeschadstoffe, Berlin | gleich ([[Schadinsky GmbH – Profil]]) |
| Alter | „seit über 25 Jahren“ | gegründet 1997 |
| Leistungen | Gefahrstoffe, Fachbauleitung, SiGeKo, Abfallmanagement, Lehrgänge, Innenraum | gleich |
| Lehrgänge | TRGS 519, 521, 505, DGUV Regel 101-004 | gleich |
| Labor | hauseigenes **mikrobiologisches** Labor + akkreditierte Partner | eigenes Labor + Partnerlabore; Labor „nicht der Rede wert“ beim Umsatz |
| eANV | ZEDAL | ZEDAL (BL 1B 1.5) |
| Team auf der Website | 17 Personen: GF, Prokurist (Finanzen), Bürokauffrau, PL, Fachkoordination, 2 Labor, Projektmitarbeiter | 17–18 MA; GF, CFO/Prokuristin + Assistenz, Fachkoordinator, ~9 PL, 4–5 Hilfskräfte |
| Kunden | Referenzliste 2024 fast nur öffentliche Hand und landeseigene Gesellschaften (Bezirksämter, BBR, BImA, Wohnungsbaugesellschaft, Stiftungen, rbb, FU) | B2G 60 % |

## Abweichungen
- Case nennt zusätzlich **HBCD** und **Blei** im Analysespektrum; Website nicht auf der Startseite.
- Website führt eine eigene Fachkoordination **Schimmel/Schwamm** und zwei Personen im Labor. Im Case ist das Labor wirtschaftlich unbedeutend.

## Nutzen je Team-Paket (Stand 10.12.)
| Paket | Was hilft | Konkrete Folge |
|---|---|---|
| Ole – Labor-Eingang | Protokoll: „Probenbezeichnung“ + „Labornummer“; Auftragsformular: Labor-Nr. je Probe. Eigenes Labor nur **mikrobiologisch**, Chemie bei akkreditierten Partnern | Zuordnung Probe ↔ Laborbericht über Labornummer. Mindestens zwei Berichtsformate sind realistisch (Prof-Feedback „mehrere Labore“). Achtung: Kürzel „MP“ steht im Protokoll für Materialprobe **und** Mischprobe |
| Flo – bauAV/mobiplan | Protokoll ist eine fertige Feldliste für die Probenahmeseite: Projektnr., AG, Objekt, Datum, Zweck, Probenart, Material, Stelle (Bauteil/Geschoss/Raum/Lage), Verfahren, „Analyse auf“ | Grundlage für den Datenvertrag; liefert Medium (Material-, Staub-, Wischprobe) und Raum/Bauteil/Material, die Jassin braucht |
| Jassin – Grenzwerte | Protokollfeld **Zweck**: Kataster · Status quo · Deklarationsanalytik · Quellensuche. Website nennt als Maßstäbe Vollzugshinweise Boden und Bauschutt, AltholzV, DepV, UVP Asphalt | `kern.js` hat schon ein Feld `zweck` (Standard `abfall`), das bisher niemand liefert. Materialklasse aus dem Feld „Probenmaterial“ statt aus Freitext (behebt den „boden“-Fehler). AltholzV fehlt in der Regeltabelle |
| Carlo – Gutachten | Produktstufen laut Website: Ergebnisprotokoll (nur Werte) · mit Kurzbewertung · Fundstellenverzeichnis · Gefahrstoffkataster; Auftragsformular: Kurzbewertung / ausführliche Bewertung / Handlungsempfehlung | PoC-Ziel klein schneiden: **Ergebnisprotokoll mit Kurzbewertung** statt vollem Gutachten |
| Elouan – UI | Auftragsformular: „gewünschtes Ergebnisdatum“ | Frist in der Klärungsliste anzeigen |
| Bericht / TP 1 | Referenzliste 2024: fast nur öffentliche Auftraggeber, Abfallmanagement fast immer mit ZEDAL | stützt B2G 60 % und den eANV-Engpass |

## Nutzbar für den PoC: Formulare
1. **Probenahmeprotokoll Feststoffproben**: Felder Projektnummer, Auftraggeber, Objekt, Datum, **Zweck** (Kataster / Status quo / Deklarationsanalytik / Quellensuche), Probenart (Material-, Kontakt-, Staub-, Wischprobe; Einzel-, Misch-, Sammelprobe), Probenahmestelle (Bauteil, Geschoss, Raum, Lage), Entnahmegerät, -tiefe, Farbe, Geruch, Menge, Behälter, Verfahren (LAGA PN 98, WTA 1-6, VDI 3866, VDI 3877), **Analyse auf**, **Labornummer**. → Struktur für synthetische Testfälle.
2. **Auftragsformular Labor**: je Probe Artikel-Nr., Material, Analyseparameter, Preis, Labor-Nr.; dazu drei Stufen der Auswertung: Kurzbewertung · ausführliche Bewertung mit Gefahreneinschätzung · Handlungsempfehlung.
3. **Glossar der Website** unterscheidet Ergebnisprotokoll (nur Werte), Ergebnisprotokoll mit Kurzbewertung, Fundstellenverzeichnis (ohne Mengen) und Gefahrstoffkataster (mit Mengen). → Hilft, den Umfang eines Berichtsentwurfs im PoC sauber abzugrenzen.

Siehe auch: [[Pohland & Kühl 2025 – Abfallmanagement am Bau]], [[IT-Systeme & Daten]]
