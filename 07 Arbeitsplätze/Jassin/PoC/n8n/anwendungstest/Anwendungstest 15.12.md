---
typ: notiz
tags: [poc, n8n, grenzwerte, test]
stand: 2026-12-15
---

# Anwendungstest Grenzwert-Pfad (15.12.2026)

Getestet wurde der Workflow **„Jassin – Grenzwerte ermitteln und vergleichen“** (n8n-ID `cSA4mgegNFkJXqjX`). Das ist die Version für echte Daten, ohne Testknoten. Die Eingänge kamen von außen, genau wie aus Flos Workflow, über den Eingang „Aufruf aus Flos Workflow“. Grundlage ist Flos echter Output vom 14.12. ([[flo_2026-0043.json]], Projekt 2026-0043, 6 Asbest-Messungen, simuliert).

- Eingänge: Ordner `eingaenge/`, gebaut mit `python eingaenge_bauen.py`
- Soll-Ergebnisse: `erwartung.json`

**Ergebnis: 13 von 13 Fällen wie erwartet. Kein Lauf hatte einen Fehler.**

| Fall | Was geprüft wird | Lauf | Ergebnis |
|---|---|---|---|
| A01 Flos Original | Zweck Kataster | #47 | 6× Prüfung erforderlich, Grund „kein Grenzwert“ ✔ |
| A02 Deklaration vollständig | Normalfall mit Merkmalen | #48 | 2 Befund (P-031, P-033), 4 Kein Befund, alle vollständig ✔ |
| A03 Deklaration ohne Merkmale | Klärung bei fehlenden Angaben | #49 | Negative Proben: Prüfung erforderlich, Grund „Angaben fehlen: …“. Positive bleiben Befund ✔ |
| A04 Parallelprobe | P-035 positiv, P-034 negativ | #50 | Beide Prüfung erforderlich, „Parallelprobe widersprüchlich“, Warnung PARALLELPROBE ✔ |
| A05 Zahlenwerte | PAK und PCB, < BG, unlesbar | #51 | 12,4 Kein Befund · 22 Befund (Warnung knapp an der Schwelle) · 4.800 Befund · PCB 86 Befund · < 0,5 Kein Befund · „siehe Anlage“ Prüfung erforderlich (WERT_UNLESBAR) ✔ |
| A06 Brandenburg | Potsdam, Landesregeln | #52 | Land BB erkannt. „Spuren“ bei geordnetem Rückbau: Kein Befund (Fallregel F02) ✔ |
| A07 Fallregeln und Warnsignale | Tankstelle, Brandspuren, alte Analyse, POP | #53 | PAK Prüfung erforderlich (F06). Warnung STICHWORT. HBCD Kein Befund + POP-Hinweis. Warnung ANALYSE_ALT ✔ |
| A08 Recherche-Agent | Unbekannte Stoffe PCP und Xylomethan-Q | #54 | 2 Agent-Läufe mit je 60 s Pause. PCP: Vorschlag 2.500 mg/kg mit Quelle, bleibt Prüfung erforderlich. Xylomethan-Q: nichts gefunden. 2 Kandidaten (agent, luecke) ✔ |
| A09 Korrektur gültig | PL korrigiert P-030 aus A02 | #55 | ok: true, Kandidat K-20261215-psdz1l offen ✔ |
| A10 Korrektur ungültig | Pflichtangaben fehlen | #55 | ok: false, 4 Fehler zurück, nichts gespeichert ✔ |
| Blanco bestätigt | Beide Kandidaten „nur für dieses Projekt“ | #57, #58 | 3 Regeln in gw_regeln (Fallregel H5, Parameter PCP, Grenzwert H2). Status beider Kandidaten „projekt“ ✔ |
| A11 Lernen Korrektur | A02 noch einmal | #59 | P-030 jetzt Prüfung erforderlich durch gelernte Fallregel. Kein FALL_NEU mehr ✔ |
| A12 Lernen Agent-Wert | PCP noch einmal | #60 | PCP Kein Befund mit gelerntem Grenzwert 2.500 mg/kg, **ohne** Agent-Aufruf ✔ |
| A13 anderes Projekt | Gilt die Korrektur nur in ANW-A02? | #61 | P-030 bleibt Kein Befund ✔ |

## Wie Blancos Bestätigung getestet wurde

