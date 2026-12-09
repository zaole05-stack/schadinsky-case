// ===== Kern: Grenzwerte ermitteln und vergleichen (ohne KI) =====
// Wird von bauen.py in die Code-Knoten eingesetzt. REGELN und TESTTABELLE setzt bauen.py davor.

const WASSER_MAX = REGELN.annahmen.wassergehalt_max;      // 0.2
const F_TS = 1 / (1 - WASSER_MAX);                         // TS höchstens 1,25 × Messwert
const F_OS = 1 - WASSER_MAX;                               // OS mindestens 0,8 × Messwert

function norm(s) {
  return String(s ?? '').toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]/g, '');
}

// Parameter-Schlüssel aus dem Laborbericht-Namen (z. B. "PAK (EPA 16)" -> "PAK16")
const SYNONYME = {};
for (const [schluessel, p] of Object.entries(REGELN.parameter)) {
  for (const s of [schluessel, p.name, ...p.synonyme]) SYNONYME[norm(s)] = schluessel;
}
function parameterSchluessel(name) { return SYNONYME[norm(name)] ?? null; }

// Zahl nach Oles Regel: Punkt nur als Tausenderpunkt, wenn genau drei Ziffern folgen.
function leseZahl(s) {
  const t = String(s).replace(/\s/g, '');
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) return Number(t.replace(/\./g, '').replace(',', '.'));
  if (/^\d+(,\d+)?$/.test(t)) return Number(t.replace(',', '.'));
  return null;
}

// Messwert lesen. Ergebnis: {art, lo, hi} in mg/kg (lo/hi = Band, in dem der Wert liegt)
function leseWert(roh, einheit) {
  const text = String(roh ?? '').trim();
  const t = text.toLowerCase();
  if (/^(n\.?\s*n\.?|nicht nachgewiesen|nicht nachweisbar|negativ)$/.test(t)) return { art: 'negativ' };
  if (/^(nachgewiesen|positiv)$/.test(t)) return { art: 'positiv' };
  if (/%|spuren/.test(t)) {
    const zahlen = (t.match(/\d+(?:,\d+)?/g) || []).map(z => Number(z.replace(',', '.')));
    if (t.includes('<') || zahlen.length === 0) return { art: 'gehaltsklasse_offen', text };
    return { art: 'gehaltsklasse', lo: Math.min(...zahlen) * 10000, hi: Math.max(...zahlen) * 10000, text };
  }
  const faktor = einheitFaktor(einheit);
  const kleiner = text.match(/^<\s*(.+)$/);
  if (kleiner) {
    const bg = leseZahl(kleiner[1]);
    if (bg === null) return { art: 'unlesbar', text };
    if (faktor === null) return { art: 'einheit_unbekannt', text };
    return { art: 'kleiner_bg', lo: 0, hi: bg * faktor };
  }
  const z = leseZahl(text);
  if (z === null) return { art: 'unlesbar', text };
  if (faktor === null) return { art: 'einheit_unbekannt', text };
  return { art: 'zahl', lo: z * faktor, hi: z * faktor };
}

// Einheit -> Faktor auf mg/kg Feststoff. null = keine Feststoff-Einheit (z. B. mg/l, ng/m³).
function einheitFaktor(einheit) {
  const e = String(einheit ?? '').toLowerCase().replace(/\s/g, '').replace(/(ts|tm|os)$/, '');
  if (e === 'mg/kg') return 1;
  if (e === 'µg/kg' || e === 'ug/kg') return 0.001;
  if (e === 'g/kg') return 1000;
  if (e.includes('%')) return 10000;
  return null;
}

function laborBezug(m) {
  const b = String(m.bezug ?? '').toUpperCase();
  if (b === 'OS' || b === 'TS') return b;
  const e = String(m.einheit ?? '').toUpperCase();
  if (/\b(TS|TM)\b/.test(e)) return 'TS';
  if (/\bOS\b/.test(e)) return 'OS';
  return null;
}

