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
  for(const phrase of ['allein oder mit Partner/in','auch wenn auf einer Tafel oder Lernkarte etwas anderes steht','wie vertraut ihr schon mit Scratch seid','anseht, überspringt oder schneller abspielt','TON AUS, bis Kopfhörer angeschlossen sind','allen späteren Aufgaben','SOUND OFF until headphones are connected','all later activities'])expect(lesson).toContain(phrase);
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
 test('four direct Tafel links, birthday first, free choice of 02–04 and learning-card navigation',()=>{
  const urls=[...lesson.matchAll(/href="(https:\/\/app\.fobizz\.com\/teaching_board\/public_screens\/[^\"]+)"/g)].map(x=>x[1]);
  expect(urls.length).toBe(4);
  for(const id of ['69ccd062-0b33-4a1a-b07e-75a2b115fd85','5f86ef2c-a38f-4073-98dc-313c36ef2910','b7328714-96b7-4e2c-9b1e-53d02e4ee7f6','3a4bac9d-cc35-42d5-9d9a-53e7c42460a8'])expect(urls.some(x=>x.includes(id))).toBe(true);
  for(const phrase of ['01 · Geburtstagskarte','02 · Unterwasserwelt','03 · Zauberwald','04 · Quiz','beliebigen der Aufgaben','02–04','Link unter dem QR-Code','Tippe unten auf <strong>2','Die 3 auf der Tafel ignorieren wir'])expect(lesson).toContain(phrase);
 });
 test('download, Safari confirmation, new filenames and main/Bonus routing replace course-specific assignments',()=>{
  for(const name of ['name-scratch-karte.sb3','name-scratch-wasserwelt.sb3','name-scratch-zauberwald.sb3','name-scratch-quiz.sb3'])expect(lesson).toContain(name);
  for(const phrase of ['Datei-Symbol / Datei-Menü → Auf deinem Computer speichern','Projekt.sb3','<strong>Laden</strong>','<strong>Umbenennen</strong>','erstes fertiges Projekt','Hauptaufgabe','zweites fertiges Projekt','mehr als zwei Projekte','alle weiteren ebenfalls in dieselbe Bonus-Aufgabe'])expect(lesson).toContain(phrase);
  expect(lesson).not.toContain('passenden, eigenen Teams-Aufgabe');
  expect(lesson).toContain('Katze, Ballon und Kuchen');expect(lesson).toContain('cat, balloon and cake');
  expect(lesson).toContain('auch die Bühne, falls sie Code hat');expect(lesson).toContain('the stage if it has code');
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
  for(const [id,image] of [['lernkarten','appcamp-click2-instructions.png'],['herunterladen','TurboWarp-save-file.png']]){
   const section=lesson.match(new RegExp(`<article class="tutorial-step" id="${id}">([\\s\\S]*?)<\\/article>`))?.[1];
   expect(section).toBeDefined();expect(section).toContain(`href="images/${image}"`);
   for(const lang of ['de','en'])expect([...section.matchAll(/<img\b[^>]*>/g)].some(([img])=>img.includes(`src="images/${image}"`)&&img.includes(`data-lang="${lang}"`)&&/alt="[^"]+"/.test(img))).toBe(true);
  }
  expect(lesson).not.toContain('Weitere Screenshots zum Wechsel');
 });
 test('all internal href/src references and anchors resolve',()=>{assertLocalLinks(page,lesson);assertLocalLinks(guide,saving);});
});
