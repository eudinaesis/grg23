import {test,expect} from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dir,'..'),dir=path.join(root,'1c-dgb');
const stripBlanks=s=>s.replace(/<p>&nbsp;<\/p>/g,'');
const read=n=>fs.readFileSync(path.join(dir,n),'utf8');
test('index links numbered lesson and all five tasks exist',()=>{
 expect(read('index.html')).toContain('5. iPad password manager');
 const h=read('ipad-password-manager.html');for(let i=1;i<=5;i++)expect(h).toContain(`ipad-password-manager-A${i}.html`);
});
test('task content and privacy safeguards',()=>{
 for(const [i,terms] of [[1,['Welches Problem','außer Passwörtern']],[2,['Chrome und Firefox','Starke Passwörter vorschlagen','Codes konfigurieren in:']],[3,['signup/LGGFE4Y','@grg23vbs.ac.at','Sichern &amp; eingeben','Log out','Touch ID']],[4,['grg23vbs-1.edclub.com','Kein sichtbares Passwort']],[5,['Aktuelles Passwort','Schlüssel-Symbol','Passwort kopieren','Nur in Passwörter zu speichern, ändert dein Untis-Passwort noch nicht','eigenen Handy','Kein sichtbares Passwort']]]){
 const h=read(`ipad-password-manager-A${i}.html`);for(const t of terms)expect(h).toContain(t);expect(h).toContain('data-lang="en"');if(i>2)expect(h).toContain('Nie Passwörter oder geheime Codes teilen!');expect(h).not.toContain('öffentliche Website');
 }
});
test('all local links and images resolve; copy pages have absolute links',()=>{
 for(const f of fs.readdirSync(dir).filter(f=>f.startsWith('ipad-password-manager')&&f.endsWith('.html'))){
 const h=read(f);for(const [,u] of h.matchAll(/(?:href|src)="([^"]+)"/g)){
 if(u.startsWith('https://pnorthup.me/grg23/'))expect(fs.existsSync(path.join(root,u.split('/grg23/')[1]))).toBe(true);
 else if(!u.startsWith('https:'))expect(fs.existsSync(path.resolve(dir,u))).toBe(true);
 if(f.includes('OneNote'))expect(u).toStartWith('https:');
 }
 }
});

test('short warning and matching copy instructions on every page',()=>{
 for(let i=0;i<=5;i++){
 const name='ipad-password-manager'+(i?'-A'+i:'');const h=read(name+'.html');
 expect(h).not.toContain('Geheim bleibt geheim');expect(h).not.toContain('upload form');
 for(const [lang,suffix] of [['de',''],['en','-EN']]){
 const section=h.match(new RegExp('<section data-lang="'+lang+'">([\\s\\S]*?)</section>'))[1];
 const copy=read(name+'-OneNote'+suffix+'.html');
 const list=section.match(/<(?:ol|ul)>[\s\S]*?<\/(?:ol|ul)>/)?.[0];if(list)expect(stripBlanks(copy)).toContain(list);
 expect(copy).not.toContain('public website');expect(copy).not.toContain('persönlichen Aufgabenbereich');
 }
 }
});

test('A1 uses bullets without double numbering in both languages and copy pages',()=>{
 for(const suffix of ['', '-OneNote', '-OneNote-EN']){
 const h=read('ipad-password-manager-A1'+suffix+'.html');
 expect(h).toContain('<ul><li>');expect(h).not.toMatch(/screenshot/i);expect(h).not.toContain('geheime Codes');expect(h).not.toContain('secret codes');
 expect(h).not.toMatch(/<ol><li>(?:Schau mit uns|Watch)/);
 expect(h).toContain('<strong>1. ');expect(h).toContain('<strong>2. ');
 }
});

