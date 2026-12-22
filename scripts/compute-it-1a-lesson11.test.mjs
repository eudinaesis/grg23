import {test,expect} from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
import {root,slug,title,build,content} from './build-compute-it-1a-lesson11.mjs';
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const files=['1a-dgb/'+slug+'.html','1a-dgb/'+slug+'-OneNote.html','1a-dgb/'+slug+'-OneNote-EN.html'];
const html=read(files[0]);
test('lesson11 is registered after10, dated22December and bilingual',()=>{
 const index=read('1a-dgb/index.html');expect(title).toStartWith('11. (NORTHUP GROUP)');expect(title).toContain('22. Dezember');
 expect(index).toContain(`href="${slug}.html"`);expect(index.indexOf(slug)).toBeGreaterThan(index.indexOf('sketchbook-dateien-onedrive.html'));
 for(const l of ['de','en']){expect(html).toContain(`data-lang="${l}"`);expect(html).toContain(`href="#compute-${l}"`);}
});
test('existing mindmap finish comes first at export anchor, not a fresh DoNow or canvas',()=>{
 for(const l of ['de','en']){
  const s=content(l);expect(s).toContain(`sketchbook-dateien-onedrive.html#dateien-${l}`);
  expect(s.indexOf('id="fertig-')).toBeLessThan(s.indexOf('id="compute-'));
  for(const term of ['vorname-nachname-mindmap-dateien-1a.png','Auf meinem iPad','Teams','Abgegeben'])expect(s).toContain(term);
 }
 for(const term of ['Kein neues Blatt','zwei Speicherort-Screenshots','echte PNG und beide Screenshots','vorhandenen Mindmap','vorhandenen'])expect(content('de')).toContain(term);
 expect(content('de')).toContain('Browser-Bonus');expect(content('de')).toContain('freiwillig');
 expect(content('en')).toContain('No new canvas');expect(content('en')).toContain('actual PNG and both screenshots');
});
test('local root and optional detailed-directions link are explicit in both languages and copy views',()=>{
 for(const f of files){const s=read(f);expect(s).not.toContain('Auf meinem iPad → DGB');expect(s).toContain('OneDrive → DGB');}
 for(const term of ['Nur bei Bedarf: Ausführliche Anleitung','Die Übersicht steht auch unten','Klicke nur für ausführliche Schritte','nicht in einem Unterordner','Künftig speicherst du deine Dateien in OneDrive → DGB','DGB-Ordner in OneDrive'])expect(content('de')).toContain(term);
 for(const term of ['Only if you need detailed steps','overview is also listed below','not inside a subfolder','For future work','DGB folder in OneDrive'])expect(content('en')).toContain(term);
});
test('Compute-it help covers reading commands and real touch swipes, not writing newcode or assumed on-screen arrows',()=>{
 for(const l of ['de','en'])expect(content(l)).toContain('https://compute-it.toxicode.fr/');
 for(const term of ['von oben nach unten','keinen eigenen Code schreiben','Wische mit dem Finger','Ein Wischen ist ein Schritt','Pfeiltasten','Wiederholungen','Vollbild'])expect(content('de')).toContain(term);
 for(const term of ['swipe your finger','One swipe is one step','arrow keys','do not need to write your own code'])expect(content('en')).toContain(term);
});
test('both extra games are optional and screenshots show actual progress before switching',()=>{
 for(const l of ['de','en']){
  const s=content(l);for(const term of ['https://little-dot.toxicode.fr/','https://silentteacher.toxicode.fr/','Little Dot Adventure','Silent Teacher','Fotos'])expect(s).toContain(term);
  expect(s.indexOf('id="spielstand-')).toBeLessThan(s.indexOf('id="bonus-'));
 }
 for(const term of ['nicht beide','nicht alle Level','bevor du das Spiel wechselst','aktuelle Aufgabe oder die Levelübersicht','Befehlskarten','orange Feld','passende Antwort'])expect(content('de')).toContain(term);
 expect(content('en')).toContain('not have to play both');
});
test('Teams submission retains attachments and always resubmits after undo, with locked fallback',()=>{
 for(const l of ['de','en']){const s=content(l);for(const term of ['Arbeit hinzufügen / Anfügen','Undo turn in','Abgeben','Abgegeben','Fotos'])expect(s).toContain(term);}
 for(const term of ['Aufgabe, die ich für diese Stunde nenne','Behalte alle bisherigen Anhänge','erneut abgeben','Aufgabe gesperrt','Keine alten Anhänge löschen','keine Abgabe'])expect(content('de')).toContain(term);
 expect(content('en')).toContain('Keep all previous attachments');expect(content('en')).toContain('Assignment locked');
});
test('resources and anchors resolve; copy views are static single-language content matches',()=>{
 for(const file of files){const s=read(file),ids=[...s.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);expect(ids.length).toBe(new Set(ids).size);
  for(const [,v]of s.matchAll(/(?:href|src)="([^"]+)"/g)){
   if(v.startsWith('#')){expect(ids).toContain(v.slice(1));continue;}
   if(/^https?:/.test(v)&&!v.startsWith('https://pnorthup.me/grg23/'))continue;
   const u=v.startsWith('https://pnorthup.me/grg23/')?new URL('file://'+root+'/'+v.replace('https://pnorthup.me/grg23/','')):new URL(v,'file://'+path.join(root,file));
   expect(fs.existsSync(u.pathname)).toBe(true);if(u.hash)expect(fs.readFileSync(u.pathname,'utf8')).toContain(`id="${u.hash.slice(1)}"`);
  }
  if(file.includes('OneNote')){
   expect(s).not.toMatch(/<script|<style|<link|data-lang=/);expect(s).toContain('Times New Roman');expect(s).toContain('background-color:#ffff00');
   const l=file.includes('-EN')?'en':'de';expect(s).toContain(`<html lang="${l}"`);
   for(const id of ['fertig','compute','spielstand','bonus','teams'])expect(s).toContain(`id="${id}-${l}"`);
   expect(s).not.toContain(`id="compute-${l==='de'?'en':'de'}"`);
  }
 }
});
test('regeneration of all three lesson11 outputs is deterministic',()=>{const before=files.map(read);build();expect(files.map(read)).toEqual(before);});
