---
typ: methodik
tags: [methodik, agent, vorlesung, checkliste, poc, dauerbetrieb]
quelle: "Pohland, IuK@WI WS26/27, AI-Agenten – Zu beachten (4 Folien)"
quelldateien:
  - "[[99 Quellen/Case & Vorlesung/IuKWI_WS2627 Agent Checkliste.pdf]]"
stand: 2026-12-05
---

# Checkliste für KI-Agenten (Vorlesung)

## Grenzen von KI-Agenten (Folie 2)
1. **Zuverlässigkeit:** Fehler in einem Schritt pflanzen sich über den ganzen Loop fort.
2. **Kosten & Latenz:** mehrere Modell- und Werkzeugaufrufe je Aufgabe machen die Ausführung langsamer und teurer.
3. **Sicherheit & Kontrolle:** Zugriff auf reale Werkzeuge braucht Grenzen, Freigaben und Überwachung.

## Fokus Kernfunktionen (Folie 3)
- K1 Aufgabe und Scope eng abgrenzen, **KPIs und Zielwerte** definieren
- K2 Spielregeln (Leitplanken) hinterlegen, auch festlegen, was **Out of Scope (OOS)** ist
- K3 Passendes Modell nach Tool-Calling, Latenz, Kosten, Hosting usw. auswählen
- K4 Agenten-Portfolio definieren
- K5 System-Prompt sauber formulieren: **Rolle, Vorgehen, Format, Eskalation**
- K6 Gedächtnis bewusst klein halten: **zusammenfassen statt sammeln**
- K7 **Harte Limits** für Durchläufe, Zeit und Budget
- K8 Testdaten möglichst aus echten Fällen (zumindest strukturell identisch), **Regressionstests bei Änderungen**

## Fokus Einbindung (Folie 4)
- E1 Einbindung im Geschäftsprozess klären
- E2 Tool-Portfolio definieren
- E3 **Schreibende Werkzeuge von lesenden trennen**
- E4 Wissen über interne und externe Quellen anbinden, **Antworten mit Fundstellen** (insbesondere bei externen Quellen)
- E5 **Menschliche Freigabe an den kritischen Stellen**
- E6 Testszenarien entwerfen und systematisch testen: Funktionalität, Performanz, Output, mit Bezug zu den KPIs
- E7 **Kein Big Bang, Rollout in Stufen: Schatten → Vorschlag → Teilautonomie → Vollbetrieb**
- E8 Organisatorische Verankerung für Betrieb und Weiterentwicklung
- E9 **Monitoring:** KPIs, Kosten, Fehlerquote

Die Kürzel K1–K8 und E1–E9 sind unsere, nicht die des Dozenten; die Reihenfolge kann von der Folie abweichen. Abgleich mit unserem Stand: [[Prüfraster Dauerbetrieb]].

Siehe auch: [[Impuls 3 – Einbettung KI-Agent]], [[KI-Governance & EU AI Act]], [[Leitplanken für KI-Agenten]]
