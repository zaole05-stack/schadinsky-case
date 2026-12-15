---
typ: konzept
tags: [grenzwerte, regelwerke, szenarien, grauzonen, ausnahmen, antrag, berlin, brandenburg, lernschleife, jassin, entwurf]
stand: 2026-12-10
bezug: "[[Abweichungsfälle Grenzwerte]] · [[Bauplan Grenzwert-Pfad]] · [[Baustein – Wissensbasis mit Pflege-Agent]]"
anlass: "Feedback des Dozenten an Jassin, 10.12.2026"
---

# Regelwerke und Szenarien Grenzwerte (BE/BB)

**Wozu:** Eine Tabelle, mit der jeder die Frage beantworten kann: **Welcher Wert gilt hier, wie fest ist er, wann greift ein anderer, und kann ich etwas beantragen?** Grundlage für die Regeltabelle im [[Bauplan Grenzwert-Pfad]]. Die einzelnen Fälle stehen in [[Abweichungsfälle Grenzwerte]] (89 Fälle).

**Anlass (Feedback des Dozenten, 10.12.2026, über Jassin):** alle Szenarien in einer Tabelle; harte, weiche, fixe und dynamische Werte unterscheiden; Grauzonen und Anträge zeigen; Fälle mit „einem Fuß in Brandenburg“; Wissen der PL festhalten, sodass jede Korrektur das System verbessert.

> [!important] Kurz gesagt
> 1. **Fünf Härtegrade:** Gesetz/Verordnung (hart) → eingeführte Verwaltungsvorschrift (mittelhart) → Technische Regel mit Vermutungswirkung (mittelweich) → Empfehlung (weich) → Erfahrungswissen der PL (eigene Stufe, nie über einem harten Wert).
> 2. **Fünf Wertarten:** fix · bedingt (hängt von einem Merkmal ab) · gestaffelt (ändert sich mit dem Datum) · widerlegbar (gilt, bis das Gegenteil belegt ist) · Einzelfall (Behörde kann zulassen).
> 3. **Fast alles hat einen Ausweg, keine Tabelle ist je vollständig.** Selbst die Einstufung „gefährlich“ kann die Behörde im Einzelfall abweichend festlegen, wenn der Besitzer nachweist, dass kein Gefährlichkeitsmerkmal vorliegt (§ 3 Abs. 3 AVV). Dazu kommen Anträge auf dem Entsorgungs- und Einbauweg (Deponie, Ersatzbaustoff, Boden, Arbeitsschutz).
> 4. **Landesgrenze:** Für die Einstufung zählt der **Ort, an dem der Abfall anfällt**. Für Annahme, Einbau und Verfüllung zählt der **Ort, an den er geht**. Wer von Berlin nach Brandenburg liefert, muss beide Seiten erfüllen.
> 5. **Darum zählt das Abgreifen mehr als die Tabelle:** Das System muss die Merkmale erfragen, die einen Fall auslösen, erkennen, wenn ein Fall außerhalb des Bekannten liegt, und laufend nach neuen Fällen suchen (Abschnitt 8).

---

## 1 Härtegrade und Wertarten

### 1a Härtegrade

| Stufe | Was | Beispiele | Wer ist gebunden | Darf man abweichen? | Quelle |
|---|---|---|---|---|---|
| **H1 hart** | Gesetz, Verordnung (Bund, EU) | AVV, POP-VO, DepV, ErsatzbaustoffV, BBodSchV, GefStoffV, AltholzV, KrWG, NachwV | alle | nur über die Ausnahmen, die die Verordnung selbst nennt (Abschnitt 3) | Q3, Q7, Q10–Q13, Q21–Q23, Q29–Q32 |
| **H2 mittelhart** | Verwaltungsvorschrift oder Erlass eines Landes, Technische Baubestimmung | VH 2022 BE/BB, BB-Asbest-Erlass 2024, VV TB Bln (Asbest-, PCB-, PCP-Richtlinie), Berliner Merkblätter 2 und 4 | die Behörden. Für Bürger und Gutachter gelten sie mittelbar, weil die Behörde danach entscheidet | **Regelvermutung widerlegbar**, wenn belegt (VH Kap. 3.2 Nr. 5). Von Technischen Baubestimmungen ist Abweichung bei gleichwertiger Lösung üblich [Bauordnung nicht gelesen] | Q1, Q2, Q16, Q25 |
| **H3 mittelweich** | Technische Regel mit Vermutungswirkung | TRGS 519, 521, 524, 551 | Arbeitgeber | ja, wenn „in vergleichbarer Weise“ Schutz gewährleistet ist (§ 7 Abs. 2 GefStoffV). Ausnahme von der GefStoffV selbst auf Antrag (§ 19) | Q8, Q9, Q31 |
| **H4 weich** | Empfehlung, Vollzugshilfe ohne Einführung, Richtwert | PAK-Hinweise 2000, UBA-Richtwerte RW I/II, Schimmelleitfaden, LAGA-Grundsätze Teerasphalt, LAGA M 23 (in BB per Erlass eingeführt → dort H2) | niemand rechtlich. Fachlich „Stand der Technik“ | ja, mit Begründung | Q5, Q20, Q26, Q27 |
| **H5 Erfahrung** | Wissen und Absprachen der PL, Einstufungen aus früheren Projekten | „Diese Deponie nimmt X nur mit Y an“, „Behörde Z will immer PCB 118“ | intern | ja. **Darf nie einen H1- oder H2-Wert unterschreiten**, nur verschärfen, ergänzen oder eine Grauzone entscheiden | [[Baustein – Wissensbasis mit Pflege-Agent]] |

