---
typ: analyse
tags: [leitplanken, anforderungen, budget, datenschutz, autonomie, business-case]
quelle: "GF 1A 1.2, 1A 1.3, 1B 1.6a, 2B 1.3, 2B 1.4, 1B 3.1–3.5; CFO 1A 1.1, 1A 1.4, 1C 1.1, 2B 1.3, 2B 1.4, 2B 1.5, 1B 3.2–3.5; BL 1A 1.5, 2B 1.4, 1B 3.5b"
quelldateien:
  - "[[99 Quellen/Interviews Iteration 1/Iteration1_R1_Schadinsky.docx]]"
  - "[[99 Quellen/Interviews Iteration 1/Iteration1_R2_Alexingen.docx]]"
  - "[[99 Quellen/Interviews Iteration 1/Iteration1_R3_Blanco.docx]]"
  - "[[99 Quellen/Interviews Iteration 3/1B_Runde_3_Antworten_final.docx]]"
---

# Leitplanken für KI-Agenten

> [!note] Änderung 02.12.2026
> Ergänzt um Fragerunde 3 (GF 1B 3.1–3.5, CFO 1B 3.2–3.5, BL 1B 3.5b): Datenschutz-Bedingungen, Zustimmung der Auftraggeber, IT-Rahmen, Datenschutzberater, Abbruchkriterien, Haftung, Wirtschaftlichkeit. Neu: Abschnitte 8 (Verantwortung im Dauerbetrieb) und 9 (KI-Regel). Kein bestehender Eintrag wurde durch Runde 3 widerlegt; Präzisierungen stehen direkt beim alten Eintrag.

Alle harten Vorgaben der drei Ansprechpartner an einem Ort. **Jeder Vorschlag muss gegen diese Liste geprüft werden.**

## 1. Autonomie: Was darf der Agent?
| Darf selbstständig (GF 1A 1.2, BL 2B 1.4) | Nur mit menschlicher Freigabe | Nie autonom (GF 2B 1.3) |
|---|---|---|
| Daten zusammentragen | alles, was das Haus verlässt **und** eine fachliche Aussage enthält | fachliche Bewertung, Einstufung, AVV-Schlüssel in Grenzfällen, Handlungsempfehlung |
| Laborwerte übernehmen + Plausibilität prüfen | alles mit Geld | Unterschriften und **Signaturen im eANV** |
| Entwürfe für Berichte und Angebote | jede Behördenkommunikation | Freigaben auf der Baustelle (z. B. nach Asbestsanierung) |
| Fristen überwachen (Analysen 1 Jahr) | schreibender Zugriff auf Systeme (CFO 2B 1.3a) | Preise, Angebote, Vergabeempfehlungen, Verträge |
| Erinnerungen, Ablage | | kritische Kundengespräche, Reklamationen, Schlüsselkunden |
| Abgleiche, Grenzwertvergleich, Vollständigkeit, Mengenbilanz | | Beurteilung der Repräsentativität der Probenahme (BL 2B 1.4) |

**Grundsatz:** „Da steht am Ende ein Mensch mit seinem Namen drunter – und der haftet.“ (GF 1A 1.2)

## 2. Daten & Systeme
- **Integration statt Insel:** läuft mit bauAV, mobiplan, Office 365 (GF 1A 1.3). Ergebnis in der **eigenen Word-Vorlage** (BL 1A 1.5).
- **DATEV tabu**, nur Exporte (CFO 2B 1.3a). **Keine Eingriffe in bauAV oder DATEV während des Piloten** (GF 2B 1.4a).
- **Datenschutz:** AV-Vertrag, **Server in der EU**, keine Nutzung zum Modelltraining (CFO 2B 1.3b). Vertretbar auch gegenüber öffentlichen AG (GF 1A 1.3). Verträge öffentlicher AG zur Drittverarbeitung prüfen (GF 2B 1.4b) → Antwort siehe „Zustimmung der Auftraggeber“ unten (CFO 1B 3.3).
  - **Präzisiert (02.12.2026, GF 1B 3.4a):** Alle drei sind Pflicht: **AVV + Verarbeitung und Speicherung in der EU + kein Training mit unseren Eingaben**. „Fehlt eins davon, ist das Thema durch.“
  - Herkunftsland des Anbieters ist **zweitrangig**. Mit Microsoft arbeitet Schadinsky auch (GF 1B 3.4a).
  - Das „Gratis-Tool mit Servern irgendwo auf der Welt“ meinte **private Konten ohne Vertrag** (GF 1B 3.4a).
  - **PoC mit erfundenen Daten:** Anbieter egal (GF 1B 3.4b).
  - **Pilot mit echten Daten und Verarbeitung in den USA: nein**, auch nicht nach Entfernen von Kunde, Adresse und Personen. Gründe: 60 % des Umsatzes kommen von der öffentlichen Hand. Anonymisieren ist schwer, denn Fotos, Grundrisse und Raumbezeichnungen verraten ein Gebäude (GF 1B 3.4b).
  - Lieber eine EU-Lösung, die etwas weniger kann: „Lieber 80 % Leistung mit ruhigem Gewissen als 100 % mit Bauchschmerzen.“ (GF 1B 3.4b)
