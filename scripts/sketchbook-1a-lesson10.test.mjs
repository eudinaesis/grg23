import {test,expect} from 'bun:test';import fs from 'node:fs';import path from 'node:path';
import {root,slug,title,build} from './build-sketchbook-1a-lesson10.mjs';
const file='1a-dgb/'+slug+'.html',read=f=>fs.readFileSync(path.join(root,f),'utf8'),html=read(file);
const section=(id,l='de')=>html.match(new RegExp(`<section[^>]*id="${id}-${l}"[\\s\\S]*?<\\/section>`))[0];
test('lesson10 has exact requested name, follows9, and starts with Do Now A then B',()=>{
 expect(title).toBe('10. (NORTHUP GROUP) Sketchbook, Dateien, OneDrive');
 expect(html).toContain(`<h1>${title}</h1>`);expect(read('1a-dgb/index.html')).toContain(`href="${slug}.html">${title}</a>`);
 expect(read('1a-dgb/index.html').indexOf(slug)).toBeGreaterThan(read('1a-dgb/index.html').indexOf('ipad-arbeit-4dez.html'));
 for(const l of ['de','en']){expect(html.indexOf(`id="do-now-a-${l}"`)).toBeLessThan(html.indexOf(`id="do-now-b-${l}"`));expect(html.indexOf(`id="do-now-b-${l}"`)).toBeLessThan(html.indexOf(`id="mindmap-${l}"`));}
});
test('three apps are opened, school OneDrive sign-in checked, and all three are in Dock',()=>{
 const s=section('do-now-a');for(const v of ['Dateien','Sketchbook','OneDrive','Unt.Portal','Profil','Microsoft-Schulkonto','Kein privates Konto','alle drei Apps ins Dock','Dateien · Sketchbook · OneDrive','Keine Apps löschen'])expect(s).toContain(v);
});
test('Do Now A starts both downloads before checking back and restores recognisable coloured app icons',()=>{
 const s=section('do-now-a'),en=section('do-now-a','en');
 for(const v of ['Nicht warten: Weiter mit OneDrive!','Starte auch diesen Download','App-Symbole auf normale Farben','erkennen wir deine Apps schneller','Gehe danach zu den Downloads zurück','Home-Bildschirm','Bearbeiten → Anpassen → Hell','Nicht „Eingefärbt“'])expect(s).toContain(v);
 expect(s.indexOf('Nicht warten')).toBeLessThan(s.indexOf('Starte auch diesen Download'));
 expect(s.indexOf('Starte auch diesen Download')).toBeLessThan(s.indexOf('App-Symbole auf normale Farben'));
 expect(s.indexOf('App-Symbole auf normale Farben')).toBeLessThan(s.indexOf('Gehe danach zu den Downloads zurück'));
 expect(s.indexOf('Gehe danach zu den Downloads zurück')).toBeLessThan(s.indexOf('Prüfe in OneDrive'));
 expect(s).not.toContain('Warte, bis');expect(en).not.toContain('Wait until');
 for(const v of ['Do not wait: check OneDrive next!','Then return to the downloads','normal colours','help you faster'])expect(en).toContain(v);
});
test('novice sketch setup includes Pencil and finger branches, handwritten exact title and a separate experiment layer with thumbs up',()=>{
 const s=section('do-now-b');for(const v of ['Neue Skizze / New Sketch','Erstellen / Create','Kein iPad-Stift dabei?','Stiftmodus ausgeschaltet','in Sketchbook','Einstellungen / Settings','Stift','Apple Pencil','Stiftmodus / Pen Mode','Enable Multi-touch Gestures','zwei Fingern','deinen Namen','das heutige Datum','<strong>1a</strong>','Mindmap - Dateien/OneDrive/Schule','NEUE EBENE','oben auf +','blaue Umrandung','👍 Zeige mir einen Daumen nach oben','neuen Ebene','Titel bleibt darunter','gemeinsames Startsignal'])expect(s).toContain(v);
 expect(s.indexOf('Mindmap - Dateien/OneDrive/Schule')).toBeLessThan(s.indexOf('NEUE EBENE'));
 expect(s).toContain('oberflaeche.png');expect(s).toContain('neue-ebene.png');
});
test('B2 names the generic iPad stylus while preserving the actual Apple Pencil settings label',()=>{
 const s=section('do-now-b').match(/<h3>2\.[\s\S]*?(?=<h3>3\.)/)[0];
 for(const v of ['iPad-Stift oder Finger','Mit iPad-Stift: Stiftmodus einschalten','<strong>Stift</strong> (Pen Connection) → <strong>Apple Pencil</strong>','Auch dein iPad-Stift heißt dort so','<strong>Stift:</strong> schreiben &amp; skizzieren/malen'])expect(s).toContain(v);
 expect(s).not.toContain('Mit Apple Pencil');expect(s).not.toContain('<strong>Pencil:</strong>');
 const en=section('do-now-b','en').match(/<h3>2\.[\s\S]*?(?=<h3>3\.)/)[0];
 expect(en).toContain('With an iPad stylus');expect(en).toContain('<strong>Apple Pencil</strong>');expect(en).toContain('write &amp; sketch/paint');
});
test('first real task hides only practice layer, waits for explanation, then asks for own mind map and shows supplied example',()=>{
 const s=section('mindmap');for(const v of ['deinem Bild in Sketchbook','Übungsebene','Auge-Symbol','Dein Titel bleibt sichtbar','Pencil ablegen. Höre jetzt zu.','Zeichne noch nicht','Nach der Erklärung','deine EIGENE Mindmap','deinen Bildern und Wörtern','nur ein Beispiel','Nicht abzeichnen','mindmap-beispiel.png'])expect(s).toContain(v);
 expect(s.indexOf('Auge-Symbol')).toBeLessThan(s.indexOf('Höre jetzt zu'));expect(s.indexOf('Höre jetzt zu')).toBeLessThan(s.indexOf('<strong>deine EIGENE Mindmap'));
 expect(section('mindmap','en')).toContain('your OWN mind map');
 expect(html).not.toContain('Den USA-Satz aus dem Beispiel');expect(html).not.toContain('Do not copy the example’s USA statement');
});
test('file journey saves in local root, reuses cloud DGB, records two distinct storage locations and hands in three files to Teams',()=>{
 for(const v of ['Galerie / Gallery','PNG','vorname-nachname-mindmap-dateien-1a.png','Keine alte Datei ersetzen','Kopieren','Ein kleines Vorschaubild allein reicht nicht'])expect(html).toContain(v);
 expect(html).not.toContain('DGB-Datei-Test');expect(html).not.toContain('DGB-test');expect(html).not.toContain('keine neue Teams-Abgabe');
 const local=section('dateien'),cloud=section('onedrive'),finish=section('abschluss');
 for(const v of ['Auf meinem iPad','nicht in einem Unterordner','Lege hier keinen DGB-Ordner an','Screenshot 1','Künftig speicherst du deine Dateien in OneDrive → DGB','OneDrive in der Dateien-App ist kein lokaler Speicherort','Seitenleiste','Informationen','Fotos'])expect(local).toContain(v);
 for(const v of ['Schul-OneDrive','Bewegen','Kopieren','vorhandenen Ordner','Screenshot 2','OneDrive → DGB','OneDrive als Ort','Öffne dafür nicht dein Profil','Keine Passwörter, Kontodaten oder privaten Nachrichten','Fotos'])expect(cloud).toContain(v);
 for(const v of ['In Teams abgeben','Diese drei Dateien','exportierte Datei','nicht nur ein Screenshot','Screenshot 1','Screenshot 2','Teams → Aufgaben','Aufgabe, die ich nenne','Arbeit hinzufügen / Anfügen','Mindmap-PNG aus Dateien','beide Screenshots aus Fotos','alle drei Dateien','Öffne jeden Anhang','Abgeben','Abgegeben','Nur Anhängen reicht nicht','Nicht nur in einen Chat senden','bevor du abgibst'])expect(finish).toContain(v);
 expect(html).toContain('href="#abschluss-de"');expect(section('abschluss','en')).toContain('hand in through Teams');
 expect(section('dateien','en')).toContain('not inside a subfolder');
 expect(section('dateien','en')).toContain('Do not create a local DGB folder');
 for(const name of [file,'1a-dgb/'+slug+'-OneNote.html','1a-dgb/'+slug+'-OneNote-EN.html'])expect(read(name)).not.toContain('Auf meinem iPad → DGB');
 expect(finish).toContain('zeigt dein Bild direkt in <strong>Auf meinem iPad</strong>');expect(section('onedrive','en')).toContain('Screenshot 2');
});
test('part3 stays in Dateien and copies only after Move changes to Copy',()=>{
 for(const l of ['de','en']){const c=section('onedrive',l);
  for(const term of ['Dateien → Durchsuchen → Auf meinem iPad','Bewegen','OneDrive → DGB','Kopieren','Screenshot 2','Fotos'])expect(c).toContain(term);
  expect(c).not.toContain('Hochladen');expect(c).not.toContain('uploaded copy');
  expect(c.indexOf('Bewegen')).toBeLessThan(c.indexOf('OneDrive → DGB'));
 }
 const c=section('onedrive');
 for(const term of ['Bleibe in der Dateien-App','Der blaue Knopf wechselt von','nicht auf Bewegen','Der Knopf heißt noch Bewegen','Stoppe und melde dich','OneDrive als Ort'])expect(c).toContain(term);
 expect(c.indexOf('wechselt von')).toBeLessThan(c.indexOf('Tippe auf <strong>Kopieren'));
 expect(c).not.toContain('Öffne <strong>OneDrive</strong>');
});
test('personalised lowercase PNG filename is consistent in export, both screenshots, upload and submission',()=>{
 const filename='vorname-nachname-mindmap-dateien-1a.png';
 for(const name of [file,'1a-dgb/'+slug+'-OneNote.html','1a-dgb/'+slug+'-OneNote-EN.html']){
  const s=read(name);expect(s.split(filename).length-1).toBe(name===file?10:5);
  expect(s).not.toMatch(/Mindmap-Dateien-1A\.png/);
 }
 expect(section('dateien')).toContain('Ersetze vorname und nachname durch deinen Namen');
 expect(section('dateien','en')).toContain('your own first and last name');
});
test('all resources and anchors resolve; native copy dimensions match all PNG derivatives; copies are static',()=>{
 const names=[file,'1a-dgb/'+slug+'-OneNote.html','1a-dgb/'+slug+'-OneNote-EN.html'];
 for(const name of names){const s=read(name),ids=[...s.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);expect(ids.length).toBe(new Set(ids).size);
  for(const [,v]of s.matchAll(/(?:href|src)="([^"]+)"/g)){
   if(v.startsWith('#')){expect(ids).toContain(v.slice(1));continue;}
   if(/^https?:/.test(v))continue;expect(fs.existsSync(new URL(v,'file://'+path.join(root,name)).pathname)).toBe(true);
  }
  for(const m of s.matchAll(/<img[^>]*>/g)){for(const a of ['alt=','width=','height='])expect(m[0]).toContain(a);}
  if(name.includes('OneNote')){
   expect(s).not.toMatch(/<script|<link|<style|data-lang=/);expect(s).toContain('Times New Roman');
   for(const m of s.matchAll(/<img[^>]*src="([^"]+)"[^>]*width="(\d+)"[^>]*height="(\d+)"[^>]*>/g)){
    const p=new URL(m[1]).pathname.replace(/^\/grg23\//,'');const b=fs.readFileSync(path.join(root,p));expect(b.subarray(1,4).toString()).toBe('PNG');expect(b.readUInt32BE(16)).toBe(+m[2]);expect(b.readUInt32BE(20)).toBe(+m[3]);expect(m[0]).toContain(`width:${m[2]}px;height:${m[3]}px;`);
   }
  }
 }
 expect(read('1a-dgb/images/sketchbook-10/SOURCES.md')).toContain('Sketchbook, Inc.');
});
test('important portrait rescue precedes the mind map, preserves originals and shrinks pasted headings in Transform',()=>{
 for(const l of ['de','en']){
  const s=section('portrait-hilfe',l);
  expect(html.indexOf(`id="portrait-hilfe-${l}"`)).toBeLessThan(html.indexOf(`id="mindmap-${l}"`));
  expect(html).toContain(`href="#portrait-hilfe-${l}"`);
  for(const v of ['Copy','Paste','Copy Merged','Lasso','Done'])expect(s).toContain(v);
  expect(s.match(/<li>/g)).toHaveLength(8);
  const copy=read('1a-dgb/'+slug+'-OneNote'+(l==='en'?'-EN':'')+'.html');
  expect(copy).toContain(`id="portrait-hilfe-${l}"`);
  for(const v of ['Copy','Paste','Copy Merged'])expect(copy).toContain(v);
 }
 const de=section('portrait-hilfe');
 for(const v of ['WICHTIG','Hochformat','Lass viel Platz für deine Mindmap','nicht Ausschneiden','neuen Querformat-Bild','Ziehe zwei Finger zusammen','Nicht nur zoomen','nur im Transformieren-Modus','Lösche das alte Bild nicht','hat schon Äste','Stoppe und frage nach Hilfe'])expect(de).toContain(v);
 const en=section('portrait-hilfe','en');
 for(const v of ['IMPORTANT','Leave plenty of room','not Cut','new landscape drawing','Pinch two fingers together','only in Transform mode','Do not delete the old drawing','Already started the mind map'])expect(en).toContain(v);
});
test('browser check is the final optional bonus with school link, screenshot and Teams re-submission',()=>{
 for(const l of ['de','en']){
  const bonus=section('zweiter-weg',l);
  expect(bonus.toLowerCase()).toContain('screenshot');
  expect(html.indexOf(`id="zweiter-weg-${l}"`)).toBeGreaterThan(html.indexOf(`id="abschluss-${l}"`));
  for(const v of ['Bonus','https://draschestrasse-my.sharepoint.com','Fotos','Undo turn in','Abgeben','Abgegeben'])expect(bonus).toContain(v);
  const copy=read('1a-dgb/'+slug+'-OneNote'+(l==='en'?'-EN':'')+'.html');
  expect(copy.indexOf(`id="zweiter-weg-${l}"`)).toBeGreaterThan(copy.indexOf(`id="abschluss-${l}"`));
  expect(copy).toContain('https://draschestrasse-my.sharepoint.com');
 }
 for(const old of ['https://www.microsoft365.com/','Ich habe mein Bild am iPad in zwei Ansichten gefunden','anderer Computer wurde damit noch nicht getestet','This has not tested another computer'])expect(html).not.toContain(old);
 expect(section('zweiter-weg')).toContain('Behalte alle bisherigen Anhänge');
 expect(section('zweiter-weg')).toContain('Aufgabe ist gesperrt');
});
test('build is deterministic',()=>{const before=read(file);build();expect(read(file)).toBe(before);});
