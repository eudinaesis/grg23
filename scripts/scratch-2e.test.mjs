import {describe,test,expect} from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const base=path.join(root,'2e-dgb/scratch');
const slugs=['animation','story','counter','quiz','music','drawing','catch','debug'];
const pages=[path.join(base,'index.html'),...slugs.map(s=>path.join(base,s,'index.html')),path.join(root,'general/Scratch-Start.html')];
describe('2E Scratch alternatives',()=>{
 test('eight distinct routes, not numbered compulsory lessons',()=>{const h=fs.readFileSync(path.join(base,'index.html'),'utf8');for(const s of slugs)expect(h).toContain(`href="${s}/"`);expect(h).toContain('keine Pflichtliste');expect(h).toContain('not a compulsory sequence');expect(fs.readFileSync(path.join(root,'2e-dgb/index.html'),'utf8')).not.toContain('href="scratch/"');});
 for(const file of pages)test(path.relative(root,file)+' is bilingual, linked and private-key-free',()=>{
  const h=fs.readFileSync(file,'utf8');for(const lang of['de','en']){expect(h).toContain(`data-lang="${lang}"`);expect(h).toContain(`data-set-lang="${lang}"`);}
  expect(h).toContain('site-breadcrumb:start');expect(h).toContain('assets/breadcrumbs.css');expect(h).toContain('assets/scratch-lessons.css');
  expect(h).not.toMatch(/teacher-only|answerKey|debug-robot-fixed|drafts-original|PRIVATE repair/);
  for(const [,href] of h.matchAll(/href="([^"]+)"/g)){
   if(/^(https?:|mailto:|data:)/.test(href))continue;
   const [target,anchor]=href.split('#');let resolved=path.resolve(path.dirname(file),target||'.');
   if(!target)resolved=file;else if(fs.existsSync(resolved)&&fs.statSync(resolved).isDirectory())resolved=path.join(resolved,'index.html');
   expect(fs.existsSync(resolved)).toBe(true);
   if(anchor&&resolved.endsWith('.html'))expect(fs.readFileSync(resolved,'utf8')).toContain(`id="${anchor}"`);
  }
 });
 for(const slug of slugs)test(slug+' has usable task, testing, repair and evidence sections',()=>{const h=fs.readFileSync(path.join(base,slug,'index.html'),'utf8');expect(h).toContain('Dein Ziel');expect(h).toContain('Testen: Erwartung und Beobachtung');expect(h).toContain('Fehler finden und verbessern');expect(h).toContain('Speichern und nachweisen');expect(h).toContain('Abgeben');expect(h).toContain('Kurz erklären');expect((h.match(/<tbody>/g)||[]).length).toBe(2);expect((h.match(/<td>/g)||[]).length).toBeGreaterThanOrEqual(12);expect(h).toContain('CC BY-SA 4.0');});
 test('only intentional starters are public; fixed key absent',()=>{for(const n of['debug-robot.sb3','touch-catch.sb3'])expect(fs.readFileSync(path.join(base,'downloads',n)).subarray(0,2).toString()).toBe('PK');expect(fs.existsSync(path.join(base,'downloads/debug-robot-fixed.sb3'))).toBe(false);});
 test('catch is honestly two lessons and missing-keyboard controls are explicit',()=>{const h=fs.readFileSync(path.join(base,'catch/index.html'),'utf8');expect(h).toContain('2 × 50');expect(h).toContain('Stunde 1');expect(h).toContain('Stunde 2');expect(h).toContain('touch-catch.sb3');expect(h).toContain('Bildschirmknöpfe');});
});
