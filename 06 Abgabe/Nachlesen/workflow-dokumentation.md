> **Kopie zum Nachlesen.** Original: [`05 Lösungsansätze/3 Konzept & PoC/Gesamtworkflow/Workflow-Dokumentation.md`](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Gesamtworkflow/Workflow-Dokumentation.md) · erstellt von Flo
> In der Kopie sind nur die Verweise an GitHub angepasst, der Inhalt ist unverändert.
> Zurück zur [Übersicht](README.md).
>
> Technische Dokumentation zum Stand PoC v1.0 vom 15.12. (ohne KI und ohne Agent).

# Technische Dokumentation – Gesamtworkflow Asbest

**Version 1.0 · Stand: 15.12.2026 · Proof of Concept (PoC)**

## 1. Ziel und Abgrenzung

Der Gesamtworkflow verbindet die Projektassistenz und formale Datenprüfung (Flo), die konsolidierten Laborbefunde (Ole, vorgelagert), die vorläufige Regelbewertung (Jassin) sowie die Gutachtenerstellung (Carlo). Ziel ist es, die Projektleitung bei der Datenzusammenführung, beim Erkennen offener Aufgaben und bei der Erstellung eines Teilgutachtenentwurfs zu unterstützen. Eine Zeitersparnis wird damit noch nicht quantitativ nachgewiesen.

Der betrachtete Anwendungsfall umfasst Asbest in Materialproben aus Berliner Gebäuden zur abfallbezogenen Deklaration. Unterschiedliche Gebäudenutzungen werden berücksichtigt; schulbezogene Regeln setzen eine dokumentierte Schulnutzung voraus. Der Workflow ist keine fachlich validierte Gutachtensoftware.

## 2. Architektur und Datenfluss

Die Verarbeitung erfolgt in einem n8n-Workflow mit 71 Nodes (62 funktionale Nodes und neun Sticky Notes). Die Laborberichtsextraktion selbst ist nicht Bestandteil dieses Exports; die konsolidierte CSV bildet ihre Schnittstelle zum Gesamtworkflow.

```mermaid
flowchart TD
    A[Startformular und Projektwahl] --> B[OneDrive: vier Eingabedateien]
    O[Ole: konsolidierte Laborbefunde] --> B
    B --> C[XLSX- und CSV-Import]
    C --> D[Normalisierung und Auftragswahl]
    D --> E[Prüfung 1: formale Zuordnung]
    E --> F{Bewertbare Messungen vorhanden?}
    F -->|Nein| S[Statusseite]
    F -->|Ja| G[Optional: Kontext ergänzen]
    G --> H[Jassin: vorläufige Regelbewertung]
    H --> I[Bewertungen zurückführen]
    I --> J{Entwurf gewählt und Voraussetzungen erfüllt?}
    J -->|Nein| S
    J -->|Ja| K[Carlo: Berichtsdaten aufbereiten]
    K --> L[Gutachtenentwurf HTML]
    K --> M[Interne Prüfliste HTML]
    L --> N[ZIP bündeln und prüfen]
    M --> N
    N -->|Paket fehlerhaft| S
    N -->|Paket vollständig| P[Optional: OneDrive-Archiv]
    P --> Q[ZIP-Download]
```

Das Diagramm abstrahiert die technischen Hilfsnodes und frühen Fehlerpfade. Bei nicht verfügbarer Projektliste oder ungültiger Projektauswahl wird ein eigener Auswahlhinweis angezeigt.

## 3. Workflow-Abschnitte