- **Zustimmung der Auftraggeber (CFO 1B 3.3):**
  - Kein Rahmenvertrag verbietet Cloud-Dienste ausdrücklich. Ein ausdrückliches „nur EU“ steht auch nicht drin, mit einer Ausnahme (s. u.).
  - Entscheidend ist der **Zustimmungsvorbehalt**: Weitergabe an Dritte nur mit vorheriger schriftlicher Zustimmung des Auftraggebers. Lesart der CFO: Ein Cloud-Dienst, der Projektdaten verarbeitet, ist ein **Dritter**.
  - Mit Servern in der EU ist die Zustimmung nötig und nach CFO erreichbar. Außerhalb der EU wäre sie auch nötig, man bekäme sie nach Einschätzung der CFO aber nicht.
  - Ausnahme: Die **größte Wohnungsbaugesellschaft** hat eine Datenschutzanlage. Personenbezogene Daten nur in EU/EWR, Unterauftragsverarbeiter nur nach vorheriger Zustimmung.
  - Weitere typische Klauseln: Vertraulichkeit, Rückgabe oder Löschung nach Vertragsende (gilt darüber hinaus), AVV für personenbezogene Daten wie Mieternamen.
  - **Zustimmungen vor dem Pilot einholen.** Für den PoC ohne echte Daten spielt das keine Rolle.
- **Pilotdaten:** echt, aber anonymisiert. **Bundesobjekte komplett raus** (BL 2B 1.5). Ergänzung: Anonymisierte Pilotdaten nur bei Verarbeitung in der EU, nicht in den USA (GF 1B 3.4b).
- **Kein eigener IT-Mitarbeiter nötig** (GF 1A 1.3). Bestätigt: „Einen eigenen IT-Mann wird es nicht geben.“ (GF 1B 3.2a)
- **IT-Rahmen heute (CFO 1B 3.2a–e):**
  - **Ablage:** Projektordner mit fertigen Gutachten und Altgutachten auf dem **Dateiserver** im Büro, ältere Jahrgänge teils nur als Scan. Word-Vorlagen, Textbausteine und Grenzwerttabelle seit 2024 in einer **SharePoint**-Bibliothek, per OneDrive synchronisiert. Lokale Kopien der Textbausteine gibt es auf einzelnen Rechnern. **Verbindlich ist die Fassung in SharePoint** (CFO 1B 3.2a).
  - **Paket:** Microsoft 365 Business Standard, **18 Lizenzen**, über ein IT-Systemhaus (Microsoft-Partner), monatlich abgerechnet, rund **3.500 €/Jahr** (CFO 1B 3.2c, 3.2d).
  - **Anmeldung:** kein bedingter Zugriff (Conditional Access), das Paket gibt es nicht her. Zweiter Faktor über die Microsoft-Sicherheitsstandards, alle Konten mit Authenticator-App (CFO 1B 3.2b).
  - **Power Automate:** Grundversion enthalten, nur Standard-Konnektoren, **wird nicht genutzt**. Nichts zusätzlich gekauft (CFO 1B 3.2c).
  - **Kein Copilot, kein Azure-Abonnement, keine Entwicklungsumgebung** (CFO 1B 3.2e).
  - Braucht die Lösung ein größeres Paket oder Azure, **gehört das in die Kostenrechnung** (CFO 1B 3.2e).

