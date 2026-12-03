import { test, expect } from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const root=path.resolve(import.meta.dir,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const page=read('1a-dgb/ipad-arbeit.html'),print=read('1a-dgb/ipad-arbeit-Anleitung.html');
const target='https://pnorthup.me/grg23/1a-dgb/EVA-iPad-Teams.html';
function run(cmd,args){const r=spawnSync(cmd,args,{cwd:root,encoding:'utf8'});expect(r.status).toBe(0);return r.stdout;}

test('1A resumes existing lesson-7 EVA work only after OneNote submission',()=>{
 for(const h of [page,print]){
  const start=h.indexOf('id="eva-weiter"');
  expect(start).toBeGreaterThan(h.indexOf('id="onenote"'));
  const task=h.slice(start);
  for(const text of ['Lektion 7',target,'bereits gespeicherte','1a-eva-vorname-nachname.pdf','unfertige','dieselbe Datei','Keine neue leere PDF herunterladen','überschreiben'])expect(task).toContain(text);
  expect(h).toContain('pnorthup.me/grg23 → 1A → 7');
  expect(h).toContain('PDF vom Dienstag');
  expect(h).toContain('OneNote-Bildschirmfoto');
  expect(h).toContain('EVA-PDF vom Freitag');
 }
 expect(print).toContain('Erst nach der bestätigten OneNote-Abgabe');
 expect(page.slice(page.indexOf('id="eva-weiter"'))).toContain('Prüfe den Status <strong>Abgegeben</strong>');
 expect(page).toContain('Datei nicht gefunden? Frage die Lehrperson, statt eine neue Kopie herunterzuladen.');
});

test('only 1A gets the final task; historical lesson-7 page remains unchanged',()=>{
 for(const cls of ['1c','1d'])for(const name of ['ipad-arbeit.html','ipad-arbeit-Anleitung.html'])expect(read(`${cls}-dgb/${name}`)).not.toContain('id="eva-weiter"');
 expect(read('1a-dgb/EVA-iPad-Teams.html')).toContain('1A-EVA-Vorname-Nachname.pdf');
 expect(page).not.toContain('data-lang="en"');
 expect(print).not.toContain('data-lang="en"');
});

test('1A PDF keeps two A4 sides, clickable lesson-7 link, all continuation text and safe footer clearance',()=>{
 const file='1a-dgb/ipad-arbeit-Anleitung.pdf';
 const info=run('pdfinfo',[file]);expect(info).toMatch(/^Pages:\s+2$/m);expect(info).toMatch(/^Page size:.*\(A4\)$/m);
 const back=run('pdftotext',['-f','2','-l','2',file,'-']).replace(/\s+/g,' ');
 for(const text of ['7 · OneNote','hänge dein Bildschirmfoto an','8 · EVA aus Lektion 7 weiterbearbeiten','bestätigten OneNote-Abgabe','1a-eva-vorname-nachname.pdf','Keine neue leere PDF herunterladen','überschreiben','Seite 2 / 2'])expect(back).toContain(text);
 expect(run('pdfinfo',['-url',file])).toContain(target);
 const xml=run('pdftotext',['-bbox',file,'-']);
 for(const pageXml of xml.matchAll(/<page[^>]*>([\s\S]*?)<\/page>/g)){
  const words=[...pageXml[1].matchAll(/<word xMin="([^"]+)" yMin="([^"]+)" xMax="([^"]+)" yMax="([^"]+)">([^<]+)<\/word>/g)];
  const footer=words.slice(-7),body=words.slice(0,-7);
  expect(footer.map(w=>w[5]).join(' ')).toMatch(/^1A · iPad-Anleitung Seite [12] \/ 2$/);
  const textBottom=Math.max(...body.map(w=>+w[4]));
  const footerTop=Math.min(...footer.map(w=>+w[2]));
  expect(footerTop-textBottom).toBeGreaterThan(14);
 }
});
