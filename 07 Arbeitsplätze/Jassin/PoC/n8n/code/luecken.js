// Knoten "Lücken an den Agenten": je Lücke ein Auftrag. Nur Parameter, Material und Land gehen hinaus, keine Projektdaten.
const LAND = { BE: 'Berlin', BB: 'Brandenburg' };
const KLASSE = { mineralisch: 'mineralisches Material', nicht_mineralisch: 'nicht mineralisches Material', unklar: 'Material, mineralisch oder nicht ist unklar' };
return $input.first().json.luecken.map(l => ({
  json: {
    ...l,
    text: `Gesucht: Grenzwert im Feststoff für den Parameter "${l.parameter}" bei ${KLASSE[l.materialklasse]} (Bezeichnung: ${l.material || 'unbekannt'}).\n`
      + `Bundesland: ${LAND[l.bundesland]}.\n`
      + `Zweck: Einstufung von Bau- und Abbruchabfall als gefährlich oder nicht gefährlich (AVV-Spiegeleintrag).`,
  },
}));
