const fs=require('fs'),path=require('path');
const f_=new Function('$input','$',fs.readFileSync(path.join(__dirname,'bewertung.js'),'utf8'));
let f=0;const ok=(b,m)=>{console.log((b?'ok   ':'FEHL ')+m);if(!b)f++;};
const fall={json:{datei:'a.pdf',probleme:['x']},binary:{data:'B'}};
const $=()=>({itemMatching:()=>fall});
const out={dringlichkeit:'hoch',zusammenfassung:'Wert weicht ab.',bewertungen:[
 {problem:'P-031/PAK: Schreibweise',einstufung:'wahrscheinlich_fehlalarm',schwere:'niedrig',begruendung:'b1',empfehlung:'e1'},
 {problem:'P-032/PCB: Claude 1,2, Mistral 3,2',einstufung:'wert_abweichung',schwere:'hoch',begruendung:'b2',empfehlung:'e2'}]};
let r=f_({all:()=>[{json:{output:out}}]},$)[0];
ok(r.json.dringlichkeit==='hoch','Dringlichkeit übernommen');
ok(r.json.ki_bewertung.indexOf('[hoch]')<r.json.ki_bewertung.indexOf('[niedrig]'),'schwerstes Problem zuerst');
ok(r.binary.data==='B'&&r.json.datei==='a.pdf','Anhang und Falldaten bleiben');
r=f_({all:()=>[{json:{error:'timeout'}}]},$)[0];
ok(r.json.dringlichkeit==='unklar'&&r.json.ki_bewertung.includes('nicht verfügbar'),'KI-Fehler -> Mail geht trotzdem');
r=f_({all:()=>[{json:{output:{...out,dringlichkeit:'super'}}}]},$)[0];
ok(r.json.dringlichkeit==='unklar','unbekannte Stufe -> unklar');
console.log('FEHLER:',f);
