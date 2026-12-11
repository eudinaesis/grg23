import {test,expect} from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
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
test('unchanged setup instructions match 3B, including sound and recovery',()=>{
 for(const id of ['do-now','startregeln','wiederherstellung']){
  const actual=section(lesson,id);expect(actual,`missing ${id}`).toBeDefined();
  const expected=section(source,id).replace('auf einer Tafel oder Lernkarte','auf einer Lernkarte').replace('a board or learning card','a learning card');
  expect(actual.replaceAll('images/scratch-2/','images/')).toBe(expected);
 }
 expect(lesson).not.toMatch(/Moodle|Meine Kurse|DigBi-Anmeldung/);
});
test('all six learning cards and three correctly paired Vimeo players replace intermediary boards',()=>{
 expect(lesson).not.toMatch(/app\.fobizz\.com|Open board|Tafel öffnen|Link unter dem QR-Code|appcamp-click2-instructions/);
 const s=section(lesson,'tafeln');
 const pairs=[['Unterwasserwelt','310932395'],['Zauberwald','310736696'],['Quiz','310583667']];
 const videos=[...s.matchAll(/href="(https:\/\/player\.vimeo\.com\/video\/\d+\/)"/g)].map(x=>x[1]);
 expect(videos).toEqual(pairs.map(([,id])=>`https://player.vimeo.com/video/${id}/`));
 for(const [name,id] of pairs)expect(s).toMatch(new RegExp(`${name}\\.pdf[\\s\\S]*?https://player\\.vimeo\\.com/video/${id}/`));
 const filenames=['Unterwasserwelt.pdf','Unterwasserwelt-Einfache-Sprache.pdf','Zauberwald.pdf','Quiz.pdf','Geburtstagskarte.pdf','Geburtstagskarte-Einfache-Sprache.pdf'];
 const pdfs=[...s.matchAll(/href="materials\/scratch-2\/([^"]+\.pdf)"/g)].map(x=>x[1]);
 expect(pdfs).toEqual(filenames);
 const guidance=section(lesson,'lernkarten');
 for(const phrase of ['eine der beiden Fassungen','only need one version','Lernkarten (PDF)','simple German','TurboWarp','App Camps'])expect(guidance).toContain(phrase);
 expect(guidance).not.toMatch(/QR-Code|Tippe unten|Ignore 3|Die 3 auf der Tafel/);
});
test('learning cards are exact copies of the six supplied PDFs',()=>{
 const hashes={
  'Geburtstagskarte.pdf':'e18889343f7ad206cba628b63d33b680959e6b472f2d271ac398c339218f9a91',
  'Geburtstagskarte-Einfache-Sprache.pdf':'84a4e9abe6c5300e07105c6349ba6bd0449701dcff7c247288ea0d67e0eea2d3',
  'Unterwasserwelt.pdf':'3d52fde74d4358780e341ef5e4a7e9eccd3a2bdd3fbaaaa1db92f015848fd6a3',
  'Unterwasserwelt-Einfache-Sprache.pdf':'057230686f2a8db2ef9cd27905c19ac02adf2db1082088e74bcb7020bd1f2814',
  'Zauberwald.pdf':'752bd86522057cce48d5f8891554134f4782900b2e7ef68951d00650b3eaeae7',
  'Quiz.pdf':'9d70c3fdf8d50206ef3b156048885f979b268e2151f8f520c94a4fbb700c3a9e'
 };
 for(const [name,hash]of Object.entries(hashes)){
  const data=fs.readFileSync(path.join(root,'2e-dgb/materials/scratch-2',name));
  expect(data.subarray(0,5).toString()).toBe('%PDF-');
  expect(createHash('sha256').update(data).digest('hex')).toBe(hash);
 }
});
test('main/Bonus counting still starts with this new assignment',()=>{
 const s=section(lesson,'teams');for(const text of ['Für diese neue Aufgabe','Eine bereits abgegebene Grußkarte musst du nicht noch einmal abgeben','Hauptaufgabe','Bonus-Aufgabe','alle weiteren ebenfalls in dieselbe Bonus-Aufgabe'])expect(s).toContain(text);
});
test('step 6 uses scratch-project-first-names filenames and retains download instructions',()=>{
 const s=section(lesson,'herunterladen');
 const names=[...s.matchAll(/<code>([^<]+)<\/code>/g)].map(x=>x[1]);
 expect(names).toEqual(['scratch-karte-vorname1-vorname2.sb3','scratch-unterwasser-vorname1-vorname2.sb3','scratch-zauberwald-vorname1-vorname2.sb3','scratch-quiz-vorname1-vorname2.sb3']);
 for(const text of ['Ersetze „vorname1“ und „vorname2“','Arbeitest du allein, lass „-vorname2“ weg','Replace “vorname1” and “vorname2”','If you work alone, leave out “-vorname2”','Auf deinem Computer speichern','Projekt.sb3','Downloads','Umbenennen','Keep the <strong>.sb3</strong> extension'])expect(s).toContain(text);
 expect(lesson).not.toContain('name-scratch-');
});
test('steps 7 and 8 require complete editable projects, not code screenshots',()=>{
 const check=section(lesson,'projekt-pruefen');
 const handin=section(lesson,'teams');
 for(const phrase of ['7. Die vollständige .sb3-Projektdatei prüfen','alle Figuren und ihr Code','Screenshots sind nicht nötig','Screenshots are not required'])expect(check).toContain(phrase);
 for(const phrase of ['vollständige <strong>.sb3-Datei','keine Bilder oder Screenshots','complete <strong>.sb3 file','not images or screenshots'])expect(handin).toContain(phrase);
 expect(lesson).not.toMatch(/Code-Bilder|code screenshots|drei Screenshots|three screenshots|Take screenshots|id="code-bilder"/);
});
test('reused screenshots have byte-identical class-local copies',()=>{
 for(const name of ['turbowarp-add-to-home.png','TurboWarp-save-file.png']){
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