function bundesland(m) {
  if (m.bundesland) {
    const b = String(m.bundesland).toUpperCase();
    if (b === 'BE' || b === 'BERLIN') return 'BE';
    if (b === 'BB' || b === 'BRANDENBURG') return 'BB';
    return null;
  }
  const adresse = String(m.objekt_adresse ?? '');
  const ort = adresse.split(',').pop().replace(/\d/g, '').trim().toLowerCase();
  if (!ort) return null;
  for (const land of ['BE', 'BB']) {
    if (REGELN.laender[land].erkennung.some(o => ort.includes(o.toLowerCase()))) return land;
  }
  return null;
}

// Das längste passende Stichwort gewinnt: "Parkettkleber" schlägt "Kleber", "Bodenbelag" schlägt "Boden".
function materialKlasse(material) {
  const m = String(material ?? '').toLowerCase();
  let beste = { klasse: 'unklar', laenge: 0 };
  for (const klasse of ['unklar', 'nicht_mineralisch', 'mineralisch']) {
    for (const w of REGELN.material[klasse]) {
      if (m.includes(w.toLowerCase()) && w.length > beste.laenge) beste = { klasse, laenge: w.length };
    }
  }
  return beste.klasse;
}

function abfallart(material) {
  const m = String(material ?? '').toLowerCase();
  const arten = REGELN.material.abfallart_mineralisch;
  for (const [art, woerter] of Object.entries(arten)) {
    if (art === 'standard') continue;
    if (woerter.some(w => m.includes(w.toLowerCase()))) return art;
  }
  return arten.standard;
}

// Ein Band [lo, hi] gegen eine Regel prüfen -> 'Befund' | 'Kein Befund' | 'offen'
function vergleiche(wert, bezugLabor, regel) {
  let { lo, hi } = wert;
  if (regel.bezug !== 'OS' && regel.bezug !== 'TS') { hi = hi * F_TS; lo = lo * F_OS; }   // Bezug der Regel unbekannt
  else if (bezugLabor !== regel.bezug) {
    if (regel.bezug === 'TS') hi = hi * F_TS;          // TS liegt über OS
    else lo = lo * F_OS;
  }
  const g = regel.grenzwert;
  if (lo > g) return 'Befund';                         // gleich dem Grenzwert ist kein Befund
  if (regel.vergleich === 'messwert_ist_untergrenze') return 'offen';
  if (hi <= g) return 'Kein Befund';
  return 'offen';
}

function bewerteMitRegel(wert, bezugLabor, regel) {
  switch (wert.art) {
    case 'negativ': return { ergebnis: 'Kein Befund' };
    case 'positiv':
      return regel.befund_bei_nachweis ? { ergebnis: 'Befund' }
        : { ergebnis: 'offen', grund: 'Nur "nachgewiesen" ohne Zahl' };
    case 'gehaltsklasse_offen': return { ergebnis: 'offen', grund: `Gehaltsklasse "${wert.text}" nicht eindeutig` };
    case 'gehaltsklasse':
    case 'zahl':
    case 'kleiner_bg': {
      const e = vergleiche(wert, bezugLabor, regel);
      let grund = null;
      if (e === 'offen') grund = regel.vergleich === 'messwert_ist_untergrenze' ? regel.hinweis
        : (bezugLabor === null ? 'Bezugsbasis (OS/TS) im Laborbericht nicht angegeben, Wert liegt im Unsicherheitsband' : 'Wert liegt im Unsicherheitsband der Bezugsbasis');
      return { ergebnis: e, grund };
    }
    default: return { ergebnis: 'offen' };
  }
}

function regelnFuer(schluessel, land, zweck, klasse, art, nutzung) {
  return REGELN.regeln.filter(r =>
    r.parameter === schluessel && r.zweck === zweck &&
    (r.laender ? r.laender.includes(land) : true) &&
    (r.nutzung ? r.nutzung === nutzung : true) &&
    (r.material === 'alle' || (r.material === 'mineralisch' && klasse === 'mineralisch' &&
      (!r.abfallarten || r.abfallarten.includes(art)))));
}

