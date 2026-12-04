import { test, expect } from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const h=fs.readFileSync(path.join(root,'1d-dgb/ipad-passwoerter.html'),'utf8');
test('new 1D lesson keeps split-screen, Control Centre, earlier page-2 worksheet and Teams in order',()=>{
 let prior=-1;for(const id of ['fenster','kontrollzentrum','passwoerter','abgeben']){const i=h.indexOf(`id="${id}"`);expect(i).toBeGreaterThan(prior);prior=i;}
 for(const label of ['Safari bleibt links','Dateien','Apps als Fenster','Steuerelement hinzufügen','Stromsparmodus','Fokus','Dunkelmodus','href="Passwoerter-Teil-1-Arbeitsblatt.pdf"','Seite 1 musst du heute nicht noch einmal bearbeiten','Aufgaben 4–7','Seite 2','Arbeit hinzufügen / Anfügen','Abgeben','Abgegeben','Keine echten Passwörter'])expect(h).toContain(label);
 expect(h).not.toContain('DGB 1A');expect(h).not.toContain('(NOR)');
 expect(fs.readFileSync(path.join(root,'1d-dgb/index.html'),'utf8')).toContain('8. More iPad work and passwords');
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
