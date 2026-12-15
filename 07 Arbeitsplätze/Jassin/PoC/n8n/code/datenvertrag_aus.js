// Knoten "Ausgabe (JSON)": Ergebnis mit den Feldern aus dem Datenvertrag Team-PoC.
// E: grenzwert, grenzwert_einheit (Grenzwert/Einheit bleiben für Flos heutige Knoten). F: status, klaerung_grund.
// H: Parallelproben Asbest, die sich widersprechen -> Klärung (BL 1B 3.5a).
// Form: Kam eine Hülle von Flo (ein Item je Projekt mit `messungen`), geht dieselbe Hülle zurück, die Messungen ergänzt,
// dazu `grenzwerte` als Zählung und `gutachten` in Carlos Eingabeformat. Einzelne Messungen gehen als einzelne Items zurück (wie bisher).
const VARIANTE = '__VARIANTE__';
const huellen = $('Messungen sammeln').first().json.huellen ?? [];
const liste = $('Ergebnis').first().json.messungen.map(m => { const { grenzwert_luecke, _signatur, _variante_abweichung, ...rest } = m; return { ...rest, _abw: _variante_abweichung }; });
const warnung = (m, code, text) => { (m.grenzwert_warnungen ??= []).push({ code, fall: null, text }); };
const namen = (m) => [m.probe, m.probe_id].filter(Boolean);
const partner = (m) => m['Parallelprobe zu'] || m.parallelprobe_zu || null;
for (const m of liste) {
  if (m._abw && VARIANTE) warnung(m, 'VARIANTE', `Merkmale passen nicht zur Variante ${VARIANTE}: ${m._abw.join(', ')}. Hauptworkflow verwenden.`);
  delete m._abw;
}
// Parallelproben Asbest: verglichen wird der Laborbefund selbst (nachgewiesen / nicht nachgewiesen), nicht die Bewertung,
// denn die kann schon wegen fehlender Angaben auf "Prüfung erforderlich" stehen. Gesucht wird nur im selben Projekt.
const befund = (roh) => {
  const t = String(roh ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
  if (/^(n\.?\s*n\.?|nicht nachgewiesen|nicht nachweisbar|negativ)/.test(t)) return 'nein';
  if (/^(nachgewiesen|positiv)/.test(t)) return 'ja';
  return null;
};
for (const m of liste) {
  const p = partner(m);
  if (!p || String(m.parameter).toLowerCase() !== 'asbest') continue;
  const g = liste.find(x => x !== m && x._huelle === m._huelle && namen(x).includes(p) && x.parameter === m.parameter);
  if (!g) continue;
  const paar = new Set([befund(m.ergebnis_roh ?? m.wert_roh), befund(g.ergebnis_roh ?? g.wert_roh)]);
  if (paar.has('ja') && paar.has('nein')) {
    for (const x of [m, g]) {
      x.bewertung = 'Prüfung erforderlich';
      x.klaerung_grund = 'Parallelprobe widersprüchlich';
      warnung(x, 'PARALLELPROBE', `${namen(m)[0]} und ${p} (${m.parameter}) widersprechen sich: einmal nachgewiesen, einmal nicht. Klären (Nachprobe oder Labor).`);
    }
  }
}
for (const m of liste) {
  m.grenzwert = m.Grenzwert;
  m.grenzwert_einheit = m.Einheit;
  m.wert_roh ??= m.ergebnis_roh;
  if (m.bewertung === 'Prüfung erforderlich') {
    m.status = 'klaerung';
    // Ein Grund, den Ole oder Flo schon gesetzt haben, bleibt stehen. Leerer Text zählt nicht.
    // Ohne Grenzwert helfen auch fehlende Angaben nicht weiter, deshalb steht "kein Grenzwert" vorn.
    if (!m.klaerung_grund) m.klaerung_grund = m.grenzwert_status === 'fehlt' || m.grenzwert_status === 'vorschlag' ? 'kein Grenzwert'
      : (m.grenzwert_merkmale_fehlend ?? []).length ? `Angaben fehlen: ${m.grenzwert_merkmale_fehlend.join(', ')}`
      : String(m.grenzwert_hinweis ?? 'Prüfung erforderlich').split(':')[0];
  } else {
    m.status = m.status === 'ausstehend' ? 'ausstehend' : 'vollstaendig';
    m.klaerung_grund = null;
  }
}
const ohneHuelle = liste.filter(m => m._huelle === undefined);
const zaehle = (ms) => ({ messungen: ms.length,
  befund: ms.filter(m => m.bewertung === 'Befund').length,
  kein_befund: ms.filter(m => m.bewertung === 'Kein Befund').length,
  pruefung_erforderlich: ms.filter(m => m.bewertung === 'Prüfung erforderlich').length,
  stand: ms[0]?.grenzwert_stand ?? null });

// Block "gutachten": genau Carlos Eingabeformat (Baustein Gutachtenentwurf), dazu je Messung die Felder,
// die sonst verloren gingen (Quelle, Hinweis, Status, Klärung, Warnungen). Carlo liest {{ $json.gutachten }}.
// Fehlt eine Angabe, bleibt das Feld weg: bei Carlo wird daraus eine gelbe Lücke.
const TABELLE = '__TABELLE__';
const nur = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && !v.length)));
const eins = (werte) => { const s = [...new Set(werte.filter(Boolean))]; return s.length ? s.join(', ') : undefined; };
const gutachten = (h, ms) => {
  const stand = ms.find(m => m.grenzwert_stand)?.grenzwert_stand;
  const nameVon = (id) => { if (!id) return null; const p = ms.find(m => namen(m).includes(id)) ?? (h.proben ?? []).find(p => p.probe_id === id || p.probe === id); return p?.probe ?? id; };
  const messung = (m) => nur({
    parameter: m.parameter, ergebnis: m.wert_roh ?? m.ergebnis_roh, einheit: m.einheit,
    testgrenzwert: m.grenzwert == null ? undefined : [m.grenzwert, m.grenzwert_einheit].filter(x => x && x !== '–' && x !== '-').join(' '),
    bewertung: m.bewertung, labornummer: m.labornummer, seite: m.seite,
    verfahren: m.verfahren_labor ?? m.verfahren, bemerkung: m.bemerkung, bestimmungsgrenze: m.bg == null ? undefined : String(m.bg),
    // Zusatz aus dem Grenzwert-Pfad
    faserart: m.faserart, gehaltsklasse: m.gehaltsklasse,
    grenzwert_quelle: m.grenzwert_quelle, grenzwert_bezug: m.grenzwert_bezug, grenzwert_hinweis: m.grenzwert_hinweis,
    status: m.status, klaerung_grund: m.klaerung_grund,
    klaerung: (m.grenzwert_klaerung ?? []).map(k => k.frage).filter(Boolean),
    warnungen: (m.grenzwert_warnungen ?? []).filter(w => w.code !== 'FALL_NEU').map(w => w.text),
  });
  // Proben: Flos Probenliste zuerst (auch Proben ohne Laborwert), dann Proben, die nur in den Messungen stehen
  const basis = new Map();
  for (const p of h.proben ?? []) basis.set(p.probe ?? p.probe_id, p);
  for (const m of ms) { const k = m.probe ?? m.probe_id; if (![...basis.values()].some(p => namen(p).includes(k) || p.probe_id === m.probe_id)) basis.set(k, m); }
  const proben = [...basis.values()].map(p => {
    const eigene = ms.filter(m => (p.probe_id && m.probe_id === p.probe_id) || (p.probe && m.probe === p.probe));
    const m0 = eigene[0] ?? p;
    const typ = String(m0.probentyp ?? p.probentyp ?? '').toLowerCase();
    return { ...nur({
      probe: m0.probe ?? p.probe ?? p.probe_id, raum: m0.raum ?? m0.Raum, bauteil: m0.bauteil ?? m0.Bauteil, material: m0.material ?? m0.Material,
      foto: m0.foto ?? m0.Foto, geschoss: m0.geschoss ?? p.geschoss, probenart: typ ? typ[0].toUpperCase() + typ.slice(1) : undefined }),
      notiz: m0.lage ?? m0.Notiz ?? '', parallelprobe_zu: nameVon(m0.parallelprobe_zu || m0['Parallelprobe zu'] || p.parallelprobe_zu),
      messungen: eigene.map(messung) };
  });
  const offen = ms.filter(m => m.bewertung === 'Prüfung erforderlich').map(m => nur({
    probe: m.probe ?? m.probe_id, parameter: m.parameter, ergebnis: m.wert_roh ?? m.ergebnis_roh, seite: m.seite,
    // Ohne Grenzwert helfen die Fragen zu Merkmalen nicht weiter, dann bleiben sie hier weg.
    grund: m.klaerung_grund, klaerung: m.klaerung_grund === 'kein Grenzwert' ? [] : (m.grenzwert_klaerung ?? []).map(k => k.frage).filter(Boolean) }));
  const a = h.auftrag ?? {};
  const labore = new Map();
  for (const m of ms) {
    const k = m.labor ?? m.pruefbericht_nr; if (!k) continue;
    const l = labore.get(k) ?? { name: m.labor, parameter: new Set(), proben: new Set(), verfahren: new Set(), pruefbericht: new Set(), datum: new Set() };
    l.parameter.add(m.parameter); l.proben.add(m.probe ?? m.probe_id); if (m.verfahren_labor) l.verfahren.add(m.verfahren_labor);
    if (m.pruefbericht_nr) l.pruefbericht.add(m.pruefbericht_nr); if (m.pruefbericht_datum) l.datum.add(m.pruefbericht_datum);
    labore.set(k, l);
  }
  // Leere Listen bleiben stehen: offene_messungen: [] heißt "nichts offen".
  return {
    ...nur({ fall: h.projekt_id ?? a.projekt_id ?? ms[0]?.projekt_id }),
    status: 'Entwurf zur fachlichen Prüfung',
    quellen: nur({ laborbericht: eins(ms.map(m => m.datei)) ?? h.quellen?.labor?.name, probendaten: h.quellen?.proben?.name,
      testregeln: `${TABELLE}, Stand ${stand ?? '?'}` }),
    // Projektleiter: Carlo nimmt ihn als Bearbeiter, wenn kein Bearbeiter angegeben ist.
    kopf: nur({ projektnummer: h.projekt_id ?? a.projekt_id ?? ms[0]?.projekt_id, auftrags_id: h.auftrag_id ?? a.auftrag_id ?? ms[0]?.auftrag_id,
      beauftragung_datum: a.auftragsdatum ?? ms[0]?.auftragsdatum, projektleiter: a.projektleiter ?? ms[0]?.projektleiter,
      objekt: a.objekt_name ?? ms[0]?.objekt_name, adresse: a.objekt_adresse ?? ms[0]?.objekt_adresse,
      auftraggeber: a.auftraggeber ?? ms[0]?.auftraggeber, begehung_datum: h.status?.begehung_datum ?? ms[0]?.begehung_datum,
      labor: eins(ms.map(m => m.labor)), laborbericht_datum: eins(ms.map(m => m.pruefbericht_datum)), grenzwert_stand: stand }),
    labore: [...labore.values()].map(l => nur({ name: l.name, parameter: eins([...l.parameter]), proben: eins([...l.proben]),
      verfahren: eins([...l.verfahren]), pruefbericht: eins([...l.pruefbericht]), datum: eins([...l.datum]) })),
    offene_messungen: offen,
    proben,
  };
};
const aus = huellen.map((h, i) => {
  const ms = liste.filter(m => m._huelle === i).map(({ _huelle, ...m }) => m);
  return { json: { ...h, messungen: ms, grenzwerte: zaehle(ms), gutachten: gutachten(h, ms) } };
});
return [...aus, ...ohneHuelle.map(m => ({ json: m }))];