Das Formular „Kandidaten prüfen“ wartet auf eine echte Eingabe. Von außen lässt es sich nicht ohne gültigen Link abschicken. Deshalb lief der Teil ab „Entscheidungen umsetzen“ in zwei Teilläufen (#57, #58). Blancos Antworten wurden dabei als Formulardaten mitgegeben. Das Formular selbst (Anzeige und Absenden) ist so **nicht** mitgetestet. Das am besten einmal von Hand im Browser machen.

## Aufräumen nach dem Test

Kurz vor dem Löschen lief A11 und A12 noch einmal zusammen (Lauf #62). Die gelernten Regeln griffen wieder: Korrektur-Regel bei ANW-A02, PCP-Grenzwert ohne Agent. Danach wurden alle Testeinträge gelöscht:
- **gw_regeln**: 3 Regeln gelöscht, Tabelle leer
- **gw_kandidaten**: 3 Kandidaten gelöscht, Tabelle leer
- **gw_faelle**: 16 Steckbriefe der Projekte `ANW-…` gelöscht. Übrig sind die 3 Steckbriefe aus Flos Projekt 2026-0043 (Lauf #45).

Zum Wiederholen: Eingänge neu bauen und die Läufe in derselben Reihenfolge starten. Danach wieder aufräumen.

## Nachtrag: Ablauf nach 3 Monaten und Projekt-Begrenzung (15.12.)

Zwei Änderungen sind danach umgesetzt (`kern.js`, `entscheidungen.js`) und in beiden Workflows aktiv (Test und Anwendung):
1. **Agent-Werte laufen nach 3 Monaten ab** (`AGENT_ABLAUF_TAGE = 90`). Ist Blancos Bestätigung älter, wird die Regel nicht mehr geladen. Dann ist der Stoff wieder eine Lücke, der Agent recherchiert neu, und Blanco bestätigt neu. Die alte Zeile bleibt als Verlauf in `gw_regeln` stehen. Korrekturen der PL laufen nicht ab.
2. **„Nur für dieses Projekt“ gilt bei Agent-Werten jetzt wirklich nur im Projekt** (Feld `projekte` an der Regel).

Test mit vier Test-Regeln für PCP: eine alte vom 01.08.2026 und eine neue vom 15.12.2026, nur für ANW-B01. Danach wurden sie gelöscht.

| Lauf | Projekt | Ergebnis |
|---|---|---|
| #63 | ANW-B01 | Alte Regel als abgelaufen übersprungen (2 Zeilen). Neue Regel greift: PCP Kein Befund, 2.500 mg/kg ✔ |
| #64 | ANW-B02 | Alte Regel abgelaufen, neue gilt hier nicht: PCP ist eine Lücke und geht an den Agenten ✔ |

## Nachtrag: Abschnitt 4 ohne Elouan (15.12., abends)

Elouan macht nur die Kostenrechnung, es gibt keine UI von ihm (Rückfrage 15.12.). Abschnitt 4 ist deshalb umgebaut:
- **Formular „PL meldet Korrektur“**: Die PL trägt die Korrektur selbst ein. Danach sieht sie auf der Abschlussseite, ob sie gespeichert wurde oder was fehlt.
- **Mail an Blanco**: Bei neuen Kandidaten (Korrektur der PL, Agent-Vorschlag, kein Grenzwert gefunden) wird eine Mail mit Link zu Blancos Formular vorbereitet. Der Gmail-Knoten ist **ausgeschaltet**, bis ein Konto verbunden und Blancos Adresse eingetragen ist.
- **Anwendung**: Die Weiche „Was soll passieren?“ fällt weg. Flos Aufruf geht direkt in die Bewertung. In der Test-Version bleibt sie für die Testfälle.

| Lauf | Was | Ergebnis |
|---|---|---|
| #65 | A14 PL-Formular gültig (ANW-C01) | Kandidat gespeichert, Abschlussseite „Korrektur gespeichert“, Mail vorbereitet ✔ |
| #66, #67 | A15 PL-Formular unvollständig (Begründung zu kurz, Grenzwert ohne Fundstelle) | nichts gespeichert, Abschlussseite nennt beide Fehler in Klartext ✔ |
| #68 | A02 über Flos Eingang ohne Weiche | wie vorher: 2 Befund, 4 Kein Befund, keine Mail ✔ |
| #69 | Blanco öffnet sein Formular | sieht die Korrektur der PL aus #65 ✔ |
| #70 | Xylomethan-Q über Flos Eingang | Agent findet nichts → Kandidat „luecke“, Mail an Blanco vorbereitet ✔ |
| #71 | Testlauf der Test-Version | 66 von 66 bestanden ✔ |

Die Läufe #65–#67 stehen in n8n auf „gestoppt“: Im Testlauf wartet die Abschlussseite auf einen Browser. Ich habe sie danach von Hand gestoppt. Im echten Betrieb sieht die PL die Seite sofort. Alle Testeinträge sind danach wieder gelöscht.
