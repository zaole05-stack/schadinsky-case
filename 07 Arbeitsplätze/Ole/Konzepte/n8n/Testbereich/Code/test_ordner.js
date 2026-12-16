const fs=require('fs');const run=(f,$input,$)=>new Function('$input','$',fs.readFileSync(__dirname+'/'+f,'utf8'))($input,$);
let bad=0;const ok=(c,t)=>{if(!c){bad++;console.log('FEHLER',t)}};
const it=a=>({all:()=>a.map(json=>({json}))});
let o=run('manuell.js',it([
 {name:'F00.pdf',parentReference:{path:'/drive/root:/Projekte/F00-SIM/manuell_eingetragene_laborberichte'}},
 {name:'F00-SIM_laborwerte.csv',parentReference:{path:'/drive/root:/Projekte/F00-SIM/laborberichte'}},
 {name:'x.csv',parentReference:{path:'/drive/root:/Projekte/F01-SIM/bauAV'}},
 {name:'y.pdf',folder:{},parentReference:{path:'/drive/root:/Projekte/F00-SIM/manuell_eingetragene_laborberichte'}},
 {name:'z.pdf',parentReference:{path:'/drive/root:/Projekte/F01%20SIM/manuell_eingetragene_laborberichte'}}]));
ok(o.length===2&&o[0].json.projekt_ordner==='F00-SIM'&&o[1].json.projekt_ordner==='F01 SIM','manuell: '+JSON.stringify(o.map(x=>x.json.projekt_ordner)));
const src={'Projektordner':[{json:{projekt:'F00-SIM',id:'P0'}}],'Unterordner merken':[{json:{projekt:'F00-SIM',art:'bauAV',id:'B0'}},{json:{projekt:'F00-SIM',art:'laborberichte',id:'L0'}}]};
const $=n=>({all:()=>src[n],itemMatching:i=>src[n][0]});
o=run('projektordner.js',it([{name:'F00-SIM',id:'P0',folder:{}},{name:'readme.txt',id:'R'}]),$);
ok(o.length===1&&o[0].json.projekt==='F00-SIM','projektordner');
o=run('unterordner.js',it([{name:'bauAV',id:'B0',folder:{},parentReference:{id:'P0'}},{name:'laborberichte',id:'L0',folder:{},parentReference:{id:'P0'}},{name:'mobiplan',id:'M0',folder:{},parentReference:{id:'P0'}}]),$);
ok(o.length===2&&o[1].json.art==='laborberichte','unterordner');
// 15.12. (Vorgabe Ole): Flos Laborauftragsliste heißt Laborauftraege.csv (Projekte 2026-0043/0046/0047, F00-SIM).
o=run('dateien.js',it([{name:'Laborauftraege.csv',id:'f1',parentReference:{id:'B0'}},{name:'Auftragsdaten.xlsx',id:'f2',parentReference:{id:'B0'}},{name:'laborwerte.csv',id:'f3',parentReference:{id:'L0'}},{name:'testdaten_flo.pdf',id:'f4',parentReference:{id:'L0'}}]),$);
ok(o.length===2&&o[0].json.typ==='auftraege'&&o[1].json.typ==='werte','dateien '+JSON.stringify(o));
o=run('dateien.js',it([]),$);ok(o[0].json.leer,'leer');
// R4-03: Fehler beim Öffnen eines Ordners wird zum Sperr-Eintrag, nicht still verworfen
o=run('unterordner.js',it([{error:{message:'404 itemNotFound'}}]),$);
ok(o.length===1&&o[0].json.art==='fehler'&&o[0].json.projekt==='F00-SIM'&&/Projektordner/.test(o[0].json.grund)&&/404/.test(o[0].json.grund),'R4-03 Projektordner öffnen scheitert -> Sperre '+JSON.stringify(o));
o=run('dateien.js',it([{error:'403 Forbidden'}]),$);
ok(o.length===1&&o[0].json.typ==='fehler'&&o[0].json.projekt==='F00-SIM'&&o[0].json.art==='bauAV'&&/bauAV/.test(o[0].json.grund)&&/403/.test(o[0].json.grund),'R4-03 Auflisten von bauAV scheitert -> Sperre '+JSON.stringify(o));
const src2={'Unterordner merken':[{json:{projekt:'F00-SIM',art:'laborberichte',id:'L0'}}]};
o=run('dateien.js',it([{error:{message:'503'}}]),n=>({all:()=>src2[n],itemMatching:()=>src2[n][0]}));
ok(o.length===1&&o[0].json.typ==='fehler'&&o[0].json.art==='laborberichte','R4-03 Auflisten von laborberichte scheitert -> Sperre');
const src3={'Unterordner merken':[{json:{projekt:'F00-SIM',art:'fehler',grund:'x'}}]};
o=run('dateien.js',it([{error:'x'},{name:'irgendwas.csv',id:'r1',parentReference:{id:'ROOT'}}]),n=>({all:()=>src3[n],itemMatching:()=>src3[n][0]}));
ok(o.length===1&&o[0].json.leer,'R4-03 Sperre aus Unterordner merken wird nicht doppelt gemeldet');

