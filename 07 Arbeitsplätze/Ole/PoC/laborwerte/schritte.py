"""Der Gesamtlauf in einzelnen Schritten.

Jeder Schritt nimmt einen "Zustand" (reines dict, als JSON speicherbar) und gibt ihn erweitert zurück.
So können lauf.py und die Langflow-Bausteine dieselben Schritte nutzen, ohne die Regeln doppelt zu haben.
"""
from __future__ import annotations

import json
from dataclasses import asdict
from pathlib import Path

from . import lesen
from .ampel import pruefe_doppelte, pruefe_grenzwert, pruefe_parallelen
from .ausgabe import ergebnis_dict, schreibe_entwurf, schreibe_pruefblatt
from .einlesen import _zeilen, lade_auftrag, lade_grenzwerte, lade_mobiplan, lade_objektdaten
from .formal import kopffelder, pruefe_kopf, pruefe_vollstaendigkeit
from .modell import FARBEN, GelesenerWert, Hinweis, Kopf, Wert
from .werte import normalisiere
from .zuordnung import ordne_zu, probenliste


# ---------- Hilfen: Zustand <-> Objekte ----------

def _unterlagen(z: dict):
    o = Path(z["fallordner"])
    f = z["fall"]
    return (lade_mobiplan(o / f"mobiplan_{f}.csv"), lade_auftrag(o / f"laborauftrag_{f}.csv"),
            lade_objektdaten(o / f"objektdaten_{f}.txt"), lade_grenzwerte(Path(z["gemeinsam"]) / "grenzwerte.csv"))


def _werte(z: dict) -> list[Wert]:
    return [Wert(**w) for w in z.get("werte", [])]


def _hinweise(z: dict) -> list[Hinweis]:
    return [Hinweis(**h) for h in z.get("hinweise", [])]


def _kopf(z: dict) -> Kopf | None:
    return Kopf(**z["kopf"]) if z.get("kopf") else None


def _mit(z: dict, **neu) -> dict:
    return {**z, **neu}


# ---------- Schritte ----------

def schritt_laden(fallordner: Path, gemeinsam: Path) -> dict:
    """1 Unterlagen laden: prüft, ob alles da ist, und meldet eine Grenzwerttabelle ohne Stand."""
    z = {"fall": Path(fallordner).name, "fallordner": str(fallordner), "gemeinsam": str(gemeinsam),
         "kopf": None, "gelesen": [], "werte": [], "hinweise": [], "info": {}}
    proben, auftrag, objekt, gw = _unterlagen(z)
    hinweise = []
    if not gw.stand:
        hinweise.append(asdict(Hinweis("GRENZWERTE_OHNE_STAND", "grenzwerte", "rot",
                                       "Grenzwerttabelle hat keinen Stand. Ist sie aktuell?")))
    return _mit(z, hinweise=hinweise, uebersicht={
        "proben": len(proben), "auftragszeilen": len(auftrag), "objekt": objekt.get("Objektname"),
        "grenzwerte": list(gw.zeilen), "grenzwerte_stand": gw.stand})


def schritt_gelesen(z: dict, gelesen) -> dict:
    """2 Ergebnis des Lesers übernehmen. gelesen: (Kopf, Werte[, info]) oder None bei Lesefehler."""
    if gelesen is None:
        h = Hinweis("LESEFEHLER", "laborbericht", "rot", "Laborbericht konnte nicht gelesen werden.")
        return _mit(z, hinweise=z["hinweise"] + [asdict(h)])
    info = gelesen[2] if len(gelesen) > 2 else {"leser": "referenz"}
    return _mit(z, kopf=asdict(gelesen[0]), gelesen=[asdict(g) for g in gelesen[1]], info=info)


def schritt_zuordnen(z: dict) -> dict:
    """3 Werte verstehen (Zahl, < BG, n. n., nachgewiesen) und Proben aus mobiplan zuordnen."""
    proben, *_ = _unterlagen(z)
    werte = [normalisiere(GelesenerWert(**g)) for g in z["gelesen"]]
    neu = ordne_zu(werte, proben)
    return _mit(z, werte=[asdict(w) for w in werte], hinweise=z["hinweise"] + [asdict(h) for h in neu])


def schritt_ampel(z: dict) -> dict:
    """4 Grenzwertvergleich, doppelte Werte, Parallelproben."""
    proben, _, _, gw = _unterlagen(z)
    werte = _werte(z)
    kopf = _kopf(z)
    pruefe_doppelte(werte)
    for w in werte:
        pruefe_grenzwert(w, gw)
    pruefe_parallelen(werte, proben, gw, kopf.bestimmungsgrenzen if kopf else {})
    return _mit(z, werte=[asdict(w) for w in werte])