**Gleicher Stoff, verschiedene Härte:** PAK hat in BE/BB einen H2-Wert für die Einstufung (100 OS / 20 TS), einen H1-Wert für den Wiedereinbau (ErsatzbaustoffV RC-1 bis RC-3), einen H3-Wert für den Arbeitsschutz (TRGS 551, 50 mg/kg BaP) und einen H4-Wert für den Innenraum (PAK-Hinweise, 10/100 mg BaP/kg Staub).

### 1b Wertarten

| Art | Bedeutung | Beispiel | Was die Regeltabelle tun muss |
|---|---|---|---|
| **fix** | eine Zahl, gilt immer | Quecksilber 5 mg/kg OS (VH Tab. 1) | direkt vergleichen |
| **bedingt** | Zahl hängt von einem Merkmal ab | PAK 20 (Bauschutt) / 30 (Boden) TS; Boden-Prüfwerte je Nutzung; Hausstaub 10 (Wohnung, Kita) / 100 (sonstige Räume) | Merkmal abfragen. Fehlt es: beide rechnen, bei Unterschied „Prüfung erforderlich“ |
| **gestaffelt** | Zahl ändert sich mit dem Datum | PBDE 500 → 350 (ab 30.12.2025) → 200 (ab 30.12.2027); HBCD 500, Senkung auf höchstens 200 bis Ende 2027 in Prüfung | Feld `gueltig_ab` / `gueltig_bis` je Regel, Stichtag mitgeben |
| **widerlegbar** | gilt, bis das Gegenteil belegt ist | Tab. 4 (mineralisch, HP 14), Regelvermutungen Anl. III (Fenster, Vornutzung) | Ergebnis „Befund (widerlegbar)“ mit Hinweis, wie man widerlegt |
| **Einzelfall** | Behörde kann anders entscheiden | DepV § 6 Abs. 6, ErsatzbaustoffV § 21, BBodSchV § 7 Abs. 7 | nie automatisch. Als Hinweis „Antrag möglich“ an die PL |

---

## 2 Landkarte der Regelwerke

Welche Vorschrift gilt wann? Sortiert nach dem Zweck der Bewertung (vgl. Frage 1 in [[Grenzwerte Berlin Brandenburg – Entscheidungslogik]]).

| Zweck | Regelwerk | Gilt, wenn … | Härte | Wertart | Wer entscheidet im Streit | Quelle |
|---|---|---|---|---|---|---|
| Einstufung gefährlich / nicht | AVV + VH 2022 Anl. III, IV | Abfall mit Spiegeleintrag fällt in BE oder BB an | H1 + H2 | fix, bedingt, widerlegbar | Berlin: SenMVKU I B 2 · BB: LfU im Einvernehmen mit SBB | Q1 Kap. 2 Nr. 6–8 |
| Einstufung Asbest | LAGA M 23 + BB-Erlass 26.11.2024 | asbestverdächtige Abfälle, Bau vor 31.10.1993 | H2 (BB) / H4 (BE, Einführung nicht geprüft) | fix + Sonderregeln | wie oben | Q25 |
| Einstufung Altholz | AltholzV + VH Anl. III Nr. 150 | Holz aus Bau und Abbruch | H1 + H2 | bedingt (Bauteil, Innen/Außen) | wie oben | Q1, Q22 |
| POP-Zerstörung | POP-VO Art. 7, Anh. IV | POP-Gehalt über Anh. IV | H1 | fix + gestaffelt | Behörde am Entsorgungsort [Annahme] | Q28 |
| Deponie | DepV Anh. 3 | Abfall soll auf eine Deponie | H1 | bedingt (Klasse) + Einzelfall | Deponiebehörde | Q10, Q29 |
| Wiedereinbau | ErsatzbaustoffV | mineralisches Material wird eingebaut | H1 | bedingt (Klasse, Einbauort) + Einzelfall | Behörde am **Einbauort** | Q11, Q12, Q30 |
| Verfüllung, Bodenauftrag | BBodSchV §§ 6–8 | Boden wird auf- oder eingebracht | H1, Länder dürfen abweichen (§ 8 Abs. 8) | bedingt (Bodenart, Nutzung) + Einzelfall | Behörde am **Einbauort** | Q23, Q32 |
| Boden an Ort und Stelle | BBodSchV Anl. 2 | Boden bleibt liegen, Altlastverdacht | H1 | bedingt (Nutzung) | Bodenschutzbehörde | Q21 |
| Teerasphalt | Landeserlasse, LAGA-Grundsätze | Straßenaufbruch | H2/H4 | bedingt (Land) | wie Einstufung | Q27 |
| Arbeitsschutz | GefStoffV + TRGS 519, 521, 524, 551 | Tätigkeit am Material | H1 + H3 | bedingt (Tätigkeit, Baujahr) | Arbeitsschutzbehörde (Berlin LAGetSi, BB LAVG) [Zuständigkeit nicht geprüft] | Q8, Q9, Q31 |
| Innenraum Asbest, PCB, PCP | VV TB (Richtlinien) | genutztes Gebäude, Aufenthaltsraum | H2 | bedingt (Nutzung, Raumluft) | Bauaufsicht | Q16 |
| Innenraum Teer-Parkett | PAK-Hinweise | Teerkleber unter Parkett, Aufenthaltsraum | H4 | bedingt (Wohnung/Kita vs. sonst) | – | Q26 |
| Innenraum sonstige | UBA RW I/II, Schimmelleitfaden | Raumluft, Schimmel | H4 | fix je Stoff / Nutzungsklasse | – | Q20 |
| Vergleich anderer Länder | z. B. LfU Bayern | **nie** für BE/BB anwenden | – | – | – | Q4 |

