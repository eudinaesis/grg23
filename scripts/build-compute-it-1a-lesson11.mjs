/**
 * SCRIPT_JDOC:
 * {"summary":"Build bilingual 1A lesson 11 for 22 December: finish lesson 10, Compute-it and progress evidence.","domains":["class-materials"],"verbs":["build"],"nouns":["1A","lesson11","Compute-it"],"kind":"mutating","weight":"lightweight","role":"entrypoint"}
 */
import fs from 'node:fs';
import path from 'node:path';
export const root=path.resolve(import.meta.dir,'..');
export const slug='compute-it-22dez';
export const title='11. (NORTHUP GROUP) Fertigstellen & Compute-it · 22. Dezember';
const base='https://pnorthup.me/grg23/1a-dgb/';
const heading=l=>l==='de'?title:'11. (NORTHUP GROUP) Finish up & Compute-it · 22 December';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function content(l){return l==='de'?`
<p><span style="background-color:#ffff00;"><strong>Heute:</strong> Mindmap fertig machen. Dann spielen.</span></p>
<p class="wait"><strong>9:55 Uhr: Spielen stoppen → Screenshot → Teams.</strong></p>
<section class="lesson-step" id="fertig-de">
  <h2>1 · Mindmap fertig machen</h2>
  <p>Schon abgegeben? Weiter mit 2. Sonst nutze die Liste unten.</p>
  <p><a href="sketchbook-dateien-onedrive.html#dateien-de"><strong>Nur bei Bedarf: Genaue Schritte →</strong></a></p>
  <p>Nutze dein vorhandenes Bild. Kein neues Blatt. Ergänze fehlende Teile.</p>
  <ol>
    <li>Speichere die Mindmap als <strong>PNG direkt in Auf meinem iPad</strong>. Kein Unterordner.<br>Name: <strong>vorname-nachname-mindmap-dateien-1a.png</strong> – mit deinem eigenen Namen.</li>
    <li>Kopiere sie in <strong>Dateien: Bewegen → OneDrive → DGB → Kopieren</strong>. Nutze dein Schulkonto.</li>
    <li>Mache zwei Screenshots: Datei in <strong>Auf meinem iPad</strong> und in <strong>OneDrive → DGB</strong>.</li>
    <li><strong>Teams-Aufgabe zu Lektion 10:</strong> PNG und beide Screenshots anhängen → <strong>Abgeben</strong>. Prüfe <strong>Abgegeben</strong>.</li>
  </ol>
  <p>Lokal nur für diese Übung. Künftig: <strong>OneDrive → DGB</strong>. Das Original bleibt in Sketchbook.</p>
</section>
<section class="lesson-step" id="compute-de">
  <h2>2 · Compute-it spielen</h2>
  <p><a href="https://compute-it.toxicode.fr/" target="_blank" rel="noopener"><strong>Compute-it öffnen →</strong></a></p>
  <ol>
    <li>Lies den Code <strong>von oben nach unten</strong>. Du musst keinen Code schreiben.</li>
    <li><strong>right = rechts · left = links · up = oben · down = unten</strong></li>
    <li>Wische in der Mitte des Spielfelds in diese Richtung. <strong>Ein Wischen = ein Schritt.</strong> Mit Tastatur: Pfeiltasten.</li>
    <li>Wiederholung? Mache die Schritte so oft, wie der Code vorgibt.</li>
  </ol>
  <p>Zu klein? Öffne das Spiel im Vollbild. Sonst frage nach Hilfe.</p>
</section>
<section class="lesson-step" id="bonus-de">
  <h2>Bonus · Noch Zeit vor 9:55?</h2>
  <p>Erst Screenshot von Compute-it machen und in Fotos sichern. Dann wähle ein Spiel:</p>
  <ul>
    <li><a href="https://little-dot.toxicode.fr/" target="_blank" rel="noopener"><strong>Little Dot Adventure</strong></a>: Mit Befehlskarten zum orangen Feld.</li>
    <li><a href="https://silentteacher.toxicode.fr/" target="_blank" rel="noopener"><strong>Silent Teacher</strong></a>: Finde die Regel. Wähle die passende Antwort oder gib sie ein.</li>
  </ul>
  <p>Auch hier: Screenshot, wenn du aufhörst – spätestens um <strong>9:55</strong>.</p>
</section>
<section class="lesson-step" id="spielstand-de">
  <h2>3 · Screenshot machen</h2>
  <p><strong>Wenn du fertig bist oder um 9:55 Uhr:</strong></p>
  <ol>
    <li>Stoppe das Spiel. Du musst nicht alle Level schaffen.</li>
    <li>Mache einen Screenshot der <strong>aktuellen Aufgabe oder Levelübersicht</strong>. Spiel und Stand müssen sichtbar sein.</li>
    <li>Sichere ihn in <strong>Fotos</strong>.</li>
  </ol>
  <p><strong>Screenshot:</strong> obere Taste + Lautstärketaste. Mit Home-Taste: Home + obere Taste.</p>
</section>
<section class="lesson-step" id="teams-de">
  <h2>4 · In Teams abgeben</h2>
  <ol>
    <li>Öffne die <strong>Teams-Aufgabe, die ich nenne</strong>.</li>
    <li><strong>Arbeit hinzufügen / Anfügen → Fotos</strong>: Wähle deine Spiel-Screenshots.</li>
    <li>Warte auf den Upload. Öffne die Anhänge zur Kontrolle.</li>
    <li>Tippe auf <strong>Abgeben</strong>. Prüfe <strong>Abgegeben</strong>.</li>
  </ol>
  <p>Schon abgegeben? Erst <strong>Abgabe rückgängig machen</strong>, neue Bilder anhängen und <strong>nochmals Abgeben</strong>. Alte Anhänge behalten. Gesperrt? Melde dich.</p>
  <p>Keine Passwörter oder privaten Nachrichten im Bild.</p>
</section>`:`
<p><span style="background-color:#ffff00;"><strong>Today:</strong> Finish the mind map. Then play.</span></p>
<p class="wait"><strong>9:55: Stop playing → screenshot → Teams.</strong></p>
<section class="lesson-step" id="fertig-en">
  <h2>1 · Finish the mind map</h2>
  <p>Already handed in? Go to 2. Otherwise use the list below.</p>
  <p><a href="sketchbook-dateien-onedrive.html#dateien-en"><strong>Only if needed: Detailed steps →</strong></a></p>
  <p>Use your existing picture. No new canvas. Add missing parts.</p>
  <ol>
    <li>Save the mind map as a <strong>PNG directly in Auf meinem iPad</strong>. No subfolder.<br>Name: <strong>vorname-nachname-mindmap-dateien-1a.png</strong> – use your own name.</li>
    <li>Copy it in <strong>Dateien: Bewegen → OneDrive → DGB → Kopieren</strong>. Use your school account.</li>
    <li>Take two screenshots: the file in <strong>Auf meinem iPad</strong> and in <strong>OneDrive → DGB</strong>.</li>
    <li><strong>Lesson 10 Teams assignment:</strong> attach the PNG and both screenshots → <strong>Abgeben</strong>. Check <strong>Abgegeben</strong>.</li>
  </ol>
  <p>Local storage is just for this exercise. Future work: <strong>OneDrive → DGB</strong>. Keep the original in Sketchbook.</p>
</section>
<section class="lesson-step" id="compute-en">
  <h2>2 · Play Compute-it</h2>
  <p><a href="https://compute-it.toxicode.fr/" target="_blank" rel="noopener"><strong>Open Compute-it →</strong></a></p>
  <ol>
    <li>Read the code <strong>from top to bottom</strong>. You do not need to write code.</li>
    <li><strong>right · left · up · down</strong> tell you where to go.</li>
    <li>Swipe in that direction in the middle of the playing area. <strong>One swipe = one step.</strong> With a keyboard: arrow keys.</li>
    <li>A repeat? Do the steps as many times as the code says.</li>
  </ol>
  <p>Too small? Open the game in full screen. Otherwise ask for help.</p>
</section>
<section class="lesson-step" id="bonus-en">
  <h2>Bonus · More time before 9:55?</h2>
  <p>Take your Compute-it screenshot and save it in Fotos first. Then choose one game:</p>
  <ul>
    <li><a href="https://little-dot.toxicode.fr/" target="_blank" rel="noopener"><strong>Little Dot Adventure</strong></a>: Use command cards to reach the orange square.</li>
    <li><a href="https://silentteacher.toxicode.fr/" target="_blank" rel="noopener"><strong>Silent Teacher</strong></a>: Find the rule. Choose the matching answer or enter it.</li>
  </ul>
  <p>Take a screenshot here too when you stop – by <strong>9:55</strong>.</p>
</section>
<section class="lesson-step" id="spielstand-en">
  <h2>3 · Take a screenshot</h2>
  <p><strong>When you finish or at 9:55:</strong></p>
  <ol>
    <li>Stop playing. You do not have to finish all levels.</li>
    <li>Take a screenshot of your <strong>current task or level overview</strong>. Show the game and your progress.</li>
    <li>Save it in <strong>Fotos</strong>.</li>
  </ol>
  <p><strong>Screenshot:</strong> top button + volume button. With a Home button: Home + top button.</p>
</section>
<section class="lesson-step" id="teams-en">
  <h2>4 · Hand in through Teams</h2>
  <ol>
    <li>Open the <strong>Teams assignment named by your teacher</strong>.</li>
    <li><strong>Arbeit hinzufügen / Anfügen → Fotos</strong>: choose your game screenshots.</li>
    <li>Wait for upload. Open the attachments to check them.</li>
    <li>Tap <strong>Abgeben</strong>. Check <strong>Abgegeben</strong>.</li>
  </ol>
  <p>Already handed in? First <strong>Abgabe rückgängig machen / Undo turn in</strong>, add the new pictures and <strong>Abgeben again</strong>. Keep old attachments. Locked? Ask for help.</p>
  <p>Keep passwords and private messages out of the picture.</p>
</section>`;}
export function build(){const dir=path.join(root,'1a-dgb');
const sections=['de','en'].map(l=>`<section data-lang="${l}"><header class="site-header"><h1>${esc(heading(l))}</h1><p>${l==='de'?'22. Dezember · Erst fertig machen, dann knobeln.':'22 December · Finish first, then solve puzzles.'}</p></header><nav class="task-nav" aria-label="${l==='de'?'Aufgaben':'Tasks'}">${[['fertig',l==='de'?'Lektion 10':'Lesson 10'],['compute','Compute-it'],['bonus','Bonus'],['spielstand','Screenshot'],['teams','Teams']].map(([id,t])=>`<a href="#${id}-${l}">${t}</a>`).join('')}</nav>${content(l)}<p><a href="${slug}-OneNote${l==='en'?'-EN':''}.html">${l==='de'?'Kopieransicht (Deutsch)':'Copy view (English)'}</a> · <a href="index.html">← 1A</a></p></section>`).join('\n');
fs.writeFileSync(path.join(dir,slug+'.html'),`<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} – 1A</title><link rel="stylesheet" href="../assets/styles.css"><link rel="stylesheet" href="../assets/breadcrumbs.css"><link rel="stylesheet" href="sketchbook-dateien-onedrive.css"><script src="../assets/language.js" defer></script></head><body><div class="language-switch" role="group" aria-label="Sprache / Language"><button data-set-lang="de" aria-pressed="true">DE</button><button data-set-lang="en" aria-pressed="false">EN</button></div><main class="site-shell"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html">GRG23</a> › <a href="index.html">1A</a> › 11</nav>${sections}</main></body></html>\n`);
for(const l of ['de','en']){let s=content(l).replace(/href="([^"]+)"/g,(_,v)=>`href="${new URL(v,base).href}"`).replace(/<h2>/g,'<h2 style="font-family:\'Times New Roman\',Times,serif;font-size:16pt;">');fs.writeFileSync(path.join(dir,slug+'-OneNote'+(l==='en'?'-EN':'')+'.html'),`<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>${esc(heading(l))}</title></head><body style="font-family:'Times New Roman',Times,serif;font-size:12pt;color:#000000;background-color:#ffffff;"><h1 style="font-family:'Times New Roman',Times,serif;font-size:22pt;">${esc(heading(l))}</h1>${s}</body></html>\n`);}
console.log('Built 1A lesson 11 and DE/EN copy views');}
if(import.meta.main)build();
