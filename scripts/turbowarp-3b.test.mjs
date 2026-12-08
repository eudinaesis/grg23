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
 test('teacher checks Scratch familiarity before choosing shared or individual video viewing',()=>{
  for(const phrase of ['wie vertraut ihr schon mit Scratch seid','alle gemeinsam anschauen oder ob ihr es euch selbstständig anseht','check how familiar you are with Scratch','watch the introduction video together or whether you should watch it on your own'])expect(lesson).toContain(phrase);
  expect(lesson).not.toContain('Wir sehen uns das gemeinsame Einführungsvideo an.');
  expect(lesson).toContain('while we watch together and while programming');
 });
 test('bilingual page and generated breadcrumb ancestry',()=>{
  expect(lesson).toContain('site-breadcrumb:start');expect(lesson).toContain('site-breadcrumb:end');
  expect(lesson).toContain('assets/breadcrumbs.css');
  expect(lesson).toContain('href="../index.html">GRG 23');expect(lesson).toContain('href="index.html">3B · DGB');
  for(const lang of ['de','en']){expect(lesson).toContain(`data-lang="${lang}"`);expect(lesson).toContain(`data-set-lang="${lang}"`);}
  expect(lesson).toContain('Einstieg in Scratch mit TurboWarp');expect(lesson).toContain('Getting started with Scratch in TurboWarp');
 });
 test('explicit TurboWarp editor; individual 3B instructions, no 2E labels',()=>{
  expect(lesson).toContain('https://turbowarp.org/editor');expect(lesson).not.toMatch(/scratch\.mit\.edu/i);
  expect(lesson).not.toMatch(/\b2E\b|2e-dgb/i);expect(lesson).not.toMatch(/zu zweit|with a partner/i);
  expect(lesson).toContain('allein');expect(lesson).toContain('individually');
  expect(lesson).toContain('vorname.sb3');expect(lesson).not.toContain('vorname1');expect(lesson).not.toContain('vorname2');
 });
 test('four DigBi courses in order and experienced learners may skip without new permission',()=>{
  const labels=['1 - Animierte Karte','2 - Unterwasserwelt','3 - Zauberwald','4 - Quiz'];
  let prev=-1;for(const label of labels){const i=lesson.indexOf(label);expect(i).toBeGreaterThan(prev);prev=i;}
  for(const phrase of ['Beginne mit 1','an 2, 3 und 4','may skip earlier courses'])expect(lesson).toContain(phrase);
  expect(lesson).not.toMatch(/permission|Erlaubnis|Genehmigung/i);
 });
 test('own project filenames, course-specific Teams submissions, evidence and status',()=>{
  for(const name of ['scratch-kuchen-vorname.sb3','scratch-unterwasserwelt-vorname.sb3','scratch-zauberwald-vorname.sb3','scratch-quiz-vorname.sb3'])expect(lesson).toContain(name);
  expect(lesson).toContain('passenden, eigenen Teams-Aufgabe');expect(lesson).toContain('matching Teams assignment');expect(lesson).toContain('nicht alle vier Projekte in eine Abgabe');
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
 test('all internal href/src references and anchors resolve',()=>{assertLocalLinks(page,lesson);assertLocalLinks(guide,saving);});
});
