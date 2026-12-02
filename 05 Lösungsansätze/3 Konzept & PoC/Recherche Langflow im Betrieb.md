---
typ: recherche
tags: [poc, dauerbetrieb, werkzeuge, langflow, hosting, sicherheit, dsgvo, kosten]
stand: 2026-11-28
bezug: "Auftragsschritt 4 (Eckpunkte Dauerbetrieb) und 3 (PoC); Oles Lösungsansatz Abschnitt 4.3, Zeile „Stack Betrieb“"
quelle: "Herstellerdokumentation Langflow 1.13.x, GitHub langflow-ai/langflow (Tag v1.13.4), CISA, NVD, Fachpresse; Abruf 28.11.2026"
---

# Recherche Langflow im Betrieb

Frage des Projektmanagers: Taugt Langflow, das für den PoC gesetzt ist, auch für den Dauerbetrieb bei der Schadinsky GmbH? Ausgangspunkt ist [[Tool-Screening Impuls 2]] (dort Q17: gehostete Variante bei DataStax eingestellt). Diese Notiz ergänzt das Screening und wiederholt es nicht.

**Lesehilfe**
- Stufe **A** = Beleg (amtlich, wissenschaftlich, Fachjournalismus). Stufe **B** = Interessenvertretung. Stufe **C** = Herstellerangabe. Stufe C belegt nur Preise und Merkmale, keinen Nutzen.
- Alle Abrufe am 28.11.2026. Geprüfte Version: Langflow 1.13.x, neueste Ausgabe 1.13.4 vom 24.11.2026 [Q2].
- `[Annahme]` = eigene Schlussfolgerung, nicht belegt. „Dokumentiert“ heißt nicht „getestet“. **Nichts davon wurde gebaut oder ausprobiert.**
- Vorgaben der Firma, gegen die geprüft wird: keine IT-Abteilung (GF 1A 1.4); AV-Vertrag, Server in der EU, kein Training (CFO 2B 1.3b, GF 2B 1.4a); Lizenzen höchstens 1.000 €/Monat mit festem Kostendach (CFO 1C 1.1); im Pilot monatlich kündbar ohne Vorauszahlung (CFO 2B 1.5).

## 1 Kurzantworten

| Nr. | Frage | Kurzantwort | Quelle |
|---|---|---|---|
| 1a | Betreuter Dienst vom Hersteller (IBM/DataStax)? | **unklar.** Der DataStax-Dienst ist seit 09.04.2026 entfernt. IBM nennt eine „Langflow Cloud“ und die Doku ein „hosted Langflow“, aber ohne öffentliche Anmeldung, Preis, Region oder AV-Vertrag | Q1, Q3, Q4, Q5, Q6 |
| 1b | Betreuter Dienst von Dritten? | **ja.** Mindestens drei Hoster in der EU. Einer nennt Preis in €, monatliche Kündigung und einen AV-Vertrag (49 €/Monat). Alles Stufe C, nichts geprüft | Q7, Q8, Q9 |
| 2a | Mindestaufwand im Selbst-Hosting | Docker, Datenbank auf einem Volume, fester Geheimschlüssel, Anmeldung mit Passwort, HTTPS davor, eigene Sicherung, Updates von Hand. Ein zweiter Prozess für Auslöser | Q10, Q11, Q12, Q13, Q14 |
| 2b | Desktop-Version für den Dauerbetrieb ohne angemeldeten Benutzer? | **nein.** Es gibt sie (Windows, macOS). Auslöser feuern aber nur, solange die App offen ist | Q12, Q15 |
| 3a | Postfach überwachen, Anhänge abholen | **teilweise.** Outlook-Auslöser eingebaut. Kein Baustein für Anhänge gefunden. Kein IMAP-Baustein | Q16 |
| 3b | Dateien aus Ordner oder SharePoint/OneDrive lesen | **ja, mit Lücke.** Eingebaut. Der SharePoint-Baustein liefert Binärdateien als Base64; der Weg zum Lesebaustein ist nicht dokumentiert | Q16, Q17 |
| 3c | Excel lesen | **ja, eingebaut** (.xlsx als Tabelle). Die Doku ist an dieser Stelle uneinheitlich | Q17, Q18 |
| 3d | Datei in einen Ordner schreiben | **teilweise.** Excel, CSV, JSON, Markdown, TXT: eingebaut. **PDF und Word: nein.** Nach OneDrive/SharePoint schreiben: kein Baustein | Q16, Q19 |
| 3e | Start ohne Benutzer | **ja** per Webhook und per Auslöser. Zeitplan: seit 1.13.0 im Programm, in der Doku nicht beschrieben | Q12, Q20, Q21, Q22 |
| 4a | PDF direkt an Claude (Dokument mit Seitenbildern) | **nein** im Standard. PDF-Anhänge werden zu Text gemacht. Nur Bilder gehen als Bild ans Modell | Q23, Q24, Q25 |
| 4b | Strukturierte Ausgabe (JSON nach Schema) | **ja, eingebaut.** Flaches Schema; verschachtelte Schemata laut Hersteller nur mit Nacharbeit | Q26 |
| 5a | Lizenz und Pflege | MIT. Gepflegt von IBM (über DataStax, 2025 übernommen). Sehr aktiv: vier Ausgaben im November 2026 | Q2, Q27, Q28 |
| 5b | Schwere Sicherheitslücken, behoben? | **ja, mehrere, in der aktuellen Version behoben.** Sechs Einträge in der US-Liste aktiv ausgenutzter Lücken, fünf davon mit Codeausführung aus der Ferne, vier seit Mai 2026 | Q29, Q30, Q31, Q32 |

