// Zuordnen und eintragen (Projektordner-Struktur):
// Projekte/<projekt>/bauAV/Laborauftraege.csv  -> welche Proben zu welchem Projekt gehören (nur lesen, Flos Datei)
// Projekte/<projekt>/laborberichte/laborwerte.csv -> unser Ergebnis, je Projekt eine Datei, wird fortgeschrieben
// (15.12.: Flos Dateiname. Flos Gesamtworkflow erwartet dort genau eine CSV; vorhandene Zeilen bleiben stehen.)
// Manuell abgelegte Berichte bringen ihr Projekt aus dem Ordnerpfad mit. Mail-Berichte werden über die Proben zugeordnet.
// Stand 10.12. (Analyse): Soll-Ist mit „ausstehend“, Hinweis bei nicht beauftragten Werten, Einheit gegen Soll,
// Korrekturberichte, PCB 6/7 genau, Probennamen P7/P07/25-0412-P07, kein Überschreiben bei unlesbarer Datei.
// Nachtrag 10.12. abends (BL 1B 3.4b): Das Projekt kommt aus der Projektnummer im Bericht (Kundenreferenz) oder vor der Probe.
// Die Proben sind nur die Gegenprobe. Ohne Projektnummer geht der Bericht an einen Menschen, es wird nicht geraten.
// Die Auftragsnummer des Labors wird gespeichert, aber nicht zum Zuordnen genutzt (seit 15.12. steht sie in Flos Laborauftraege.csv, noch ungenutzt).
// Nachtrag 10.12.: Projekt nur, wenn alle Proben passen. Projektnummer vor der Probe und projekt_referenz zählen zuerst,
// bei gleichen Probennummern entscheiden die Parameter, sonst Problem mit Kandidatenliste. Neue Spalte material.
// 13.12. Datenvertrag Team-PoC (Stand 10.12., Abschnitte D, F, H): Status vollstaendig/ausstehend/klaerung mit klaerung_grund,
// version (Korrekturbericht = höher), medium_labor statt medium, asbest_befund, verfahren_labor.

// Spalten 1–22 und ihre Reihenfolge bleiben. „medium“ heißt jetzt „medium_labor“ (gleiche Stelle).
// Die vier neuen Spalten ab version hängen hinten an, damit nichts verrutscht.
const SPALTEN = ['projekt_id', 'pruefbericht_nr', 'labor', 'labor_auftragsnummer', 'laborauftrag_id',
  'probe_id', 'probe', 'labornummer', 'parameter', 'parameter_code', 'wert_roh', 'einheit',
  'wert_art', 'wert_zahl', 'seite', 'im_laborauftrag', 'quelle', 'datei', 'eingang', 'eingetragen_am', 'ki',
  'status', 'medium_labor', 'bezug', 'bg', 'faserart', 'gehaltsklasse', 'pruefbericht_datum', 'material',
  'version', 'asbest_befund', 'verfahren_labor', 'klaerung_grund'];
// 14.12. (Vorgabe Ole): Die Datei im Projektordner hat nur wenige Spalten. Die volle Zeile mit Version usw. gibt es
// weiter als csv_voll im Ausgang des Knotens (für Prüfung und Tests), gespeichert wird sie nicht.
// 14.12. abends: Hinter den 8 Spalten stehen einheit, status und klaerung_grund. Ohne sie wurde beim nächsten Lauf
// jede Zeile mit Wert „vollstaendig“ und eine offene Klärung ging verloren (Durchlauftest, Projekt 2026-0412).
// 15.12. (Vorgabe Ole): Die Datei hat genau Flos Format (Muster 2026-0043_laborwerte_Muster_Ole.csv, Gesamtworkflow v1.0,
// Knoten „Spalten und Projekt prüfen“): 27 Spalten in dieser Reihenfolge. Werte siehe fuerDatei().
const AUSGABE = ['projekt_id', 'labor_auftragsnummer', 'probe', 'pruefbericht_nr', 'labor', 'labornummer', 'parameter_code',
  'wert_roh', 'wert_art', 'wert_zahl', 'einheit', 'asbest_befund', 'faserart', 'gehaltsklasse', 'medium_labor', 'bezug', 'bg',
  'verfahren_labor', 'seite', 'pruefbericht_datum', 'eingang', 'datei', 'version', 'ersetzt_pruefbericht_nr', 'bericht_status',
  'status', 'klaerung_grund'];

