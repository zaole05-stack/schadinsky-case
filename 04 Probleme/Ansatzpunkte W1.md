---
typ: analyse
tags: [analyse, problemnetz, ursachen, ansatzpunkte, einsatzbereiche, w1]
stand: 2026-11-25
status: entwurf
---

# Ansatzpunkte W1

Stand 25.11.2026 **nach Prüfung** ([[Prüfprotokoll]], 25.11.) **und Codex-Urteil** (🟢 Option B, `Codex-Frage Schwelle-20261125-174349`). **Löst [[Ursachen-Cluster]] für W1 als Arbeitsgrundlage ab.** Die W2- und W3-Abschnitte dort gelten weiter. Die Gegenpositionen dort gelten nur noch, soweit Abschnitt 9 sie aufgreift. Grundlage für Tor 1, Auftragsschritt 1 ([[Kernaufgabe]]: 2–3 Einsatzbereiche finden). Alle Codes sind gegen die Volltexte der Iteration 1 geprüft. Iteration 2 hat noch keinen Volltext und ist hier nicht verarbeitet.

**Methode:** Das [[Problemnetz]] wird von W1 aus rückwärts gelesen. Jeder Strang wird bis zur Wurzel verfolgt, dann gewichtet, nach Pfeilen und nach Prozessbereich gebündelt und gegen die [[Leitplanken für KI-Agenten]] geprüft. **Werkzeugneutral:** Ein Einsatzbereich nennt den Problemzustand, nicht das Werkzeug. Ob Agent, Workflow oder Wissensassistent, klärt Phase 3.

