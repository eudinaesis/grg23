import { test, expect } from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dir,'..'),dir=path.join(root,'1d-dgb');
const slug='edclub-compute-it-holiday-card';
const names=[slug+'.html',slug+'-OneNote.html',slug+'-OneNote-EN.html','holiday-card.html','holiday-card-OneNote.html','holiday-card-OneNote-EN.html'];
const read=n=>fs.readFileSync(path.join(dir,n),'utf8');
test('index keeps password managers as 9 and registers new lesson 10 once',()=>{
 const h=read('index.html');expect(h).toContain('9. Password managers');expect(h.match(new RegExp('href="'+slug+'.html"','g'))?.length).toBe(1);expect(h).toContain('10. EdClub typing practice');
});
test('EdClub account, language, course, beginner/placement and 20 minute instructions in each view',()=>{
 for(const name of names.slice(0,3)){const h=read(name);for(const s of ['https://grg23vbs-1.edclub.com/signup/NFXJQFF','https://grg23vbs-1.edclub.com/','Typing - German','Tippdschungel (DE)','01, Einführung','Einstufungstest','Passwörter','20','edclub-german','edclub-tippdschungel','edclub-test-or-start'])expect(h).toContain(s);expect(h).toMatch(/NICHT AUF DEINE FINGER SCHAUEN|DO NOT LOOK DOWN AT YOUR FINGERS/);expect(h).toMatch(/Kopfhörer|headphones/);expect(h).toMatch(/kein zweites Konto|Do not create a second account/);}
});
test('after practice choose game OR card with exact links from 1A',()=>{
 for(const name of names.slice(0,3)){const h=read(name);for(const url of ['https://compute-it.toxicode.fr/','https://little-dot.toxicode.fr/','https://silentteacher.toxicode.fr/'])expect(h).toContain(url);expect(h).toContain('holiday-card.html');expect(h).toMatch(/A ODER B|A OR B/);expect(h).toContain('Sketchbook');expect(h.indexOf('20')).toBeLessThan(h.indexOf('https://compute-it.toxicode.fr/'));}
});
test('holiday card adapts 1C workflow and class filename without stale date or lesson6',()=>{
 for(const name of names.slice(3)){const h=read(name);for(const s of ['Pixabay','CC0','New from Image','Export to Files','PNG','Outlook','Attach file','Gesendet','1d-weihnachtskarte-vorname.png'])expect(h).toContain(s);expect(h).not.toContain('22. Dez.');expect(h).not.toContain('1c-weihnachtskarte');expect(h).not.toContain('→ 1D → 6');expect(h).toMatch(/Nicht raten|Do not guess/);}
});
test('resources exist locally, copy links are absolute HTTPS, external tabs protected',()=>{
 for(const name of names){const h=read(name);for(const [,url] of h.matchAll(/(?:href|src)="([^"]+)"/g)){
 if(url.startsWith('https://pnorthup.me/grg23/'))expect(fs.existsSync(path.join(root,url.split('/grg23/')[1].split('#')[0]))).toBe(true);
 else if(!url.startsWith('https:'))expect(fs.existsSync(path.resolve(dir,url.split('#')[0]))).toBe(true);
 if(name.includes('OneNote'))expect(url.startsWith('https:')).toBe(true);
 }for(const [,a] of h.matchAll(/<a\b([^>]*)>/g))if(a.includes('target="_blank"'))expect(a).toContain('rel="noopener"');}
});
test('single-language companions match their main lesson content',()=>{
 const normalize=s=>s.replace(/<p>&nbsp;<\/p>/g,'').replace(/ style="font-family:[^"]*"/g,'').replaceAll('https://pnorthup.me/grg23/1d-dgb/','');
 for(const base of [slug,'holiday-card'])for(const [lang,suffix] of [['de',''],['en','-EN']]){
 const main=read(base+'.html').match(new RegExp('<section data-lang="'+lang+'">([\\s\\S]*?)</section>'))[1];const copy=read(base+'-OneNote'+suffix+'.html');expect(normalize(copy)).toContain(normalize(main));expect(copy).toContain('<html lang="'+lang+'"');expect(copy).not.toContain('<script');expect(copy).not.toContain('data-lang=');
 }
});