| Nr. | Abschnitt | Zentrale Nodes und Aufgaben | Zuordnung laut Workflow |
| --- | --- | --- | --- |
| 01 | Projektassistenz | `Projektassistenz`, `Einstellungen`, `OneDrive Projekte`, `Projektliste`, `Projekt wählen`: Aktion und Projekt auswählen | Flo |
| 02 | Datenbereitstellung | `Quellordner`, `OneDrive Ordnerinhalte`, `Dateibestand`, `OneDrive Download`: Quellen ermitteln und herunterladen | Flo |
| 03 | Tabellenimport | `XLSX lesen`, `CSV lesen`, jeweilige Zuordnung, `Tabellen verbinden`: getrennte Formate zusammenführen | Flo |
| 04 | Vereinheitlichung | `Spalten und Projekt prüfen`, `Aufträge prüfen`, `Auftrag wählen`: Feldnamen, Projektidentität und Schlüssel prüfen | Flo |
| 05 | Prüfung 1 | `Auftragsdaten zuordnen`, `Berichtsversionen prüfen`, `Asbestformat prüfen`, `Prüfung 1 und Status`: formale Vollständigkeit und Konsistenz | Flo |
| 06 | Regelbewertung | `Übergabe an Jassin`, `Flos JSON übersetzen (Datenvertrag)`, `Messungen sammeln`, `Grenzwerte ermitteln und vergleichen`, `Ausgabe (JSON)` | Jassin; Übergabeschnittstelle Flo |
| 07 | Entscheidung über Ausgabe | `Bewertungen zuordnen`, `Entwurf erstellen?`, `Statusseite`: Status anzeigen oder Entwurf vorbereiten | Flo |
| 08 | Dokumenterstellung | `Daten für Carlo`, `K1 Berichtsdaten aufbereiten`, K2/K3 (Gutachten), K4/K5 (Prüfliste) | Carlo; Übergabeschnittstelle Flo |
| 09 | Ergebnisausgabe | `Beide Dateien sammeln`, `Als ZIP herunterladen`, `ZIP prüfen`, `OneDrive Ergebnis`, `Download vorbereiten`, `ZIP herunterladen` | Flo |

Die Zuordnung orientiert sich an den Sticky Notes des Exports; sie ist keine vollständige Aufstellung individueller Entwicklungsbeiträge.

## 4. Eingabedaten und Schnittstellen

### 4.1 Quelldateien

| Quelle | Format | Internes Objekt | Pflichtspalten (Anzahl) |
| --- | --- | --- | ---: |
| bauAV: Auftragsdaten | XLSX | `auftrag` | 6 |
| bauAV: Laboraufträge | CSV | `soll` | 7 |
| mobiPlan: Probendaten | XLSX | `proben` | 10 |
| Konsolidierte Laborbefunde | CSV | `labor` | 27 |

Pro Ordner und erwarteter Dateiendung ist genau eine Eingabedatei zulässig. Dateien müssen dem ausgewählten Projekt zugeordnet sein. Die CSV-Dateien werden mit UTF-8 und Komma als Trennzeichen gelesen. Die Kopfzeile definiert die Spalten. Pflichtspalten müssen vorhanden sein; nicht jedes Feld muss in jedem Datensatz einen Wert enthalten (z. B. leeres Zahlenfeld bei qualitativen Angaben).

Maßgeblich für die tatsächlich implementierten Pflicht- und optionalen Spalten ist `Spalten und Projekt prüfen`. Der Workflow verwendet außerdem Projekt- und Probenmerkmale aus optionalen Feldern zur Regelanwendung. Siehe [Datenvertrag Team-PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Datenvertrag%20Team-PoC.md) für den bestehenden Teamvertrag; ein vollständiger Abgleich mit dessen aktuellem Inhalt steht noch aus.

### 4.2 Identifikation und Zuordnung

- Auftragskopf: `projekt_id` und `auftrag_id`.
- Probe: `auftrag_id` und `probe_id` innerhalb des Projekts.
- Sollposition: `untersuchung_id`, `laborauftrag_id`, `probe_id`, `parameter_code`.
- Laborzeile: `labor_auftragsnummer`, ursprüngliche Probenbezeichnung `probe` und `parameter_code` innerhalb des Projekts. Die internen Schlüssel werden über bauAV und mobiPlan zugeordnet.

Es wird nicht anhand des Dateidatums entschieden, welche von mehreren Eingabedateien zu verwenden ist. Mehrdeutigkeiten werden gemeldet. Berichtskorrekturen werden anhand von Prüfberichtsnummer, Version, Status und Vorgängerbezug geprüft. Nur eindeutig gültige Ergebnisse werden übernommen.

### 4.3 Übergabe von Flo an Jassin

`Übergabe an Jassin` liefert je formal vollständiger Untersuchung ein JSON-Item mit Identifikatoren, Rohwert, standardisiertem Asbestbefund, Einheit, Material, Raum, Probenmerkmalen, Projektkontext (`merkmale`), Kontextfragen und Quellen (`fundstellen`). Der Adapter übersetzt die Felder in das Format des Regelkerns, z. B. `wert_roh` in `ergebnis_roh` sowie `deklaration` in `abfall`.

