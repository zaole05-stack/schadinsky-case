"""Baut den Grenzwert-Pfad in Flos Workflow "Schadinsky - F00 - erster Durchlauf" ein.

Aufruf:  python einbauen.py "<Pfad zu Flos Workflow-JSON>" <Workflow-ID von "Jassin – Grenzwerte ermitteln und vergleichen">
Ergebnis: "Schadinsky – F00 – mit Grenzwert-Pfad (Jassin).json". Flos Original bleibt unverändert.

Was sich ändert:
- Entfernt: Grenzwerte laden, Grenzwerte CSV einlesen, Messungen mit Grenzwerten verbinden, Messungen nach Testregeln bewerten.
- Neu: Objektdaten F00 laden und einlesen, Objektdaten an Messungen hängen (Merge), Objektadresse anhängen (Code),
  Grenzwert-Pfad (Jassin) (Execute Workflow). Danach geht es wie bisher mit "Messungen je Probe zusammenfassen" weiter.
"""
import json
import sys
import uuid
from pathlib import Path

HIER = Path(__file__).resolve().parent
QUELLE = Path(sys.argv[1])
JASSIN_ID = sys.argv[2]
ZIEL = HIER / "Schadinsky – F00 – mit Grenzwert-Pfad (Jassin).json"

ENTFERNEN = {"Grenzwerte laden", "Grenzwerte CSV einlesen", "Messungen mit Grenzwerten verbinden", "Messungen nach Testregeln bewerten"}
EINGABEN = "07 Arbeitsplätze/Ole/Konzepte/Testsätze/Bericht-Klärfälle/eingaben/F00/"

wf = json.loads(QUELLE.read_text(encoding="utf-8"))
nodes = [n for n in wf["nodes"] if n["name"] not in ENTFERNEN]
for n in nodes:
    n.pop("credentials", None)          # Zugang aus Flos Konto, im eigenen n8n neu wählen

vorlage = next(n for n in wf["nodes"] if n["name"] == "Grenzwerte laden")


def knoten(name, typ, version, pos, parameter):
    return {"parameters": parameter, "id": str(uuid.uuid5(uuid.NAMESPACE_URL, "jassin-einbau/" + name)),
            "name": name, "type": typ, "typeVersion": version, "position": pos}


laden = json.loads(json.dumps(vorlage))
laden.update({"name": "Objektdaten F00 laden", "id": str(uuid.uuid5(uuid.NAMESPACE_URL, "jassin-einbau/objektdaten")),
              "position": [224, 48]})
laden["parameters"]["filePath"] = EINGABEN + "objektdaten_F00.txt"
laden.pop("credentials", None)

nodes += [
    laden,
    knoten("Objektdaten einlesen", "n8n-nodes-base.extractFromFile", 1.2, [432, 48],
           {"operation": "text", "destinationKey": "objekttext", "options": {}}),
    knoten("Objektdaten an Messungen hängen", "n8n-nodes-base.merge", 3.3, [1072, -96],
           {"mode": "combine", "combineBy": "combineAll", "options": {}}),
    knoten("Objektadresse anhängen", "n8n-nodes-base.code", 2, [1296, -96], {
        "mode": "runOnceForEachItem",
        "jsCode": "// Adresse aus den Objektdaten lesen, damit der Grenzwert-Pfad das Bundesland kennt.\n"
                  "const { objekttext, ...messung } = $json;\n"
                  "const zeile = String(objekttext ?? '').split(/\\r?\\n/).find(z => /^Adresse:/i.test(z.trim()));\n"
                  "return { json: { ...messung, objekt_adresse: zeile ? zeile.split(':').slice(1).join(':').trim() : null, zweck: 'abfall' } };"}),
    knoten("Grenzwert-Pfad (Jassin)", "n8n-nodes-base.executeWorkflow", 1.2, [1520, -96], {
        "workflowId": {"__rl": True, "value": JASSIN_ID, "mode": "id"},
        "options": {"waitForSubWorkflow": True}}),
]
for n in nodes:
    if n["name"] == "Messungen je Probe zusammenfassen":
        n["position"] = [1744, -96]
    if n["name"] == "Berichtsentwurf F00 erstellen":
        n["position"] = [1968, -96]
        n["parameters"]["jsCode"] = n["parameters"]["jsCode"].replace(
            "testregeln: 'grenzwerte.csv'", "grenzwerte: 'Regeltabelle BE/BB (Jassin), Stand siehe grenzwert_stand je Messung'")

con = {k: v for k, v in wf["connections"].items() if k not in ENTFERNEN}
for quelle, ausg in con.items():
    for art, listen in ausg.items():
        for liste in listen:
            liste[:] = [z for z in liste if z["node"] not in ENTFERNEN]


def c(ziel, index=0):
    return {"node": ziel, "type": "main", "index": index}


trigger = next(n["name"] for n in nodes if n["type"] == "n8n-nodes-base.manualTrigger")
con[trigger]["main"][0].append(c("Objektdaten F00 laden"))
con["Objektdaten F00 laden"] = {"main": [[c("Objektdaten einlesen")]]}
con["Objektdaten einlesen"] = {"main": [[c("Objektdaten an Messungen hängen", 1)]]}
con["Messungen mit mobiplan-Probendaten ergänzen"] = {"main": [[c("Objektdaten an Messungen hängen", 0)]]}
con["Objektdaten an Messungen hängen"] = {"main": [[c("Objektadresse anhängen")]]}
con["Objektadresse anhängen"] = {"main": [[c("Grenzwert-Pfad (Jassin)")]]}
con["Grenzwert-Pfad (Jassin)"] = {"main": [[c("Messungen je Probe zusammenfassen")]]}

wf.update({"name": "Schadinsky – F00 – mit Grenzwert-Pfad (Jassin)", "nodes": nodes, "connections": con})
for k in ("id", "versionId", "meta", "active", "tags", "pinData"):
    wf.pop(k, None)
ZIEL.write_text(json.dumps(wf, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"geschrieben: {ZIEL.name} ({len(nodes)} Knoten)")
