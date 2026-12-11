---
typ: entscheidungsvorlage
tags: [poc, asbest, grenzwerte, berlin, entscheidung, datenvertrag]
stand: 2026-12-11
status: offen – Team entscheidet
---

# Entscheidungsvorlage: Wann sagt der PoC „Asbest ja“?

**Wozu:** Der PoC liefert ein Teilgutachten „Asbest ja/nein“ im Material, nur Berlin (Entscheidungslog #29). Heute wertet jeder Strang anders. Ohne eine feste Regel kann man das Ergebnis nicht prüfen. Diese Vorlage schlägt eine Regel vor. **Das Team entscheidet.** Danach gehört die Regel in den [[Datenvertrag Team-PoC]] (Abschnitt H) und ins [[Entscheidungslog]].

Stand 11.12.: überarbeitet nach dem [[Prüfprotokoll]] vom 11.12. und der Sicht des BL (simuliert, nur als Hinweis, keine Quelle).

## 1 Was heute auseinanderläuft
| Fall | Ole (`werte.js` Z. 71) | Jassin (`kern.js` Z. 119–120, Regeltabelle) | Datenvertrag (Z. 129–131) |
|---|---|---|---|
| „Spuren“ | `positiv` | offen | `Prüfung erforderlich` |
| genau 0,1 % | – | **kein** Befund (`lo > g`) | Befund (`≥ 0,1`) |
| „nachgewiesen“ ohne Gehalt | `positiv` | Befund `[Annahme, wie Muster-KB]` | Befund |

Fundstellen: `07 Arbeitsplätze/Ole/Konzepte/n8n/Testbereich/Code/werte.js`, `07 Arbeitsplätze/Jassin/PoC/n8n/code/kern.js`, `07 Arbeitsplätze/Jassin/PoC/regeln/grenzwerte_regeln_BE_BB.json`.

## 2 Was die Quellen sagen
- **Das Mustergutachten des Prof (gesetzt, Entscheidungslog #26) trennt zwei Fragen** (Muster KB 25-0815, Legende zu Tab. 2):
  1. *Asbesthaltig?* „Jeder Nachweis führt zur Einstufung als asbesthaltig im Sinne von GefStoffV und TRGS 519.“
  2. *Gefährlicher Abfall?* „abfallrechtlich gefährlich ab 0,1 Ma.-%“.
- **Ampel im Muster:** rot = nachgewiesen bzw. überschritten, gelb = fachliche Bewertung erforderlich, grün = kein Nachweis (Muster Tab. 2, Legende).
- **Asbest kommt als Gehaltsklasse**, nicht als Zahl: nicht nachgewiesen · Spuren · ca. 1–5 · ca. 5–20 · ca. 20–50 · über 50 Ma.-% (VDI 3866 Blatt 5, Muster Tab. 2 Legende). Daraus folgt `[abgeleitet]`: Die Frage „> oder ≥ 0,1 %“ stellt sich praktisch nie. Ab „ca. 1–5“ liegt jede Klasse klar über 0,1 %.
- **„Spuren“ im Muster (P02, Kap. 5.2):** Der Befund „lässt aus einer Einzelprobe keine sichere Aussage zu, ob der Asbestgehalt über 0,1 Ma.-% liegt“. Der Kleber wird vorsorglich als asbesthaltig bewertet, „ungünstigster Fall“. Ob nachbeprobt wird, entscheidet der Bericht im Einzelfall.
- **„Kein Nachweis“ ist keine Entwarnung für Putz, Spachtel und Fliesenkleber.** Asbest kann dort ungleich verteilt sein, die Einzelprobe gilt nur für die Entnahmestelle (Muster Kap. 5.3).
- **Parallelproben:** Ist eine positiv und die andere „nicht nachgewiesen“, ist das immer widersprüchlich und wird geklärt. Unterschiedliche Gehaltsklassen sind es nicht unbedingt, dann gilt der ungünstigere Wert (BL 1B 3.5a).
- **Baujahr:** In Berlin besteht die Erkundungspflicht bei Baubeginn vor dem 31.10.1993 (Merkblatt 4 S. 2, [[Grenzwerte Berlin Brandenburg – Entscheidungslogik]] Z. 67). „Ein Befund passt nicht zum Baujahr“ ist ein typischer Rückfragepunkt (BL 1B 3.3a).
- **Gesetze:** TRGS 519 Nr. 18 „über 0,1 %“, LAGA M 23 „≥ 0,1 M.-%“, nur im Auszug gelesen (Entscheidungslogik Z. 43–44). Für Gehaltsklassen ohne Folge (siehe oben).
- **Falle P02:** Asbest nur in Spuren, aber PAK 2.800 mg/kg, also schon wegen PAK gefährlicher Abfall. „Wer nur auf Asbest schaut, liegt falsch“ (Muster, Lesehilfe).
- **Freigabe:** Nichts geht automatisch raus, der Agent liefert Entwürfe mit Ampel und Quelle je Wert (BL 1A 1.5).
- **Empfehlung und Abfallschlüssel** stehen im Muster in Kap. 6 und sind Sache des PL (Muster, Aufbau Kap. 6).

## 3 Vorschlag (PM)
**Zwei Aussagen, zwei Ampeln, wie im Muster getrennt.**
- **A = asbesthaltig ja/nein.** Rot bei jedem Nachweis (Muster Legende).
- **B = Asbestgehalt ≥ 0,1 Ma.-%?** Nur zum Asbest. Keine Aussage „gefährlicher Abfall ja/nein“ insgesamt, denn andere Parameter können das Material gefährlich machen (Falle P02). Abfallschlüssel und Empfehlung bleiben beim PL (Kap. 6).

| Laborwert (je Probe) | A asbesthaltig | B Gehalt ≥ 0,1 % | Text im Entwurf | Beleg |
|---|---|---|---|---|
| nicht nachgewiesen | grün: nein | grün: nein | „an der Entnahmestelle nicht nachgewiesen“, nie „asbestfrei“ | Muster Tab. 2, Kap. 5.3 |
| dto., Material Putz/Spachtel/Fliesenkleber | grün | grün | dazu: „Einzelprobe, gilt nur für die Entnahmestelle“ | Muster Kap. 5.3 |
| Spuren | **rot: ja** | **gelb**: nicht sicher | „Gehalt über 0,1 % aus Einzelprobe nicht sicher bestimmbar, fachliche Bewertung durch PL“ | Muster Legende, Kap. 5.2 |
| nachgewiesen, ohne Gehalt | **rot: ja** | **gelb**: Angabe fehlt | „Gehaltsangabe fehlt“ | Muster Legende; gelb = Angabe fehlt `[Vorschlag]` |
| ca. 1–5 und höher | rot: ja | rot: ja | – | Muster Tab. 2 |
| Zahl in Ma.-% (falls ein Labor so liefert) | rot ab > 0 | rot ab **≥ 0,1**, darunter gelb | – | Muster „ab 0,1“; LAGA M 23 `[Vorschlag: ≥]` |
| Parallelproben: eine positiv, eine nicht nachgewiesen | `klaerung` | `klaerung` | „widersprüchlich, Klärung“ | BL 1B 3.5a |
| Parallelproben: zwei Gehaltsklassen | ungünstigere Klasse | ungünstigere Klasse | – | BL 1B 3.5a |
| „ja“ bei Baubeginn ab 31.10.1993 | rot + Hinweis | unverändert | „Befund passt nicht zum Baujahr, prüfen“ | BL 1B 3.3a; nur mit Baujahr-Feld (nicht belegt, UR34) |
| Laborbericht enthält **weitere Parameter** (z. B. PAK) | unverändert | unverändert | **immer**, ohne Schwelle: „Weitere Parameter im Laborbericht, nicht bewertet. Gefährlichkeit des Materials offen.“ | Falle P02; #29 „mitgelesen, nicht bewertet“ |

**Warum so:**
- A und B folgen der Trennung im Muster. Wir erfinden keine eigene Regel.
- Unsicherheit wird gelb und geht an den PL. Das passt zu „nichts automatisch raus“ (BL 1A 1.5).
- Der Hinweis zu weiteren Parametern hat **keine Schwelle**. Eine Schwelle („auffällig“) wäre schon eine Bewertung, und die schließt #29 aus.
- Keine Empfehlung im Entwurf (z. B. „Nachbeprobung“). Das gehört in Kap. 6 und damit zum PL.

## 4 Was das Team entscheiden muss
1. Zwei Ampeln A und B (Vorschlag) oder eine?
2. „Spuren“: A rot, B gelb (Vorschlag)? → Ole: `positiv` bleibt, dazu Status gelb für B mit Grund. Jassin: offenen Fall schließen.
3. „nachgewiesen ohne Gehalt“: A rot, B gelb (Vorschlag)?
4. Zahlenwerte: `≥ 0,1` (Vorschlag) → Jassin ändert `lo > g` auf `lo >= g`.
5. Hinweis „weitere Parameter nicht bewertet“ immer, ohne Schwelle (Vorschlag)?
6. Baujahr-Regel nur, wenn Flo ein Baujahr-Feld liefert. Sonst als Grenze im Bericht nennen.

**Mindest-Testfälle für die Regel** (Vorschlag):
1. P02 aus dem Muster: Spuren + PAK 2.800 mg/kg → A rot, B gelb, Hinweis „weitere Parameter“ vorhanden, keine Entwarnung.
2. Parallelprobe positiv / nicht nachgewiesen → `klaerung`, kein Ergebnis (BL 1B 3.5a; BL nennt genau diesen Fall als Testfall, BL 2B 1.5).
3. P03/P04 aus dem Muster: nicht nachgewiesen in Fliesenkleber/Spachtel → grün mit Hinweis „Einzelprobe“.

## 5 Was offen bleibt
- LAGA M 23 nur im Auszug gelesen. Wie M 23 „Spuren“ wertet, ist ungeprüft (UR33). Der Vorschlag stützt sich auf das Muster, nicht auf M 23.
- Ein Baujahr-Feld in mobiplan/bauAV ist nicht belegt (UR34).
- Echte Laborberichte fehlen. Ob Labor A je eine Zahl statt einer Klasse liefert, ist offen.

Siehe auch: [[Widersprüche & Datenlücken]], [[Muster – Kurzbericht Schadstofferkundung]], [[Feedback Prof 10.12.md|Feedback Prof 10.12.]]
