import { test, expect } from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const page = read('1c-dgb/ipad-arbeit.html');
const print = read('1c-dgb/ipad-arbeit-Anleitung.html');
const worksheet = read('1c-dgb/ipad-arbeit-Arbeitsblatt.html');
const question = 'Was passiert, wenn du dein iPad mehrmals vergisst oder der Akku mehrmals leer ist?';
function run(command, args) {
  const result = spawnSync(command, args, { cwd: root, encoding: 'utf8' });
  expect(result.status).toBe(0);
  return result.stdout;
}
test('1C has its own worksheet links, filenames, class labels and Teams destination', () => {
  for (const html of [page, print]) {
    expect(html).toContain('1C');
    expect(html).toContain('1c-ipad-vorname-nachname');
    expect(html).toContain('iPad-Arbeit: PDF hier hochladen!');
    expect(html).toContain('Abgeben');
    expect(html).toContain('Abgegeben');
    expect(html).toContain('Warte leise');
    expect(html).not.toContain('1d-ipad');
    expect(html).not.toContain('>1D');
    expect(html).toContain('src="images/ipad-arbeit/arbeitsblatt-qr.png"');
  }
  expect(read('1c-dgb/index.html')).toContain('href="ipad-arbeit.html"');
  for (const label of ['Files (Dateien)', 'Assignments (Aufgaben)', 'Turn in (Abgeben)', 'Show More (Mehr anzeigen)']) expect(page).toContain(label);
});
test('shared rules are lenient only for a first equipment/battery lapse and 1C asks the exact repeated-lapse question', () => {
  const rules = read('general/iPad-Regeln.html');
  expect(rules).toContain('Wenn du etwas mehrmals vergisst oder der Akku mehrmals leer ist');
  expect(rules).toContain('forget equipment more than once');
  expect(rules).not.toContain('Fehlt etwas oder ist der Akku leer');
  expect(rules).toContain('Wenn wir dich mehrmals an');
  expect(worksheet).toContain('Wenn ich mein iPad vergesse …');
  expect(worksheet).toContain(question);
  expect(page).toContain(question);
  expect(page).toContain('repeatedly forget your iPad');
});
test('1C page, print and worksheet have working local resources', () => {
  for (const file of ['1c-dgb/ipad-arbeit.html', '1c-dgb/ipad-arbeit-Anleitung.html', '1c-dgb/ipad-arbeit-Arbeitsblatt.html']) {
    for (const match of read(file).matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|#|data:|mailto:)/.test(match[1])) continue;
      expect(fs.existsSync(new URL(match[1], `file://${path.join(root, file)}`).pathname)).toBe(true);
    }
  }
});
test('1C index numbers the existing assignments 1–3 in both languages without reordering', () => {
  const index = read('1c-dgb/index.html');
  const entries = [...index.matchAll(/<li><a href="([^"]+)"><span data-lang="de">([^<]+)<\/span><span data-lang="en">([^<]+)<\/span><\/a><\/li>/g)];
  expect(entries.slice(0, 3).map(entry => entry[1])).toEqual(['EVA-Prinzip.html', 'Biber-der-Informatik.html', 'ipad-arbeit.html']);
  for (const [i, entry] of entries.entries()) {
    expect(entry[2]).toStartWith(`${i + 1}. `);
    expect(entry[3]).toStartWith(`${i + 1}. `);
  }
});
test('1C part 7 links missing notebooks to the shared Teams guide in the correct language', () => {
  const guide = '../general/OneNote-Kursnotizbuch-iPad.html';
  const task = page.slice(page.indexOf('id="onenote"'));
  for (const lang of ['de', 'en']) expect(task).toContain(`href="${guide}?lang=${lang}"`);
  expect(task).toContain('Fehlt das gesuchte Notizbuch in der OneNote-App');
  expect(task).toContain('Open it through Teams first');
  expect(task).toContain('Fehlt es auch in Teams, frage die Lehrperson.');
  expect(task).toContain('If it is missing in Teams too, ask your teacher.');
  expect(task).toContain('mache mit Schritt 3 weiter');
  expect(task).toContain('continue with step 3');
  const printedTask = print.slice(print.indexOf('id="onenote"'));
  expect(printedTask).toContain('href="https://pnorthup.me/grg23/general/OneNote-Kursnotizbuch-iPad.html?lang=de"');
  expect(printedTask).toContain('Fehlt das Heft auch unter');
  expect(printedTask).toContain('pnorthup.me/grg23 → Allgemeine Anleitungen → OneNote am iPad');
  expect(printedTask).toContain('Danach weiter mit Schritt 3.');
  for (const html of [task, printedTask]) {
    expect(html).toContain('anderes Fach als DGB');
    expect(html).toContain('Weitere Notizbücher');
    expect(html).toContain('hänge dein Bildschirmfoto an');
    expect(html).toContain('nicht die bereits abgegebene PDF-Aufgabe');
  }
});
test('1C printed part 7 includes a working guide link and safe footer clearance on both sides', () => {
  const pdf = '1c-dgb/ipad-arbeit-Anleitung.pdf';
  const text = run('pdftotext', ['-f', '2', '-l', '2', pdf, '-']).replace(/\s+/g, ' ');
  for (const label of ['Öffne es zuerst über Teams (Anleitung).', 'Allgemeine Anleitungen', 'OneNote am iPad', 'Danach weiter mit Schritt 3.']) expect(text).toContain(label);
  expect(run('pdfinfo', ['-url', pdf])).toContain('https://pnorthup.me/grg23/general/OneNote-Kursnotizbuch-iPad.html?lang=de');
  const pages = [...run('pdftotext', ['-bbox', pdf, '-']).matchAll(/<page\b[^>]*>([\s\S]*?)<\/page>/g)];
  expect(pages).toHaveLength(2);
  for (const [, page] of pages) {
    const words = [...page.matchAll(/<word xMin="[^"]+" yMin="([^"]+)" xMax="[^"]+" yMax="([^"]+)">([^<]+)<\/word>/g)];
    const footer = words.find(word => word[3] === 'Seite');
    expect(footer).toBeDefined();
    const footerTop = Number(footer[1]);
    const body = words.filter(word => Math.abs(Number(word[1]) - footerTop) > 0.1);
    const bodyBottom = Math.max(...body.map(word => Number(word[2])));
    expect(footerTop - bodyBottom).toBeGreaterThan(14);
  }
});
test('1C download QR targets 1C, instruction PDF is two A4 sides and worksheet is one A4 page', () => {
  expect(run('zbarimg', ['--quiet', '1c-dgb/images/ipad-arbeit/arbeitsblatt-qr.png']).trim()).toBe('QR-Code:https://pnorthup.me/grg23/1c-dgb/ipad-arbeit-Arbeitsblatt.pdf');
  for (const [file, count] of [['1c-dgb/ipad-arbeit-Anleitung.pdf', 2], ['1c-dgb/ipad-arbeit-Arbeitsblatt.pdf', 1]]) {
    const info = run('pdfinfo', [file]);
    expect(info).toMatch(new RegExp(`^Pages:\\s+${count}$`, 'm'));
    expect(info).toMatch(/^Page size:.*\(A4\)$/m);
    const text = run('pdftotext', [file, '-']).replace(/\s+/g, ' ');
    expect(text).toContain('1C');
    expect(text).not.toContain('1D');
    if (count === 1) expect(text).toContain(question);
    else for (const label of ['1c-ipad-vorname-nachname', 'Dock', 'Downloads', 'iPad-Arbeit: PDF hier hochladen!', 'Abgegeben']) expect(text).toContain(label);
  }
});