---

## 3 Anträge und Grauzonen: Wann kann ein anderer Wert greifen?

### 3a Was man beantragen kann (oder die Behörde zulassen kann)

| Nr. | Situation | Was möglich ist | Bedingung | an wen | Härte | Quelle |
|---|---|---|---|---|---|---|
| AN0 | Abfall mit Sternchen erfüllt nachweislich kein Gefährlichkeitsmerkmal (oder umgekehrt: ohne Sternchen, aber gefährlich) | **abweichende Einstufung** als nicht gefährlich (bzw. als gefährlich) | „im Einzelfall oder aufgrund neuer Erkenntnisse“; für „nicht gefährlich“ muss der Besitzer es nachweisen. Land meldet an das BMUV. Antrag im Text nicht genannt | Einstufungsbehörde (SenMVKU / LfU) | H1 | AVV § 3 Abs. 3 (Q34); VH Kap. 1 Nr. 5 nennt die VH als Anhaltspunkt dafür |
| AN1 | Abfall aus Brand oder Naturkatastrophe, Asbest- oder KMF-Abfall nicht abtrennbar, Rückbau einer Altlast | **Überschreitung von Deponie-Zuordnungswerten** (v. a. TOC, Glühverlust) | Zustimmung der Behörde; organische Anteile vorher weitgehend aussortiert; Wohl der Allgemeinheit nicht beeinträchtigt. Keine Obergrenze im Text | Deponiebehörde | H1 | DepV § 6 Abs. 6 (Q29) |
| AN2 | geringe Abfallmenge zur Deponie | **Verzicht auf Abfalluntersuchung** | Zustimmung der Behörde | Deponiebehörde | H1 | DepV § 8 Abs. 2 (Q29) |
| AN3 | Einbauweise steht nicht in ErsatzbaustoffV Anl. 2/3 | **Einzelfall-Zulassung** | Antrag Bauherr/Verwender; keine nachteilige Grundwasser- oder Bodenveränderung zu besorgen | Behörde am Einbauort | H1 | ErsatzbaustoffV § 21 Abs. 2 (Q30) |
| AN4 | Stoff oder Materialklasse nicht geregelt | **Einzelfall-Zulassung der Verwertung** | wie AN3 | dto. | H1 | § 21 Abs. 3 (Q30) |
| AN5 | Gebiet mit natürlich oder siedlungsbedingt erhöhten Grundwasser-Hintergrundwerten | **höhere Materialwerte** für Bodenmaterial | auf Antrag oder von Amts wegen; Grundwasser nicht über Hintergrund | dto. | H1 | § 21 Abs. 4 (Q30) |
| AN6 | flächenhaft erhöhte Bodenwerte, abgegrenzter Industriestandort | **höhere Materialwerte** oder Einzelfall-Zulassung | Behörde bestimmt Gebiet | dto. | H1 | § 21 Abs. 5 (Q30) |
| AN7 | künstliche Grundwasserdeckschicht | Einbau als „günstige Deckschicht“ | Zustimmung der Behörde | dto. | H1 | § 19 Abs. 8 (Q30) |
| AN8 | Boden wird am Herkunftsort oder im Umfeld umgelagert | **Vorsorgewerte gelten nicht** (keine schädliche Bodenveränderung) | vergleichbare Bedingungen, keine Altlast | – (kraft Gesetz) | H1 | BBodSchV § 6 Abs. 3 (Q32) |
| AN9 | Gebiet mit erhöhten Schadstoffgehalten | Umlagerung innerhalb des Gebiets; **Ausnahmen von § 7 Abs. 3** | Bodenfunktion nicht zusätzlich beeinträchtigt; Behörde kann Gebiete festlegen | Bodenschutzbehörde | H1 | § 6 Abs. 4 (Q32) |
| AN10 | Vorsorgewerte **nicht erheblich** überschritten, kein Herkunftsbezug | **Gestattung im Einzelfall** | schadlose Verwertung nachgewiesen | Bodenschutzbehörde | H1 | § 7 Abs. 7 (Q32) |
| AN11 | Verfüllung: Tab. 4 nicht erheblich überschritten, andere Materialien bis 5 % | **Zulassung** | schadlose Verwertung; Einvernehmen mit Bodenschutzbehörde | Zulassungsbehörde | H1 | § 8 Abs. 6, 7 (Q32) |
| AN12 | Verfüllung im Wasserschutzgebiet | **Abweichung vom Verbot** | zum Schutz des Grundwassers | dto. | H1 | § 8 Abs. 5 (Q32) |
| AN13 | GefStoffV führt im Einzelfall zu unverhältnismäßiger Härte | **Ausnahme von §§ 6–15 GefStoffV** | schriftlicher Antrag mit Gründen, Mengen, Tätigkeiten, Beschäftigten, Schutzmaßnahmen | Arbeitsschutzbehörde | H1 | GefStoffV § 19 (Q31) |
| AN14 | andere Schutzmaßnahme als in der TRGS | **Abweichung ohne Antrag** | mindestens gleichwertiger Schutz, in der Gefährdungsbeurteilung begründet | – | H3 | GefStoffV § 7 Abs. 2 (Q31) |
| AN15 | Untersuchungsumfang soll kleiner sein als VH Anl. V | **Verringerung** | mit der Einstufungsbehörde abstimmen | SenMVKU / LfU | H2 | VH Kap. 3.3 Nr. 4 (Q1) |
| AN16 | Probenahme weicht von VH Anl. V ab | **Bestätigung vorab** | vorherige Bestätigung | dto. | H2 | VH Kap. 4 (Q1) |
| AN16a | Ergebnisse einer In-situ-Untersuchung (vor dem Aushub) sollen gelten | **Anerkennung** statt Haufwerksbeprobung | Zustimmung der Behörde; Material hat sich seitdem nicht verändert | Einstufungsbehörde | H2 | VH Anl. V (Q1) |
| AN16b | anderes Elutionsverfahren | **Ausweichen** auf ein anderes Verfahren der ErsatzbaustoffV | Abstimmung mit der Erzeugerbehörde | dto. | H2 | VH Anl. V (Q1) |
| AN17 | POP-Abfall über Anh. IV, Zerstörung nicht die beste Option | Ausnahme, z. B. Untertage-Deponie bis zu Höchstwerten in Anh. V Teil 2 | Genehmigung der Behörde [Art. 7 Abs. 4 b nicht im Wortlaut gelesen, Höchstwerte im OCR-Text nicht lesbar] | Behörde | H1 | Q28 |

