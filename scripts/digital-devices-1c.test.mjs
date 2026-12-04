import { test } from 'bun:test';
import { readFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { strict as assert } from 'node:assert';

const page = readFileSync(new URL('../1c-dgb/Digitale-Endgeraete.html', import.meta.url), 'utf8');
const index = readFileSync(new URL('../1c-dgb/index.html', import.meta.url), 'utf8');
const pdfPath = new URL('../1c-dgb/Digitale-Endgeraete.pdf', import.meta.url);
const originalPdfHash = '666b7f235fa0ebacacedaf57a342e4a516fee27f9eb1fed089d28a7113cba7c8';

test('PDF is an unchanged one-page landscape copy of the supplied original', () => {
  const hash = createHash('sha256').update(readFileSync(pdfPath)).digest('hex');
  assert.equal(hash, originalPdfHash);
  const info = spawnSync('pdfinfo', [pdfPath.pathname], {encoding:'utf8'});
  assert.equal(info.status, 0);
  assert.match(info.stdout, /^Pages:\s+1$/m);
  assert.match(info.stdout, /^Page size:\s+841\.8 x 595\.4 pts \(A4\)$/m);
});
test('class index preserves lessons 1–3 and adds lesson 4', () => {
  const list = index.match(/<ul class="lesson-list">([\s\S]*?)<\/ul>/)[1];
  const entries = [...list.matchAll(/<li><a href="([^"]+)">/g)].map(m => m[1]);
  assert.deepEqual(entries.slice(0, 4), ['EVA-Prinzip.html', 'Biber-der-Informatik.html', 'ipad-arbeit.html', 'Digitale-Endgeraete.html']);
  assert.match(index, /4\. Digitale Endgeräte/);
  assert.match(index, /4\. Digital Devices/);
});
test('bilingual lesson retains the island choice, five-minute solo stage and early-finisher condition', () => {
  for (const phrase of ['1. Deine Insel-Wahl', '1. Your island choice', '2. Geräte vergleichen', '2. Compare the devices', '5 Minuten · Arbeite allein.', '5 minutes · Work alone.', 'vier Wochen', 'four weeks', 'genau EIN Gerät', 'exactly ONE device', 'Desktop-Computer', 'Laptop-Computer', 'Smartphone', 'Tablet/iPad', 'Du darfst niemanden bitten', 'You cannot ask anyone', 'Fernsehshow', 'TV show', 'der auch schon fertig ist', 'who has also finished', 'Denk danach schon über Aufgabe 2 nach', 'Then start thinking about Task 2']) assert.ok(page.includes(phrase), `missing ${phrase}`);
  assert.equal((page.match(/<article class="tutorial-step"/g) || []).length, 2);
  assert.match(page, /alt="[^"]*einsamen Insel[^"]*Four weeks on a desert island/s);
});
test('OneNote route uses screenshot labels, own class notebook and existing page for answers and notes', () => {
  for (const phrase of ['DGB-Kursnotizbuch', 'DGB class notebook', '„Handouts“', '“Handouts”', '„3. End devices“', '“3. End devices”', 'vorhandene Seite', 'existing page', 'Welches Gerät nimmst du mit? Warum?', 'Which device do you take? Why?', 'dieselbe OneNote-Seite', 'same OneNote page', 'images/digital-devices/find-onenote-page.webp']) assert.ok(page.includes(phrase), `missing ${phrase}`);
  assert.ok(page.indexOf('id="onenote-weg"') < page.indexOf('Früher fertig?'));
  assert.doesNotMatch(page, /Abgeben|Turn in|submit.*PDF|Teams-Aufgabe|neues Notizbuch|new notebook/i);
});
test('comparison is a class discussion across all four areas, with qualified mobile-network example', () => {
  for (const phrase of ['alle vier Geräte', 'all four devices', 'Wie sind sie gleich? Wie sind sie verschieden?', 'How are they alike? How are they different?', 'Eingabe:', 'Ausgabe:', 'Verarbeitung:', 'Speicher:', 'Input:', 'Output:', 'Processing:', 'Storage:', 'LTE/5G', 'Es sendet Daten', 'empfängt Daten', 'It sends data', 'receives data', 'telefonieren', 'phone calls', 'Manche Laptops und Tablets', 'Some laptops and tablets', 'WLAN ist nicht dasselbe wie das Handynetz.', 'Wi-Fi is not the same as a mobile phone network.', 'kurze Notizen', 'short notes']) assert.ok(page.includes(phrase), `missing ${phrase}`);
  assert.doesNotMatch(page, /<table\b/i);
});
test('all local assets and complete generated ancestor breadcrumbs resolve', () => {
  for (const match of page.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|#|data:|mailto:)/.test(match[1])) continue;
    assert.ok(existsSync(new URL(match[1], new URL('../1c-dgb/Digitale-Endgeraete.html', import.meta.url)).pathname), match[1]);
  }
  for (const phrase of ['site-breadcrumb:start', 'href="../index.html"', 'href="index.html"', 'aria-current="page"']) assert.ok(page.includes(phrase));
  for (const file of ['desert-island.webp', 'find-onenote-page.webp']) {
    const bytes = readFileSync(new URL('../1c-dgb/images/digital-devices/' + file, import.meta.url));
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    for (let offset=12; offset+8<=bytes.length;) {
      const chunk = bytes.toString('ascii', offset, offset+4);
      assert.ok(!['EXIF', 'XMP '].includes(chunk), 'No private image metadata');
      const size = bytes.readUInt32LE(offset+4);
      offset += 8 + size + size % 2;
    }
  }
});
