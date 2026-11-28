---
typ: recherche
tags: [extern, dsgvo, avv, auftragsverarbeitung, claude, datenschutz, leitplanke]
stand: 2026-11-26
abrufdatum: 2026-11-26
auftrag: "Ist Claude Team mit Auftragsverarbeitungsvertrag (Art. 28 DSGVO) nutzbar, obwohl Daten in den USA verarbeitet werden?"
---

# Claude Team – AVV und Datenstandort

> [!important] Lesehinweise
> - Stufen: **A** = Gesetz, Gericht, Behörde · **B** = Interessenvertretung · **C** = Herstellerangabe. Beiträge von Kanzleien und Beratern ohne Peer Review sind keine zitierfähige Quelle. Sie stehen nur unter „Hinweise“.
> - „AVV“ heißt hier **Auftragsverarbeitungsvertrag**, nicht Abfallverzeichnis-Verordnung ([[Glossar]]).
> - Noch nicht vom [[Prüfprotokoll|Prüfer]] geprüft.

## Kurzantwort
1. **Rechtlich ja, mit Auflagen.** Anthropic schließt einen AVV ab (Data Processing Addendum). Den Transfer in die USA sichert es über EU-Standardvertragsklauseln ab. Die DSGVO erlaubt das grundsätzlich (Art. 28, Art. 46).
2. **Die Leitplanke des Unternehmens erfüllt es nicht.** Gespeichert wird in den USA. Für Team gibt es keine Option, nur in der EU zu verarbeiten. GF und CFO verlangen aber „Server in der EU“ (GF 2B 1.4a, CFO 2B 1.3b).
3. **Claude mit Verarbeitung in der EU** gibt es über AWS Bedrock mit einem EU-Profil (unter anderem Frankfurt). Das ist ein anderes Produkt als das Team-Abo: Abrechnung über die API, Vertrag mit AWS.

## Befunde
| # | Aussage | Quelle | Stufe | Stand |
|---|---|---|---|---|
| 1 | Der AVV (DPA) ist automatisch Teil der Commercial Terms. Wer diese annimmt, nimmt den AVV an. Das gilt für Claude for Work (Team, Enterprise) und die API. | privacy.claude.com/en/articles/7996862 | C | 16.03.2026 |
| 2 | Der AVV enthält EU-Standardvertragsklauseln, Modul 2 und 3. Es gilt irisches Recht. Das EU-US Data Privacy Framework nennt der AVV nicht. | anthropic.com/legal/data-processing-addendum (gültig ab 24.02.2025) | C | gelesen 26.11.2026 |
| 3 | Unterauftragnehmer: allgemeine Genehmigung. Neue werden vorher angekündigt. Widerspruch ist binnen 15 Tagen möglich, sonst gilt die Zustimmung. Meldung von Datenpannen binnen 48 h. | wie 2 | C | |
| 4 | Gespeichert wird in den USA („data is stored in the US“). Die Verarbeitung kann standardmäßig über die USA, Europa, Asien und Australien laufen. Eine Option nur für die EU wird nicht genannt. | privacy.claude.com/en/articles/7996890 | C | 15.06.2026 |
| 5 | Eingaben und Ausgaben kommerzieller Produkte werden standardmäßig nicht zum Training genutzt. Ausnahme: Feedback (Daumen hoch/runter) oder ein aktives Opt-in. | privacy.claude.com/en/articles/7996868 | C | 18.08.2026 |
| 6 | Der AVV muss unter anderem regeln: Verarbeitung nur auf Weisung, Vertraulichkeit, Sicherheit nach Art. 32, Genehmigung von Unterauftragnehmern, Löschung am Ende. | DSGVO Art. 28 Abs. 2–3 | A | |
| 7 | Übermittlung in Drittländer: zulässig mit Angemessenheitsbeschluss (Art. 45) oder mit geeigneten Garantien wie Standardvertragsklauseln (Art. 46). | DSGVO Art. 45, 46 | A | |
| 8 | Das EuG hat die Klage gegen das EU-US Data Privacy Framework abgewiesen (T-553/23, 03.09.2025). Ein Rechtsmittel zum EuGH ist möglich. | EuG T-553/23 (über Fachpresse gefunden, Urteilstext nicht gelesen) | A (Volltext offen) | |
| 9 | Auf AWS Bedrock gibt es Claude-Modelle über EU-Profile („eu.anthropic…“). Sie laufen in den EU-Regionen, darunter Frankfurt. | docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles-support | C | |

