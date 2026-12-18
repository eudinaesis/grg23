import {test,expect} from 'bun:test';import fs from 'node:fs';import path from 'node:path';import {createHash} from 'node:crypto';
const root=path.resolve(import.meta.dirname,'..');const read=f=>fs.readFileSync(path.join(root,f),'utf8');const main='3b-dgb/Scratch-Lernkarten.html';const copies=['3b-dgb/Scratch-Lernkarten-OneNote.html','3b-dgb/Scratch-Lernkarten-OneNote-EN.html'];const cards=JSON.parse(read('3b-dgb/images/scratch-lernkarten/cards.json'));
const hash=b=>createHash('sha256').update(b).digest('hex');
test('independent nine-card practice page has no survey, submission workflow or time-budget references',()=>{
 const html=read(main);expect(cards.map(c=>c.id)).toEqual(['L1','L2','L3','A','B','C','D','E','F']);
 expect([...html.matchAll(/<article class="tutorial-step"/g)]).toHaveLength(9);
 expect([...html.matchAll(/<details class="answer">/g)]).toHaveLength(9);
 expect(html).not.toMatch(/Do.Now|Umfrage|survey|2e-dgb|30 Sekunden|two minutes|keinen Timer|<form|<input|<details[^>]+open\b/);
 for(const text of ['3B · DGB','Lies ein Beispiel. Überlege bei der kleinen Änderung. Decke dann die Antwort auf. Keine Eingabe und keine Abgabe nötig.','Bei Ausschnitten ohne Startblock','Hier prüfen wir den Startblock'])expect(html).toContain(text);
 for(const id of ['L1','L2','L3','A','B','C','D','E','F'])expect(html).toContain(`data-example="${id}"`);
});
test('all six Activity 1 programs are reused exactly, including their original block pictures',()=>{
 const programs=JSON.parse(read('2e-dgb/images/scratch-18-dez/programs.json'));
 for(const p of programs){const card=cards.find(c=>c.id===p.id);expect(card?.code).toBe(p.code);
 expect(hash(fs.readFileSync(path.join(root,`3b-dgb/images/scratch-lernkarten/${p.id}.png`)))).toBe(hash(fs.readFileSync(path.join(root,`2e-dgb/images/scratch-18-dez/${p.id}.png`))));}
 // The saved four-program 3B diagnostic uses different names/actions/conditions.
 const diagnostic=read('3b-dgb/Scratch-DO-NOW-16-Dez-OneNote.html');
 expect(diagnostic).not.toMatch(/Leertaste|Münzen|Temperatur|Energie|Vorrat/);
 expect(cards.find(c=>c.id==='C').code).toContain('gehe (3) er Schritt');
 expect(diagnostic).toContain('sage Hallo!');
});
test('each practice example includes a worked explanation, one small change and an explained answer in both languages',()=>{
 for(const card of cards)for(const lang of ['De','En']){
  expect(card['worked'+lang]).toBeTruthy();expect(card['question'+lang]).toBeTruthy();expect(card['answer'+lang]).toBeTruthy();
  expect(read(main)).toContain(card['answer'+lang]);
 }
 const values={B:9-2,E:7+2};for(const [id,value]of Object.entries(values))expect(cards.find(c=>c.id===id).answerDe).toContain(`<strong>${value}.</strong>`);
 let supply=9,iterations=0;while(!(supply<4)){supply-=2;iterations++;}
 expect([iterations,supply]).toEqual([3,3]);expect(cards.find(c=>c.id==='F').workedDe).toContain('9 → 7 → 5 → 3');
 expect(cards.find(c=>c.id==='F').answerDe).toContain('Keinmal; die Figur sagt 3');
 expect(cards.find(c=>c.id==='A').workedDe).toContain('nichts');
});
test('OneNote copies are single-language simple flow with exact native PNG dimensions',()=>{
 for(const file of copies){const html=read(file);expect(html).not.toMatch(/data-lang=|<script|<style|<link[^>]+stylesheet|Umfrage|survey|Do.Now/);
  expect([...html.matchAll(/<img\b/g)].length).toBe(9);
  for(const [tag]of html.matchAll(/<img\b[^>]+>/g)){const src=tag.match(/src="([^"]+)"/)[1];const bytes=fs.readFileSync(path.join(root,new URL(src).pathname.replace(/^\/grg23\//,'')));const w=bytes.readUInt32BE(16),h=bytes.readUInt32BE(20);expect(tag).toContain(`width="${w}" height="${h}" style="width:${w}px;height:${h}px;"`);expect(tag).toContain('loading="eager"');}
 }
});
test('all page links, local resources and card anchors resolve',()=>{
 for(const file of [main,...copies])for(const [,raw]of read(file).matchAll(/(?:href|src)="([^"]+)"/g)){
 const u=new URL(raw,'https://pnorthup.me/grg23/'+file);if(u.origin!=='https://pnorthup.me')continue;
 const target=path.join(root,u.pathname.replace(/^\/grg23\//,''));expect(fs.existsSync(target),file+': '+raw).toBe(true);
 if(u.hash)expect(fs.readFileSync(target,'utf8')).toContain(`id="${u.hash.slice(1)}"`);
 }
});