### 3b Was man widerlegen kann (kein Antrag, sondern Beleg)

| Nr. | Normalfall | Widerlegung durch | Quelle |
|---|---|---|---|
| WI1 | Regelvermutung „gefährlich“ (Fenster, Dachsparren, Vornutzung WGK ≥ 2, KMF aus Abriss …) | Analyse oder gefahrstoffrechtliche Bewertung. Umkehrschluss unzulässig | VH Kap. 3.2 Nr. 5 |
| WI2 | Tab. 4 überschritten (mineralisch) | Regenwurmtest (Methode C.8) | VH Kap. 3.3 Nr. 8.1 |
| WI3 | Metallgehalt über Schwelle | Nachweis der ungefährlichen Verbindung; kompakte Metallform | VH Kap. 3.3 Nr. 8.1, 8.4 |
| WI4 | MKW über 1.000 | Historie ohne krebserzeugende Anteile → 2.500. Bitumen/Kunststoff → MKW zählt nicht. Chromatogramm beilegen | VH Kap. 3.3 Nr. 8.2 |
| WI5 | pH unter 5,5 bei Boden | geogene Ursache belegen | VH Kap. 3.3 Nr. 8.3 |
| WI5a | Ungeordneter Rückbau → 17 01 06* | „in begründeten Einzelfällen“ abweichende Zuordnung | Q33 Anh. 2 Nr. 2.3b |
| WI6 | Asbest „unter 0,1 %“ | **nicht** widerlegbar, wenn Asbestteile sichtbar sind oder nicht erkundet wurde | Q25 Nr. 5.2 |

### 3c Grauzonen (keine klare Regel gefunden)

| Nr. | Grauzone | Warum unklar | Empfehlung für die Regeltabelle |
|---|---|---|---|
| GZ1 | Laborwert ohne OS/TS-Angabe | VH verlangt TS-Gehalt, Labore liefern ihn nicht immer | Band mit 20 % Wasser, im Band „Prüfung erforderlich“ (wie heute). TS-Gehalt nachfordern |
| GZ2 | Asbest „Spuren“ oder Gehaltsklasse über 0,010 und unter 0,1 % | hängt davon ab, ob geordnet zurückgebaut wurde | Merkmal `erkundung_geordnet` abfragen; unbekannt → „Prüfung erforderlich“ |
| GZ3 | Material weder klar mineralisch noch nicht mineralisch (Fliesenkleber, Spachtel) | VH definiert nur Boden, Bauschutt, Baggergut, Gleisschotter | beide Varianten rechnen (heute schon so) |
| GZ4 | Teerasphalt in BE/BB | alter BB-Erlass (100 mg/kg TS) außer Kraft, aktueller Wert nicht gefunden | VH Tab. 1 (100 OS) anwenden, Hinweis „Landeswert prüfen“ |
| GZ5 | Asbest-Erlass gilt in BB; ob Berlin dieselben Regeln anwendet | nur Abfallschlüssel als „mit Berlin abgestimmt“ belegt | in BE als Empfehlung (H4) führen, Hinweis an PL |
| GZ6 | Grundstück liegt auf der Landesgrenze | keine Regel gefunden | beide Behörden vorab fragen (siehe Abschnitt 4) |
| GZ7 | Stichtag bei gestaffelten Werten: Probenahme, Bericht oder Entsorgung? | nicht geregelt gefunden | [Annahme] Tag der Entsorgung. Im Bericht beide Werte nennen, wenn eine Stufe zwischen Bericht und Entsorgung wechselt |
| GZ8 | Analyse älter als 1 Jahr | Berliner Behörde erkennt in der Regel nicht an (MB 4) | Hinweis „Analyse veraltet“ |