## Ergebnis in Kürze
| Bereich | Wurzeln | Stunden (PL-h/Jahr) | 30 % (Vergleichsszenario) | Belegstärke |
|---|---|---|---|---|
| **EB1 Bericht erstellen und prüfen** (= K1, [[Entscheidungslog]] #6) | C4, C5/C2 → B1; B10 → B3a | **600–1.399 h** (B1 2.000–4.000 + B3a 0–662, davon 30 %) | ja ab 167 Berichten/Jahr | groß, Berichtsmenge ist Annahme |
| **EB2 Vorschriften- und Wissensrecherche** | C3, D3 → A3 → A2; neu C3 → B2 | Recherche **nicht beziffert**; Rückfragen 383–767 h; Einarbeitung 598–2.760 h | 115–230 h (Rückfragen), 179–828 h (Einarbeitung, fast nur Annahmen) | Pfad belegt, Zahlen schwach |
| **EB3 Entsorgeranfragen und Angebotsvergleich** | B5 | 360–750 h | 108–225 h | mittel, Menge ist Annahme |

**Nicht als Bereich** (Abschnitt 6): Nachweis-Vorprüfung (dokumentierter Befund, möglicher Baustein), B7 Ausschreibungen (nicht gewählt), AP5 Messen (Voraussetzung).

## 1 Stränge in W1
`b` belegt · `a` abgeleitet · `u` unbelegt (wie im [[Problemnetz]]).

```
W1 Kapazitätsengpass PL
├─ B2 Bürozeit (b) ············ Sammelursache, 7 Eingänge
│  ├─ B1 Abschreiben (b) ······ Sammelursache
│  │   ├─ C4 Formate (b) ······ Wurzel
│  │   └─ C2 Medienbrüche (b) ← C5 Schnittstellen (b, Wurzel)
│  ├─ B3a Berichtsfehler (b) ← B1 (b) + B10 Checkliste (a, Wurzel)
│  ├─ B3b Laborauftragsfehler (a) · Wurzel
│  ├─ E1 Nachforderungen (b) ··· Sammelursache
│  │   └─ B6, B3b, E5, B11 (b, Wurzeln) · E3 Bauzeit (b, extern)
│  ├─ B5 Entsorger-Angebote (b) · Wurzel
│  ├─ B7 Ausschreibungen (b) ··· Wurzel
│  ├─ B9 Erklärungsaufwand (b) · Wurzel
│  └─ C3 Keine Wissensbasis → B2  NEU, Vorschlag (a), nicht im Netz (Abschnitt 5, EB2)
├─ A1 Fachkräftemangel (b) ····· Wurzel, extern
├─ A2 Einarbeitung (b) ← A1 (b) + A3 (b) ← D3 (b, Wurzel), C3 (b)
└─ D4 Kapazitätsplanung (a) ← C1 Zeiterfassung (a, Wurzel)

Rückkopplungen (im Baum nicht eingezeichnet, erzeugen die Kreise R1–R3):
  W1 →u B3a (R1) · W1 →a C2 (R3b) · W2 →a C2 (R3a) · W1 →a C3, A2 →a A3 (R2)
```

- **14 Wurzeln:** C4, C5, B10, B3b, B6, E5, B11, E3, B5, B7, B9, A1, D3, C1. C3 hat nur über den abgeleiteten Kreis W1 → C3 eine Vorursache.
- **Sammelursache** = Knoten mit mindestens 2 belegten Eingängen von anderen Problemen, ohne Rückkopplungen: **B2, B1, E1, A2, A3** (A2 und A3 bilden einen Strang). B3a und C2 haben nur je einen belegten Eingang.
- **Doppelt wirkend:** B1 (direkt und über B3a), B3b (direkt und über E1), **A1** (direkt auf W1 und über A2).

## 2 Gewichtung
Zwei Achsen: **Stunden** des nächsten bezifferten Knotens aus [[Problemkosten]] 1b (Wurzeln erben den Wert, er wird nicht aufgeteilt) und **Belegstärke** (Pfeile b/a/u, Eingangszahlen G/E/A). Ohne Zahl: „offen“ oder „nicht beziffert“, keine erfundene Zahl.

Stunden sind nur ein Ersatzmaß für W1. W1 selbst ist verlorene Aufträge und Startzeit. Angerechnet werden Stunden nur, „wenn diese Stunden tatsächlich in zusätzlichen Aufträgen landen“ (CFO 1A 1.4; ebenso GF 1B 1.5b).

| Strang | PL-h/Jahr | Pfeile bis W1 | Zahlen | Gewicht |
|---|---|---|---|---|
| C4/C5 → B1 | 2.000–4.000 | alle b | mittel, Berichtsmenge fehlt (Ann.2) | groß, gut belegt |
| A1/A3 → A2 | 598–2.760 | alle b | schwach, fast nur Annahmen (Ann.8) | groß, Zahl unsicher |
| D3/C3 → A3 (Rückfragen) | 383–767 | alle b bis W1 (A3 → A2 → W1). **Die Rückfrage-Stunden selbst haben keinen Pfeil zu B2** | schwach–mittel (Ann.7) | mittel, Wirkung nur über A2 |
| C3 → B2 (Recherche) | **nicht beziffert** | a (neu, Abschnitt 5) | keine Zahl | offen |
| B3b, B6, E5, B11, E3 → E1 | 294–828 (B3b + E1), dazu B11 58–175, E5 18–72 | B3b → B2 nur a | schwach (Ann.16), **vorläufig** (Abschnitt 6) | mittel |
| B1/B10 → B3a | 0–662 | B10 → B3a nur a | schwach (Ann.15) | mittel |
| B5 | 360–750 | b | mittel, Menge Ann.3 | mittel |
| B7 | 160–960 | b | schwach (Ann.9) | klein–mittel |
| C1 → D4 → W1 | – | beide a | – | offen |
| A1, B9 → W1 | – | A1 b (direkt und über A2), B9 → B2 b | keine Zahl | nicht beeinflussbar bzw. Teil der Leistung |

**B6 in der Summe:** B6 (8–20 h) steckt mit seinen Nacharbeitsstunden in B3b + E1 ([[Problemkosten]] 1b) und wird deshalb nicht noch einmal addiert.

## 3 Allein oder verbunden
Nur nach Pfeilen im Netz. Nähe im Prozess zählt erst in Abschnitt 5.
- **Verbund Berichtsdaten:** C4, C5 → C2 → B1 → B3a, dazu B10 → B3a.
- **Verbund Nachweis:** B3b, B6, E5, B11, E3 → E1.
- **Verbund Wissen:** D3, C3 → A3 → A2 ← A1, mit Kreis R2. Dazu neu C3 → B2.
- **Allein:** B5, B7, B9, C1 → D4.

## 4 Wie die Bereiche gefunden werden (Abweichung von Entscheidungslog #8)
**Entscheidung des Projektmanagers (Option B), Codex 🟢:** Die 400-h-Schwelle bei 30 % ist beim **Finden** der Einsatzbereiche **kein Ausschlusskriterium**. Die 30 % sind ein **konservatives Vergleichsszenario**. Für den Dauerbetrieb des gewählten Szenarios gelten davon unabhängig die Go-Kriterien der CFO: **≥ 30 % gemessene Nettoersparnis und ≥ 400 freigesetzte PL-h pro Jahr** (CFO 2B 1.5; Abschnitt 10).

**Warum das von [[Entscheidungslog]] #8 und [[Problemkosten]] 4b abweicht:**
- #8 und 4b wenden „400 h bei 30 %“ schon in der Problemphase als Ausschluss an („Ist das Problem groß genug?“). Das ist eine **Teamregel**, keine Vorgabe des Auftraggebers.
- Die [[Kernaufgabe]] **trennt** Finden (Ergebnis 1: 2–3 Einsatzbereiche) und Auswählen (Ergebnis 2: ein Szenario, Bewertung nach den Kriterien).
- Die CFO ordnet die 400 h dem **Dauerbetrieb** zu und misst die 30 % „im Pilotprozess, nachgewiesen an echten Vorgängen“ (CFO 2B 1.5). Ein Bereich lässt sich vor dem Pilot nicht daran messen.
- Die alte Regel erzeugte einen **Doppelmaßstab**: AP2 allein (111–323 h) blieb drin, B5 (108–225 h) und B7 (48–288 h) fielen raus, und AP3 (179–828 h, fast nur Annahmen) hätte die Schwelle ebenfalls nicht belegt ([[Prüfprotokoll]] 25.11., Mangel 1; Codex).
- „Unter 400 h bei 30 %“ beweist keine Unwirtschaftlichkeit bei jeder erreichbaren Ersparnis.

**Was bleibt:** Jeder Bereich nennt weiter seinen 30-%-Wert und die Schwelle (Satz im selben Satz, [[Problemkosten]] 4b). Die Schwelle wird bei der **Auswahl** (Bewertungsmatrix, Tor 2) und im PoC angewendet, nicht beim Finden. K1 bleibt die beschlossene, bevorzugte Arbeitshypothese (Entscheidungslog #6). Ob K1 wirtschaftlich trägt, ist **nicht belegt**: Die 600 h sind eine Szenario-Untergrenze unter Ann.2 und 30 %, keine belegte Mindestentlastung. Sie hängt an der nutzbaren Berichtsmenge und an der gemessenen Nettoersparnis (Codex Tor 1 R1, Punkt 4).

**Kriterien für die Bereiche statt der Schwelle:** (1) belegter Wirkungsweg bis W1 oder in die Bürozeit, (2) belegter Bedarf bei GF, CFO oder BL, (3) plausibler Agentenanteil, der in Phase 3 konkret begründet werden muss (Codex), (4) Rahmen der [[Leitplanken für KI-Agenten]] eingehalten.

## 5 Die drei Einsatzbereiche

### EB1 Bericht erstellen und prüfen
= frühere AP1 + B10. Entspricht K1 ([[Entscheidungslog]] #6). Schnelleres Schreiben darf den Engpass nicht in die Prüfung verschieben (Folge aus #8; BL 1A 1.5: „Prüfen muss deutlich schneller gehen als Schreiben“).

- **Problemzustand:** Der Bericht entsteht durch Abschreiben von Laborwerten aus PDFs (B1). Fehler werden bei der internen Prüfung gefunden und kosten Korrekturschleifen (GF 2B 1.2), oder erst beim Kunden, etwa zweimal „Turnhalle“ im Kita-Gutachten (B3a, BL 1A 1.4). Die Prüfung hat keine Checkliste (B10).
- **Wurzeln:** C4, C5 → C2 → B1; B10 → B3a.
- **Belege:** Labor-PDFs je Labor anders, zwei Labore könnten Excel oder CSV liefern, „nur nie konsequent genutzt“ (BL 1A 1.3). Daten abtippen ist Platz 2 der Disparität (GF 2B 1.8 Nr. 2). 8 h je Standardbericht (BL 1B 1.2), 10 % der PL-Zeit für Fehler und Behördenschleifen (BL 1C 1.3). Sechs Fehlerarten im Bericht und im Laborauftrag (BL 1A 1.4). Checkliste „nur im Kopf und als halb gepflegte Word-Datei“ (BL 2B 1.4). Der PoC-Wunsch des GF: größter Hebel bei den Standardberichten (GF 2B 1.1 Nr. 1).
- **Stunden:** Berichtsarbeit insgesamt 2.000–4.000 h (250–500 Berichte × 8 h, Ann.2; die 8 h enthalten auch fachliche Arbeit, Regelarbeit ca. 70 %, BL 1A 1.2, 1B 1.2) plus B3a **0–662 h**. Die Untergrenze von B3a ist 0, weil offen ist, ob die Korrekturschleifen schon in den 8 h je Bericht stecken ([[Problemkosten]] 4a, Frage 2). Die frühere Fassung setzte 294 h und kam auf 688 h. **Richtig: 30 % = 600–1.399 h**, ab **167 Berichten pro Jahr** (400 ÷ (8 × 0,3)). Hängt an einer Annahme, der Berichtsmenge (Problemkosten, Frage 1).
- **B3a und B10:** Beide gehören jetzt zu EB1. Die frühere Zuordnungsfrage (B3a bei AP1 oder AP2) entfällt.
- **Prüfzeit nachrichtlich:** Die Vier-Augen-Prüfung (250–750 h, Ann.17) steht **nicht** in der Summe. Es gibt keinen belegten Pfeil von Rückfrage- und Freigabestunden zu B2, und BL ist kein Projektleiter (GF 1B 1.8a: Fachkoordinator mit „eigenen Projekten“ neben „rund neun Projektleitern“; BL 2B 1.4: „Der Projektleiter schreibt, ich oder ein erfahrener Kollege prüfen“). Ob BL-Stunden als freigesetzte PL-Stunden zählen, hat die CFO nicht gesagt (offen, Abschnitt Offen).
- **Grenzen:** Ergebnis in der Word-Vorlage, jeder Wert mit Quelle, Ampel, nichts geht automatisch raus (BL 1A 1.5). Fachliche Bewertung, Einstufung, Handlungsempfehlung, Freigabe und Signatur bleiben beim Menschen (BL 2B 1.4, GF 2B 1.3).
- **Im Pilot nicht angreifbar:** C5 für DATEV (CFO 2B 1.3a: „Nicht zugänglich ist DATEV“) und für Eingriffe in bauAV oder DATEV „während des Piloten“ (GF 2B 1.4a). Die bauAV-Anbindung ist **offen, nicht ausgeschlossen**: „Lesend grundsätzlich ja, schreibend nur mit Freigabe“, „Anbindung müssen wir mit dem Hersteller klären“ (CFO 2B 1.3a). Der GF nennt die „saubere Anbindung an die bauAV“ selbst als spätere Stufe (GF 2B 1.5). EB1 setzt an C4 und B1 an, C2 wird im Pilot umgangen. Drittverarbeitung bei öffentlichen AG ist offen (GF 2B 1.4b).

### EB2 Vorschriften- und Wissensrecherche
= frühere AP3, ergänzt um den Pfad C3 → B2.

- **Problemzustand:** Es gibt keine Wissensbasis (C3). Vorschriften recherchiert jeder für sich, das Wissen sitzt in einzelnen Köpfen (A3, D3), und neue Projektleiter brauchen 1,5–2 Jahre bis zur Selbstständigkeit (A2).
- **Pfad 1, kurzfristig: C3 → B2 → W1 (neu, abgeleitet).** „Vorschriften recherchieren: Welche Vollzugshilfe gilt gerade? Eine echte Schnitzeljagd“ steht unter den Zeitfressern, „die uns keiner bezahlt“ (GF 1C 1.2 Nr. 6). „Vorschriften-Recherche: Jeder sucht für sich, das Wissen bleibt in einzelnen Köpfen“ nennt der GF unter den Büro-Tätigkeiten mit der größten Disparität (GF 2B 1.8 Nr. 5). Belegt ist die Tätigkeit als unbezahlte Bürozeit. **Abgeleitet** ist, dass die fehlende Wissensbasis (C3) sie verursacht. Der Pfeil C3 → B2 fehlt im [[Problemnetz]]. **Vorschlag an den Projektmanager**, ihn aufzunehmen. Ich habe das Netz nicht dafür geändert.
- **Pfad 2, langfristig: D3, C3 → A3 → A2 → W1 (alle belegt).** „Das meiste Wissen steckt in den Köpfen der erfahrenen Kollegen“, „die Erfahrenen verlieren während der Einarbeitung Zeit“ (GF 1B 1.4b). „Matteo, kurze Frage …“ bestimmt zehnmal am Tag, ein internes Wiki gibt es nicht (BL 1B 1.7b).
- **Messbarkeit, aufgeteilt:**

| Teil | Stunden (PL-h/Jahr) | Messbar | Stand |
|---|---|---|---|
| Vorschriften-Recherche (Pfad 1) | **nicht beziffert** (nie genannt, [[Problemkosten]] Cluster e) | **kurzfristig** im Pilot, wenn die Zeitaufschreibung sie als eigene Kategorie führt (**Annahme:** der Vorschlag gehört in die vier Wochen Aufschreibung, CFO 2B 1.2) | keine Stunden angerechnet |
| Rückfragen „Matteo, kurze Frage“ | 383–767 h; 30 % = 115–230 h | kurzfristig, aber Wirkung auf W1 nur über A2, **kein Pfeil zu B2** | Annahmen Ann.7 (10 pro Tag × 230 Tage × 5–10 min, beide Seiten) |
| Einarbeitung (A2) | 598–2.760 h; 30 % = 179–828 h | **langfristig:** 1,5–2 Jahre (GF 1B 1.4b), im Pilot nicht nachweisbar | fast nur Annahmen (Ann.8) |

  Die Zeilen werden nicht addiert: Rückfragen und Einarbeitung überschneiden sich beim Mentoring ([[Problemkosten]] A3). Pilotlaufzeit: GF höchstens 3 Monate (GF 2B 1.4a), CFO nennt für den Pilotbetrieb sechs Monate (CFO 2B 1.5). Ein Widerspruch ist das nicht belegt, die Frage steht in den Lücken.
- **Belegter Bedarf:** GF Stufe 1: „Interner Assistent: Recherche in Vorschriften mit Quellenangabe“ (GF 2B 1.5). BL: ein Wiki wäre „ein schönes Nebenprodukt eines KI-Projekts“ und nennt das Risiko inoffizieller ChatGPT-Nutzung mit veralteten Grenzwerten (BL 1B 1.7b; GF 1B 1.7a bestätigt die inoffizielle Nutzung).
- **Grenzen:** Fachliche Bewertung und Einstufung bleiben beim Menschen (GF 2B 1.3).
- **Annahme (kein Beleg):** Wissen aus dem Kopf des GF zu holen (D3) bindet GF-Zeit. Kein Volltext sagt das. GF 1B 1.5a nennt D3 nur als Problem.
- **Nicht beeinflussbar:** A1 (Arbeitsmarkt).
- **Wenn die Messung nichts ergibt:** EB2 wird als Stufe 1 im Sinne von GF 2B 1.5 geführt, nicht als gleichrangiger Hebel.

### EB3 Entsorgeranfragen und Angebotsvergleich
= frühere AP4, nur B5.

- **Problemzustand:** Entsorger werden per Mail angefragt, die Rückläufe sind uneinheitliche, eingescannte PDFs mit vielen Absagen, und der Preisspiegel wird von Hand gebaut (B5).
- **Belege:** Fast alles per E-Mail, mindestens drei vergleichbare Angebote je Fraktion, im Schnitt 5–8 Anfragen je Fraktion, bei gefährlichen Abfällen sagt gut die Hälfte ab oder meldet sich nicht; Preisspiegel, Vergabeempfehlung, „Entscheiden tut der Bauherr“ (BL 1B 1.3). Entsorgerangebote als eingescannte PDFs, „jedes anders aufgebaut“ (BL 1A 1.3). Preisspiegel in Excel, Vergabeempfehlung in Word (BL 1B 1.1c). Platz 1 der Disparität: „zehn E-Mails raus, Absagen und uneinheitliche PDFs zurück, alles händisch in eine Tabelle“ (GF 2B 1.8 Nr. 1). Steckt „meist in einer Pauschale, die den Aufwand nie deckt“ (GF 1C 1.2 Nr. 4). GF-Priorität 2, „der größte Schmerz“ (GF 2B 1.1).
- **Stunden:** 360–750 h (240–500 Fraktionen, Ann.3, × 1,5 h aus „12 h für acht Fraktionen“, BL 1B 1.8b; 40–50 Projekte mit Abfallmanagement, BL 1B 1.8a). **30 % = 108–225 h**, unter 400 h, aber nach Abschnitt 4 kein Ausschluss.
- **Wirkung:** B5 → B2 (b) und B5 → F1 (b, Unwirtschaftlichkeit, [[Problemnetz]]). Ein Pfeil B5 → E1 existiert **nicht**: BL 1B 1.3 („wenn der nach drei Wochen sagt ‚doch nicht‘, fängt alles von vorne an“) beschreibt eine Entsorger-Schleife, keine SBB-Nachforderung. F1 ist hier nicht in Euro gerechnet.
- **Grenzen:** „Preise, Angebote, Vergabeempfehlungen und Verträge“ nie autonom (GF 2B 1.3). Vorbereiten bleibt möglich: „Daten zusammentragen“, „Entwürfe für Berichte und Angebote schreiben“ darf ein Agent selbstständig (GF 1A 1.2). **Vergabeempfehlung und Preise bleiben beim Menschen**, entschieden wird vom Bauherrn.
- **Nicht in EB3:** Der Regelaufwand der Nachweise (333 h, Problemkosten B5) und der Mengenabgleich B11.

### Offene Typfrage für Phase 3
Der Auftrag verlangt KI-**Agenten** ([[Kernaufgabe]]). Der Stand ist je Bereich verschieden ([[Schwachstellen]], Muster 6):
- **EB1:** überwiegend Workflow (feste Regeln, Extraktion, Abgleich). **Beleggestützte Hypothese:** schmaler Agent-Anteil für **Klärfälle im Bericht** (S50: fehlende Unterlagen, widersprüchliche Werte). Die Handlungsoptionen nennt BL für Entsorgungsnachweise (BL 2B 1.3); die Übertragung auf den Bericht ist **abgeleitet**. Offener Klärschritt: Wie häufig sind diese Fälle (DF25)?
- **EB3:** **Beleggestützte Hypothese:** Agent-Anteil bei **Entsorgeranfragen** (S10: Absagen, Nachfassen, uneinheitliche Rückläufe, BL 1B 1.3, GF 2B 1.8). Offener Klärschritt: Wie oft ändert sich der Weg je Fraktion?
- **EB2:** Frage-Antwort mit Quelle (RAG). Eine Agenteneignung ist offen.

Häufigkeit und abschließende Typentscheidung sind offen und fallen in Phase 3 gegen [[KI-Agent vs. Chatbot vs. Workflow]] (Codex Tor 1 R1, Punkt 3). **K1 bleibt das gewählte PoC-Szenario. Die breitere Bereichssuche erweitert dessen Umfang nicht** (GF 2B 1.1: „Ausschnitt aus einem der Bereiche“; Entscheidungslog #6).

## 6 Nicht als Bereich

### Nachweis-Vorprüfung (B3b, B6, B11, E5 → E1): dokumentierter Befund, möglicher Baustein
Früher AP2 „übergreifend“ (Bericht und Nachweis, Entscheidung des Nutzers vom 25.11.). **Diese Entscheidung ist abgelöst:** Die Stunden von AP2 kamen nur von der Nachweis-Seite (B10 hat 0 h, B3a war AP1 zugeordnet), und die beiden Hälften teilen keinen Pfeil im Netz ([[Prüfprotokoll]] 25.11., Mangel 1). Ein fester Prüfkatalog begründet allein keinen Agentenbereich (BL 2B 1.4; Codex).

| Wert | Stunden | Hinweis |
|---|---|---|
| B3b + E1 | 294–828 | enthält B6 (8–20 h, nicht addiert) und den E3-Anteil (Bauzeit, extern, **nicht erreichbar**, Größe unbekannt) |
| B11 Mengenabgleich | 58–175 | Zeit je Begleitschein Annahme (Ann.11) |
| E5 Unterschriftsfahrten | 18–72 | könnte teils schon im 10-%-Block stecken ([[Problemkosten]] 4a) |
| Summe | 370–1.075 | 30 % = 111–323 h |

**Alle Zahlen vorläufig:** (1) Basis ist **Fehlerzeit**, nicht Prozessvolumen. Der Regelaufwand der Nachweise (333 h) und die Prüfzeit fehlen, [[Problemkosten]] 4a verlangt Prozessvolumen. (2) Der E3-Anteil in E1 ist nicht erreichbar. (3) Anteile beruhen auf Ann.16.

**Was belegt ist und was nicht:**
- B3b trägt BL 1A 1.4 („Im Laborauftrag fehlt ein Parameter … könnte eine automatische Vorprüfung locker abfangen“). BL 2B 1.4 nennt den Laborauftrag im Prüfkatalog **nicht**.
- Der Laborauftrag (Schritt 5) liegt **vor** der Entsorgeranfrage (Schritt 8, BL 1B 1.1a). Was der Entsorger „laut seiner Genehmigung“ an Parametern zusätzlich will, ist dann oft noch unbekannt (BL 1B 1.1d Nr. 1; BL 2B 1.1 Schritt 4). Eine Prüfung vor dem Absenden fängt nur den selbst vergessenen Parameter (BL 1B 1.1d Nr. 4). Wie groß dieser Teil von B3b ist, ist offen.
- E5 wird nur früher erkennbar, E3 gar nicht.
- **Wer prüft Nachweise:** BL 2B 1.4 nennt **ein** Vier-Augen-Prinzip („ich oder ein erfahrener Kollege“) für Berichte **und** Begleitdokumente. Der Abfall-Kollege als Nachweisprüfer ist **nur abgeleitet** (BL 1B 1.7a ordnet nicht eindeutig zu). Der Volltext spricht eher für eine gemeinsame Prüfkultur als gegen sie.
- Lesender Zugriff auf die bauAV: „grundsätzlich ja“ (CFO 2B 1.3a). Offen sind Hersteller, Kosten und technischer Weg. Der Laborauftrag liegt auch als PDF vor (BL 1B 1.1c).
- Der Entscheid #6 hat die Kombination K1 + K2-Vorprüfung verworfen (GF 2B 1.1, GF 2B 1.3, BL 2B 1.5). Als Baustein bleibt sie dokumentiert, nicht als eigener Bereich.

### B7 Ausschreibungen: nicht gewählt, getrennt von B5
- GF-Priorität: „Anfragen und Angebote“ steht an Platz 3 (GF 2B 1.1).
- 160–960 h, 30 % = 48–288 h, die Menge (10–40 Ausschreibungsangebote) ist reine Annahme (Ann.9). Erfolgsquote 25–30 %, 2–3 Tage je Angebot (GF 1B 1.2c).
- „Preise, Angebote, Vergabeempfehlungen“ nie autonom (GF 2B 1.3). Das begrenzt die Rolle, **verbietet aber nicht das Vorbereiten** (GF 1A 1.2). Die Gründe für „nicht gewählt“ sind deshalb **Rang beim GF und schwache Zahlen**, nicht die Autonomiegrenze allein.
- B7 bleibt Reserve. Fragen dazu stehen in den Lücken (Problemkosten, Frage 9).

### AP5 Messen (C1 → D4): Voraussetzung, ohne KI
Zwei Dinge, getrennt:
- **Baseline für jeden Piloten:** 20–30 Vorgänge des Pilotprozesses (CFO 1A 1.4), vier Wochen Zeitaufschreibung bei einigen Mitarbeitern (CFO 2B 1.2). „Ohne Baseline gibt es von mir keine Empfehlung für den Dauerbetrieb“ (CFO 2B 1.2). Voraussetzung, kein Einsatzbereich.
- **Dauerhafte Projektzeiterfassung (C1):** fehlt, Crewmeister erfasst nur Anwesenheit (CFO 1C 1.3). Wirkung auf W1 nur über D4 und nur abgeleitet. Organisation, ohne KI.

### Nicht beeinflussbar
A1 (Arbeitsmarkt), E3 (Bauzeit), B9 (Erklären gehört zur Leistung, GF 1C 1.2 Nr. 1).

## 7 Voraussetzungen von GF, CFO und BL
**Für alle:** Nur ein internes Projekt zur Zeit (GF 1B 1.6a). Stunden zählen nur bei zusätzlichen Aufträgen (CFO 1A 1.4). Pilot: ein Anwendungsfall, höchstens 10.000 € extern, höchstens ein Tag pro Woche je Beteiligtem, anonymisierte Daten, Parallelbetrieb, Abbruchkriterien vorab schriftlich (GF 2B 1.4a).
**Annahme (Ableitung):** Die Terminfindung von 2–3 Wochen (BL 1B 1.1b: „bis alle Wohnungen zugänglich sind“) ist nicht dieselbe Wartezeit wie die Startzeit von 6 statt 3 Wochen (GF 1C 1.3). Dass beides zusammenhängt, sagt niemand. Der Blocker der Startzeit ist darum offen.

| Bereich | Erlaubt | Grenze oder Blocker | Urteil |
|---|---|---|---|
| EB1 | Laborwerte übernehmen, Plausibilität (GF 1A 1.2); Word-Vorlage, Wert mit Quelle (BL 1A 1.5) | C5: DATEV tabu, bauAV im Pilot tabu, später offen (CFO 2B 1.3a, GF 2B 1.4a); Drittverarbeitung bei öffentlichen AG offen (GF 2B 1.4b) | ansetzbar |
| EB2 | Recherche mit Quellenangabe (GF 2B 1.5) | Wirkung über A2 langfristig; Recherchezeit noch nicht gemessen; fachliche Bewertung beim Menschen (GF 2B 1.3) | ansetzbar, Messbarkeit geteilt |
| EB3 | Daten zusammentragen, Entwürfe (GF 1A 1.2) | Preise, Angebote, Vergabeempfehlungen nie autonom (GF 2B 1.3); Bauherr entscheidet (BL 1B 1.3) | ansetzbar, Entscheidung beim Menschen |

## 8 Vergleich mit der Cluster-Analyse
| Punkt | [[Ursachen-Cluster]] (24.11.) | Hier (25.11.) | Folge |
|---|---|---|---|
| Bündelung | nach Prozessbereich | erst nach Pfeilen, dann nach Prozessbereich | Bündel sind als belegt oder selbst gebildet erkennbar |
| Schwelle | 400 h bei 30 % als Ausschluss (#8) | 30 % als Vergleichsszenario; Go-Kriterien ≥ 30 % und ≥ 400 h davon unabhängig (Abschnitte 4, 10) | Doppelmaßstab entfällt |
| B10 Checkliste | in Cluster a (Bericht) | EB1 | wie im Cluster |
| B3b, B6, B11, E5 | Cluster Entsorgung | dokumentierter Befund, Baustein, Zahlen vorläufig | kein eigener Bereich |
| **B5** | im Cluster Entsorgung | **EB3 allein**, kein Pfeil zu E1 | Prozessnähe war der einzige Grund für die frühere Bündelung |
| **Freigabe- und Rückfragestunden** | in Cluster a, für W1 gezählt (675–1.624 h) | **kein Pfeil zu B2**. Der Pfad A3 → A2 → W1 besteht (belegt) | die Stunden zählen für W1 nicht über B2, nur über A2; Freigabe nachrichtlich (EB1) |
| C3 | nur → A3, → A4 | zusätzlich C3 → B2 (Vorschlag, abgeleitet) | Recherche ist kurzfristig messbar |
| Cluster a Hebel | 675–1.624 h (mit B3a, Freigabe) | EB1 600–1.399 h (mit B3a, ohne Freigabe) | Größenordnung hält |
| Wurzeln | nicht ausgewiesen | 14 Wurzeln; C5 im Pilot nicht angreifbar | Bericht kann zeigen, wo wir ansetzen |
| K1 (#6) | Cluster a hat Vorrang (#8) | EB1 = K1 | **K1 bleibt gedeckt**; die Auswahl in Phase 2 hat Vorrang vor der Breite |

## 9 Stärkste Gegenpositionen
| Einwand | Antwort |
|---|---|
| **A hält die Schwelle als Ausschluss.** Knappe Ressourcen, kein tragfähiger Dauerbetrieb (CFO 2B 1.5) | Die CFO meint den Pilotprozess im Dauerbetrieb. Auch EB2 besteht die Schwelle noch nicht, der Doppelmaßstab bleibt bei A. Sie gilt bei der Auswahl und im PoC (Abschnitt 4). |
| **EB1: 2.000–4.000 h stehen auf einer ungemessenen Berichtsmenge** (Ann.2). Bürostunden sagen nichts über die Startzeit (GF 1C 1.3) | Untergrenze 600 h, Schwelle 167 Berichte. Frage zur Berichtsmenge und vier Wochen Aufschreibung. Wie weit Bürostunden die Startzeit verkürzen, bleibt offen. |
| **Prüfzeit wird kleingerechnet**, weil „BL kein PL ist“. Nach einem schnelleren Entwurf wandert der Engpass zu BL (#8) | EB1 heißt „erstellen und prüfen“, die Prüfzeit steht nachrichtlich. Frage an die CFO, ob BL-Stunden zählen. |
| **EB2 besteht die CFO-Kriterien nie**, weil die Wirkung 1,5–2 Jahre braucht | Die Recherche ist der kurzfristig messbare Teil. Wenn die Messung nichts ergibt, führen wir EB2 als Stufe 1 (GF 2B 1.5). |
| **EB3 fällt nur wegen der Autonomiegrenze durch** | Nein: Vorbereiten ist erlaubt (GF 1A 1.2), Entscheiden bleibt beim Menschen. Dagegen steht die Menge als Annahme (Ann.3). |
| **Nachweis-Vorprüfung gehört in einen Bereich** (BL 2B 1.4, ein Prüferpaar für beide Seiten) | Zahlen nur Fehlerzeit und vorläufig; #6 hat die Kombination verworfen. Als Baustein dokumentiert, mit Fragen zu Prüfvorgängen. |

## 10 Ergänzungen aus den Rollen-Reviews (Tor 1, 25.11.2026)
Sichten von GF, CFO und BL sind simuliert und keine Quelle. Übernommen wurde nur, was im Volltext belegt ist.

**Für die Auswahl (Phase 3) festgelegt:**
- **Zuverlässigkeit ist K.-o.-Kriterium vor den Stunden.** „Ein falscher Grenzwert im Bericht kostet mehr als jede Ersparnis“ (GF 1A 1.4). Ein falscher Wert im Bericht wird Abbruchkriterium im Pilot (Abbruchkriterien vorab schriftlich, GF 2B 1.4a).
- **Vergleichsszenario und Go-Kriterien bleiben getrennt.** Die 30 % sind nur ein einheitliches Vergleichsszenario. Die Go-Kriterien der CFO sind zwei eigenständige Mindestwerte: mindestens 30 % Zeitersparnis im Pilotprozess **und** mindestens 400 freigesetzte PL-h pro Jahr (CFO 2B 1.5). Ein Bereich mit 750 Prozessstunden erfüllt beide bei 60 % Ersparnis. Bei der Auswahl wird deshalb je Bereich angegeben, welche Ersparnis er für 400 h bräuchte (400 ÷ Prozessstunden, für Unter- und Obergrenze). Gerechnet wird mit Spannen, nie mit Mittelwerten (Codex Tor 1 R1, Punkt 2).
- **Stunden zählen nur über die Kapazitätssicht**, „wenn diese Stunden tatsächlich in zusätzlichen Aufträgen landen“ (CFO 1A 1.4). Bis die Brücke Bürostunden → zusätzliche Aufträge belegt ist, steht die Kapazitätssicht als „offen“, nicht als Zahl.
- **EB1 netto:** Die Messung gilt „inklusive Prüf- und Korrekturzeit“ (CFO 1A 1.4). Gerechnet wird **Gesamtzeit vorher minus Gesamtzeit nachher**, jeweils mit Prüfung und Korrektur. Eine unveränderte Prüfzeit kürzt sich heraus. Abgezogen wird nur **zusätzlicher** Prüfaufwand, etwa wenn ein Entwurf gründlicher geprüft werden muss als ein selbst geschriebener Bericht (Codex Tor 1 R1, Punkt 1).
- **Rangfolge des GF:** Schadstoffberichte vor Abfallmanagement vor Anfragen und Angeboten (GF 2B 1.1). Übertragen: EB1 vor EB3; EB2 steht beim GF als Stufe 1 des Stufenplans (GF 2B 1.5), nicht als gleichrangiger Hebel. Der PoC nimmt einen Ausschnitt aus **einem** Bereich (GF 2B 1.1).
- Kosten gegen Nutzen und Datenschutz-Blocker je Bereich gehören in die Auswahl, nicht in dieses Tor. Die Drittverarbeitung bei öffentlichen AG (GF 2B 1.4b) muss vor dem PoC geklärt sein, nicht erst danach.

**Stützen und Präzisierungen:**
- Ann.2 (Berichtsmenge) wird gestützt: „Weit über die Hälfte unserer rund 1.000 Einzelaufträge im Jahr sind Abrufe“ aus Rahmenverträgen (GF 1B 1.2b). Abrufe sind nicht gleich Standardberichte, die Zahl bleibt Annahme. Die echte Zahl liefert ein Fallzahl-Auszug aus bauAV (CFO 1A 1.4).
- **Nachforderungsgründe der SBB** (BL 1B 1.6a) aufgeteilt: vor dem Absenden prüfbar sind fehlende Parameter, zu alte Analysen und Formalien (Vollmacht, Erklärungen). Nicht prüfbar, weil fachliches Urteil oder extern: Repräsentativität der Probenahme, Einstufung bei Spiegeleinträgen (BL 2B 1.4), Anlagengenehmigung. Der vermeidbare Anteil ersetzt Ann.16, wenn BL ihn nennt.
- **Nachweis- und Fristenüberwachung** (B6, B11, E1) ist ein echtes, belegtes Problem (BL 1B 1.6a: Excel und Outlook je PL, kein Warnsystem). Sie ist geprüft und nicht als eigener Bereich gewählt, weil ihre Stunden nur Fehlerzeit sind und K1 Vorrang hat (Entscheidungslog #6), nicht weil sie kein Problem wäre.

**Neue offene Punkte:**
- Anteil Standardberichte an allen Berichten; Sonderfälle (vertauschte Nummern, widersprüchliche Werte) gehen an den Menschen: BL.
- Der Pilot bindet BL-Zeit, für ihn gilt ebenfalls höchstens ein Tag pro Woche (GF 2B 1.4a). Risiko für Phase 3.
- Zeit je Fraktion getrennt nach gefährlich und ungefährlich (Absagen, Nachfassen; BL 1B 1.3): BL.
- Die drei Bereiche werden in der Abgabe als Stufenfolge mit „weiter, anpassen, stoppen“ gezeigt (GF 2B 1.5), nicht als parallele Vorhaben (ein internes Projekt zur Zeit, GF 1B 1.6a).

**Nicht übernommen:** Kosten- und Kapazitätsspalte in € in die Tabelle von Abschnitt 5 (CFO): gehört in die Auswahl, die Kapazitätssicht ist bis zum Beleg der Brücke ohnehin „offen“.

## Offen
Sortiert nach Wichtigkeit, mit Zielperson (GF, CFO, BL).
1. **Berichtsmenge pro Jahr** und Prüfzeit je Standardbericht: CFO (bauAV), BL. Problemkosten, Frage 1 und 1B R3 3.1.
2. **Korrekturschleifen in den 8 h je Bericht?** BL (Untergrenze B3a, Frage 2).
3. **Zählen BL-Stunden als freigesetzte PL-Stunden?** CFO. BL hat „eigene Projekte“ (GF 1B 1.8a). Schließt den früheren Offen-Punkt „Pfeil A3 → B2“: kein Beleg, kein Pfeil.
4. **Recherchezeit je PL und Woche**, in die vier Wochen Zeitaufschreibung aufnehmen: CFO (Erhebung), GF/BL (Einschätzung).
5. **Pfeil C3 → B2** ins Problemnetz aufnehmen: Entscheidung Projektmanager.
6. **Fraktionen pro Jahr und Dauer je Anfrage** (Ann.3): BL, CFO (Problemkosten, Frage 6).
7. **Lesender Zugriff auf die bauAV technisch:** Hersteller, Kosten, Weg: CFO. Grundsätzlich ist er laut CFO 2B 1.3a möglich.
8. **Wer prüft die Nachweise** (BL oder Abfall-Kollege) und wie viele Prüfvorgänge je Jahr (Berichte, Laboraufträge, Nachweise): BL.
9. **E3-Anteil an E1** und Prozessvolumen der Nachweise: BL, CFO.
10. **Pilotlaufzeit** 3 Monate (GF 2B 1.4a) oder 6 Monate (CFO 2B 1.5): GF, CFO.
11. **Neueinstellungen und Produktivitätsverlauf (A2):** GF (Problemkosten, Frage 5).
12. **Ausschreibungsmenge** (B7): GF (Problemkosten, Frage 9).
13. **Drittverarbeitung bei öffentlichen AG** (GF 2B 1.4b): GF.
14. **Terminfindung gleich Startzeit?** GF, BL.
15. Prüfung durch den `pruefer` vor Tor 1, insbesondere EB2 (neuer Pfad) und die Zahlen in Abschnitt 6.
