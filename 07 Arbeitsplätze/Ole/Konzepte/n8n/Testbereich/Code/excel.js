// Excel-Blätter finden: je Tabellenblatt ein Item, damit „Excel lesen“ danach JEDES Blatt liest.
// H4 (Lauf 52, 14.12.): „Excel lesen“ nimmt nur das erste Blatt. Das Blatt „Asbest“ mit dem Asbest-Fund ging still verloren.
// Eingang: je Datei ein Item, die Datei als Base64 im Feld excel_b64 (Knoten „Excel-Datei bereitstellen“).
// Ausgang: je Blatt ein Item mit blatt (Name), blatt_nr, blaetter. „Excel lesen“ nimmt blatt als Blattnamen.
// Das erste Blatt bekommt blatt '' – dann liest „Excel lesen“ wie bisher das erste Blatt, ohne Namensvergleich.
// Gelesen wird hier nur die Blattliste (xl/workbook.xml). Die Zellen liest weiter „Excel lesen“.
// Ist die Blattliste nicht lesbar (altes .xls, beschädigte Datei), gibt es wie bisher nur das erste Blatt
// und dazu blatt_hinweis. „Werte prüfen“ gibt den Hinweis in die Mail. Der Knoten bricht nie ab.
const HINWEIS_ENDE = 'nur das erste Tabellenblatt wurde gelesen. Bitte prüfen, ob weitere Blätter Werte enthalten';
const HINWEIS_ALT = `Altes Excel-Format (.xls): ${HINWEIS_ENDE}`;
const HINWEIS_FEHLER = `Tabellenblätter der Excel-Datei nicht erkennbar: ${HINWEIS_ENDE}`;
const MAX_BYTES = 20 * 1024 * 1024;                          // Obergrenze für die entpackte Blattliste

// --- Base64 und UTF-8 von Hand: der Code-Knoten soll ohne Hilfsfunktionen der Umgebung auskommen ---------------
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function base64(s) {
  const t = String(s ?? '').replace(/[^A-Za-z0-9+/]/g, '');
  const aus = new Uint8Array(Math.floor(t.length * 3 / 4));
  let p = 0, akku = 0, bits = 0;
  for (let i = 0; i < t.length; i++) {
    akku = ((akku << 6) | B64.indexOf(t[i])) & 0xFFFF; bits += 6;
    if (bits >= 8) { bits -= 8; aus[p++] = (akku >> bits) & 255; }
  }
  return aus.subarray(0, p);
}
function utf8(b) {
  if ((b[0] === 0xFF && b[1] === 0xFE) || (b[0] === 0xFE && b[1] === 0xFF)) throw new Error('UTF-16 wird nicht gelesen');
  const teile = [];
  let s = '', i = b[0] === 0xEF && b[1] === 0xBB && b[2] === 0xBF ? 3 : 0;
  while (i < b.length) {
    const c = b[i++];
    if (c < 0x80) s += String.fromCharCode(c);
    else if (c < 0xE0) s += String.fromCharCode(((c & 31) << 6) | (b[i++] & 63));
    else if (c < 0xF0) s += String.fromCharCode(((c & 15) << 12) | ((b[i++] & 63) << 6) | (b[i++] & 63));
    else s += String.fromCodePoint(((c & 7) << 18) | ((b[i++] & 63) << 12) | ((b[i++] & 63) << 6) | (b[i++] & 63));
    if (s.length > 8192) { teile.push(s); s = ''; }
  }
  return teile.join('') + s;
}