---

## 4 Ein Fuß in Brandenburg: Was gilt über die Landesgrenze?

Berlin und Brandenburg haben die **Einstufungsregeln** inhaltsgleich (VH 2022), eine **gemeinsame Sonderabfallgesellschaft** (SBB) für Andienung und Nachweise, aber **eigene Erlasse** (z. B. Asbest in BB) und **eigene Behörden**.

| Situation | Einstufung nach | Zuständig für Einstufung | Annahme / Einbau nach | Worauf achten |
|---|---|---|---|---|
| Baustelle Berlin, Entsorgung in Berlin | VH 2022 | SenMVKU I B 2 | Berliner Anlage | Normalfall |
| **Baustelle Berlin, Anlage in Brandenburg** | VH 2022 | SenMVKU I B 2 (Anfallort) | **BB-Regeln der Anlage**: Sichtkontrolle Asbest → sichtbare Asbestteile = gefährlich; RC-Anlage verlangt Nachweis der Asbestfreiheit je Anlieferung | BB-Asbest-Erlass Nr. 6.2, 7.2 greift über die Annahme, auch wenn Berlin ihn nicht eingeführt hat |
| **Baustelle Brandenburg, Anlage in Berlin** | VH 2022 + **BB-Asbest-Erlass** | LfU im Einvernehmen mit SBB | Berliner Anlage | Asbest-Sonderregeln gelten am Anfallort |
| **Aushub Berlin → Verfüllung oder Einbau in Brandenburg** | VH 2022 | SenMVKU | **ErsatzbaustoffV / BBodSchV am Einbauort**; Anzeige an die Behörde am Einbauort (ab 250 m³ bzw. im WSG; Bodenauftrag ab 500 m³) | Länder dürfen bei der Verfüllung abweichen (BBodSchV § 8 Abs. 8). Ob BB das tut: nicht geprüft |
| Gefährlicher Abfall, egal welche Richtung | VH 2022 | – | Andienung bei der SBB (zuständig für BE und BB) | Zuweisungs- oder Feststellungsbescheid der SBB |
| Gebäude in BB, Innenraum | BB-Bauordnung, BB-Liste der Technischen Baubestimmungen | Bauaufsicht BB | – | BB-Fassung der Richtlinien nicht geprüft (Asbest, PCB, PCP standen 2015 auf der BB-Liste) |
| Bau vor 31.10.1993 in BB | – | – | – | zusätzlich Anzeige bei Beseitigung (§ 6 BbgBauVorlV) und ggf. Rückbau- und Entsorgungskonzept (§ 22 BbgAbfBodG) |
| Werte aus anderen Ländern (z. B. Bayern PAK 1.000) | **nie** | – | – | Anlagen außerhalb BE/BB können anders annehmen; Einstufung bleibt nach BE/BB |

Belege: VH 2022 Kap. 2 Nr. 6–9 (Zuständigkeit nach Anfallort, SBB für beide Länder); Q25 Nr. 4.1, 6.2, 7.2, 8.1; ErsatzbaustoffV § 22; BBodSchV § 6 Abs. 8, § 8 Abs. 8. „Annahme nach den Regeln am Ort der Anlage“ ist aus Q25 abgeleitet (Annahmekontrolle an Anlagen in BB), nicht ausdrücklich als Grundsatz formuliert.

---

## 5 Anwendungsempfehlungen für die Regeltabelle

1. **Strengster harter Wert entscheidet die Bewertung.** H1 und H2 bestimmen „Befund / Kein Befund“. H3 und H4 erscheinen als zusätzliche Aussage, nicht als Bewertung.
2. **Jede Regel bekommt Härte, Wertart, Geltungsbedingung, gültig ab/bis und Quelle.** Ohne diese Felder keine neue Regel.
3. **Bedingte Werte:** Merkmal abfragen. Fehlt es, beide Varianten rechnen. Unterscheiden sie sich → „Prüfung erforderlich“ mit dem Namen des fehlenden Merkmals.
4. **Widerlegbare Werte:** Ergebnis „Befund (widerlegbar)“ und der Weg, wie man widerlegt (Abschnitt 3b).
5. **Anträge nie automatisch.** Nur Hinweis „Antrag möglich nach …“ an die PL.
6. **Grauzonen gehen an die PL**, mit dem Grund aus Abschnitt 3c.
7. **Mehrere Zwecke getrennt ausgeben:** Einstufung, POP-Zerstörung, Entsorgungsweg, Arbeitsschutz, Innenraum. Eine Probe kann in einem Zweck „Kein Befund“ und im anderen „Befund“ haben (HBCD 800 mg/kg: nicht gefährlich, aber zerstören).
8. **Erfahrungswissen (H5) nur über die Lernschleife** (Abschnitt 6), nie direkt.