// 14.12. (Vorgabe Ole): Abgeschlossene Projekte werden nicht mehr durchsucht. Merkmal: Datei _abgeschlossen_<projekt>.txt im Ordner Projekte.
const liste=[{name:'2026-0412',id:'P1',folder:{}},{name:'2026-0418',id:'P2',folder:{}},{name:'2026-0425',id:'P3',folder:{}},
 {name:'_abgeschlossen_2026-0412.txt',id:'M1'},{name:'_abgeschlossen_2026-0418.txt',id:'M2'}];
const mitBerichten=b=>n=>({all:()=>n==='Werte prüfen'?b.map(json=>({json})):[]});
o=run('projektordner.js',it(liste),mitBerichten([{projekt_referenz:'2026-0425'}]));
ok(o.length===1&&o[0].json.projekt==='2026-0425','AB1 abgeschlossene Projekte übersprungen '+JSON.stringify(o.map(x=>x.json.projekt)));
o=run('projektordner.js',it(liste),mitBerichten([{projekt_referenz:'2026-0412'}]));
ok(o.map(x=>x.json.projekt).sort().join()==='2026-0412,2026-0425','AB2 Korrektur: abgeschlossenes Projekt, das der Bericht nennt, wird doch durchsucht '+JSON.stringify(o.map(x=>x.json.projekt)));
o=run('projektordner.js',it(liste),mitBerichten([{projekt_ordner:'2026-0418'},{projekt_referenz:' 2026-0412 '}]));
ok(o.map(x=>x.json.projekt).sort().join()==='2026-0412,2026-0418,2026-0425','AB3 auch Ablageordner und Leerzeichen '+JSON.stringify(o.map(x=>x.json.projekt)));
o=run('projektordner.js',it(liste.slice(0,1).concat(liste.slice(3,4))),mitBerichten([{}]));
ok(o.length===1&&o[0].json.leer,'AB4 alles abgeschlossen -> Leer-Item '+JSON.stringify(o));
// Abschluss vermerken: Projekt ohne ausstehende Zeile bekommt die Merkdatei, sonst nicht.
const zu=[{art:'projekt',projektnummer:'2026-0412',zeilen:5,ausstehend:0},{art:'projekt',projektnummer:'2026-0425',zeilen:4,ausstehend:2},
 {art:'problem',projektnummer:'2026-0418'},{art:'projekt',projektnummer:'2026-0431',zeilen:0,ausstehend:0}];
o=run('abschluss.js',it([{id:'x'},{id:'y'},{id:'z'}]),n=>({all:()=>n==='Zuordnen und eintragen'?zu.map(json=>({json})):[]}));
ok(o.length===1&&o[0].json.datei_name==='_abgeschlossen_2026-0412.txt'&&o[0].json.projektnummer==='2026-0412'&&/löschen/.test(o[0].json.inhalt),'AB5 Merkdatei nur bei 0 ausstehend '+JSON.stringify(o));
o=run('abschluss.js',it([]),n=>({all:()=>[{json:{art:'projekt',projektnummer:'A/B',zeilen:1,ausstehend:0}}]}));
ok(o.length===1&&o[0].json.datei_name==='_abgeschlossen_A-B.txt','AB6 Dateiname ohne Sonderzeichen '+JSON.stringify(o));
// 14.12. abends: Offene Klärung verhindert den Abschluss (Lauf 46: Merkdatei trotz 6 Klärungen).
o=run('abschluss.js',it([]),n=>({all:()=>[{json:{art:'projekt',projektnummer:'2026-0412',zeilen:12,ausstehend:0,klaerung:6}},{json:{art:'projekt',projektnummer:'2026-0439',zeilen:10,ausstehend:0,klaerung:0}}]}));
ok(o.length===1&&o[0].json.projektnummer==='2026-0439','AB7 keine Merkdatei, solange eine Klärung offen ist '+JSON.stringify(o.map(x=>x.json.projektnummer)));
ok(/Klärung/.test(o[0]?.json.inhalt??''),'AB8 Merkdatei nennt auch „keine offene Klärung“');
console.log('FEHLER:',bad);