## Claude-Modelle mit Verarbeitung in der EU (Stand 26.11.2026)
**AWS Bedrock, EU-Profil** (Quelle: Bedrock-Modellkarten und „Supported Regions and models for inference profiles“, docs.aws.amazon.com, Stufe C)

| Modell | Profil-ID | Ziel-Regionen (Quelle Frankfurt) | Preis Input / Output je 1 Mio. Token (Anthropic-Liste) |
|---|---|---|---|
| Claude Opus 5.5 | `eu.anthropic.claude-opus-5-5` | Frankfurt, Stockholm, Mailand, Spanien, Irland, Paris | 4 $ / 20 $ |
| Claude Sonnet 5.5 | `eu.anthropic.claude-sonnet-5-5` | wie oben | 2 $ / 10 $ |
| Claude Haiku 5.5 | `eu.anthropic.claude-haiku-5-5` | wie oben | 0,10 $ / 0,50 $ (bis 100k Token) |

- Ein Modell nur in Frankfurt allein gibt es nicht. Das EU-Profil verteilt die Anfragen auf sechs EU-Regionen. Die Daten bleiben in der EU.
- Opus 5.5 gibt es in einer einzelnen Region nur in London. London ist UK, nicht EU.
- **Nicht nehmen:** die Profile `global.` und `us.`. Sie leiten auch außerhalb der EU weiter.
- Aufpreis: Laut Anthropic-Preisseite kosten regionale Endpunkte 10 % mehr als globale. AWS nennt für geografische Profile „no surcharge“. Das ist ungeklärt. Den endgültigen Preis zeigt die Preisliste von AWS (nicht gelesen).
- Ältere Modelle (Sonnet 5, Opus 5, 4.x) mit EU-Profil sind nicht geprüft.

**Google Vertex AI:** Es gibt einen Multi-Region-Endpunkt `eu`, der die Verarbeitung in der EU halten soll. Welche Claude-Modelle dort laufen, war in der Tabelle nicht lesbar. **Unbelegt.**

## Was das für den Case heißt
- Die Leitplanke „EU-Server“ steht in [[Leitplanken für KI-Agenten]]. Ein Konzept mit Claude Team verletzt sie. Es lässt sich nur vertreten, wenn das Unternehmen die Regel lockert. Dann müsste das Konzept als **bewusste Abweichung** mit Begründung auftreten.
- Für Outlook zusätzlich: In Postfächern liegen Daten Dritter (Mieter, Privatkunden), Personalthemen („absolut tabu“, CFO 2B 1.3b) und Bundesobjekte (GF 1B 1.7). Der AVV regelt nur das Verhältnis zu Anthropic. Zweck, Datenminimierung und Anonymisierung (GF 2B 1.4a) bleiben Aufgabe von Schadinsky.
- Bei Standardvertragsklauseln muss der Verantwortliche die Übermittlung selbst bewerten (Transfer Impact Assessment). Das bleibt Schadinsky, also dem externen Datenschutzberater (GF 2B 1.4b). **Ableitung**, wörtlich nicht in einer der gelesenen Quellen.

## Offen
- Ist Anthropic nach dem DPF zertifiziert? Die Liste auf dataprivacyframework.gov ließ sich nicht maschinell lesen. Von Hand prüfen.
- Gelten die Angaben aus Befund 4 ausdrücklich für Team? Die Seite nennt Enterprise und API.
- Welche Claude-Modelle laufen aktuell im EU-Profil von Bedrock? Was kostet ein Lauf (Leitplanke ≤ 1.000 €/Monat)?
- Wie kommt Claude Team an Outlook (Microsoft-365-Connector)? Wo laufen dann die Daten?
- Urteilstext T-553/23 lesen.

## Hinweise (nicht zitierfähig, nur zur Orientierung)
Laut Kanzlei- und Beraterseiten hat Claude Team keine EU-Datenresidenz. EU-Wege gehen nur über Bedrock oder Vertex AI. Beispiele: compound.law (Claude Team GDPR), innfactory.ai (Claude for Enterprise).