---

## 6 Lernschleife: Wissen der PL festhalten (Entwurf)

**Ziel (Dozent):** Korrigiert eine PL ein Ergebnis, wird das gespeichert. Jedes Gutachten macht das System besser.

**Anknüpfung:** Elouans [[Baustein – Wissensbasis mit Pflege-Agent]] beschreibt schon Ampel (grau → gelb → grün), Projektbindung, Bestätigung durch Blanco und das Format eines Eintrags. Die Lernschleife des Grenzwert-Pfads soll **dieses Format nutzen**, nicht ein zweites erfinden.

**Ablauf (Vorschlag, Option A in Abschnitt 7):**

```mermaid
flowchart LR
  E[Grenzwert-Pfad: Ergebnis je Messung] --> PL[PL prüft im Bericht]
  PL -->|stimmt| OK[Vermerk: nicht beanstandet]
  PL -->|korrigiert| K[Korrektur erfassen: Fall, alt, neu, Grund, Quelle, gilt für Projekt oder allgemein]
  K --> G[Eintrag grau, projektgebunden]
  G --> B[Blanco bestätigt?]
  B -->|ja, allgemein| R[Neue Regel H5 in der Regeltabelle, grün]
  B -->|nein| X[bleibt projektgebunden]
  R --> E
```

| Baustein | Inhalt |
|---|---|
| **Korrektur erfassen** | n8n-Formular nach jedem Lauf: je Messung „stimmt“ / „korrigieren“. Bei Korrektur Pflichtfelder: neuer Wert oder neue Bewertung, Grund (Liste + Freitext), Quelle oder „Erfahrung“, Geltung (nur dieses Projekt / allgemein vorgeschlagen) |
| **Speicher** | Git-Repo (wie Regeltabelle). Jede Korrektur ein Eintrag mit fester ID, Datum, Person, Fallmerkmalen. Git-Verlauf = Prüfspur |
| **Aus Korrektur wird Regel** | nur nach ausdrücklicher Bestätigung durch Blanco oder einen benannten erfahrenen Kollegen. Dann Regel mit Härte H5, Geltungsbedingung aus den Fallmerkmalen |
| **Schutz** | H5 darf H1/H2 nie unterschreiten (feste Prüfung beim Laden). Widerspricht eine Korrektur einer harten Regel → keine Regel, sondern Prüfauftrag „Vorschrift prüfen“ |
| **Gleiche Korrektur mehrfach** | ab 3 gleichen Korrekturen im selben Fall wird der Vorschlag automatisch zur Bestätigung vorgelegt [Schwelle Annahme] |
| **Messen, ob es besser wird** | je Monat: Anteil „Prüfung erforderlich“, Korrekturquote je 100 Messungen, Zahl der H5-Regeln, Zeit bis zur Bestätigung |

---

## 7 Offene Entscheidung: Wie lernt das System?

**Ziel:** PL-Korrekturen sollen künftige Ergebnisse verbessern, ohne dass falsche Einzelfälle zur Regel werden.

| | Option A: Korrektur wird Regel (empfohlen) | Option B: Korrektur wird Wissen für den Agenten |
|---|---|---|
| Wie | bestätigte Korrektur → feste Regel H5 in der Regeltabelle | Korrekturen in der Wissensbasis (Elouan), der Recherche-Agent liest sie bei jeder Lücke |
| Vorteil | nachvollziehbar, testbar, gleiches Ergebnis bei gleichem Fall, keine KI nötig | lernt auch unscharfe Fälle, weniger Pflege der Merkmale |
| Nachteil | braucht saubere Fallmerkmale; nur strukturierte Fälle | Ergebnis hängt vom Modell ab, schwer zu testen, Fehlerketten möglich |
| passt zu | Leitplanke „Einstufung bleibt Regel + Mensch“ | Elouans Pflege-Agent |

Kombinierbar: A für alles, was sich als Merkmal fassen lässt; B nur für Freitext-Wissen (Behörden-Absprachen, Annahmebedingungen einzelner Anlagen).

---

## 8 Nichts ist fest: alles abgreifen, Unbekanntes finden

**Ausgangspunkt (Jassin, 10.12.):** Die Werte sind nicht fest. Es gibt so viele Möglichkeiten, dass das System sie **abgreifen** muss, und die, die wir nicht kennen, muss es **herausfinden**.

Daraus folgen vier Aufgaben. Die Regeltabelle ist nur eine davon:

| Aufgabe | Frage | Wie |
|---|---|---|
| **Abgreifen** | Kennt das System die Merkmale, die einen Sonderfall auslösen? | Merkmal-Abfrage je Projekt (8a) |
| **Erkennen** | Merkt das System, wenn ein Fall außerhalb des Bekannten liegt? | Warnsignale im Lauf (8b) |
| **Finden** | Wie kommen Fälle, die heute niemand kennt, in den Katalog? | sieben Suchkanäle (8c) |
| **Festhalten** | Wie wird ein neuer Fall dauerhaft genutzt? | Lernschleife (Abschnitt 6) |

