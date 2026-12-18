import {describe,test,expect} from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const page=path.join(root,'3b-dgb/Einstieg-in-Scratch.html');
const guide=path.join(root,'general/TurboWarp-Speichern.html');
const read=file=>fs.readFileSync(file,'utf8');
const lesson=read(page), saving=read(guide);
function assertLocalLinks(file,html){
 for(const [,raw] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  if(/^(?:https?:|mailto:|data:|javascript:|#)/i.test(raw))continue;
  const url=new URL(raw,'https://local.invalid'+pathToUrl(file));
  let target=path.resolve(path.dirname(file),decodeURIComponent(url.pathname.slice(pathToUrl(file).startsWith('/')?1:0)));
  // Resolve relative URLs against the source file directory, independent of URL normalization.
  target=path.resolve(path.dirname(file),decodeURIComponent(raw.split(/[?#]/)[0]||'.'));
  if(fs.existsSync(target)&&fs.statSync(target).isDirectory())target=path.join(target,'index.html');
  expect(fs.existsSync(target),`${path.relative(root,file)}: missing ${raw}`).toBe(true);
  if(url.hash&&target.endsWith('.html'))expect(read(target),`${raw} anchor`).toContain(`id="${decodeURIComponent(url.hash.slice(1))}"`);
 }
}
function pathToUrl(file){return '/'+path.relative(root,file).split(path.sep).join('/');}
describe('3B TurboWarp Scratch entry guide',()=>{
 test('3B modules are numbered chronologically in both languages, Scratch latest',()=>{
  const index=read(path.join(root,'3b-dgb/index.html'));
  const list=index.match(/<ul class="lesson-list">([\s\S]*?)<\/ul>/)?.[1];
  expect(list).toBeDefined();
  const links=[...list.matchAll(/<a href="([^"]+)">([\s\S]*?)<\/a>/g)];
  expect(links.map(m=>m[1])).toEqual(['faktencheck-mit-ki/','Biber-und-PowerPoint.html','faktencheck-mit-ki/stunde-2/','Einstieg-in-Scratch.html']);
  links.forEach(([,href,body],i)=>{for(const lang of ['de','en'])expect(body).toContain(`<span data-lang="${lang}">${i+1}. `);});
  expect(list).not.toContain('Heute:');expect(index).toContain('<h2 data-lang="de">Module</h2>');
 });
 test('teacher chooses working arrangements and intro viewing; later videos optional, headphones before sound',()=>{
  for(const phrase of ['allein oder mit Partner/in','auch wenn auf einer Lernkarte etwas anderes steht','wie vertraut ihr schon mit Scratch seid','anseht, überspringt oder schneller abspielt','TON AUS, bis Kopfhörer angeschlossen sind','allen späteren Aufgaben','SOUND OFF until headphones are connected','all later activities'])expect(lesson).toContain(phrase);
  expect(lesson).not.toContain('Programmiere allein,');
 });
 test('first DO NOW installs TurboWarp as an iPad Home Screen web app',()=>{
  expect(lesson.match(/<article class="tutorial-step" id="([^"]+)"/)?.[1]).toBe('do-now');
  for(const phrase of ['Teilen','Mehr anzeigen','Zum Home-Bildschirm','Nenne die Webapp einfach <strong>TurboWarp','Hinzufügen','images/turbowarp-add-to-home.png'])expect(lesson).toContain(phrase);
  expect(lesson.indexOf('Heute verwenden wir TurboWarp statt Scratch')).toBeLessThan(lesson.indexOf('id="do-now"'));
 });
 test('bilingual page and generated breadcrumb ancestry',()=>{
  expect(lesson).toContain('site-breadcrumb:start');expect(lesson).toContain('site-breadcrumb:end');
  expect(lesson).toContain('assets/breadcrumbs.css');
  expect(lesson).toContain('href="../index.html">GRG 23');expect(lesson).toContain('href="index.html">3B · DGB');
  for(const lang of ['de','en']){expect(lesson).toContain(`data-lang="${lang}"`);expect(lesson).toContain(`data-set-lang="${lang}"`);}
  expect(lesson).toContain('Einstieg in Scratch mit TurboWarp');expect(lesson).toContain('Getting started with Scratch in TurboWarp');
 });
 test('3B uses TurboWarp, not Moodle or Scratch-account sign-in',()=>{
  expect(lesson).toContain('https://turbowarp.org/editor');expect(lesson).not.toMatch(/scratch\.mit\.edu|Moodle|DigBi-Anmeldung|Meine Kurse/i);
  expect(lesson).not.toMatch(/\b2E\b|2e-dgb/i);expect(lesson).toContain('Ein Scratch-Konto ist nicht nötig');
 });
 test('direct PDFs and videos replace boards; dated continuation update',()=>{
  expect(lesson).not.toMatch(/app\.fobizz\.com|Tafel öffnen|appcamp-click2-instructions/);
  for(const name of ['Geburtstagskarte','Geburtstagskarte-Einfache-Sprache','Unterwasserwelt','Unterwasserwelt-Einfache-Sprache','Zauberwald','Quiz'])expect(lesson).toContain(`materials/scratch/${name}.pdf`);
  for(const id of ['310932395','310736696','310583667'])expect(lesson).toContain(`https://player.vimeo.com/video/${id}/`);
  for(const text of ['(9./16. Dez)','Update: 16. Dez','Schon mehrere Projekte fertig?','03 · Zauberwald oder 04 · Quiz'])expect(lesson).toContain(text);
  expect(lesson).not.toContain('id="code-bilder"');expect(lesson).toContain('Screenshots sind nicht nötig');expect(lesson).toContain('keine Bilder oder Screenshots');
 });
 test('download, Safari confirmation, new filenames and main/Bonus routing replace course-specific assignments',()=>{
  for(const name of ['name-scratch-karte.sb3','name-scratch-wasserwelt.sb3','name-scratch-zauberwald.sb3','name-scratch-quiz.sb3'])expect(lesson).toContain(name);
  for(const phrase of ['Datei-Symbol / Datei-Menü → Auf deinem Computer speichern','Projekt.sb3','<strong>Laden</strong>','<strong>Umbenennen</strong>','erstes fertiges Projekt','Hauptaufgabe','zweites fertiges Projekt','mehr als zwei Projekte','alle weiteren ebenfalls in dieselbe Bonus-Aufgabe'])expect(lesson).toContain(phrase);
  expect(lesson).not.toContain('passenden, eigenen Teams-Aufgabe');
  expect(lesson).toContain('vollständige .sb3-Projektdatei prüfen');
  expect(lesson).toContain('Abgeben');expect(lesson).toContain('Abgegeben');
 });
 test('recovery guidance, localized image references and local-backup warning',()=>{
  for(const phrase of ['Datei → Wiederherstellpunkte','jede Minute']){expect(lesson).toContain(phrase);expect(saving).toContain(phrase);}
  for(const img of ['wiederherstellpunkte.png','jede-minute.png']){
   expect(lesson).toContain(`../general/images/turbowarp/${img}`);
   expect(saving).toContain(`images/turbowarp/${img}`);
   for(const html of [lesson,saving])for(const lang of ['de','en'])expect([...html.matchAll(/<img\b[^>]*>/g)].some(([img])=>img.includes(`data-lang=\"${lang}\"`)&&/\balt=\"[^\"]+\"/.test(img))).toBe(true);
  }
  expect(lesson).toMatch(/nur in diesem Browser auf diesem Gerät/);expect(lesson).toMatch(/keine manuelle \.sb3-Sicherung/);
  expect(lesson).toMatch(/not a manual \.sb3 backup|not a cloud backup/i);
  expect(saving).toMatch(/lokal im Browser/);expect(saving).toMatch(/not a cloud backup/i);
 });
 test('new navigation and download screenshots are in the matching steps with bilingual descriptions',()=>{
  for(const [id,image] of [['herunterladen','TurboWarp-save-file.png']]){
   const section=lesson.match(new RegExp(`<article class="tutorial-step" id="${id}">([\\s\\S]*?)<\\/article>`))?.[1];
   expect(section).toBeDefined();expect(section).toContain(`href="images/${image}"`);
   for(const lang of ['de','en'])expect([...section.matchAll(/<img\b[^>]*>/g)].some(([img])=>img.includes(`src="images/${image}"`)&&img.includes(`data-lang="${lang}"`)&&/alt="[^"]+"/.test(img))).toBe(true);
  }
  expect(lesson).not.toContain('Weitere Screenshots zum Wechsel');
 });
 test('optional practice has its own 3B page, no survey references, and matching copy links',()=>{
  expect(lesson).toContain('href="Scratch-Lernkarten.html"');
  const bonus=lesson.match(/<aside class="note important" id="bonus-lernkarte">([\s\S]*?)<\/aside>/)?.[1];
  expect(bonus).toContain('Neun Mini-Lernkarten');
  expect(bonus).toContain('Keine Eingabe und keine zusätzliche Abgabe nötig');
  expect(bonus).not.toMatch(/Umfrage|survey|2e-dgb|30 Sekunden|Wenn die gemeinsame Erklärung beginnt/i);
  for(const [tag] of bonus.matchAll(/<a\b[^>]+>/g)){expect(tag).toContain('target="_blank"');expect(tag).toContain('rel="noopener noreferrer"');}
  expect(lesson.indexOf('id="bonus-lernkarte"')).toBeLessThan(lesson.indexOf('Für die gemeinsame Besprechung nach dem DO NOW'));
  for(const suffix of ['', '-EN'])expect(read(path.join(root,`3b-dgb/Einstieg-in-Scratch-OneNote${suffix}.html`))).toContain('href="https://pnorthup.me/grg23/3b-dgb/Scratch-Lernkarten.html"');
 });
 test('all internal href/src references and anchors resolve',()=>{assertLocalLinks(page,lesson);assertLocalLinks(guide,saving);});
});
