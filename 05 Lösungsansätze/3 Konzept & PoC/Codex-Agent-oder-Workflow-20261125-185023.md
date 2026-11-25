**Urteil: 🟡 Kritisch. K1 ist derzeit als Workflow-PoC begründbar. Als Agent-Szenario ist es noch nicht ausreichend belegt. EB3 bietet die stärkere Agent-Hypothese, aber ebenfalls keinen gesicherten Agentenbedarf.**

Alle Interviewbelege wurden im Volltext geprüft. Die folgenden Typzuordnungen sind meine technische Bewertung. Werkzeug- und Abbruchregeln sind **Vorschläge**, keine belegte Betriebspraxis.

**EB1: Bericht erstellen und prüfen — Stufe 1b**

| Teilschritt | Typ | Steht der Weg vorher fest? Beleg |
|---|---|---|
| mobiplan-Daten und Laborwerte übernehmen | Workflow | Ja: Daten lesen und in feste Berichtsfelder übertragen. Unterschiedliche PDF-Layouts ändern zunächst das Eingabeformat. Zwei Labore könnten Excel/CSV liefern. **BL 1A 1.3** |
| Proben, Räume, Einheiten, Grenzwerte und Vollständigkeit abgleichen | Workflow | Ja: Quellen und Prüfkriterien sind benannt. Unsicherheit kann zur menschlichen Prüfung führen. **BL 1A 1.2; BL 2B 1.4** |
| Passende Textbausteine und Altgutachten finden | RAG | Für gezieltes Suchen und belegtes Wiedergeben steht der Weg fest. Vorlagen, Textbausteine und durchsuchbare Altgutachten existieren. **BL 1B 1.2** |
| Berichtsentwurf in Word zusammensetzen | Workflow | Ja: Standardberichte haben gleiche Gliederung und wiederkehrende Bausteine. Variable Inhalte begründen keine eigene Schrittwahl. **BL 1A 1.1; BL 1A 1.5** |
| Widersprüche oder fehlende Unterlagen intern aufklären | Agent, bedingt | Offen nur, wenn Zwischenergebnisse bestimmen, welche Quelle als Nächstes untersucht wird. Widersprüchliche Parallelproben und fehlende Pläne sind als Testfälle genannt. Ein solcher interner Suchprozess ist damit noch nicht belegt. **BL 2B 1.5** |
| Bewertung, Handlungsempfehlung, Freigabe | ohne KI als Entscheider | Fachliche Abwägung bleibt menschlich. Ihre Offenheit begründet keinen zulässigen autonomen Agentenschritt. **BL 2B 1.4; GF 2B 1.3** |

**Möglicher Agent-Anteil:** Eine Parallelprobe widerspricht dem Befund. Der Agent untersucht zunächst Probenzuordnung und Notizen. Erst danach entscheidet er, ob er Pläne oder Altgutachten durchsucht. Er liefert belegte Befunde und einen Rückfrageentwurf. **Annahme:** Diese Untersuchung ist anhand vorhandener Unterlagen möglich und spart PL-Zeit.

Werkzeuge: Dokumentensuche, mobiplan-Export, PDF-Leser und strukturierter Probenvergleich. Vorschlag zum Abbruch: nach spätestens sechs Werkzeugzyklen, früher bei fehlendem Erkenntnisfortschritt oder notwendiger fachlicher Entscheidung. Übergabe an PL beziehungsweise Prüfer. Laborrückfragen benötigen menschliche Freigabe. **GF 1A 1.2**

**Beleggrenze:** Die Optionen Nachanalyse, ungünstigster Wert oder Materialtrennung stehen im Fragenblock zu Entsorgungsnachweisen. Ihre Übertragung auf Berichtsklärfälle ist eine **Annahme**. Materialtrennung gehört zudem zur weiteren Behandlung, nicht zur Berichtsdatenklärung. **BL 2B 1.1–1.3**