**Beleg, dass das nötig ist:** Ein Durchlauf von Kanal F1 am 10.12. hat in nur zwei Dokumenten **13 neue Asbest-Fälle** (S11–S23 in [[Abweichungsfälle Grenzwerte]]) und die **abweichende Einstufung nach § 3 Abs. 3 AVV** gefunden, also Fälle, die in der ersten Tiefenrecherche fehlten. Von den 89 bekannten Fällen deckt die Regeltabelle heute **8** ab (60 nicht, 20 betreffen sie nicht).

### 8a Abgreifen: Merkmale, die einen Sonderfall auslösen

Fehlt ein Merkmal, das das Ergebnis ändern würde, heißt das Ergebnis „Prüfung erforderlich: Merkmal X fehlt“, nie „Kein Befund“.

| Merkmal | löst aus (Fälle) | woher | heute vorhanden? |
|---|---|---|---|
| Bundesland des Anfallorts | O1–O6, Landesgrenze | Objektadresse | ✓ |
| Zielanlage und ihr Land, geplanter Weg (Deponie, RC, Einbau, Verfüllung) | Z1–Z7, Abschnitt 4, AN1–AN12 | PL / Entsorgeranfrage | ✗ |
| Baubeginn vor oder nach 31.10.1993 | S9, S11, U2 | Akte, Bauamt, PL | ✗ |
| Nutzung von Gebäude und Fläche (Wohnung, Kita, Schule, Gewerbe, Spielplatz) | N1–N8, I1–I4 | Objektname (teilweise), PL | teilweise |
| Vornutzung (Werkstatt, Tankstelle, Militär, Bahn, Brand, Havarie, Altlast) | H1–H8, S21 | Akte, Altlastenkataster, PL | ✗ |
| Bauteil, Material, innen oder außen | M1–M8, Holz | Probenbezeichnung (teilweise) | teilweise |
| Monocharge oder gemischt | S12, M8 | Begehung | ✗ |
| Erkundung gemacht, geordneter Rückbau, asbestsaniert | S3, S4, S13, S14 | Rückbaukonzept, Bescheinigung | ✗ |
| sichtbare Schadstoffteile (Asbest, Teerpappe) | S2, S20, M8 | Begehung, Foto | ✗ |
| Asbest geogen oder zugesetzt | S19 | Gutachten | ✗ |
| Menge (m³, t) | U1, U2, S6, AN2 | PL | ✗ |
| Probenahme- und Analysedatum | T1, T2, GZ7, GZ8 | Laborbericht | ✓ |
| TS-Gehalt, Bezug OS/TS | G1–G3, GZ1 | Laborbericht | teilweise |
| Einbauort: Wasserschutzgebiet, Bodenart, Schicht | Z-Fälle, AN5, AN12 | Einbauplanung | ✗ |
| Bauwerksart: Verkehrsweg, Stahlbeton, Straße mit hoher Last | S16–S18, R1–R5 | Objektdaten | ✗ |
| Gefahrstoff-Einstufung des Produkts (Sicherheitsdatenblatt) | A1 | Hersteller, Akte | ✗ |

**Vorschlag:** einmal je Projekt ein kurzes Formular mit diesen Merkmalen (etwa 15 Fragen, die meisten Ja/Nein), ausgefüllt von der PL bei der Begehung. Was schon in Objektdaten oder Laborbericht steht, wird vorausgefüllt.

### 8b Erkennen: Warnsignale im Lauf

| Signal | Beispiel | Reaktion |
|---|---|---|
| Parameter ohne Regel | Labor misst Dechloran Plus | Recherche-Agent (gibt es schon), zusätzlich Kandidat für neuen Fall |
| Material passt in keine Materialklasse | „Brandschutzklappe“ | „Prüfung erforderlich“ + Kandidat |
| Merkmalkombination noch nie vorgekommen | Kita + Vornutzung Tankstelle + BB-Anlage | Hinweis an PL: „Fall neu, bitte prüfen“ |
| Schlagwort im Freitext von Labor oder PL | „sichtbare Fasern“, „Brandgeruch“, „geogen“, „Altlast“, „Kreuzung“ | Hinweis mit dem passenden Fall aus dem Katalog |
| Wert knapp an einer Schwelle oder an einer Stufe mit Datum | PBDE 380 mg/kg, Entsorgung 2028 | Hinweis „Stufe wechselt“ |
| Recherche-Agent findet einen Wert, der nicht in der Tabelle steht | anderes Land, andere Quelle | Kandidat, nie automatisch Regel |

### 8c Finden: sieben Suchkanäle für unbekannte Fälle