## 2 Belege

### Frage 1: Betreuter Dienst

**Hersteller**
- DataStax hat „DataStax Langflow“ am 09.04.2026 aus Astra entfernt und verweist auf Langflow OSS [Q1]. Das bestätigt Q17 des Screenings.
- Die IBM-Produktseite führt vier Angebote: Langflow OSS, IBM Elite Support for Langflow, IBM Langflow Desktop, Integration mit watsonx Orchestrate. Eine Cloud-Ausgabe steht nicht in dieser Liste. Im Fließtext heißt es trotzdem, man könne Flows „in der Langflow Cloud oder in watsonx Orchestrate“ veröffentlichen. Preis, Region und Zugang fehlen; der einzige Weg ist „Kontakt“ [Q3].
- Die Startseite langflow.org wirbt mit einem kostenlosen Cloud-Konto. Einen Link zur Anmeldung habe ich auf der Seite nicht gefunden [Q4].
- Die Doku 1.13.x spricht an mehreren Stellen von „hosted Langflow“ als eigener Betriebsart neben „self-managed“ und „Desktop“ (Slack-Auslöser, Gmail-Auslöser) [Q5]. Wer es anbietet und wie man es bekommt, steht dort nicht.
- IBM Elite Support ist ein Abo für Unterstützung bei selbst betriebenem Langflow. Hosting ist nicht enthalten, ein Preis nicht genannt [Q6].
- Der Weg über watsonx Orchestrate stellt einen Flow als Werkzeug für einen Orchestrate-Agenten bereit. Er liefert laut Doku ausdrücklich keinen vollständigen Langflow-Server. Er braucht eine eigene Orchestrate-Instanz; Preis und Region stehen nicht auf der Seite [Q33].
- **Ergebnis: unklar.** Es gibt Hinweise auf einen IBM-Dienst, aber keinen Beleg, dass eine kleine Firma ihn heute buchen kann. Serverstandort, AV-Vertrag, Preis, Kündigung, Kostendach: nicht gefunden. Gesucht auf ibm.com/products/langflow (deutsch und englisch), langflow.org, docs.langflow.org (alle 235 Seiten der Version 1.13.x nach „hosted“, „cloud“, „SaaS“ durchsucht), docs.datastax.com.

**Dritte** (alles Stufe C, keine unabhängige Quelle zu Zuverlässigkeit oder Sicherheit dieser Anbieter gefunden)

| Anbieter | Sitz | Serverstandort | Preis | Zahlweise | AV-Vertrag | Quelle |
|---|---|---|---|---|---|---|
| Stellar Hosted (Hosst B.V.) | Groningen, NL | Amsterdam (Standard, Premium) | Standard 49 €/Monat, Premium 99 €/Monat, ohne MwSt. (Stand 28.11.2026) | monatlich, laut Seite jederzeit kündbar; 14 Tage Test ohne Zahlungsdaten | auf der Seite verlinkt, Inhalt nicht gelesen | Q7 |
| DINAO | Frankreich (Rechtsform nicht genannt) | Marseille oder Sophia-Antipolis | betreuter Container ab 39,90 €/Monat ohne MwSt. (Stand 28.11.2026); geteilter Server | Mindestlaufzeit und Kündigung nicht genannt | „Anhang personenbezogene Daten“ erwähnt, kein AV-Vertrag auf der Seite | Q8 |
| Elestio | Dublin, IE | wählbar, darunter Hetzner und Scaleway | ab 16 $/Monat (Stand 28.11.2026), Abrechnung je Stunde | laut Seite ohne Bindung | „GDPR compliant“, kein AV-Vertrag auf der Seite genannt | Q9 |

