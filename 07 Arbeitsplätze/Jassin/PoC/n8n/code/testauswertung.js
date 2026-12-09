// Knoten "Testauswertung": Nur beim Testlauf (Items mit _soll_bewertung) wird ausgewertet, sonst unverändert durchgereicht.
const items = $input.all().map(i => i.json);
if (!items.some(m => m._soll_bewertung)) return $input.all();

const zeilen = items.map(m => {
  const sollStatus = [].concat(m._soll_status ?? []);
  const okBewertung = m.bewertung === m._soll_bewertung;
  const okStatus = sollStatus.length === 0 || sollStatus.includes(m.grenzwert_status);
  return { fall: m._fall, parameter: m.parameter, ergebnis_roh: m.ergebnis_roh, material: m.Material,
    soll: `${m._soll_bewertung}${sollStatus.length ? ' / ' + sollStatus.join('|') : ''}`,
    ist: `${m.bewertung} / ${m.grenzwert_status}`, grenzwert: m.Grenzwert, hinweis: m.grenzwert_hinweis,
    bestanden: okBewertung && okStatus };
});
const fehler = zeilen.filter(z => !z.bestanden);
return [{ json: { testlauf: new Date().toISOString(), gesamt: zeilen.length, bestanden: zeilen.length - fehler.length, fehler, zeilen } }];