// --- Entpacken (Deflate, RFC 1951): ungepackte Blöcke, feste und dynamische Huffman-Tabellen -------------------
const L_BASIS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
const L_EXTRA = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
const D_BASIS = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
const D_EXTRA = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
const REIHENFOLGE = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
function tabelle(laengen) {                                  // kanonische Huffman-Tabelle aus den Code-Längen
  const anzahl = new Uint16Array(16), symbol = new Uint16Array(laengen.length), start = new Uint16Array(16);
  for (let i = 0; i < laengen.length; i++) anzahl[laengen[i]]++;
  anzahl[0] = 0;
  for (let l = 1; l < 16; l++) start[l] = start[l - 1] + anzahl[l - 1];
  for (let i = 0; i < laengen.length; i++) if (laengen[i]) symbol[start[laengen[i]]++] = i;
  return { anzahl, symbol };
}
const FEST = (() => {
  const l = new Uint8Array(288);
  for (let i = 0; i < 288; i++) l[i] = i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8;
  return { lit: tabelle(l), dist: tabelle(new Uint8Array(30).fill(5)) };
})();
function entpacken(ein, erwartet) {
  if (erwartet > MAX_BYTES) throw new Error('zu groß');
  let aus = new Uint8Array(Math.max(erwartet || ein.length * 4, 1024)), n = 0;
  let pos = 0, puffer = 0, vorrat = 0;
  const platz = k => {
    if (n + k <= aus.length) return;
    if (n + k > MAX_BYTES) throw new Error('zu groß');
    const neu = new Uint8Array(Math.min(Math.max(aus.length * 2, n + k), MAX_BYTES));
    neu.set(aus.subarray(0, n)); aus = neu;
  };
  const bits = k => {
    while (vorrat < k) {
      if (pos >= ein.length) throw new Error('Daten zu früh zu Ende');
      puffer |= ein[pos++] << vorrat; vorrat += 8;
    }
    const v = puffer & ((1 << k) - 1);
    puffer >>>= k; vorrat -= k;
    return v;
  };
  const lies = h => {
    let code = 0, erster = 0, index = 0;
    for (let l = 1; l < 16; l++) {
      code |= bits(1);
      const a = h.anzahl[l];
      if (code - a < erster) return h.symbol[index + (code - erster)];
      index += a; erster = (erster + a) << 1; code <<= 1;
    }
    throw new Error('ungültiger Code');
  };
  let letzter;
  do {
    letzter = bits(1);
    const typ = bits(2);
    if (typ === 0) {                                         // ungepackter Block, beginnt an der Bytegrenze
      puffer = 0; vorrat = 0;
      if (pos + 4 > ein.length) throw new Error('Daten zu früh zu Ende');
      const len = ein[pos] | (ein[pos + 1] << 8), gegen = ein[pos + 2] | (ein[pos + 3] << 8);
      pos += 4;
      if ((len ^ 0xFFFF) !== gegen || pos + len > ein.length) throw new Error('ungepackter Block beschädigt');
      platz(len); aus.set(ein.subarray(pos, pos + len), n); n += len; pos += len;
      continue;
    }
    if (typ === 3) throw new Error('unbekannter Blocktyp');
    let lit = FEST.lit, dist = FEST.dist;
    if (typ === 2) {                                         // Tabellen stehen im Block
      const nLit = bits(5) + 257, nDist = bits(5) + 1, nCode = bits(4) + 4;
      const cl = new Uint8Array(19);
      for (let i = 0; i < nCode; i++) cl[REIHENFOLGE[i]] = bits(3);
      const ch = tabelle(cl), l = new Uint8Array(nLit + nDist);
      for (let i = 0; i < l.length;) {
        const s = lies(ch);
        if (s < 16) { l[i++] = s; continue; }
        if (s === 16 && !i) throw new Error('Tabelle beschädigt');
        const wert = s === 16 ? l[i - 1] : 0;
        let wdh = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7);
        if (i + wdh > l.length) throw new Error('Tabelle beschädigt');
        while (wdh--) l[i++] = wert;
      }
      lit = tabelle(l.subarray(0, nLit)); dist = tabelle(l.subarray(nLit));
    }
    for (;;) {
      const s = lies(lit);
      if (s === 256) break;
      if (s < 256) { platz(1); aus[n++] = s; continue; }
      if (s > 285) throw new Error('ungültige Länge');
      const len = L_BASIS[s - 257] + bits(L_EXTRA[s - 257]);
      const ds = lies(dist);
      if (ds > 29) throw new Error('ungültiger Abstand');
      const d = D_BASIS[ds] + bits(D_EXTRA[ds]);
      if (d > n) throw new Error('Rückverweis vor den Anfang');
      platz(len);
      for (let j = 0; j < len; j++, n++) aus[n] = aus[n - d];
    }
  } while (!letzter);
  return aus.subarray(0, n);
}