- **Kostendach:** Stellar Hosted und DINAO nennen Festpreise je Monat. Das ist ein festes Dach für das Hosting `[Annahme: keine verbrauchsabhängigen Zuschläge; in den Bedingungen nicht geprüft]`. Die Kosten des Sprachmodells kommen bei jedem Anbieter dazu und brauchen ein eigenes Limit.
- **Kein Training:** Die Hoster betreiben nur die Plattform. Ob Daten zum Training genutzt werden, entscheidet der Modellanbieter, nicht der Hoster `[Annahme]`.
- **Offen bei allen dreien:** ob sie den zweiten Prozess für Auslöser (siehe Frage 2) starten, ob man eine eigene Microsoft-Entra-Registrierung hinterlegen kann (nötig für Outlook und SharePoint, Q16) und wie schnell sie Sicherheitsupdates einspielen. Beobachtung dazu: DINAO nennt in der FAQ Version 1.13.0, eingespielt am 12.11.2026 [Q8]; zu diesem Zeitpunkt waren 1.13.1 (04.11.) und 1.13.2 (10.11.) mit Sicherheitskorrekturen schon erschienen [Q2].

### Frage 2: Selbst-Hosting und Desktop

**Mindestens nötig laut Herstellerdoku**
- **Docker:** fertiges Image `langflowai/langflow` [Q10]. Ohne Docker: Python 3.10–3.14, mindestens Zweikern-CPU und 2 GB RAM, empfohlen 4 GB [Q15].
- **Datenbank:** Standard ist SQLite **im Container**. Wird der Container ersetzt, sind die Daten weg, wenn man die Ablage nicht auf ein Volume umstellt. Für den Betrieb empfiehlt der Hersteller PostgreSQL [Q10, Q11].
- **Geheimschlüssel:** Ohne den ursprünglichen Schlüssel lassen sich gespeicherte Zugangsdaten nicht mehr entschlüsseln. Er muss fest gesetzt und mitgesichert werden [Q10, Q11].
- **Anmeldung:** Offizielle Pakete und Docker-Images haben die automatische Anmeldung seit 1.13 abgeschaltet; man setzt ein Superuser-Passwort [Q10, Q21]. Das ist die Reaktion auf CVE-2026-9198 (Frage 5).
- **Absicherung:** Langflow führt nach eigener Aussage beliebigen Python-Code mit vollem Zugriff auf Prozess, Dateisystem und Netz aus und trennt Benutzer innerhalb eines Prozesses nicht. Der Hersteller verlangt Isolation auf Prozess-, Platten-, Netz- und Datenbankebene und Netzbeschränkung durch Firewall oder VPC [Q11, Q13]. HTTPS kommt von einem vorgeschalteten Proxy (Caddy oder Nginx) [Q14].
- **Updates:** neues Image ziehen, Tag ändern, Container neu starten [Q10]. Im November 2026 gab es vier Ausgaben der Linie 1.13 mit Sicherheitskorrekturen (04., 10., 17., 24.11.) [Q2]. Wer selbst hostet, muss diesen Takt mitgehen `[Annahme: wöchentliche Prüfung nötig]`.
- **Sicherung:** Die Doku beschreibt das Kopieren von Datenbank und Konfigurationsordner und eine Sicherungsfunktion bei der Instanz-Migration. Einen fertigen Sicherungsplan gibt es nicht; die Seite zum Produktivbetrieb behandelt Sicherungen nicht [Q10, Q11].
- **Auslöser:** Auslöser, die eine Verbindung halten oder abfragen (Microsoft, Google, Slack), laufen in einem eigenen Prozess `langflow listeners`. Bei nur einem Container kann er als Unterprozess mitlaufen [Q12].

**Desktop-Version**
- Es gibt Langflow Desktop für Windows (.msi) und macOS 13 oder neuer. Updates über eine Schaltfläche in der App. Einige Funktionen fehlen (zum Beispiel Shareable Playground) [Q15, Q21].
- IBM beschreibt Desktop als Werkzeug für lokale Entwicklung und Prototypen [Q3].
- **Für den Dauerbetrieb ohne Benutzer: nein.** Laut Doku feuern Auslöser auf Desktop nur, solange die App offen ist; die Listener enden, wenn Langflow endet [Q12]. Ein Betrieb als Windows-Dienst ist nicht dokumentiert (Doku nach „service“ und „Desktop“ durchsucht). Eine offene App setzt eine angemeldete Windows-Sitzung voraus `[Annahme]`.

