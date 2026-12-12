#!/usr/bin/env python3
"""Tool-Inventar für den Case Schadinsky.

Durchsucht das ganze Repo (auch alle Arbeitsplätze in 07) nach genutzten
Tools und KI-Modellen und schreibt das Ergebnis nach
`05 Lösungsansätze/3 Konzept & PoC/Tool-Inventar.md`.

Quellen der Erkennung (harte Nachweise):
  - n8n-Workflows (*.json mit "nodes"): Knotentyp, Modell, Zugangsart, API-Host
  - Langflow-Flows (*.json mit "data.nodes"): Komponenten, Modell
  - Python: Fremdbibliotheken (import), API-Hosts in URLs
  - JavaScript: API-Hosts in URLs
Weiche Hinweise: Tool-Namen in Notizen der Arbeitsplätze (nur erwähnt,
keine Nutzung belegt).

Aufruf:  python3 .github/tool-inventar/tool_inventar.py
         python3 .github/tool-inventar/tool_inventar.py --check   (Exit 1, wenn veraltet)
Neues Tool unbekannt? -> Eintrag in KATALOG ergänzen.
Keine Schlüssel oder Zugangs-IDs werden gelesen oder ausgegeben, nur Typnamen.
"""
from __future__ import annotations

import json
import re
import sys
import unicodedata
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
AUSGABE = ROOT / "05 Lösungsansätze" / "3 Konzept & PoC" / "Tool-Inventar.md"
AUSLASSEN = {".git", ".obsidian", "99 Quellen", "node_modules", ".claude", ".codex", ".github"}

# Knotentyp (Teilstring) -> (Tool, Anbieter, Kostenart)
KATALOG: list[tuple[str, tuple[str, str, str]]] = [
    ("lmChatAnthropic", ("Claude (Chat-Modell)", "Anthropic", "API, pro Token")),
    ("langchain.anthropic", ("Claude (Dokument/PDF)", "Anthropic", "API, pro Token")),
    ("lmChatMistralCloud", ("Mistral (Chat-Modell)", "Mistral AI", "API, pro Token")),
    ("mistralAi", ("Mistral OCR (Dokument lesen)", "Mistral AI", "API, pro Seite")),
    ("lmChatGoogleGemini", ("Gemini (Chat-Modell)", "Google", "API, pro Token (Gratis-Kontingent möglich)")),
    ("lmChatOpenAi", ("OpenAI (Chat-Modell)", "OpenAI", "API, pro Token")),
    ("openAi", ("OpenAI", "OpenAI", "API, pro Token")),
    ("lmChatAzureOpenAi", ("Azure OpenAI", "Microsoft", "API, pro Token")),
    ("lmChatOllama", ("Ollama (lokales Modell)", "lokal", "Hardware/Hosting")),
    ("embeddings", ("Embedding-Modell", "je nach Knoten", "API, pro Token")),
    ("microsoftOutlook", ("Outlook", "Microsoft 365", "M365-Lizenz")),
    ("microsoftOneDrive", ("OneDrive", "Microsoft 365", "M365-Lizenz")),
    ("microsoftExcel", ("Excel Online", "Microsoft 365", "M365-Lizenz")),
    ("microsoftSharePoint", ("SharePoint", "Microsoft 365", "M365-Lizenz")),
    ("microsoftTeams", ("Teams", "Microsoft 365", "M365-Lizenz")),
    ("github", ("GitHub (Dateien laden)", "GitHub", "kostenlos (Repo)")),
    ("googleDrive", ("Google Drive", "Google", "Workspace-Lizenz")),
    ("gmail", ("Gmail", "Google", "Workspace-Lizenz")),
]
# KI-Bausteine von n8n: kosten selbst nichts, nutzen das angeschlossene Modell
N8N_KI_BAUSTEIN = ("agent", "informationExtractor", "outputParser", "modelSelector",
                   "toolWorkflow", "chainLlm", "textClassifier", "memory")