test('A2 qualifies optional browsers and requests settings screenshot',()=>{
 for(const suffix of ['', '-OneNote', '-OneNote-EN']){
 const h=read('ipad-password-manager-A2'+suffix+'.html');
 expect(h).not.toMatch(/geheime Codes|secret codes/i);
 expect(h).toMatch(/<h2>(Meine Arbeit|My work)<\/h2>/);expect(h).toMatch(/screenshot/i);
 expect(h).toContain(suffix==='-OneNote-EN'?'Chrome and Firefox (if installed)':'Chrome und Firefox (falls installiert)');
 expect(h).toContain('images/password-manager/autofill.png');
 }
});

test('A3 opens the signup link through OneNote and restores two windows',()=>{
 for(const suffix of ['', '-OneNote', '-OneNote-EN']){
 const h=read('ipad-password-manager-A3'+suffix+'.html');
 for(const term of ['<strong>Öffnen</strong>','Sign up | Gymnasium Draschestraße','Dock','OneNote','Safari'])expect(h).toContain(term);
 expect(h).not.toContain('Already have one?');expect(h).not.toContain('Du hast schon eines?');
 const text=suffix==='-OneNote-EN'?'this link here':'diesen Link hier';
 expect(h).toContain('href="https://grg23vbs-1.edclub.com/signup/LGGFE4Y"><strong>'+text+'</strong></a>');
 expect(h).toContain(suffix==='-OneNote-EN'?'half-size window':'LINKEN Bildschirmrand');
 }
});

test('A4 shows the saved-account example and simple opaque Markup instructions',()=>{
 for(const suffix of ['', '-OneNote', '-OneNote-EN']){
 const h=read('ipad-password-manager-A4'+suffix+'.html');
 expect(h).toContain('images/password-manager/saved-edclub.png');
 expect(h).not.toContain('Example image coming soon');expect(h).not.toContain('Beispielbild folgt');
 for(const text of suffix==='-OneNote-EN'?['Markup','thick pen','highlighter','+ → Add Shape','filled rectangle']:['Markieren','dicken Stift','Textmarker','+ → Form hinzufügen','ausgefülltes Rechteck'])expect(h).toContain(text);
 }
});

test('A4 includes the numbered Markup screenshot in web and copy versions',()=>{
 for(const suffix of ['', '-OneNote', '-OneNote-EN']){
 const h=read('ipad-password-manager-A4'+suffix+'.html');
 expect(h).toContain('images/password-manager/markup-cover.png');
 expect(h).toContain('width="600" height="451" style="width:600px;height:451px;"');
 expect(h).toContain(suffix==='-OneNote-EN'?'Markup → plus → rectangle':'Markieren → Plus → Rechteck');
 }
});

test('dated headings and direct OneNote task links',()=>{
 for(const f of fs.readdirSync(dir).filter(f=>f.startsWith('ipad-password-manager')&&f.endsWith('.html'))){
 const h=read(f);expect(h).toContain('<title>(11./15./18. Dez., passwords) ');
 for(const m of h.matchAll(/<h1(?: [^>]*)?>([^<]*)/g))expect(m[1]).toStartWith('(11./15./18. Dez., passwords) ');
 }
 const h=read('ipad-password-manager.html');for(let i=1;i<=5;i++)for(const suffix of ['','-EN'])expect(h).toContain('href="ipad-password-manager-A'+i+'-OneNote'+suffix+'.html"');
});
test('A3 has a separate second step for novice window users and four new screenshots',()=>{
 for(const suffix of ['', '-OneNote', '-OneNote-EN']){
 const h=read('ipad-password-manager-A3'+suffix+'.html');
 const material=h.includes('<section data-lang="de">')?h.split('<section data-lang="de">')[1]:h;const list=material.match(/<ol>([\s\S]*?)<\/ol>/)[1];const items=[...stripBlanks(list).matchAll(/<li>([\s\S]*?)<\/li>/g)];expect(items.length).toBe(6);
 expect(items[1][1]).toContain('Dock');expect(items[1][1]).toContain('onenote-left-window.png');
 for(const name of ['onenote-open-link','onenote-left-window','edclub-logout','edclub-autofill'])expect(h).toContain(name+'.png');
 expect(items[5][1]).toContain('Passwort ausfüllen');expect(items[5][1]).toContain('Log In');
 }
});

