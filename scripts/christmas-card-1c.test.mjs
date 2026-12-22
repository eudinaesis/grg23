import {test,expect} from 'bun:test';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(import.meta.dir,'..'),dir=path.join(root,'1c-dgb'),read=n=>fs.readFileSync(path.join(dir,n),'utf8');
const names=['weihnachtskarte-22dez.html','weihnachtskarte-22dez-OneNote.html','weihnachtskarte-22dez-OneNote-EN.html'];
test('1C registers dated lesson 6, both language versions and OneNote links',()=>{
 const index=read('index.html');expect(index.match(/href="weihnachtskarte-22dez.html"/g)?.length).toBe(1);expect(index).toContain('6. (22. Dez.)');
 const h=read(names[0]);for(const l of ['de','en'])expect(h).toContain('section data-lang="'+l+'"');for(const copy of names.slice(1))expect(h).toContain('href="'+copy+'"');
 for(const name of names)expect(read(name)).toContain('(22. Dez.)');
});
test('lesson follows permission -> download -> import -> design -> export -> email',()=>{
 const h=read(names[0]);for(const lang of ['de','en']){const part=h.match(new RegExp('<section data-lang="'+lang+'">([\\s\\S]*?)</section>'))[1];let pos=-1;for(const id of ['bild','download','sketchbook','gestalten','export','outlook']){const current=part.indexOf('id="'+id+'-'+lang+'"');expect(current).toBeGreaterThan(pos);pos=current;}}
 for(const n of names){const h=read(n);for(const t of ['Pixabay','CC0','CC BY','Wilfredo Rodríguez','New from Image','Import Image','Text Tool','Export to Files','PNG','JPG','Outlook','Attach file','1c-weihnachtskarte-vorname.png','Gesendet'])expect(h).toContain(t);expect(h).toContain('https://creativecommons.org/publicdomain/zero/1.0/');expect(h).toMatch(/Pixabay Content License|Pixabay-Inhaltslizenz/);}
});
test('specific CC0 evidence, local download and safe account/address fallbacks',()=>{
 for(const n of names){const h=read(n);expect(h).toContain('Snow-covered_park_at_night_in_Quebec_City.jpg');expect(h).toContain('images/christmas-card/winter-park-cc0.jpg');expect(h).toContain('download="winterbild.jpg"');expect(h).toMatch(/kein Konto erstellen|Do not buy anything or create an account/);expect(h).toMatch(/Entwurf|draft/);expect(h).toMatch(/Nicht raten|Do not guess/);expect(h).toMatch(/keine private E-Mail-Adresse|no private email address/);expect(h).toMatch(/nicht nur einen iCloud-Link|not just an iCloud link/);}
});
test('copy pages match pupil content apart from heading styles and editable whitespace',()=>{
 const h=read(names[0]);const normalize=s=>s.replace(/<p>&nbsp;<\/p>/g,'').replace(/ style="font-family:[^"]*"/g,'');
 for(const [lang,name] of [['de',names[1]],['en',names[2]]]){const section=h.match(new RegExp('<section data-lang="'+lang+'">([\\s\\S]*?)</section>'))[1];const copy=read(name);expect(copy).toContain('html lang="'+lang+'"');expect(normalize(copy)).toContain(normalize(section));expect(copy).not.toContain('<script');expect(copy).not.toContain('<link');expect(copy).toContain('<p>&nbsp;</p>'.repeat(16));}
});
test('every local link/resource resolves and copy links survive pasting',()=>{
 for(const n of names)for(const [,url] of read(n).matchAll(/(?:href|src)="([^"]+)"/g)){
 if(url.startsWith('https://pnorthup.me/grg23/'))expect(fs.existsSync(path.join(root,url.split('/grg23/')[1]))).toBe(true);
 else if(!url.startsWith('https:'))expect(fs.existsSync(path.resolve(dir,url))).toBe(true);
 if(n.includes('OneNote'))expect(url).toStartWith('https:');
 }
});
test('all 1C password titles have revised dates and 1D remains unchanged',()=>{
 for(const n of fs.readdirSync(dir).filter(n=>n.startsWith('ipad-password-manager')&&n.endsWith('.html'))){expect(read(n)).toContain('(11./15./18. Dez., passwords)');expect(read(n)).not.toContain('(11. Dez., passwords)');expect(fs.readFileSync(path.join(root,'1d-dgb',n),'utf8')).toContain('(11. Dez., passwords)');}
});

test('Pixabay search is default, optional cookies rejected, free licence allowed and credit optional',()=>{
 for(const n of names){const h=read(n);
 expect(h).not.toContain('Quick start:');expect(h).not.toContain('Schnellstart:');
 expect(h).toMatch(/dein eigenes Bild|your own picture/);expect(h).toMatch(/Ablehnen \/ Alle ablehnen|Reject \/ Reject all/);
 expect(h).toMatch(/Dann ist es für deine Karte erlaubt|Then you may use it for your card/);
 expect(h).toMatch(/Bildnachweis freiwillig, aber gute Übung|Credit is optional under the Pixabay Content License, but good practice/);
 expect(h).toMatch(/Ersatzbild: nur wenn|Fallback: only if/);
 expect(h.indexOf('https://pixabay.com/images/search/christmas/')).toBeLessThan(h.indexOf('winter-park-cc0-preview.png'));
 expect(h).not.toContain('For this task, use an image clearly marked');
 expect(h).not.toContain('Für diese Aufgabe: Nimm ein klar als');
 expect(h).toContain(n.endsWith('-EN.html')?'pixabay-licence-en.png':'pixabay-licence-de.png');
 }
});

test('fallback is a non-religious winter landscape with current source and credit',()=>{
 for(const name of names){const h=read(name);expect(h).toContain('winter-park-cc0-preview.png');expect(h).toContain('Wilfredo Rodríguez (Wilfredor)');expect(h).toContain('Snow-covered_park_at_night_in_Quebec_City.jpg');expect(h).toMatch(/ohne religiöse Motive|no religious themes/);expect(h).not.toContain('teadrinker');expect(h).not.toContain('pixabay-angels');expect(h).not.toContain('Engel-Foto');expect(h).not.toContain('angel photo');expect(h).not.toContain('1852827');expect(h).toContain('width="600" height="372" style="width:600px;height:372px;"');}
});

test('pupil instructions stay short in both languages',()=>{
 const words=s=>s.replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').trim().split(/\s+/).filter(Boolean);
 for(const name of names.slice(1)){const body=read(name).match(/<body[^>]*>([\s\S]*?)<\/body>/)[1];expect(words(body).length).toBeLessThan(500);for(const [,item] of body.matchAll(/<li>([\s\S]*?)<\/li>/g))expect(words(item).length).toBeLessThanOrEqual(45);}
});
