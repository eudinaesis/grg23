import {test,expect} from 'bun:test';
import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(import.meta.dir,'..');
const names=fs.readdirSync(path.join(root,'1c-dgb')).filter(n=>n.startsWith('ipad-password-manager')&&n.endsWith('.html'));
const read=(cls,n)=>fs.readFileSync(path.join(root,cls,n),'utf8');
test('1D unit preserves its own dates, class-local copy and index lesson 9',()=>{
 expect(names.length).toBe(18);
 for(const name of names){const source=read('1c-dgb',name),copy=read('1d-dgb',name);expect(copy).toBe(source.replaceAll('1c-dgb','1d-dgb').replaceAll('1C','1D').replaceAll('(11./15./18. Dez., passwords)','(11. Dez., passwords)'));expect(copy).not.toContain('1c-dgb');
 for(const [,url] of copy.matchAll(/(?:src|href)="([^"]+)"/g)){
 if(url.startsWith('https://pnorthup.me/grg23/')){const relative=url.split('/grg23/')[1];expect(fs.existsSync(path.join(root,relative))).toBe(true);if(relative.startsWith('1d-dgb/images/password-manager/'))expect(fs.readFileSync(path.join(root,relative))).toEqual(fs.readFileSync(path.join(root,relative.replace('1d-dgb','1c-dgb'))));}
 else if(!url.startsWith('https:'))expect(fs.existsSync(path.resolve(root,'1d-dgb',url))).toBe(true);
 }
 }
 const index=read('1d-dgb','index.html');expect(index.match(/9\. Password managers/g)?.length).toBe(1);expect(index).toContain('href="ipad-password-manager.html"');
});
test('A1 video and revised question are present in both classes and copy languages',()=>{
 for(const cls of ['1c-dgb','1d-dgb'])for(const suffix of ['','-OneNote','-OneNote-EN']){
 const h=read(cls,'ipad-password-manager-A1'+suffix+'.html');expect(h).toContain('href="https://www.youtube.com/watch?v=3VbIEE_WdW0"');expect(h).not.toContain('einfache Liste');expect(h).not.toContain('better than a list');expect(h).toContain(suffix==='-OneNote-EN'?'What else can some password managers do besides save passwords?':'außer Passwörtern');
 }
});
test('A2 new settings screenshot, lettered substeps and work section',()=>{
 for(const cls of ['1c-dgb','1d-dgb'])for(const suffix of ['','-OneNote','-OneNote-EN']){
 const h=read(cls,'ipad-password-manager-A2'+suffix+'.html');expect(h).toContain('settings-small.png');expect(h).not.toContain('/settings.png');expect(h).toContain('<ol type="A">');expect(h).toMatch(/<h2>(Meine Arbeit|My work)<\/h2>/);expect(h).toContain('<p>&nbsp;</p>');expect(h).toMatch(/Screenshot der Passwort-\/Autofill-Einstellungen|screenshot of the password\/autofill settings/);
 }
});
test('A2–A4 captions point upwards and all OneNote pages include editable blank lines',()=>{
 for(const cls of ['1c-dgb','1d-dgb'])for(const name of names){const h=read(cls,name);
 if(name.includes('OneNote')){expect(h).toEndWith('<p>&nbsp;</p>'.repeat(16)+'</body></html>');expect(h.match(/<p>&nbsp;<\/p>/g).length).toBeGreaterThanOrEqual(20);expect(h).not.toContain('<script');expect(h).not.toContain('<link');}
 if(/-A[234]/.test(name)){const images=[...h.matchAll(/<\/a><\/p><p>([^<]*)<\/p>/g)];expect(images.length).toBeGreaterThan(0);for(const [,caption] of images)expect(caption).toMatch(/^↑ (Image|Bild) [1-6][ab]?: /);}
 }
});
