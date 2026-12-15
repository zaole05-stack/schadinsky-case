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
// Runde 4 (K7): bestimmte Problemarten sind immer mindestens „hoch“, auch wenn die KI ausfällt
const mit=probleme=>()=>({itemMatching:()=>({json:{datei:'a.pdf',probleme},binary:{}})});
const niedrig={...out,dringlichkeit:'niedrig'};
for(const [p,name] of [
 ['Wert 9,9 zu P-031/PCB steht so nicht bei dieser Probe im Dokument','Wert steht nicht im Dokument'],
 ['Projektnummer 2026-0399 steht so nicht im Dokument','Kopffeld steht nicht im Dokument'],
 ['Probe P-033 steht im Dokument, fehlt aber in den gelesenen Werten','ausgelassene Probe'],
 ['Antwort von Claude abgeschnitten (max_tokens), Werte nicht verwendet','abgeschnittene Antwort'],
 ['Antwort von Claude nicht lesbar (kein JSON)','unlesbare Antwort']]){
  r=f_({all:()=>[{json:{output:niedrig}}]},mit(['Einheit fehlt zu P-1/PCB',p]))[0];
  ok(r.json.dringlichkeit==='hoch'&&/mindestens hoch/.test(r.json.ki_bewertung),'K7 '+name+': KI sagt niedrig -> hoch');
  r=f_({all:()=>[{json:{error:'timeout'}}]},mit([p]))[0];
  ok(r.json.dringlichkeit==='hoch','K7 '+name+': KI fällt aus -> hoch statt unklar');
}
r=f_({all:()=>[{json:{output:niedrig}}]},mit(['Einheit fehlt zu P-1/PCB']))[0];
ok(r.json.dringlichkeit==='niedrig','K7 andere Probleme: Einstufung der KI bleibt');
r=f_({all:()=>[{json:{error:'timeout'}}]},mit(['Einheit fehlt zu P-1/PCB']))[0];
ok(r.json.dringlichkeit==='unklar','K7 andere Probleme, KI fällt aus -> weiter unklar');
// 14.12. abends (K8): Asbest-Befund und Doppelung sind immer mindestens „hoch“. Die KI sieht das Dokument nicht
// und darf einen Asbest-Widerspruch nicht kleinstufen. Texte wie in zuordnen.js (Kette dazu: test_umbau.js B1/B2).
for(const [p,name] of [
 ['MP-03/Asbest: Widerspruch im Bericht: nicht nachgewiesen, aber Faserart oder Gehalt genannt','Asbest-Widerspruch im Bericht'],
 ['MP-03/Asbest: KI deutet nicht_nachgewiesen, der Text ergibt nachgewiesen','Asbest: KI gegen Text'],
 ['MP-01/Asbest: Asbest-Befund unklar, KI schlägt nachgewiesen vor, bitte bestätigen','Asbest-Befund unklar'],
 ['MP-01/Asbest steht schon aus Bericht KUA-2026-1104-V2 (positiv) – Korrektur? Beide Zeilen bleiben stehen','Doppelung']]){
  r=f_({all:()=>[{json:{output:niedrig}}]},mit(['Bericht wurde eingetragen. Bitte nur diese Hinweise prüfen:',p]))[0];
  ok(r.json.dringlichkeit==='hoch'&&/mindestens hoch/.test(r.json.ki_bewertung),'K8 '+name+': KI sagt niedrig -> hoch');
  r=f_({all:()=>[{json:{error:'timeout'}}]},mit([p]))[0];
  ok(r.json.dringlichkeit==='hoch','K8 '+name+': KI fällt aus -> hoch statt unklar');
}
r=f_({all:()=>[{json:{output:niedrig}}]},mit(['Nicht beauftragt: MP-03/Zink = 12 (Parameter nicht im bauAV-Laborauftrag)']))[0];
ok(r.json.dringlichkeit==='niedrig','K8 nicht beauftragter Wert: Einstufung der KI bleibt');
console.log('FEHLER:',f);
