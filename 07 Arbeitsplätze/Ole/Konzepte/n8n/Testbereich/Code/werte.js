// Werte prüfen: Werte aus der KI normalisieren und gegen den Originaltext (Textebene) prüfen.
// Die Zuordnung zum Projekt passiert danach im Knoten „Zuordnen und eintragen“.
// Regeln (Analyse 10.12.):
//  - Vergleich auf ganze Wörter/Zahlen, kein Teilstring: „3,1“ passt nicht in „13,1“, „P-3“ nicht in „P-30“.
//  - „nachgewiesen“ passt nie in „nicht nachgewiesen“.
//  - Der Wert muss im Block der Probe stehen (bis zur nächsten Probe), direkt hinter seinem Parameter.
//  - Zahlformat nur eindeutig: „3.100“ gilt nur als 3100, wenn das Dokument deutsche Dezimalkommas nutzt.
//  - Einheit muss im Dokument vorkommen.
// Nachtrag 10.12.: „0.125“ ist nie ein Tausender. Bestimmungsgrenze mit Einheit wird gelesen. Material steht getrennt
//  vom Medium. Proben, die im Dokument stehen, aber in der KI-Antwort fehlen, werden gemeldet.
// 13.12. Datenvertrag Team-PoC (Stand 10.12., Abschnitte D und H): medium_labor (feststoff, eluat, luft), bezug (OS, TS),
//  pruefbericht_datum als ISO-Datum, asbest_befund, verfahren_labor, Faserart in der Schreibweise des Dokuments.

