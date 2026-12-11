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
o=run('dateien.js',it([{name:'bauAV_Laborauftraege.csv',id:'f1',parentReference:{id:'B0'}},{name:'bauAV_Auftragsdaten.xlsx',id:'f2',parentReference:{id:'B0'}},{name:'F00-SIM_laborwerte.csv',id:'f3',parentReference:{id:'L0'}},{name:'testdaten_flo.pdf',id:'f4',parentReference:{id:'L0'}}]),$);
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
console.log('FEHLER:',bad);
