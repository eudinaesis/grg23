import {test,expect} from 'bun:test';import fs from 'node:fs';import path from 'node:path';import {spawnSync} from 'node:child_process';
const root=path.resolve(import.meta.dir,'..'),file='general/OneNote-Kursnotizbuch-iPad.html',h=fs.readFileSync(path.join(root,file),'utf8');
test('General guide states existing notebook/access prerequisites and is not class-specific',()=>{
 for(const t of ['bereits ein Kursnotizbuch eingerichtet','dein Schulkonto Zugriff','Diese Schritte erstellen kein neues Kursnotizbuch','same account','same school account'])expect(h).toContain(t);
 expect(h).not.toContain('DGB 1A');expect(h).not.toContain('Northup-Gruppe');
 expect(fs.readFileSync(path.join(root,'general/index.html'),'utf8')).toContain('href="OneNote-Kursnotizbuch-iPad.html"');
});
test('opening steps follow Teams class, Klassennotizbuch, Datei then actual screenshot Desktop command',()=>{
 let before=-1;for(const id of ['teams','datei','desktop-app','pruefen']){const i=h.indexOf(`id="${id}"`);expect(i).toBeGreaterThan(before);before=i;}
 for(const t of ['Teams / Kurse','Klassennotizbuch','Registerkarte <strong>Datei</strong>','In Desktop-App bearbeiten','In Desktop-App öffnen','OneNote-App auf dem iPad','Du brauchst dafür keinen Computer','nicht</strong> die iPad-App „Dateien“'])expect(h).toContain(t);
});
test('retry fully closes both apps, preserves work and returns through Teams without account/app deletion',()=>{
 const s=h.slice(h.indexOf('id="neustart"'),h.indexOf('id="zurueck-teams"'));
 for(const t of ['Lass sie zuerst synchronisieren','App-Umschalter','OneNote nach oben aus dem Bildschirm','Schließe so auch <strong>Teams</strong>','Teams erneut','wiederhole','Keine App löschen','kein privates Konto'])expect(s).toContain(t);
});
test('return-to-Teams warning quotes exact German UI and selects Hier fortfahren when already opened',()=>{
 const s=h.slice(h.indexOf('id="zurueck-teams"'));
 for(const t of ['Wird in OneNote für Desktop geöffnet','Sie können diese Registerkarte schließen oder die Bearbeitung hier fortsetzen. Wenn das Dokument nicht geöffnet wurde, versuchen Sie es noch mal.','Hier fortfahren','Versuchen Sie es noch einmal','Tippe in Teams auf „Hier fortfahren“','ganz normal','Wenn OneNote schon funktioniert'])expect(s).toContain(t);
 expect(s).toContain('05-hier-fortfahren.jpg');
});
test('guide is bilingual; English retains real German button labels and screenshots have translated alt text',()=>{
 for(const t of ['data-title-de=','data-title-en=','data-lang="de"','data-lang="en"','data-set-lang="de"','data-set-lang="en"','src="language.js"'])expect(h).toContain(t);
 for(const t of ['Open the <strong>Teams app','<strong>Datei</strong> (File)','In Desktop-App bearbeiten','tap Hier fortfahren'])expect(h).toContain(t);
 for(const img of h.matchAll(/<img\b[^>]*>/g)){for(const a of ['alt=','data-alt-de=','data-alt-en=','width=','height='])expect(img[0]).toContain(a);}
});
test('all five cropped images are local JPEGs without EXIF and sources/ancestors resolve',()=>{
 for(const n of ['01-klasse-teams','02-datei-registerkarte','03-desktop-app','04-teams-meldung','05-hier-fortfahren']){
  const p='general/images/onenote-ipad/'+n+'.jpg';const b=fs.readFileSync(path.join(root,p));expect(b[0]).toBe(255);expect(b[1]).toBe(216);expect(b.includes(Buffer.from('Exif\0\0'))).toBe(false);expect(h).toContain('images/onenote-ipad/'+n+'.jpg');
 }
 for(const m of h.matchAll(/(?:href|src)="([^"]+)"/g)){if(/^(http|#|data:)/.test(m[1]))continue;expect(fs.existsSync(new URL(m[1],'file://'+path.join(root,file)).pathname)).toBe(true);}
 expect(h).toContain('site-breadcrumb:start');expect(h).toContain('href="../index.html"');expect(h).toContain('href="index.html"');
});
test('lesson9 self QR precedes header and decodes to this exact public page, with local assets',()=>{
 const lesson=fs.readFileSync(path.join(root,'1a-dgb/ipad-arbeit-4dez.html'),'utf8');expect(lesson.indexOf('class="lesson-entry"')).toBeLessThan(lesson.indexOf('<header'));
 for(const name of ['seite-qr.png','seite-qr.svg'])expect(lesson).toContain('images/ipad-4dez/'+name);
 const result=spawnSync('zbarimg',['--quiet','1a-dgb/images/ipad-4dez/seite-qr.png'],{cwd:root,encoding:'utf8'});expect(result.status).toBe(0);expect(result.stdout.trim()).toBe('QR-Code:https://pnorthup.me/grg23/1a-dgb/ipad-arbeit-4dez.html');
});
test('lesson9 missing-notebook help opens German guide and keeps its one-page OneNote assignment',()=>{
 const lesson=fs.readFileSync(path.join(root,'1a-dgb/ipad-arbeit-4dez.html'),'utf8');const first=lesson.match(/<article[^>]+id="aufgabe1"[\s\S]*?<\/article>/)[0];
 expect(first).toContain('DGB-Notizbuch nicht siehst');expect(first).toContain('href="../general/OneNote-Kursnotizbuch-iPad.html?lang=de"');expect(first).toContain('folge dieser Anleitung');expect(first).toContain('Kehre danach hierher zurück');expect(first).toContain('(4. Dez) iPad-Arbeit (NOR)');
});