function zahlDe(z) {
  return Number(z).toLocaleString('de-DE', { maximumFractionDigits: 3 });
}

function quelleText(r) {
  const q = REGELN.quellen[r.quelle];
  return `${r.fundstelle} (${r.quelle}${q ? ', Stand ' + q.stand : ''})`;
}

// Hauptfunktion für eine Messung im echten Modus
function bewerteEcht(m) {
  const aus = {
    Grenzwert: null, Einheit: null, bewertung: 'Prüfung erforderlich',
    grenzwert_bezug: null, grenzwert_quelle: null, grenzwert_stand: REGELN.stand,
    grenzwert_status: 'regel', grenzwert_hinweis: null, grenzwerte_angewendet: [],
    grenzwert_vorschlag: null, grenzwert_luecke: null,
  };
  const land = bundesland(m);
  const zweck = m.zweck || 'abfall';
  const klasse = materialKlasse(m.Material ?? m.material);
  const art = abfallart(m.Material ?? m.material);
  aus.grenzwert_fall = { bundesland: land, zweck, materialklasse: klasse, abfallart: klasse === 'nicht_mineralisch' ? null : art };

  if (!land) {
    aus.grenzwert_status = 'fehlt';
    aus.grenzwert_hinweis = 'BUNDESLAND_UNBEKANNT: Objekt liegt nicht erkennbar in Berlin oder Brandenburg. Regeltabelle gilt nur für BE/BB.';
    return aus;
  }
  const schluessel = parameterSchluessel(m.parameter);
  const wert = leseWert(m.ergebnis_roh, m.einheit);
  const bezug = laborBezug(m);

  if (wert.art === 'einheit_unbekannt') {
    aus.grenzwert_hinweis = `EINHEIT_PRUEFEN: "${m.einheit}" ist keine Feststoff-Einheit (erwartet mg/kg). Eluat oder Raumluft deckt die Regeltabelle nicht ab.`;
    aus.grenzwert_status = 'fehlt';
    return aus;
  }
  if (!schluessel) {
    aus.grenzwert_status = 'fehlt';
    if (zweck === 'abfall') {
      aus.grenzwert_luecke = { parameter: String(m.parameter), material: String(m.Material ?? m.material ?? ''), materialklasse: klasse, bundesland: land, zweck };
      aus.grenzwert_hinweis = 'PARAMETER_NICHT_IN_REGELTABELLE: Recherche-Agent wird gefragt.';
    } else {
      aus.grenzwert_hinweis = `PARAMETER_NICHT_IN_REGELTABELLE für Zweck "${zweck}".`;
    }
    return aus;
  }

  const szenarien = klasse === 'unklar' ? ['mineralisch', 'nicht_mineralisch'] : [klasse];
  const ergebnisse = [];
  const gruende = new Set();
  const angewendet = new Map();
  for (const s of szenarien) {
    const regeln = regelnFuer(schluessel, land, zweck, s, art, m.flaechennutzung);
    if (regeln.length === 0) { ergebnisse.push('keine_regel'); continue; }
    const teil = regeln.map(r => {
      angewendet.set(r.id, r);
      const b = bewerteMitRegel(wert, bezug, r);
      if (b.grund) gruende.add(b.grund);
      return b.ergebnis;
    });
    ergebnisse.push(teil.includes('Befund') ? 'Befund' : teil.every(x => x === 'Kein Befund') ? 'Kein Befund' : 'offen');
  }

  const liste = [...angewendet.values()];
  aus.grenzwerte_angewendet = liste.map(r => ({ id: r.id, grenzwert: r.grenzwert, einheit: r.einheit, bezug: r.bezug, material: r.material, wirkung: r.wirkung, quelle: quelleText(r) }));
  if (liste.length === 0) {
    aus.grenzwert_status = 'fehlt';
    aus.grenzwert_hinweis = `KEINE_REGEL: Für "${m.parameter}" gibt es beim Zweck "${zweck}" keinen Wert in der Regeltabelle.`;
    return aus;
  }
  // Strengster Wert zeigen (bei Asbest den Text, den das Gutachten braucht)
  const streng = liste.reduce((a, b) => (b.grenzwert < a.grenzwert ? b : a));
  aus.Grenzwert = schluessel === 'Asbest' ? '> 0,1 M.-% (Nachweis = Befund)' : zahlDe(streng.grenzwert);
  aus.Einheit = schluessel === 'Asbest' ? '–' : streng.einheit;
  aus.grenzwert_bezug = [...new Set(liste.map(r => r.bezug))].join(' / ');
  aus.grenzwert_quelle = liste.map(quelleText).join('; ');
  for (const r of liste) if (r.hinweis && r.vergleich !== 'messwert_ist_untergrenze') gruende.add(r.hinweis);

  const alle = new Set(ergebnisse);
  if (alle.size === 1 && (alle.has('Befund') || alle.has('Kein Befund'))) {
    aus.bewertung = ergebnisse[0];
  } else {
    aus.bewertung = 'Prüfung erforderlich';
    if (alle.size > 1 && szenarien.length > 1) gruende.add(`MATERIAL_UNKLAR: "${m.Material ?? m.material}" kann mineralisch sein oder nicht, das Ergebnis hängt davon ab (VH 2022 Tab. 4 gilt nur für mineralische Abfälle).`);
  }
  if (wert.art === 'unlesbar') gruende.add(`WERT_UNLESBAR: "${m.ergebnis_roh}"`);
  aus.grenzwert_hinweis = gruende.size ? [...gruende].join(' | ') : null;
  return aus;
}

