import {test,expect} from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const file=path.join(root,'2e-dgb/Scratch-2-mit-TurboWarp.html');
const lesson=fs.readFileSync(file,'utf8');
const source=fs.readFileSync(path.join(root,'3b-dgb/Einstieg-in-Scratch.html'),'utf8');
const section=(html,id)=>html.match(new RegExp(`<article class="tutorial-step" id="${id}">([\\s\\S]*?)<\\/article>`))?.[1];
test('new bilingual 2E follow-up has correct title, class ancestry and index link',()=>{
 for(const text of ['<h1 data-lang="de">Scratch #2: mit TurboWarp!</h1>','<h1 data-lang="en">Scratch #2: with TurboWarp!</h1>','2E · DGB','href="../index.html">GRG 23','href="index.html"'])expect(lesson).toContain(text);
 expect(lesson).not.toMatch(/\b3B\b|3b-dgb/);
 const index=fs.readFileSync(path.join(root,'2e-dgb/index.html'),'utf8');expect(index).toContain('href="Scratch-2-mit-TurboWarp.html"');expect(index).toContain('5. Scratch #2: mit TurboWarp!');expect(index).toContain('href="Einstieg-in-Scratch.html"');
});
test('opening explains this class’s dragging bug and automatic browser recovery without promising file saves',()=>{
 for(const text of ['Bei einigen von euch gab es in Scratch einen Fehler: Ihr konntet die Blöcke nicht ziehen','automatische Speicherfunktion','Wiederherstellungspunkte im Browser','ersetzt aber nicht das Herunterladen','you could not drag the blocks','auto-save feature','does not replace downloading'])expect(lesson).toContain(text);
});
test('finished greeting card is not repeated; next activities lead and catch-up/migration remain',()=>{
 const s=section(lesson,'tafeln');expect(s).toContain('nicht noch einmal machen');expect(s).toContain('do not need to do it again');
 for(const text of ['Grußkarte noch nicht fertig','zuerst als <strong>.sb3-Datei','Lass den alten Scratch-Tab offen','Du musst nicht von vorne beginnen'])expect(s).toContain(text);
 const labels=[...s.matchAll(/<span data-lang="de">(\d{2}) ·/g)].map(x=>x[1]);expect(labels).toEqual(['02','03','04','01']);
 expect(s).not.toContain('Beginne mit <strong>01');
});
test('core instructions match latest 3B page, including sound, screenshots, recovery and downloads',()=>{
 for(const id of ['do-now','startregeln','lernkarten','wiederherstellung','herunterladen','code-bilder']){
  const actual=section(lesson,id);expect(actual,`missing ${id}`).toBeDefined();expect(actual.replaceAll('images/scratch-2/','images/')).toBe(section(source,id));
 }
 expect(lesson).not.toMatch(/Moodle|Meine Kurse|DigBi-Anmeldung/);
});
test('all four Tafel links match 3B; main/Bonus counting starts with this new assignment',()=>{
 const links=html=>[...html.matchAll(/href="(https:\/\/app\.fobizz\.com\/teaching_board\/public_screens\/[^\"]+)"/g)].map(x=>x[1]).sort();
 expect(links(lesson)).toEqual(links(source));expect(links(lesson)).toHaveLength(4);
 const s=section(lesson,'teams');for(const text of ['Für diese neue Aufgabe','Eine bereits abgegebene Grußkarte musst du nicht noch einmal abgeben','Hauptaufgabe','Bonus-Aufgabe','alle weiteren ebenfalls in dieselbe Bonus-Aufgabe'])expect(s).toContain(text);
});
test('reused screenshots have byte-identical class-local copies',()=>{
 for(const name of ['turbowarp-add-to-home.png','appcamp-click2-instructions.png','TurboWarp-save-file.png']){
  expect(lesson).toContain(`images/scratch-2/${name}`);
  expect(fs.readFileSync(path.join(root,'2e-dgb/images/scratch-2',name))).toEqual(fs.readFileSync(path.join(root,'3b-dgb/images',name)));
 }
});
test('every local resource and fragment resolves',()=>{
 for(const [,raw]of lesson.matchAll(/\b(?:href|src)="([^\"]+)"/g)){
  if(/^(https?:|mailto:|data:)/i.test(raw))continue;
  const [pathname,hash]=raw.split('#');let target=pathname?path.resolve(path.dirname(file),pathname.split('?')[0]):file;
  if(fs.existsSync(target)&&fs.statSync(target).isDirectory())target=path.join(target,'index.html');
  expect(fs.existsSync(target),raw).toBe(true);
  if(hash&&target.endsWith('.html'))expect(fs.readFileSync(target,'utf8')).toContain(`id="${hash}"`);
 }
});
