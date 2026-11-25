---
typ: analyse
tags: [analyse, problemnetz, cluster, ursachen, w1, w2, w3]
stand: 2026-11-24
status: in-arbeit
---

# Ursachen-Cluster

> [!warning] Abgelöst am 25.11.2026
> Für W1 gilt jetzt [[Ansatzpunkte W1]] (Rückwärtsanalyse, Bündelung nach Lösungsweg). Die Abschnitte zu W2, W3 und die Gegenpositionen gelten weiter.

Stand 24.11.2026, erarbeitet vom Nutzer mit dem Projektmanager. Am 24.11. vom Prüfer geprüft (2 schwere, 4 mittlere, 9 leichte Mängel, siehe [[Prüfprotokoll]]) und überarbeitet. Danach Codex-Review R1 🟡 (1 schwer, 4 mittel, 1 leicht) und R2 🟡 (4 behoben, Rest Textwidersprüche). Die Reste hat der Projektmanager danach behoben, eine dritte Runde gibt es nach den Regeln nicht. Review-Dateien im selben Ordner. **In Arbeit:** W1 und W2 fertig, W3 teilweise.

**Ziel:** Das [[Problemnetz]] so entschlüsseln, dass klar wird, welche Ursachen zusammenhängen und welches Cluster ein Problem wirklich löst. Vorerst lösungsneutral, also ohne Agenten. Grenzen sind die [[Leitplanken für KI-Agenten]] (Vorgaben von GF, CFO und BL). Zahlen aus [[Problemkosten]].

## Festlegungen
- **Reihenfolge:** W1 zuerst, dann W2. W3 hängt nur teilweise an W1 (W1 → B4 → W3; BL 1B 1.1b, CFO 2B 1.1). E4 und F2 wirken ohne W1, einen Pfeil W2 → W3 gibt es nicht.
- **Maßstab für W1** (Arbeitsannahme): freigesetzte PL-Stunden pro Jahr (CFO 2B 1.5). Prüfstein ist die Startzeit für neue Aufträge: Der Kunde will in drei Wochen anfangen, Schadinsky kann frühestens in sechs (GF 1C 1.3).
- **W1 ist nur zu entlasten, nicht zu lösen:** A1 Fachkräftemangel (GF 1B 1.2a, 1B 1.4a) liegt außerhalb jedes Rahmens. A1 ist ein Rest-Blocker für **alle** Cluster und wird deshalb unten nicht bei einzelnen Clustern angerechnet.
- **B3 aufgeteilt** (Arbeitsbegriffe, im Netz noch nachzuziehen):
  - **B3a Berichtsfehler**: Probennummern, Copy-and-paste, Einheiten (BL 1A 1.4). Meist im Haus gefunden, manche erst beim Kunden: Im Kita-Gutachten stand zweimal „Turnhalle“ (BL 1A 1.4).
  - **B3b Laborauftragsfehler**: fehlende Parameter. Entstehen beim Laborauftrag und fallen oft erst beim Entsorger auf (BL 1A 1.4). Führen in die SBB-Nachforderung (BL 1B 1.6a).
  - Wie groß B3b ist, ist eine **Datenlücke**. Belegt ist nur, dass etwa jeder 5. Einzelnachweis eine Nachforderung bekommt (BL 1B 1.8a).

## Prüfkriterien je Cluster
1. **Wirkung belegt:** Das Cluster erreicht W1 über belegte Pfeile.
2. **Hebel groß genug:** 30 % des Clusters ergeben ≥ 400 PL-h pro Jahr (CFO 2B 1.5).
3. **Im Rahmen lösbar:** keine Eingriffe in bauAV oder DATEV, Pilot ≤ 10 T€, ≤ 1.000 €/Monat, ≤ 1 Tag pro Woche je Beteiligtem.
4. **Kein Rest-Blocker:** Die gewonnene Zeit kommt bei W1 an und wird nicht von einer anderen Ursache aufgefressen. A1 gilt für alle und wird nicht gezählt.

## Cluster für W1

