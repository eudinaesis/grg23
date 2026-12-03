import { test, expect } from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const root=path.resolve(import.meta.dir,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
function run(cmd,args){const r=spawnSync(cmd,args,{cwd:root,encoding:'utf8'});expect(r.status).toBe(0);return r.stdout;}
for(const cls of ['1a','1c','1d']){
 const web=read(`${cls}-dgb/ipad-arbeit.html`);
 const print=read(`${cls}-dgb/ipad-arbeit-Anleitung.html`);
 test(`${cls}: temporary one-app stage, not a permanent ban`,()=>{
  for(const s of [web,print]){
   expect(s).not.toContain('Öffne nie zwei Apps nebeneinander');
   expect(s).not.toContain('Never open two apps side by side');
   expect(s).toContain('später');
  }
  expect(web).toContain('Öffne noch keine zwei Apps nebeneinander. Das lernen wir später.');
  if(cls!=='1a')expect(web).toContain('Do not open two apps side by side yet. We will learn that later.');
 });
 test(`${cls}: next OneNote task opens non-DGB notebook and hands in screenshot`,()=>{
  for(const s of [web,print]){
   expect(s).toContain('id="onenote"');
   const task=s.slice(s.indexOf('id="onenote"'));
   expect(task).toContain('src="../general/images/ipad-symbols/onenote-app.png"');
   for(const text of ['OneNote-App','vorname.nachname@grg23vbs.ac.at','Windows-Passwort','eigenes Schulkonto','anderes Fach als DGB','Abschnitt und eine Seite','Weitere Notizbücher','Namen des Kursnotizbuchs','obere Taste und eine Lautstärketaste','Fotos','Dateien','OneNote-Aufgabe, die die Lehrperson nennt','nicht die bereits abgegebene PDF-Aufgabe','hänge dein Bildschirmfoto an','Abgeben','Abgegeben','Dein Passwort bleibt geheim.'])expect(task).toContain(text);
   const end=s.indexOf('id="onenote"');
   expect(end).toBeGreaterThan(s.indexOf('6 · In Teams')>=0?s.indexOf('6 · In Teams'):s.indexOf('id="abgeben"'));
  }
  if(cls==='1a')expect(web).not.toContain('data-lang="en"');
  else for(const label of ['subject other than DGB','Notebooks (Notizbücher)','Photos (Fotos)','Files (Dateien)','Turn in (Abgeben)','Turned in (Abgegeben)'])expect(web.slice(web.indexOf('id="onenote"'))).toContain(label);
 });
 test(`${cls}: two A4 sides with all OneNote text and both footers actually in PDF`,()=>{
  const pdf=`${cls}-dgb/ipad-arbeit-Anleitung.pdf`;
  const info=run('pdfinfo',[pdf]);expect(info).toMatch(/^Pages:\s+2$/m);expect(info).toMatch(/^Page size:.*\(A4\)$/m);
  const front=run('pdftotext',['-f','1','-l','1',pdf,'-']).replace(/\s+/g,' ');
  const back=run('pdftotext',['-f','2','-l','2',pdf,'-']).replace(/\s+/g,' ');
  expect(front).toContain(cls==='1a'?'1a-dienstag-vorname-nachname':`${cls}-ipad-vorname-nachname`);expect(front).toContain('Seite 1 / 2');
  for(const text of ['7 · OneNote','OneNote-App','anderes Fach als DGB','hänge dein Bildschirmfoto an','Dein Passwort bleibt geheim.','Seite 2 / 2'])expect(back).toContain(text);
  expect(front+back).not.toContain('Öffne nie zwei Apps nebeneinander');
 });
}
test('original OneNote icon is a PNG and shared later multitasking lesson still teaches side by side',()=>{
 const icon=fs.readFileSync(path.join(root,'general/images/ipad-symbols/onenote-app.png'));
 expect(icon.subarray(1,4).toString()).toBe('PNG');
 expect(read('general/iPad-Multitasking.html')).toContain('Put OneNote and Safari side by side');
});
