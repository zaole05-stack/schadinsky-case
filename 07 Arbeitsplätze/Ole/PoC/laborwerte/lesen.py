"""Lesen des Laborberichts (Bauplan Aufgabe 9).

Zwei austauschbare Leser mit gleicher Rückgabe (Kopf, [GelesenerWert]):
- lies_referenz: liest die Textfassung des Testsatzes, ohne Modell (Kontrolle der festen Regeln)
- lies_claude:   schickt die PDF an die Claude-API und bekommt JSON nach festem Schema

Das Modell liest nur ab. Es bewertet nichts; die Ampel vergibt fester Code (ampel.py).
"""
from __future__ import annotations

import base64
import json
import re
from pathlib import Path

from .einlesen import KENNZEILE, kopf_aus_dict, werte_aus_liste
from .modell import GelesenerWert, Kopf

# USD je 1 Mio. Token (Eingabe, Ausgabe), Stand Skill claude-api, 03.12.2026
PREISE = {
    "claude-opus-5-5": (4.0, 20.0),
    "claude-sonnet-5-5": (2.0, 10.0),
    "claude-haiku-5-5": (0.10, 0.50),
}
STANDARD_PREIS = (4.0, 20.0)  # unbekanntes Modell: teuerster Satz, damit nichts zu billig aussieht


class LeseFehler(Exception):
    pass


# ---------- Referenzleser ----------

def lies_referenz(p: Path) -> tuple[Kopf, list[GelesenerWert]]:
    seite, kopf, roh = 0, {}, []
    for z in p.read_text(encoding="utf-8-sig").splitlines():
        if z.startswith(KENNZEILE):
            continue
        if m := re.match(r"=+ Seite (\d+) =+", z.strip()):
            seite = int(m.group(1))
            continue
        for feld, key in (("Objekt:", "objekt"), ("Auftrag:", "auftrag"), ("Labor:", "labor")):
            if z.startswith(feld):
                kopf[key] = z.split(":", 1)[1].strip()
        if m := re.search(r"Bestimmungsgrenze (.+?): ([\d,]+)", z):
            namen = [n.strip() for n in m.group(1).split(" und ")]
            kopf["bestimmungsgrenzen"] = [{"parameter": _langname(n), "wert": m.group(2)} for n in namen]
        teile = [t.strip() for t in z.split(" | ")]
        if len(teile) == 5 and teile[0] != "Probe (Kunde)":
            roh.append({"probe": teile[0], "parameter": teile[2], "roh": teile[3], "einheit": teile[4], "seite": seite})
    return kopf_aus_dict(kopf), werte_aus_liste(roh, p.name)


def _langname(kurz: str) -> str:
    return {"PAK": "PAK (EPA 16)", "PCB": "PCB (Summe 6)"}.get(kurz, kurz)


# ---------- Claude-Leser ----------

SCHEMA = {
    "type": "object",
    "additionalProperties": False,
    "required": ["kopf", "werte"],
    "properties": {
        "kopf": {
            "type": "object",
            "additionalProperties": False,
            "required": ["objekt", "auftrag", "labor", "bestimmungsgrenzen"],
            "properties": {
                "objekt": {"type": "string"},
                "auftrag": {"type": "string"},
                "labor": {"type": "string"},
                "bestimmungsgrenzen": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "additionalProperties": False,
                        "required": ["parameter", "wert"],
                        "properties": {"parameter": {"type": "string"}, "wert": {"type": "string"}},
                    },
                },
            },
        },
        "werte": {
            "type": "array",
            "items": {
                "type": "object",
                "additionalProperties": False,
                "required": ["probe", "parameter", "roh", "einheit", "seite"],
                "properties": {
                    "probe": {"type": "string"},
                    "parameter": {"type": "string"},
                    "roh": {"type": "string"},
                    "einheit": {"type": "string"},
                    "seite": {"type": "integer"},
                },
            },
        },
    },
}

ANWEISUNG = """Du liest einen Laborprüfbericht (Schadstoffuntersuchung) ab. Du bewertest nichts.

Gib zurück:
- kopf: Objekt, Auftragsnummer und Labor genau wie im Bericht. Bestimmungsgrenzen je Parameter,
  falls genannt (Parameter mit vollem Namen wie in der Ergebnistabelle, Wert als Text).
- werte: jede Zeile der Ergebnistabelle(n) als eigenes Element.
  probe = Probenbezeichnung des Kunden genau wie gedruckt (nicht die Labornummer, nichts ergänzen),
  parameter = wie gedruckt, roh = Ergebnis genau wie gedruckt (z. B. "< 0,5", "n. n.", "4.800"),
  einheit = wie gedruckt, seite = Seitenzahl der PDF, auf der die Zeile steht.

Regeln: Nichts umrechnen, nichts runden, keine Werte erfinden. Unleserliches als Text übernehmen,
wie es dasteht. Fehlt eine Angabe im Kopf, leeren Text zurückgeben."""


def _kosten(modell: str, ein: int, aus: int) -> float:
    pe, pa = PREISE.get(modell, STANDARD_PREIS)
    return round(ein / 1e6 * pe + aus / 1e6 * pa, 6)


def lies_claude(pdf: Path, client=None, modell: str = "claude-opus-5-5", effort: str = "low"
                ) -> tuple[Kopf, list[GelesenerWert], dict]:
    if client is None:
        import anthropic  # Schlüssel nur aus der Umgebungsvariable ANTHROPIC_API_KEY
        client = anthropic.Anthropic()
    daten = base64.standard_b64encode(Path(pdf).read_bytes()).decode("ascii")
    format_ = {"effort": effort, "format": {"type": "json_schema", "schema": SCHEMA}}
    # Ältere SDK-Fassungen (z. B. in Langflow) kennen output_config noch nicht: dann roh mitschicken.
    import inspect
    try:
        kennt = "output_config" in inspect.signature(client.messages.create).parameters
    except (TypeError, ValueError):
        kennt = False
    extra = {"output_config": format_} if kennt else {"extra_body": {"output_config": format_}}
    antwort = client.messages.create(
        model=modell,
        max_tokens=16000,
        system=ANWEISUNG,
        messages=[{
            "role": "user",
            "content": [
                {"type": "document", "source": {"type": "base64", "media_type": "application/pdf", "data": daten}},
                {"type": "text", "text": "Lies diesen Laborbericht nach dem Schema ab."},
            ],
        }],
        **extra,
    )
    if antwort.stop_reason not in ("end_turn", "stop_sequence"):
        raise LeseFehler(f"Modell hat nicht sauber beendet: stop_reason={antwort.stop_reason}")
    text = "".join(b.text for b in antwort.content if getattr(b, "type", "") == "text")
    try:
        d = json.loads(text)
        kopf = kopf_aus_dict(d["kopf"])
        werte = werte_aus_liste(d["werte"], Path(pdf).name)
    except (json.JSONDecodeError, KeyError, TypeError, ValueError) as e:
        raise LeseFehler(f"Antwort ist kein gültiges JSON nach Schema: {e}") from e
    ein, aus = antwort.usage.input_tokens, antwort.usage.output_tokens
    info = {"modell": getattr(antwort, "model", modell), "effort": effort, "input_tokens": ein,
            "output_tokens": aus, "kosten_usd": _kosten(modell, ein, aus)}
    return kopf, werte, info
