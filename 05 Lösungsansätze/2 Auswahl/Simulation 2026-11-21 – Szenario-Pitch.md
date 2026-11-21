---
typ: simulation
status: abgeschlossen
datum: 2026-11-21
tags: [simulation, historie, auswahl, stakeholder, tp2]
quelle: "Simulation mit Persona- und Berater-Agenten, keine Interviewquelle"
---

# Simulation 21.11.2026 – Szenario-Pitch „Prüf- und Entwurfs-Agent“

> [!danger] Simulation, keine Quelle
> Alles, was die Personas sagen und als `[simuliert]` markiert ist, ist **keine Aussage der echten Personen**. Es darf nicht als Beleg in Bericht oder Folien. Belastbar sind nur die zitierten Interview-Codes, und die stehen in den Volltexten. Die Notiz hält fest, **warum** das Team danach die Auswahl so getroffen hat (für TP 2).

## Aufbau
- **Pitch:** Prüf- und Entwurfs-Agent, also K1 Bericht-Agent plus Vorprüfung der Entsorgungsnachweise aus K2 (→ [[Kandidaten Einsatzbereiche]], „Mögliche Kombination“).
- **Beteiligte Agenten:** `ernie-schadinsky` (GF), `gisela-von-alexingen` (CFO), `matteo-blanco` (BL), je als Gespräch mit 4 Wechseln; `berater-ki` (technisches Urteil, ohne Codex, weil die CLI fehlt); `berater-gesamt` (Gesamtsicht, mit einer Zweitmeinung von Gemini über `agy`).
- **Prüfung durch den Projektmanager:** Stichproben aller Personas gegen `03 Interviews/Iteration 1/Volltext/`.

## Urteile
| Rolle | Empfehlung | Kern der Begründung (Codes geprüft) |
|---|---|---|
| GF | anpassen | Ein Bereich für den PoC (GF 2B 1.1). Die Nachweis-Vorprüfung grenzt an die Einstufung, und dafür steht ein Ingenieur mit seinem Namen ein (GF 2B 1.3). Nur ein internes Projekt zur Zeit (GF 1B 1.6a). Zustimmung bei „einen Arbeitstag und danach einen halben“ (GF 2B 1.2). Abbruchkriterien vorher schriftlich (GF 2B 1.4a). |
| CFO | nachbessern | Zahl der Standardberichte fehlt (L1). Prüfzeit nicht eingerechnet (CFO 1A 1.4). Kostendach für API fehlt (CFO 1C 1.1). Alle Kostenposten in eine Tabelle (CFO 2B 1.4). |
| BL | anpassen | Der PL schreibt, BL oder ein erfahrener Kollege prüft (BL 2B 1.4). Die Standardberichte testen die Nachweis-Vorprüfung nicht (BL 2B 1.5). Probennummer-Abweichungen nie automatisch korrigieren, sondern rot (BL 1A 1.4). Mit den CSV-Laboren starten (BL 1A 1.3). |
| KI-Berater | K1 neu zuschneiden | Rund 80 % Workflow `[Deutung]`. Agentisch sind nur Klärfälle bei Widersprüchen und die Auswahl von Textbausteinen. Kritische Messgröße: falsches Grün = 0. Bis 16.12. realistisch ein Papier-PoC plus Durchstich an 2–3 Fällen `[Erfahrungswert, unbelegt]`. |
| Gesamtberater | Auswahl nachholen | Die Bewertungsmatrix war leer, der Pitch kam vor der Auswahl. Neues Risiko Drittverarbeitung (L2): Rahmenverträge öffentlicher Auftraggeber (GF 1B 1.2b) mit Vertraulichkeitsklauseln (CFO 2B 1.3b). |

## Was daraus folgt
1. **K2-Anteil streichen.** Alle Sichten raten davon ab, gestützt auf GF 2B 1.1, GF 2B 1.3 und BL 2B 1.5.
2. **K1 neu zuschneiden:** Workflow für Extraktion, Abgleich und Vorlage. Der Agent bekommt nur die Klärfälle (inkonsistente Probennummern, Auswahl der Textbausteine). Die Ampel ist regelbasiert und im Zweifel rot.
3. **Auswahl kriteriengeleitet nachholen** → [[Bewertungsmatrix]], [[Entscheidungslog]] #6.
4. **Fragerunde 3** auf L1, L3 und L2 ausrichten.

## Mängel der Simulation (vom Projektmanager gefunden)
- **CFO-Persona hat falsch gerechnet:** Sie hat die laufenden Kosten aus Einzelposten zusammengesetzt (16,6–19 T€). Die Gesamtgrenze der CFO ist aber 20–30 T€ alles inklusive (CFO 1A 1.1). Die Payback-Hürde fiel so zu niedrig aus (510–600 h statt 559–864 h, [[Annahmen & Basiswerte]] §0). Die Rollendatei ist korrigiert.
- **GF-Persona hat ein Zitat vertauscht:** Sie legt Ernie „Bundesobjekte raus“ in den Mund, gesagt hat das BL (BL 2B 1.5).
- **Echo-Kammer:** Alle Agenten lesen dieselben Notizen. Ihre Einigkeit bestätigt vor allem die Selbstkritik des Teams, die schon in den Kandidaten stand. Den echten Test liefern die Antworten aus Fragerunde 3.

## Datenfluss
In diesem Lauf hat `berater-gesamt` Case-Daten zur Zweitmeinung an Gemini (Google, über `agy`) geschickt. Seit dem 21.11.2026 gilt: **kein Gemini ohne ausdrückliche Anweisung des Nutzers.** Siehe `.claude/agents/berater-gesamt.md`.

Siehe auch: [[Bewertungsmatrix]], [[Kandidaten Einsatzbereiche]], [[Annahmen & Basiswerte]], [[Entscheidungslog]]
