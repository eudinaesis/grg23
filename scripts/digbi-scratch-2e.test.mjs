import { test, expect } from 'bun:test';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dir, '..');
const indexPath = path.join(root, '2e-dgb/index.html');
const lessonPath = path.join(root, '2e-dgb/Einstieg-in-Scratch.html');
const index = readFileSync(indexPath, 'utf8');
const lesson = readFileSync(lessonPath, 'utf8');
const text = html => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');

test('index adds Scratch as lesson four and preserves earlier links', () => {
  const list = index.match(/<ul class="lesson-list">([\s\S]*?)<\/ul>/)?.[1] ?? '';
  const links = [...list.matchAll(/<li>\s*<a href="([^"]+)">([\s\S]*?)<\/a>\s*<\/li>/g)];
  expect(links).toHaveLength(6);
  expect(links.slice(0, 3).map(x => x[1])).toEqual(['Biber-der-Informatik.html', 'faktencheck-mit-ki/stunde-2/', 'DigBi-Algorithmen-1.html']);
  expect(links[3][1]).toBe('Einstieg-in-Scratch.html');
  expect(text(links[3][2])).toContain('4. Einstieg in Scratch');
  expect(links[4][1]).toBe('Scratch-2-mit-TurboWarp.html');
  expect(text(links[4][2])).toContain('5. Scratch #2: mit TurboWarp!');
  expect(links[5][1]).toBe('Scratch-Konzepte-18-Dez.html');
  expect(text(links[5][2])).toContain('6. Scratch verstehen');
  expect(index).not.toContain('scratch/');
  expect(lesson).not.toContain('scratch/');
  for (const file of ['Biber-der-Informatik.html', 'DigBi-Algorithmen-1.html', 'scratch/index.html', 'faktencheck-mit-ki/index.html', 'faktencheck-mit-ki/stunde-2/index.html']) {
    expect(existsSync(path.join(root, '2e-dgb', file))).toBe(true);
  }
});

test('lesson guides both languages through Scratch and Teams submission', () => {
  expect(lesson).toContain('<h1 data-lang="de">4. Einstieg in Scratch</h1>');
  expect(lesson).toContain('<h1 data-lang="en">4. Introduction to Scratch</h1>');
  expect(lesson).toContain('Moodle-App');
  expect(lesson).toContain('Moodle app');
  expect(lesson).not.toContain('DigBi-App');
  expect((lesson.match(/Einstieg in Scratch \| 1 - Animierte Karte/g) || []).length).toBe(2);
  expect(lesson).toContain('drei Kurse');
  expect(lesson).toContain('three “Einstieg in Scratch” courses');
  expect(lesson).toContain('gemeinsam'); expect(lesson).toContain('together');
  expect(lesson).toContain('0 (stumm)'); expect(lesson).toContain('0 (mute)');
  expect(lesson).toContain('Person neben dir'); expect(lesson).toContain('person next to you');
  for (const value of ['drei Screenshots', 'three screenshots', 'Katze, Ballon und Kuchen (Torte)', 'cat, balloon and cake', 'alle Code-Blöcke dieser Figur', 'all of that figure’s code blocks']) expect(lesson).toContain(value);
  expect(lesson).toContain('Datei → Auf deinem Computer speichern');
  expect(lesson).toContain('Always download the .sb3 file both as a backup');
  expect(lesson).not.toContain('Without a Scratch account, download the file to the iPad');
  expect((lesson.match(/scratch-kuchen-vorname1-vorname2\.sb3/g) || []).length).toBe(2);
  expect(lesson).toContain('Nachnamens-Anfangsbuchstaben'); expect(lesson).toContain('last-name initials');
  expect(lesson).toContain('nicht doppelt anhängen'); expect(lesson).toContain('do not add the extension twice');
  expect(lesson).toContain('Lass den TurboWarp-Tab offen, bis du die heruntergeladene Datei gefunden hast.');
  expect(lesson).toContain('Keep the TurboWarp tab open until you have found the downloaded file.');
  expect(lesson).toContain('alle vier Dateien'); expect(lesson).toContain('all four files');
  expect(lesson).toContain('Teams'); expect(lesson).toContain('Abgeben'); expect(lesson).toContain('Abgegeben');
  expect(lesson).toContain('Erst wenn alles fertig und abgegeben ist'); expect(lesson).toContain('Only after everything is finished and turned in');
});

test('visible dated TurboWarp updates preserve existing projects and partner work', () => {
  const banner = lesson.match(/<aside id="turbowarp-update"[\s\S]*?<\/aside>/)?.[0] ?? '';
  expect(banner).toContain('UPDATE · 8. Dezember: TurboWarp statt Scratch');
  expect(banner).toContain('UPDATE · December 8: TurboWarp instead of Scratch');
  expect(lesson.indexOf(banner)).toBeLessThan(lesson.indexOf('<section class="tutorial">'));
  expect(banner).toContain('https://turbowarp.org/editor');
  expect(banner).toContain('Speichert zuerst euer vorhandenes Scratch-Projekt als .sb3');
  expect(banner).toContain('Do not start over or close the original tab');
  expect(banner).toContain('../general/TurboWarp-Speichern.html#wiederherstellung');
  expect(lesson.match(/<strong>UPDATE:<\/strong>/g)?.length).toBe(4);
  expect(lesson).toContain('TurboWarp needs no account, but cannot save to a Scratch account');
  expect(lesson).toContain('with a partner');
  expect(lesson).not.toContain('Zauberwald');
  expect(lesson).not.toMatch(/href="https?:\/\/(?:www\.)?scratch\.mit\.edu/);
});

test('breadcrumb and guide link use resolving relative paths', () => {
  expect(lesson).toContain('<nav class="breadcrumb site-breadcrumb"');
  const hrefs = [...lesson.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
  const guide = hrefs.find(h => h.includes('?lang=de#moodle'));
  expect(guide).toBeTruthy();
  const [filePart] = decodeURIComponent(guide.split('?')[0]).split('#');
  expect(existsSync(path.resolve(path.dirname(lessonPath), filePart))).toBe(true);
});
