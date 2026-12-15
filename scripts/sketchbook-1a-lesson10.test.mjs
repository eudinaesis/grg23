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
 const s=section('do-now-b');for(const v of ['Neue Skizze / New Sketch','Erstellen / Create','Kein Pencil dabei?','Stiftmodus ausgeschaltet','in Sketchbook','Einstellungen / Settings','Stift','Apple Pencil','Stiftmodus / Pen Mode','Enable Multi-touch Gestures','zwei Fingern','deinen Namen','das heutige Datum','<strong>1a</strong>','Mindmap - Dateien/OneDrive/Schule','NEUE EBENE','oben auf +','blaue Umrandung','👍 Zeige mir einen Daumen nach oben','neuen Ebene','Titel bleibt darunter','gemeinsames Startsignal'])expect(s).toContain(v);
 expect(s.indexOf('Mindmap - Dateien/OneDrive/Schule')).toBeLessThan(s.indexOf('NEUE EBENE'));
 expect(s).toContain('oberflaeche.png');expect(s).toContain('neue-ebene.png');
});
test('first real task hides only practice layer, waits for explanation, then asks for own mind map and shows supplied example',()=>{
 const s=section('mindmap');for(const v of ['deinem Bild in Sketchbook','Übungsebene','Auge-Symbol','Dein Titel bleibt sichtbar','Pencil ablegen. Höre jetzt zu.','Zeichne noch nicht','Nach der Erklärung','deine EIGENE Mindmap','deinen Bildern und Wörtern','nur ein Beispiel','Nicht abzeichnen','mindmap-beispiel.png','USA-Satz','nicht geprüft'])expect(s).toContain(v);
 expect(s.indexOf('Auge-Symbol')).toBeLessThan(s.indexOf('Höre jetzt zu'));expect(s.indexOf('Höre jetzt zu')).toBeLessThan(s.indexOf('<strong>deine EIGENE Mindmap'));
 expect(section('mindmap','en')).toContain('your OWN mind map');
});
test('file journey preserves original, uses PNG and own account; only two views are claimed',()=>{
 for(const v of ['Galerie / Gallery','PNG','Mindmap-Dateien-1A.png','Keine alte Datei ersetzen','Hochladen','Ein kleines Vorschaubild allein reicht nicht','zwei Ansichten','anderer Computer wurde damit noch nicht getestet','keine neue Teams-Abgabe'])expect(html).toContain(v);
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
test('build is deterministic',()=>{const before=read(file);build();expect(read(file)).toBe(before);});
