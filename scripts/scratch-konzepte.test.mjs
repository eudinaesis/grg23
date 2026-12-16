import {test,expect} from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const lesson=read('general/Scratch-Konzepte.html');
const copies=['general/Scratch-Konzepte-OneNote.html','general/Scratch-Konzepte-OneNote-EN.html'];
test('nine concept slides have stable IDs, bilingual content, controls and no runtime CDN',()=>{
 const ids=[...lesson.matchAll(/<section class="slide" id="([^"]+)"/g)].map(m=>m[1]);
 expect(ids).toEqual(['start','ereignis','variable-box','setzen-aendern','fortlaufend','falls','sonst','bis','vergleich']);
 for(const id of ids)expect(lesson).toContain(`href="#${id}"`);
 for(const id of ['prev','next','progress'])expect(lesson).toContain(`id="${id}"`);
 for(const lang of ['de','en'])expect(lesson).toContain(`data-set-lang="${lang}"`);
 expect(lesson).not.toMatch(/<script[^>]+src="https?:/);
 expect(lesson).toContain('scratchblocks 3.7.2');expect(lesson).toContain('scratchblocks-LICENSE.txt');
});
test('teaching explanations preserve the key distinctions and edge cases',()=>{
 for(const phrase of ['Speicherplatz mit einem Namen','Das Etikett bleibt','in diesem Moment','nicht automatisch durch die grüne Flagge','Setze','Ändere um','keine festgelegte Anzahl','einmal, wenn er an der Reihe ist','kein einziges Mal','vor dem nächsten'])expect(lesson).toContain(phrase);
 const source=JSON.parse(read('general/images/scratch-konzepte/blocks.json'));
 expect(source.forever).toContain('wiederhole fortlaufend');
 expect(source.until).toContain('wiederhole bis <(Zahl) = (3)>');
 expect(Object.values(source).join('\n')).not.toMatch(/^end$/m);
});
test('all published links and images resolve locally, including hash anchors',()=>{
 for(const file of ['general/Scratch-Konzepte.html',...copies]){
  const html=read(file);
  for(const [,raw]of html.matchAll(/\b(?:src|href)="([^"]+)"/g)){
   if(raw.startsWith('https:')&&!raw.startsWith('https://pnorthup.me/grg23/'))continue;
   const url=new URL(raw,'https://pnorthup.me/grg23/'+file);
   const local=path.join(root,decodeURIComponent(url.pathname.replace(/^\/grg23\//,'')));
   const target=fs.existsSync(local)&&fs.statSync(local).isDirectory()?path.join(local,'index.html'):local;
   expect(fs.existsSync(target),`${file}: ${raw}`).toBe(true);
   if(url.hash&&target.endsWith('.html'))expect(fs.readFileSync(target,'utf8')).toContain(`id="${url.hash.slice(1)}"`);
  }
 }
});
test('new OneNote copies use exact native PNG dimensions and a single language',()=>{
 for(const file of copies){const html=read(file);
  expect(html).not.toMatch(/data-lang=|<script|<link[^>]+stylesheet/);
  for(const [tag]of html.matchAll(/<img\b[^>]+>/g)){
   const url=new URL(tag.match(/src="([^"]+)"/)[1]);
   const b=fs.readFileSync(path.join(root,url.pathname.replace(/^\/grg23\//,'')));
   const w=b.readUInt32BE(16),h=b.readUInt32BE(20);
   expect(tag).toContain(`width="${w}"`);expect(tag).toContain(`height="${h}"`);
   expect(tag).toContain(`style="width:${w}px;height:${h}px;"`);
  }
 }
});
test('General and 3B link the deck; copy links stay synchronised and no diagnostic answers are public',()=>{
 expect(read('general/index.html')).toContain('href="Scratch-Konzepte.html"');
 expect(read('3b-dgb/Einstieg-in-Scratch.html')).toContain('href="../general/Scratch-Konzepte.html"');
 for(const file of ['3b-dgb/Einstieg-in-Scratch-OneNote.html','3b-dgb/Einstieg-in-Scratch-OneNote-EN.html'])expect(read(file)).toContain('https://pnorthup.me/grg23/general/Scratch-Konzepte.html');
 expect(lesson).not.toMatch(/Lehrkraft-Loesungen|Szenarien-zur-Auswahl|Blockbilder\/A1/);
});
test('navigation supports keyboard/hash state, and CSS prints all slides',()=>{
 const js=read('general/scratch-konzepte.js'),css=read('general/scratch-konzepte.css');
 for(const text of ['hashchange','ArrowRight','ArrowLeft','location.hash','slide.hidden','prev.disabled','next.disabled'])expect(js).toContain(text);
 expect(css).toContain('@media print');expect(css).toContain('.slide[hidden],.slide{display:block!important');
});