test('A4 uses four steps with app search and editing last',()=>{
 for(const suffix of ['', '-OneNote', '-OneNote-EN']){
 let h=read('ipad-password-manager-A4'+suffix+'.html');if(!suffix)h=h.split('<section data-lang="de">')[1];
 const list=h.match(/<ol>([\s\S]*?)<\/ol>/)[1];const items=[...stripBlanks(list).matchAll(/<li>([\s\S]*?)<\/li>/g)];expect(items.length).toBe(4);
 expect(items[0][1]).toContain('passwörter');expect(items[1][1]).toContain('passwords-interface.png');
 expect(items[2][1]).toBe(suffix==='-OneNote-EN'?'Take a screenshot of the EdClub entry.':'Mache einen Screenshot des EdClub-Eintrags.');
 expect(items[3][1].indexOf('markup-cover.png')).toBeLessThan(items[3][1].indexOf('saved-edclub.png'));
 }
});

test('A5 has eight simple steps with saved-old-password and login checks',()=>{
 for(const suffix of ['', '-OneNote', '-OneNote-EN']){
 let h=read('ipad-password-manager-A5'+suffix+'.html');if(!suffix)h=h.split('<section data-lang="de">')[1];
 const list=h.match(/<ol>([\s\S]*?)<\/ol>/)[1];const items=[...stripBlanks(list).matchAll(/<li>([\s\S]*?)<\/li>/g)].map(m=>m[1]);expect(items.length).toBe(8);
 expect(items[0]).toContain('Untis (App)');expect(items[1]).toContain('untis-fill-old.png');
 for(const term of ['Bluetooth','Automatisch ausfüllen','Passwörter','Touch ID','untis-key-icon.png','untis-autofill-menu.png'])expect(items[2]).toContain(term);
 for(const term of ['ⓘ','Passwort kopieren','Bearbeiten','Neues Passwort erstellen','untis-mini-password-window.png','untis-copy-password.png'])expect(items[3]).toContain(term);
 for(const term of ['Notizen','Einsetzen','untis-save-old.png'])expect(items[4]).toContain(term);
 expect(items[5]).toContain('untis-new-suggestion.png');expect(items[5]).toContain('✓');
 for(const term of ['Passwort kopieren','‹','×','Neues Passwort','Passwort bestätigen','Aktualisieren','untis-paste-twice.png'])expect(items[6]).toContain(term);
 for(const term of ['Passwörter','Untis/WebUntis','Abmelden'])expect(items[7]).toContain(term.replace('Untis/WebUntis',suffix==='-OneNote-EN'?'Untis/WebUntis':'Untis-/WebUntis'));
 expect(items[7]).toContain(suffix==='-OneNote-EN'?'no password or notes':'kein Passwort und keine Notizen');
 expect(h).not.toContain('Example image coming soon');expect(h).not.toContain('Beispielbild folgt');
 }
});

test('A5 captions point up to their images and use step labels',()=>{
 for(const suffix of ['', '-OneNote', '-OneNote-EN']){
 const h=read('ipad-password-manager-A5'+suffix+'.html');
 const languages=suffix?[(suffix==='-OneNote-EN'?'Image':'Bild')]:['Bild','Image'];
 for(const lang of languages)for(const label of ['2','3a','3b','4a','4b','5','6','7'])expect(h).toContain('</a></p><p>↑ '+lang+' '+label+': ');
 }
 expect(read('ipad-password-manager-A5-OneNote-EN.html')).toContain('↑ Image 3a: Key icon for “Neues Passwort”.');
 expect(read('ipad-password-manager-A5-OneNote-EN.html')).toContain('↑ Image 3b: No key icon: long-press the field → Automatisch ausfüllen → Passwörter.');
});