### Frage 3: Bausteine ohne eigenen Code

| Punkt | Einordnung | Was dokumentiert ist | Grenzen | Quelle |
|---|---|---|---|---|
| (a) Postfach überwachen | **eingebaut** (nur Microsoft 365 und Gmail) | Auslöser „Outlook: On Message“ beobachtet den Posteingang des Flow-Besitzers. „Outlook: Search Mail“ listet oder sucht Nachrichten | Braucht eine Microsoft-Entra-App-Registrierung durch den Betreiber. Nur delegierte Rechte, also das Postfach des angemeldeten Kontos; ob ein gemeinsames Postfach geht, steht nicht da. Der Auslöser wird laut Bundle-Seite über die „Triggers API“ scharf geschaltet. **IMAP: kein Baustein** in der Doku 1.13.x (Volltextsuche ohne Treffer) | Q16, Q12 |
| (a) Anhänge abholen | **nicht gefunden** → eigener Code oder Baustein Dritter `[Annahme]` | „Search Mail“ liefert Nachrichten und auf Wunsch den Text. Anhänge sind nur beim **Senden** beschrieben | Dritter Weg: Composio-Bundle mit Outlook-Baustein. Composio ist ein eigener Cloud-Dienst mit eigenem API-Schlüssel, also ein weiterer Anbieter; ob er Anhänge liefert, ist nicht geprüft | Q16, Q34 |
| (b) Ordner lesen | **eingebaut** | „Read File“ liest lokale Pfade, Dateien aus der Langflow-Dateiverwaltung, S3 und Google Drive; auch ganze Ordner und Archive | „File System“ ist ein Agenten-Werkzeug mit Sandbox-Ordner, kein Workflow-Baustein | Q17, Q35 |
| (b) SharePoint/OneDrive lesen | **eingebaut, mit Lücke** | „SharePoint/OneDrive: List Items“ und „Fetch Item“; Auslöser „OneDrive or SharePoint: On File“ | „Fetch Item“ liefert höchstens 25 MiB und Text nur, wenn die Datei UTF-8 ist. PDF und Excel kommen als Base64 zurück. Wie daraus ohne Code eine Eingabe für „Read File“ wird, ist nicht dokumentiert → **unklar** | Q16 |
| (c) Excel lesen | **eingebaut** | „Read File“ gibt für .csv, .xlsx und .parquet die Ausgabe „Structured Content“ (Tabelle). Im Quelltext 1.13.4 ist für .xlsx ein Excel-Leser hinterlegt | Die Liste der unterstützten Typen auf derselben Seite nennt .xlsx nicht. Mehrere Tabellenblätter: nicht beschrieben | Q17, Q18 |
| (d) Datei schreiben | **eingebaut** für Excel, CSV, JSON, Markdown, TXT | „Write File“ schreibt ins lokale Dateisystem, nach S3, Google Drive oder in den Langflow-Speicher | Excel braucht die Zusatzabhängigkeit `openpyxl`. **PDF und Word (DOCX) fehlen.** Kein Baustein schreibt nach OneDrive/SharePoint. Gleichnamige Dateien werden ohne Warnung überschrieben | Q19, Q16 |
| (e) Webhook | **eingebaut** | „Webhook“ startet einen Flow per POST. Seit 1.13.2 ist ein API-Schlüssel des Flow-Besitzers Pflicht | Für Push-Auslöser muss Langflow über öffentliches HTTPS erreichbar sein; Listener (Abfrage) brauchen das nicht | Q20, Q22, Q12 |
| (e) Zeitplan | **eingebaut laut Änderungsliste, nicht dokumentiert** | Ausgabe 1.13.0 (22.10.2026) nennt „the schedule trigger“ | In der Doku 1.13.x steht kein Zeitplan-Auslöser (Volltextsuche). Bedienung und Grenzen daher unklar. Ausweich: Aufruf der Run-API durch einen fremden Zeitgeber | Q2, Q36 |