## 3. Qualität & Bedienung (BL 1A 1.5)
- Jeder Wert mit Quelle verknüpft
- Ampel für Sicherheit
- **Prüfen deutlich schneller als Schreiben**
- Lernen aus Korrekturen
- **Fehlerquote darf nicht steigen**, Haftungsrisiko darf nicht steigen (CFO 2B 1.5, GF 1B 1.5b)
- **Haftung (GF 1B 3.1b):** Der GF hält Fehler in KI-gestützten Berichten für gedeckt („Wir haften, nicht die Software“, jeder Bericht wird von einem Ingenieur geprüft und unterschrieben). Ob der Einsatz dem Versicherer angezeigt werden muss, klärt die CFO **vor dem Pilot schriftlich** beim Versicherer. „Ohne diese Antwort starten wir nicht.“
- Zuverlässigkeit ist **K.-o.-Kriterium** (GF 1A 1.4)

## 4. Budget
| Posten | Grenze | Quelle |
|---|---|---|
| Pilot extern (Beratung, Einrichtung, Lizenzen) | **≤ 10.000 €**, Obergrenze, nicht Startwert | CFO 1A 1.1, GF 1B 1.6a |
| davon Prüfung Datenschutzberater | **600–900 €** (extern, ~150 €/h, 4–6 h), kommt aus den 10.000 €, nicht obendrauf | GF 1B 3.5 |
| Pilot intern | ≤ 1 Tag/Woche je Beteiligtem (≈ 12 T€ bei 6 Monaten) | CFO 1A 1.1, GF 2B 1.4a |
| Pilot intern (Rechnung CFO) | **200 Stunden ≈ gut 12.000 €**, je zur Hälfte Blanco und PL; Blanco intern ~65 €/h (Verrechnung 95 €), PL 60 €/h | CFO 1B 3.4d |
| Dauerbetrieb gesamt | **20–30 T€/Jahr** | CFO 2B 1.4 |
| davon Lizenzen/API | ≤ 12 T€ (**≤ 1.000 €/Monat**, festes Kostendach) | CFO 1C 1.1 |
| davon externe Betreuung | ≤ 3 T€ | CFO 2B 1.4 |
| davon interne Kontrolle | ~5 T€ (5 % eines PL); präzisiert: zusätzliche QS des Systems, gut 80 h, s. Abschnitt 5 | CFO 2B 1.4, CFO 1B 3.4c |
| davon Schulung/Weiterentwicklung | ≤ 5 T€ | CFO 2B 1.4 |
| Vertrag | monatlich kündbar, keine Vorauszahlung | CFO 2B 1.5 |

## 5. Wirtschaftlichkeit: Go-Kriterien Dauerbetrieb (CFO 2B 1.5)
- [ ] **≥ 30 % weniger Bearbeitungszeit** im Pilotprozess, an echten Vorgängen
- [ ] Hochgerechnet **≥ 400 freigesetzte PL-Stunden/Jahr**
- [ ] Keine höhere Fehlerquote, keine zusätzlichen Haftungsrisiken
- [ ] **Amortisation ≤ 12 Monate** (Ziel), max. 18
- [ ] Laufende Kosten **ab Monat 1** durch Nutzen gedeckt
- [ ] Baseline an **20–30 Vorgängen** gemessen, inklusive Prüfzeit (CFO 1A 1.4)
- [ ] Freigesetzte Stunden landen nachweislich in **zusätzlichen Aufträgen** (Kapazitätssicht)

**Rechenregeln der CFO (Runde 3):**
- **Payback zählt ab Start des Dauerbetriebs**, nicht ab Pilotstart. Der Pilot ist Teil der Einführung, sein Nutzen wird nicht angerechnet (CFO 1B 3.4a).
- **Gerechnet wird netto:** Nutzen minus laufende Kosten (Lizenzen, externe Betreuung, interne Kontrolle, Pflege) (CFO 1B 3.4b).
- **Nutzen** = verkaufte PL-Stunden × 90 € Verrechnungssatz × 80 % Deckungsbeitrag ≈ **72 € je verkaufter Stunde** (CFO 1B 3.4b).
- **Nur 60–70 % der freigesetzten Stunden** werden realistisch verkauft (CFO 1B 3.4b).
- Der Netto-Nutzen muss die rund **22.000 € Einführung** in 12 Monaten zurückbringen, **spätestens in 18** (CFO 1B 3.4b).
- **5 % interne Kontrolle = zusätzliche Qualitätssicherung des Systems**, nicht die Prüfung jedes Entwurfs: Stichproben, bei denen Blanco Entwürfe vollständig gegen die Quellen prüft, Auswertung von Rückmeldungen und Fehlerliste, Freigabe von Regeländerungen. 5 % von 1.650 h = gut 80 h ≈ 5.000 € (CFO 1B 3.4c).
- Die **Prüfung jedes Entwurfs durch den PL zählt in die Bearbeitungszeit** je Bericht. Sie mindert dort die Ersparnis und gehört in die Nachher-Messung (CFO 1B 3.4c).
- Interne Sätze: Blanco ~65 €/h (Verrechnungssatz 95 €); 200 interne Pilotstunden ≈ gut 12.000 € (CFO 1B 3.4d).