# API-Host -> (Tool, Anbieter, Kostenart)
HOSTS = {
    "api.tavily.com": ("Tavily (Websuche)", "Tavily", "API, pro Suche (Gratis-Kontingent möglich)"),
    "api.anthropic.com": ("Claude", "Anthropic", "API, pro Token"),
    "api.mistral.ai": ("Mistral", "Mistral AI", "API, pro Token"),
    "api.openai.com": ("OpenAI", "OpenAI", "API, pro Token"),
    "generativelanguage.googleapis.com": ("Gemini", "Google", "API, pro Token"),
    "graph.microsoft.com": ("Microsoft Graph", "Microsoft 365", "M365-Lizenz"),
    "api.github.com": ("GitHub API", "GitHub", "kostenlos (Repo)"),
}
# Python-Fremdbibliothek -> (Tool, Anbieter, Kostenart)
PY_LIBS = {
    "docx": ("python-docx (Word erzeugen)", "Open Source", "kostenlos"),
    "lfx": ("Langflow (Komponente)", "Langflow / DataStax", "Open Source; Hosting offen"),
    "langflow": ("Langflow", "Langflow / DataStax", "Open Source; Hosting offen"),
    "pytest": ("pytest (Tests)", "Open Source", "kostenlos"),
    "anthropic": ("Claude SDK", "Anthropic", "API, pro Token"),
    "openai": ("OpenAI SDK", "OpenAI", "API, pro Token"),
    "mistralai": ("Mistral SDK", "Mistral AI", "API, pro Token"),
    "pdfplumber": ("pdfplumber (PDF lesen)", "Open Source", "kostenlos"),
    "fitz": ("PyMuPDF (PDF lesen)", "Open Source", "kostenlos"),
    "pypdf": ("pypdf (PDF lesen)", "Open Source", "kostenlos"),
    "requests": ("requests (HTTP)", "Open Source", "kostenlos"),
    "pandas": ("pandas", "Open Source", "kostenlos"),
    "openpyxl": ("openpyxl (Excel)", "Open Source", "kostenlos"),
}
# Begriffe für weiche Hinweise in Notizen
ERWAEHNUNG = {
    "n8n Cloud": r"n8n[ -]?cloud", "n8n selbst gehostet": r"self-?host|selbst gehostet",
    "Langflow": r"langflow", "Power Automate": r"power automate", "Copilot": r"copilot",
    "Azure": r"\bazure\b", "OpenAI / GPT": r"openai|\bgpt-[0-9]", "ChatGPT": r"chatgpt",
    "Claude": r"\bclaude\b", "Mistral": r"mistral", "Gemini": r"gemini", "Tavily": r"tavily",
    "Ollama": r"ollama", "Make": r"make\.com", "Zapier": r"zapier", "Docker": r"docker",
}


TEAM = ("Carlo", "Elouan", "Flo", "Jassin", "Ole")


def nfc(t: str) -> str:
    return unicodedata.normalize("NFC", t)


def person(pfad: Path) -> str:
    """Wer nutzt das Tool? Name im Dateinamen, z. B. „(Flo)“, schlägt den Ordner."""
    teile = [nfc(t) for t in pfad.relative_to(ROOT).parts]
    for name in TEAM:
        if re.search(rf"\(({name})\)|^{name} –", teile[-1]):
            return name
    if len(teile) > 1 and teile[0] == "07 Arbeitsplätze":
        return teile[1]
    return "Team (außerhalb 07)"


def dateien(*endungen: str):
    for p in sorted(ROOT.rglob("*")):
        if p.is_file() and p.suffix.lower() in endungen and not (AUSLASSEN & set(p.relative_to(ROOT).parts)):
            yield p


def modell_aus(params) -> str:
    """Sucht Modellangaben in den Parametern eines Knotens (auch verschachtelt)."""
    funde = []
    def lauf(o):
        if isinstance(o, dict):
            for k, v in o.items():
                if k in ("model", "modelName", "modelId") and v:
                    funde.append(v.get("value") if isinstance(v, dict) else v)
                else:
                    lauf(v)
        elif isinstance(o, list):
            for x in o:
                lauf(x)
    lauf(params)
    return ", ".join(sorted({str(f) for f in funde if f}))


def host(url: str) -> str:
    m = re.match(r"=?\s*https?://([^/\s'\"`{]+)", str(url))
    return m.group(1).lower() if m else ""


def katalog(typ: str):
    for schluessel, eintrag in KATALOG:
        if schluessel.lower() in typ.lower():
            return eintrag
    return None