| Cluster | Ursachen | 1 | 2 (30 %) | 3 | 4 | Ergebnis |
|---|---|---|---|---|---|---|
| **a Bericht erstellen und prüfen** | B1, B3a, C4, B10, **A3-Freigabe**; C2/C5 umgehen | ✓ B1 → B2 → W1 | ✓ 675–1.624 h ([[Problemkosten]] 4a, mit B3a und Freigabe), **wenn ≥ 167 Standardberichte/Jahr** (Schwelle errechnet, die Menge fehlt) | ✓ bedingt: C5 tabu (CFO 2B 1.3a, GF 2B 1.4a). Cloud-Verarbeitung offen (CFO 2B 1.3b, GF 2B 1.4b) | **offen** (siehe unten) | **Kern-Cluster**, am besten begründeter Vorrang (Rangfolge noch nicht belegt, siehe W2-Bewertung). Bedingungen: Fragen 1B R2 3.1, 1B R2 3.3, 1B R3 3.1 |
| **Entsorgung** (b + c) | B6, B11, E5, B3b → E1; B5 | ✓ E1 → B2 → W1, B5 → B2 | **unklar:** 319–647 h ([[Problemkosten]] 4a). Ohne den Anteil B3b + E1 aus dem Block FB (Annahme Ann.16) bleibt es unter 400 h (231–399 h). Die 417–478 h der [[Bewertungsmatrix]] rechnen mit 51,25 % statt 30 % | ✓ Behörde und eANV nur mit Freigabe | **offen:** E3 Bauzeitverzögerung (extern) lässt Analysen weiter ablaufen. Gesparte Zeit bei Entsorger-Anfragen und Mengenabgleich geht dadurch aber nicht verloren | **Alternative**, im Kern das frühere K2. Mögliche Doppelzählung mit dem Regelaufwand ([[Problemkosten]] 4a) |
| **e Wissen & Personal** | A3-Wissen, C3, D3 | ✓ C3 → A3 → A2 → W1 | Rückfragen (A3) allein ✗ 115–230 h. **Gesamtwirkung offen:** Der belegte Pfad läuft über A2 Einarbeitung (GF 1B 1.4b); mit A2 294–1.058 h, fast nur Annahmen | ✓ | ✓ (A1 nicht gezählt) | **Alternative**, Gesamtwirkung offen |
| d Akquise | B7, B9 | ✓ | B7: ✗ 48–288 h. B9 nicht beziffert | ✓ | – | raus: B7 zu klein, B9 offen und kaum lösbar (Erklären gehört zur Leistung) |
| f Planung | C1 → D4 | ✗ nur abgeleitet | nicht beziffert | nur ohne KI | – | **Befund**, nicht Teil des Auftrags |

### Kriterium 4 bei Cluster a: offen
**Warum A3-Freigabe dazugehört:** Prüfung und Freigabe kosten 3 Stunden aktiv, der Bericht liegt davor aber bis zu einer Woche (BL 1B 1.1b). Geprüft wird nach dem Vier-Augen-Prinzip: „ich oder ein erfahrener Kollege“ (BL 2B 1.4). Blanco ist also nicht der einzige Prüfer. Fällt er für zwei Wochen aus, stauen sich die Freigaben (BL 1B 1.7a), im Normalbetrieb ist ein Stau nicht belegt. Für Entwürfe einer KI verlangt er, dass Prüfen deutlich schneller geht als Schreiben (BL 1A 1.5). Wie lange die Prüfung eines Standardberichts dauert, fragt 1B R3 3.1.

**Weitere Rest-Blocker, die ein schnellerer Bericht nicht löst:**
- Die **Startzeit** hängt auch an der Terminfindung: 2–3 Wochen, bis alle Wohnungen zugänglich sind (BL 1B 1.1b).
- Probenahme und Fachbauleitung vor Ort bleiben beim Menschen (GF 1C 1.1, BL 1B 1.1b).
- Die CFO rechnet freigesetzte Stunden nur an, „wenn diese Stunden tatsächlich in zusätzlichen Aufträgen landen“ (CFO 1A 1.4). Für Nachfrage spricht: „Nachfrage haben wir mehr als genug, wir müssen sogar Anfragen ablehnen“ (GF 1B 1.2a).

**Folge:** Cluster a entlastet die Bürozeit der PL belegt. Ob dadurch die **Startzeit** kürzer wird, ist offen. Die Zeitaufschreibung muss zeigen, woran der Starttermin scheitert.

## W2 – Sinkende Profitabilität

**Keine eigenen Cluster.** Wir prüfen je W1-Cluster, ob es über A6 oder F1 auch auf W2 wirkt.

