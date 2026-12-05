---
typ: konzept
status: entwurf
stand: 2026-12-05
geprueft: "Prüfer 05.12.2026, Mängel eingearbeitet"
tags: [dauerbetrieb, poc, checkliste, governance, auftragsschritt-3, auftragsschritt-4]
quelle: "Abgleich Vorlesung (Checkliste KI-Agenten, KI-Governance, Impuls 3) mit dem Vault-Stand vom 05.12.2026"
---

# Prüfraster Dauerbetrieb

> [!note] Stand 05.12.2026, später
> Die Lücken mit Text sind jetzt als Entwurf geschlossen in [[Kapitel Dauerbetrieb – Textbausteine]]: OOS-Liste (§2), Stufen (§3), Rollen und Ebenen (§4), Rechte je Werkzeug (§5), Rahmen System-Prompt (§6), Regressionstest (§8), Monitoring (§9), KI-Inventar (§12). Die Status unten bleiben, bis der Prüfer das Kapitel geprüft hat. Danach K2, K5, E3, E7, KI-Inventar neu bewerten.

**Zweck:** Die Checkliste und den Governance-Lebenszyklus aus der Vorlesung gegen unseren Stand halten. Zeigt, was für **Auftragsschritt 3 (PoC)** und **Schritt 4 (Eckpunkte Dauerbetrieb)** schon belegt ist und was im Bericht noch fehlt. Kein neuer Inhalt, nur Zuordnung.

Status: ✅ im Vault belegt · ◐ teilweise · ❌ fehlt

## Checkliste: Kernfunktionen
| # | Punkt | Status | Wo / was fehlt |
|---|---|---|---|
| K1 | Scope eng, KPIs und Zielwerte | ✅ | CFO-Kriterien in [[Leitplanken für KI-Agenten]] §5; Messgrößen T1–T14 in [[Benchmarks PoC]] |
| K2 | Leitplanken, Out of Scope | ◐ | Inhalt da: Spalte „Nie autonom“ in [[Leitplanken für KI-Agenten]] §1 (GF 2B 1.3), Scope-Grenzen in [[Benchmarks PoC]] §0/§5c. **Fehlt nur als eigene OOS-Liste für den PoC** (Vorschlag: Kap. 5 Bewertung und Kap. 6 Empfehlung, Versand, eANV-Signatur; [[Muster – Kurzbericht Schadstofferkundung]]) |
| K3 | Modellwahl begründet | ◐ | [[Benchmarks PoC]] §2a als Vorschlag (Mistral, EU-Endpunkt); Modellwahl für den n8n-PoC im Vault noch nicht festgehalten |
| K4 | Agenten-Portfolio | ✅ | [[Kandidaten Einsatzbereiche]], [[Agent oder Workflow je Einsatzbereich]] |
| K5 | System-Prompt: Rolle, Vorgehen, Format, Eskalation | ❌ | im Vault kein System-Prompt; [[Benchmarks PoC]] protokolliert nur die Prompt-Version. Für den Bericht als Anhang festhalten |
| K6 | Gedächtnis klein halten | ◐ | Wissensspeicher (M365) in [[Konzept B2 – Bürozeit der PL senken]] §5 C mit Pflegeregel; Gedächtnis *des Agenten* im Lauf (zusammenfassen statt sammeln) nicht behandelt, beim Workflow kaum relevant |
| K7 | Harte Limits (Durchläufe, Zeit, Budget) | ✅ | höchstens sechs Schleifen (Benchmarks A4), Kostendach (Benchmarks S3, [[Konzept B2 – Bürozeit der PL senken]] D) |
| K8 | Testdaten aus echten Fällen, Regressionstests | ◐ | Testsatz strukturell echt ([[Benchmarks PoC]]), erfunden wegen Datenschutz (GF 1B 3.5); anonymisierte echte Fälle hat Blanco angeboten (BL 2B 1.5), angefragt nicht; **Regressionstest bei Änderung der Grenzwerttabelle oder des Prompts nicht geplant** |