class Inventar:
    def __init__(self):
        # (Tool, Variante, Anbieter, Kostenart) -> Person -> set(Datei)
        self.funde = defaultdict(lambda: defaultdict(set))
        self.unbekannt = defaultdict(set)      # Knotentyp -> Dateien
        self.plattform = defaultdict(lambda: defaultdict(set))
        self.erwaehnt = defaultdict(lambda: defaultdict(int))

    def add(self, tool, variante, anbieter, kosten, pfad: Path):
        self.funde[(tool, variante or "–", anbieter, kosten)][person(pfad)].add(rel(pfad))

    def n8n(self, d, pfad):
        self.plattform["n8n"][person(pfad)].add(rel(pfad))
        for n in d.get("nodes", []):
            typ = n.get("type", "")
            p = n.get("parameters", {}) or {}
            if typ.endswith(("httpRequest", "httpRequestTool")):
                h = host(p.get("url", ""))
                if h in HOSTS:
                    self.add(*HOSTS[h][:1], "", *HOSTS[h][1:], pfad)
                elif h:
                    self.add(f"HTTP-Aufruf {h}", "", "unbekannt", "prüfen", pfad)
                continue
            e = katalog(typ)
            if e:
                self.add(e[0], modell_aus(p), e[1], e[2], pfad)
            elif typ.startswith("@n8n/n8n-nodes-langchain") and not any(b.lower() in typ.lower() for b in N8N_KI_BAUSTEIN):
                self.unbekannt[typ].add(rel(pfad))
            elif not typ.startswith(("n8n-nodes-base", "@n8n/n8n-nodes-langchain")):
                self.unbekannt[typ].add(rel(pfad))   # Community-Knoten
        self.urls(json.dumps(d), pfad)

    def langflow(self, d, pfad):
        self.plattform["Langflow"][person(pfad)].add(rel(pfad))
        for n in d.get("data", {}).get("nodes", []):
            tmpl = n.get("data", {}).get("node", {}).get("template", {}) or {}
            m = modell_aus({k: (v.get("value") if isinstance(v, dict) else v)
                            for k, v in tmpl.items() if k in ("model", "model_name", "modelName")})
            if m:
                self.add("Modell in Langflow", m, "je nach Modell", "API, pro Token", pfad)
            code = (tmpl.get("code") or {}).get("value", "") if isinstance(tmpl.get("code"), dict) else ""
            if code:
                self.code(code, pfad, python=True)
        self.urls(json.dumps(d), pfad)

    def code(self, text, pfad, python: bool):
        if python:
            for m in re.finditer(r"^\s*(?:import|from)\s+([a-zA-Z_][\w]*)", text, re.M):
                lib = m.group(1)
                if lib in PY_LIBS:
                    self.add(*PY_LIBS[lib][:1], "", *PY_LIBS[lib][1:], pfad)
        self.urls(text, pfad)

    def urls(self, text, pfad):
        for h in set(re.findall(r"https?://([a-zA-Z0-9.-]+)", text)):
            if h.lower() in HOSTS:
                t = HOSTS[h.lower()]
                self.add(t[0], "", t[1], t[2], pfad)


def rel(p: Path) -> str:
    return nfc(str(p.relative_to(ROOT)))


def scannen() -> Inventar:
    inv = Inventar()
    for p in dateien(".json"):
        try:
            d = json.loads(p.read_text(encoding="utf-8"))
        except Exception:
            continue
        if isinstance(d, dict) and isinstance(d.get("nodes"), list):
            inv.n8n(d, p)
        elif isinstance(d, dict) and isinstance(d.get("data"), dict) and "nodes" in d["data"]:
            inv.langflow(d, p)
    for p in dateien(".py"):
        inv.code(p.read_text(encoding="utf-8", errors="ignore"), p, python=True)
    for p in dateien(".js", ".ts", ".mjs"):
        inv.code(p.read_text(encoding="utf-8", errors="ignore"), p, python=False)
    arbeitsplaetze = ROOT / "07 Arbeitsplätze"
    for p in sorted(arbeitsplaetze.rglob("*.md")):
        text = p.read_text(encoding="utf-8", errors="ignore").lower()
        for name, muster in ERWAEHNUNG.items():
            treffer = len(re.findall(muster, text))
            if treffer:
                inv.erwaehnt[name][person(p)] += treffer
    return inv


