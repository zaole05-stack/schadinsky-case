---
typ: recherche
tags: [extern, bauav, schnittstellen, api, export, it, machbarkeit, auftragsschritt-4]
stand: 2026-11-28
abrufdatum: 2026-11-28
auftrag: "Ist die Branchensoftware bauAV für eine KI lesend erreichbar (API, MCP, Datenbank, Export, M365)?"
---

# bauAV – Schnittstellen für KI

> [!important] Lesehinweise
> - Stufen: **A** = Wissenschaft, Gesetz, Behörde · **B** = Interessenvertretung · **C** = Herstellerangabe. Alle Befunde unten sind **Stufe C**. Sie taugen nur für technische Merkmale und Preise, nie als Beleg für einen Nutzen.
> - Quelle ist allein die Website www.bauav.de. Nichts heruntergeladen, kein Testzugang, kein Kontakt zum Hersteller.
> - Noch nicht vom [[Prüfprotokoll|Prüfer]] geprüft.

## Kurzantwort
1. **Ein reales Produkt „bauAV“ gibt es:** „bauAV – Auftragsverwaltung“ von PC Branche SoftwareService (Rechlin). **Ob es die bauAV aus dem Case ist, bleibt offen.** Die Website zielt auf Bauhandwerk (VOB, Aufmaß, GAEB, Datanorm). Probendokumentation, Laboraufträge und eine mobiplan-Schnittstelle nennt sie nicht. Im Case hat die bauAV genau diese Funktionen (Volltext CFO It. 1 Z. 154; Volltext BL It. 1 Z. 113, 155). Möglich: anderes Produkt, Sondermodul oder fiktive Ausgestaltung im Case.
2. **Eine API (REST/SOAP), einen MCP-Server oder ODBC/Datenbankzugriff nennt der Hersteller nicht.** Genannt sind: Import/Export ASCII, CSV, Excel; GAEB (2000, D83, D84); Datanorm 4.0/5.0; Übergabe an Finanzbuchhaltung inkl. DATEV; Adressübergabe an MS Outlook; PDF-Versand per E-Mail; Dokumentenverwaltung.
3. **KI-Funktionen oder KI-Integrationen: nicht gefunden.**
4. **Wege ohne API (nur benannt, nicht bewertet):** regelmäßiger CSV-/Excel-Export als Lesequelle · Belege als PDF (Mail, Dokumentenverwaltung) · Direktzugriff auf die Datenbank (Typ unbekannt) · Bildschirm-Automatisierung (RPA) · Anfrage beim Hersteller nach Schnittstelle oder Individuallösung.

Das deckt sich mit dem Case: „Ob der bauAV-Hersteller eine Schnittstelle öffnet und was sie kostet, ist offen“ (CFO, Volltext It. 1, Z. 53).