| Nr. | Kanal | Wie | Wie oft | Stand 10.12. |
|---|---|---|---|---|
| F1 | **Volltext-Suche nach Öffnungsklauseln** | Regelwerke nach Signalwörtern durchsuchen: „im Einzelfall“, „abweichend“, „auf Antrag“, „Zustimmung“, „es sei denn“, „in der Regel“, „abzustimmen“, „Regelvermutung“, „unbeachtlich“, „Ausnahme“. Jeder Treffer wird einem Fall zugeordnet oder ist neu | bei jeder neuen Fassung | VH 2022: 201 Treffer, M 23: 96, BB-Erlass: 11. Daraus 13 neue Fälle + AN0, AN16a, AN16b |
| F2 | **Querverweisen folgen** | jedes Regelwerk nennt andere. Was genannt, aber nicht gelesen ist, kommt auf eine Leseliste | laufend | offen: TRGS 517, AVV-Einleitung, REACH Anh. XVII, Bauordnungen BE/BB, POP-VO Art. 7 |
| F3 | **Warnsignale aus dem Lauf** (8b) | Kandidaten sammeln | jeder Lauf | nicht gebaut |
| F4 | **PL-Korrekturen** mit Grund „nicht im Katalog“ | Lernschleife, Abschnitt 6 | jeder Bericht | nicht gebaut |
| F5 | **Menschen fragen** | Blanco und Abfall-Kollege: „Wann war der Wert schon mal anders als erwartet?“ Annahmebedingungen der Anlagen, mit denen Schadinsky arbeitet. Absprachen mit Behörden | einmalig + bei Bedarf | nicht gemacht (Fragebudget beachten) |
| F6 | **Änderungen und Urteile** | Regel-Monitor aus [[Baustein – Wissensbasis mit Pflege-Agent]]: Gesetze, LAGA, Erlasse BE/BB, Urteile (z. B. VG Cottbus 2021 zu Asbest) | wöchentlich | nicht gebaut |
| F7 | **Andere Länder als Suchliste** | Fallarten aus anderen Ländern (nicht deren Werte!) prüfen: Gibt es das in BE/BB auch? | einmalig | nicht gemacht |

**Wichtig:** Kein Kanal macht eine Regel. Jeder Kanal liefert nur **Kandidaten**. Eine Regel entsteht erst nach Beleg (Quelle) oder Bestätigung durch Blanco (Abschnitt 6).

### 8d Woran man sieht, dass es besser wird

| Kennzahl | heute |
|---|---|
| bekannte Fälle | 89 |
| davon in der Regeltabelle | 8 |
| Kandidaten offen (aus F1–F7) | Leseliste F2: 5 Dokumente |
| Anteil Läufe mit Warnsignal „Fall neu“ | noch nicht messbar |
| Korrekturquote der PL je 100 Messungen | noch nicht messbar |

## 9 Offene Punkte

1. **Bauordnung Berlin und Brandenburg** (Abweichung von Technischen Baubestimmungen): Seiten nicht lesbar, nicht geprüft.
2. **POP-VO Art. 7 Abs. 4 und Anh. V Teil 2:** Wortlaut und Höchstwerte nicht lesbar (OCR). Vor Übernahme gegen EUR-Lex prüfen.
3. **Stichtag** für gestaffelte Werte (GZ7): Annahme.
4. **Zuständige Arbeitsschutz- und Bauaufsichtsbehörden:** nicht geprüft.
5. **Grundstück auf der Landesgrenze** (GZ6): keine Regel gefunden.
6. Ob die Lernschleife Blancos Prüfzeit (Elouan: höchstens 10 Einträge pro Woche) einhält: nicht abgeschätzt.

## Quellen

Q1–Q21: [[Grenzwerte Berlin Brandenburg – Entscheidungslogik]] · Q22–Q28: [[Abweichungsfälle Grenzwerte]]. Neu am 10.12.2026 gelesen:

| Nr. | Quelle | URL |
|---|---|---|
| Q29 | DepV § 6, § 8 | https://www.gesetze-im-internet.de/depv_2009/__6.html · https://www.gesetze-im-internet.de/depv_2009/__8.html |
| Q30 | ErsatzbaustoffV § 19, § 21, § 22 | https://www.gesetze-im-internet.de/ersatzbaustoffv/__19.html · https://www.gesetze-im-internet.de/ersatzbaustoffv/__21.html · https://www.gesetze-im-internet.de/ersatzbaustoffv/__22.html |
| Q31 | GefStoffV § 7, § 19 | https://www.gesetze-im-internet.de/gefstoffv_2010/__7.html · https://www.gesetze-im-internet.de/gefstoffv_2010/__19.html |
| Q32 | BBodSchV § 6, § 7, § 8 | https://www.gesetze-im-internet.de/bbodschv_2023/__6.html · https://www.gesetze-im-internet.de/bbodschv_2023/__7.html · https://www.gesetze-im-internet.de/bbodschv_2023/__8.html |
| Q33 | LAGA M 23, konsolidiert 29.11.2022, Anh. 2 Fallkonstellationen | https://laga-online.de/documents/m23-ueberarbeitung-konsolidiert-2022-11-29-v3-endfassung-redakt-bereinigt-4_2_1690372365.pdf |
| Q34 | AVV § 3 (Gefährlichkeit, abweichende Einstufung) | https://www.gesetze-im-internet.de/avv/__3.html |
| – | SBB als Andienungsstelle für BE und BB (IHK Cottbus, Stufe B) | https://www.ihk.de/cottbus/innovation-und-nachhaltigkeit/umwelt/abfall-und-kreislaufwirtschaft/kreislaufwirtschaftsgesetz-6156998 |
