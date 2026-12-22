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
export function content(l){const de=l==='de';return de?`
<p><span style="background-color:#ffff00;"><strong>Dein Ziel:</strong> Erst Lektion 10 fertig machen. Dann Programme Schritt für Schritt ausführen und deinen Spielstand zeigen.</span></p>
<section class="lesson-step" id="fertig-de">
  <h2>1 · Zuerst Lektion 10 fertig machen</h2>
  <p><a href="sketchbook-dateien-onedrive.html#dateien-de"><strong>Nur bei Bedarf: Ausführliche Anleitung ab Schritt 2 (Export und Dateien) →</strong></a></p>
  <p>Die Übersicht steht auch unten. Klicke nur für ausführliche Schritte auf den Link.</p>
  <p>Arbeite an <strong>deiner vorhandenen Mindmap</strong> weiter. Kein neues Blatt. Mindmap noch nicht fertig? Ergänze zuerst die fehlenden Teile.</p>
  <ol>
    <li>Exportiere deine Mindmap als <strong>vorname-nachname-mindmap-dateien-1a.png</strong>. Nutze deinen eigenen Namen. Speichere die PNG direkt in <strong>Auf meinem iPad</strong>, nicht in einem Unterordner. Öffne sie zur Kontrolle. Das Original mit Ebenen bleibt in Sketchbook.</li>
    <li>Lade dieselbe PNG in <strong>dein Schul-OneDrive → DGB</strong> hoch. Nutze dein Microsoft-Schulkonto. Nutze den vorhandenen DGB-Ordner in OneDrive.</li>
    <li>Mache die <strong>zwei Speicherort-Screenshots</strong> aus Lektion 10: einmal Auf meinem iPad, einmal Schul-OneDrive.</li>
    <li>Gib in der <strong>Teams-Aufgabe zu Lektion 10</strong> die echte PNG und beide Screenshots ab. Prüfe <strong>Abgegeben</strong>.</li>
  </ol>
  <p>Die lokale Kopie ist nur für diese Übung. <strong>Künftig speicherst du deine Dateien in OneDrive → DGB.</strong></p>
  <p><strong>Schon erledigt und abgegeben?</strong> Dann weiter mit Compute-it. Den Browser-Bonus aus Lektion 10 kannst du zusätzlich machen; er ist freiwillig.</p>
</section>
<section class="lesson-step" id="compute-de">
  <h2>2 · Compute-it: Du bist der Computer</h2>
  <p><a href="https://compute-it.toxicode.fr/" target="_blank" rel="noopener"><strong>Compute-it öffnen →</strong></a></p>
  <ol>
    <li>Starte mit der ersten Aufgabe. Das <strong>Programm</strong> auf dem Bildschirm sagt, welche Schritte du machen sollst. Du führst sie aus. Du musst keinen eigenen Code schreiben.</li>
    <li>Lies die Befehle <strong>von oben nach unten</strong>. <strong>right = rechts · left = links · up = oben · down = unten</strong>.</li>
    <li><strong>Am iPad:</strong> Wische mit dem Finger in die gewünschte Richtung. Ein Wischen ist ein Schritt. Beginne in der Mitte des Spielfelds, nicht am Bildschirmrand. Mit einer angeschlossenen Tastatur kannst du die <strong>Pfeiltasten</strong> nutzen.</li>
    <li>Mache einen Schritt nach dem anderen. Achte auf <strong>Wiederholungen</strong>: Was soll mehrmals passieren? Bei einem Fehler: Lies den nächsten Befehl noch einmal und versuche es erneut.</li>
  </ol>
  <p>Wischen klappt nicht oder alles ist zu klein? Öffne das Spiel kurz im Vollbild und frage nach Hilfe. Du brauchst kein neues Konto und keinen Download.</p>
</section>
<section class="lesson-step" id="spielstand-de">
  <h2>3 · Deinen Stand festhalten</h2>
  <ol>
    <li>Mache am Ende von Compute-it einen <strong>Screenshot</strong>, bevor du das Spiel wechselst oder schließt.</li>
    <li>Zeige deine <strong>aktuelle Aufgabe oder die Levelübersicht</strong>. Das Spiel und dein Stand sollen erkennbar sein. Zeige bei Bedarf die Safari-Adresszeile.</li>
    <li>Sichere den Screenshot in <strong>Fotos</strong>. Du musst nicht alle Level schaffen. Zeige deinen echten Stand.</li>
  </ol>
  <p><strong>Screenshot am iPad:</strong> Obere Taste und eine Lautstärketaste kurz gleichzeitig drücken. Mit Home-Taste: Home und obere Taste.</p>
</section>
<section class="lesson-step" id="bonus-de">
  <h2>Extra-Bonus · Noch Zeit? Wähle ein Spiel</h2>
  <ul>
    <li><a href="https://little-dot.toxicode.fr/" target="_blank" rel="noopener"><strong>Little Dot Adventure</strong></a>: Plane mit den Befehlskarten einen Weg für den kleinen Punkt. Das Ziel ist das orange Feld.</li>
    <li><a href="https://silentteacher.toxicode.fr/" target="_blank" rel="noopener"><strong>Silent Teacher</strong></a>: Schau dir die Aufgabe und die Beispiele an. Entdecke die Regel. Wähle die passende Antwort oder gib sie ein. Eine falsche Antwort hilft dir beim Weiterdenken.</li>
  </ul>
  <p>Du musst <strong>nicht beide</strong> spielen. Mache auch bei jedem Bonus-Spiel, das du ausprobierst, einen Screenshot von deinem Stand. Seite gesperrt oder Bedienung unklar? Frage nach Hilfe.</p>
</section>
<section class="lesson-step" id="teams-de">
  <h2>Zum Schluss · Spiel-Screenshots in Teams abgeben</h2>
  <ol>
    <li>Öffne in <strong>Teams → Aufgaben</strong> die <strong>Aufgabe, die ich für diese Stunde nenne</strong>.</li>
    <li>Tippe auf <strong>Arbeit hinzufügen / Anfügen</strong>. Wähle aus <strong>Fotos</strong> deinen Compute-it-Screenshot und die Screenshots der Bonus-Spiele, die du ausprobiert hast.</li>
    <li>Schon abgegeben und Anfügen geht nicht? Wähle <strong>Abgabe rückgängig machen / Undo turn in</strong>, wenn verfügbar. <strong>Behalte alle bisherigen Anhänge.</strong> Füge die neuen Screenshots hinzu.</li>
    <li>Warte auf den Upload. Öffne die Anhänge: Sind dein Spiel und dein Stand sichtbar? Keine Passwörter oder privaten Nachrichten im Bild.</li>
    <li>Tippe auf <strong>Abgeben</strong> und prüfe <strong>Abgegeben</strong>. Auch nach dem Zurücknehmen musst du erneut abgeben.</li>
  </ol>
  <p>Aufgabe gesperrt oder Zurücknehmen fehlt? Melde dich. Keine alten Anhänge löschen. <strong>Nur anhängen oder in den Chat senden ist noch keine Abgabe.</strong></p>
</section>`:`
<p><span style="background-color:#ffff00;"><strong>Your goal:</strong> Finish lesson 10 first. Then carry out programs step by step and show your game progress.</span></p>
<section class="lesson-step" id="fertig-en">
  <h2>1 · Finish lesson 10 first</h2>
  <p><a href="sketchbook-dateien-onedrive.html#dateien-en"><strong>Only if you need detailed steps: export and Dateien instructions →</strong></a></p>
  <p>The overview is also listed below. You only need the link for detailed step-by-step directions.</p>
  <p>Continue <strong>your existing mind map</strong>. No new canvas. Mind map unfinished? Add the missing parts first.</p>
  <ol>
    <li>Export your mind map as <strong>vorname-nachname-mindmap-dateien-1a.png</strong>. Use your own name. Save the PNG directly in <strong>Auf meinem iPad</strong>, not inside a subfolder. Open it to check it. Keep the layered original in Sketchbook.</li>
    <li>Upload the same PNG to <strong>your school OneDrive → DGB</strong>. Use your Microsoft school account. Reuse the existing DGB folder in OneDrive.</li>
    <li>Take the <strong>two storage-location screenshots</strong> from lesson 10: one On My iPad, one in school OneDrive.</li>
    <li>Hand in the actual PNG and both screenshots in the <strong>Teams assignment for lesson 10</strong>. Check for <strong>Abgegeben</strong>.</li>
  </ol>
  <p>The local copy is only for this exercise. <strong>For future work, save your files in OneDrive → DGB.</strong></p>
  <p><strong>Already done and handed in?</strong> Continue with Compute-it. You can also try lesson 10’s browser bonus; it is optional.</p>
</section>
<section class="lesson-step" id="compute-en">
  <h2>2 · Compute-it: you are the computer</h2>
  <p><a href="https://compute-it.toxicode.fr/" target="_blank" rel="noopener"><strong>Open Compute-it →</strong></a></p>
  <ol>
    <li>Start with the first task. The <strong>program</strong> on screen tells you which steps to take. You carry them out. You do not need to write your own code.</li>
    <li>Read the commands <strong>from top to bottom</strong>. <strong>right · left · up · down</strong> tell you which way to move.</li>
    <li><strong>On the iPad:</strong> swipe your finger in the required direction. One swipe is one step. Start in the middle of the playing area, not at the screen edge. With a connected keyboard, you can use the <strong>arrow keys</strong>.</li>
    <li>Take one step at a time. Look for <strong>repeats</strong>: what should happen more than once? If you make a mistake, reread the next command and try again.</li>
  </ol>
  <p>Swiping does not work, or everything is too small? Open the game briefly in full screen and ask for help. You do not need a new account or a download.</p>
</section>
<section class="lesson-step" id="spielstand-en">
  <h2>3 · Record your progress</h2>
  <ol>
    <li>Take a <strong>screenshot</strong> when you finish playing Compute-it, before switching or closing the game.</li>
    <li>Show your <strong>current task or level overview</strong>. The game and your progress must be recognisable. Show Safari’s address bar if needed.</li>
    <li>Save the screenshot in <strong>Fotos</strong>. You do not have to finish all levels. Show your real progress.</li>
  </ol>
  <p><strong>iPad screenshot:</strong> briefly press the top button and a volume button together. With a Home button: Home and top button.</p>
</section>
<section class="lesson-step" id="bonus-en">
  <h2>Extra bonus · More time? Choose a game</h2>
  <ul>
    <li><a href="https://little-dot.toxicode.fr/" target="_blank" rel="noopener"><strong>Little Dot Adventure</strong></a>: plan a route for the little dot using the command cards. The goal is the orange square.</li>
    <li><a href="https://silentteacher.toxicode.fr/" target="_blank" rel="noopener"><strong>Silent Teacher</strong></a>: look at the task and examples. Discover the rule. Choose the matching answer or enter it. A wrong answer helps you think again.</li>
  </ul>
  <p>You do <strong>not have to play both</strong>. Take a progress screenshot of each bonus game you try too. Site blocked or controls unclear? Ask for help.</p>
</section>
<section class="lesson-step" id="teams-en">
  <h2>Finish · Hand in game screenshots through Teams</h2>
  <ol>
    <li>Open <strong>Teams → Aufgaben</strong> and the <strong>assignment named by your teacher for this lesson</strong>.</li>
    <li>Tap <strong>Arbeit hinzufügen / Anfügen</strong>. Choose your Compute-it screenshot and screenshots of any bonus games you tried from <strong>Fotos</strong>.</li>
    <li>Already handed in and cannot attach? Choose <strong>Abgabe rückgängig machen / Undo turn in</strong> if available. <strong>Keep all previous attachments.</strong> Add the new screenshots.</li>
    <li>Wait for upload. Open the attachments: are your game and progress visible? Keep passwords and private messages out of the picture.</li>
    <li>Tap <strong>Abgeben</strong> and check for <strong>Abgegeben</strong>. After undoing a hand-in, you must hand in again.</li>
  </ol>
  <p>Assignment locked or no undo option? Ask for help. Do not delete old attachments. <strong>Only attaching or sending to a chat is not handing in.</strong></p>
</section>`;}
export function build(){const dir=path.join(root,'1a-dgb');
const sections=['de','en'].map(l=>`<section data-lang="${l}"><header class="site-header"><h1>${esc(heading(l))}</h1><p>${l==='de'?'22. Dezember · Erst fertig machen, dann knobeln.':'22 December · Finish first, then solve puzzles.'}</p></header><nav class="task-nav" aria-label="${l==='de'?'Aufgaben':'Tasks'}">${[['fertig',l==='de'?'Lektion 10':'Lesson 10'],['compute','Compute-it'],['spielstand','Screenshot'],['bonus','Bonus'],['teams','Teams']].map(([id,t])=>`<a href="#${id}-${l}">${t}</a>`).join('')}</nav>${content(l)}<p><a href="${slug}-OneNote${l==='en'?'-EN':''}.html">${l==='de'?'Kopieransicht (Deutsch)':'Copy view (English)'}</a> · <a href="index.html">← 1A</a></p></section>`).join('\n');
fs.writeFileSync(path.join(dir,slug+'.html'),`<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} – 1A</title><link rel="stylesheet" href="../assets/styles.css"><link rel="stylesheet" href="../assets/breadcrumbs.css"><link rel="stylesheet" href="sketchbook-dateien-onedrive.css"><script src="../assets/language.js" defer></script></head><body><div class="language-switch" role="group" aria-label="Sprache / Language"><button data-set-lang="de" aria-pressed="true">DE</button><button data-set-lang="en" aria-pressed="false">EN</button></div><main class="site-shell"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html">GRG23</a> › <a href="index.html">1A</a> › 11</nav>${sections}</main></body></html>\n`);
for(const l of ['de','en']){let s=content(l).replace(/href="([^"]+)"/g,(_,v)=>`href="${new URL(v,base).href}"`).replace(/<h2>/g,'<h2 style="font-family:\'Times New Roman\',Times,serif;font-size:16pt;">');fs.writeFileSync(path.join(dir,slug+'-OneNote'+(l==='en'?'-EN':'')+'.html'),`<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>${esc(heading(l))}</title></head><body style="font-family:'Times New Roman',Times,serif;font-size:12pt;color:#000000;background-color:#ffffff;"><h1 style="font-family:'Times New Roman',Times,serif;font-size:22pt;">${esc(heading(l))}</h1>${s}<p>${l==='de'?'Meine Notiz: [Was habe ich geschafft? Wo brauchte ich Hilfe?]':'My note: [What did I manage? Where did I need help?]'}</p></body></html>\n`);}
console.log('Built 1A lesson 11 and DE/EN copy views');}
if(import.meta.main)build();
