#!/usr/bin/env python3
"""Chat-Sammler für das Tool-Inventar.

Liest die lokalen Claude-Code- und Codex-Sitzungen, die in DIESEM Repo
gelaufen sind, und hält nur die Stellen fest, an denen über ein Tool oder
KI-Modell gesprochen wird. Ergebnis: `.github/tool-inventar/chats/<Person>.json`.
Das wird mit dem nächsten Commit hochgeladen; `tool_inventar.py` fasst es zusammen.

- Nur Text von Nutzer und KI, keine Tool-Ausgaben, keine Dateiinhalte.
- Nur kurze Auszüge um den Begriff, Schlüssel und Tokens werden geschwärzt.
- Läuft automatisch als Claude-Code-Hook (siehe .claude/settings.json).
  Codex-Nutzer: `python3 .github/tool-inventar/chat_sammler.py` von Hand.
- Wer bin ich? Umgebungsvariable TOOL_INVENTAR_PERSON, sonst Datei
  `.github/tool-inventar/.person` (nicht im Repo), sonst git/Benutzername.
"""
from __future__ import annotations

import json
import os
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
ZIEL = ROOT / ".github" / "tool-inventar" / "chats"
AUSZUG = 110          # Zeichen links und rechts vom Begriff
MAX_AUSZUEGE = 2      # je Nachricht

# Bekannte Kennungen -> Teamname
KENNUNG = {"zaole05-stack": "Ole", "ole": "Ole", "elouanhsg": "Elouan", "elouan": "Elouan",
           "carlo": "Carlo", "flo": "Flo", "jassin": "Jassin"}

# Begriffe: bewusst eng gefasst, damit „Claude Code“ allein nicht zählt
BEGRIFFE = {
    "n8n Tarif/Hosting": r"n8n[ -]?cloud|n8n.{0,25}\b(tarif|starter|pro[ -]plan|abo|abonnement|lizenz)\b|self-?host|selbst gehostet",
    "Langflow": r"langflow", "Power Automate": r"power automate", "Copilot": r"copilot",
    "Azure": r"\bazure\b", "OpenAI / GPT": r"\bopenai\b|\bgpt-?[0-9]", "ChatGPT": r"chatgpt",
    "Claude-Modell / API": r"claude[ -]?(sonnet|opus|haiku|fable)|anthropic[ -]?api|claude[ -]api",
    "Mistral": r"mistral", "Gemini": r"gemini", "Tavily": r"tavily", "Ollama": r"ollama",
    "Make": r"make\.com", "Zapier": r"zapier", "Docker": r"\bdocker\b", "Perplexity": r"perplexity",
    "DeepL": r"\bdeepl\b", "NotebookLM": r"notebooklm", "Microsoft 365": r"\bm365\b|microsoft 365|onedrive|sharepoint|outlook",
    "Google Drive": r"google drive",
}
MUSTER = {k: re.compile(v, re.I) for k, v in BEGRIFFE.items()}
GEHEIM = re.compile(r"(sk-[A-Za-z0-9_-]{12,}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AIza[0-9A-Za-z_-]{20,}"
                    r"|tvly-[A-Za-z0-9-]{12,}|Bearer\s+[A-Za-z0-9._-]{16,}|[A-Za-z0-9_-]{40,})")
RAUSCHEN = re.compile(r"<(system-reminder|command-[a-z-]+|task-notification|local-command-stdout)>.*?</\1>", re.S)


def nfc(t: str) -> str:
    return unicodedata.normalize("NFC", t)


def person() -> str:
    if os.environ.get("TOOL_INVENTAR_PERSON"):
        return os.environ["TOOL_INVENTAR_PERSON"].strip()
    datei = ROOT / ".github" / "tool-inventar" / ".person"
    if datei.exists() and datei.read_text().strip():
        return datei.read_text().strip()
    kandidaten = []
    for cmd in (["git", "config", "user.name"], ["gh", "api", "user", "-q", ".login"]):
        try:
            kandidaten.append(subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, timeout=5).stdout.strip())
        except Exception:
            pass
    kandidaten.append(os.environ.get("USER", ""))
    for k in kandidaten:
        if k and k.lower() in KENNUNG:
            return KENNUNG[k.lower()]
    return next((k for k in kandidaten if k), "unbekannt")


def im_repo(pfad: str) -> bool:
    return bool(pfad) and nfc(pfad).startswith(nfc(str(ROOT)))


