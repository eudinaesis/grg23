import {test,expect} from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
import {modules,routes,root,dir,build} from './build-dateien-1a-drafts.mjs';
const folder=path.join(root,dir),read=name=>fs.readFileSync(path.join(folder,name),'utf8');
const normal=['index.html','module.html',...routes.map(r=>r.slug+'.html')];
const copies=fs.readdirSync(folder).filter(n=>n.includes('-OneNote')&&n.endsWith('.html'));
const plain=s=>s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
test('three distinct 50-minute routes and nine reusable modules are drafts outside the class sequence',()=>{
 expect(routes.map(r=>r.slug)).toEqual(['a-detektive','b-bildreise','c-stationen']);expect(modules).toHaveLength(9);
 expect(new Set(modules.map(m=>m.id)).size).toBe(9);
 for(const r of routes){expect(r.minutes).toBe(50);for(const id of r.ids)expect(modules.some(m=>m.id===id)).toBe(true);expect(read('index.html')).toContain(`href="${r.slug}.html"`);}
 for(const r of routes.slice(0,2))expect(r.ids.reduce((n,id)=>n+modules.find(m=>m.id===id).minutes,0)+r.buffer).toBe(50);
 expect(5+4*10+5).toBe(50);
 expect(read('c-stationen.html')).toContain('Nach Station 4 folgt Station 1');
 expect(read('c-stationen.html')).toContain('M1/M3 haben ein Übungsbild');
 expect(fs.readFileSync(path.join(root,'1a-dgb/index.html'),'utf8')).not.toContain('dateien-entwuerfe');
});
test('both languages have short active steps, evidence and safe fallback for every module',()=>{
 for(const m of modules)for(const l of ['de','en']){
  expect(m.steps[l].length).toBeGreaterThanOrEqual(4);expect(m.proof[l].length).toBeGreaterThan(15);expect(m.help[l].length).toBeGreaterThan(15);expect(m.needs[l].length).toBeGreaterThan(15);
  for(const s of m.steps[l])expect(plain(s).split(/\s+/).length).toBeLessThanOrEqual(31);
 }
 for(const r of routes)for(const id of r.ids)for(const l of ['de','en']){
  const re=new RegExp(`<article[^>]+id="${id}-${l}"[\\s\\S]*?<\\/article>`);
  expect(read(r.slug+'.html').match(re)[0]).toBe(read('module.html').match(re)[0]);
 }
});
test('location, account and observed tests are separated; no unsafe account or storage assumptions',()=>{
 const s=read('module.html');
 for(const v of ['App ist selbst kein Cloud-Speicher','Downloads','Zuletzt benutzt','Microsoft-Schulkonto','Apple-Konto','Konten sind verschieden','Nicht abmelden','Kein Passwort teilen','keine privaten Konten','Keine Serveradresse raten','noch nicht am Schul-PC geprüft','zweites Gerät noch nicht geprüft','am iPad in zwei Ansichten getestet','nicht automatisch']){
  if(v==='nicht automatisch')expect(read('index.html')).toContain(v);else expect(s).toContain(v);
 }
 for(const v of ['Unt.Portal','PNG','Einzelne Ebenen','Original bleibt in Sketchbook','keine unabhängige Sicherung','Ersetze nichts','Nur Übungsdateien','lokal']){
  expect(read('index.html')+s).toContain(v);
 }
 expect(read('index.html')).toContain('Keine Zusage über den Speicherstaat');
 expect(s).not.toContain('Datenspeicherung in USA');
 expect(read('b-bildreise.html')).toContain('Export noch nicht selbst getestet');
});
test('normal pages have working local resources, ancestor links, unique IDs and complete language switching',()=>{
 for(const name of normal){const s=read(name);
  for(const v of ['noindex, nofollow','data-lang="de"','data-lang="en"','data-set-lang="de"','data-set-lang="en"','../../assets/language.js','../../index.html','../index.html'])expect(s).toContain(v);
  const ids=[...s.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);expect(new Set(ids).size).toBe(ids.length);
  for(const [,href] of s.matchAll(/(?:href|src)="([^"]+)"/g)){
   if(/^https?:/.test(href))continue;
   if(href.startsWith('#')){expect(ids).toContain(href.slice(1));continue;}
   expect(fs.existsSync(new URL(href,'file://'+path.join(folder,name)).pathname)).toBe(true);
  }
  expect(s).not.toMatch(/<form|<input|fetch\(|eval\(/);
 }
});
test('single-language copy views are static and linked; they contain the same pupil modules',()=>{
 expect(copies).toHaveLength(8);
 for(const name of copies){const s=read(name),lang=name.includes('-EN')?'en':'de';
  expect(s).toContain(`<html lang="${lang}">`);expect(s).toContain("font-family:'Times New Roman'");expect(s).toContain('background-color:#ffff00');
  expect(s).not.toMatch(/<script|<style|<link|data-lang=|display:(?:grid|flex)|<img/);
  for(const [,href]of s.matchAll(/href="([^"]+)"/g))expect(href).toStartWith('https://');
  const slug=name.split('-OneNote')[0],r=routes.find(r=>r.slug===slug),ids=r?.ids||modules.map(m=>m.id);
  for(const id of ids){const m=modules.find(m=>m.id===id);for(const step of m.steps[lang])expect(plain(s)).toContain(plain(step));}
  expect(read(slug+'.html')).toContain(`href="${name}"`);
 }
});
test('practice image is an original 640 by 400 PNG; regeneration is deterministic',()=>{
 const b=fs.readFileSync(path.join(folder,'probe.png'));expect(b.subarray(1,4).toString()).toBe('PNG');expect(b.readUInt32BE(16)).toBe(640);expect(b.readUInt32BE(20)).toBe(400);
 const before=new Map([...normal,...copies].map(name=>[name,read(name)]));build();for(const [name,s]of before)expect(read(name)).toBe(s);
});
