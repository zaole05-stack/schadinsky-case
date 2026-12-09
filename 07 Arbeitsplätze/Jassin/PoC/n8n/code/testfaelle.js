// Knoten "Testfälle": erfundene Messungen im Format von Flos Workflow, mit Soll-Ergebnis.
// MIT_AGENT = true braucht Zugangsdaten für Gemini und Tavily (kostenloser Plan: höchstens 20 Gemini-Anfragen am Tag).
const MIT_AGENT = false;

const BERLIN = 'Lindenhofweg 12, Berlin';
const f = (fall, material, parameter, ergebnis_roh, einheit, soll, sollStatus, extra = {}) => ({
  _fall: fall, _soll_bewertung: soll, _soll_status: sollStatus,
  probe: `T-${fall}`, labornummer: `LT${fall}`, parameter, ergebnis_roh, einheit, seite: 1,
  Raum: '0.01', Bauteil: 'Test', Material: material, Foto: null, Notiz: '', 'Parallelprobe zu': null,
  objekt_adresse: BERLIN, ...extra,
});

const faelle = [
  f('01', 'Putz', 'Asbest', 'nicht nachgewiesen', '–', 'Kein Befund', 'regel'),
  f('02', 'Fliesenkleber', 'Asbest', 'nachgewiesen', '–', 'Befund', 'regel'),
  f('03', 'Putz', 'PAK (EPA 16)', '12,4', 'mg/kg', 'Kein Befund', 'regel'),
  f('04', 'Putz', 'PAK (EPA 16)', '22', 'mg/kg', 'Befund', 'regel'),               // Tab. 4 Bauschutt 20 TS
  f('05', 'Putz', 'PAK (EPA 16)', '17,5', 'mg/kg', 'Prüfung erforderlich', 'regel'), // Bezugsbasis offen
  f('06', 'Parkettkleber', 'PAK (EPA 16)', '61', 'mg/kg', 'Kein Befund', 'regel'),
  f('07', 'Parkettkleber', 'PAK (EPA 16)', '4.800', 'mg/kg', 'Befund', 'regel'),     // Tausenderpunkt
  f('08', 'Fliesenkleber', 'PAK (EPA 16)', '38', 'mg/kg', 'Prüfung erforderlich', 'regel'), // Material unklar
  f('09', 'Fugenmasse', 'PCB (Summe 6)', '86', 'mg/kg', 'Befund', 'regel'),          // PCB6 10 mg/kg
  f('10', 'Fugenmasse', 'PCB (Summe 6)', '< 0,5', 'mg/kg', 'Kein Befund', 'regel'),
  f('11', 'Putz', 'PCB (Summe 6)', '< 0,5', 'mg/kg', 'Prüfung erforderlich', 'regel'), // Tab. 4 will PCB7
  f('12', 'Parkettkleber', 'PAK (EPA 16)', '1.5', 'mg/kg', 'Prüfung erforderlich', 'regel'), // unlesbar
  f('13', 'Parkettkleber', 'PAK (EPA 16)', '100', 'mg/kg', 'Kein Befund', 'regel', { bezug: 'OS' }), // gleich = kein Befund
  f('14', 'Parkettkleber', 'PAK (EPA 16)', '86', 'mg/l', 'Prüfung erforderlich', 'fehlt'), // Eluat-Einheit
  f('15', 'Parkettkleber', 'PAK (EPA 16)', '120', 'mg/kg', 'Prüfung erforderlich', 'fehlt', { objekt_adresse: 'Marienplatz 1, 80331 München' }),
  f('16', 'Parkettkleber', 'PAK (EPA 16)', '120', 'mg/kg', 'Befund', 'regel', { objekt_adresse: 'Am Kanal 5, 14467 Potsdam', bezug: 'OS' }),
  f('17', 'Fliesenkleber', 'Asbest', 'ca. 1–5 Ma.-%', '–', 'Befund', 'regel'),
  f('18', 'Fliesenkleber', 'Asbest', 'Spuren', '–', 'Prüfung erforderlich', 'regel'),
  f('19', 'Deckenplatte', 'PAK (EPA 16)', 'n. n.', 'mg/kg', 'Kein Befund', 'regel'),
  f('20', 'Parkettkleber', 'PAK (EPA 16)', '100', 'mg/kg', 'Kein Befund', 'test', { modus: 'test' }),
  f('21', 'Fugenmasse', 'PCB (Summe 6)', '86', 'mg/kg', 'Befund', 'test', { modus: 'test' }),
  f('22', 'Putz', 'Asbest', 'nachgewiesen', '–', 'Befund', 'test', { modus: 'test' }),
  f('23', 'Putz', 'Blei', '800', 'mg/kg', 'Befund', 'regel', { objekt_adresse: null, bundesland: 'BE' }), // Tab. 4: 700 TS
  f('24', 'Dachabdichtung', 'Benzo(a)pyren', '60', 'mg/kg', 'Prüfung erforderlich', 'regel'), // 48–60 um 50 OS
  f('25', 'Bodenbelag', 'Quecksilber', '4', 'mg/kg', 'Kein Befund', 'regel'),
];
if (MIT_AGENT) faelle.push(
  f('30', 'Parkettkleber', 'Pentachlorphenol (PCP)', '12', 'mg/kg', 'Prüfung erforderlich', ['vorschlag', 'fehlt']),
  f('31', 'Fugenmasse', 'Kurzkettige Chlorparaffine (SCCP)', '2.000', 'mg/kg', 'Prüfung erforderlich', ['vorschlag', 'fehlt']),
  f('32', 'Putz', 'Xylomethan-Q', '5', 'mg/kg', 'Prüfung erforderlich', ['fehlt']),          // erfundener Stoff
);
return faelle.map(json => ({ json }));