## Checkliste: Einbindung
| # | Punkt | Status | Wo / was fehlt |
|---|---|---|---|
| E1 | Einbindung im Geschäftsprozess | ✅ | [[Dokumentenfluss]], [[Prozess – Schadstoffbericht]] |
| E2 | Tool-Portfolio | ✅ | [[Tool-Screening Impuls 2]], [[Abgleich Probleme – Tool-Stacks]] |
| E3 | Schreibende von lesenden Werkzeugen trennen | ◐ | Grundsätze da: schreibender Zugriff nur mit Freigabe (CFO 2B 1.3a), DATEV tabu ([[Leitplanken für KI-Agenten]] §1–2). Fehlt: Rechte je Werkzeug im n8n-Flow |
| E4 | Wissen anbinden, Antworten mit Fundstellen | ✅ | Anforderung BL 1A 1.5; umgesetzt als Fundstelle je Wert im Ausgabeformat ([[Benchmarks PoC]] Anhang A) |
| E5 | Menschliche Freigabe an kritischen Stellen | ✅ | [[Leitplanken für KI-Agenten]] §1 |
| E6 | Systematisch testen mit KPI-Bezug | ✅ | [[Benchmarks PoC]] |
| E7 | Rollout in Stufen: Schatten → Vorschlag → Teilautonomie → Vollbetrieb | ◐ | Parallelbetrieb und Pilot-Rahmen (GF 2B 1.4a, Leitplanken §6). **Zuordnung zu den vier Stufen fehlt.** `[eigener Schluss]` Vollbetrieb ist durch die Freigabepflicht ausgeschlossen; Ziel ist „Vorschlag“, ggf. „Teilautonomie“ für interne Schritte |
| E8 | Organisatorische Verankerung | ◐ | [[Leitplanken für KI-Agenten]] §8 (Blanco fachlich, CFO kaufmännisch, Anbieter technisch); Begründung gegen die vier Organisationsformen fehlt noch (Folie 22 nicht ausgelesen, [[Impuls 3 – Einbettung KI-Agent]] §5). Gegenposition: Blanco hat nur 3–4 h/Monat (GF 1B 3.2a) plus rund 80 h QS/Jahr (CFO 1B 3.4c) |
| E9 | Monitoring: KPIs, Kosten, Fehlerquote | ◐ | KPIs und Kosten ja (Leitplanken §5); im Betrieb Stichproben mit Fehlerliste geplant (CFO 1B 3.4c). **Nacharbeit wird heute nicht erfasst**; Baseline per vier Wochen Zeiterfassung geplant (CFO 2B 1.2), noch nicht erhoben |

## Governance-Lebenszyklus
| Phase | Kontrollpunkt | Status | Wo / was fehlt |
|---|---|---|---|
| 1 Idee | Use Case mit Ziel und KPI, Verantwortliche Person | ✅ | Blanco fachlich verantwortlich |
| 1 Idee | Eintrag ins **KI-Inventar** | ❌ | gibt es nicht; bei Schadinsky reicht eine Liste in der Ein-Seiten-KI-Regel (GF 1B 3.3b) `[Vorschlag]` |
| 2 Bewertung | **Risikoklasse nach AI Act** | ✅ | kein Hochrisiko (weder Anhang I noch III), also minimal; offen nur Art. 50 Abs. 2, falls das Modell eigene Bewertungstexte schreibt. Schadinsky ist wohl auch Anbieter (Eigenbau). [[EU AI Act – Einordnung PoC]] (Stufe A) |
| 2 Bewertung | Datenschutz, IT-Sicherheit, Urheberrecht | ◐ | Datenschutzberater geplant (GF 1B 3.5); Urheberrecht nicht behandelt |
| 3 Freigabe | Least Privilege für Werkzeuge | ◐ | siehe E3 |
| 3 Freigabe | Testset und Abnahmekriterien | ✅ | Benchmarks; Abbruchkriterien (GF 1B 3.1a) |
| 4 Betrieb | Protokollierung (Traces) | ◐ | Protokolle im PoC-Lauf; für den Dauerbetrieb nicht festgelegt |
| 5 Review | Re-Evaluation mit dem Testset | ◐ | Regelmäßige QS geplant: Stichproben gegen die Quellen, Fehlerliste, Freigabe von Regeländerungen, rund 80 h/Jahr (CFO 1B 3.4c, Leitplanken §5); Pflege 3–4 h/Monat (GF 1B 3.2a). **Fehlt: Lauf mit dem Testsatz.** Vorschlag: Testsatz bei jeder neuen Grenzwerttabelle erneut laufen lassen (= K8) |
| – | KI-Kompetenz (AI Act Art. 4, gilt seit 02.02.2025) | ◐ | Budget für Schulung/Weiterentwicklung ≤ 5 T€ (CFO 2B 1.4, Leitplanken §4). Pflicht seit 27.07.2026: „Maßnahmen ergreifen“, kein Niveau ([[EU AI Act – Einordnung PoC]]). Fehlt: Inhalt und Nachweis der Maßnahme, z. B. in der Ein-Seiten-KI-Regel (GF 1B 3.3b) |

## Was daraus für den Bericht folgt `[Vorschlag PM]`
1. **Lücken mit wenig Aufwand schließen:** OOS-Liste für den PoC (K2), System-Prompt als Anhang (K5), Stufenplan Schatten → Vorschlag (E7), Testsatz-Lauf bei jeder neuen Grenzwerttabelle (K8 / Review), Rechte je Werkzeug (E3), KI-Inventar als Liste. Das ist Text, keine neue Erhebung.
2. **Ehrlich als offen nennen:** Fehlerquote ohne Baseline (E9), Art. 50 Abs. 2 (Kennzeichnung) offen.
3. **Trennen:** Inventar, Testsatz, Protokolle und Freigabe-Gate sind gute Praxis aus der Vorlesung, **keine Pflicht aus dem AI Act**. Pflicht ist nur Art. 4.
4. **Nicht aufblähen:** Ein KI-Board oder CoE passt nicht zu 17–18 Personen. Im Bericht die drei Ebenen auf GF / CFO / Blanco abbilden und begründen.

Siehe auch: [[Checkliste für KI-Agenten]], [[KI-Governance & EU AI Act]], [[Impuls 3 – Einbettung KI-Agent]]