def claude_dateien():
    basis = Path.home() / ".claude" / "projects"
    praefix = re.sub(r"[^A-Za-z0-9]", "-", nfc(str(ROOT)))
    if not basis.exists():
        return
    for d in basis.iterdir():
        if d.is_dir() and re.sub(r"[^A-Za-z0-9]", "-", nfc(d.name)).startswith(praefix):
            yield from d.glob("*.jsonl")           # nur Hauptsitzungen, keine Subagenten


def claude_nachrichten(f: Path):
    for zeile in f.open(encoding="utf-8", errors="ignore"):
        try:
            d = json.loads(zeile)
        except Exception:
            continue
        if d.get("type") not in ("user", "assistant") or d.get("isSidechain") or d.get("isMeta"):
            continue
        inhalt = (d.get("message") or {}).get("content")
        if isinstance(inhalt, str):
            texte = [inhalt]
        elif isinstance(inhalt, list):
            texte = [b.get("text", "") for b in inhalt if isinstance(b, dict) and b.get("type") == "text"]
        else:
            continue
        yield d.get("uuid", ""), d.get("timestamp", ""), d["type"], "\n".join(texte), f.stem


def codex_dateien():
    basis = Path.home() / ".codex" / "sessions"
    if basis.exists():
        yield from basis.rglob("*.jsonl")


def codex_nachrichten(f: Path):
    zeilen = f.open(encoding="utf-8", errors="ignore")
    try:
        kopf = json.loads(next(zeilen))
    except Exception:
        return
    if not im_repo((kopf.get("payload") or {}).get("cwd", "")):
        return
    for i, zeile in enumerate(zeilen):
        try:
            d = json.loads(zeile)
        except Exception:
            continue
        p = d.get("payload") or {}
        if d.get("type") != "response_item" or p.get("type") != "message" or p.get("role") not in ("user", "assistant"):
            continue
        text = "\n".join(b.get("text", "") for b in p.get("content", []) if isinstance(b, dict))
        yield f"{f.stem}:{i}", d.get("timestamp", ""), p["role"], text, f.stem


def auszuege(text: str):
    text = RAUSCHEN.sub(" ", text)
    begriffe, stellen = set(), []
    for name, m in MUSTER.items():
        for treffer in m.finditer(text):
            begriffe.add(name)
            stellen.append(treffer.start())
    if not begriffe:
        return None, None
    stellen.sort()
    aus, letzte = [], -10**9
    for s in stellen:
        if s - letzte < 2 * AUSZUG:
            continue
        stueck = " ".join(text[max(0, s - AUSZUG): s + AUSZUG].split())
        aus.append(GEHEIM.sub("[geschwärzt]", stueck))
        letzte = s
        if len(aus) >= MAX_AUSZUEGE:
            break
    return sorted(begriffe), aus


def sammeln():
    wer = person()
    ZIEL.mkdir(parents=True, exist_ok=True)
    ziel = ZIEL / f"{wer}.json"
    alt = json.loads(ziel.read_text(encoding="utf-8")) if ziel.exists() else []
    funde = {e["id"]: e for e in alt}
    quellen = [("claude", f, claude_nachrichten) for f in claude_dateien()] + \
              [("codex", f, codex_nachrichten) for f in codex_dateien()]
    for quelle, f, leser in quellen:
        for nid, zeit, rolle, text, sitzung in leser(f):
            begriffe, aus = auszuege(text)
            if begriffe:
                funde[nid] = {"id": nid, "datum": zeit[:10], "quelle": quelle, "sitzung": sitzung[:8],
                              "rolle": "Nutzer" if rolle == "user" else "KI", "begriffe": begriffe, "auszuege": aus}
    neu = sorted(funde.values(), key=lambda e: (e["datum"], e["id"]))
    if neu != alt:
        ziel.write_text(json.dumps(neu, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        return f"{len(neu)} Chat-Stellen für {wer} → {ziel.relative_to(ROOT)}"
    return "Keine neuen Chat-Stellen."


if __name__ == "__main__":
    try:
        meldung = sammeln()
        if "--hook" not in sys.argv:
            print(meldung)
    except Exception as e:          # Hook darf die Sitzung nie stören
        if "--hook" not in sys.argv:
            raise
        print(f"chat_sammler: {e}", file=sys.stderr)
    sys.exit(0)
