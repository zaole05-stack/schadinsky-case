// Knoten "Agent-Wächter": prüft jede Antwort des Agenten mit festen Regeln. Fällt eine Prüfung durch, gilt der Wert als fehlend.
const ERLAUBT = ['berlin.de', 'brandenburg.de', 'gesetze-im-internet.de', 'eur-lex.europa.eu', 'baua.de', 'umweltbundesamt.de', 'laga-online.de', 'dguv.de'];
const auftraege = $('Je Lücke einzeln').all().map(i => i.json);   // im Loop: die aktuelle Lücke

function n(s) {
  return String(s ?? '').toLowerCase()
    .replace(/[‐-―−]/g, '-').replace(/[“”„«»"]/g, '"').replace(/[‘’‚']/g, "'")
    .replace(/\s+/g, ' ').trim();
}
function host(url) { const m = String(url ?? '').match(/^https?:\/\/([^\/?#]+)/i); return m ? m[1].toLowerCase() : null; }
function zahlVarianten(z) {
  const v = new Set([String(z), String(z).replace('.', ',')]);
  v.add(Number(z).toLocaleString('de-DE', { maximumFractionDigits: 3 }));
  v.add(Number(z).toLocaleString('de-DE', { maximumFractionDigits: 3 }).replace(/\./g, ' '));
  return [...v];
}
// Was der Agent wirklich gesehen hat: Text aus den Werkzeug-Antworten
function gesehen(schritte) {
  const treffer = [];
  for (const s of schritte ?? []) {
    let obs = s.observation;
    try { obs = typeof obs === 'string' ? JSON.parse(obs) : obs; } catch (e) { /* bleibt Text */ }
    for (const o of Array.isArray(obs) ? obs : [obs]) {      // n8n liefert die Tool-Antwort als Liste
      if (o && Array.isArray(o.results)) for (const r of o.results) treffer.push({ url: r.url, text: `${r.title ?? ''} ${r.content ?? ''} ${r.raw_content ?? ''}` });
      else treffer.push({ url: null, text: typeof o === 'string' ? o : JSON.stringify(o ?? '') });
    }
  }
  return treffer;
}

return $input.all().map((item, i) => {
  const auftrag = auftraege[i] ?? {};
  const roh = item.json;
  const a = roh.output ?? null;
  const schritte = roh.intermediateSteps ?? [];
  const suchen = schritte.map(s => s.action?.toolInput?.suchanfrage ?? s.action?.toolInput ?? null);
  const pruefungen = [];
  const pruefe = (name, ok, text) => { pruefungen.push({ name, ok: !!ok, text }); return !!ok; };

  let ok = pruefe('W1 Antwort lesbar', a && ['gefunden', 'nicht_gefunden'].includes(a.status), roh.error ? `Fehler: ${roh.error}` : 'Status gefunden oder nicht_gefunden');
  if (ok && a.status === 'nicht_gefunden') ok = false;
  if (ok) {
    const quellen = gesehen(schritte);
    const h = host(a.url);
    ok = pruefe('W2 Zahl vorhanden', typeof a.grenzwert === 'number' && a.grenzwert > 0, String(a.grenzwert))
      && pruefe('W3 Quelle amtlich', h && ERLAUBT.some(d => h === d || h.endsWith('.' + d)), h ?? 'keine URL')
      && pruefe('W4 Quelle wirklich gefunden', quellen.some(q => q.url && n(q.url) === n(a.url)), a.url);
    if (ok) {
      const teile = n(a.zitat).split(/\s*(?:\.\.\.|…|\[\.\.\.\])\s*/).filter(t => t.length >= 10);
      const quelle = quellen.find(q => n(q.url) === n(a.url));
      ok = pruefe('W5 Zitat steht wörtlich in der Quelle', teile.length > 0 && teile.every(t => n(quelle.text).includes(t)), a.zitat)
        && pruefe('W6 Zahl steht im Zitat', zahlVarianten(a.grenzwert).some(v => n(a.zitat).includes(n(v))), String(a.grenzwert))
        && pruefe('W7 Einheit umrechenbar', einheitFaktor(a.einheit) !== null, a.einheit)
        && pruefe('W8 Bezugsbasis gültig', ['OS', 'TS', 'unbekannt'].includes(a.bezug), a.bezug);
    }
  }

  const protokoll = { suchen, schritte: schritte.length, pruefungen, antwort: a };
  if (!ok) {
    return { json: { schluessel: auftrag.schluessel, status: 'fehlt',
      grund: a?.status === 'nicht_gefunden' ? 'Agent hat keinen belegten Wert gefunden.' : `Wächter: ${pruefungen.filter(p => !p.ok).map(p => p.name).join(', ') || 'keine Antwort'}`,
      protokoll } };
  }
  return { json: { schluessel: auftrag.schluessel, status: 'vorschlag',
    vorschlag: {
      grenzwert: a.grenzwert, einheit: a.einheit, grenzwert_mg_kg: a.grenzwert * einheitFaktor(a.einheit),
      bezug: a.bezug, rechtsgrundlage: a.rechtsgrundlage, zweck_der_quelle: a.zweck_der_quelle,
      url: a.url, zitat: a.zitat, abgerufen: new Date().toISOString().slice(0, 10),
    },
    protokoll } };
});