Jassin gibt je Untersuchung u. a. `bewertung`, `grenzwert_status`, `grenzwert_fallregeln`, `grenzwert_klaerung`, `grenzwert_warnungen`, `grenzwert_annahmen` und die Regelquellen zurück. `Bewertungen zuordnen` prüft die eindeutige Rückführung anhand von Projekt-, Auftrags-, Untersuchungs-, Proben- und Laborauftrags-ID. Der originale Laborrohwert und die getrennten Labor- und Formalstatus bleiben erhalten.

### 4.4 Übergabe von Flo an Carlo

`Daten für Carlo` gruppiert die Messungen nach Probe und die Laborangaben nach Bericht. Die Schnittstelle ist ein JSON-Item mit dem Objekt `gutachten` und den Feldern `fall`, `status`, `kopf`, `quellen`, `labore`, `proben` und `offene_messungen`. Jede Probe enthält ihre `messungen`. Carlo bereitet diese Daten auf, ohne eine neue fachliche Einstufung vorzunehmen.

## 5. Prüf- und Entscheidungslogik

### Prüfung 1: formale Prüfung

Die Verarbeitung kontrolliert Dateibestand, Tabellenstruktur, Projektzugehörigkeit, Schlüssel, Zuordnung, Berichtsversionen, Datumsfolgen, Pflichtangaben und Konsistenz des Asbestrohwerts mit dem standardisierten Nachweis. Jede Sollposition erhält einen Status:

| Status | Bedeutung |
| --- | --- |
| `vollstaendig` | Formal vollständiger und eindeutig zugeordneter Laborbefund |
| `ausstehend` | Kein zugehöriger Laborbefund, sofern kein zusätzlicher Zuordnungskonflikt vorliegt |
| `klaerung` | Formale Unklarheit oder Konflikt |

Die Prüfung gilt als bestanden, wenn mindestens eine Asbest-Sollposition vorliegt, alle erwarteten Messungen formal vollständig sind und weder fehlende Angaben noch Konflikte in den entsprechenden Fehlerlisten stehen. Aktualitätshinweise alleine sind kein Sperrgrund. Teilweise vollständige Daten können bereits in die Regelbewertung eingehen.

### Vorläufige Regelbewertung

Der Basisbetrieb verwendet die eingebauten, ungeprüften Regeln mit Stand 10.12.2026. Die Ausgaben lauten `Befund`, `Kein Befund` oder `Prüfung erforderlich`. Qualitative Laborangaben, Regelbewertung und zusätzlicher fachlicher Prüfbedarf werden getrennt dargestellt. Ein qualitativer Nachweis ist kein automatischer Beleg einer numerischen Grenzwertüberschreitung.

Bei Schulnutzung können u. a. die Hinweise S01 und S14 entstehen. Widersprüchliche Nachweise bei verknüpften Parallelproben führen für beide Proben zu `Prüfung erforderlich`. Die Laborrohwerte bleiben unverändert. Fehlende Kontextmerkmale können Klärungsfragen erzeugen. Bei Bedarf werden im Entwurfsmodus belegte Angaben abgefragt, jedoch nicht in die Eingabedateien zurückgeschrieben.

Die optionalen n8n-Tabellen `gw_regeln` und `gw_faelle` sind deaktiviert. Bei Aktivierung sind für zusätzliche Regeln nur bestimmte bestätigte H5-Erfahrungshinweise vorgesehen; es handelt sich um einen lesenden Zugriff. Ein Recherche- oder Lernagent ist nicht Teil dieses Gesamtworkflow-Exports.

### Entscheidung über den Entwurf

Ein Entwurf wird nur bei gewählter Aktion `entwurf`, bestandener Prüfung 1, vollständiger Rückzuordnung, konfliktfreier Datenbasis und ohne erkannte Geltungsbereichssperre oder technischen Regelfehler erstellt. Fachliche Klärungsfragen verhindern den ausdrücklich ungeprüften Entwurf nicht grundsätzlich. Sie werden an die Projektleitung übergeben.

## 6. Ausgaben und menschliche Kontrolle