**Für Oles Entwurf heißt das** `[Annahme, nicht getestet]`: Der Eingang „gemeinsames Postfach holt Anhänge ab“ ist der schwächste Punkt, weil der Anhang-Abruf nicht dokumentiert ist. Die Ausgabe „Prüfblatt als Excel in einem lokalen Ordner“ ist dokumentiert. Ein Prüfblatt als PDF oder Word und die Ablage in SharePoint sind es nicht. Verbindungen laufen im Hintergrund nur, wenn der Besitzer „Allow scheduled and deployed runs“ einschaltet [Q36].

### Frage 4: PDF an Claude, strukturierte Ausgabe

- **PDF als Dokument: nein im Standard.** Im Quelltext 1.13.4 werden Dateianhänge einer Nachricht so behandelt: Bilder gehen als Bildinhalt ans Modell. Dateien mit „textartiger“ Endung, dazu zählt `pdf`, werden zu Text gelesen und als Textblock „File '…' contents:“ eingefügt. Andere Binärdateien werden übersprungen [Q23, Q24]. Ein Dokument-Block mit Seitenbildern kommt in diesem Pfad nicht vor.
- Als Bildformate nennt die Doku PNG, JPG/JPEG, GIF, BMP und WebP, auch als Base64 über die API [Q25].
- Der Anthropic-Baustein hat laut Doku nur die Eingaben Modell, API-Schlüssel, API-Adresse, Temperatur, maximale Tokens und Prefill. Dateien, PDF oder Dokument-Blöcke werden nicht erwähnt [Q37].
- **Umwege** `[Annahme, nicht getestet]`: (1) PDF-Seiten vorher in Bilder wandeln und als Bilder übergeben; einen eingebauten Baustein dafür habe ich nicht gefunden. (2) „Read File“ mit „Advanced Parsing“ (Docling, wahlweise mit OCR oder VLM-Pipeline) liefert Text und Tabellen mit Seitenzahlen [Q17]; das ist aber Textextraktion vor dem Modell, nicht „Claude sieht die Seite“. (3) Eigener Baustein in Python, der die Anthropic-API direkt mit einem Dokument-Block aufruft; das ist eigener Code.
- Folge: Die Lesequalität an Labortabellen im PoC hängt davon ab, welchen dieser Wege man baut. Das ist ein anderes Verfahren als „PDF direkt an Claude“ und nicht ohne Test übertragbar.
- **Strukturierte Ausgabe: ja.** Der Baustein „Structured Output“ nimmt ein Schema als Tabelle (Name, Beschreibung, Typ `str`, `int`, `float`, `bool`, `dict`, „As List“) und gibt JSON oder eine Tabelle aus. Für verschachtelte Schemata mit Listen und Dictionaries empfiehlt der Hersteller eine grobe Ausgabe und Nacharbeit mit weiteren Bausteinen [Q26]. Ob der Baustein mit Claude die Schema-Treue technisch erzwingt oder nur anweist, steht nicht in der Doku → **unklar**.

### Frage 5: Lizenz, Pflege, Sicherheit

- **Lizenz:** MIT [Q27].
- **Pflege:** Langflow stammt von Logspace, ging 2024 an DataStax und 2025 mit DataStax an IBM [Q28]. Die Download-Seite der Desktop-Version läuft über ein IBM-Formular [Q38]; CISA führt den jüngsten Eintrag als „IBM Langflow“ [Q29]. Das Repository hat rund 157.000 Sterne und wurde am 28.11.2026 zuletzt geändert [Q27].
- **Schwere Lücken.** Quelle ist die amtliche US-Liste aktiv ausgenutzter Schwachstellen (CISA KEV, Stand 27.11.2026) und die US-Schwachstellendatenbank NVD:

| CVE | Was | Schwere (CVSS) | Betroffen | In KEV seit | Behoben ab | Quelle |
|---|---|---|---|---|---|---|
| CVE-2025-3248 | Codeausführung ohne Anmeldung über `/api/v1/validate/code` | 9,8 | vor 1.3.0 | 05.05.2025, Einsatz in Ransomware-Kampagnen bekannt | 1.3.0 | Q29, Q30 |
| CVE-2025-34291 | Kontoübernahme und Codeausführung über CORS-Fehler und Token-Cookie | 9,4 (v4.0), 8,8 (v3.1) | bis 1.6.9 | 21.05.2026 | CISA verweist auf Ausgabe 1.9.3 | Q29, Q30 |
| CVE-2026-33017 | Codeausführung ohne Anmeldung über den Endpunkt für öffentliche Flows | 9,8 | laut Beschreibung vor 1.9.0 | 25.03.2026 | 1.9.0 (Versionsangabe in NVD uneinheitlich: Beschreibung 1.9.0, Versionsbereich „vor 1.8.2“) | Q29, Q30 |
| CVE-2026-55255 | Angemeldeter Angreifer führt Flows anderer Benutzer aus (kein RCE) | 8,4 | vor 1.9.1 | 07.07.2026 | 1.9.1 | Q29, Q30 |
| CVE-2026-0770 | Codeausführung ohne Anmeldung als root (`exec_globals`) | 9,8 | bis 1.7.3 | 21.07.2026 | CISA verweist auf Ausgabe 1.9.0 | Q29, Q30, Q31 |
| CVE-2026-9198 | Codeausführung ohne Anmeldung auf Standardinstallationen (automatische Anmeldung + Code-Endpunkt) | 9,8 | 1.0.0 bis 1.10.0 | 04.08.2026 | 1.10.1 | Q29, Q30, Q32 |

