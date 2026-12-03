import { test, expect } from 'bun:test';
import fs from 'node:fs';import path from 'node:path';import { spawnSync } from 'node:child_process';
const root=path.resolve(import.meta.dir,'..');const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const page=read('1a-dgb/ipad-arbeit.html'),print=read('1a-dgb/ipad-arbeit-Anleitung.html'),worksheet=read('1a-dgb/ipad-arbeit-Arbeitsblatt.html');
const review='Wir wiederholen heute einiges aus der letzten Stunde.';
function run(cmd,args){const r=spawnSync(cmd,args,{cwd:root,encoding:'utf8'});expect(r.status).toBe(0);return r.stdout;}
test('1A adds a separate lesson 8, keeps lesson 7 and explicitly reviews the previous class',()=>{
 const index=read('1a-dgb/index.html');expect(index).toContain('href="EVA-iPad-Teams.html">7.');expect(index).toContain('href="ipad-arbeit.html">8.');
 expect(page).toContain('8. Arbeiten mit dem iPad');expect(print).toContain('8. Arbeiten mit dem iPad');
 for(const h of [page,print]){expect(h).toContain(review);expect(h.indexOf(review)).toBeLessThan(h.indexOf('1 · Unsere')>=0?h.indexOf('1 · Unsere'):h.indexOf('id="regeln"'));}
});
test('new instruction and answer pages remain German-only and use 1A filenames, class and assignment guidance',()=>{
 for(const h of [page,print,worksheet]){expect(h).toContain('1A');expect(h).not.toContain('data-lang="en"');expect(h).not.toContain('<script');expect(h).not.toContain('>1D');expect(h).not.toContain('>1C');}
 for(const h of [page,print]){
  for(const label of ['1a-dienstag-vorname-nachname','Mehr anzeigen','In Dateien sichern','Downloads','Dock','Markieren','Pencil','Abgeben','Abgegeben','die von der Lehrperson genannte Aufgabe'])expect(h).toContain(label);
  expect(h).not.toContain('1d-ipad');expect(h).not.toContain('1c-ipad');expect(h).not.toContain('iPad-Arbeit: PDF hier hochladen!');
 }
 expect(worksheet).toContain('Was passiert, wenn du dein iPad vergisst oder der Akku leer ist?');expect(worksheet).toContain('In welcher Position soll dein iPad beim Arbeiten sein?');
});
test('printed instructions stand alone with one-app workflow, readiness checkpoint and the same five real screenshots as 1D',()=>{
 expect(page).toContain('Alle Schüleranweisungen stehen auf eurem gedruckten Blatt.');
 expect((print.match(/<section class="sheet">/g)||[]).length).toBe(2);
 for(const h of [page,print]){
  expect(h).toContain('Warte leise');expect(h).toContain('Bildschirm zum Tisch');expect(h).toContain('Öffne dieselbe Datei erneut');
  expect(h).toContain('Die Bilder sind Beispiele.');expect(h).toContain('src="images/ipad-arbeit/arbeitsblatt-qr.png"');
  let previous=-1;for(const image of ['arbeitsblatt-teilen.jpg','arbeitsblatt-mehr-anzeigen.jpg','arbeitsblatt-downloads-speichern.jpg','dateien-dock.jpg','downloads-oeffnen.jpg']){
   const index=h.indexOf(`src="../1d-dgb/images/ipad-arbeit/${image}"`);expect(index).toBeGreaterThan(previous);previous=index;
  }
 }
 expect(print).toContain('nur eine App auf einmal');
 // The old EVA page is now deliberately linked only by the final continuation task.
 expect(print.slice(0,print.indexOf('id="eva-weiter"'))).not.toContain('EVA-iPad-Teams.html');
});
test('both new QR codes have correct 1A/German destinations and the three PDFs pages have the current labels',()=>{
 const qr='1a-dgb/images/ipad-arbeit/';
 expect(run('zbarimg',['--quiet',qr+'ipad-regeln-qr.png']).trim()).toBe('QR-Code:https://pnorthup.me/grg23/general/iPad-Regeln.html?lang=de');
 expect(run('zbarimg',['--quiet',qr+'arbeitsblatt-qr.png']).trim()).toBe('QR-Code:https://pnorthup.me/grg23/1a-dgb/ipad-arbeit-Arbeitsblatt.pdf');
 for(const [f,count]of [['ipad-arbeit-Anleitung.pdf',2],['ipad-arbeit-Arbeitsblatt.pdf',1]]){
  const file='1a-dgb/'+f;const info=run('pdfinfo',[file]);expect(info).toMatch(new RegExp(`^Pages:\\s+${count}$`,'m'));expect(info).toMatch(/^Page size:.*\(A4\)$/m);
  const text=run('pdftotext',[file,'-']).replace(/\s+/g,' ');expect(text).toContain('1A');expect(text).not.toContain('1D');expect(text).not.toContain('1C');
  if(count===2){expect(text).toContain(review);expect(text).toContain('die von der Lehrperson genannte Aufgabe');expect(text).toContain('Abgegeben');}
 }
});
test('Tuesday and Friday classroom filenames are explicit, lowercase and distinct',()=>{
 for(const h of [page,print,worksheet]){
  expect(h).toContain('1a-dienstag-vorname-nachname');expect(h).not.toContain('1a-ipad-');expect(h).not.toContain('1A-EVA-');
 }
 for(const h of [page,print]){
  expect(h).toContain('1a-eva-vorname-nachname.pdf');expect(h).toContain('PDF vom Dienstag');expect(h).toContain('EVA-PDF vom Freitag');
  expect(h).toContain('Keine neue leere PDF herunterladen');expect(h).toContain('überschreiben');
 }
});
test('both exported PDFs name the Tuesday file and the instructions name Friday EVA separately',()=>{
 for(const f of ['ipad-arbeit-Anleitung.pdf','ipad-arbeit-Arbeitsblatt.pdf']){
  const text=run('pdftotext',['1a-dgb/'+f,'-']).replace(/\s+/g,' ');
  expect(text).toContain('1a-dienstag-vorname-nachname');expect(text).not.toContain('1a-ipad-');expect(text).not.toContain('1A-EVA-');
  if(f.includes('Anleitung')){expect(text).toContain('1a-eva-vorname-nachname.pdf');expect(text).toContain('PDF vom Dienstag');expect(text).toContain('EVA-PDF vom Freitag');}
 }
});
test('all new page resources and ancestor links resolve locally',()=>{
 for(const f of ['1a-dgb/ipad-arbeit.html','1a-dgb/ipad-arbeit-Anleitung.html','1a-dgb/ipad-arbeit-Arbeitsblatt.html']){
  const h=read(f);expect(h).toContain('site-breadcrumb:start');expect(h).toContain('href="../index.html"');expect(h).toContain('href="index.html"');
  for(const m of h.matchAll(/(?:src|href)="([^"]+)"/g)){if(/^(https?:|#|data:|mailto:)/.test(m[1]))continue;expect(fs.existsSync(new URL(m[1],'file://'+path.join(root,f)).pathname)).toBe(true);}
 }
});
