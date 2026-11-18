---
typ: unternehmen
tags: [it, systeme, daten, schnittstellen, datenschutz]
quelle: "CFO 1A 1.3, 2B 1.3a/b; BL 1A 1.3, 1C 1.1, 2B 1.7, 1B 1.6b"
quelldateien:
  - "[[99 Quellen/Interviews Iteration 1/Iteration1_R2_Alexingen.docx]]"
  - "[[99 Quellen/Interviews Iteration 1/Iteration1_R3_Blanco.docx]]"
---

# IT-Systeme & Daten

## Systemlandschaft
| System | Zweck | Daten | Zugriff für Agent (CFO 2B 1.3a) |
|---|---|---|---|
| **bauAV** | ERP/Branchensoftware: Kunden, Angebote, Aufträge, Rechnungen, Probendoku, Laboraufträge; CRM-Modul kaum gepflegt | strukturiert | lesend ja, schreibend nur mit Freigabe; **Schnittstelle mit Hersteller ungeklärt** (heute nur mobiplan-Import + DATEV-Export) |
| **mobiplan** (eyeled) | Tablet-Erfassung vor Ort | Gebäude → Geschoss → Raum → Bauteil → Material; Probennummern; Fotos (JPEG); Probenpunkte auf PDF-Grundriss; Freitextnotizen | lesend; Export nach Excel, Bilder, PDF |
| **Microsoft 365** | Outlook, SharePoint/OneDrive, Teams | Berichte, Vorlagen, E-Mails | **am einfachsten anzubinden** |
| **DATEV** | Buchhaltung (Lohn via Steuerbüro) | Finanzen | **tabu** – nur Auswertungen als Export |
| **Crewmeister** | Zeiterfassung | **nur Anwesenheit**, keine Projektzeiten | allenfalls Export |
| **ZEDAL** | Zugang zum eANV (statt unhandlicher ZKS-Oberfläche) | Entsorgungsnachweise, Begleitscheine | – (Signatur bleibt Mensch) |
| AutoCAD Lite | Pläne | | |
| Excel | Grenzwerttabellen (pflegt Blanco), Preisspiegel, Fristenlisten je PL, Projektliste, Kalkulation | | |
| Word | Gutachten, Vorlagen aus vielen Jahren, Textbausteine | unstrukturiert | |
| WhatsApp-Gruppen | Kommunikation mit Bauleitern | datenschutzmäßig „nicht ideal“ | – |

Hardware vor Ort: Tablets, Diensthandys, Laser-Entfernungsmesser, Laptop mit Kartenleser fürs eANV, Probenahmepumpen. Wunsch: mobiles Röntgenfluoreszenzgerät (Blei).

## Datenqualität: Was ist maschinenlesbar? (BL 1A 1.3, CFO 1A 1.3)
| Datenquelle | Format | Zustand |
|---|---|---|
| mobiplan-Erfassung | strukturiert, exportierbar | gut; **Freitextnotizen sehr unterschiedlich** („Romane“ vs. „s. Foto“) |
| Laborberichte | **PDF, jedes Labor eigenes Layout** | schwierig; **2 Labore könnten Excel/CSV liefern – nie genutzt** |
| Grenzwerttabellen | Excel | gepflegt (Blanco) |
| Textbausteine & Altgutachten | Word auf Server, Windows-Suche | unstrukturiert |
| Entsorgerangebote | **eingescannte PDFs**, uneinheitlich, oft ausgedruckt-unterschrieben-gescannt | schlecht |
| Wissen | Outlook-Postfächer, Köpfe | nicht erschlossen |
| Projektzeiten | nur bei Stundenaufträgen; bei Pauschalen geschätzt | **fehlt** → keine Baseline, keine Nachkalkulation |
| Fallzahlen, Zahlungsdauer, Kostensätze | bauAV, DATEV | **gut** („wo Geld fließt, sind die Daten gut“) |

**Einzig automatisierter Datenfluss heute: mobiplan → bauAV** (BL 1B 1.1c).

## Vertrauliche Daten (CFO 2B 1.3b)
- **Personaldaten** (Gehälter, Abwesenheiten, Zeiterfassung): absolut tabu
- **Finanzdaten** (Kalkulationen, Stundensätze, Margen, Angebotspreise)
- **Gebäudedaten öffentlicher Auftraggeber**: Grundrisse, Befunde, teils **sicherheitsrelevante Bundes- und Landesobjekte**, eigene Vertraulichkeitsklauseln
- **Schadstoffbefunde bei Projektentwicklern**: beeinflussen Immobilienwert
- **Personenbezogene Daten** von Privatkunden, Mietern, Lehrgangsteilnehmern inkl. Prüfungsergebnissen

**Konsequenz:** nur Anbieter mit **AV-Vertrag**, **Server in der EU**, **keine Nutzung zum Training fremder Modelle**. Bundesobjekte komplett aus dem PoC heraus (BL 2B 1.5).

## Pain Points in der Fachsoftware (BL 1B 1.6b)
- Kein Überblick über alle Nachweise eines Projekts mit Status (eingereicht, Nachforderung, bestätigt, Restmenge)
- Keine Verbindung Gutachten ↔ Analysen ↔ eANV → alles wird nochmal abgetippt
- Keine Fristenwarnungen für Analysen und Nachweise
- Keine Mengenbilanz Begleitscheine vs. Nachweis
- eANV: **10 MB pro Anhang** → Laborberichte und Kataster werden zerlegt
- SBB schreibt Anmerkungen in PDF-Briefe statt in ZEDAL → jedes Mal Anhang öffnen

Siehe auch: [[Leitplanken für KI-Agenten]], [[Problemnetz]] (C1–C5)