// --- ZIP: Eintrag über das Inhaltsverzeichnis am Dateiende suchen -----------------------------------------------
const u16 = (b, o) => b[o] | (b[o + 1] << 8);
const u32 = (b, o) => (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0;
function zipEintrag(b, passt) {
  let ende = -1;
  for (let i = b.length - 22; i >= 0 && i >= b.length - 22 - 65535; i--) if (u32(b, i) === 0x06054b50) { ende = i; break; }
  if (ende < 0) throw new Error('kein ZIP');
  const anzahl = u16(b, ende + 10);
  let p = u32(b, ende + 16);
  for (let k = 0; k < anzahl; k++) {
    if (p + 46 > b.length || u32(b, p) !== 0x02014b50) throw new Error('Inhaltsverzeichnis beschädigt');
    const methode = u16(b, p + 10), gepackt = u32(b, p + 20), gross = u32(b, p + 24);
    const nl = u16(b, p + 28), xl = u16(b, p + 30), kl = u16(b, p + 32), lokal = u32(b, p + 42);
    if (passt(utf8(b.subarray(p + 46, p + 46 + nl)))) {
      if (lokal + 30 > b.length || u32(b, lokal) !== 0x04034b50) throw new Error('Eintrag beschädigt');
      const start = lokal + 30 + u16(b, lokal + 26) + u16(b, lokal + 28);
      if (start + gepackt > b.length) throw new Error('Eintrag beschädigt');
      const daten = b.subarray(start, start + gepackt);
      if (methode === 0) return daten;
      if (methode === 8) return entpacken(daten, gross);
      throw new Error(`Packverfahren ${methode} wird nicht gelesen`);
    }
    p += 46 + nl + xl + kl;
  }
  return null;
}

// --- Blattnamen aus xl/workbook.xml, in der Reihenfolge der Mappe. Zeichen werden wie in „Excel lesen“ aufgelöst. ---
const ZEICHEN = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const klartext = s => s
  .replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (g, e) => e[0] === '#'
    ? String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : ZEICHEN[e.toLowerCase()])
  .replace(/_x([0-9a-f]{4})_/gi, (g, c) => String.fromCharCode(parseInt(c, 16)));
function blattNamen(xml) {
  const liste = xml.match(/<(?:[\w.-]+:)?sheets\b[^>]*>([\s\S]*?)<\/(?:[\w.-]+:)?sheets\s*>/);
  if (!liste) return [];
  const namen = [];
  for (const t of liste[1].matchAll(/<(?:[\w.-]+:)?sheet\b((?:[^>"']|"[^"]*"|'[^']*')*)>/g)) {
    const a = t[1].match(/(?:^|\s)name\s*=\s*(?:"([^"]*)"|'([^']*)')/);
    if (!a) throw new Error('Blatt ohne Namen');
    namen.push(klartext(a[1] ?? a[2]));
  }
  return namen;
}

return $input.all().flatMap((item, k) => {
  const { excel_b64, ...meta } = item.json ?? {};
  let namen = null, hinweis = null;
  try {
    const b = base64(excel_b64);
    if (b[0] === 0xD0 && b[1] === 0xCF && b[2] === 0x11 && b[3] === 0xE0) hinweis = HINWEIS_ALT;   // altes .xls
    else {
      const xml = zipEintrag(b, n => /^\/?xl\/workbook\.xml$/i.test(n));
      namen = xml ? blattNamen(utf8(xml)) : [];
      if (!namen.length || namen.some(n => !n)) { namen = null; hinweis = HINWEIS_FEHLER; }
    }
  } catch (e) {
    namen = null; hinweis = HINWEIS_FEHLER;
  }
  return (namen ?? ['']).map((name, i) => ({
    json: { ...meta, blatt: i === 0 ? '' : name, blatt_nr: i + 1, blaetter: namen ? namen.length : null, blatt_hinweis: hinweis },
    binary: item.binary,
    pairedItem: { item: k },
  }));
});
