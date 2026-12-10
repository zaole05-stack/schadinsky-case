// Werte prüfen: Werte aus der KI normalisieren und gegen den Originaltext (Textebene) prüfen.
// Die Zuordnung zum Projekt passiert danach im Knoten „Zuordnen und eintragen“.
// Regeln (Analyse 10.12.):
//  - Vergleich auf ganze Wörter/Zahlen, kein Teilstring: „3,1“ passt nicht in „13,1“, „P-3“ nicht in „P-30“.
//  - „nachgewiesen“ passt nie in „nicht nachgewiesen“.
//  - Der Wert muss im Block der Probe stehen (bis zur nächsten Probe), direkt hinter seinem Parameter.
//  - Zahlformat nur eindeutig: „3.100“ gilt nur als 3100, wenn das Dokument deutsche Dezimalkommas nutzt.
//  - Einheit muss im Dokument vorkommen.

const FASERN = ['chrysotil', 'amosit', 'krokydolith', 'tremolit', 'aktinolith', 'aktinolit', 'anthophyllit'];
const flach = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Muster für einen Wert als ganzes Wort: Leerzeichen flexibel, nichts davor oder danach angeklebt.
// Nach einer Zahl darf direkt eine Einheit folgen („4.120mg/kg“), aber keine weitere Ziffer.
function muster(wert, flags = 'iu') {
  const w = flach(wert);
  if (!w) return null;
  const kern = w.split(/\s+/).map(esc).join('\\s*').replace(/^(<|>|≤|≥)/, '$1\\s*');
  const davor = /^nachgewiesen/i.test(w) ? '(?<!nicht\\s{1,3})' : '';
  const danach = /\d$/.test(w) ? '(?!\\d|[.,]\\d)' : '(?![\\p{L}\\p{N}])';
  return new RegExp(`(?<![\\p{L}\\p{N}.,\\-])${davor}${kern}${danach}`, flags);
}
const steht = (text, wert) => { const m = muster(wert); return !!m && m.test(text); };
const stellen = (text, wert) => { const m = muster(wert, 'giu'); return m ? [...text.matchAll(m)].map(x => x.index) : []; };

// Zahlformat des Dokuments: deutsch (12,4) oder englisch (12.4)?
function zahlStil(text) {
  const de = /\d,\d/.test(text);
  const en = /(?<![\d.,])\d+\.(\d{1,2}|\d{4,})(?![\d.,])/.test(text);
  return { de, en };
}
function zahl(s, stil) {
  const t = s.replace(/\s+/g, '');
  if (/^\d+$/.test(t)) return { z: Number(t) };
  if (/^\d{1,3}(\.\d{3})*,\d+$/.test(t) || /^\d+,\d+$/.test(t)) {
    if (stil.en && !stil.de && /^\d{1,3},\d{3}$/.test(t)) return { mehrdeutig: true }; // 1,150 = 1150 (englisch)?
    return { z: Number(t.replace(/\./g, '').replace(',', '.')) };
  }
  if (/^\d{1,3}(\.\d{3})+$/.test(t)) {
    if (stil.de && !stil.en) return { z: Number(t.replace(/\./g, '')) };
    return { mehrdeutig: true }; // 3.100 = 3100 oder 3,1?
  }
  if (/^\d+\.\d+$/.test(t)) {
    if (stil.en && !stil.de) return { z: Number(t) };
    return { mehrdeutig: true };
  }
  return null;
}

// Wert einordnen: [wert_art, wert_zahl, zusatz]
function wertArt(roh, stil) {
  const t = roh.toLowerCase().replace(/\s+/g, ' ').trim();
  const faser = FASERN.find(f => t.includes(f)) ?? null;
  if (/^nicht nachgewiesen\b/.test(t)) return ['negativ', null, {}];
  if (/^n\. ?n\.?$/.test(t)) return ['nn', null, {}];
  if (/^(n\. ?b\.?|nicht bestimmt)$/.test(t)) return ['nicht_bestimmt', null, {}];
  const klasse = (roh.match(/(ca\.?\s*)?\d+(,\d+)?\s*[–-]\s*\d+(,\d+)?\s*(masse|ma\.?|gew\.?)?-?\s*%/i) ?? [null])[0];
  if (/^negativ\b/.test(t)) return ['negativ', null, {}];
  if (/^positiv\b/.test(t) || (/(^|\s)nachgewiesen\b/.test(t) && !/nicht nachgewiesen/.test(t)))
    return ['positiv', null, { faserart: faser, gehaltsklasse: klasse ? flach(klasse) : null }];
  const ki = t.match(/^ki ?= ?(\d+(?:,\d+)?)$/);
  if (ki) return ['zahl', Number(ki[1].replace(',', '.')), {}];
  if (/^spuren\b/.test(t)) return ['positiv', null, { faserart: faser, gehaltsklasse: 'Spuren' }];
  const bereich = t.match(/^(ca\.? ?)?(\d+(?:,\d+)?) ?[–-] ?(\d+(?:,\d+)?) ?(ma\.?-?%|%|gew\.?-?%)?/);
  if (bereich) return ['gehaltsklasse', null, { faserart: faser, gehaltsklasse: flach(roh) }];
  const vgl = t.match(/^(<|>|≤|≥) ?(.*)$/);
  if (vgl) {
    const art = vgl[1] === '<' || vgl[1] === '≤' ? 'kleiner_bg' : 'groesser';
    if (/^(bg|nwg|bestimmungsgrenze)$/.test(vgl[2])) return [art, null, {}];
    const z = zahl(vgl[2], stil);
    if (z?.mehrdeutig) return ['unklar', null, { grund: 'Zahlformat mehrdeutig' }];
    if (z) return [art, z.z, {}];
    return ['unklar', null, {}];
  }
  const z = zahl(t, stil);
  if (z?.mehrdeutig) return ['unklar', null, { grund: 'Zahlformat mehrdeutig' }];
  if (z) return ['zahl', z.z, {}];
  return ['unklar', null, {}];
}

