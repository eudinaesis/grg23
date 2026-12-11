import {test,expect} from 'bun:test';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(import.meta.dir,'..'),file='1a-dgb/ipad-arbeit-4dez.html';const html=fs.readFileSync(path.join(root,file),'utf8');const index=fs.readFileSync(path.join(root,'1a-dgb/index.html'),'utf8');
const task=n=>html.match(new RegExp(`<article[^>]+id="aufgabe${n}"[\\s\\S]*?<\\/article>`))[0];
test('1A adds numbered lesson9 with date/group while preserving7and8',()=>{
 expect(html).toContain('<title>9. Arbeiten mit iPad (4.12 &amp; 11.12, Northup-Gruppe) – 1A</title>');expect(html).toContain('4.12 &amp; 11.12 · Northup-Gruppe · 1A');
 expect(index).toContain('9. Arbeiten mit iPad (4.12 &amp; 11.12, Northup-Gruppe)');
 for(const [href,num]of [['EVA-iPad-Teams.html',7],['ipad-arbeit.html',8],['ipad-arbeit-4dez.html',9]])expect(index).toContain(`href="${href}">${num}.`);
 expect(index.indexOf('href="ipad-arbeit-4dez.html"')).toBeGreaterThan(index.indexOf('href="ipad-arbeit.html"'));
});
test('all six tasks are core and evidence goes to one exact named page, not PDF or Teams upload',()=>{
 expect([...html.matchAll(/data-task="(\d+)"/g)].map(m=>Number(m[1]))).toEqual([1,2,3,4,5,6]);
 expect(html).toContain('(4. Dez) iPad-Arbeit (NOR)');expect(html).toContain('Heute ohne Ausdruck und ohne PDF');
 expect(html).toContain('Kein neuer PDF-Download und kein gesonderter Teams-Upload');
 for(const n of [1,2,3,4,5])expect(html).toContain(`Screenshot ${n}:`);
 expect(html).not.toMatch(/href="[^"]*\.pdf(?:[?#"][^>]*)?|<script|<form|<input|localStorage|fetch\(/i);
});
test('task1 creates a page in pupils own DGB1A→personalarea→Aufgaben and avoids a new notebook',()=>{
 for(const s of ['DGB 1A','deinen persönlichen Bereich','Aufgaben','Seite hinzufügen','(4. Dez) iPad-Arbeit (NOR)','Lege kein neues Notizbuch an','Gibt es deine Seite schon?'])expect(task(1)).toContain(s);
 expect(task(1)).toContain('nicht die Inhaltsbibliothek');expect(task(1)).toContain('deinem Schulkonto');
});
test('task2 teaches two windows with Safari instructions, screenshot and insertion into same page',()=>{
 expect(task(2)).toContain('<li>Halte das iPad <strong>quer</strong>. <strong>Diese Seite soll die ganze Zeit in Safari geöffnet bleiben.</strong></li>');expect(task(2)).not.toContain('Öffne in Safari diese Seite:');
 for(const s of ['Safari links','OneNote rechts','Apps als Fenster','Safari zunächst im Vollbild','OneNote-Symbol','rechten Bildschirmrand','Trennbalken','Screenshot 1','derselben OneNote-Seite','Einfügen → Bilder/Fotos','Einfügen'])expect(task(2)).toContain(s);
 expect(task(2)).not.toContain('Safari-Symbol');expect(task(2)).not.toContain('OneNote links');expect(task(2)).toContain('Du musst die Seite nicht neu öffnen');
 expect(task(2)).not.toContain('Slide Over');expect(task(2)).toContain('Schema, kein echter iPad-Screenshot');
 expect(task(3)).toContain('zweites Safari-Arbeitsfenster');expect(task(3)).toContain('Ein neuer Tab allein ist noch kein zweites Fenster');
});
test('updated page name includes NOR everywhere and reuses an existing page',()=>{
 expect([...html.matchAll(/\(4\. Dez\) iPad-Arbeit(?! \(NOR\))/g)]).toHaveLength(0);
 expect(task(1)).toContain('ergänze bei Bedarf <strong>(NOR)</strong> im Titel, statt eine zweite Kopie anzulegen');
});
test('all later working windows move right while the instructions remain left',()=>{
 for(const stale of ['OneNote links','Safari rechts','Kehre rechts zur Anleitung','linken Arbeitsfenster','linke Adresszeile','Schließe das rechte Anleitungsfenster'])expect(html).not.toContain(stale);
 for(const s of ['ins rechte Arbeitsfenster','linke Fenster mit dieser Anleitung','rechten Arbeitsfenster','OneNote rechts','Schließe das linke Anleitungsfenster'])expect(task(3)).toContain(s);
 for(const n of [4,6])expect(task(n)).toContain('rechte Adresszeile');
});
test('three teacher screenshots are local EXIF-free JPEGs and illustrate page, Dock and final layout',()=>{
 for(const n of ['onenote-seite-nor','onenote-dock','safari-links-onenote-rechts']){const p='images/ipad-4dez/'+n+'.jpg',b=fs.readFileSync(path.join(root,'1a-dgb',p));expect(b[0]).toBe(255);expect(b[1]).toBe(216);expect(b.includes(Buffer.from('Exif\0\0'))).toBe(false);expect(html).toContain(p);}
 expect(task(1)).toContain('onenote-seite-nor.jpg');for(const n of ['onenote-dock.jpg','safari-links-onenote-rechts.jpg'])expect(task(2)).toContain(n);
});
test('task3 bookmarks exactly the class index and pro.digbi.net with proof of both entries',()=>{
 for(const s of ['https://pnorthup.me/grg23/1a-dgb/','https://pro.digbi.net/','Lesezeichen hinzufügen','selben Ordner','Screenshot 2','3 · Lesezeichen'])expect(task(3)).toContain(s);
 expect(task(3)).toContain('Du musst dich dafür nicht bei DigBi anmelden');
});
test('task4 scans own books only, checks account before single-use redemption and hides secrets',()=>{
 for(const s of ['https://digi4school.at/','Kamera','digi4school-QR-Code','einmal</strong>','dein richtiges digi4school-Konto','Kein Konto oder Anmeldung unklar?','Schon freigeschaltet?','nicht noch einmal einlösen','Screenshot 3','Keine Zugangscodes, QR-Codes','Einlöse-Links'])expect(task(4)).toContain(s);
 expect(task(4)).toContain('statt eine erfolgreiche Freischaltung zu behaupten');expect(html).not.toContain('digi4school.at/ebook/');
});
test('task5 includes the five requested controls with honest availability and no accidental disconnect',()=>{
 for(const s of ['Kamera','Multitasking / Fensterdarstellung','Stromsparmodus','Nicht stören','Fokus','Dunkelmodus','Steuerelement hinzufügen','Screenshot 4','Hinzufügen ist nicht Einschalten','Lass WLAN und Bluetooth an','Multitasking nicht angeboten'])expect(task(5)).toContain(s);
});
test('task6 saves pro.digbi to Home Screen and proves the icon rather than a bookmark',()=>{
 for(const s of ['https://pro.digbi.net/','Zum Home-Bildschirm','pro.digbi','Hinzufügen','Screenshot 5','Home-Bildschirm mit deinem pro.digbi-Symbol','nicht nur die geöffnete Website','6 · Home-Bildschirm'])expect(task(6)).toContain(s);
 expect(task(6)).toContain('keinen App-Store-Download');
});
test('bonus moves the complete existing page to the exact new group notebook with opening help and copyable title',()=>{
 const bonus=html.match(/<article[^>]+id="bonus-notizbuch"[\s\S]*?<\/article>/)[0];
 expect(html).toContain('href="#bonus-notizbuch"');
 expect(html.indexOf('id="bonus-notizbuch"')).toBeGreaterThan(html.indexOf('id="aufgabe6"'));
 expect(html.indexOf('id="bonus-notizbuch"')).toBeLessThan(html.indexOf('id="kontrolle"'));
 for(const s of ['DGB - 1A - NORTHUP-GRUPPE','../general/OneNote-Kursnotizbuch-iPad.html?lang=de','Northup-Gruppe','synchronisieren','deinen persönlichen Bereich → Aufgaben','Seitenliste auf Bearbeiten','nur diese eine Seite','nicht Kopieren','mit allen Bildern und Antworten','Keine neue leere Seite','kopiere den Text unten','ersetze den bisherigen Titel durch Einfügen','Nichts löschen','im alten Ganzklassen-Notizbuch nicht mehr'])expect(bonus).toContain(s);
 expect(bonus).toContain('<code class="page-title">(4. Dez) iPad-Arbeit (NOR)</code>');
 expect(bonus).toContain('DGB - 1A - NORTHUP-GRUPPE → dein persönlicher Bereich → Aufgaben');
 expect(bonus).toContain('Ist die Seite schon im neuen Gruppen-Notizbuch?');
 expect(task(1)).toContain('Lege im alten Notizbuch keine neue Seite an');
 const finish=html.match(/<section class="finish"[\s\S]*?<\/section>/)[0];
 expect(finish).toContain('nach dem Bonus im neuen Notizbuch <strong>DGB - 1A - NORTHUP-GRUPPE</strong>');
 expect(finish).toContain('sonst noch im bisherigen DGB-1A-Kursnotizbuch');
});
test('new page is German-only with local passive resources, accessible images and ancestor navigation',()=>{
 expect(html).toContain('<html lang="de">');expect(html).not.toContain('data-lang="en"');expect(html).toContain('site-breadcrumb:start');
 for(const h of ['../index.html','index.html'])expect(html).toContain(`href="${h}"`);
 for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g)){
  if(/^(https?:|#)/.test(m[1]))continue;expect(fs.existsSync(new URL(m[1],'file://'+path.join(root,file)).pathname)).toBe(true);
 }
 for(const m of html.matchAll(/<img\b[^>]*>/g)){for(const a of ['alt=','width=','height='])expect(m[0]).toContain(a);}
 expect(html).toContain('Synchronisierungsfehler');expect(html).not.toContain('href="ipad-arbeit-Anleitung.pdf"');
});