## Befunde
| # | Aussage | Quelle | Stufe | Stand / Abruf |
|---|---|---|---|---|
| 1 | Produkt „bauAV – Auftragsverwaltung“, Anbieter PC Branche SoftwareService, Rechlin. | bauav.de; bauav.de/common/info/impressum.html | C | 28.11.2026 |
| 2 | Funktionen: Angebote, Auftragsbestätigungen, Abschlags-/Schlussrechnungen, VOB-Abrechnung, Aufmaß, Positionskalkulation, Nachkalkulation, Mahnwesen, OP-Liste, Mehrfirmenfähigkeit. | bauav.de/content/bauav-im-detail/leistungsmerkmale/ | C | 28.11.2026 |
| 3 | Schnittstellen: GAEB (GAEB2000, D83, D84), Datanorm 4.0/5.0, Im-/Export ASCII, CSV, Excel, Übergabe an Finanzbuchhaltung (ausdrücklich DATEV). | wie 2 | C | 28.11.2026 |
| 4 | Microsoft-Bezug: Adressübergabe an MS Outlook, Belege als PDF per E-Mail. Weitere M365-Anbindung (SharePoint, Teams, Graph) nicht genannt. | wie 2 | C | 28.11.2026 |
| 5 | Dokumentenverwaltung mit automatischer Belegarchivierung, digitalem Posteingang per Scan, virtuellem Drucker (JPEG). Gesprächsnotizen, Termine, Wiedervorlagen. | wie 2 | C | 28.11.2026 |
| 6 | API (REST/SOAP), MCP-Server, ODBC, Datenbanktyp, XML-Export: **nicht genannt** auf Leistungsmerkmalen, Versionen, Service, Testseite. | bauav.de (Seiten wie 2, /versionen/, /service/, /bauav-testen/) | C | 28.11.2026 |
| 7 | KI-Funktionen: **nicht genannt**. | wie 6 | C | 28.11.2026 |
| 8 | Lizenzen: Basis Einzelplatz 1.100 € netto, Netzwerk (5 Plätze, Windows-Netzwerk) 1.900 € netto. Servicevertrag 11,00 € bzw. 28,50 € netto pro Monat (Updates, Hotline). Genannt ist nur „eine Version“ mit wenigen Zusatzmodulen ohne Namen. | bauav.de/content/bauav-im-detail/versionen/; /service/ | C | 28.11.2026 |
| 9 | Referenzen: Bauhandwerk, Heizungsbau, Wartung, Handwerkskammer-Bildungszentrum. Kein Ingenieur-, Gutachter-, Schadstoff- oder Umweltbüro. | bauav.de/content/referenzen/ | C | 28.11.2026 |
| 10 | Die mobiplan-Seite (Eyeled GmbH) nennt Export als PDF und Excel. Eine Anbindung an bauAV oder eine andere Auftragssoftware nennt sie nicht. | mobiplan.de/gebaeudeschadstoffe/ | C | 28.11.2026 |

## Abgleich mit dem Case
| Im Case (Quelle) | Auf bauav.de |
|---|---|
| Kunden, Angebote, Aufträge, Rechnungen (CFO 1A 1.3) | ja |
| DATEV-Export (CFO 2B 1.3a) | ja, „Übergabe an Finanzbuchhaltung, auch DATEV“ |
| CRM-Modul (CFO 1A 1.3) | teilweise: Adressen, Gesprächsnotizen, Wiedervorlagen; „CRM“ nicht genannt |
| Probendokumentation, Laboraufträge (Volltext CFO It. 1 Z. 154; Volltext BL It. 1 Z. 113, 155) | **nicht genannt** |
| mobiplan → bauAV automatisch (BL 1B 1.1c) | **nicht genannt** |
| Lehrgangsanmeldungen in bauAV (CFO, Volltext It. 1 Z. 126) | nicht genannt |

## Hinweise, nicht zitierfähig
- Websuchen nach „bauAV“ mit Schadstoff, Gutachter, Probenahme, mobiplan ergaben keinen weiteren Treffer. Viele Treffer betreffen AVA-Software (Ausschreibung, Vergabe, Abrechnung), z. B. AVAPLAN, SIDOUN. Das ist ein anderes Produktfeld.

## Offen
- **Ist die Case-bauAV dieses Produkt?** Klärbar nur im Case (Frage an CFO oder BL: Hersteller, Version, Zusatzmodule für Proben und Labor).
- Datenbanktyp und Ablageort der Daten (lokal, Windows-Netzwerk) – nicht gefunden. Entscheidet, ob ein Lesezugriff auf die Datenbank technisch möglich ist.
- Umfang des CSV-/Excel-Exports (welche Tabellen, automatisierbar oder nur von Hand) – nicht gefunden.
- Ob der Hersteller Individualprogrammierung oder Schnittstellen auf Anfrage anbietet – nicht gefunden.
- Handbuch und Grundversion nicht gelesen (wären Downloads, nicht im Auftrag).

Siehe auch: [[IT-Systeme & Daten]], [[Leitplanken für KI-Agenten]], [[Claude Team – AVV und Datenstandort]]