**Pfeil W1 → A6 (abgeleitet, schwach), ersetzt W1 → W2.** Der Gewinn sinkt, „weil die Personalkosten schneller steigen als der Umsatz“ (GF 1B 1.6a). Der Engpass ist „eindeutig Kapazität“ (GF 1B 1.2a). Als Wachstumsbremse in der Region nennt der GF den Personalmangel (GF 1C 1.4). Die Folgerung: Die Personalkostenquote (50 → 53 %, CFO 2B 1.5) steigt auch, weil der Umsatz mangels Kapazität nicht mitwächst. Wörtlich sagt das niemand.
- **Gleichwertige Gegenerklärungen:** Die Preise in Rahmenverträgen sind über Jahre festgeschrieben (D5; GF 1B 1.2b, CFO 2B 1.8). Quereinsteiger kosten 1,5–2 Jahre Gehalt, bevor sie selbstständig arbeiten (A2; GF 1B 1.4a/b). Abwehrangebote „lohnen sich wenigstens“ (CFO 2B 1.7).
- Warum die Personalkosten steigen, ist eine offene Lücke ([[Widersprüche & Datenlücken]], Problemnetz A6). Den Umfang der Ablehnungen klärt 1B R2 3.4.

| Cluster | Weg zu W2 | Stärke |
|---|---|---|
| a Bericht erstellen und prüfen | W1 →a A6 →b W2 | über Kapazität und Umsatz |
| Entsorgung | W1 →a A6 →b W2 **und** E1, B5, E2 →b F1 →a W2. Direkte Kosten 10–15 T€/Jahr (CFO 2B 1.1) | über Kapazität **und** Marge, F1-Eingänge belegt |
| e Wissen & Personal | A2 → W1 →a A6 →b W2 | nur über Kapazität |

**Bewertung:** Alle W1-Cluster erreichen W2 und W3 nur als Folge von W1. Die Entsorgung wirkt auf W2 zusätzlich über die Marge (F1). Haltbar ist: **Cluster a hat den am besten begründeten Vorrang für die weitere Untersuchung.** Nicht belegt ist, dass es den größten realisierbaren Hebel hat: Ohne die Annahmen zu Freigabe und Fehlerzeit ergibt B1 allein 600–1.200 h bei 30 %, das überschneidet sich mit der Entsorgung (319–647 h). Eine belegte Rangfolge gibt es erst mit der Berichtsmenge (1B R2 3.1) und dem nutzbaren Volumen nach Datenschutz (1B R2 3.3).

## W3 – Gebundene Liquidität

| Ursache | Lösbar? | Folge |
|---|---|---|
| B4 Rechnung hängt am liegenden Bericht (BL 1B 1.1b, CFO 2B 1.1) | ja: über W1 (alle Cluster) oder durch einen Abschlag (ohne KI) | Abschlag nur als **Befund** |
| E4 B2G-Rückläufer, jede 10. Rechnung (CFO 2B 1.1) | ja, durch eine Formalprüfung | Verwaltungszeit, keine PL-Zeit (64–96 h), Teil von B8 |
| F2 B2G zahlt nach 55–60 Tagen (GF 1B 1.1a) | nein, Zahlungsziele der öffentlichen Hand | außerhalb des Rahmens |

**Teamthese, unbelegt:** Die gebundene Liquidität (rund 100.000 €, CFO 2B 1.1) verhindert Investitionen und Wachstum. Im Volltext begründen GF und CFO das kleine Budget mit dem gesunkenen Gewinn (GF 1B 1.6a, CFO 2B 1.5), nicht mit der Liquidität. Als Wachstumsbremse nennt der GF den Personalmangel (GF 1C 1.4). Vom Prüfer bestätigt: Kein Volltext stellt diese Verbindung her. Im Bericht nur als gekennzeichnete Annahme verwenden.

## Gegenpositionen vor TP 1
- „Freie Bürostunden verkürzen die Startzeit von 6 Wochen nicht.“ → Zeitaufschreibung: woran scheitert der Starttermin?
- „Die Personalkostenquote steigt wegen Gehältern, Einarbeitung und alter Preise, nicht wegen fehlender Kapazität.“ → bisher nicht entkräftet (Lücke A6).
- „Blanco ist im Normalbetrieb kein Engpass.“ → 1B R3 3.1 und BL 1B 1.1b (bis zu einer Woche Liegezeit vor der Freigabe).

## Offen
- **Analyst:** im [[Problemnetz]] W1 → A6 (a) statt W1 → W2 aufnehmen, B3a/B3b nachziehen, Teamthese W3 → Investitionen (u) eintragen, Lücke A6 verlinken. ID-Liste in `CLAUDE.md` ergänzen.
- **Erledigt 24.11.:** Analyst (Netz, B3a/B3b, W1 → A6) und Quantifizierer (Hebel je Cluster, Schwellen) haben nachgezogen. Regel: In der Problemphase gilt immer 30 % ([[Problemkosten]] 4b).
- **Phase 3:** Cluster a ist im Netz als Workflow eingestuft. Der Agent-Anteil muss eigens begründet werden.