**Erfolgsmessung „Stunden landen in Aufträgen“ (CFO 1B 3.5b):** am Ergebnis, nicht an der Zeit. Monatlich, Vergleich mit dem Vorjahr:
- **Fakturierbare Auslastung der PL:** heute rund **73 %, Ziel 80 %** (Hauptgröße)
- Zahl der **Absagen und Abwehrangebote** (Liste wird mit dem Pilot neu eingeführt, gibt es bisher nicht)
- Angenommene **B2B-Aufträge** und deren Umsatz
- **Vorlauf bis Projektstart** (heute oft „frühestens in sechs Wochen“)

Kürzere Startzeiten und weniger Abwehrangebote zählen nur, wenn daraus Aufträge werden. Ein dreimonatiger Pilot zeigt die **Stunden je Bericht**. Ob die Stunden in Aufträgen landen, zeigt sich erst nach **6–12 Monaten Dauerbetrieb** (CFO 1B 3.5b).

## 6. Pilot-Rahmen (GF 2B 1.4a, CFO 2B 1.5)
- **Ein** Anwendungsfall, kleines Team (Blanco + 1–2)
- Laufzeit: **GF ≤ 3 Monate vs. CFO 6 Monate** → [[Widersprüche & Datenlücken]]
  - Hinweis (02.12.2026): Die CFO spricht in CFO 1B 3.5b von „ein dreimonatiger Pilot“. Ob sie damit die 6 Monate aufgibt, sagt sie nicht ausdrücklich. Widerspruch daher noch nicht als aufgelöst markiert.
- **Parallelbetrieb:** nichts geht ungeprüft an Kunden oder Behörden
- Erfolgs- und Abbruchkriterien **vorher schriftlich**
  - **Abbruchkriterien (GF 1B 3.1a)**, abgebrochen wird, wenn
    - ein falscher Wert oder eine falsche Probenzuordnung **unmarkiert bis in die Freigabeprüfung** durchrutscht und das mehr als ein einmaliger Ausrutscher ist (erster Fall: gelbe Karte mit Fehleranalyse, zweiter Fall: Ende),
    - der Agent einen **Grenzwert oder eine Quelle erfindet** oder mit einer **veralteten Grenzwerttabelle** arbeitet,
    - das **Prüfen eines Entwurfs nach sechs Wochen** Eingewöhnung immer noch länger dauert als das Selberschreiben,
    - die **Korrekturschleifen bei Blanco mehr werden** statt weniger,
    - es einen **Datenschutzvorfall** gibt,
    - die **10.000 € extern nicht reichen**,
    - die **PL das Werkzeug nach der Eingewöhnung nicht anfassen**.
  - Wird vor dem Start aufgeschrieben und von **Blanco, CFO und GF unterschrieben** (GF 1B 3.1a).
- Datenschutz geklärt, bevor echte Daten fließen
  - **Datenschutzberater (GF 1B 3.5):** extern, Jahrespauschale für das Laufende, diese Prüfung kommt extra. Er prüft AVV, Unterauftragnehmer, technische und organisatorische Maßnahmen und Löschkonzept. Reine Arbeit 4–6 h, ~150 €/h = **600–900 €**, aus den max. 10.000 € extern. Antwort nach **2–3 Wochen**, bei unvollständigen Unterlagen des Anbieters **doppelt so lange**. **Drei Wochen vor dem Pilotbetrieb einplanen**, im ersten Monat parallel zur Baseline. Für den **PoC mit eigenen Beispieldaten nicht nötig**.
  - **Zustimmung der Auftraggeber** vor dem Pilot einholen (CFO 1B 3.3), s. Abschnitt 2.
  - **Schriftliche Antwort des Versicherers** vor dem Pilot (GF 1B 3.1b), s. Abschnitt 3.