def md(inv: Inventar) -> str:
    z = ["---", "typ: inventar", "tags: [kosten, tools, poc, automatisch]", "---", "",
         "# Tool-Inventar (automatisch erzeugt)", "",
         "> [!warning] Nicht von Hand bearbeiten",
         "> Diese Datei schreibt `.github/tool-inventar/tool_inventar.py` bei jedem Push neu.",
         "> Zweck: Grundlage der Kostenrechnung im Business Case. Was hier steht, ist im Code oder in einem",
         "> Workflow **nachgewiesen**. Abo-Stufe, Hosting und Nutzungsmenge stehen nicht im Code: die fragt man ab.",
         "", "## 1 Plattformen", "", "| Plattform | Wer | Dateien |", "|---|---|---|"]
    for name, pers in sorted(inv.plattform.items()):
        for p, fs in sorted(pers.items()):
            z.append(f"| {name} | {p} | {len(fs)} |")
    z += ["", "## 2 Tools und Modelle (nachgewiesen)", "",
          "| Tool | Variante / Modell | Anbieter | Kostenart | Wer | Fundstellen |", "|---|---|---|---|---|---|"]
    for (tool, var, anb, kost), pers in sorted(inv.funde.items()):
        for p, fs in sorted(pers.items()):
            z.append(f"| {tool} | {var} | {anb} | {kost} | {p} | {len(fs)} |")
    z += ["", "## 3 Je Person", ""]
    alle = sorted({p for v in inv.funde.values() for p in v} | {p for v in inv.plattform.values() for p in v})
    for p in alle:
        z.append(f"### {p}")
        for name, pers in sorted(inv.plattform.items()):
            if p in pers:
                z.append(f"- **{name}**: " + "; ".join(f"`{f}`" for f in sorted(pers[p])))
        for (tool, var, anb, kost), pers in sorted(inv.funde.items()):
            if p in pers:
                z.append(f"- {tool} · {var} · {anb}: " + "; ".join(f"`{f}`" for f in sorted(pers[p])))
        z.append("")
    z += ["## 4 Unbekannte Knoten (Katalog ergänzen)", ""]
    if inv.unbekannt:
        z += ["| Knotentyp | Dateien |", "|---|---|"]
        z += [f"| `{t}` | {'; '.join(sorted(fs))} |" for t, fs in sorted(inv.unbekannt.items())]
    else:
        z.append("Keine. Jeder gefundene Knoten ist im Katalog zugeordnet.")
    z += ["", "## 5 Nur in Notizen erwähnt (keine Nutzung belegt)", "",
          "Anzahl Erwähnungen in den Notizen der Arbeitsplätze. Hinweis, wo man nachfragen sollte, kein Nachweis.", "",
          "| Begriff | " + " | ".join(n for n in sorted({p for v in inv.erwaehnt.values() for p in v})) + " |"]
    namen = sorted({p for v in inv.erwaehnt.values() for p in v})
    z.append("|---|" + "---|" * len(namen))
    for begriff, pers in sorted(inv.erwaehnt.items()):
        z.append(f"| {begriff} | " + " | ".join(str(pers.get(n, "")) for n in namen) + " |")
    z += chat_abschnitt()
    z += ["", "## 7 Was der Scanner nicht sieht (abfragen)", "",
          "- n8n: Cloud oder selbst gehostet, welcher Tarif (Starter/Pro), Anzahl Ausführungen pro Monat",
          "- KI-Modelle: eigener API-Schlüssel oder Gratis-Kontingent, Tokens pro Lauf",
          "- Tools außerhalb des Repos (z. B. ChatGPT im Browser, lokale Skripte, die nicht hochgeladen sind)",
          "- Microsoft 365: bei Schadinsky vorhanden oder Test-Tenant des Teams", ""]
    return "\n".join(z)


def chat_abschnitt() -> list[str]:
    """Abschnitt 6: Tool-Erwähnungen aus Claude- und Codex-Chats (chat_sammler.py)."""
    ordner = Path(__file__).parent / "chats"
    daten = {}
    for f in sorted(ordner.glob("*.json")):
        try:
            daten[nfc(f.stem)] = json.loads(f.read_text(encoding="utf-8"))
        except Exception:
            continue
    z = ["", "## 6 Aus Chats (Claude Code / Codex)", "",
         "Stellen, an denen in den KI-Sitzungen über ein Tool gesprochen wurde. Gesammelt von",
         "`chat_sammler.py` auf dem Rechner jeder Person. **Erwähnt heißt nicht genutzt**:",
         "Nutzer-Aussagen wiegen mehr als KI-Antworten.", ""]
    if not daten:
        return z + ["Noch keine Chat-Daten hochgeladen.", ""]
    namen = sorted(daten)
    zaehl = defaultdict(lambda: defaultdict(lambda: [0, 0]))
    for n, eintraege in daten.items():
        for e in eintraege:
            for b in e["begriffe"]:
                zaehl[b][n][0 if e["rolle"] == "Nutzer" else 1] += 1
    z += ["Zählung je Person: Nutzer / KI", "", "| Begriff | " + " | ".join(namen) + " |", "|---|" + "---|" * len(namen)]
    for b, pers in sorted(zaehl.items()):
        z.append(f"| {b} | " + " | ".join(f"{pers[n][0]} / {pers[n][1]}" if n in pers else "" for n in namen) + " |")
    for n in namen:
        nutzer = [e for e in daten[n] if e["rolle"] == "Nutzer"][-10:]
        if nutzer:
            z += ["", f"### {n}: letzte Aussagen", ""]
            for e in reversed(nutzer):
                aus = (e["auszuege"] or [""])[0].replace("|", "/")
                z.append(f"- {e['datum']} · {e['quelle']} · {', '.join(e['begriffe'])}: „{aus}“")
    return z + [""]


def main():
    neu = md(scannen())
    alt = AUSGABE.read_text(encoding="utf-8") if AUSGABE.exists() else ""
    if "--check" in sys.argv:
        if neu != alt:
            print("Tool-Inventar ist veraltet. Bitte tool_inventar.py ausführen.")
            sys.exit(1)
        print("Tool-Inventar aktuell.")
        return
    if neu != alt:
        AUSGABE.write_text(neu, encoding="utf-8")
        print(f"Geschrieben: {rel(AUSGABE)}")
    else:
        print("Keine Änderung.")


if __name__ == "__main__":
    main()
