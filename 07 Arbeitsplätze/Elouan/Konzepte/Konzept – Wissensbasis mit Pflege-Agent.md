---
typ: konzept
tags: [arbeitsplatz, elouan, konzept, wissensbasis, eb2, stufe-1a, pflege-agent, entwurf]
besitzer: Elouan
stand: 2026-11-28
status: entwurf, ungeprüft
einordnung: "Ausarbeitung von EB2 (Entscheidungslog #10) und Stufe 1a im Konzept B2 (#12). PoC bleibt K1."
---

# Konzept – Wissensbasis mit Pflege-Agent

Zurück: [[Arbeitsplatz Elouan]] · Problem: [[Idee – Wissensbasis aus Outlook]]

> [!warning] Entwurf aus dem Grill-Gespräch vom 28.11.2026
> Nicht vom Prüfer gelesen. Simulierte Aussagen gibt es hier keine. Was nicht belegt ist, steht als *Annahme* oder *offen* da.

## Einordnung
- Arbeitet **EB2 Vorschriften- und Wissensrecherche** aus ([[Entscheidungslog]] #10) und ist **Stufe 1a** im [[Konzept B2 – Bürozeit der PL senken]] (#12).
- **Der PoC bleibt K1** (Bericht). Diese Wissensbasis ist ein Baustein für den Bericht und den Dauerbetrieb, nicht der PoC.
- **Neu gegenüber #12:** EB2 bekommt einen agentischen Kern, den Pflege-Agenten. Der Agent kann den „KI-Paten“ aus #9 ersetzen, der Korrekturen bisher monatlich von Hand übernehmen sollte.

## Ziel
Blanco und der Abfall-Kollege werden seltener unterbrochen. Die PL bekommen schnell eine fundierte Antwort. Ist sich das System nicht sicher, sagt es das.
- Rückfragen: ~10 am Tag an Blanco (BL 1B 1.7b), „meistens bei mir oder beim erfahrenen Abfall-Kollegen“ (Volltext BL It. 1 Z. 298)
- Prüfkriterien nur „im Kopf und als halb gepflegte Word-Datei“ (Volltext BL It. 1 Z. 465)

## Aufbau: zwei Schichten
| Schicht | Inhalt | Quelle | Pflege |
|---|---|---|---|
| **Regeln** | Vorschriften, Grenzwerte, Merkblätter | TRGS, LAGA-Mitteilungen, Vollzugshinweise der Senatsverwaltung, Merkblätter der SBB (Volltext BL It. 1 Z. 303) | wöchentliche Prüfung auf Änderungen |
| **Erfahrung** | Prüfkriterien, Einstufungen, Absprachen, Altgutachten | Mails, freigegebene Berichte, Blancos Korrekturen | Pflege-Agent, Bestätigung über die Freigabe |

Die Regeln-Schicht wird zuerst aufgebaut, weil der Agent gegen sie prüft.

## Wie Wissen hineinkommt
1. **Grundstock:** Mails aus Outlook, gefiltert **vor** der KI mit festen Regeln: nur Mails von Blanco und dem Abfall-Kollegen an PL, mit Projektnummer im Betreff, ohne Bundesobjekte, ohne Personalthemen. Das CRM bringt wenig („kaum gepflegt“, S25).
2. **Laufend, ohne Zusatzaufwand:**
   - freigegebene Berichte
   - **Blancos Korrekturen, schriftlich in Word** (Kommentare oder Änderungsverfolgung). Blanco fordert selbst, dass ein Agent „aus Korrekturen lernt“ (BL 1A 1.5).
   - jede Frage, die die Wissensbasis nicht beantworten konnte, samt Blancos Antwort
3. **Keine zusätzlichen Felder** in bauAV oder anderswo. Das System liest, was ohnehin entsteht.

## Kennzeichnung (Ampel)
Alle Einträge werden angezeigt, jeder mit Quelle, Datum und Status:
- **grün:** von Blanco bestätigt, entweder durch eine Stichprobe oder durch eine Freigabe ohne Korrektur an dieser Stelle
- **gelb:** vom Agenten gegen die aktuelle Vorschrift geprüft. Das heißt nicht „richtig“.
- **grau:** Erfahrungswissen, ungeprüft. Wird angezeigt, weil Erfahrungswissen wichtig und nicht automatisch falsch ist.

Die Haftung bleibt beim PL (GF 1A 1.2).

## Nutzung
- Die Frage geht zuerst an die Wissensbasis, über Teams oder Outlook, auch auf der Baustelle („Teams und Outlook auf allen Geräten“, Volltext BL It. 1 Z. 521).
- Gibt es keine Antwort, geht die Frage automatisch an Blanco. Seine Antwort fließt zurück.
- **Blanco spielt mit:** Bei direkten Fragen verweist er auf die Wissensbasis bzw. antwortet über sie. Manche wollen die Antwort lieber von der Person. Das bleibt erlaubt, die Antwort muss aber festgehalten werden.

## Agent oder Workflow
| Teil | Einordnung |
|---|---|
| Suche und Antwort mit Quelle und Ampel | Workflow (RAG) |
| Weiterleitung an Blanco bei fehlender Antwort | Workflow |
| Wöchentliche Prüfung der amtlichen Quellen | Workflow |
| **Bei einer Änderung: Welche Einträge betrifft sie, was folgt daraus?** | **Agent** |
| **Mails, Berichte und Korrekturen lesen: Ist das wiederverwendbares Wissen, gibt es den Eintrag schon, widerspricht er einem anderen?** | **Agent** |

**Der Kern ist die Pflege, nicht die Antwort.** Daran hängt, ob die Antworten stimmen. CRM und Checkliste sind an der Pflege gescheitert (S25; W1 als Ursache abgeleitet).

Ob ein neuer Grenzwert eine Einstufung ändert, ist eine fachliche Bewertung. Die bleibt bei Blanco (Leitplanken, Abschnitt 1).

## Leitplanken
| Leitplanke | Umsetzung | Stand |
|---|---|---|
| Server in der EU, AV-Vertrag, kein Training (CFO 2B 1.3b) | AWS Bedrock mit `eu.`-Profil, nicht Claude Team | [[Claude Team – AVV und Datenstandort]], ungeprüft |
| Personalthemen tabu (CFO 2B 1.3b), Bundesobjekte raus (BL 2B 1.5) | fester Filter vor der KI | Projektnummer im Betreff: **offen** |
| Keine Eingriffe in bauAV (GF 2B 1.4a) | nur Microsoft 365; bauAV höchstens später über CSV/Excel-Export | [[bauAV – Schnittstellen für KI]] |
| Fehlerquote darf nicht steigen (CFO 2B 1.5) | Ampel, Regeln-Schicht zuerst, Bestätigung über die Freigabe | Messung offen |
| Lizenzen ≤ 1.000 €/Monat (CFO 1C 1.1) | Kosten pro Lauf | **offen** (Mengen fehlen) |

## Nutzen
| Posten | Stunden pro Jahr | Stand |
|---|---|---|
| Rückfragen an Blanco, beide Seiten | 383–767 h, bei 30 %: 115–230 h | errechnet mit Annahme 5–10 min (Ann.7, [[Problemkosten]]) |
| Wiedereinstieg nach einer Unterbrechung | nicht beziffert | Recherche offen |
| Vorschriften-Recherche aller PL („Schnitzeljagd“, GF 1C 1.2) | nicht beziffert | Frage an GF/BL |
| Wartezeit der PL | keine Arbeitszeit, nicht gezählt | abgeleitet, Gegenerklärung Aufgabenwechsel |

**Allein erreicht das Konzept die 400 h nicht.** Darum ist es ein Baustein und kein PoC.

## Offen
**Fragen für die nächste Runde** (an den Fragen-Agenten, Regel: nur Fehlendes oder Widersprüche):
1. BL: Wie halten Sie Korrekturen bei der Freigabe heute fest: in Word, mündlich oder auf Papier?
2. BL: Wären Sie bereit, Rückfragen über ein System statt direkt zu beantworten?
3. GF/BL: Wie viele Stunden pro Woche sucht ein PL nach Vorschriften?
4. BL/CFO: Tragen Projektmails eine Projektnummer im Betreff?
5. CFO/BL: Hersteller, Version und Zusatzmodule der bauAV?

**Weitere offene Punkte:**
- Recherche: Was kostet eine Unterbrechung, inklusive Wiedereinstieg? (nur wissenschaftliche Quellen)
- Kosten pro Lauf auf Bedrock EU, sobald Mengen bekannt sind
- Liegen die Berichte auf einem lokalen Server oder in SharePoint? (CFO Z. 50 gegen Z. 153)
- Prüfer: diese Notiz, [[Claude Team – AVV und Datenstandort]], [[bauAV – Schnittstellen für KI]]
