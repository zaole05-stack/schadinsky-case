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
let SYNONYME = {};
function baueSynonyme() {
  SYNONYME = {};
  for (const [schluessel, p] of Object.entries(REGELN.parameter)) {
    for (const s of [schluessel, p.name, ...(p.synonyme ?? [])]) SYNONYME[norm(s)] = schluessel;
  }
}
baueSynonyme();

// Gelernte und neue Regeln aus der n8n-Datentabelle gw_regeln einspielen.
// Gleiche regel_id ersetzt die eingebaute Regel, status "inaktiv" schaltet sie ab.
// Vom Agenten gefundene Werte gelten nach Blancos Bestätigung nur 3 Monate. Danach wird die Regel nicht mehr geladen:
// Der Stoff ist wieder eine Lücke, der Agent recherchiert neu, Blanco bestätigt neu. Die alte Zeile bleibt als Verlauf stehen.
// Korrekturen der PL (Erfahrung) laufen nicht ab.
const AGENT_ABLAUF_TAGE = 90;
function regelnAusTabelle(zeilen) {
  const geladen = { grenzwert: 0, fallregel: 0, parameter: 0, inaktiv: 0, abgelaufen: 0, abgelaufen_ids: [], fehler: [] };
  REGELN.fallregeln = REGELN.fallregeln ?? [];
  for (const z of zeilen ?? []) {
    if (!z || !z.regel_id) continue;
    if (String(z.status).toLowerCase() === 'inaktiv') {
      REGELN.regeln = REGELN.regeln.filter(r => r.id !== z.regel_id);
      REGELN.fallregeln = REGELN.fallregeln.filter(r => r.id !== z.regel_id);
      geladen.inaktiv++; continue;
    }
    let daten;
    try { daten = JSON.parse(z.daten); } catch (e) { geladen.fehler.push(z.regel_id); continue; }
    const vomAgenten = z.art === 'parameter' ? String(z.regel_id).startsWith('P-') : daten.quelle === 'Agent, bestätigt';
    const bestaetigt = Date.parse(String(z.bestaetigt_am ?? '').slice(0, 10));
    if (vomAgenten && !Number.isNaN(bestaetigt) && (Date.parse(HEUTE) - bestaetigt) / 86400000 > AGENT_ABLAUF_TAGE) {
      geladen.abgelaufen++; geladen.abgelaufen_ids.push(z.regel_id); continue;
    }
    const neu = { ...daten, id: z.regel_id, haerte: z.haerte || daten.haerte || 'H5',
      bestaetigt: z.bestaetigt_von ? `${z.bestaetigt_von} am ${z.bestaetigt_am}` : null };
    if (z.art === 'parameter') { REGELN.parameter[daten.schluessel] = daten; geladen.parameter++; continue; }
    const liste = z.art === 'fallregel' ? 'fallregeln' : 'regeln';
    REGELN[liste] = REGELN[liste].filter(r => r.id !== z.regel_id).concat([neu]);
    geladen[z.art === 'fallregel' ? 'fallregel' : 'grenzwert']++;
  }
  baueSynonyme();
  return geladen;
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
  const text = String(roh ?? '').replace(/\s+/g, ' ').trim();
  const t = text.toLowerCase();
  // Zuerst die Verneinung, dann der Nachweis: "nicht nachgewiesen" darf nie als Befund gelesen werden.
  if (/^(n\.?\s*n\.?|nicht nachgewiesen|nicht nachweisbar|negativ)(\b|$|\s|[-–(,])/.test(t) && !/%|spuren/.test(t)) return { art: 'negativ' };
  if (/^(nachgewiesen|positiv)$/.test(t)) return { art: 'positiv' };
  if (/^(nachgewiesen|positiv)\s*[-–(,:]/.test(t) && !/%|spuren|\d/.test(t)) return { art: 'positiv', zusatz: text.replace(/^(nachgewiesen|positiv)\s*[-–(,:]\s*/i, '').replace(/\)$/, '') };
  if (/%|spuren/.test(t)) {
    const zahlen = (t.match(/\d+(?:,\d+)?/g) || []).map(z => Number(z.replace(',', '.')));
    if (t.includes('<') || zahlen.length === 0) return { art: 'gehaltsklasse_offen', text };
    return { art: 'gehaltsklasse', lo: Math.min(...zahlen) * 10000, hi: Math.max(...zahlen) * 10000, text };
  }
  const luft = luftFaktor(einheit);
  const faktor = luft ?? einheitFaktor(einheit);
  const dim = luft !== null ? 'luft' : 'feststoff';
  const kleiner = text.match(/^<\s*(.+)$/);
  if (kleiner) {
    const bg = leseZahl(kleiner[1]);
    if (bg === null) return { art: 'unlesbar', text };
    if (faktor === null) return { art: 'einheit_unbekannt', text };
    return { art: 'kleiner_bg', lo: 0, hi: bg * faktor, dim };
  }
  const z = leseZahl(text);
  if (z === null) return { art: 'unlesbar', text };
  if (faktor === null) return { art: 'einheit_unbekannt', text };
  return { art: 'zahl', lo: z * faktor, hi: z * faktor, dim };
}

// Raumluft: Faktor auf ng/m³. null = keine Luft-Einheit.
function luftFaktor(einheit) {
  const e = String(einheit ?? '').toLowerCase().replace(/\s/g, '').replace('³', '3');
  if (e === 'ng/m3') return 1;
  if (e === 'µg/m3' || e === 'ug/m3') return 1000;
  if (e === 'mg/m3') return 1e6;
  return null;
}
function dimVon(einheit) { return luftFaktor(einheit) !== null ? 'luft' : 'feststoff'; }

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
    const k = (b === 'BERLIN') ? 'BE' : (b === 'BRANDENBURG') ? 'BB' : b;
    return REGELN.laender[k]?.erkennung ? k : null;
  }
  const adresse = String(m.objekt_adresse ?? '');
  const ort = adresse.split(',').pop().replace(/\d/g, '').trim().toLowerCase();
  if (!ort) return null;
  for (const land of Object.keys(REGELN.laender).filter(k => REGELN.laender[k]?.erkennung)) {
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
  if (regel.bezug === 'kein') { /* Raumluft, Hausstaub: keine Bezugsbasis */ }
  else if (regel.bezug !== 'OS' && regel.bezug !== 'TS') { hi = hi * F_TS; lo = lo * F_OS; }   // Bezug der Regel unbekannt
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

function gueltigAm(r, stichtag) {
  return (!r.gueltig_ab || r.gueltig_ab <= stichtag) && (!r.gueltig_bis || r.gueltig_bis >= stichtag);
}

function regelnFuer(schluessel, land, zweck, klasse, art, nutzung, stichtag, projekt) {
  return REGELN.regeln.filter(r =>
    r.parameter === schluessel && r.zweck === zweck && gueltigAm(r, stichtag ?? HEUTE) &&
    (r.laender ? r.laender.includes(land) : true) &&
    (r.projekte ? r.projekte.includes(projekt) : true) &&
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
  const stichtag = stichtagVon(m);
  const klasse = materialKlasse(m.Material ?? m.material);
  const art = abfallart(m.Material ?? m.material);
  aus.grenzwert_fall = { bundesland: land, zweck, materialklasse: klasse, abfallart: klasse === 'nicht_mineralisch' ? null : art };

  if (!land) {
    aus.grenzwert_status = 'fehlt';
    const namen = Object.values(REGELN.laender).filter(l => l?.erkennung).map(l => l.name);
    aus.grenzwert_hinweis = `BUNDESLAND_UNBEKANNT: Objekt liegt nicht erkennbar in ${namen.join(' oder ')}. Regeltabelle gilt nur für ${namen.join('/')}.`;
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
    let regeln = regelnFuer(schluessel, land, zweck, s, art, m.flaechennutzung, stichtag, projektId(m));
    if (wert.dim) {
      const passend = regeln.filter(r => dimVon(r.einheit) === wert.dim);
      if (regeln.length && !passend.length) gruende.add(`EINHEIT_PRUEFEN: "${m.einheit}" passt nicht zu den Werten (${[...new Set(regeln.map(r => r.einheit))].join(', ')}).`);
      regeln = passend;
    }
    const offenMerkmal = new Map();
    regeln = regeln.filter(r => {
      if (!r.wenn_merkmale) return true;
      const b = pruefeBedingung({ merkmale: r.wenn_merkmale }, { m });
      if (b.ok === null) { offenMerkmal.set(r.id, b.fehlend); return true; }
      return b.ok;
    });
    if (regeln.length === 0) { ergebnisse.push('keine_regel'); continue; }
    const zusammen = (liste) => liste.includes('Befund') ? 'Befund' : liste.length && liste.every(x => x === 'Kein Befund') ? 'Kein Befund' : 'offen';
    const je = regeln.map(r => {
      angewendet.set(r.id, r);
      const b = bewerteMitRegel(wert, bezug, r);
      if (b.grund) gruende.add(b.grund);
      return { r, e: b.ergebnis };
    });
    const mitAllen = zusammen(je.map(x => x.e));
    const sicher = zusammen(je.filter(x => !offenMerkmal.has(x.r.id)).map(x => x.e));
    if (offenMerkmal.size && sicher !== mitAllen) {
      // Der Wert hängt an einem unbekannten Merkmal -> Prüfung erforderlich + Klärungsfrage
      ergebnisse.push('offen');
      for (const [id, fehlend] of offenMerkmal) {
        const r = REGELN.regeln.find(x => x.id === id);
        for (const f of fehlend) (aus._klaerung_regeln ??= []).push({ merkmal: f, regel: { id: r.id, titel: r.wirkung, fall: r.fall ?? '-', fundstelle: r.fundstelle } });
        gruende.add(`MERKMAL_FEHLT: ${fehlend.join(', ')} entscheidet, ob ${r.id} (${zahlDe(r.grenzwert)} ${r.einheit}) gilt.`);
      }
    } else ergebnisse.push(mitAllen);
  }

  const liste = [...angewendet.values()];
  aus.grenzwerte_angewendet = liste.map(r => ({ id: r.id, grenzwert: r.grenzwert, einheit: r.einheit, bezug: r.bezug, material: r.material, wirkung: r.wirkung, quelle: quelleText(r) }));
  if (liste.length === 0) {
    aus.grenzwert_status = 'fehlt';
    if (zweck === 'abfall') {
      aus.grenzwert_luecke = { parameter: String(m.parameter), material: String(m.Material ?? m.material ?? ''), materialklasse: klasse, bundesland: land, zweck };
      aus.grenzwert_hinweis = `KEINE_REGEL: Für "${m.parameter}" gibt es beim Zweck "${zweck}" keinen Wert in der Regeltabelle. Recherche-Agent wird gefragt.`;
    } else {
      aus.grenzwert_hinweis = `KEINE_REGEL: Für "${m.parameter}" gibt es beim Zweck "${zweck}" keinen Wert in der Regeltabelle.`;
    }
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
// ===== Merkmale, Fallregeln, Klärungsfragen, Warnsignale, Zusatzzwecke (POP) =====
const HEUTE = new Date().toISOString().slice(0, 10);
const STUFE = { 'Kein Befund': 0, 'Prüfung erforderlich': 1, 'Befund': 2 };

function stichtagVon(m) {
  const d = String(m.merkmale?.entsorgung_datum ?? '').slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : HEUTE;
}

// Merkmal lesen: leer, "unbekannt" oder fehlend = undefined. ja/nein vereinheitlicht.
function merkmal(m, id) {
  let v = m.merkmale?.[id];
  if (v === undefined || v === null || v === '' || String(v).toLowerCase() === 'unbekannt') return undefined;
  if (v === true) return 'ja';
  if (v === false) return 'nein';
  if (Array.isArray(v)) return v.length ? v.map(x => String(x).toLowerCase()) : undefined;
  const typ = REGELN.merkmale?.liste?.[id]?.typ;
  if (typ === 'mehrfach') return String(v).split(/[,;]/).map(x => x.trim().toLowerCase()).filter(Boolean);
  if (typ === 'zahl') { const z = Number(String(v).replace(',', '.')); return Number.isFinite(z) ? z : undefined; }
  if (typ === 'ja_nein') { const s = String(v).toLowerCase(); return ['ja', 'j', 'yes', '1', 'true'].includes(s) ? 'ja' : 'nein'; }
  return String(v).toLowerCase();
}

function passtMerkmal(wert, soll) {
  if (soll && typeof soll === 'object' && !Array.isArray(soll)) {
    if ('lt' in soll) return wert < soll.lt;
    if ('gt' in soll) return wert > soll.gt;
    return false;
  }
  const sollListe = [].concat(soll).map(s => String(s).toLowerCase());
  const istListe = [].concat(wert);
  return istListe.some(w => sollListe.includes(String(w)));
}

function enthaeltWort(text, woerter) {
  const t = String(text ?? '').toLowerCase();
  return woerter.some(w => t.includes(w.toLowerCase()));
}

// Bedingung prüfen: true / false / null (= hängt an fehlenden Merkmalen)
function pruefeBedingung(wenn, ctx) {
  const w = wenn ?? {};
  if (w.parameter && !w.parameter.includes(ctx.schluessel)) return { ok: false };
  if (w.parameter_name && (parameterSchluessel(w.parameter_name) ?? norm(w.parameter_name)) !== (ctx.schluessel ?? norm(ctx.m.parameter))) return { ok: false };
  if (w.materialklasse && !w.materialklasse.includes(ctx.klasse)) return { ok: false };
  if (w.land && !w.land.includes(ctx.land)) return { ok: false };
  if (w.ergebnis && !w.ergebnis.includes(ctx.ergebnis)) return { ok: false };
  if (w.wertart && !w.wertart.includes(ctx.wertart)) return { ok: false };
  if (w.material_wort && !enthaeltWort(ctx.material, w.material_wort)) return { ok: false };
  if (w.bauteil_wort && !enthaeltWort(`${ctx.bauteil} ${ctx.material}`, w.bauteil_wort)) return { ok: false };
  if (w.projekt_id && !w.projekt_id.includes(ctx.projekt_id)) return { ok: false };
  if (w.zweck && !w.zweck.includes(ctx.m.zweck || 'abfall')) return { ok: false };
  if (w.wert_ueber != null) {
    const v = leseWert(ctx.m.ergebnis_roh, ctx.m.einheit);
    if (!(['zahl', 'gehaltsklasse'].includes(v.art) && v.lo > w.wert_ueber)) return { ok: false };
  }
  const fehlend = [];
  for (const [id, soll] of Object.entries(w.merkmale ?? {})) {
    const wert = merkmal(ctx.m, id);
    if (wert === undefined) { fehlend.push(id); continue; }
    if (!passtMerkmal(wert, soll)) return { ok: false };
  }
  return fehlend.length ? { ok: null, fehlend } : { ok: true };
}

// Ist Brandenburg beteiligt (Anfallort oder Zielanlage)? true / false / null
function bbBeteiligt(ctx) {
  if (ctx.land === 'BB') return true;
  const ziel = merkmal(ctx.m, 'zielanlage_land');
  if (ziel === undefined) return null;
  return ziel === 'bb';
}

function klaerungsFrage(id, regel) {
  const def = REGELN.merkmale?.liste?.[id] ?? { frage: id, typ: 'text' };
  return { frage_id: `merkmal:${id}`, merkmal: id, frage: def.frage, typ: def.typ, optionen: def.optionen ?? null,
    grund: `${regel.id} ${regel.titel} (Fall ${regel.fall}, ${regel.fundstelle})` };
}

function wendeFallregelnAn(m, aus, kontext) {
  const ctx = { m, ...kontext, ergebnis: aus.bewertung };
  const basis = aus.bewertung;
  let hoch = STUFE[basis];
  let senken = false;
  const hinweise = [];
  const angewendet = [];
  const klaerung = new Map();
  for (const k of aus._klaerung_regeln ?? []) if (!klaerung.has(k.merkmal)) klaerung.set(k.merkmal, klaerungsFrage(k.merkmal, k.regel));
  delete aus._klaerung_regeln;
  for (const r of REGELN.fallregeln ?? []) {
    let b = pruefeBedingung(r.wenn, ctx);
    if (b.ok === false) continue;
    // Wirkung bestimmen: nur Hinweis, wenn so markiert, H3/H4 (Empfehlung) oder BB-Regel ohne BB-Bezug
    let nurHinweis = r.nur_hinweis || ['H3', 'H4'].includes(r.haerte) || !r.dann?.bewertung;
    if (r.nur_bb_verbindlich && !nurHinweis) {
      const bb = bbBeteiligt(ctx);
      if (bb === false) nurHinweis = true;
      else if (bb === null) b = { ok: b.ok === true ? null : b.ok, fehlend: [...(b.fehlend ?? []), 'zielanlage_land'] };
    }
    let ziel = r.dann?.bewertung;
    if (r.haerte === 'H5' && ziel) ziel = 'Prüfung erforderlich';      // Erfahrung entscheidet nie allein
    const hebt = !nurHinweis && ziel && STUFE[ziel] > STUFE[basis];
    const senkt = !nurHinweis && ziel === 'Kein Befund' && basis === 'Prüfung erforderlich' && ['H1', 'H2'].includes(r.haerte);
    if (b.ok === true) {
      if (hebt) hoch = Math.max(hoch, STUFE[ziel]);
      if (senkt) senken = true;
      if (r.dann?.hinweis) hinweise.push(`${r.dann.hinweis} [${r.id}, ${r.fundstelle}]`);
      angewendet.push({ id: r.id, fall: r.fall, titel: r.titel, haerte: r.haerte,
        wirkung: hebt ? ziel : senkt ? 'Kein Befund' : 'Hinweis', quelle: `${r.fundstelle} (${r.quelle})`, bestaetigt: r.bestaetigt ?? null });
    } else if (hebt || senkt || r.frage_bei_fehlend) {
      // Ergebnis hängt an fehlenden Merkmalen -> Klärungsfrage. Nie "Kein Befund" ohne das Merkmal.
      for (const id of b.fehlend) if (!klaerung.has(id)) klaerung.set(id, klaerungsFrage(id, r));
      if (hebt) hoch = Math.max(hoch, STUFE['Prüfung erforderlich']);
      hinweise.push(`MERKMAL_FEHLT: ${b.fehlend.join(', ')} entscheidet über ${r.id} ${r.titel}.`);
    }
  }
  const stufen = Object.keys(STUFE);
  let neu = stufen[hoch];
  if (hoch === STUFE[basis] && senken && !klaerung.size) neu = 'Kein Befund';
  aus.bewertung = neu;
  if (hinweise.length) aus.grenzwert_hinweis = [aus.grenzwert_hinweis, ...hinweise].filter(Boolean).join(' | ');
  aus.grenzwert_fallregeln = angewendet;
  aus.grenzwert_klaerung = [...klaerung.values()];
  aus.grenzwert_merkmale_fehlend = [...klaerung.keys()];
}

// Zusatzzwecke (POP): immer zusätzlich prüfen, Bewertung bleibt.
function zusatzPruefung(m, aus, schluessel, wert, bezug, stichtag) {
  aus.grenzwert_zusatz = [];
  if (wert.dim === 'luft' || ['innenraum', 'boden'].includes(m.zweck)) return;   // POP-VO gilt für Abfall, nicht für Raumluft oder Boden vor Ort
  if (!schluessel || !['zahl', 'kleiner_bg', 'gehaltsklasse'].includes(wert.art) && wert.art !== 'negativ') return;
  for (const zweck of Object.keys(REGELN.zusatz_zwecke ?? {})) {
    for (const r of REGELN.regeln.filter(r => r.zweck === zweck && r.parameter === schluessel && gueltigAm(r, stichtag))) {
      const b = bewerteMitRegel(wert, bezug, r);
      aus.grenzwert_zusatz.push({ zweck, regel: r.id, ergebnis: b.ergebnis === 'offen' ? 'Prüfung erforderlich' : b.ergebnis,
        grenzwert: r.grenzwert, einheit: r.einheit, wirkung: r.wirkung, quelle: quelleText(r), stichtag });
      if (b.ergebnis === 'Befund') aus.grenzwert_hinweis = [aus.grenzwert_hinweis, `POP_ZERSTOERUNG: über ${zahlDe(r.grenzwert)} mg/kg (${r.fundstelle}). Nicht deponieren, zerstören.`].filter(Boolean).join(' | ');
    }
  }
}

function warnsignale(m, aus, schluessel, wert, stichtag, gesehen) {
  const w = [];
  const ws = REGELN.warnsignale ?? {};
  // 1. Stichwörter im Freitext
  const text = [m.Material ?? m.material, m.Bauteil, m.Notiz, m.Raum, m.bemerkung].filter(Boolean).join(' ').toLowerCase();
  for (const s of ws.stichworte ?? []) {
    if (s.wort === 'brand' && /brandschutz|brandwand/.test(text) && !/brand(?!schutz|wand)/.test(text)) continue;
    const re = s.wort === 'öl' ? /öl(?![a-zäöüß])/ : null;
    if (re ? re.test(text) : text.includes(s.wort)) w.push({ code: 'STICHWORT', fall: s.fall, text: s.text });
  }
  // 2. Knapp an der Schwelle (eindeutiges Ergebnis, aber weniger als 10 % Abstand)
  const regeln = aus.grenzwerte_angewendet ?? [];
  if (['zahl'].includes(wert.art) && ['Befund', 'Kein Befund'].includes(aus.bewertung)) {
    for (const r of regeln) {
      if (Math.abs(wert.lo - r.grenzwert) / r.grenzwert <= (ws.knapp_an_schwelle ?? 0.1))
        w.push({ code: 'KNAPP_AN_SCHWELLE', fall: null, text: `Messwert liegt weniger als 10 % von ${zahlDe(r.grenzwert)} ${r.einheit} (${r.id}) entfernt. Messunsicherheit beachten.` });
    }
  }
  // 3. Stufe mit Datum wechselt (z. B. PBDE)
  if (schluessel && ['zahl', 'gehaltsklasse'].includes(wert.art)) {
    for (const r of REGELN.regeln.filter(r => r.parameter === schluessel && r.gueltig_ab && r.gueltig_ab > stichtag)) {
      if (wert.lo > r.grenzwert) w.push({ code: 'STUFE_WECHSELT', fall: 'T1', text: `Ab ${r.gueltig_ab} gilt ${zahlDe(r.grenzwert)} ${r.einheit} (${r.id}, ${r.fundstelle}). Dann ist der Wert darüber.` });
    }
  }
  // 4. Analyse zu alt
  const datum = String(m.analyse_datum ?? m.pruefdatum ?? '').slice(0, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(datum)) {
    const tage = (new Date(stichtag) - new Date(datum)) / 86400000;
    if (tage > (ws.analyse_max_tage ?? 365)) w.push({ code: 'ANALYSE_ALT', fall: 'GZ8', text: `Analyse vom ${datum} ist älter als ein Jahr. Behörde erkennt sie in der Regel nicht an.` });
  }
  // 5. Fall noch nie gesehen
  const sig = signatur(m, aus, schluessel);
  aus._signatur = sig;
  if (gesehen && gesehen.size > 0 && !gesehen.has(sig)) w.push({ code: 'FALL_NEU', fall: null, text: `Diese Kombination kam noch nie vor (${sig}). Bitte besonders prüfen.` });
  aus.grenzwert_warnungen = w;
}

function signatur(m, aus, schluessel) {
  const f = aus.grenzwert_fall ?? {};
  const v = merkmal(m, 'vornutzung');
  return [f.bundesland ?? '?', f.materialklasse ?? '?', schluessel ?? norm(m.parameter),
    v ? [].concat(v).sort().join('+') : '?', merkmal(m, 'massnahme') ?? '?', merkmal(m, 'bauwerksart') ?? '?'].join('|');
}

function projektId(m) {
  return String(m.projekt_id ?? m.auftrag_id ?? m.case_id ?? m.projektnummer ?? '') || null;
}

// Volle Bewertung einer Messung: Regeltabelle + Fallregeln + Zusatz + Warnsignale
function bewerteVoll(m, gesehen) {
  const aus = bewerteEcht(m);
  const schluessel = parameterSchluessel(m.parameter);
  const wert = leseWert(m.ergebnis_roh, m.einheit);
  const stichtag = stichtagVon(m);
  aus.projekt_id = projektId(m);
  aus.grenzwert_stichtag = stichtag;
  if (aus.grenzwert_fall?.bundesland) {
    wendeFallregelnAn(m, aus, { schluessel, land: aus.grenzwert_fall.bundesland, klasse: aus.grenzwert_fall.materialklasse,
      wertart: wert.art, material: m.Material ?? m.material, bauteil: m.Bauteil, projekt_id: aus.projekt_id });
    zusatzPruefung(m, aus, schluessel, wert, laborBezug(m), stichtag);
  } else {
    aus.grenzwert_fallregeln = []; aus.grenzwert_klaerung = []; aus.grenzwert_merkmale_fehlend = []; aus.grenzwert_zusatz = [];
  }
  warnsignale(m, aus, schluessel, wert, stichtag, gesehen);
  return aus;
}
// ===== Ende Kern =====