**Fehlende Zahl:** Anteil der Berichte mit *intern recherchierbaren* Klärfällen und zusätzliche Nettoersparnis gegenüber „Workflow markiert rot, Mensch klärt“. Die bloße Zahl widersprüchlicher Fälle reicht nicht.

**Typurteil: Workflow mit Agent-Baustein als unbewiesene Hypothese.** Ohne diesen Nachweis: kein Agent.

**EB2: Vorschriften- und Wissensrecherche — Stufe 1a**

| Teilschritt | Typ | Steht der Weg vorher fest? Beleg |
|---|---|---|
| Wissen erfassen, Quellenstände und Zuständigkeiten pflegen | ohne KI als Grundlage | Das ist zunächst eine organisatorische Aufgabe. Ein Wiki fehlt; Grenzwerttabellen pflegt Blanco. **BL 1B 1.7b; BL 1A 1.3** |
| Vorschrift oder vergleichbaren Altfall suchen | RAG | Ja: Frage aufnehmen, freigegebene Quellen durchsuchen, Fundstellen liefern. Genau Recherche mit Quellenangabe ist gewünscht. **GF 2B 1.5** |
| Fundstellen zusammenfassen und beantworten | RAG | Ja: belegte Antwort auf eine Frage. Fachwissen wird heute unter anderem in Regelwerken und Altgutachten gesucht. **BL 1B 1.7b** |
| Mehrstufige Recherche bei widersprüchlichen Quellen | Agent, bedingt | Offen wäre die selbstständige Wahl weiterer Quellen anhand neuer Befunde. Rechercheanlässe sind belegt, etwa andere Vollzugspraxis und Verbundmaterialien. Der notwendige autonome Suchverlauf ist nicht beschrieben. **BL 2B 1.2** |
| Geltung im Einzelfall fachlich beurteilen | ohne KI als Entscheider | Menschliche Bewertung. Ein schwieriges Rechts- oder Fachproblem ist allein kein Agentenbeleg. **GF 2B 1.3** |

**Möglicher Agent-Anteil:** Erkennbar an einer Frage, die mit einer einfachen Fundstellensuche nicht beantwortbar ist. Der Agent müsste Suchfragen und Quellenwahl aufgrund der Funde ändern. **Annahme:** Solche Fälle kommen häufig vor und lassen sich ohne fachliche Entscheidung sinnvoll vorbearbeiten.

Werkzeuge: Suche in freigegebenen Regelwerken, Versionsmetadaten und Altakten; Dokumentenvergleich. Vorschlag: höchstens sechs Suchzyklen. Übergabe bei ungeklärter Aktualität, widersprüchlicher Geltung oder fehlender belastbarer Quelle.

**Fehlende Zahl:** Häufigkeit solcher Mehrschrittrecherchen und ihr Zeitanteil gegenüber einfachen Wissensfragen. Zehn tägliche Rückfragen an Blanco messen diesen Anteil nicht. **BL 1B 1.7b**

**Typurteil: kein Agent.** Für den belegten Bedarf trägt zunächst RAG.

**EB3: Entsorgeranfragen und Angebotsvergleich**

