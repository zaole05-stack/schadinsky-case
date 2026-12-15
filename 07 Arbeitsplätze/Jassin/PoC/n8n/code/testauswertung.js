// Knoten "Testauswertung": Nur beim Testlauf (Items mit _soll_bewertung) wird ausgewertet, sonst unverändert durchgereicht.
// Hüllen von Flo (ein Item je Projekt mit messungen) werden für die Auswertung ausgepackt.
const items = $input.all().flatMap(i => Array.isArray(i.json.messungen) ? i.json.messungen : [i.json]);
if (!items.some(m => m._soll_bewertung)) return $input.all();

const geladen = (() => { try { return $('Grenzwerte ermitteln und vergleichen').first().json.regeln_geladen; } catch (e) { return null; } })();
const gelernt = (geladen?.fallregel ?? 0) + (geladen?.grenzwert ?? 0);
const uebersprungen = items.filter(m => m._lernen && gelernt === 0).map(m => m._fall);
const zeilen = items.filter(m => !(m._lernen && gelernt === 0)).map(m => {
  const sollStatus = [].concat(m._soll_status ?? []);
  const okBewertung = m.bewertung === m._soll_bewertung;
  const okStatus = sollStatus.length === 0 || sollStatus.includes(m.grenzwert_status);
  const fehlt = [];
  for (const k of [].concat(m._soll_klaerung ?? [])) if (!(m.grenzwert_merkmale_fehlend ?? []).includes(k)) fehlt.push(`Klärung ${k}`);
  if (m._soll_warnung && !(m.grenzwert_warnungen ?? []).some(w => w.code === m._soll_warnung)) fehlt.push(`Warnung ${m._soll_warnung}`);
  if (m._soll_fallregel && !(m.grenzwert_fallregeln ?? []).some(r => r.id === m._soll_fallregel)) fehlt.push(`Fallregel ${m._soll_fallregel}`);
  if (m._soll_hinweis && !String(m.grenzwert_hinweis ?? '').includes(m._soll_hinweis)) fehlt.push(`Hinweis ${m._soll_hinweis}`);
  if (m._soll_grund && m.klaerung_grund !== m._soll_grund) fehlt.push(`Grund ${m._soll_grund}`);
  if (m._soll_zusatz && !(m.grenzwert_zusatz ?? []).some(z => z.ergebnis === m._soll_zusatz)) fehlt.push(`Zusatz ${m._soll_zusatz}`);
  return { fall: m._fall, parameter: m.parameter, ergebnis_roh: m.ergebnis_roh, material: m.Material,
    soll: `${m._soll_bewertung}${sollStatus.length ? ' / ' + sollStatus.join('|') : ''}`,
    ist: `${m.bewertung} / ${m.grenzwert_status}`, grenzwert: m.Grenzwert, hinweis: m.grenzwert_hinweis,
    fehlt: fehlt.length ? fehlt : null, klaerung: m.grenzwert_merkmale_fehlend, warnungen: (m.grenzwert_warnungen ?? []).map(w => w.code), fallregeln: (m.grenzwert_fallregeln ?? []).map(r => r.id),
    bestanden: okBewertung && okStatus && fehlt.length === 0 };
});
// Hüllen: Kommt jede Hülle vollständig zurück (Flos Felder bleiben, Zählung stimmt)?
for (const h of $input.all().map(i => i.json).filter(j => Array.isArray(j.messungen))) {
  const fehlt = [];
  if (!h.schema_version || !h.auftrag || !h.status) fehlt.push('Felder der Hülle fehlen');
  if (h.grenzwerte?.messungen !== h.messungen.length) fehlt.push('Zählung grenzwerte passt nicht');
  if (h.messungen.some(m => !m.status || m.grenzwert === undefined)) fehlt.push('status/grenzwert fehlen in Messungen');
  // Carlos Eingabeformat: Kernfelder da, jede Messung genau einmal in proben, bewertung nur aus den drei Werten
  const g = h.gutachten ?? {};
  const inProben = (g.proben ?? []).flatMap(p => p.messungen ?? []);
  if (!g.fall || !g.status || !g.quellen?.testregeln || !g.kopf?.grenzwert_stand || !Array.isArray(g.offene_messungen)) fehlt.push('gutachten: Kernfelder fehlen');
  if (inProben.length !== h.messungen.length) fehlt.push(`gutachten: ${inProben.length} statt ${h.messungen.length} Messungen in proben`);
  if (inProben.some(m => !['Befund', 'Kein Befund', 'Prüfung erforderlich'].includes(m.bewertung))) fehlt.push('gutachten: bewertung ungültig');
  if (g.offene_messungen?.length !== h.grenzwerte?.pruefung_erforderlich) fehlt.push('gutachten: offene_messungen passt nicht zur Zählung');
  if ((h._soll_parallel ?? null) !== null && !(g.proben ?? []).some(p => p.parallelprobe_zu === h._soll_parallel)) fehlt.push(`gutachten: parallelprobe_zu ${h._soll_parallel} fehlt`);
  zeilen.push({ fall: `${h._test ?? h.projekt_id} (Hülle)`, soll: 'Hülle zurück', ist: JSON.stringify(h.grenzwerte), fehlt: fehlt.length ? fehlt : null, bestanden: !fehlt.length });
}
const fehler = zeilen.filter(z => !z.bestanden);
return [{ json: { testlauf: new Date().toISOString(), gelernte_regeln: gelernt, uebersprungen, gesamt: zeilen.length, bestanden: zeilen.length - fehler.length, fehler, zeilen } }];