const FASERN = /chrysotil|amosit|krokydolith|tremolit|aktinolith?|anthophyllit/gi;
const flach = s => String(s ?? '').replace(/\s+/g, ' ').trim();
// Faserarten so, wie sie im Wert stehen („Chrysotil“, „Aktinolit“), mehrere mit Komma getrennt.
const fasern = roh => [...new Set(roh.match(FASERN) ?? [])].join(', ') || null;
// 15.12. (Lauf 64): Parameter, unter dem ein Labor nur die Faserart nennt (eigene Spalte „Faserart“).
// „Asbest Faserart“ gehört nicht dazu, die Zeile fasst „Zuordnen und eintragen“ schon mit dem Asbestwert zusammen.
const NUR_FASER = /^(faser(art|typ)(en)?|asbestart(en)?)$/i;
// Medium laut Datenvertrag: nur feststoff, eluat oder luft. Alles andere im Feld „medium“ ist Material oder Bezug.
const mediumLabor = s => (/feststoff/i.test(s) ? 'feststoff' : /eluat/i.test(s) ? 'eluat' : /luft/i.test(s) ? 'luft' : null);
// Bezug laut Datenvertrag: OS, TS oder leer. Trockenmasse (TM) ist dasselbe wie Trockensubstanz (TS).
const bezugNorm = s => (/^(ts|tm|trockensubstanz|trockenmasse)$/i.test(s) ? 'TS' : /^(os|originalsubstanz)$/i.test(s) ? 'OS' : null);
// Datum als JJJJ-MM-TT. Ist es nicht eindeutig ein Tag (z. B. „November 2026“), bleibt es wie im Dokument.
const MONATE = ['januar', 'februar', 'märz', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'dezember'];
function datumIso(roh) {
  const t = flach(roh);
  let m = t.match(/^(\d{4})-(\d{2})-(\d{2})$/), j, mo, d;
  if (m) [j, mo, d] = [m[1], m[2], m[3]].map(Number);
  else if ((m = t.match(/^(\d{1,2})\. ?(\d{1,2})\. ?(\d{4})$/))) [d, mo, j] = [m[1], m[2], m[3]].map(Number);
  else if ((m = t.match(/^(\d{1,2})\. ?(\p{L}+) (\d{4})$/u))) [d, mo, j] = [Number(m[1]), MONATE.indexOf(m[2].toLowerCase()) + 1, Number(m[3])];
  else return t || null;
  const tag = new Date(Date.UTC(j, mo - 1, d));
  if (mo < 1 || tag.getUTCFullYear() !== j || tag.getUTCMonth() !== mo - 1 || tag.getUTCDate() !== d) return t;
  return `${j}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}
// Asbest-Befund (Datenvertrag H) aus der Wertart. Was nicht eindeutig ist, bleibt „unklar“ und geht in die Klärung.
const asbestBefund = art => (['negativ', 'nn'].includes(art) ? 'nicht_nachgewiesen' : ['positiv', 'gehaltsklasse'].includes(art) ? 'nachgewiesen' : 'unklar');
// Befund, den die KI selbst gedeutet hat (14.12.). Nur die drei festen Werte, sonst leer.
const befundNorm = s => {
  const t = String(s ?? '').toLowerCase().trim().replace(/[\s-]+/g, '_');
  return ['nachgewiesen', 'nicht_nachgewiesen', 'unklar'].includes(t) ? t : null;
};
// Prüfverfahren aus dem Parameter, z. B. „Asbest (REM/EDX)“ -> „REM/EDX“
const verfahrenAus = parameter => (parameter.match(/\(([^)]*\b(?:REM|EDX|TEM|PLM|VDI|DIN|ISO)\b[^)]*)\)/) ?? [null, null])[1];
const KOPF = [['projekt_referenz', 'Projektnummer'], ['pruefbericht_nr', 'Prüfbericht-Nr.'],
  ['labor_auftragsnummer', 'Labor-Auftragsnummer'], ['ersetzt_bericht', 'Ersetzter Bericht']];
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// H1: Wörter, mit denen ein Labor eine Probe als Nachlieferung ankündigt. „wie folgt“ und „es folgen“ leiten Werte ein
// und zählen nicht, „nachfolgend“ auch nicht.
const ANGEKUENDIGT = /(?<!\p{L})(?:(?<!(?:wie|es)\s+)folg(?:t|en)|nachgereicht|nachgeliefert|nachlieferung|in\s+bearbeitung|noch\s+nicht\s+abgeschlossen|steh(?:t|en)\s+noch\s+aus|(?:gesondert|separat)\p{L}*\s+(?:pr[üu]f)?bericht)(?!\p{L})/iu;
// Der Satz um eine Textstelle im flachen Text. Er endet am Satzzeichen nach einem ausgeschriebenen Wort („Bericht. Die“,
// „Bericht.⏎1. Materialuntersuchung“, nicht „Nr. 5“), an der nächsten gelesenen Probe (Tabellenzeilen haben kein
// Satzzeichen) und spätestens nach 150/250 Zeichen.
function satzUm(text, von, bis, grenzen) {
  const links = Math.max(von - 150, 0, ...grenzen.filter(g => g[1] <= von).map(g => g[1]));
  const rechts = Math.min(bis + 250, text.length, ...grenzen.filter(g => g[0] >= bis).map(g => g[0]));
  const davor = text.slice(links, von), danach = text.slice(bis, rechts);
  const ende = '(?:\\p{L}{4,}|\\))[.!?](?=\\s+[\\p{Lu}\\d])';
  let start = 0;
  for (const t of davor.matchAll(new RegExp(ende, 'gu'))) start = t.index + t[0].length;
  const n = danach.match(new RegExp(ende, 'u'));
  return flach(davor.slice(start) + text.slice(von, bis) + (n ? danach.slice(0, n.index + n[0].length) : danach));
}

// Muster für einen Wert als ganzes Wort: Leerzeichen flexibel, nichts davor oder danach angeklebt.
// Nach einer Zahl darf direkt eine Einheit folgen („4.120mg/kg“), aber keine weitere Ziffer.
function muster(wert, flags = 'iu') {
  const w = flach(wert);
  if (!w) return null;
  const kern = w.split(/\s+/).map(esc).join('\\s*').replace(/^(<|>|≤|≥)/, '$1\\s*');
  const davor = /^nachgewiesen/i.test(w) ? '(?<!nicht\\s{1,3})(?<!\\bkeine?\\s+(?:\\p{L}+\\s+){0,2})' : '';
  const danach = /\d$/.test(w) ? '(?!\\d|[.,]\\d)' : '(?![\\p{L}\\p{N}])';
  return new RegExp(`(?<![\\p{L}\\p{N}.,\\-])${davor}${kern}${danach}`, flags);
}
const steht = (text, wert) => { const m = muster(wert); return !!m && m.test(text); };
const stellen = (text, wert) => { const m = muster(wert, 'giu'); return m ? [...text.matchAll(m)].map(x => x.index) : []; };
const treffer = (text, wert) => { const m = muster(wert, 'giu'); return m ? [...text.matchAll(m)].map(x => [x.index, x[0].length]) : []; };
// Einheit darf direkt an der Zahl kleben („4.120mg/kg“, G3 14.12.), aber nicht an Buchstaben („µg/kg“ ist nicht „g/kg“).
const einheitSteht = (text, e) => {
  const w = flach(e);
  return !!w && new RegExp(`(?<![\\p{L}])${w.split(/\s+/).map(esc).join('\\s*')}(?![\\p{L}\\p{N}])`, 'iu').test(text);
};

// Zahlformat des Dokuments: deutsch (12,4) oder englisch (12.4)?
function zahlStil(text) {
  const de = /\d,\d/.test(text);
  // Englisch: 1–2 oder ab 4 Nachkommastellen, oder führende Null vor dem Punkt („0.125“ kann kein Tausender sein).
  const en = /(?<![\d.,])(\d+\.(\d{1,2}|\d{4,})|0\.\d+)(?![\d.,])/.test(text);
  return { de, en };
}
function zahl(s, stil) {
  const t = s.replace(/\s+/g, '');
  if (/^\d+$/.test(t)) return { z: Number(t) };
  if (/^\d{1,3}(\.\d{3})*,\d+$/.test(t) || /^\d+,\d+$/.test(t)) {
    if (stil.en && !stil.de && /^\d{1,3},\d{3}$/.test(t)) return { mehrdeutig: true }; // 1,150 = 1150 (englisch)?
    return { z: Number(t.replace(/\./g, '').replace(',', '.')) };
  }
  if (/^[1-9]\d{0,2}(\.\d{3})+$/.test(t)) {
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
  const faser = fasern(roh);
  // Verneinung zuerst: „nicht nachgewiesen“, „kein Asbest nachgewiesen“, „n. n.“, „n. n. – geprüft“
  if (/^nicht nachgewiesen\b/.test(t) || /^keine? (\p{L}+ ){0,2}nachgewiesen\b/u.test(t)) return ['negativ', null, {}];
  if (/^n\. ?n\.?( ?[–-] ?geprüft)?$/.test(t)) return ['nn', null, {}];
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
  // 14.12. abends: Läuft „KI liest Bericht“ mit „bei Fehler weiter“, kommt statt der Antwort nur eine Fehlermeldung
  // (z. B. Antwort an der Längengrenze abgeschnitten). Dann klarer Grund für die Mail, gekürzt.
  else if (!item.json.output && item.json.error) {
    const e = item.json.error;
    probleme.push(`Antwort der KI nicht lesbar (${flach(typeof e === 'string' ? e : e.message ?? JSON.stringify(e)).slice(0, 150)})`);
  }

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
    let orte = stellen(block, wert);
    // H2 (Lauf 54, 14.12.): Die Zelle „nachgewiesen (KI-Wert < 30)“ bricht hinter dem Bindestrich um („KI-⏎Wert“).
    // Steht der Wert sonst nicht im Block, zählt der Umbruch nach dem Trennstrich als ein Wort (wie bei den Kopffeldern, R4-02).
    if (!orte.length) { block = block.replace(/(?<=[\p{L}\p{N}])-\s+/gu, '-'); orte = stellen(block, wert); }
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

  // Matrix-Layout (G3, 14.12.): eine Kopfzeile nennt mehrere Proben, die Werte stehen darunter in Spalten.
  // Dann gilt: in der Zeile des Parameters steht der Wert, und die Werte der anderen Proben stehen in Spaltenreihenfolge
  // davor bzw. dahinter. Der Block-Vergleich oben taugt dafür nicht: alles hinter der Kopfzeile fiele in den Block der letzten Probe.
  const zeilenText = vergleich.split(/\r?\n/);
  // Die Probe steht in der Kopfzeile mit Namen oder mit Labornummer (Lauf 43: KI nannte die Probe nach ihrer Beschreibung).
  const laborNr = new Map(alleProben.map(p => [p, flach(alle.find(m => flach(m.probe) === p && flach(m.labornummer))?.labornummer)]));
  const koepfe = zeilenText.map((z, i) => {
    const spalten = alleProben.map(p => [p, Math.min(...[p, laborNr.get(p)].filter(Boolean).flatMap(s => stellen(flach(z), s)))])
      .filter(([, x]) => x !== Infinity)
      .sort((a, b) => a[1] - b[1]).map(([p]) => p);
    return spalten.length >= 2 ? { spalten, rest: zeilenText.slice(i + 1).join('\n') } : null;
  }).filter(Boolean);
  const alleParams = [...new Set(alle.map(m => flach(m.parameter)).filter(Boolean))];
  // true/false: Matrix-Prüfung greift. null: keine Matrix mit dieser Probe und diesem Parameter, dann gilt der Block-Vergleich.
  function matrixPasst(probe, parameter, wert) {
    let greift = false;
    for (const { spalten, rest } of koepfe) {
      const k = spalten.indexOf(probe);
      if (k < 0) continue;
      const reihe = spalten.map(p => flach(alle.find(m => flach(m.probe) === p && flach(m.parameter) === parameter)?.wert_roh));
      const grenzen = alleParams.flatMap(p => stellen(rest, p));
      for (const [start, laenge] of treffer(rest, parameter)) {
        greift = true;
        // Zeile des Parameters: bis zum nächsten Parameter, höchstens bis zum Ende der ersten Zeile mit Inhalt (Name kann umbrechen).
        const ab = start + laenge;
        const inhalt = rest.slice(ab).search(/\S/);
        const zeilenEnde = inhalt < 0 ? rest.length : (i => (i < 0 ? rest.length : i))(rest.indexOf('\n', ab + inhalt));
        const zeile = flach(rest.slice(ab, Math.min(zeilenEnde, ...grenzen.filter(x => x > start))));
        const ok = stellen(zeile, wert).some(o => reihe.every((v, j) => j === k || !v
          || (j < k ? stellen(zeile, v).some(x => x < o) : stellen(zeile, v).some(x => x > o))));
        if (ok) return true;
      }
    }
    return greift ? false : null;
  }

  const nichtDa = new Set();                                 // Messungen, deren Wert nicht bei der Probe steht
  const faserSteht = (probe, f) => f.split(', ').every(x => bloecke(probe).some(b => steht(b, x)));
  let messungen = alle.map(m => {
    const probe = flach(m.probe), parameter = flach(m.parameter), wert_roh = flach(m.wert_roh);
    const einheitRoh = flach(m.einheit);
    const [wert_art, wert_zahl, zusatz] = wertArt(wert_roh, stil);
    const wo = `${probe}/${parameter}`;
    // 14.12.: Probleme je Zeile. Sie sperren nicht mehr den ganzen Bericht, die Zeile geht in die Klärung.
    // Ob ein unklarer Wert stört, entscheidet „Zuordnen und eintragen“ (eine Zusatzzeile wie „Faserart Chrysotil“ stört nicht).
    const zeile = [];
    const gefunden = matrixPasst(probe, parameter, wert_roh) ?? bloecke(probe).some(b => passt(b, probe, parameter, wert_roh));
    if (!gefunden) zeile.push(`Wert ${wert_roh} zu ${wo} steht so nicht bei dieser Probe im Dokument`);
    const istIndex = /\bKI\b|index/i.test(parameter) || /^KI\b/i.test(wert_roh); // KMF-Kanzerogenitätsindex hat keine Einheit
    const brauchtEinheit = ['zahl', 'kleiner_bg', 'groesser'].includes(wert_art) && !istIndex;
    if (brauchtEinheit && !einheitRoh) zeile.push(`Einheit fehlt zu ${wo}`);
    if (einheitRoh && !/^[-–]$/.test(einheitRoh) && !einheitSteht(voll, einheitRoh)) zeile.push(`Einheit ${einheitRoh} zu ${wo} steht nicht im Dokument`);
    const bgRoh = flach(m.bestimmungsgrenze);
    let bg = wert_art === 'kleiner_bg' ? wert_zahl : null;
    let bgBasis = wert_art === 'kleiner_bg' && wert_zahl != null ? wert_roh : null; // Schreibweise im Dokument, für bg in der Datei
    if (bgRoh) {
      const bgZahl = (bgRoh.replace(/^[<≤]\s*/, '').match(/^\d[\d.,]*\d|^\d/) ?? [''])[0]; // „0,5 mg/kg“ -> „0,5“
      const z = zahl(bgZahl, stil);
      bgBasis = null;
      if (!steht(voll, bgZahl || bgRoh)) zeile.push(`Bestimmungsgrenze ${bgRoh} zu ${wo} steht nicht im Dokument`);
      else { bgBasis = bgRoh; if (z && !z.mehrdeutig) bg = z.z; }
    }
    const mediumRoh = flach(m.medium), medium_labor = mediumLabor(mediumRoh);
    // Bezug: eigenes Feld, sonst ein Bezug im Feld „medium“, sonst das Kürzel hinter der Einheit („mg/kg TS“).
    const bezug = bezugNorm(flach(m.bezug)) ?? bezugNorm(mediumRoh) ?? bezugNorm((einheitRoh.match(/ (TS|TM|OS)$/i) ?? [null, ''])[1]);
    // 15.12. (Vorgabe Ole): In der Datei steht die BG wie in Flos Muster als Text mit Einheit und Bezug, z. B. „100 mg/kg OS“.
    // Ohne eigene BG gilt bei „< x“ der Wert x. bg bleibt intern eine Zahl.
    let bg_text = bgBasis ? bgBasis.replace(/^[<≤]\s*/, '').trim() : null;
    if (bg_text && /^\d[\d.,]*$/.test(bg_text) && einheitRoh && !/^[-–]$/.test(einheitRoh)) bg_text += ' ' + einheitRoh;
    if (bg_text && bezug && !new RegExp(`\\b${bezug}$`, 'i').test(bg_text)) bg_text += ' ' + bezug;
    const istAsbest = /asbest/i.test(parameter);
    // Verfahren nur, wenn es so im Dokument steht. Sonst aus dem Parameter, sonst leer.
    const verfahrenKi = flach(m.verfahren);
    // 15.12.: Faserart aus eigener Spalte liefert die KI im Feld „faserart“. Übernommen wird sie nur, wenn sie bei dieser Probe steht.
    const faserKiRoh = flach(m.faserart), faserKi = faserKiRoh ? fasern(faserKiRoh) ?? faserKiRoh : null;
    let faserart = zusatz.faserart ?? null;
    if (faserKi && faserSteht(probe, faserKi)) faserart = [...new Set([faserart, faserKi].filter(Boolean).flatMap(f => f.split(', ')))].join(', ');
    else if (faserKi) zeile.push(`Faserart ${faserKiRoh} zu ${wo} steht nicht bei dieser Probe im Dokument`);
    const o = {
      probe, parameter, wert_roh, wert_art, wert_zahl,
      einheit: einheitRoh || '–', labornummer: m.labornummer ?? null, seite: m.seite ?? null,
      medium_labor, material: flach(m.material) || (medium_labor || bezugNorm(mediumRoh) ? null : mediumRoh || null), bezug, bg, bg_text,
      faserart, gehaltsklasse: zusatz.gehaltsklasse ?? null,
      asbest_befund: istAsbest ? asbestBefund(wert_art) : null,
      verfahren_labor: (verfahrenKi && steht(voll, verfahrenKi) ? verfahrenKi : null) ?? verfahrenAus(parameter),
      befund_ki: befundNorm(m.befund), unklar_grund: wert_art === 'unklar' ? (zusatz.grund ?? 'Wert nicht deutbar') : null,
      probleme: zeile,
    };
    if (!gefunden) nichtDa.add(o);
    return o;
  });
  // 15.12. (Lauf 64): Hat die KI die Faserart doch als eigene Messung „Faserart“ geliefert, gehört sie zur Asbest-Messung
  // derselben Probe. Sie geht darin auf, wenn die Faserart bei dieser Probe im Dokument steht. Sonst bleibt die Zeile mit ihrem Problem.
  messungen = messungen.filter(x => {
    if (!NUR_FASER.test(x.parameter)) return true;
    const f = fasern(x.wert_roh);
    const a = messungen.find(m => m.probe === x.probe && /asbest/i.test(m.parameter) && !NUR_FASER.test(m.parameter));
    if (!a || !f || !faserSteht(x.probe, f)) return true;
    a.faserart = [...new Set([a.faserart, f].filter(Boolean).flatMap(s => s.split(', ')))].join(', ');
    return false;
  });
  const nichtGefunden = messungen.filter(m => nichtDa.has(m)).length;
  if (messungen.length === 0) probleme.push('Keine Messwerte erkannt');
  // Steht die Mehrzahl der Werte nicht im Dokument, hat die KI falsch gelesen (oder ein anderes Dokument): ganzer Bericht an einen Menschen.
  if (messungen.length && nichtGefunden * 2 > messungen.length)
    probleme.push(`Mehrzahl der Werte (${nichtGefunden} von ${messungen.length}) steht so nicht im Dokument`);
  // Vollständigkeit: Probennummern mit demselben Aufbau wie die gelesenen (P-031 -> P-<Zahl>), die im Dokument
  // stehen, aber in der KI-Antwort fehlen. Nur bei Nummern mit Buchstaben, reine Zahlen wären zu ungenau.
  const formen = [...new Set(alleProben.filter(p => /\p{L}/u.test(p) && /\d/.test(p))
    .map(p => p.split(/(\d+)/).map((teil, k) => (k % 2 ? '\\d+' : esc(teil).replace(/\s+/g, '\\s*'))).join('')))];
  const gelesen = new Set(alleProben.map(p => p.replace(/\s+/g, '').toUpperCase()));
  const fehlend = new Map();                                 // Probe -> { name, stellen: [[von, bis], …] }
  const gelesenStellen = [];                                 // Stellen der gelesenen Proben: sie begrenzen den Satz einer fehlenden
  for (const form of formen)
    for (const t of voll.matchAll(new RegExp(`(?<![\\p{L}\\p{N}.,\\-])${form}(?![\\p{L}\\p{N}]|[.,\\-]\\p{N})`, 'giu'))) {
      const k = t[0].replace(/\s+/g, '').toUpperCase();
      if (gelesen.has(k)) { gelesenStellen.push([t.index, t.index + t[0].length]); continue; }
      if (!fehlend.has(k)) fehlend.set(k, { name: t[0], stellen: [] });
      fehlend.get(k).stellen.push([t.index, t.index + t[0].length]);
    }
  // H1 (Lauf 52, 14.12.): Teilbericht. Kündigt der Text eine Probe als Nachlieferung an („folgt in einem gesonderten
  // Bericht“), ist das kein Lesefehler: Hinweis statt Sperre. Die beauftragten Parameter bleiben in „Zuordnen und
  // eintragen“ ausstehend. Das gilt nur, wenn JEDE Stelle der Probe so angekündigt ist. Steht sie auch nur einmal
  // ohne Ankündigung da (z. B. zusätzlich als Tabellenzeile), hat die KI sie ausgelassen: Problem wie bisher.
  const hinweise = [];
  for (const { name, stellen: orte } of fehlend.values()) {
    const saetze = orte.map(([von, bis]) => satzUm(voll, von, bis, gelesenStellen));
    if (saetze.every(s => ANGEKUENDIGT.test(s)))
      hinweise.push(`Probe ${name}: laut Bericht folgen die Werte später („${saetze[0].slice(0, 220)}“). Für diese Probe ist nichts eingetragen`);
    else probleme.push(`Probe ${name} steht im Dokument, fehlt aber in den gelesenen Werten`);
  }
  // H4 (Lauf 52, 14.12.): Konnte „Excel-Blätter finden“ die Blattliste nicht lesen (altes .xls, beschädigte Datei),
  // ist nur das erste Blatt gelesen. Der Hinweis des Knotens kommt in die Mail, damit ein Mensch die Datei ansieht.
  if (meta.dateityp === 'excel') {
    try {
      const id = meta.datei_id ?? meta.dateiname;
      for (const b of $('Excel-Blätter finden').all()) {
        const h = b.json?.blatt_hinweis;
        if (h && (b.json.datei_id ?? b.json.dateiname) === id && !hinweise.includes(h)) hinweise.push(h);
      }
    } catch (e) { /* Knoten in diesem Lauf nicht gelaufen: kein Hinweis */ }
  }
  // Runde 4 (R4-02): Kopffelder müssen als ganzes Wort im Dokument stehen, sonst hat die KI sie erfunden oder verlesen.
  // Zeilenumbruch nach Trennstrich („Altbau-⏎Sanierung“) zählt als ein Wort.
  const vollOhneTrennung = voll.replace(/-\s+/g, '-');
  for (const [feld, name] of KOPF) {
    const w = flach(ki[feld]);
    if (w && !steht(voll, w) && !steht(vollOhneTrennung, w)) probleme.push(`${name} ${w} steht so nicht im Dokument`);
  }

  return {
    json: {
      status: probleme.length ? 'problem' : 'gelesen',
      probleme,
      hinweise,                                              // sperren nicht, kommen in die Hinweis-Mail (H1)
      ki: $('KI wählen').first().json.ki,
      labor_auftragsnummer: flach(ki.labor_auftragsnummer),
      projekt_referenz: flach(ki.projekt_referenz) || null,
      pruefbericht_nr: flach(ki.pruefbericht_nr) || null,
      pruefbericht_datum: datumIso(ki.pruefbericht_datum),
      ersetzt_bericht: flach(ki.ersetzt_bericht) || null,
      labor: flach(ki.labor) || null,
      datei: meta.dateiname,
      datei_id: meta.datei_id ?? meta.dateiname,
      projekt_ordner: meta.projekt_ordner ?? null,
      absender: meta.absender,
      eingang: meta.eingang,
      messungen,
      // K1: Verbrauch des KI-Aufrufs (nur bei „Claude liest PDF“ bekannt)
      tokens_ein: item.json.tokens_ein ?? null,
      tokens_aus: item.json.tokens_aus ?? null,
      modell: item.json.modell ?? null,
    },
    binary: quelle.binary,
  };
});
