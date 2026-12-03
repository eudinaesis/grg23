/**
 * @summary Render 1D (default), 1C or 1A iPad instruction PDFs from HTML; optionally also render the worksheet.
 * @usage bun scripts/render-ipad-1d.mjs [1a|1c|1d] [--worksheet]
 * @requires weasyprint, pdfinfo, pdftotext
 */
import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const className = process.argv[2] || '1d';
if (!['1a', '1c', '1d'].includes(className)) throw new Error('Choose 1a, 1c or 1d.');
const source = `${className}-dgb/ipad-arbeit-Anleitung.html`;
const output = `${className}-dgb/ipad-arbeit-Anleitung.pdf`;
function run(command, args) {
  const result = spawnSync(command, args, { cwd: root, encoding: 'utf8' });
  if (result.error || result.status !== 0) throw new Error(result.error?.message || result.stderr);
  return result.stdout;
}
run('weasyprint', [source, output]);
const info = run('pdfinfo', [output]);
if (!/^Pages:\s+2$/m.test(info) || !/^Page size:.*\(A4\)$/m.test(info)) {
  throw new Error(`Instructions must remain exactly two A4 pages:\n${info}`);
}
const text = run('pdftotext', [output, '-']).replace(/\s+/g, ' ');
const classInstructions = className === '1a'
  ? ['Wir wiederholen heute einiges aus der letzten Stunde.', 'die von der Lehrperson genannte Aufgabe', '8 · EVA aus Lektion 7 weiterbearbeiten', 'bestätigten OneNote-Abgabe', '1a-eva-vorname-nachname.pdf', 'PDF vom Dienstag', 'EVA-PDF vom Freitag', 'Keine neue leere PDF herunterladen', 'überschreiben', 'Drei verschiedene Arbeiten:']
  : ['iPad-Arbeit: PDF hier hochladen!'];
const savedFilename = className === '1a' ? '1a-dienstag-vorname-nachname' : `${className}-ipad-vorname-nachname`;
for (const expected of ['Warte leise', 'Mehr anzeigen', 'In Dateien sichern', savedFilename, 'Dock', 'Downloads', 'Markieren', ...classInstructions, 'Abgeben', 'Abgegeben', 'Seite 1 / 2', 'Seite 2 / 2', '7 · OneNote', 'OneNote-App', 'vorname.nachname@grg23vbs.ac.at', 'Windows-Passwort', 'anderes Fach als DGB', 'Namen des Kursnotizbuchs', 'obere Taste und eine Lautstärketaste', 'hänge dein Bildschirmfoto an', 'Dein Passwort bleibt geheim.']) {
  if (!text.includes(expected)) throw new Error(`Missing PDF instruction: ${expected}`);
}
if (/Öffne nie zwei Apps nebeneinander|Never open two apps side by side/i.test(text)) throw new Error('Outdated absolute multitasking prohibition in PDF.');
const back = run('pdftotext', ['-f', '2', '-l', '2', output, '-']).replace(/\s+/g, ' ');
for (const expected of ['7 · OneNote', 'hänge dein Bildschirmfoto an', 'Dein Passwort bleibt geheim.', 'Seite 2 / 2']) {
  if (!back.includes(expected)) throw new Error(`Missing or clipped OneNote task on back: ${expected}`);
}
if (className === '1a') {
  for (const expected of ['8 · EVA aus Lektion 7 weiterbearbeiten', '1a-eva-vorname-nachname.pdf', 'Keine neue leere PDF herunterladen']) {
    if (!back.includes(expected)) throw new Error(`Missing or clipped lesson-7 continuation on back: ${expected}`);
  }
}
console.log(`${output}: two A4 pages; all ${className === '1a' ? 'eight' : 'seven'} tasks and footer verified.`);
if (process.argv.includes('--worksheet')) {
  const worksheet = `${className}-dgb/ipad-arbeit-Arbeitsblatt`;
  run('weasyprint', [`${worksheet}.html`, `${worksheet}.pdf`]);
  const worksheetInfo = run('pdfinfo', [`${worksheet}.pdf`]);
  if (!/^Pages:\s+1$/m.test(worksheetInfo) || !/^Page size:.*\(A4\)$/m.test(worksheetInfo)) throw new Error('Worksheet must remain one A4 page.');
  const worksheetText = run('pdftotext', [`${worksheet}.pdf`, '-']).replace(/\s+/g, ' ');
  if (!worksheetText.includes(className.toUpperCase())) throw new Error('Wrong worksheet class.');
  if (className === '1a' && !worksheetText.includes('1a-dienstag-vorname-nachname.pdf')) throw new Error('Missing Tuesday classroom filename on 1A worksheet.');
  if (className === '1c' && !worksheetText.includes('Was passiert, wenn du dein iPad mehrmals vergisst oder der Akku mehrmals leer ist?')) throw new Error('Missing repeated-forgetting question.');
  console.log(`${worksheet}.pdf: one A4 page; class and question verified.`);
}