| Teilschritt | Typ | Steht der Weg vorher fest? Beleg |
|---|---|---|
| Anfrage aus Abfallschlüssel, Menge und Analysen vorbereiten | Workflow | Ja: wiederkehrender Inhalt. **BL 1B 1.3** |
| Bekannte Entsorger gezielt anfragen | Workflow | Ja, sofern Empfängerliste und Auswahlregeln vorgegeben sind. Gezielte Anfragen an bekannte Entsorger sind belegt. **BL 1B 1.3** |
| Antworten erfassen, Fristen verfolgen, nachfassen | Workflow | Ja: Eingang, Status und Erinnerung sind fest beschreibbar. Absagen und Schweigen machen den Ablauf noch nicht offen. **BL 1B 1.3** |
| Angebotsdaten extrahieren und Preisspiegel füllen | Workflow | Ja: festgelegte Vergleichsfelder. Unterschiedlich aufgebaute Scans begründen Extraktionsaufwand. **BL 1A 1.3; BL 1B 1.3** |
| Nach Absagen oder Zusatzanforderungen Suchstrategie ändern | Agent, bedingt | Offen, falls neue Befunde eine neue Anlagenrecherche oder andere Informationsbeschaffung verlangen. Absagen und nachträglich verlangte Parameter sind belegt. Die eigenständige Erweiterung der Anbietersuche ist abgeleitet. **BL 1B 1.3; BL 2B 1.1** |
| Entsorgungsweg, Vergabeempfehlung und Vergabe entscheiden | ohne KI als Entscheider | Abwägung bleibt menschlich; der Bauherr vergibt. **GF 2B 1.3; BL 1B 1.3** |

**Möglicher Agent-Anteil:** Weniger als drei vergleichbare Angebote, neue Annahmebedingungen oder ein zurückgezogenes Angebot. Der Agent prüft den konkreten Engpass und wählt daraufhin weitere Recherche oder Rückfragen. Ein festes Schema „nächsten Anbieter anschreiben“ bleibt Workflow.

Werkzeuge: Projektpostfach lesend, Angebotsparser, Anlagendokumente, Kandidatensuche und Vergleichstabelle. **Annahme:** Ausreichend aktuelle Anlagendaten sind zugänglich. Vorschlag: höchstens sechs Bearbeitungszyklen. Bei fehlenden geeigneten Kandidaten, ausbleibendem Fortschritt oder notwendiger Einstufung Übergabe. Versand und finanzielle Festlegung brauchen Freigabe. **GF 1A 1.2; GF 2B 1.3**

**Fehlende Zahl:** Anteil der Fraktionen, bei denen tatsächlich die Suchstrategie wechselt. Zusätzlich: Zeitersparnis dieser Fälle einschließlich Freigaben. Die Absagequote allein beantwortet das nicht.

**Typurteil: Workflow mit Agent-Baustein.** Der Baustein ist plausibler als bei EB1, seine Wirtschaftlichkeit bleibt offen.

**K1 gegenüber EB3**

K1 trägt vor dem Dozenten erst dann als Agent-Szenario, wenn der PoC die **adaptive interne Klärung** ausdrücklich prüft. Standardberichte allein demonstrieren überwiegend feste Regelarbeit. Blanco schätzt deren Anteil auf etwa 70 %. **BL 1A 1.2**

EB3 trägt den Agent-Fall derzeit besser. Belegt sind Rückläufe, Absagen und zusätzliche Anlagenanforderungen. Aber die stärkeren SBB-Fälle aus S14 dürfen EB3 nicht zugerechnet werden: EB3 umfasst Entsorgeranfragen und Angebotsvergleich. Stufe 2 des Konzepts ist breiter.

**Stärkste Gegenposition:** K1 hat den größeren priorisierten Kapazitätshebel und passende Testdaten einschließlich Widersprüchen. Eine interne adaptive Recherche kann agentisch sein, obwohl der Mensch entscheidet. **GF 2B 1.1; BL 2B 1.5** Das ist überzeugend als Prüfauftrag. Es beweist noch nicht, dass dieser Baustein gebraucht wird.

Mein Vorschlag: dieselben Klärfälle mit **Workflow plus menschlicher Klärung** und **Workflow plus Agent** vergleichen. Messen: Gesamtzeit, Fehler und Prüfaufwand. Die CFO verlangt ohnehin echte Vorgänge und Prüfzeit einschließlich Korrekturen. **CFO 1A 1.4** Die 30-%- und 400-Stunden-Kriterien gelten dem Gesamtprozess. Sie belegen keinen Zusatznutzen des Agenten. **CFO 2B 1.5**