**Statusseite:** formale Vollständigkeit, Laborergebnisse, vorläufige Regelbewertung, fachlicher Prüfbedarf, Probendetails, Bearbeitungsmeilensteine, Datenquellen und Aktualität. Die Abfrage verändert die Quelldateien nicht.

**Gutachtenentwurf:** editierbare HTML-Datei mit Deckblatt, Auftrags- und Objektbeschreibung, Probenübersicht, Ergebnistabelle, vorläufiger Bewertung, Platzhaltern für Handlungsempfehlungen, Unterschriften und Anlagen. Offene fachliche Inhalte werden sichtbar markiert. Laborberichte, Fotos und Grundrisse werden nicht automatisch eingebettet.

**Interne Prüfliste:** offene Regelhinweise, Annahmen, Klärungen, fachliche Aufgaben und Freigabe. Quellennachweise mit Dateiname, Tabellenzeile, Prüfberichtsnummer, Seite und Labornummer stehen separat und zählen nicht als offene Prüfpunkte.

Die Dateien werden als ZIP zusammengeführt. Bei aktiviertem Archiv wird das ZIP zusätzlich im bestehenden OneDrive-Ordner `04_Ergebnisse/Asbest/<Auftrag-ID>/` des Projekts abgelegt. Eine nicht bestätigte Ablage verhindert den lokalen Download nicht. Eine automatische Gutachtenfreigabe oder ein Kundenversand findet nicht statt.

## 7. Technische Abhängigkeiten und Grenzen

- n8n mit den im Export enthaltenen Node-Versionen und OneDrive-OAuth2-Zugang; kein KI-API-Key für den getesteten Basisbetrieb erforderlich.
- Die vier OneDrive-Nodes benötigen nach dem Import eigene Credentials. Die GitHub-Fassung enthält keine persönliche Credential-Zuordnung.
- Die Quellordner müssen der vereinbarten Struktur entsprechen. Die Dateiauswahl beschränkt sich auf maximal 10 MB je Datei; weitere Seiten der OneDrive-Verzeichnisabfrage werden im PoC als Fehler behandelt.
- Vor einem Pilotbetrieb: echte Exportformate, Zugriffsrechte, Formularauthentifizierung, Datenschutz, Ausführungsprotokolle, Aufbewahrung, Fehlerbehandlung und Regelbasis fachlich bzw. technisch validieren.
- Bekannte Darstellungsgrenzen: Folgefehler bei fehlenden Dateien, missverständliche Nullwerte bei nicht zuordenbaren Daten und mehrfach aufgeführte Prüfhinweise bei Parallelproben.
- Nicht vollständig getestet: Mehrfachaufträge, Berichtskorrekturen, numerische Grenzfälle, optionale Lerntabellen sowie unabhängiger Neuimport und produktive Ausführung. Andere Schadstoffe sind nicht Teil des nachgewiesenen Umfangs.

## 8. Quellen und weiterführende Dokumentation

Technische Grundlage: `Schadinsky_Gesamtworkflow_PoC_v1.0.json` (Export vom 15.12.2026, insbesondere Node-Parameter, Code, Verbindungen und Sticky Notes). Die Ausgabecharakteristik wurde anhand der simulierten Gutachtenentwürfe und Prüflisten der Referenzfälle `2026-0043 / UA-201` und `F00-SIM / UA-417` überprüft.

- [README](workflow-beschreibung.md) – Einrichtung und Bedienung.
- [Konzept B2 – Bürozeit der PL senken](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Konzept%20B2%20%E2%80%93%20B%C3%BCrozeit%20der%20PL%20senken.md) – übergeordneter konzeptioneller Bezug.
- [Datenvertrag Team-PoC](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Datenvertrag%20Team-PoC.md) – bestehende Schnittstellendokumentation.
- [Entscheidungsvorlage Asbest-Regel](../../05%20L%C3%B6sungsans%C3%A4tze/3%20Konzept%20%26%20PoC/Entscheidungsvorlage%20Asbest-Regel.md) – fachlicher Bezug.

Die drei bestehenden Konzeptnotizen sind hier anhand ihrer bekannten Dateinamen verlinkt; ihr Inhalt wurde für diese technische Ist-Dokumentation nicht erneut geprüft. Die Regelquellen im Export wurden nicht fachlich oder rechtlich verifiziert. Das Dokument beschreibt die Implementierung, nicht deren fachliche Freigabe.
