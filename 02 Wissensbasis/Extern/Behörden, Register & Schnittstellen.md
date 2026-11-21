---
typ: branche
tags: [sbb, senmvku, efbv, eanv, schnittstelle, register, amtlich]
quelle: "Webseiten SBB, SenMVKU, BMUKN, GADSYS, abgerufen am 2026-11-21"
quelldateien:
  - "https://www.sbb-mbh.de/de/die-sbb/zustaendigkeit-der-sbb/"
  - "https://www.berlin.de/sen/uvk/umwelt/kreislaufwirtschaft/abfallbehoerde/"
  - "https://www.bundesumweltministerium.de/download/datenschnittstelle-zur-nachweisverordnung"
  - "https://gadsys.de/entsorgungsfachbetriebeverordnung/fachbetrieberegister-entsorgungsfachbetriebe"
stand: 2026-11-21
---

# Behörden, Register & Schnittstellen

Vier amtliche bzw. behördennahe Webseiten, abgerufen am **21.11.2026**. Webseiten ändern sich. Vor dem Zitieren in der Abgabe den Stand erneut prüfen.

## 1. SBB – Sonderabfallgesellschaft Brandenburg/Berlin mbH
Quelle: sbb-mbh.de, Seite „Zuständigkeit der SBB“ (ohne Datum)
- **Sitz:** Potsdam. Zuständig für **Berlin und Brandenburg**.
- **Rechtsgrundlage laut Seite:** Brandenburgisches Abfall- und Bodenschutzgesetz, Kreislaufwirtschafts- und Abfallgesetz Berlin, Sonderabfallentsorgungsverordnungen beider Länder. Dass die SBB als **Beliehene** hoheitlich handelt, steht nicht auf dieser Seite, sondern im Merkblatt 2 der SenMVKU (S. 2).
- **Kernaufgabe:** gefährliche Abfälle über Entsorgungsnachweis- und Begleitscheinverfahren steuern und geeigneten Anlagen **zuweisen**. Ordnungsgemäße Entsorgung prüfen.
- **Übertragene Aufgaben:** Vergabe von Erzeuger-, Beförderer-, Entsorger- und Dienstleisternummern inkl. Registrierung bei der ZKS-Abfall. Beförderungs- und Maklererlaubnisse, Anzeigen nach § 53 KrWG. Grenzüberschreitende Verbringung.
- **Beratung:** zuweisungsfähige Anlagen, Andienung und Zuweisung, Entsorgungsnachweisverfahren, Abgrenzung Beseitigung / Verwertung.
- **Fachaufsicht:** in Berlin die SenMVKU, in Brandenburg das MLUK.
- Laut Merkblatt 2 (S. 2) prüft die SBB bei der Zuweisung auch die **Hochwertigkeit** des Entsorgungswegs und die **Nahräumigkeit** (Vorrang des Entsorgungsraums Brandenburg-Berlin).

## 2. Berliner Abfallbehörde (SenMVKU)
Quelle: berlin.de, Seite „Abfallbehörde“ (ohne Datum)
- Träger: Senatsverwaltung für Mobilität, Verkehr, Klimaschutz und Umwelt. Für Bauabfälle ist das **Referat I B 2** zuständig, Postfach `bauabfall@senmvku.berlin.de` (beides aus Merkblatt 2, S. 7, nicht von der Webseite).
- Aufgaben: Kreislaufwirtschaft fördern, Stoffströme überwachen und kontrollieren, Hinweise für Erzeuger, Besitzer und Entsorger.
- Für Bau- und Abbruchabfälle ist der **Bauherr bzw. Abfallerzeuger** verantwortlich.
- Themenbereiche der Seite: u. a. Rechtsvorschriften und Merkblätter, Bauabfallüberwachung, Ersatzbaustoffverordnung, Gewerbeabfallverordnung, **Nachweisverfahren**, Entsorgungsfachbetriebe.
- Die Merkblätter zu Bauabfällen liegen unter `www.berlin.de/bauabfall` (laut Merkblatt 2 und 4).

> [!warning] Lesegrenze
> Die Seite war sehr lang. Der Fließtext konnte nur zusammengefasst gelesen werden. Einzeltitel der Merkblätter und Formulare sind von dieser Seite nicht belegt.

## 3. BMU-Datenschnittstelle zur Nachweisverordnung
Quelle: bundesumweltministerium.de (Ministerium heißt jetzt BMUKN), aktualisiert am **23.03.2026**
- Gegenstand: standardisierte Datenschnittstellen nach **§ 18 Abs. 1 i. V. m. Anlage 3 NachwV** für die elektronische Nachweisführung.
- **Format: XML** mit XML-Schema-Dateien (XSD).
- Aktuelle Fassung: **Schnittstelle V1.04**, Dokumentation von 2025 (PDF, ca. 5 MB). Das ZIP-Archiv mit den Schemas trägt den Namen `…DiWaSS_V2026_12`. Den Unterschied zwischen beiden Versionsangaben erklärt die Seite nicht.
- Änderungen:
  - ab **01.11.2022** Zeichenvorrat nach DIN 91379
  - ab **01.07.2024** LAGA-Materialliste (Codes 51–64) zusätzlich zu den AVV-Schlüsseln bei Registern nach § 24 Abs. 8 NachwV, Pflicht ab 01.01.2025
  - ab **01.03.2026** neue Dokumenttypen für die Registrierung im EU-System **DiWaSS** (VO (EU) 2024/1157)
- Wer die Schnittstelle nutzen muss, sagt die Seite nicht ausdrücklich. Merkblatt 2 (S. 3) nennt sie als Grundlage des elektronischen Verfahrens.

> [!note] Relevanz für das technische Konzept [Deutung]
> Alle Nachweisdokumente (EN, BGS, ÜS, Register) folgen einem **offenen, dokumentierten XML-Schema**. Ein Agent kann also strukturierte Entwürfe erzeugen oder vorhandene Dokumente prüfen, ohne selbst zu signieren oder zu versenden. Ob Schadinskys eANV-Software (ZEDAL) einen XML-Import anbietet, ist **offen** → Frage für die nächste Iteration.

## 4. Fachbetrieberegister Entsorgungsfachbetriebe (GADSYS)
Quelle: gadsys.de (ohne Datum)
- **GADSYS** = Gemeinsame Abfall-DV-Systeme, eine Arbeitsgruppe der Länder.
- Die Länder führen damit das **bundesweite Register aller zertifizierten Entsorgungsfachbetriebe** nach **§ 28 EfbV**.
- Daten kommen laufend aus Zertifikaten und Meldungen der Überwachungsorganisationen und Entsorgergemeinschaften (elektronisches Verfahren eEFBV).
- Öffentlich durchsuchbar unter `fachbetrieberegister.gadsys.de`. Welche Felder (Abfallschlüssel, Tätigkeiten, Gültigkeit) abrufbar sind und ob es eine API gibt, steht auf der Seite **nicht**.

> [!note] Relevanz [Deutung]
> Ob ein Entsorger Entsorgungsfachbetrieb ist, entscheidet über das **privilegierte Verfahren** (Merkblatt 2, S. 4). Das Register wäre damit eine Datenquelle für die Entsorgersuche (BL 1B 1.3: rund 50 % Absagen bei gefährlichem Abfall). Vor einer Nutzung als Agenten-Werkzeug prüfen: Felder, Aktualität, Nutzungsbedingungen.

Siehe auch: [[Berliner Vorgaben Bauabfall (Merkblätter 2 & 4)]], [[Business Network & Akteure]], [[Nachweisverfahren – 3 Szenarien]], [[IT-Systeme & Daten]]
