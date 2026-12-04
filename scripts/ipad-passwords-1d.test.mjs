import { test, expect } from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const h=fs.readFileSync(path.join(root,'1d-dgb/ipad-passwoerter.html'),'utf8');
test('new 1D lesson keeps split-screen, Control Centre, earlier page-2 worksheet and Teams in order',()=>{
 let prior=-1;for(const id of ['fenster','kontrollzentrum','favoriten','passwoerter','abgeben']){const i=h.indexOf(`id="${id}"`);expect(i).toBeGreaterThan(prior);prior=i;}
 for(const label of ['Safari bleibt links','Dateien','Apps als Fenster','Steuerelement hinzufügen','Stromsparmodus','Fokus','Dunkelmodus','href="Passwoerter-Teil-1-Arbeitsblatt.pdf"','Seite 1 musst du heute nicht noch einmal bearbeiten','Aufgaben 4–7','Seite 2','Arbeit hinzufügen / Anfügen','Abgeben','Abgegeben','Keine echten Passwörter'])expect(h).toContain(label);
 expect(h).not.toContain('DGB 1A');expect(h).not.toContain('(NOR)');
 expect(fs.readFileSync(path.join(root,'1d-dgb/index.html'),'utf8')).toContain('8. iPad work (split-screen, control-centre, favorites) &amp; passwords');
});
test('every activity ends with screenshot upload to its matching Teams assignment and Abgeben',()=>{
 for(const id of ['fenster','kontrollzentrum','favoriten','passwoerter']){
  const activity=h.match(new RegExp(`<article[^>]*id="${id}"[^>]*>([\\s\\S]*?)<\\/article>`))?.[1];
  expect(activity).toBeDefined();
  const evidence=activity.slice(activity.indexOf(`data-evidence-for="${id}"`));
  for(const label of ['Screenshot','Teams','Abgeben','Abgegeben','data-lang="de"','data-lang="en"'])expect(evidence).toContain(label);
 }
 expect(h).toContain('UND die ganze ausgefüllte PDF');
 expect(h).toContain('Nicht alle Screenshots gesammelt in nur eine Aufgabe');
 expect(h).toContain('id="screenshot-hilfe"');
});
test('Favorites task saves both class and Digbi to Favoriten, not another bookmarks folder',()=>{
 const fav=h.match(/<article[^>]*id="favoriten"[^>]*>([\s\S]*?)<\/article>/)?.[1];
 for(const label of ['https://pnorthup.me/grg23/1d-dgb/','https://pro.digbi.net/','GRG23 – 1D DGB','Zu Favoriten hinzufügen','als Speicherort ausdrücklich <strong>Favoriten</strong>','Favorites (Favoriten)','Favoriten-Ansicht'])expect(fav).toContain(label);
});
test('Favorites are also accessible through the Safari left sidebar in DE and EN',()=>{
 for(const label of ['id="safari-seitenleiste"','rechten Safari-Arbeitsfenster','Seitenleisten-Symbol','Lesezeichen</strong> (Buch-Symbol)','Gesichert','Ordner <strong>Favoriten</strong>','sidebar (Seitenleiste)','Bookmarks (Lesezeichen)','Saved (Gesichert)','start page or sidebar'])expect(h).toContain(label);
});
test('English preserves German UI labels and all local links/fragments resolve',()=>{
 for(const s of ['Files (Dateien)','Preview (Vorschau)','Save to Files (In Dateien sichern)','Turn in (Abgeben)'])expect(h).toContain(s);
 for(const m of h.matchAll(/(?:href|src)="([^"]+)"/g)){
  const u=m[1];if(/^https?:/.test(u))continue;
  if(u.startsWith('#')){expect(h).toContain(`id="${u.slice(1)}"`);continue;}
  const target=new URL(u,`file://${path.join(root,'1d-dgb/ipad-passwoerter.html')}`);
  expect(fs.existsSync(target.pathname)).toBe(true);
 }
});