// Runde 4 (Si4): Ein Feld, das mit =, +, @, Tab oder CR beginnt, würde Excel als Formel lesen. Davor kommt ein Hochkomma.
// Ein „-“ am Anfang nur, wenn keine Zahl folgt („-0,5“ bleibt eine Zahl, ein einzelnes „-“ bleibt „keine Einheit“).
const gefaehrlich = s => /^[=+@\t\r]/.test(s) || (/^-/.test(s) && s !== '-' && !/^-\s*\d/.test(s));
const csvFeld = v => {
  let s = v === null || v === undefined ? '' : String(v);
  if (gefaehrlich(s)) s = "'" + s;
  return /[",\n\r;\t]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
// Beim Wiedereinlesen das Hochkomma wieder abnehmen, damit Schlüssel gleich bleiben und es sich nicht verdoppelt.
const ohneHochkomma = v => (typeof v === 'string' && v.startsWith("'") && gefaehrlich(v.slice(1)) ? v.slice(1) : v);

// trim() entfernt auch das unsichtbare BOM-Zeichen (U+FEFF), das Excel vor die erste Spalte schreibt.
const ohneBom = o => Object.fromEntries(Object.entries(o ?? {}).map(([k, v]) => [k.trim(), ohneHochkomma(v)]));
const csvItems = $('CSV lesen').all();
const herkunft = k => { try { return $('Dateien wählen').itemMatching(k)?.json ?? null; } catch (e) { return null; } };

// Bestehende Ergebnis-Dateien, die nicht sauber gelesen wurden: diese Projekte werden nicht überschrieben (D1, D3).
const gesperrt = new Map();                                   // projekt -> Grund
const zeilen = [];
csvItems.forEach((it, k) => {
  const j = ohneBom(it.json);
  const von = herkunft(k);
  if (von?.typ === 'auftraege' && (j.error || it.error))
    gesperrt.set(von.projekt, `bauAV-Laborauftragsliste nicht lesbar (${j.error?.message ?? j.error ?? 'Fehler beim Laden'})`);
  if (von?.typ === 'werte') {
    if (j.error || it.error) gesperrt.set(von.projekt, `bestehende Ergebnis-Datei nicht lesbar (${j.error?.message ?? j.error ?? 'Fehler beim Laden'})`);
    else if (Object.keys(j).some(x => x.includes(';'))) gesperrt.set(von.projekt, 'bestehende Ergebnis-Datei wurde mit Semikolon gespeichert (Excel) und ist so nicht lesbar');
  }
  zeilen.push(j);
});
// Runde 4 (R4-03): Ordner, die sich nicht öffnen oder auflisten ließen -> Projekt sperren (kein Schreiben ohne Prüfung).
for (const j of [...$('Unterordner merken').all().map(i => i.json).filter(j => j.art === 'fehler'),
  ...$('Dateien wählen').all().map(i => i.json).filter(j => j.typ === 'fehler')])
  if (j.projekt && !gesperrt.has(j.projekt)) gesperrt.set(j.projekt, `${j.grund}. Nichts eingetragen, bitte Ordner prüfen und Bericht erneut ablegen`);
for (const d of $('Dateien wählen').all().map(i => i.json).filter(j => j.typ === 'werte')) {
  const gelesen = zeilen.some(z => z.projekt_id === d.projekt && z.wert_roh !== undefined);
  if (!gelesen && Number(d.groesse) > 1000 && !gesperrt.has(d.projekt))
    gesperrt.set(d.projekt, `bestehende Ergebnis-Datei (${d.groesse} Byte) ergab keine Zeilen`);
}

const auftraege = zeilen.filter(z => z.projekt_id && z.probe_id && z.parameter_code && z.wert_roh === undefined);
// Zeilen aus einer Ergebnis-Datei vor dem Datenvertrag: Status „eingetragen“, Spalte „medium“, keine Version.
const mediumLabor = s => (/feststoff/i.test(s ?? '') ? 'feststoff' : /eluat/i.test(s ?? '') ? 'eluat' : /luft/i.test(s ?? '') ? 'luft' : '');
const aufVertrag = z => {
  const { medium, ...n } = z;
  if (n.medium_labor === undefined) n.medium_labor = mediumLabor(medium);
  // Alte 8-Spalten-Datei oder geleertes Statusfeld: leerer Wert = ausstehend (wird neu berechnet), sonst vollständig.
  if (!n.status) n.status = n.wert_roh === '' ? 'ausstehend' : 'vollstaendig';
  if (n.status === 'eingetragen') {
    const fremd = n.im_laborauftrag === 'nein';
    n.status = fremd ? 'klaerung' : 'vollstaendig';
    if (fremd && !n.klaerung_grund) n.klaerung_grund = 'nicht beauftragt';
  }
  if (n.status !== 'ausstehend') n.version = Number(n.version) || 1;
  return n;
};
const bisher = zeilen.filter(z => z.projekt_id && z.wert_roh !== undefined).map(aufVertrag);
const ablage = new Map($('Unterordner merken').all().map(i => i.json)
  .filter(j => j.art === 'laborberichte').map(j => [j.projekt, j.id]));

// Probe vergleichen: Groß/klein, Leerzeichen, Präfix SIM- und Projektnummer davor egal, führende Nullen egal.
// P-030 == SIM-P-030 == P30;  25-0412-P07 == P7 == P-007
const norm = s => {
  const t = String(s ?? '').toUpperCase().replace(/\s+/g, '').replace(/^SIM-/, '');
  const m = t.match(/([A-Z]+)-?0*(\d+)$/);
  return m ? m[1] + m[2] : t;
};
// Projektnummer vor der Probe: „25-0412-P07“ -> „25-0412“, „P7“ und „SIM-P-007“ -> ''
const vorsatz = s => {
  const t = String(s ?? '').toUpperCase().replace(/\s+/g, '').replace(/^SIM-/, '');
  const m = t.match(/([A-Z]+)-?0*(\d+)$/);
  return m ? t.slice(0, m.index).replace(/-$/, '') : '';
};
// Gleiche Probe: Kurzform gleich; tragen beide eine Projektnummer, muss auch die gleich sein.
const gleicheProbe = (a, b) => norm(a) === norm(b) && (!vorsatz(a) || !vorsatz(b) || vorsatz(a) === vorsatz(b));
const genauGleich = (a, b) => norm(a) === norm(b) && !!vorsatz(a) && vorsatz(a) === vorsatz(b);
const kennung = s => String(s ?? '').toUpperCase().replace(/\s+/g, '');
const flach = s => String(s ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
// Parameter zuordnen: „pak_16“ -> „PAK (EPA 16)“, „pcb_6“ -> „PCB (Summe 6)“, aber nicht „PCB (Summe 7)“.
const passtParameter = (code, parameter) => {
  const [stoff, ...rest] = String(code ?? '').toLowerCase().split('_');
  const p = flach(parameter);
  if (!stoff || !p.includes(stoff)) return false;
  return rest.every(x => new RegExp(`(?<![a-z0-9])${x.replace(/[^a-z0-9]/g, '')}(?![0-9])`).test(p));
};
const einheitPasst = (ist, soll) => {
  const s = flach(soll).replace(/\s/g, '');
  if (!s || ['qualitativ', '-', '–'].includes(s)) return true;
  return flach(ist).replace(/\s/g, '').startsWith(s);
};
// H5 (Lauf 52, 14.12.): Bezug aus dem Bericht (OS, TS) gegen den Auftrag. Trockenmasse (TM) ist dasselbe wie
// Trockensubstanz (TS). Geprüft wird nur, wenn beide Seiten eine der beiden Arten nennen (Soll „probe“ oder leer: nichts).
const bezugArt = s => {
  const t = String(s ?? '').trim().toLowerCase();
  return /^(ts|tm|trockensubstanz|trockenmasse)$/.test(t) ? 'TS' : /^(os|originalsubstanz)$/.test(t) ? 'OS' : null;
};
const bezugPasst = (ist, soll) => { const i = bezugArt(ist), s = bezugArt(soll); return !i || !s || i === s; };

// Projekt aus dem Ordnerpfad (nur bei manueller Ablage): „Werte prüfen“ reicht projekt_ordner durch.
// Runde 4: kein Rückgriff mehr über den Dateinamen. Ein Mail-Anhang mit gleichem Namen wäre sonst im falschen Projekt gelandet.

const projekte = new Map();                                  // projekt_id -> Zeilen aus bauAV
for (const a of auftraege) {
  if (!projekte.has(a.projekt_id)) projekte.set(a.projekt_id, []);
  projekte.get(a.projekt_id).push(a);
}

function findeProjekt(r) {
  const ausOrdner = r.projekt_ordner;
  if (ausOrdner) return { projekt: ausOrdner };
  const proben = [...new Set(r.messungen.map(m => String(m.probe ?? '')))];
  const kurz = [...new Set(proben.map(norm))];
  const stand = [...projekte.entries()].map(([p, liste]) => ({
    p,
    n: proben.filter(x => liste.some(a => gleicheProbe(a.probe_id, x))).length,    // Proben, die im Projekt stehen
    genau: proben.filter(x => liste.some(a => genauGleich(a.probe_id, x))).length, // davon mit gleicher Projektnummer
    k: r.messungen.filter(m => liste.some(a => gleicheProbe(a.probe_id, m.probe) && passtParameter(a.parameter_code, m.parameter))).length,
  }));
  const zeige = t => t.map(s => `${s.p} (${s.n} von ${proben.length} Proben, ${s.k} von ${r.messungen.length} Werten beauftragt)`).join(', ');
  // 1. Projektnummer im Bericht (Kundenreferenz) oder vor der Probe (25-0412-P07).
  const ref = kennung(r.projekt_referenz);
  // Projekt, dessen Ordner nicht lesbar war, fehlt in bauAV: dann zählt der Lesefehler, nicht „steht nicht in bauAV“.
  const gesperrtRef = ref && [...gesperrt.keys()].find(p => kennung(p) === ref);
  if (gesperrtRef) return { projekt: gesperrtRef };
  // Projektnummer steht im Bericht, gibt es aber in bauAV nicht (Tippfehler, falsches Projekt): nicht still über Proben zuordnen.
  if (ref && !stand.some(s => kennung(s.p) === ref))
    return { fehler: `Bericht nennt Projekt ${r.projekt_referenz}, das steht nicht in bauAV` };
  const vor = [...new Set(proben.map(vorsatz).filter(Boolean))];
  const stark = stand.filter(s => (ref && kennung(s.p) === ref) || (vor.length === 1 && kennung(s.p) === vor[0])
    || (proben.length > 0 && s.genau === proben.length));
  if (stark.length > 1) return { fehler: `Angaben im Bericht zeigen auf mehrere Projekte: ${zeige(stark)}` };
  if (stark.length === 1) {
    if (stark[0].n === proben.length) return { projekt: stark[0].p };
    return { fehler: `Bericht nennt Projekt ${stark[0].p}, dort stehen aber nicht alle Proben: ${zeige(stark)}` };
  }
  // 2. Keine Projektnummer (laut BL 1B 3.4b bei Labor C): nicht über die Proben raten, ein Mensch ordnet zu.
  const treffer = stand.filter(s => s.n > 0).sort((x, y) => y.n - x.n || y.k - x.k);
  const hilfe = treffer.length ? `Die Proben kommen vor in: ${zeige(treffer.slice(0, 5))}`
    : `Keine Probe des Berichts (${kurz.join(', ')}) steht in einem bauAV-Laborauftrag`;
  return { fehler: `Bericht nennt keine Projektnummer (Auftragsnummer des Labors: ${r.labor_auftragsnummer || 'fehlt'}). ${hilfe}` };
}

// ---------- Befund je beauftragtem Parameter (14.12.) ----------
const FASERN = /chrysotil|amosit|krokydolith|tremolit|aktinolith?|anthophyllit/gi;
const FASERN_EIN = new RegExp(FASERN.source, 'i');           // ohne „g“: test() merkt sich sonst die Stelle
const VERNEINT = /(^|[^\p{L}])(nicht|keine?[nrms]?|negativ|ohne|frei von|n\. ?n\.?|n\. ?b\.?)(?=[^\p{L}]|$)/iu;
const VERNEINTER_NACHWEIS = /(nicht|keine?[nrms]?(\s+\p{L}+){0,2})\s+nachgewiesen/giu;
const NACHWEIS = /(^|[^\p{L}])(positiv|nachgewiesen)(?=[^\p{L}]|$)/iu;
const ohneEinheit = e => !e || /^(qualitativ|[-–])$/i.test(String(e).trim());
const mitEinheit = t => (ohneEinheit(t.einheit) || String(t.wert_roh).endsWith(t.einheit) ? t.wert_roh : `${t.wert_roh} ${t.einheit}`);
const woerter = s => String(s ?? '').split(/[^\p{L}\p{N}]+/u).filter(Boolean).length;
// Hauptwert = Messung mit dem kürzesten Parameternamen („Asbest“ vor „Asbest Faserart“). Der Code deutet den Text,
// die KI liefert ihre eigene Deutung (befund_ki). Stimmen beide nicht überein oder kann der Code nicht deuten,
// geht die Zeile in die Klärung (GF 1B 3.1a: Asbest nie stillschweigend eintragen). Der Vorschlag der KI steht im Grund.
function befund(teile, auftrag) {
  const haupt = teile.reduce((a, b) => (woerter(b.parameter) < woerter(a.parameter) ? b : a));
  const extra = teile.filter(t => t !== haupt);
  const gruende = [...new Set(teile.flatMap(t => t.probleme ?? []))];
  const wert_roh = extra.length ? `${haupt.wert_roh} (${extra.map(mitEinheit).join(', ')})` : haupt.wert_roh;
  const fasern = [...new Set(teile.flatMap(t => String(t.wert_roh ?? '').match(FASERN) ?? []))];
  const faserart = fasern.join(', ') || haupt.faserart || null;
  const klasseTeil = extra.find(t => t.wert_art === 'gehaltsklasse');
  const gehaltsklasse = haupt.gehaltsklasse ?? (klasseTeil ? mitEinheit(klasseTeil) : null);
  const istAsbest = auftrag ? /^asbest/i.test(auftrag.parameter_code) : /asbest/i.test(haupt.parameter ?? '');
  let asbest_befund = null;
  if (istAsbest) {
    // 14.12. abends: Ein Fasername allein ist nur dann ein Nachweis, wenn im selben Wert keine Verneinung steht
    // („Chrysotil: negativ“, „kein Chrysotil“ wurden sonst still „nachgewiesen“). Solche Texte deutet der Code nicht.
    const faserPositiv = teile.some(t => FASERN_EIN.test(String(t.wert_roh ?? '')) && !VERNEINT.test(String(t.wert_roh ?? '')));
    const positiv = teile.some(t => ['positiv', 'gehaltsklasse'].includes(t.wert_art)) || faserPositiv;
    const negativ = ['negativ', 'nn'].includes(haupt.wert_art);
    // Gegenrichtung: Der Hauptwert beginnt mit einer Verneinung, nennt danach aber einen Nachweis
    // („nicht nachgewiesen (Putz); nachgewiesen (Spachtel)“). Jeder genannte Fasername zählt hier weiter als Widerspruch.
    const nachweisImRest = NACHWEIS.test(String(haupt.wert_roh ?? '').replace(VERNEINTER_NACHWEIS, ' '));
    const text = negativ && (positiv || fasern.length > 0 || nachweisImRest) ? 'widerspruch'
      : negativ ? 'nicht_nachgewiesen' : positiv ? 'nachgewiesen' : 'unklar';
    const ki = teile.map(t => t.befund_ki).find(b => b && b !== 'unklar') ?? null;
    if (text === 'widerspruch') { asbest_befund = 'unklar'; gruende.push('Widerspruch im Bericht: nicht nachgewiesen, aber Faserart oder Gehalt genannt'); }
    // 15.12. (Flos Muster 2026-0047): Asbest als Zahl („250“ mg/kg) ist ein Nachweis, wenn die Zahl größer 0 ist,
    // eine Faserart genannt ist und die KI ebenfalls „nachgewiesen“ sagt. Fehlt eins davon, bleibt es Klärung.
    else if (text === 'unklar' && ki === 'nachgewiesen' && (fasern.length > 0 || haupt.faserart)
      && haupt.wert_art === 'zahl' && Number(haupt.wert_zahl) > 0) asbest_befund = 'nachgewiesen';
    else if (text === 'unklar') { asbest_befund = 'unklar'; gruende.push(ki ? `Asbest-Befund unklar, KI schlägt ${ki} vor, bitte bestätigen` : 'Asbest-Befund unklar'); }
    else if (ki && ki !== text) { asbest_befund = 'unklar'; gruende.push(`KI deutet ${ki}, der Text ergibt ${text}`); }
    else asbest_befund = text;
  } else if (haupt.wert_art === 'unklar') gruende.push(`Wert nicht eindeutig lesbar (${haupt.unklar_grund ?? 'Wert nicht deutbar'})`);
  return { ...haupt, wert_roh, faserart, gehaltsklasse, asbest_befund, gruende };
}

const csv = (liste, spalten = SPALTEN) => [spalten.join(','), ...liste.map(z => spalten.map(k => csvFeld(z[k])).join(','))].join('\n') + '\n';
// Nicht beauftragter Wert hat keinen Code: in der Datei steht dann der Name aus dem Bericht, sonst wäre der Stoff unbekannt.
// 15.12. Flos Format: wert_art nur qualitativ/quantitativ (nicht bestimmt, unklar: leer), keine Einheit bei qualitativen Werten,
// eingang als Datum JJJJ-MM-TT (Berliner Zeit), bericht_status „gueltig“ für jede Zeile mit Wert. csv_voll bleibt wie bisher.
const ART = { zahl: 'quantitativ', kleiner_bg: 'quantitativ', groesser: 'quantitativ', quantitativ: 'quantitativ',
  positiv: 'qualitativ', negativ: 'qualitativ', nn: 'qualitativ', gehaltsklasse: 'qualitativ', qualitativ: 'qualitativ' };
const nurDatum = v => {
  const s = String(v ?? '');
  if (/^\d{4}-\d{2}-\d{2}$/.test(s) || !Number.isFinite(Date.parse(s))) return s;
  return new Date(s).toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' });
};
// 16.12. Vorgabe Ole: CSV- und Excel-Berichte haben keine Seiten, Flos „Asbestformat prüfen“ verlangt aber seite ≥ 1 -> dort seite 1.
const ohneSeiten = d => /\.(csv|xlsx?|xlsm)$/i.test(String(d ?? ''));
const fuerDatei = liste => liste.map(z => ({ ...z, parameter_code: z.parameter_code || z.parameter || '',
  seite: z.seite || (z.status !== 'ausstehend' && ohneSeiten(z.datei) ? 1 : z.seite),
  wert_art: ART[z.wert_art] ?? '', einheit: ohneEinheit(z.einheit) ? '' : z.einheit, eingang: nurDatum(z.eingang),
  bericht_status: z.status === 'ausstehend' ? '' : (z.bericht_status || 'gueltig') }));
const dateiname = () => 'laborwerte.csv';
const schluessel = z => z.pruefbericht_nr ? `nr:${z.pruefbericht_nr}` : `datei:${z.datei}`;

const neu = new Map();                                       // projekt -> Zeilen
const probleme = [];
const jetzt = new Date().toISOString();
for (const b of $('Werte prüfen').all()) {
  const r = b.json;
  if (r.status !== 'gelesen') { probleme.push({ json: { ...r, art: 'problem' }, binary: b.binary }); continue; } // weiter über „Projekt gefunden?“ an die Mail
  const { projekt, fehler } = findeProjekt(r);
  const ordner = projekt && ablage.get(projekt);
  const sperre = projekt && gesperrt.get(projekt);
  if (fehler || !ordner || sperre) {
    probleme.push({ json: { ...r, art: 'problem', projektnummer: projekt ?? 'nicht zugeordnet',
      probleme: [fehler ?? sperre ?? `Projektordner „${projekt}“ hat keinen Unterordner „laborberichte“`] }, binary: b.binary });
    continue;
  }
  if (!neu.has(projekt)) neu.set(projekt, bisher.filter(z => z.projekt_id === projekt).map(z => ({ ...z })));
  // Gleicher Bericht noch einmal oder Korrekturbericht: alte Zeilen ersetzen, andere Berichte bleiben unberührt.
  const weg = new Set([schluessel({ pruefbericht_nr: r.pruefbericht_nr, datei: r.datei })]);
  if (r.ersetzt_bericht) weg.add(`nr:${r.ersetzt_bericht}`);
  // Version (Datenvertrag D): erster Bericht 1, Korrekturbericht eine höher als der ersetzte (mindestens 2).
  // Derselbe Bericht noch einmal eingelesen behält seine Version.
  const stand = neu.get(projekt);
  const hoechste = k => Math.max(0, ...stand.filter(z => schluessel(z) === k).map(z => Number(z.version) || 1));
  const version = hoechste(schluessel({ pruefbericht_nr: r.pruefbericht_nr, datei: r.datei }))
    || (r.ersetzt_bericht ? Math.max(1, hoechste(`nr:${r.ersetzt_bericht}`)) + 1 : 1);
  const liste = stand.filter(z => !weg.has(schluessel(z)) && z.status !== 'ausstehend');
  const ap = projekte.get(projekt) ?? [];
  const hinweise = [...(r.hinweise ?? [])];                  // H1: Hinweise aus „Werte prüfen“ (angekündigte Probe)
  // 14.12.: Eine Zeile je Probe und beauftragtem Parameter. Zusatzzeilen des Labors („Asbest Faserart“,
  // „Asbest Gehaltsklasse“) gehören zum selben Auftrag und werden mit dem Hauptwert zu einem Befund zusammengefasst.
  const gruppen = [];
  for (const m of r.messungen) {
    const zurProbe = ap.filter(a => gleicheProbe(a.probe_id, m.probe));
    const auftrag = zurProbe.find(a => passtParameter(a.parameter_code, m.parameter));
    const g = auftrag && gruppen.find(x => x.auftrag === auftrag && gleicheProbe(x.teile[0].probe, m.probe));
    if (g) g.teile.push(m); else gruppen.push({ auftrag, zurProbe, teile: [m] });
  }
  for (const { auftrag, zurProbe, teile } of gruppen) {
    const m = befund(teile, auftrag);
    const wo = `${m.probe}/${m.parameter}`;
    // Status (Datenvertrag F): Jeder Grund macht aus der Zeile eine Klärung. Der Wert bleibt trotzdem stehen.
    const gruende = [];
    // Probleme aus „Werte prüfen“ (Wert oder Einheit steht nicht im Dokument) und aus dem Befund
    for (const p of m.gruende) { gruende.push(p); hinweise.push(`${wo}: ${p}`); }
    if (!auftrag) {
      gruende.push('nicht beauftragt');
      hinweise.push(`Nicht beauftragt: ${wo} = ${m.wert_roh} (${zurProbe.length ? 'Parameter' : 'Probe'} nicht im bauAV-Laborauftrag)`);
    } else if (!einheitPasst(m.einheit, auftrag.einheit_soll)) {
      gruende.push(`Einheit ${m.einheit} statt ${auftrag.einheit_soll}`);
      hinweise.push(`Einheit ${m.einheit} zu ${wo} passt nicht zum Auftrag (${auftrag.einheit_soll})`);
    }
    if (auftrag && !bezugPasst(m.bezug, auftrag.bezugsbasis_soll)) {
      gruende.push(`Bezug ${m.bezug} statt ${auftrag.bezugsbasis_soll}`);
      hinweise.push(`Bezug ${m.bezug} zu ${wo} passt nicht zum Auftrag (${auftrag.bezugsbasis_soll})`);
    }
    // Zeilen aus der 8-Spalten-Datei haben keinen Parameternamen: dann über den Code vergleichen.
    const gleicherParameter = z => (z.parameter ? flach(z.parameter) === flach(m.parameter)
      : !!z.parameter_code && (z.parameter_code === auftrag?.parameter_code || flach(z.parameter_code) === flach(m.parameter)));
    const doppelt = liste.find(z => z.status !== 'ausstehend' && gleicheProbe(z.probe, m.probe) && gleicherParameter(z));
    if (doppelt) {
      gruende.push(`doppelt zu Bericht ${doppelt.pruefbericht_nr || doppelt.datei}`);
      hinweise.push(`${wo} steht schon aus Bericht ${doppelt.pruefbericht_nr || doppelt.datei} (${doppelt.wert_roh}) – Korrektur? Beide Zeilen bleiben stehen`);
    }
    if (m.wert_art === 'nicht_bestimmt') {
      gruende.push('Wert fehlt');
      hinweise.push(`Wert fehlt: ${wo} = ${m.wert_roh} (vom Labor nicht bestimmt)`);
    }
    liste.push({
      projekt_id: projekt, pruefbericht_nr: r.pruefbericht_nr, labor: r.labor, labor_auftragsnummer: r.labor_auftragsnummer,
      laborauftrag_id: auftrag?.laborauftrag_id ?? '', probe_id: zurProbe[0]?.probe_id ?? '', probe: m.probe,
      labornummer: m.labornummer, parameter: m.parameter, parameter_code: auftrag?.parameter_code ?? '',
      wert_roh: m.wert_roh, einheit: m.einheit, wert_art: m.wert_art, wert_zahl: m.wert_zahl, seite: m.seite,
      im_laborauftrag: auftrag ? 'ja' : 'nein', quelle: r.projekt_ordner ? 'ordner' : 'mail',
      datei: r.datei, eingang: r.eingang, eingetragen_am: jetzt, ki: r.ki,
      status: gruende.length ? 'klaerung' : 'vollstaendig', medium_labor: m.medium_labor, bezug: m.bezug, bg: m.bg_text ?? m.bg, faserart: m.faserart,
      gehaltsklasse: m.gehaltsklasse, pruefbericht_datum: r.pruefbericht_datum, material: m.material,
      version, asbest_befund: m.asbest_befund, verfahren_labor: m.verfahren_labor, klaerung_grund: gruende.join('; '),
      ersetzt_pruefbericht_nr: r.ersetzt_bericht ?? '', bericht_status: 'gueltig',
    });
  }
  neu.set(projekt, liste);
  // Eingetragen ist der Bericht trotzdem; die Hinweise gehen zusätzlich an die Sammeladresse.
  if (hinweise.length) probleme.push({ json: { ...r, art: 'problem', status: 'hinweis', eingetragen: true, projektnummer: projekt, probleme: hinweise }, binary: b.binary });
}

// Soll-Ist: jeder beauftragte Parameter ohne Wert bekommt eine Zeile „ausstehend“ (neu berechnet bei jedem Lauf).
// 15.12. (Flos Muster): Diese Zeilen zählen nur intern (Abschluss, csv_voll). In die Datei kommen sie nicht, Flo bildet sie selbst.
for (const [p, liste] of neu) {
  for (const a of projekte.get(p) ?? []) {
    const da = liste.some(z => z.status !== 'ausstehend' && gleicheProbe(z.probe, a.probe_id)
      && (z.parameter_code === a.parameter_code || passtParameter(a.parameter_code, z.parameter)));
    if (!da) liste.push({ projekt_id: p, laborauftrag_id: a.laborauftrag_id, probe_id: a.probe_id, probe: a.probe_id,
      parameter_code: a.parameter_code, einheit: a.einheit_soll, wert_roh: '', status: 'ausstehend', eingetragen_am: jetzt });
  }
}

const speichern = [...neu.entries()].map(([p, liste]) => ({
  json: { art: 'projekt', projektnummer: p, ordner_id: ablage.get(p), datei_name: dateiname(p), zeilen: liste.length,
    ausstehend: liste.filter(z => z.status === 'ausstehend').length,
    klaerung: liste.filter(z => z.status === 'klaerung').length, csv: csv(fuerDatei(liste.filter(z => z.status !== 'ausstehend')), AUSGABE), csv_voll: csv(liste) },
}));
return [...speichern, ...probleme];
