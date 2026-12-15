/**
 * SCRIPT_JDOC:
 * {"summary":"Build 1A lesson 10 with the Sketchbook Do Now and Files/OneDrive tasks.","domains":["class-materials"],"verbs":["build"],"nouns":["1A","Sketchbook","lesson"],"kind":"mutating","weight":"lightweight","role":"entrypoint"}
 */
import fs from 'node:fs';
import path from 'node:path';
export const root=path.resolve(import.meta.dir,'..');
export const slug='sketchbook-dateien-onedrive';
export const title='10. (NORTHUP GROUP) Sketchbook, Dateien, OneDrive';
const base='https://pnorthup.me/grg23/1a-dgb/';
const dims=JSON.parse(fs.readFileSync(path.join(root,'1a-dgb/images/sketchbook-10/dimensions.json'),'utf8'));
const dim=name=>{const d=dims.find(x=>x.out===name);if(!d)throw Error('Missing image '+name);return d;};
function icon(name,alt,copy){const f=name+'-klein.png',d=dim(f);return `<img class="ui-icon" src="images/sketchbook-10/${f}" width="${d.width}" height="${d.height}" style="width:${d.width}px;height:${d.height}px;vertical-align:middle;" alt="${alt}">`;}
function figure(file,alt,caption,copy=false){const f=copy&&['oberflaeche.png','mindmap-beispiel.png'].includes(file)?file.replace('.png','-copy.png'):file,d=dim(f);const originals={'oberflaeche.png':'oberflaeche-original.jpg','mindmap-beispiel.png':'mindmap-beispiel-original.png','neue-ebene.png':'ebenen-original.png','neues-bild.png':'neues-bild-original.jpg'};return `<figure class="sketch-shot"><a href="images/sketchbook-10/${originals[file]}" target="_blank" rel="noopener"><img src="images/sketchbook-10/${f}" width="${d.width}" height="${d.height}" style="width:${d.width}px;height:${d.height}px;" alt="${alt}"></a><figcaption>${caption}</figcaption></figure>`;}
export function content(l,copy=false){const de=l==='de',menu=icon('menue',de?'Sketchbook-Menü':'Sketchbook menu'),settings=icon('einstellungen',de?'Einstellungen':'Preferences'),plus=icon('plus',de?'Neue Ebene':'New layer');
if(de)return `
<section class="lesson-step do-now" id="do-now-a-de">
  <h2>Do Now A · Drei Apps bereitmachen</h2>
  <p><strong>Beginne gleich. Du brauchst Dateien, Sketchbook und OneDrive.</strong></p>
  <ol>
    <li>Öffne <strong>Dateien</strong> einmal. Das ist die App mit dem blauen Ordner.</li>
    <li>Prüfe <strong>Sketchbook</strong>. Fehlt die App? Starte den Download im <strong>Unt.Portal</strong>. <strong>Nicht warten: Weiter mit OneDrive!</strong></li>
    <li>Prüfe <strong>OneDrive</strong>. Fehlt die App? Starte auch diesen Download im <strong>Unt.Portal</strong>.</li>
    <li>Stelle die <strong>App-Symbole auf normale Farben</strong>. So erkennen wir deine Apps schneller und können dir besser helfen.</li>
    <li>Lege <strong>alle drei Apps ins Dock</strong>: Halte ein App-Symbol gedrückt und ziehe es in die Leiste unten.</li>
    <li><strong>Gehe danach zu den Downloads zurück.</strong> Öffne Sketchbook und OneDrive, wenn sie bereit sind. Noch nicht fertig? Melde dich.</li>
    <li>Prüfe in OneDrive das <strong>Profil</strong>. Melde dich mit <strong>deinem Microsoft-Schulkonto</strong> an, falls nötig. Kein privates Konto.</li>
  </ol>
  <details><summary>So werden die App-Symbole wieder bunt</summary><p>Halte auf dem <strong>Home-Bildschirm</strong> eine freie Stelle gedrückt. Tippe auf <strong>Bearbeiten → Anpassen → Hell</strong>. Nicht „Eingefärbt“.</p></details>
  <p class="dock-check"><strong>Im Dock:</strong> Dateien · Sketchbook · OneDrive</p>
  <p>Schon dort? Lass die App dort. App, Anmeldung oder Platz im Dock fehlen? Melde dich. Keine Apps löschen und keine privaten Konten anlegen.</p>
</section>
<section class="lesson-step do-now" id="do-now-b-de">
  <h2>Do Now B · Dein Blatt in Sketchbook</h2>
  <h3>1. Ein neues Blatt öffnen</h3>
  <ol>
    <li>Öffne <strong>Sketchbook</strong>. Tippe oben auf das Menü ${menu}.</li>
    <li>Wähle <strong>Neue Skizze / New Sketch</strong>. Nimm ein Blatt im <strong>Querformat</strong>. Tippe auf <strong>Erstellen / Create</strong>.</li>
  </ol>
  <p>Die Größen kannst du so lassen. Altes Bild noch offen? Wenn gefragt: <strong>Speichern</strong>, nicht verwerfen.</p>
  <details><summary>So sieht „New Sketch“ aus</summary>
    ${figure('neues-bild.png','Offizieller Sketchbook-Screenshot: New Sketch, Querformat-Vorschau und Create','Beispiel auf Englisch: Das Blatt liegt quer. Unten steht <strong>Create</strong>. Bild antippen = größer.',copy)}
  </details>
  <h3>2. Pencil oder Finger?</h3>
  <p class="finger"><strong>Kein Pencil dabei?</strong> Schreibe mit dem Finger. Lass den <strong>Stiftmodus ausgeschaltet</strong>.</p>
  <details class="pencil-help" open><summary>Mit Apple Pencil: Stiftmodus einschalten</summary>
    <ol>
      <li>Öffne <strong>in Sketchbook</strong> das Menü ${menu} → <strong>Einstellungen / Settings</strong> ${settings} (Preferences).</li>
      <li>Wähle <strong>Stift</strong> (Pen Connection) → <strong>Apple Pencil</strong>.</li>
      <li>Schalte <strong>Stiftmodus / Pen Mode</strong> ein. Lass <strong>Mehrfinger-Gesten</strong> (Enable Multi-touch Gestures) eingeschaltet.</li>
      <li>Gehe mit <strong>Fertig / Done</strong> zurück zum Blatt.</li>
    </ol>
    <p><strong>Pencil:</strong> schreiben. <strong>Finger:</strong> Werkzeuge wählen; mit zwei Fingern das Blatt bewegen oder zoomen. Finger zeichnen dann nicht.</p>
    <p>Deine Menüs sehen anders aus oder der Pencil schreibt nicht? Melde dich. Nicht die App zurücksetzen.</p>
  </details>
  <h3>3. Schreibe mit der Hand auf dein Blatt</h3>
  <p>Wähle links einen Stift. Schreibe mit deinem <strong>Pencil</strong> oder deinem <strong>Finger</strong>:</p>
  <ul class="write-list"><li><strong>deinen Namen</strong></li><li><strong>das heutige Datum</strong></li><li><strong>1a</strong></li><li><strong>Mindmap - Dateien/OneDrive/Schule</strong></li></ul>
  ${figure('oberflaeche.png','Offizielle Sketchbook-iPad-Oberfläche mit den Markierungen 1 Zeichenfläche, 3 Stifte und 6 Ebenen','<strong>1</strong> = dein Blatt · <strong>3</strong> = Stifte · <strong>6</strong> = Ebenen rechts. Bild antippen = größer.',copy)}
  <h3>4. Eine NEUE EBENE zum Probieren</h3>
  <ol>
    <li>Suche rechts das <strong>Ebenen-Feld</strong>. Tippe dort <strong>oben auf +</strong> ${plus}.</li>
    <li>Eine neue Ebene erscheint über deinem Titel. Die <strong>blaue Umrandung</strong> zeigt die aktive Ebene.</li>
  </ol>
  ${figure('neue-ebene.png','Ausschnitt aus dem offiziellen Ebenen-Screenshot: oben Plus für neue Ebene, darunter blau umrandete aktive Ebene','<strong>+ oben</strong> = neue Ebene. Die blaue Umrandung zeigt, wo du gerade zeichnest. Ausschnitt aus der Sketchbook-Hilfe.',copy)}
  <p class="ready"><strong>👍 Zeige mir einen Daumen nach oben!</strong><br>Drei Apps im Dock, OneDrive mit Schulkonto, Titel geschrieben und neue Ebene da?</p>
  <p><strong>Bis alle bereit sind:</strong> Probiere auf der <strong>neuen Ebene</strong> Stifte, Farben und Linien aus. Dein Titel bleibt darunter erhalten.</p>
  <p class="wait"><strong>Warte auf unser gemeinsames Startsignal.</strong> Mache erst dann unten weiter.</p>
</section>
<section class="lesson-step" id="mindmap-de">
  <h2>1 · Zuhören und deine EIGENE Mindmap zeichnen</h2>
  <ol>
    <li>Gehe zurück zu <strong>deinem Bild in Sketchbook</strong>.</li>
    <li>Blende die <strong>Übungsebene</strong> mit ihrem <strong>Auge-Symbol</strong> aus. Dein Titel bleibt sichtbar.</li>
    <li><strong>Pencil ablegen. Höre jetzt zu.</strong> Ich erkläre, wo Dateien liegen können. Zeichne noch nicht.</li>
    <li>Nach der Erklärung: Tippe auf <strong>+</strong> für eine neue Ebene. Zeichne <strong>deine EIGENE Mindmap</strong> mit deinen Bildern und Wörtern.</li>
    <li>Zeige die Orte und ihre Verbindungen: <strong>iPad / Dateien</strong>, <strong>OneDrive</strong>, <strong>Schulcomputer / Z:</strong>. Welches Konto brauchst du?</li>
  </ol>
  <p><strong>Das Bild unten ist nur ein Beispiel.</strong> Nicht abzeichnen. Deine Mindmap darf ganz anders aussehen.</p>
  ${figure('mindmap-beispiel.png','Von der Lehrperson bereitgestellte Beispiel-Mindmap: iPad, Dateien-App, OneDrive und Schulcomputer mit Z-Laufwerk','Beispiel aus der anderen Gruppe. <strong>Zeichne deine eigene Lösung.</strong> Antippen = größer.',copy)}
  <p class="example-note">Den USA-Satz aus dem Beispiel übernehmen wir nicht: Wo unser Schul-OneDrive Daten speichert, ist hier nicht geprüft.</p>
  <p><strong>Dateien</strong> zeigt verschiedene Orte. <strong>OneDrive Schule</strong> nutzt dein Microsoft-Schulkonto. <strong>Z:</strong> ist ein anderer Schul-Speicherort.</p>
  <p>Eine Datei auf dem iPad oder in Z: landet <strong>nicht automatisch</strong> in OneDrive. Das testen wir mit deinem Bild.</p>
</section>
<section class="lesson-step" id="dateien-de">
  <h2>2 · Dein Bild in Dateien finden</h2>
  <ol>
    <li>Sichere dein Original: Menü → <strong>Galerie / Gallery</strong>. Wenn gefragt: <strong>Speichern</strong>. Öffne deine Zeichnung wieder.</li>
    <li>Wähle im Menü <strong>Teilen/Exportieren → In Dateien exportieren</strong> (Share/Export → Export to Files).</li>
    <li>Wähle <strong>PNG</strong>. Nenne das Bild <strong>Mindmap-Dateien-1A.png</strong>.</li>
    <li>Wähle einen erlaubten Ordner, möglichst <strong>Auf meinem iPad → DGB-Datei-Test</strong>. Fehlt er? Frage nach dem erlaubten Ort.</li>
    <li>Öffne <strong>Dateien</strong>. Finde das PNG und öffne es. Zeige: <strong>Ort → Ordner → Dateiname</strong>.</li>
  </ol>
  <p><strong>Keine alte Datei ersetzen.</strong> Gibt es den Namen schon? Frage zuerst. Lass die Endung <strong>.png</strong> stehen.</p>
  <p class="proof"><strong>Prüfe:</strong> Sind dein Titel und die Mindmap sichtbar? Die Probe-Linien sollen ausgeblendet sein.</p>
  <p>Das <strong>PNG</strong> ist ein flaches Bild. Dein Original mit Ebenen bleibt in Sketchbook. „Downloads“ allein sagt noch nicht, wo die Datei liegt.</p>
</section>
<section class="lesson-step" id="onedrive-de">
  <h2>3 · Eine Kopie in dein Schul-OneDrive</h2>
  <ol>
    <li>Öffne <strong>OneDrive</strong>. Prüfe noch einmal: <strong>dein Microsoft-Schulkonto</strong>?</li>
    <li>Öffne deine eigenen Dateien. Lege den Ordner <strong>DGB-Datei-Test</strong> an oder nutze ihn, wenn er schon da ist.</li>
    <li>Tippe auf <strong>+ → Hochladen → Dateien / Durchsuchen</strong>. Wähle dein <strong>Mindmap-Dateien-1A.png</strong>.</li>
    <li>Warte, bis das Hochladen fertig ist. Öffne das Bild in OneDrive. Prüfe Titel, Inhalt und Ordner.</li>
  </ol>
  <p class="proof"><strong>Zeige:</strong> Die Datei in Dateien und die hochgeladene Kopie in OneDrive. Ein kleines Vorschaubild allein reicht nicht.</p>
  <p>Falsches Konto, fehlender Upload oder gleicher Dateiname? Melde dich. Nichts löschen, nicht abmelden und keine alte Datei ersetzen.</p>
</section>
<section class="lesson-step" id="zweiter-weg-de">
  <h2>4 · Finde dein Bild auf einem zweiten Weg</h2>
  <p>iPad quer: <strong>diese Anleitung links</strong>, Arbeits-App rechts. Kopiere Links ins rechte Safari-Fenster, wie in Lektion 9.</p>
  <ol>
    <li>Öffne <a href="https://www.microsoft365.com/" target="_blank" rel="noopener">Microsoft 365</a> in Safari. Prüfe dein <strong>eigenes Schulkonto</strong>. Öffne dort OneDrive.</li>
    <li>Öffne <strong>DGB-Datei-Test</strong>. Lade die Ansicht neu. Öffne deine Mindmap.</li>
    <li>Vergleiche App und Browser. Sind Name und Inhalt gleich?</li>
    <li>Sage: <strong>„Ich habe mein Bild am iPad in zwei Ansichten gefunden.“</strong></li>
  </ol>
  <p>Ein anderer Computer wurde damit noch nicht getestet. Kein Computer da? Du musst keinen zweiten Gerätetest behaupten.</p>
</section>
<section class="lesson-step" id="abschluss-de">
  <h2>Zum Schluss: Zeig es mir</h2>
  <ul><li>Deine drei Apps sind im Dock.</li><li>Dein Titel steht auf dem Blatt.</li><li>Du zeigst das PNG in seinem Ordner und in deinem Schul-OneDrive – soweit es geklappt hat.</li><li>Du erklärst: <strong>App – Ort – Ordner – Kontoart</strong>. Sage kein Passwort.</li></ul>
  <p><strong>Etwas fehlt?</strong> Sage, was du getestet hast und wo du Hilfe brauchst. Keine öffentliche Freigabe und keine neue Teams-Abgabe.</p>
</section>`;
return `
<section class="lesson-step do-now" id="do-now-a-en">
  <h2>Do Now A · Get three apps ready</h2><p><strong>Start now. You need Dateien, Sketchbook and OneDrive.</strong></p>
  <ol><li>Open <strong>Dateien</strong> once. It is the blue folder app.</li><li>Check <strong>Sketchbook</strong>. Missing app? Start its download in <strong>Unt.Portal</strong>. <strong>Do not wait: check OneDrive next!</strong></li><li>Check <strong>OneDrive</strong>. If missing, start its download in <strong>Unt.Portal</strong> too.</li><li>Set <strong>app icons to their normal colours</strong>. This helps us recognise your apps and help you faster.</li><li>Put <strong>all three apps in the Dock</strong>: hold an app icon and drag it to the bar at the bottom.</li><li><strong>Then return to the downloads.</strong> Open Sketchbook and OneDrive when ready. Still downloading? Ask for help.</li><li>Check your OneDrive <strong>profile</strong>. Sign in with <strong>your Microsoft school account</strong> if needed. No private account.</li></ol>
  <details><summary>Restore coloured app icons</summary><p>Touch and hold an empty space on the <strong>Home Screen</strong>. Tap <strong>Bearbeiten → Anpassen → Hell</strong>. Do not choose Eingefärbt.</p></details>
  <p class="dock-check"><strong>In the Dock:</strong> Dateien · Sketchbook · OneDrive</p><p>Already there? Leave it there. Missing app, sign-in or Dock space? Ask for help. Do not delete apps or create private accounts.</p>
</section>
<section class="lesson-step do-now" id="do-now-b-en">
  <h2>Do Now B · Your page in Sketchbook</h2><h3>1. Open a new page</h3>
  <ol><li>Open <strong>Sketchbook</strong>. Tap the menu ${menu} at the top.</li><li>Choose <strong>Neue Skizze / New Sketch</strong>. Use a <strong>landscape</strong> canvas. Tap <strong>Erstellen / Create</strong>.</li></ol>
  <p>Leave the sizes as they are. An old drawing is open? Choose <strong>Speichern / Save</strong> if asked; do not discard it.</p>
  <details><summary>This is the New Sketch screen</summary>${figure('neues-bild.png','Official Sketchbook screenshot: New Sketch, landscape preview and Create','English example: the page is landscape. <strong>Create</strong> is at the bottom. Tap the image to enlarge.',copy)}</details>
  <h3>2. Pencil or finger?</h3><p class="finger"><strong>No Pencil today?</strong> Write with your finger. Leave <strong>Stiftmodus / Pen Mode off</strong>.</p>
  <details class="pencil-help" open><summary>With Apple Pencil: turn on Pen Mode</summary><ol>
    <li><strong>In Sketchbook</strong>, open the menu ${menu} → <strong>Einstellungen / Settings</strong> ${settings} (Preferences).</li>
    <li>Choose <strong>Stift</strong> (Pen Connection) → <strong>Apple Pencil</strong>.</li>
    <li>Turn on <strong>Stiftmodus / Pen Mode</strong>. Leave <strong>Enable Multi-touch Gestures</strong> on.</li>
    <li>Return to the page with <strong>Fertig / Done</strong>.</li></ol>
    <p><strong>Pencil:</strong> write. <strong>Fingers:</strong> select tools; use two fingers to move or zoom the canvas. Fingers no longer draw.</p><p>Different menus, or the Pencil does not write? Ask for help. Do not reset the app.</p>
  </details>
  <h3>3. Write by hand on your page</h3><p>Choose a pen on the left. Write with your <strong>Pencil</strong> or your <strong>finger</strong>:</p>
  <ul class="write-list"><li><strong>your name</strong></li><li><strong>today’s date</strong></li><li><strong>1a</strong></li><li><strong>Mindmap - Dateien/OneDrive/Schule</strong></li></ul>
  ${figure('oberflaeche.png','Official Sketchbook iPad interface: 1 canvas, 3 pens, 6 layers','<strong>1</strong> = your page · <strong>3</strong> = pens · <strong>6</strong> = layers on the right. Tap to enlarge.',copy)}
  <h3>4. A NEW LAYER for trying things</h3><ol><li>Find the <strong>Layer Editor</strong> on the right. Tap <strong>+ at its top</strong> ${plus}.</li><li>A new layer appears above your title. The <strong>blue outline</strong> shows the active layer.</li></ol>
  ${figure('neue-ebene.png','Crop of the official layer screenshot: plus at the top, blue outline on the active layer','<strong>+ at the top</strong> = new layer. The blue outline shows where you draw. Cropped from Sketchbook Help.',copy)}
  <p class="ready"><strong>👍 Give me a thumbs up!</strong><br>Three apps in the Dock, school OneDrive signed in, title written and new layer ready?</p>
  <p><strong>Until everyone is ready:</strong> try pens, colours and lines on the <strong>new layer</strong>. Your title stays underneath.</p><p class="wait"><strong>Wait for our class start signal.</strong> Only then continue below.</p>
</section>
<section class="lesson-step" id="mindmap-en"><h2>1 · Listen, then draw your OWN mind map</h2><ol>
  <li>Return to <strong>your drawing in Sketchbook</strong>.</li><li>Hide the <strong>practice layer</strong> with its <strong>eye icon</strong>. Keep your title visible.</li><li><strong>Put the Pencil down. Listen now.</strong> I will explain where files can live. Do not draw yet.</li><li>After the explanation, tap <strong>+</strong> for a new layer. Draw <strong>your OWN mind map</strong> with your pictures and words.</li><li>Show the locations and connections: <strong>iPad / Dateien</strong>, <strong>OneDrive</strong>, <strong>school computer / Z:</strong>. Which account do you need?</li></ol>
  <p><strong>The image below is only an example.</strong> Do not copy it. Your mind map can look completely different.</p>
  ${figure('mindmap-beispiel.png','Teacher-supplied example mind map: iPad, Files app, OneDrive and school computer with Z drive','Example from the other group. <strong>Draw your own version.</strong> Tap to enlarge.',copy)}
  <p class="example-note">Do not copy the example’s USA statement: our school OneDrive data region has not been checked here.</p>
  <p><strong>Dateien</strong> shows different locations. <strong>School OneDrive</strong> uses your Microsoft school account. <strong>Z:</strong> is another school storage location.</p><p>A file on the iPad or in Z: does <strong>not automatically</strong> appear in OneDrive. We will test this with your image.</p></section>
<section class="lesson-step" id="dateien-en"><h2>2 · Find your image in Dateien</h2><ol>
  <li>Save the original: menu → <strong>Galerie / Gallery</strong>. Choose <strong>Speichern / Save</strong> if asked. Reopen your drawing.</li><li>Choose <strong>Teilen/Exportieren → In Dateien exportieren</strong> (Share/Export → Export to Files) in the menu.</li><li>Choose <strong>PNG</strong>. Name the image <strong>Mindmap-Dateien-1A.png</strong>.</li><li>Choose an allowed folder, preferably <strong>Auf meinem iPad → DGB-Datei-Test</strong>. Missing? Ask for an allowed location.</li><li>Open <strong>Dateien</strong>. Find and open the PNG. Show: <strong>location → folder → filename</strong>.</li></ol>
  <p><strong>Do not replace an old file.</strong> If the name already exists, ask first. Keep the <strong>.png</strong> extension.</p><p class="proof"><strong>Check:</strong> are your title and mind map visible? Hide the practice lines before export.</p><p><strong>PNG</strong> is a flat image. Keep the layered original in Sketchbook. Downloads alone does not tell you the storage location.</p></section>
<section class="lesson-step" id="onedrive-en"><h2>3 · A copy in your school OneDrive</h2><ol>
  <li>Open <strong>OneDrive</strong>. Check again: <strong>your Microsoft school account</strong>?</li><li>Open your own files. Create <strong>DGB-Datei-Test</strong>, or use it if it already exists.</li><li>Tap <strong>+ → Hochladen → Dateien / Durchsuchen</strong>. Choose your <strong>Mindmap-Dateien-1A.png</strong>.</li><li>Wait for upload to finish. Open the image in OneDrive. Check title, contents and folder.</li></ol>
  <p class="proof"><strong>Show:</strong> the file in Dateien and the uploaded copy in OneDrive. A small thumbnail alone is not enough.</p><p>Wrong account, missing upload or duplicate name? Ask for help. Do not delete, sign out or replace old work.</p></section>
<section class="lesson-step" id="zweiter-weg-en"><h2>4 · Find your image by a second route</h2><p>iPad landscape: <strong>these instructions on the left</strong>, working app on the right. Copy links into the right Safari window, as in lesson 9.</p><ol>
  <li>Open <a href="https://www.microsoft365.com/" target="_blank" rel="noopener">Microsoft 365</a> in Safari. Check <strong>your own school account</strong>. Open OneDrive there.</li><li>Open <strong>DGB-Datei-Test</strong>. Refresh the view. Open your mind map.</li><li>Compare app and browser. Do the name and contents match?</li><li>Say: <strong>“I found my image in two views on the iPad.”</strong></li></ol>
  <p>This has not tested another computer. No computer available? You do not need to claim a second-device test.</p></section>
<section class="lesson-step" id="abschluss-en"><h2>Finish: show me</h2><ul><li>Your three apps are in the Dock.</li><li>Your title is written on the page.</li><li>Show the PNG in its folder and in school OneDrive, as far as you managed.</li><li>Explain: <strong>app – location – folder – account type</strong>. Never say a password.</li></ul><p><strong>Something missing?</strong> Say what you tested and where you need help. No public sharing or new Teams submission.</p></section>`;
}
function footer(l){return `<details class="sources"><summary>${l==='de'?'Bildquellen und Hilfe':'Image sources and help'}</summary><p>${l==='de'?'Mindmap-Beispiel: von der Lehrperson bereitgestellte Vorlage. Offizielle Sketchbook-Screenshots und Symbole: © Sketchbook, Inc. Für diese Anleitung proportional verkleinert; Ebenenbild zugeschnitten. Die Bilder sind Beispiele, keine Aufnahmen unserer Schul-iPads. Antippen öffnet das Original.':'Mind map example: supplied by the teacher. Official Sketchbook screenshots and icons: © Sketchbook, Inc. Proportionally resized for this lesson; layer image cropped. These are examples, not school-iPad captures. Tap to open originals.'}</p><ul><li><a href="https://help.sketchbook.com/docs/introduction-to-sketchbook#mobile">Sketchbook: Introduction (mobile)</a></li><li><a href="https://help.sketchbook.com/docs/preferences-in-sketchbook#mobile">Sketchbook: Preferences / Apple Pencil</a></li><li><a href="https://help.sketchbook.com/docs/adding-layers#mobile">Sketchbook: Neue Ebene / new layer</a></li><li><a href="https://help.sketchbook.com/docs/creating-a-canvas#mobile">Sketchbook: New Sketch</a></li><li><a href="https://help.sketchbook.com/docs/exporting-images">Sketchbook: Export</a></li><li><a href="images/sketchbook-10/SOURCES.md">${l==='de'?'Bildnachweise':'Image credits'}</a></li></ul><p>${l==='de'?'OneDrive-Anmeldung, Unt.Portal und Apple-Pencil-Menüs müssen am Schulgerät geprüft werden. Keine Käufe und keine neuen Privatkonten nötig.':'OneDrive sign-in, Unt.Portal and Apple Pencil menus need a school-device check. No purchases or new private accounts required.'}</p></details><details class="teacher"><summary>${l==='de'?'Für die Lehrperson':'For the teacher'}</summary><p>${l==='de'?'Do Now A und B stehen zuerst. Die Lernenden zeigen ihren Daumen und warten mit der Probe-Ebene auf das gemeinsame Startsignal. Danach folgen Mindmap, PNG in Dateien, OneDrive-Kopie und Browser-Test. Anmeldung, Installation und Pencil-Verbindung vorher prüfen.':'Do Now A and B come first. Pupils show thumbs up and experiment on a separate layer until the class start signal. Then: mind map, PNG in Files, OneDrive copy and browser test. Check sign-in, installation and Pencil connection beforehand.'}</p><p><a href="${slug}-OneNote${l==='en'?'-EN':''}.html">${l==='de'?'Optionale Kopieransicht (Deutsch)':'Optional copy view (English)'}</a></p></details><p><a href="index.html">← 1A</a></p>`;}
export function build(){const dir=path.join(root,'1a-dgb');const sections=['de','en'].map(l=>`<section data-lang="${l}"><header class="site-header"><h1>${title}</h1><p>${l==='de'?'Beginne mit Do Now A und B.':'Start with Do Now A and B.'}</p></header><nav class="task-nav" aria-label="${l==='de'?'Aufgaben':'Tasks'}">${[['do-now-a','Do Now A'],['do-now-b','Do Now B'],['mindmap',l==='de'?'Gemeinsam weiter':'Continue together'],['dateien','Dateien'],['onedrive','OneDrive']].map(([id,label])=>`<a href="#${id}-${l}">${label}</a>`).join('')}</nav>${content(l)}${footer(l)}</section>`).join('\n');
fs.writeFileSync(path.join(dir,slug+'.html'),`<!doctype html>\n<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} – 1A</title><link rel="stylesheet" href="../assets/styles.css"><link rel="stylesheet" href="../assets/breadcrumbs.css"><link rel="stylesheet" href="${slug}.css"><script src="../assets/language.js" defer></script></head><body><div class="language-switch" role="group" aria-label="Sprache / Language"><button data-set-lang="de" aria-pressed="true">DE</button><button data-set-lang="en" aria-pressed="false">EN</button></div><main class="site-shell"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html">GRG23</a> › <a href="index.html">1A</a> › 10</nav>${sections}</main></body></html>\n`);
for(const l of ['de','en']){let s=content(l,true).replace(/<details[^>]*>/g,'<section>').replace(/<\/details>/g,'</section>').replace(/<summary>/g,'<h3>').replace(/<\/summary>/g,'</h3>').replace(/href="([^"]+)"/g,(_,v)=>`href="${new URL(v,base).href}"`).replace(/src="([^"]+)"/g,(_,v)=>`src="${new URL(v,base).href}"`).replace(/<h2>/g,'<h2 style="font-family:\'Times New Roman\',Times,serif;font-size:16pt;">').replace(/<h3>/g,'<h3 style="font-family:\'Times New Roman\',Times,serif;font-size:14pt;">');
s=s.replace(/<h2 style="([^"]+)">Do Now A/g,'<h2 style="$1background-color:#ffff00;">Do Now A');
fs.writeFileSync(path.join(dir,slug+'-OneNote'+(l==='en'?'-EN':'')+'.html'),`<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>${title}</title></head><body style="font-family:'Times New Roman',Times,serif;font-size:12pt;color:#000000;background-color:#ffffff;"><h1 style="font-family:'Times New Roman',Times,serif;font-size:22pt;">${title}</h1>${s}<p>${l==='de'?'Meine Notiz: [Was klappt schon? Wo brauche ich Hilfe?]':'My note: [What worked? Where do I need help?]'}</p><p>© Sketchbook, Inc. <a href="https://help.sketchbook.com/docs/introduction-to-sketchbook#mobile">Sketchbook Help</a></p></body></html>\n`);}
console.log('Built 1A lesson 10 and two single-language copy views');}
if(import.meta.main)build();
