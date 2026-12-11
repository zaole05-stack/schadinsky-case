const fs=require('fs'),path=require('path');
let f=0;const ok=(b,m)=>{console.log((b?'ok   ':'FEHL ')+m);if(!b)f++;};
const $now={setZone:()=>({toFormat:()=>'09.12.2026 10:00'})};
const auf=new Function('$input','$now',fs.readFileSync(path.join(__dirname,'fehler.js'),'utf8'));
const roh=(wf,node,msg)=>({json:{workflow:{name:wf},execution:{id:'7',url:'https://x/7',error:{message:msg,node:{name:node}}}}});
let r=auf({all:()=>[roh('Labor-Eingang (Ole) v2','Mistral OCR','401 Unauthorized')]},$now)[0].json;
ok(r.arbeitsschritt==='Mistral erkennt den Text im PDF','Knoten wird Arbeitsschritt');
ok(r.art==='zugang','401 -> zugang');
ok(auf({all:()=>[roh('Flo X','Irgendwas','ETIMEDOUT')]},$now)[0].json.arbeitsschritt==='Schritt „Irgendwas“','fremder Workflow -> Knotenname');
ok(auf({all:()=>[roh('a','b','429 rate limit')]},$now)[0].json.art==='limit','429 -> limit');
ok(auf({all:()=>[{json:{execution:{lastNodeExecuted:'Werte prüfen'},workflow:{name:'Labor-Eingang (Ole) v2'}}}]},$now)[0].json.knoten==='Werte prüfen','ohne error.node -> lastNodeExecuted');
const mt=new Function('$input','$',fs.readFileSync(path.join(__dirname,'mailtext.js'),'utf8'));
const $=()=>({itemMatching:()=>({json:r})});
let m=mt({all:()=>[{json:{output:{was_passiert:'P',folgen:'F',was_tun:'T',wer:'W'}}}]},$)[0].json;
ok(m.text.startsWith('Was ist passiert?\nP')&&m.text.includes('Meldung: 401 Unauthorized'),'KI-Text oben, Technik unten');
ok(m.betreff.includes('Mistral erkennt den Text'),'Betreff nennt Arbeitsschritt');
m=mt({all:()=>[{json:{error:'x'}}]},$)[0].json;
ok(m.text.includes('nicht anmelden')&&m.text.includes('401'),'KI aus -> Standardtext nach Art, Rohmeldung bleibt');
// Runde 4 (Si5): Meldung gekürzt und geschwärzt, bevor sie an die KI und in die Mail geht
const lang='The resource \'01ABCDEFGH2IJKLMNOPQ3RSTUVWXYZ4567\' was not found at /drive/items/01ABCDEFGH2IJKLMNOPQ3RSTUVWXYZ4567/children '
 +'for user ole.test@outlook.de in C:\\Users\\zaole\\Documents\\geheim.pdf, request-id 3f2b8c1e-9a7d-4e21-b8f0-1c2d3e4f5a6b, key sk-ant-api03-abcdefghijklmnopqrstuvwx '
 +'x'.repeat(800);
r=auf({all:()=>[roh('Labor-Eingang (Ole) v2','Listen laden',lang)]},$now)[0].json;
ok(r.meldung.length<=320,'Si5 Meldung gekürzt ('+r.meldung.length+' Zeichen)');
ok(!/ole\.test@outlook\.de/.test(r.meldung)&&/\[Adresse\]/.test(r.meldung),'Si5 Mail-Adresse geschwärzt');
ok(!/01ABCDEFGH2IJKLMNOPQ3RSTUVWXYZ4567/.test(r.meldung)&&!/3f2b8c1e-9a7d/.test(r.meldung)&&/\[ID\]/.test(r.meldung),'Si5 OneDrive-ID und UUID geschwärzt');
ok(!/drive\/items/.test(r.meldung)&&!/zaole/.test(r.meldung)&&/\[Pfad\]/.test(r.meldung),'Si5 Pfade geschwärzt');
ok(!/sk-ant/.test(r.meldung),'Si5 Schlüssel geschwärzt');
ok(r.art==='nicht_gefunden','Si5 Art wird vor dem Schwärzen bestimmt');
ok(auf({all:()=>[roh('a','b','401 Unauthorized')]},$now)[0].json.meldung==='401 Unauthorized','Si5 kurze Meldung ohne Daten bleibt gleich');
// mailtext.js: auch der KI-Text wird geschwärzt (falls die KI etwas aus einer alten Meldung wiederholt)
const r2={...r,meldung:'401 Unauthorized'};
m=mt({all:()=>[{json:{output:{was_passiert:'Fehler bei ole.test@outlook.de in /drive/items/01ABCDEFGH2IJKLMNOPQ3RSTUVWXYZ4567',folgen:'F',was_tun:'T',wer:'W'}}}]},()=>({itemMatching:()=>({json:r2})}))[0].json;
ok(!/ole\.test@outlook\.de|01ABCDEFGH2IJ/.test(m.text),'Si5 mailtext schwärzt auch den KI-Text');
m=mt({all:()=>[{json:{error:'x'}}]},()=>({itemMatching:()=>({json:{...r2,meldung:'Fehler bei ole.test@outlook.de'}})}))[0].json;
ok(!/ole\.test@outlook\.de/.test(m.text),'Si5 mailtext schwärzt die Meldung noch einmal');
console.log('FEHLER:',f);