- Der erste Eintrag liegt knapp außerhalb der 18 Monate (Mai 2025) und steht der Vollständigkeit halber dabei. Vier Einträge kamen zwischen Mai und August 2026 dazu.
- Zu CVE-2026-0770 berichtet BleepingComputer über 220 Angriffsversuche von 64 Adressen ab dem 27.06.2026, mit dem Ziel, Schadsoftware zu laden und Zugangsdaten abzugreifen [Q31].
- **Behoben?** Alle sechs sind laut NVD und CISA in Versionen behoben, die älter sind als die aktuelle 1.13.4 [Q2, Q29, Q30]. Wer aktuell bleibt, ist gegen diese sechs geschützt.
- **Es kommen laufend neue Meldungen.** Die Sicherheitshinweise im Repository umfassen vier Seiten. Auf der ersten stehen fünf als „kritisch“ eingestufte aus 2026, die jüngsten vom 10.09.2026 (Codeausführung durch angemeldete Benutzer über MCP) und vom 17.11.2026 (Dateizugriff über MCP bis zur Kontoübernahme) [Q39]. Den Stand der Behebung je Hinweis habe ich nicht einzeln geprüft.
- Einordnung des Herstellers: Codeausführung ist bei Langflow eine Grundfunktion, die Absicherung muss von außen kommen [Q13].

## 3 Was unklar geblieben ist

| Punkt | Wo gesucht | Wer könnte es klären |
|---|---|---|
| IBM „Langflow Cloud“ / „hosted Langflow“: buchbar? Region, AV-Vertrag, Preis | ibm.com/products/langflow (de, en), langflow.org, docs.langflow.org, docs.datastax.com | IBM-Vertrieb |
| AV-Vertrag bei DINAO und Elestio; Inhalt des AV-Vertrags bei Stellar Hosted; Mindestlaufzeit bei DINAO | jeweilige Produktseite | Anbieter |
| Ob Dritt-Hoster den Listener-Prozess, eigene Umgebungsvariablen und eine eigene Entra-Registrierung zulassen; Update-Takt | Produktseiten | Anbieter |
| Mail-Anhänge abholen ohne Code | Bundle-Seite Microsoft, Composio-Seite | technischer Test |
| Gemeinsames Postfach mit delegierten Rechten | Bundle-Seite Microsoft | technischer Test, Microsoft-Graph-Doku |
| Base64 aus „Fetch Item“ in „Read File“ ohne Code | Bundle-Seite Microsoft, Read-File-Seite | technischer Test |
| Zeitplan-Auslöser: Bedienung, Grenzen | Doku 1.13.x (kein Treffer), Änderungsliste 1.13.0 | technischer Test |
| Schema-Treue der strukturierten Ausgabe mit Claude | Seite „Structured Output“, Seite „Anthropic“ | technischer Test |
| Desktop als Windows-Dienst | Doku 1.13.x | – (nicht dokumentiert) |

**Nicht Teil dieses Auftrags:** AV-Vertrag und EU-Verarbeitung bei Anthropic direkt (in [[Oles Lösungsansatz]] 4.3 als offen geführt). Unabhängige Belege der Stufe A gibt es in dieser Notiz nur zu Sicherheit und Eigentümer; zu Funktionsumfang und Hosting gibt es nur Herstellerangaben.

## 4 Quellen

Alle Abrufe am 28.11.2026.

