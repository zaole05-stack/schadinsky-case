---
typ: methodik
tags: [methodik, governance, ai-act, recht, dauerbetrieb, vorlesung]
quelle: "Pohland, IuK@WI WS26/27, KI-Governance etablieren (4 Folien)"
quelldateien:
  - "[[99 Quellen/Case & Vorlesung/IuKWI_WS2627 KI Governance.pdf]]"
stand: 2026-12-05
---

# KI-Governance & EU AI Act (Vorlesung)

**Definition:** Rahmen aus Rollen, Regeln, Prozessen und Kontrollen, der sicherstellt, dass KI wirksam, rechtskonform und verantwortungsvoll eingesetzt wird. **Ziele:** Wertbeitrag sichern, Risiken beherrschen, Vertrauen schaffen, Skalierung ermöglichen.

## Drei Ebenen (Folie 2)
| Ebene | Wer | Aufgaben |
|---|---|---|
| Strategisch | KI-Board / Lenkungskreis | KI-Strategie und Leitlinien, Risikobereitschaft, Budget und Prioritäten im Portfolio |
| Taktisch | KI-Center of Excellence | Standards, Richtlinien, Werkzeuge; Use Cases bewerten, Risiken klassifizieren; **KI-Inventar** (Register aller Systeme und Agenten) |
| Operativ | Fachbereiche, Produktteams | Use Cases umsetzen und betreiben; Human-in-the-Loop und Monitoring; Vorfälle melden, Feedback zurückspielen |

Die taktische Ebene trägt meist ein CoE oder ein Programm (Bezug zu den vier Organisationsformen in [[Impuls 3 – Einbettung KI-Agent]]).

## EU AI Act: vier Risikoklassen und Fristen (Folie 3, Stand Dezember 2026)
| Klasse | Folge | Beispiel |
|---|---|---|
| Unannehmbar | verboten | Social Scoring |
| Hoch | strenge Pflichten | Personalauswahl, Kredit |
| Begrenzt | Transparenzpflichten | Chatbots |
| Minimal | keine besonderen Pflichten | Spamfilter |

| Datum | Was gilt |
|---|---|
| 01.08.2024 | Inkrafttreten |
| 02.02.2025 | Verbote (Art. 5) und **KI-Kompetenz (Art. 4)** |
| 02.08.2025 | Pflichten für GPAI-Modelle |
| 02.08.2026 | Transparenzpflichten (Art. 50) |
| 02.12.2026 | neue Verbote (Art. 5), u. a. intime Deepfakes |
| 02.12.2027 | Hochrisiko-KI nach Anhang III (z. B. HR, Kredit, Bildung) |
| 02.08.2028 | Hochrisiko-KI in regulierten Produkten (Anhang I) |

Standards zur Orientierung: **ISO/IEC 42001** (KI-Managementsystem, zertifizierbar), **NIST AI RMF** (Govern, Map, Measure, Manage).

## Lebenszyklus mit Kontrollpunkten (Folie 4)
| Phase | Kontrollpunkte | Wer |
|---|---|---|
| 1 Idee & Antrag | Use Case mit Ziel und KPI; Eintrag ins KI-Inventar; verantwortliche Person benennen | Fachbereich |
| 2 Bewertung | Risikoklasse nach AI Act; Datenschutz, IT-Sicherheit, Urheberrecht prüfen | KI-CoE mit Datenschutz und IT-Sicherheit |
| 3 Freigabe | Gate durch CoE bzw. KI-Board; Rechte der Werkzeuge festlegen (**Least Privilege**); **Testset und Abnahmekriterien** | KI-CoE bzw. KI-Board |
| 4 Betrieb | Human-in-the-Loop an kritischen Stellen; Monitoring von Qualität, Kosten, Vorfällen; **Protokollierung (Traces)** | Produktteam und Fachbereich |
| 5 Review | regelmäßige Re-Evaluation mit dem Testset; anpassen, skalieren oder stilllegen | KI-CoE mit Fachbereich |

## Übertragen auf Schadinsky `[eigene Einordnung, ungeprüft]`
- **Risikoklasse:** Ein Workflow, der Laborwerte in einen Berichtsentwurf überträgt und vom PL freigegeben wird, fällt unter keines der Hochrisiko-Beispiele der Folie. Vermutlich **minimales Risiko**. **Recherche 05.12. bestätigt** (Gesetzestext, Stufe A): weder Anhang I noch Anhang III; offen nur Art. 50 Abs. 2, falls das Modell eigene Bewertungstexte schreibt. Details: [[EU AI Act – Einordnung PoC]].
- **Art. 4 KI-Kompetenz gilt schon seit 02.02.2025** (Folie) und trifft laut Recherche jeden Anbieter und Betreiber von KI-Systemen ([[EU AI Act – Einordnung PoC]]; seit 27.07.2026 abgeschwächt auf „Maßnahmen ergreifen“), auch die inoffizielle ChatGPT-Nutzung heute (GF 1B 3.3a). Passt zur geplanten Ein-Seiten-KI-Regel (GF 1B 3.3b).
- **Drei Ebenen bei 17–18 Personen:** strategisch = GF, taktisch = CFO (Regeln, Verträge, Inventar) mit externem Datenschutzberater, operativ = Blanco und PL. Belegt sind die Rollen in [[Leitplanken für KI-Agenten]] §7–§9 (GF 1B 3.2a, GF 1B 3.3b, GF 2B 1.4b); die Zuordnung zu den Ebenen ist unsere.

Siehe auch: [[Checkliste für KI-Agenten]], [[Prüfraster Dauerbetrieb]]
