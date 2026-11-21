---
typ: methodik
tags: [methodik, studie, stanford, enterprise-ai]
quelle: "Pereira, Graylin, Brynjolfsson (2026): The Enterprise AI Playbook – Lessons from 51 Successful Deployments. Stanford Digital Economy Lab. 99 Quellen/"
quelldateien:
  - "[[99 Quellen/Branchenberichte/EnterpriseAIPlaybook_PereiraGraylinBrynjolfsson.pdf]]"
---

# Enterprise AI Playbook (Stanford 2026)

**Pereira, Graylin, Brynjolfsson**, Stanford Digital Economy Lab, 2026. **51 erfolgreiche** Unternehmens-Deployments über 5 Monate.

> [!warning] Methodische Grenze
> Nur **erfolgreiche** Fälle jenseits der Pilotphase (Survivorship Bias). Stichprobe: 41 Organisationen, 7 Länder, zusammen über 1 Mio. Beschäftigte, also im Schnitt weit größer als ein 17-Personen-Ingenieurbüro. Die Übertragbarkeit ist eingeschränkt. Die Autoren selbst schreiben bei den Eskalationsmodellen: „This may, in part, reflect different types of tasks addressed.“

## 11 Kernbefunde
| # | Befund | Relevanz Schadinsky |
|---|---|---|
| 1 | Technik ist nicht das Schwerste: **77 %** der härtesten Herausforderungen waren unsichtbar (Change Management, Datenqualität, Prozessneugestaltung). **61 %** der erfolgreichen Projekte hatten mindestens einen Fehlschlag vorher | Akzeptanz der PL ist K.-o. (GF 2B 1.4b) |
| 2 | Zeitunterschiede sind organisatorisch: Sponsoring, bestehende Prozesse, Bereitschaft der Nutzer | GF als Sponsor, Blanco als Fachtreiber |
| 3 | **Eskalationsmodelle** (KI ≥ 80 % autonom, Mensch prüft Ausnahmen): **71 %** Median-Produktivitätsgewinn vs. **30 %** bei Freigabemodellen | Leitplanken erzwingen Freigabe am Ausgang → eher 30 %-Klasse? |
| 4 | Sponsoring heißt handeln, nicht genehmigen: Blocker wöchentlich räumen, Erlaubnis zum Scheitern | GF will Stufen mit Entscheidung (GF 2B 1.5) |
| 5 | Stabsfunktionen (Legal, HR, Risk, Compliance) häufigster Widerstand (**35 %**), vor Endnutzern (**23 %**) | hier: externer Datenschutzberater, CFO |
| 6 | Personalabbau in **45 %**, Alternativen (Einstellung vermieden, Umsetzung, kein Abbau) in **55 %** | Schadinsky will **Kapazität für mehr Aufträge**, keinen Abbau |
| 7 | Umsatz durch KI real, aber selten (Personalisierung, Geschwindigkeit gewinnt Aufträge, interne Tools als Produkt) | „schnellere Gutachten gewinnen Aufträge“ |
| 8 | Agentische KI: **71 %** Median-Gewinn vs. **40 %** bei High-Automation, aber nur **20 %** der Fälle | stützt K2, aber kleine Stichprobe |
| 9 | Unordentliche Daten sind kein Blocker, wenn man drumherum designt | Labor-PDFs, Scans, Freitext in mobiplan |
| 10 | Security ermöglicht mehr, als sie blockiert | AV-Vertrag, EU-Server früh klären |
| 11 | Modellwahl ist oft austauschbar (**42 %**); Vorteil liegt in der Orchestrierung | keine teure Modellbindung, monatlich kündbar (CFO 2B 1.5) |

## Wie im Case nutzen
- Befund 3 + 8 als Argument für **Eskalation statt Vollfreigabe** bei **internen** Schritten.
- Befund 1 + 6 gegen die Annahme „Technik löst das“: Change-Management-Kosten in den Business Case.
- Befund 11 begründet ein Lizenzmodell ohne Lock-in.
- Passend zum GF-Stufenplan: **73 %** der Implementierungen starteten bewusst klein, **63 %** rahmten den Pilot ausdrücklich als Experiment.

Siehe auch: [[Leitplanken für KI-Agenten]], [[Business Benefit & AI Benefit Matrix]]
