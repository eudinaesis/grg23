import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dir=path.join(root,'5d-gpb/rom-macht');
const pages=['index.html','republik.html','augustus.html','impulse.html'];
const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const data=JSON.parse(read('content.json'));
test('only student-safe files are included; no keys, plans, uploads or archives',()=>{
 assert.deepEqual(fs.readdirSync(dir).sort(),['content.json','index.html','republik.html','augustus.html','impulse.html','rome.css','slides.js','republik-arbeitsblatt.pdf','augustus-arbeitsblatt.pdf'].sort());
 const text=fs.readdirSync(dir).filter(f=>!f.endsWith('.pdf')).map(read).join('\n');
 for(const s of ['TEACHER ONLY','Activity 6 sample','5 formative points','4 points, formative','05-Complete','Teacher answers:','Teacher keys:','/workspace/','.piclaw','zeitbilder-5-6-compact-rome.pdf'])assert.ok(!text.includes(s),s);
 assert.ok(!/\b[REH]\d+(?:-alt)?\b/.test(text),'No R/E/H task codes');
 assert.ok(!/\b(?:Question|Frage)\s*\d/.test(text),'Questions are unnumbered');
});
test('all public strings are bilingual; all seven activities per unit are present',()=>{
 let count=0;function walk(x){if(Array.isArray(x))x.forEach(walk);else if(x&&typeof x==='object'){if('en'in x){assert.equal(typeof x.de,'string');assert.ok(x.de.length&&x.en.length);count++;}else Object.values(x).forEach(walk);}}walk(data);assert.ok(count>175);
 for(const lesson of data.lessons)for(let i=1;i<=7;i++)assert.ok(lesson.pages.flat().some(b=>b.kind==='h'&&b.text.en.startsWith('Activity '+i+' ·')));
 for(const p of pages){assert.match(read(p),/data-set-lang="de"/);assert.match(read(p),/data-set-lang="en"/);}
});
test('review table has current Athens wording, a thin yes/no column and blank cells',()=>{
 const t=data.lessons[0].pages[0].find(b=>b.kind==='table');
 assert.equal(t.rows[2][0].en,'Athens (general or office-holder or influential speaker)');
 assert.equal(t.rows[2][0].de,'Athen (Feldherr, Amtsträger oder einflussreicher Redner)');
 assert.ok(t.widths[1]<t.widths[2]/4);assert.equal(t.rows.length,4);
 for(const row of t.rows)for(const c of row.slice(1))assert.deepEqual(c,{blank:1.1});
 assert.equal(t.headers[2].en,'How? (blank if “no”)');
});
test('Republic Activity 5 has explicit paired steps, a worked example and individual output in both languages',()=>{
 const blocks=data.lessons.find(l=>l.id==='republik').pages.flat();
 const start=blocks.findIndex(b=>b.kind==='h'&&b.text.en.startsWith('Activity 5 ·'));
 const end=blocks.findIndex((b,i)=>i>start&&b.kind==='h');
 const activity=blocks.slice(start,end);
 assert.equal(activity.filter(b=>b.kind==='list').length,2);
 const facts=activity.filter(b=>b.kind==='list')[0].items;
 assert.equal(facts.length,5,'Exactly five selectable developments');
 for(const lang of ['en','de']){
  facts.forEach((f,i)=>assert.ok(f[lang].startsWith('**'+String.fromCharCode(65+i)+' · '),'Each development has its own label'));
  assert.ok(!facts[2][lang].includes(lang==='en'?'personal following':'Anhängerschaft'),'C does not bundle in D');
  assert.ok(facts[3][lang].includes(lang==='en'?'political influence':'politischen Einfluss'),'D is a standalone development');
  assert.ok(facts[4][lang].includes('104–100'),'E gives the dated consecutive-consulship example');
  assert.ok(facts[4][lang].includes(lang==='en'?'five consecutive one-year consulships':'fünf einjährige Konsulate hintereinander'),'E is about repeated annual consulships, not a longer single term');
 }
 assert.equal(activity.filter(b=>b.kind==='list')[1].items.length,3);
 assert.deepEqual(activity.at(-1),{kind:'box',h:2});
 for(const [lang,terms] of Object.entries({en:['Key question:','Choose exactly two of A, B, C, D and E','another one-year consulship, not one indefinitely extended term','Each labelled bullet is one development','context, not another choice','because','Worked example — C + D','each write 2–3 sentences','do not copy the example','no single factor made collapse inevitable','a formal rule did not have to disappear'],de:['Leitfrage:','Wählt genau zwei aus A, B, C, D und E','ein weiteres einjähriges Konsulat, nicht eine einzige unbegrenzt verlängerte Amtszeit','ist eine Entwicklung','keine weitere Auswahlmöglichkeit','weil','Beispiel — C + D','schreibt jede und jeder 2–3 Sätze','schreibt das Beispiel nicht ab','kein einzelner Faktor machte den Zusammenbruch unausweichlich','Eine formale Regel musste nicht verschwinden']})){
  const text=activity.map(b=>b.text?.[lang]??b.items?.map(x=>x[lang]).join(' ')??'').join(' ');
  for(const term of terms)assert.ok(text.includes(term),lang+': '+term);
  const html=read('republik.html');const section=html.split(`id="activity-5-${lang}"`)[1].split(`id="activity-6-${lang}"`)[0];
  assert.ok(section.includes(lang==='en'?'Worked example — C + D':'Beispiel — C + D'));
  assert.ok(section.includes('<ul>')&&section.includes('<strong>'));
 }
});
test('full breadcrumbs, class index link and every local resource/fragment resolve',()=>{
 assert.match(fs.readFileSync(path.join(root,'5d-gpb/index.html'),'utf8'),/href="rom-macht\/index.html"/);
 for(const f of pages){const html=read(f);const nav=html.match(/<!-- site-breadcrumb:start -->([\s\S]*?)<!-- site-breadcrumb:end -->/)[1];assert.ok(nav.includes('href="../../index.html"'));assert.ok(nav.includes('href="../index.html"'));if(f!=='index.html')assert.ok(nav.includes('href="index.html"'));
  for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){const u=m[1];if(/^(?:https?:|mailto:|data:)/.test(u))continue;const[file,hash]=u.split('#');const target=file?path.resolve(dir,file):path.join(dir,f);assert.ok(fs.existsSync(target),f+' → '+u);if(hash)assert.ok(fs.readFileSync(target,'utf8').includes('id="'+hash+'"'),u);}
 }
});
test('downloadable handouts are two A4 pages, friendly-labelled and student-only',()=>{
 for(const f of ['republik-arbeitsblatt.pdf','augustus-arbeitsblatt.pdf']){const pdf=path.join(dir,f),info=execFileSync('pdfinfo',[pdf],{encoding:'utf8'}),text=execFileSync('pdftotext',[pdf,'-'],{encoding:'utf8'});assert.match(info,/Pages:\s+2/);assert.match(info,/595.276 x 841.89/);assert.ok(text.includes('Activity 1'));assert.ok(text.includes('Activity 7'));assert.ok(!/\b[REH]\d+\b/.test(text));assert.ok(!text.includes('Activity 6 sample'));}
});
test('six student prompts have no-JS fallback, print support and no answer persistence',()=>{
 assert.equal(data.slides.length,6);assert.equal((read('impulse.html').match(/data-slide aria-label/g)||[]).length,6);assert.ok(!read('impulse.html').includes('data-slide hidden'));
 assert.match(read('rome.css'),/\.slide\[hidden\],\.slide\{display:block!important/);
 for(const term of ['localStorage','sessionStorage','fetch(','XMLHttpRequest','indexedDB'])assert.ok(!read('slides.js').includes(term));
});
test('public generator is idempotent and preserves every unrelated HTML page',()=>{
 const before=Object.fromEntries(pages.map(p=>[p,read(p)]));
 const unrelated=['5d-gpb/index.html','1d-dgb/EVA-Prinzip-Teil-2.html','1d-dgb/Passwoerter-Teil-1.html'];const saved=unrelated.map(p=>fs.readFileSync(path.join(root,p),'utf8'));
 execFileSync('bun',['scripts/build-rome.mjs'],{cwd:root});for(const p of pages)assert.equal(read(p),before[p]);unrelated.forEach((p,i)=>assert.equal(fs.readFileSync(path.join(root,p),'utf8'),saved[i]));
});
