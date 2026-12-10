import {test,expect} from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dir,'..'),dir=path.join(root,'1c-dgb');
const read=n=>fs.readFileSync(path.join(dir,n),'utf8');
test('index links numbered lesson and all five tasks exist',()=>{
 expect(read('index.html')).toContain('5. iPad password manager');
 const h=read('ipad-password-manager.html');for(let i=1;i<=5;i++)expect(h).toContain(`ipad-password-manager-A${i}.html`);
});
test('task content and privacy safeguards',()=>{
 for(const [i,terms] of [[1,['Welches Problem','einfache Liste']],[2,['Chrome und Firefox','Starke Passwörter vorschlagen','Codes konfigurieren in:']],[3,['signup/LGGFE4Y','@grg23vbs.ac.at','Sichern &amp; eingeben','Logout','Touch ID']],[4,['grg23vbs-1.edclub.com','KEIN sichtbares Passwort']],[5,['Aktuelles Passwort','Schlüssel-Symbol','ⓘ → Bearbeiten','ändert dein Untis-Passwort noch nicht','eigenen Handy','KEIN sichtbares Passwort']]]){
 const h=read(`ipad-password-manager-A${i}.html`);for(const t of terms)expect(h).toContain(t);expect(h).toContain('data-lang="en"');expect(h).toContain('persönlichen Aufgabenbereich');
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