| Nr. | Titel / Aussage | Herausgeber | URL | Stufe |
|---|---|---|---|---|
| Q1 | Release Notes: „Removed DataStax Langflow from Astra“ (09.04.2026) | DataStax (IBM) | https://docs.datastax.com/en/langflow/changelog.html | C |
| Q2 | Releases: v1.13.0 (22.10.2026) bis v1.13.4 (24.11.2026), Änderungsliste 1.13.0 mit „the schedule trigger“ | GitHub, langflow-ai/langflow | https://github.com/langflow-ai/langflow/releases | C |
| Q3 | Produktseite IBM Langflow (vier Angebote, „Langflow Cloud“ im Fließtext) | IBM | https://www.ibm.com/de-de/products/langflow und https://www.ibm.com/products/langflow | C |
| Q4 | Startseite („free cloud account“) | Langflow | https://www.langflow.org/ | C |
| Q5 | Bundle Slack und Bundle Google: „hosted Langflow“ | Langflow-Doku 1.13.x | https://docs.langflow.org/bundles-slack und https://docs.langflow.org/bundles-google | C |
| Q6 | IBM Elite Support for Langflow | Langflow-Doku | https://docs.langflow.org/luna-for-langflow | C |
| Q7 | Langflow hosting (Preise, Amsterdam, monatlich kündbar, DPA-Link) | Stellar Hosted (Hosst B.V.) | https://www.stellarhosted.com/langflow/ | C |
| Q8 | Langflow als betreuter Container (Preise, Standort Frankreich, Version) | DINAO | https://dinao.com/en/conteneur/langflow | C |
| Q9 | Managed Langflow (Preis, Abrechnung je Stunde, Anbieterwahl) | Elestio | https://elest.io/open-source/langflow | C |
| Q10 | Deploy Langflow on Docker (SQLite im Container, Volumes, Update, Anmeldung, Geheimschlüssel) | Langflow-Doku | https://docs.langflow.org/deployment-docker | C |
| Q11 | Best practices for production (PostgreSQL, Geheimschlüssel, Netzbeschränkung, Updates) | Langflow-Doku | https://docs.langflow.org/deployment-prod-best-practices | C |
| Q12 | Trigger listeners (eigener Prozess, Desktop nur bei offener App) | Langflow-Doku | https://docs.langflow.org/deployment-trigger-listeners | C |
| Q13 | Security (Codeausführung als Funktion, Isolation von außen) | Langflow-Doku | https://docs.langflow.org/security | C |
| Q14 | Deployment overview (Docker mit Caddy, Nginx mit Let's Encrypt, Kubernetes) | Langflow-Doku | https://docs.langflow.org/deployment-overview | C |
| Q15 | Install Langflow (Desktop für Windows und macOS, Mindestausstattung) | Langflow-Doku | https://docs.langflow.org/get-started-installation | C |
| Q16 | Bundle Microsoft 365 (Bausteine, Auslöser, Rechte, Grenzen) | Langflow-Doku | https://docs.langflow.org/bundles-microsoft | C |
| Q17 | Read File (Dateitypen, Quellen, Advanced Parsing mit Docling) | Langflow-Doku | https://docs.langflow.org/read-file | C |
| Q18 | Quelltext `base_file.py`, Tag v1.13.4 (Leser für .csv, .xlsx, .parquet) | GitHub, langflow-ai/langflow | https://github.com/langflow-ai/langflow/blob/v1.13.4/src/lfx/src/lfx/base/data/base_file.py | C |
| Q19 | Write File (Formate, Ziele, Überschreiben) | Langflow-Doku | https://docs.langflow.org/write-file | C |
| Q20 | Webhook (Start per POST, API-Schlüssel ab 1.13.2) | Langflow-Doku | https://docs.langflow.org/webhook | C |
| Q21 | Release notes 1.13.x (automatische Anmeldung aus, Desktop-Update) | Langflow-Doku | https://docs.langflow.org/release-notes | C |
| Q22 | Trigger webhooks (öffentliches HTTPS nötig) | Langflow-Doku | https://docs.langflow.org/deployment-trigger-webhooks | C |
| Q23 | Quelltext `message.py`, Tag v1.13.4 (Anhänge: Bild oder Text) | GitHub, langflow-ai/langflow | https://github.com/langflow-ai/langflow/blob/v1.13.4/src/lfx/src/lfx/schema/message.py | C |
| Q24 | Quelltext `utils.py`, Tag v1.13.4 (`TEXT_FILE_TYPES` enthält `pdf`) | GitHub, langflow-ai/langflow | https://github.com/langflow-ai/langflow/blob/v1.13.4/src/lfx/src/lfx/base/data/utils.py | C |
| Q25 | Manage files (Bildformate, Base64 über die API) | Langflow-Doku | https://docs.langflow.org/concepts-file-management | C |
| Q26 | Structured Output (Schema, Typen, Hinweis zu komplexen Schemata) | Langflow-Doku | https://docs.langflow.org/structured-output | C |
| Q27 | Repository langflow-ai/langflow (MIT, Sterne, letzte Änderung) | GitHub | https://github.com/langflow-ai/langflow | C |
| Q28 | Vigliarolo, B. (05.08.2026): Bericht zu CVE-2026-9198, mit Herkunft Logspace → DataStax (2024) → IBM (2025) | The Register | https://theregister.com/security/2026/08/05/ibms-agentic-ai-platform-is-under-active-attack-patch-now/5283535 | A |
| Q29 | Known Exploited Vulnerabilities Catalog, Version 2026.11.27 (sechs Langflow-Einträge) | CISA (US-Behörde) | https://www.cisa.gov/known-exploited-vulnerabilities-catalog | A |
| Q30 | National Vulnerability Database, Einträge CVE-2025-3248, CVE-2025-34291, CVE-2026-0770, CVE-2026-33017, CVE-2026-55255, CVE-2026-9198 | NIST (US-Behörde) | https://nvd.nist.gov/vuln/detail/CVE-2026-9198 (übrige analog) | A |
| Q31 | Gatlan, S. (22.07.2026): CISA orders feds to patch actively exploited Langflow RCE flaw | BleepingComputer | https://www.bleepingcomputer.com/news/security/cisa-orders-feds-to-patch-actively-exploited-langflow-rce-flaw/ | A |
| Q32 | wie Q28 (betroffen 1.0.0 bis 1.10.0, behoben ab 1.10.1) | The Register | siehe Q28 | A |
| Q33 | Deploy flows on watsonx Orchestrate (kein vollständiger Langflow-Server) | Langflow-Doku | https://docs.langflow.org/deployment-wxo | C |
| Q34 | Bundle Composio (Outlook, OneDrive, Gmail; eigener API-Schlüssel) | Langflow-Doku | https://docs.langflow.org/bundles-composio | C |
| Q35 | File System (Agenten-Werkzeug, Sandbox-Ordner) | Langflow-Doku | https://docs.langflow.org/file-system | C |
| Q36 | Connections („Allow scheduled and deployed runs“) | Langflow-Doku | https://docs.langflow.org/connections | C |
| Q37 | Bundle Anthropic (Eingaben des Bausteins) | Langflow-Doku | https://docs.langflow.org/bundles-anthropic | C |
| Q38 | Langflow Desktop, Download-Formular | Langflow / IBM | https://www.langflow.org/desktop/ | C |
| Q39 | Security Advisories des Projekts | GitHub, langflow-ai/langflow | https://github.com/langflow-ai/langflow/security/advisories | C |

Hinweis zur Methode: Die Herstellerdoku wurde am 28.11.2026 vollständig als Text geladen (235 Seiten der Version 1.13.x) und nach Stichwörtern durchsucht. „Kein Treffer“ heißt: nicht in der Doku, nicht: nicht im Programm.

## 5 Was das für den Betrieb heißt

Einen belegt buchbaren, betreuten Langflow-Dienst des Herstellers gibt es am 28.11.2026 nicht; betreutes Hosting bieten nur Dritte an, deren Angaben zu AV-Vertrag, Standort und Update-Takt reine Herstellerangaben sind. Selbst-Hosting verlangt Docker, Datenbank, Sicherung, Absicherung nach außen und Updates im Wochentakt, und die Desktop-Version läuft nur mit offener App. Sechs aktiv ausgenutzte Lücken seit Mai 2025, fünf davon mit Codeausführung aus der Ferne, sind in der aktuellen Version behoben, zeigen aber, dass eine nicht gepflegte Installation ein echtes Risiko ist. Für den Entwurf sind zwei Stellen nicht ohne eigenen Code dokumentiert: Mail-Anhänge abholen und ein PDF als Dokument an Claude geben; Langflow macht aus PDFs im Standard Text. Was der PoC mit Langflow lokal zeigt, gilt deshalb für Ablauf und Regeln, nicht ohne Gegenlauf für Eingang, Lesequalität und Betrieb.

Verwandt: [[Tool-Screening Impuls 2]] · [[Abgleich Probleme – Tool-Stacks]] · [[Oles Lösungsansatz]] · [[Leitplanken für KI-Agenten]] · [[Entscheidungslog]]