- Nur **ein internes Projekt zur Zeit** (GF 1B 1.6a)
- Stufenweise mit Entscheidung nach jeder Stufe (GF 2B 1.5)

## 7. Zustimmung zur Einführung (GF 2B 1.4b)
GF (entscheidet) · CFO (Budget, Verträge, Datenschutz) · Blanco (fachliche Freigabe) · externer Datenschutzberater · die PL (Akzeptanz: „wenn die Leute nicht mitziehen, ist das Ding tot“)

## 8. Verantwortung im Dauerbetrieb (GF 1B 3.2a/b)
- **Fachlich: Blanco.** Er pflegt schon heute Grenzwerttabelle, Vorlagen und Textbausteine, also auch die Regeln des Agenten. Er gibt jede Änderung frei, bevor sie gilt, und sammelt die Rückmeldungen der PL. GF rechnet mit **3–4 h/Monat**, fest eingeplant (GF 1B 3.2a).
- **Kaufmännisch und administrativ: CFO** (Vertrag, Kosten, Benutzer und Rechte) (GF 1B 3.2a).
- **Technik, Updates, Störungen: beim Anbieter.** Kein eigener IT-Mitarbeiter (GF 1B 3.2a).
- **Vertretung, wenn Blanco ausfällt (GF 1B 3.2b):**
  - Dringende Änderungen (z. B. geänderter Grenzwert) geben ein **benannter erfahrener PL und der GF gemeinsam** frei (vier Augen). Vertreter wird vor dem Pilot benannt; der GF denkt an den Kollegen, der seit fast 20 Jahren das Abfallmanagement macht.
  - Alles, was nicht eilt, **wartet**, bis Blanco zurück ist.
  - Der Agent arbeitet so lange mit dem **letzten freigegebenen Stand** weiter und **schreibt diesen Stand in jeden Entwurf**.
- Blanco sieht das genauso: Ein Agent, der immer nur die freigegebene Grenzwerttabelle nimmt und deren Stand in den Bericht schreibt, würde das Problem veralteter lokaler Kopien „einfach abschalten“ (BL 1B 3.5b).

## 9. KI-Regel und allgemeines Werkzeug (GF 1B 3.3a/b)
- **Heute:** keine schriftliche Regel, nur mündlich: keine Namen, keine Adressen, keine Befunde zu einem konkreten Objekt in ChatGPT und Co. Ob sich jeder daran hält, bezweifelt der GF selbst (GF 1B 3.3a).
- **Geplant (GF 1B 3.3b):** Eine offizielle Lösung soll die inoffizielle Nutzung ablösen. Verbieten bringt nichts.
  - **Eine Seite KI-Regel**: was rein darf, was nicht, wer verantwortlich ist. Kommt bald, unabhängig vom Agenten. Entwurf CFO, Blick vom Datenschutzberater.
  - **Ein offizielles Werkzeug für das Allgemeine** (E-Mails, Formulierungen, Zusammenfassungen von Vorschriften), mit Firmenanmeldung und ohne Training mit Firmendaten. Welches, soll unsere Empfehlung sagen.
  - **Für die Berichte der Agent**, wenn der Pilot überzeugt.
- **Getrennt halten:** „Das sind zwei verschiedene Dinge.“ Der Agent schreibt keine E-Mail an einen Architekten, ein Chat-Werkzeug keinen sauberen Standardbericht (GF 1B 3.3b).

> [!tip] Konsequenz für die Architektur
> Die Vorgaben ergeben fast zwangsläufig ein **Eskalationsmodell mit Freigabe am Ausgang**: Der Agent arbeitet intern autonom, alles Externe geht über einen Menschen. Laut Stanford-Playbook schneiden Eskalationsmodelle deutlich besser ab als Freigabemodelle (71 % vs. 30 % Median-Produktivitätsgewinn), **aber** dort prüft der Mensch nur Ausnahmen. Bei Schadinsky muss jeder Bericht freigegeben werden. → [[Enterprise AI Playbook (Stanford 2026)]]
