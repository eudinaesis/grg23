import {test,expect} from 'bun:test';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(import.meta.dir,'..');const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const lesson=read('1a-dgb/EVA-iPad-Teams.html');const sheet=read('1a-dgb/EVA-iPad-Teams-Arbeitsblatt.html');const guide=read('general/iPad-PDF-in-Teams-abgeben.html');
test('1A starts with a local self-linking QR and remains German-only',()=>{
 expect(lesson.indexOf('class="qr-start"')).toBeLessThan(lesson.indexOf('Dein Ziel heute'));
 expect(lesson).toContain('images/EVA-iPad-Teams-QR.png');expect(lesson).toContain('images/EVA-iPad-Teams-QR.svg');
 for(const raw of [lesson,sheet,guide]){const doc=raw.replace(/<!-- site-breadcrumb:start -->[\s\S]*?<!-- site-breadcrumb:end -->/,'');expect(doc).not.toContain('data-lang="en"');expect(doc).not.toContain('assets/language.js');expect(doc).not.toContain('class="language-switch"');expect(raw).toContain('site-breadcrumb:start');}
 expect(read('1a-dgb/index.html')).toContain('href="EVA-iPad-Teams.html"');
 expect(lesson).toContain('href="../general/iPad-Multitasking.html"');
 expect(read('general/index.html')).toContain('iPad-Multitasking.html');
});
test('1A continues the numbered sequence and routes multitasking through lesson 7',()=>{
 const index=read('1a-dgb/index.html');
 const list=index.match(/<ul class="lesson-list">([\s\S]*?)<\/ul>/)[1];
 const entries=[...list.matchAll(/<li><a href="([^"]+)">([\s\S]*?)<\/a><\/li>/g)].map(m=>({href:m[1],text:m[2].replace(/<[^>]+>/g,'')}));
 expect(entries.map(e=>e.href)).toEqual(['Untis-am-Handy.html','Digital-und-analog.html','4-fenster-screenshots/','Biber-der-Informatik.html','EVA-Prinzip.html','EVA-iPad-Teams.html','ipad-arbeit.html','ipad-arbeit-4dez.html','sketchbook-dateien-onedrive.html','compute-it-22dez.html']);
 expect(entries[3].text).toStartWith('5. Biber');expect(entries[4].text).toStartWith('6. EVA');expect(entries[5].text).toStartWith('7. Arbeiten mit dem iPad');expect(entries[6].text).toStartWith('8. Arbeiten mit dem iPad');expect(entries[7].text).toBe('9. Arbeiten mit iPad (4.12 &amp; 11.12, Northup-Gruppe)');
 expect(index).not.toContain('iPad-Multitasking.html');expect(lesson).toContain('<h1>7. Arbeiten mit dem iPad</h1>');
 const bonus=lesson.slice(lesson.indexOf('<article class="tutorial-step" id="bonus">'));
 expect(bonus).toContain('href="../general/iPad-Multitasking.html"');expect(bonus).toContain('Erst nach deiner bestätigten PDF-Abgabe');
 expect(bonus).toContain('der Bonus ersetzt sie nicht');
});
test('PDF editing and upload are taught as first-time skills with guided practice and checkpoints',()=>{
 for(const text of ['Das musst du noch nicht können.','Wir machen es zuerst gemeinsam.','Was ist eine PDF?','Unsere erste Bearbeitungsprobe','Rückgängig-Pfeil','die Pencil-Linie','Auch das Hochladen lernen wir heute zum ersten Mal.','Wir prüfen zuerst den Anhang'])expect(lesson).toContain(text);
 expect(lesson.indexOf('Unsere erste Bearbeitungsprobe')).toBeLessThan(lesson.indexOf('id="aufgabe2"'));
 expect(lesson).toContain('Erst dann arbeitest du selbstständig');expect(lesson).toContain('dieselbe benannte PDF aus demselben Ordner');
 expect(lesson).toContain('Du musst das Arbeitsblatt nicht noch einmal herunterladen.');
});
test('all starting states for Aufgabe 2 have an honest path without invented scores',()=>{
 for(const text of ['Noch nicht begonnen / nicht sicher?','Begonnen, aber noch nicht fertig?','Schon fertig?','Du musst nicht alle 16 Karten noch einmal machen.','altes Ergebnis nicht notiert','zwei Geräte, ihre Kategorie'])expect(lesson).toContain(text);
 expect(lesson).toContain('href="../tasks/eva-prinzip/"');expect(lesson).not.toContain('learningapps.org');
 expect(sheet).toContain('nicht sicher');expect(sheet).toContain('Erfinde keine Zahl');
});
test('answers are a named PDF with typed and Pencil sections, then attachment and explicit submission',()=>{
 for(const text of ['1A-EVA-Vorname-Nachname.pdf','In Dateien sichern','Text hinzufügen','Tastatur','Pencil','beiden Seiten','Arbeit hinzufügen','Abgegeben'])expect(lesson).toContain(text);
 expect(lesson).toContain('Aufgabe, die dir die Lehrperson nennt');expect(lesson).not.toContain('OneNote');
 expect(lesson).toContain('Die Webseite ist nur die Anleitung.');expect(lesson).toContain('Nur Anhängen reicht nicht');
 for(const word of ['Tastatur','Pencil','Touchscreen','Prozessor (CPU)','Vom QR-Code','mit dem Pencil','ausgefüllte PDF'])expect(sheet).toContain(word);
 expect((sheet.match(/class="sheet"/g)||[]).length).toBe(2);
 const pdf=fs.readFileSync(path.join(root,'1a-dgb/EVA-iPad-Teams-Arbeitsblatt.pdf')).toString('latin1');expect(pdf).toContain('/URI (https://pnorthup.me/grg23/1a-dgb/EVA-iPad-Teams.html)');
});
test('the worksheet labels Aufgabe 2 as last week, explicitly bold',()=>{
 expect(sheet).toContain('<h2>A · Aufgabe 2 <strong>von letzter Woche</strong>: Teile zuordnen</h2>');
 expect(sheet).not.toContain('<h2>A · Aufgabe 2: Teile zuordnen</h2>');
});
test('key controls have labelled local image references, not fabricated screenshots',()=>{
 for(const doc of [lesson,guide]){
  expect(doc).toContain('../assets/ipad-controls.css');expect(doc).toContain('aria-labelledby="symbolhilfe"');
  expect(doc).toContain('Symbolskizzen, keine Bildschirmfotos');
  for(const name of ['teilen','ordner','markieren','plus','rueckgaengig','anfuegen'])expect(doc).toContain(`../general/images/ipad-symbols/${name}.svg`);
  expect(doc).toMatch(/<img[^>]+teilen\.svg[^>]+alt=""[^>]*><strong>Teilen<\/strong>/);
  expect(doc).toMatch(/<img[^>]+markieren\.svg[^>]+alt=""[^>]*><strong>Markieren<\/strong>/);
  for(const m of doc.matchAll(/<img\b[^>]*>/g)){expect(m[0]).toContain('alt=');expect(m[0]).toContain('width=');expect(m[0]).toContain('height=');}
 }
});
test('all six original symbol drawings are local passive SVGs',()=>{
 for(const name of ['teilen','ordner','markieren','plus','rueckgaengig','anfuegen']){
  const svg=read(`general/images/ipad-symbols/${name}.svg`);expect(svg).toContain('viewBox="0 0 48 48"');expect(svg).toContain('<title>Symbolskizze:');
  expect(svg).not.toMatch(/<script|<foreignObject|<image|\son\w+=|\bhref=/i);
 }
 expect(read('assets/ipad-controls.css')).toContain('.ui-icon');
});
test('shared guide is class-neutral and distinguishes save, upload and turn in',()=>{
 for(const text of ['1A','1C','1D'])expect(guide).not.toContain(text);
 for(const text of ['Speichern','Hochladen','Abgeben','keine Aufgabe in Teams','Dateien','Vorschau','ausgefüllte PDF','Schulkonto','Abgabezeit'])expect(guide).toContain(text);
 expect(read('general/index.html')).toContain('iPad-PDF-in-Teams-abgeben.html');
});
