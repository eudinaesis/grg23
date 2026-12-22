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
test('existing mindmap finish comes first, with optional export details and Files copy route',()=>{
 for(const l of ['de','en']){const c=content(l);
  expect(c).toContain(`sketchbook-dateien-onedrive.html#dateien-${l}`);
  expect(c.indexOf('id="fertig-')).toBeLessThan(c.indexOf('id="compute-'));
  for(const term of ['vorname-nachname-mindmap-dateien-1a.png','Auf meinem iPad','Bewegen → OneDrive → DGB → Kopieren','Teams','Abgegeben'])expect(c).toContain(term);
 }
 for(const term of ['Kein neues Blatt','PNG und beide Screenshots','vorhandenes Bild','Schon abgegeben? Weiter mit 2'])expect(content('de')).toContain(term);
 expect(content('en')).toContain('No new canvas');expect(content('en')).toContain('PNG and both screenshots');
});

test('local root and optional detailed-directions link stay explicit in both languages and copy views',()=>{
 for(const f of files){const c=read(f);expect(c).not.toContain('Auf meinem iPad → DGB');expect(c).toContain('OneDrive → DGB');}
 for(const term of ['Nur bei Bedarf: Genaue Schritte','Sonst nutze die Liste unten','Kein Unterordner','Künftig:','Original bleibt in Sketchbook'])expect(content('de')).toContain(term);
 for(const term of ['Only if needed: Detailed steps','use the list below','No subfolder','Future work:','Keep the original in Sketchbook'])expect(content('en')).toContain(term);
});

test('short Compute-it help retains code reading, touch swipes, direction words and repeats',()=>{
 for(const l of ['de','en'])expect(content(l)).toContain('https://compute-it.toxicode.fr/');
 for(const term of ['von oben nach unten','keinen Code schreiben','Wische in der Mitte','Ein Wischen = ein Schritt','Pfeiltasten','Wiederholung','Vollbild','right = rechts'])expect(content('de')).toContain(term);
 for(const term of ['from top to bottom','Swipe in that direction','One swipe = one step','arrow keys','repeat?'])expect(content('en')).toContain(term);
});

test('optional bonus precedes final screenshot; Compute-it evidence is kept before switching',()=>{
 for(const l of ['de','en']){const c=content(l);for(const term of ['https://little-dot.toxicode.fr/','https://silentteacher.toxicode.fr/','Little Dot Adventure','Silent Teacher','Fotos'])expect(c).toContain(term);
  expect(c.indexOf('id="compute-')).toBeLessThan(c.indexOf('id="bonus-'));
  expect(c.indexOf('id="bonus-')).toBeLessThan(c.indexOf('id="spielstand-'));
  expect(c.indexOf('id="spielstand-')).toBeLessThan(c.indexOf('id="teams-'));
 }
 for(const term of ['wähle ein Spiel','Erst Screenshot von Compute-it','nicht alle Level','aktuellen Aufgabe oder Levelübersicht','Befehlskarten','orangen Feld','passende Antwort'])expect(content('de')).toContain(term);
 expect(content('en')).toContain('choose one game');
});

test('short Teams steps retain checked uploads, actual hand-in and undo/re-submit safety',()=>{
 for(const l of ['de','en'])for(const term of ['Arbeit hinzufügen / Anfügen','Abgeben','Abgegeben','Fotos'])expect(content(l)).toContain(term);
 for(const term of ['Teams-Aufgabe, die ich nenne','Abgabe rückgängig machen','nochmals Abgeben','Alte Anhänge behalten','Gesperrt? Melde dich','Öffne die Anhänge zur Kontrolle'])expect(content('de')).toContain(term);
 for(const term of ['Undo turn in','Keep old attachments','Locked? Ask for help','Abgeben again'])expect(content('en')).toContain(term);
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
test('screenshot is due when finished or9:55, with an early visible stop banner and short text',()=>{
 for(const l of ['de','en']){const c=content(l);
  expect(c.indexOf('9:55')).toBeLessThan(c.indexOf('id="fertig-'));
  const words=c.replace(/<[^>]+>/g,' ').trim().split(/\s+/).length;expect(words).toBeLessThanOrEqual(425);
 }
 expect(content('de')).toContain('Wenn du fertig bist oder um 9:55 Uhr');expect(content('en')).toContain('When you finish or at 9:55');
 expect(content('de')).toContain('Spielen stoppen → Screenshot → Teams');
 for(const f of files)expect(read(f)).toContain('9:55');
});
test('regeneration of all three lesson11 outputs is deterministic',()=>{const before=files.map(read);build();expect(files.map(read)).toEqual(before);});