return $input.all().map((item, i) => {
  const quelle = $('Text vereinheitlichen').itemMatching(i);
  const meta = quelle.json;
  const ki = item.json.output ?? {};
  // Vergleichstext: die Textebene des Dokuments, unabhängig davon, was die KI gelesen hat.
  const vergleich = String(meta.text ?? '');
  // Die Textebene bricht Tabellenzellen um („mg/kg⏎TS“, „nicht⏎nachgewiesen“) – deshalb auf einem flachen Text prüfen.
  const voll = flach(vergleich);
  const stil = zahlStil(vergleich);
  const probleme = [];
  if (item.json.ki_fehler) probleme.push(item.json.ki_fehler);

  const alle = ki.messungen ?? [];
  const alleProben = [...new Set(alle.map(m => flach(m.probe)).filter(Boolean))];
  const probenStellen = new Map(alleProben.map(p => [p, stellen(voll, p)]));
  // Block einer Probe: ab der Probe bis vor die nächste andere Probe (Folgezeilen ohne Probe gehören dazu).
  function bloecke(probe) {
    const andere = alleProben.filter(p => p !== probe).flatMap(p => probenStellen.get(p));
    return probenStellen.get(probe).map(start => {
      const ende = Math.min(voll.length, ...andere.filter(x => x > start));
      return voll.slice(start, ende);
    });
  }
  // Wert passt zum Parameter, wenn vor dem Wert als nächster Parameter (dieser Probe) genau dieser steht.
  // Steht kein Parameter der Probe im Block (Matrix-Layout, Parameter nur im Kopf), reicht der Wert im Block.
  function passt(block, probe, parameter, wert) {
    const orte = stellen(block, wert);
    if (!orte.length) return false;
    const params = [...new Set(alle.filter(m => flach(m.probe) === probe).map(m => flach(m.parameter)))];
    const pStellen = params.map(p => [p, stellen(block, p)]);
    if (pStellen.every(([, st]) => !st.length)) return true;
    return orte.some(o => {
      let best = -1, namen = [];
      for (const [p, st] of pStellen) for (const x of st) {
        if (x >= o) continue;
        if (x > best) { best = x; namen = [p]; } else if (x === best) namen.push(p);
      }
      return namen.includes(parameter);
    });
  }

  const messungen = alle.map(m => {
    const probe = flach(m.probe), parameter = flach(m.parameter), wert_roh = flach(m.wert_roh);
    const einheitRoh = flach(m.einheit);
    const [wert_art, wert_zahl, zusatz] = wertArt(wert_roh, stil);
    const wo = `${probe}/${parameter}`;
    const gefunden = bloecke(probe).some(b => passt(b, probe, parameter, wert_roh));
    if (!gefunden) probleme.push(`Wert ${wert_roh} zu ${wo} steht so nicht bei dieser Probe im Dokument`);
    if (wert_art === 'unklar') probleme.push(`Wert ${wert_roh} zu ${wo} nicht eindeutig lesbar${zusatz.grund ? ` (${zusatz.grund})` : ''}`);
    const istIndex = /\bKI\b|index/i.test(parameter) || /^KI\b/i.test(wert_roh); // KMF-Kanzerogenitätsindex hat keine Einheit
    const brauchtEinheit = ['zahl', 'kleiner_bg', 'groesser'].includes(wert_art) && !istIndex;
    if (brauchtEinheit && !einheitRoh) probleme.push(`Einheit fehlt zu ${wo}`);
    if (einheitRoh && !/^[-–]$/.test(einheitRoh) && !steht(voll, einheitRoh)) probleme.push(`Einheit ${einheitRoh} zu ${wo} steht nicht im Dokument`);
    const bgRoh = flach(m.bestimmungsgrenze);
    let bg = wert_art === 'kleiner_bg' ? wert_zahl : null;
    if (bgRoh) {
      const z = zahl(bgRoh.replace(/^[<≤]\s*/, ''), stil);
      if (!steht(voll, bgRoh)) probleme.push(`Bestimmungsgrenze ${bgRoh} zu ${wo} steht nicht im Dokument`);
      else if (z && !z.mehrdeutig) bg = z.z;
    }
    return {
      probe, parameter, wert_roh, wert_art, wert_zahl,
      einheit: einheitRoh || '–', labornummer: m.labornummer ?? null, seite: m.seite ?? null,
      medium: flach(m.medium) || null, bezug: flach(m.bezug) || null, bg,
      faserart: zusatz.faserart ?? null, gehaltsklasse: zusatz.gehaltsklasse ?? null,
    };
  });
  if (messungen.length === 0) probleme.push('Keine Messwerte erkannt');

  return {
    json: {
      status: probleme.length ? 'problem' : 'gelesen',
      probleme,
      ki: $('KI wählen').first().json.ki,
      labor_auftragsnummer: flach(ki.labor_auftragsnummer),
      projekt_referenz: flach(ki.projekt_referenz) || null,
      pruefbericht_nr: flach(ki.pruefbericht_nr) || null,
      pruefbericht_datum: flach(ki.pruefbericht_datum) || null,
      ersetzt_bericht: flach(ki.ersetzt_bericht) || null,
      labor: flach(ki.labor) || null,
      datei: meta.dateiname,
      datei_id: meta.datei_id ?? meta.dateiname,
      projekt_ordner: meta.projekt_ordner ?? null,
      absender: meta.absender,
      eingang: meta.eingang,
      messungen,
    },
    binary: quelle.binary,
  };
});
