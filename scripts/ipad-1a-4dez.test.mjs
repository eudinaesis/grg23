import {test,expect} from 'bun:test';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(import.meta.dir,'..'),file='1a-dgb/ipad-arbeit-4dez.html';const html=fs.readFileSync(path.join(root,file),'utf8');const index=fs.readFileSync(path.join(root,'1a-dgb/index.html'),'utf8');
const task=n=>html.match(new RegExp(`<article[^>]+id="aufgabe${n}"[\\s\\S]*?<\\/article>`))[0];
const evaBonus=html.match(/<article[^>]+id="bonus-eva"[\s\S]*?<\/article>/)[0];
test('1A adds numbered lesson9 with date/group while preserving7and8',()=>{
 expect(html).toContain('<title>9. Arbeiten mit iPad (4.12 &amp; 11.12, Northup-Gruppe) – 1A</title>');expect(html).toContain('4.12 &amp; 11.12 · Northup-Gruppe · 1A');
 expect(index).toContain('9. Arbeiten mit iPad (4.12 &amp; 11.12, Northup-Gruppe)');
 for(const [href,num]of [['EVA-iPad-Teams.html',7],['ipad-arbeit.html',8],['ipad-arbeit-4dez.html',9]])expect(index).toContain(`href="${href}">${num}.`);
 expect(index.indexOf('href="ipad-arbeit-4dez.html"')).toBeGreaterThan(index.indexOf('href="ipad-arbeit.html"'));
});
test('all six tasks are core and evidence goes to one exact named page, not PDF or Teams upload',()=>{
 expect([...html.matchAll(/data-task="(\d+)"/g)].map(m=>Number(m[1]))).toEqual([1,2,3,4,5,6]);
 expect(html).toContain('(4. Dez) iPad-Arbeit (NOR)');expect(html).toContain('<strong>Aufgaben 1–6:</strong>');
 expect(html).toContain('Dafür brauchst du keine PDF');
 expect(html).toContain('Die Bilder aus Aufgaben 1–6 musst du nicht in Teams hochladen');
 for(const n of [1,2,3,4,5])expect(html).toContain(`Screenshot ${n}:`);
 for(const n of [1,2,3,4,5,6])expect(task(n)).not.toMatch(/href="[^"]*\.pdf(?:[?#"][^>]*)?/i);
 expect(html).not.toMatch(/<script|<form|<input|localStorage|fetch\(/i);
});
test('task1 creates a page in pupils own DGB1A→personalarea→Aufgaben and avoids a new notebook',()=>{
 for(const s of ['DGB 1A','dein persönlicher Bereich','Aufgaben','Seite hinzufügen','(4. Dez) iPad-Arbeit (NOR)','Lege kein neues Notizbuch an','Seite schon da?'])expect(task(1)).toContain(s);
 expect(task(1)).toContain('Nicht in der Inhaltsbibliothek');expect(task(1)).toContain('deinem Schulkonto');
});
test('task2 teaches two windows with Safari instructions, screenshot and insertion into same page',()=>{
 expect(task(2)).toContain('<li>Halte das iPad <strong>quer</strong>. <strong>Diese Anleitung bleibt die ganze Zeit in Safari offen.</strong></li>');expect(task(2)).not.toContain('Öffne in Safari diese Seite:');
 for(const s of ['Safari links','OneNote rechts','Apps als Fenster','Safari im Vollbild','OneNote-Symbol','rechten Bildschirmrand','Trennbalken','Screenshot 1','deiner OneNote-Seite','Einfügen → Bilder/Fotos','Einfügen'])expect(task(2)).toContain(s);
 expect(task(2)).not.toContain('Safari-Symbol');expect(task(2)).not.toContain('OneNote links');
 expect(task(2).indexOf('Safari im Vollbild')).toBeLessThan(task(2).indexOf('OneNote-Symbol'));
 expect(task(2)).not.toContain('Slide Over');expect(task(2)).toContain('Das ist eine Zeichnung');
 expect(task(3)).toContain('zweites Safari-Fenster');expect(task(3)).toContain('Ein neuer Tab reicht nicht');
});
test('updated page name includes NOR everywhere and reuses an existing page',()=>{
 expect([...html.matchAll(/\(4\. Dez\) iPad-Arbeit(?! \(NOR\))/g)]).toHaveLength(0);
 expect(task(1)).toContain('Lege keine zweite Seite an');
 expect(task(1)).toContain('Kopiere diesen Titel');
});
test('all later working windows move right while the instructions remain left',()=>{
 for(const stale of ['OneNote links','Safari rechts','Kehre rechts zur Anleitung','linken Arbeitsfenster','linke Adresszeile','Schließe das rechte Anleitungsfenster'])expect(html).not.toContain(stale);
 for(const s of ['Lass diese Anleitung links offen','Neues Fenster','rechten Safari-Fenster','OneNote rechts','Die Anleitung bleibt links'])expect(task(3)).toContain(s);
 for(const n of [4,6])expect(task(n)).toContain('rechten Safari-Fenster');
});
test('three teacher screenshots are local EXIF-free JPEGs and illustrate page, Dock and final layout',()=>{
 for(const n of ['onenote-seite-nor','onenote-dock','safari-links-onenote-rechts']){const p='images/ipad-4dez/'+n+'.jpg',b=fs.readFileSync(path.join(root,'1a-dgb',p));expect(b[0]).toBe(255);expect(b[1]).toBe(216);expect(b.includes(Buffer.from('Exif\0\0'))).toBe(false);expect(html).toContain(p);}
 expect(task(1)).toContain('onenote-seite-nor.jpg');for(const n of ['onenote-dock.jpg','safari-links-onenote-rechts.jpg'])expect(task(2)).toContain(n);
});
test('task3 bookmarks exactly the class index and pro.digbi.net with proof of both entries',()=>{
 for(const s of ['https://pnorthup.me/grg23/1a-dgb/','https://pro.digbi.net/','Lesezeichen hinzufügen','selben Ordner','Screenshot 2','3 · Lesezeichen'])expect(task(3)).toContain(s);
 expect(task(3)).toContain('Du musst dich nicht anmelden');
});
test('task4 scans own books only, checks account before single-use redemption and hides secrets',()=>{
 for(const s of ['https://digi4school.at/','Kamera','digi4school-QR-Code','einmal</strong>','dein digi4school-Konto','deine Buchcodes','Konto unklar?','Buch schon da?','Löse den Code nicht noch einmal ein','Lege kein neues Konto an','Screenshot 3','Schneide Buchcodes, QR-Codes','Einlöse-Links','Kontodaten'])expect(task(4)).toContain(s);
 expect(task(4).indexOf('Prüfe das Konto')).toBeLessThan(task(4).indexOf('Gib deinen Buchcode ein'));
 expect(task(4)).toContain('Was klappt noch nicht?');expect(html).not.toContain('digi4school.at/ebook/');
});
test('task5 includes the five requested controls with honest availability and no accidental disconnect',()=>{
 for(const s of ['Kamera','Multitasking / Fensterdarstellung','Stromsparmodus','Nicht stören','Fokus','Dunkelmodus','Steuerelement hinzufügen','Screenshot 4','Nur hinzufügen, nicht alles einschalten','Lass WLAN und Bluetooth an','Multitasking fehlt','Melde dich'])expect(task(5)).toContain(s);
});
test('task6 saves pro.digbi to Home Screen and proves the icon rather than a bookmark',()=>{
 for(const s of ['https://pro.digbi.net/','Zum Home-Bildschirm','pro.digbi','Hinzufügen','Screenshot 5','pro.digbi-Symbol auf dem Home-Bildschirm','Die Webseite allein reicht nicht','6 · Home-Bildschirm'])expect(task(6)).toContain(s);
 expect(task(6)).toContain('Du brauchst keine App aus dem App Store');
});
test('bonus moves the complete existing page to the exact new group notebook with opening help and copyable title',()=>{
 const bonus=html.match(/<article[^>]+id="bonus-notizbuch"[\s\S]*?<\/article>/)[0];
 expect(html).toContain('href="#bonus-notizbuch"');
 expect(html.indexOf('id="bonus-notizbuch"')).toBeGreaterThan(html.indexOf('id="aufgabe6"'));
 expect(html.indexOf('id="bonus-notizbuch"')).toBeLessThan(html.indexOf('id="kontrolle"'));
 for(const s of ['DGB - 1A - NORTHUP-GRUPPE','../general/OneNote-Kursnotizbuch-iPad.html?lang=de','Northup-Gruppe','nicht die ganze Klasse','synchronisieren','deinen Namen → Aufgaben','Seitenliste auf Bearbeiten','nur deine Seite','nicht Kopieren','mit allen Bildern und Antworten','Lege keine neue Seite an','Kopiere den Titel unten','Ersetze den alten Seitentitel','Einfügen','genau gleich','Nichts löschen','nicht mehr im alten'])expect(bonus).toContain(s);
 expect(bonus).toContain('<code class="page-title">(4. Dez) iPad-Arbeit (NOR)</code>');
 expect(bonus).toContain('DGB - 1A - NORTHUP-GRUPPE → dein Name → Aufgaben');
 expect(bonus).toContain('Seite schon im neuen Notizbuch?');
 expect(task(1)).toContain('Lege keine zweite Seite an');
 expect(task(1)).toContain('href="#aufgabe2"');
 const finish=html.match(/<section class="finish"[\s\S]*?<\/section>/)[0];
 expect(finish).toContain('Nach Bonus 1:');
 expect(finish).toContain('DGB - 1A - NORTHUP-GRUPPE → dein Name → Aufgaben');
 expect(finish).toContain('Sonst bleibt sie noch im alten Notizbuch');
});
test('second bonus repeats EVA work here, finds the saved file first, and only offers a guarded missing-file download',()=>{
 expect(html).toContain('href="#bonus-eva"');
 expect(html.indexOf('id="bonus-eva"')).toBeGreaterThan(html.indexOf('id="bonus-notizbuch"'));
 expect(html.indexOf('id="bonus-eva"')).toBeLessThan(html.indexOf('id="kontrolle"'));
 const steps=[...evaBonus.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map(m=>m[1]);
 for(const t of ['Dateien','Downloads','Schulordner'])expect(steps[0]).toContain(t);
 for(const t of ['Suche nach','eva','1a-eva-vorname-nachname.pdf'])expect(steps[1]).toContain(t);
 for(const t of ['bisherigen Antworten','dieser Datei'])expect(steps[2]).toContain(t);
 const missing=evaBonus.match(/<details>[\s\S]*?<\/details>/)[0];
 for(const t of ['Zuletzt benutzt','Frage dann die Lehrperson','Nur wenn du wirklich keine Datei hast','href="EVA-iPad-Teams-Arbeitsblatt.pdf"','Teilen → In Dateien sichern','Keine vorhandene Datei ersetzen'])expect(missing).toContain(t);
 for(const t of ['1a-dienstag-vorname-nachname.pdf','Dann lade keine neue leere PDF herunter','Fertige Felder musst du nicht neu machen','Markieren','Text hinzufügen','Pencil','Feld A','Feld B','Feld C','Feld D','href="../tasks/eva-prinzip/"','Karte auswählen → Hier zuordnen','Was ist das?','Zuordnung prüfen','… / 16','sofort in Feld A','Gerät – Kategorie – Warum?','nicht notiert','QR-Code','Tastatur, Pencil, Touchscreen und Prozessor (CPU)','Eingabe, Verarbeitung oder Ausgabe? Warum?','dieselbe Datei','beiden Seiten','EVA-Aufgabe, die die Lehrperson nennt','ausgefüllte EVA-PDF','Arbeit hinzufügen / Anfügen','Abgeben','Abgegeben'])expect(evaBonus).toContain(t);
 expect(evaBonus).toContain('Rechts wechselst du zwischen PDF und Übung');
 expect(evaBonus).not.toContain('href="ipad-arbeit.html');expect(evaBonus).not.toContain('href="EVA-iPad-Teams.html');
 expect([...html.matchAll(/href="([^"]*\.pdf)"/g)].map(m=>m[1])).toEqual(['EVA-iPad-Teams-Arbeitsblatt.pdf']);
 expect(fs.readFileSync(path.join(root,'1a-dgb/ipad-arbeit.html'),'utf8')).toContain('1a-eva-vorname-nachname.pdf');
 expect(fs.readFileSync(path.join(root,'1a-dgb/EVA-iPad-Teams-Arbeitsblatt.pdf')).subarray(0,5).toString()).toBe('%PDF-');
});
test('language stays short: original text under 1500 words, new bonus under 400, short steps and explained technical words',()=>{
 const plain=s=>s.replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
 const words=s=>plain(s).split(/\s+/).filter(w=>/[\p{L}\d]/u.test(w));
 expect(words(html.replace(/<head>[\s\S]*?<\/head>/,'').replace(evaBonus,'')).length).toBeLessThan(1500);
 expect(words(evaBonus).length).toBeLessThan(400);
 for(const m of html.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g))expect(words(m[1]).length).toBeLessThanOrEqual(26);
 for(const word of ['Nachweise','Fensteranordnung','Synchronisierungsfehler','ggf.','zugeordnet'])expect(plain(html)).not.toContain(word);
 expect(task(2)).toContain('App-Leiste: das <strong>Dock</strong>');
 expect(html).toContain('So wird deine Arbeit online gespeichert');
});
test('new page is German-only with local passive resources, accessible images and ancestor navigation',()=>{
 expect(html).toContain('<html lang="de">');expect(html).not.toContain('data-lang="en"');expect(html).toContain('site-breadcrumb:start');
 for(const h of ['../index.html','index.html'])expect(html).toContain(`href="${h}"`);
 for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g)){
  if(/^(https?:|#)/.test(m[1]))continue;expect(fs.existsSync(new URL(m[1],'file://'+path.join(root,file)).pathname)).toBe(true);
 }
 for(const m of html.matchAll(/<img\b[^>]*>/g)){for(const a of ['alt=','width=','height='])expect(m[0]).toContain(a);}
 expect(html).toContain('Fehlermeldung');expect(html).not.toContain('href="ipad-arbeit-Anleitung.pdf"');
});