def schritt_formal(z: dict) -> dict:
    """5 Kopfdaten gegen Objekt, Altbericht-Baustein, Vollständigkeit (Auftrag, Fotos)."""
    proben, auftrag, objekt, _ = _unterlagen(z)
    werte = _werte(z)
    kopf = _kopf(z)
    kt = Path(z["fallordner"]) / f"kopfteil_{z['fall']}.txt"
    kopfteil = "\n".join(_zeilen(kt)) if kt.exists() else ""
    neu = pruefe_kopf(kopf, objekt, kopfteil) if kopf else []
    neu += pruefe_vollstaendigkeit(werte, auftrag, proben, None)
    return _mit(z, werte=[asdict(w) for w in werte], hinweise=z["hinweise"] + [asdict(h) for h in neu])


def schritt_ausgabe(z: dict, ausgabe: Path) -> dict:
    """6 Word-Entwurf, Prüfblatt und JSON schreiben."""
    proben, _, objekt, gw = _unterlagen(z)
    werte, hinweise, kopf, fall = _werte(z), _hinweise(z), _kopf(z), z["fall"]
    reihenfolge = {p.probe: i for i, p in enumerate(proben)}
    werte.sort(key=lambda w: (reihenfolge.get(w.probe, 999), w.seite))
    felder = kopffelder(objekt)
    if kopf:
        felder["Labor"] = kopf.labor or "–"
    ausgabe = Path(ausgabe)
    ausgabe.mkdir(parents=True, exist_ok=True)
    erg = ergebnis_dict(fall, werte, hinweise, z.get("info", {}))
    (ausgabe / f"{fall}.json").write_text(json.dumps(erg, ensure_ascii=False, indent=2), encoding="utf-8")
    schreibe_entwurf(ausgabe / f"{fall}_entwurf.docx", felder, probenliste(proben), werte, gw)
    schreibe_pruefblatt(ausgabe / f"{fall}_pruefblatt.docx", fall, werte, hinweise, z.get("info", {}))
    return _mit(z, werte=[asdict(w) for w in werte], ausgabe=str(ausgabe))


def pruefblatt_text(z: dict) -> str:
    """Prüfblatt als Markdown für die Anzeige (z. B. im Langflow-Chat)."""
    eintraege = [(h["ampel"], h["code"], h["ort"], h["text"]) for h in z["hinweise"] if h["ampel"] != "gruen"]
    eintraege += [(w["datenampel"], w["grundcode"] or "", f"{w['probe']}/{w['parameter']}",
                   f"Wert „{w['roh']}“ ({w['dokument']}, S. {w['seite']})")
                  for w in z["werte"] if w["datenampel"] != "gruen"]
    eintraege.sort(key=lambda e: -FARBEN.index(e[0]))
    zeichen = {"rot": "🔴 rot", "gelb": "🟡 gelb", "gruen": "🟢 grün"}
    n = {f: sum(w["datenampel"] == f for w in z["werte"]) for f in FARBEN}
    zeilen = [f"## Prüfblatt {z['fall']}",
              f"{len(z['werte'])} Werte: {n['gruen']} grün, {n['gelb']} gelb, {n['rot']} rot. "
              "Befund und Ampel sind getrennt: Die Ampel sagt, ob man den Daten trauen kann.", "",
              "| Ampel | Code | Ort | Was ist los |", "|---|---|---|---|"]
    zeilen += [f"| {zeichen[a]} | {c} | {o} | {t} |" for a, c, o, t in eintraege] or ["| – | – | – | nichts zu klären |"]
    zeilen += ["", "### Alle Werte", "| Probe | Raum | Parameter | Ergebnis | Befund | Ampel | Fundstelle |",
               "|---|---|---|---|---|---|---|"]
    zeilen += [f"| {w['probe']} | {w['raum'] or '–'} | {w['parameter']} | {w['roh']}{'' if w['einheit'] in ('–', '-', '') else ' ' + w['einheit']} | "
               f"{'ja' if w['befundmarke'] else 'nein'} | {zeichen[w['datenampel']]} | S. {w['seite']} |"
               for w in z["werte"]]
    if z.get("ausgabe"):
        zeilen += ["", f"Word-Entwurf und Prüfblatt: `{z['ausgabe']}`"]
    if z.get("info"):
        zeilen += [f"Lauf: {z['info']}"]
    return "\n".join(zeilen)