// Testmodus: Oles erfundene Tabelle, ein Wert je Parameter, wie im Generator
function bewerteTest(m) {
  const aus = {
    Grenzwert: null, Einheit: null, bewertung: 'Prüfung erforderlich', grenzwert_bezug: null,
    grenzwert_quelle: 'grenzwerte.csv (erfunden für den Test)', grenzwert_stand: TESTTABELLE.stand,
    grenzwert_status: 'test', grenzwert_hinweis: null, grenzwerte_angewendet: [],
    grenzwert_vorschlag: null, grenzwert_luecke: null,
  };
  const zeile = TESTTABELLE.zeilen.find(z => norm(z.Parameter) === norm(m.parameter));
  if (!zeile) { aus.grenzwert_hinweis = 'PARAMETER_OHNE_GRENZWERT (Testtabelle)'; return aus; }
  aus.Grenzwert = zeile.Grenzwert; aus.Einheit = zeile.Einheit;
  const wert = leseWert(m.ergebnis_roh, m.einheit);
  if (String(zeile.Grenzwert).toLowerCase() === 'nachgewiesen = befund') {
    if (wert.art === 'positiv' || wert.art === 'gehaltsklasse') aus.bewertung = 'Befund';
    else if (wert.art === 'negativ') aus.bewertung = 'Kein Befund';
    return aus;
  }
  if (String(m.einheit) !== String(zeile.Einheit)) { aus.grenzwert_hinweis = 'EINHEIT_ABWEICHEND'; return aus; }
  const g = leseZahl(zeile.Grenzwert);
  if (wert.art === 'negativ') aus.bewertung = 'Kein Befund';
  else if (wert.art === 'zahl') aus.bewertung = wert.lo > g ? 'Befund' : 'Kein Befund';
  else if (wert.art === 'kleiner_bg' && wert.hi <= g) aus.bewertung = 'Kein Befund';
  else aus.grenzwert_hinweis = wert.art === 'unlesbar' ? 'WERT_UNLESBAR' : null;
  return aus;
}
// ===== Ende Kern =====
