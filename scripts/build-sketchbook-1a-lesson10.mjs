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

function browserBonus(l){const de=l==='de';return `
<section class="lesson-step" id="zweiter-weg-${l}">
  <h2>${de?'Bonus · Dein Bild im OneDrive-Web':'Bonus · Your image in OneDrive on the web'}</h2>
  <p><strong>${de?'Erst die Pflichtaufgaben fertig machen und in Teams abgeben. Dieser Bonus kommt danach.':'Finish and hand in the required tasks first. This bonus comes afterwards.'}</strong></p>
  <p>${de?'iPad quer: diese Anleitung links, Safari rechts. Kopiere den Link ins rechte Safari-Fenster, wie in Lektion 9. Bleibe für diesen Bonus im Browser, nicht in der OneDrive-App.':'iPad landscape: these instructions on the left, Safari on the right. Copy the link into the right Safari window, as in lesson 9. Stay in the browser for this bonus, not the OneDrive app.'}</p>
  <ol>
    <li>${de?'Öffne <a href="https://draschestrasse-my.sharepoint.com" target="_blank" rel="noopener">Schul-OneDrive im Browser</a>. Melde dich mit <strong>deinem Microsoft-Schulkonto</strong> an, falls nötig.':'Open <a href="https://draschestrasse-my.sharepoint.com" target="_blank" rel="noopener">school OneDrive in the browser</a>. Sign in with <strong>your Microsoft school account</strong> if needed.'}</li>
    <li>${de?'Öffne <strong>DGB</strong>. Lade die Ansicht neu. Öffne deine Mindmap und prüfe den Inhalt.':'Open <strong>DGB</strong>. Refresh the view. Open your mind map and check its contents.'}</li>
    <li>${de?'Mache einen <strong>Screenshot der Web-Version</strong>. Zeige deine Mindmap und Safari mit der Adresszeile. Sichere den Screenshot in <strong>Fotos</strong>. Keine Passwörter oder privaten Nachrichten im Bild.':'Take a <strong>screenshot of the web version</strong>. Show your mind map and Safari with its address bar. Save it in <strong>Fotos</strong>. Keep passwords and private messages out of the picture.'}</li>
    <li>${de?'Öffne wieder die <strong>Teams-Aufgabe zu dieser Mindmap</strong>. Füge den neuen Screenshot mit <strong>Arbeit hinzufügen / Anfügen</strong> aus Fotos hinzu.':'Reopen the <strong>Teams assignment for this mind map</strong>. Add the new screenshot from Fotos using <strong>Arbeit hinzufügen / Anfügen</strong>.'}</li>
    <li>${de?'Schon abgegeben und Anfügen geht nicht? Wähle <strong>Abgabe rückgängig machen / Undo turn in</strong>. Füge dann den Screenshot hinzu. <strong>Behalte alle bisherigen Anhänge.</strong>':'Already handed in and cannot attach? Choose <strong>Abgabe rückgängig machen / Undo turn in</strong>. Then add the screenshot. <strong>Keep all previous attachments.</strong>'}</li>
    <li>${de?'Warte, bis der Screenshot hochgeladen ist. Öffne ihn zur Kontrolle. Tippe wieder auf <strong>Abgeben</strong> und prüfe <strong>Abgegeben</strong>.':'Wait for the screenshot to upload. Open it to check it. Tap <strong>Abgeben</strong> again and check for <strong>Abgegeben</strong>.'}</li>
  </ol>
  <p>${de?'Die Abgabe lässt sich nicht zurücknehmen oder die Aufgabe ist gesperrt? Melde dich. Lösche keine alten Anhänge.':'Cannot undo the hand-in, or the assignment is locked? Ask for help. Do not delete old attachments.'}</p>
</section>`;}

function portraitRescue(l){const de=l==='de';return `
<section class="lesson-step portrait-rescue" id="portrait-hilfe-${l}" style="border:2px solid #b66b00;background-color:#fff8df;">
  <h2>${de?'WICHTIG · Hochformat und Schrift zu groß?':'IMPORTANT · Portrait page and writing too big?'}</h2>
  <p><strong>${de?'Deine erste Skizze ist im Hochformat und Name, Datum oder Titel füllen fast das Blatt? Verkleinere die Überschrift im Querformat-Bild. Lass viel Platz für deine Mindmap.':'If your first sketch is portrait and your name, date or title almost fill the page, shrink the heading in your landscape picture. Leave plenty of room for your mind map.'}</strong></p>
  <p>${de?'Dein Blatt ist schon quer und hat genug Platz? Überspringe diesen Kasten. Nur das iPad zu drehen ändert das Blatt nicht.':'Already landscape with enough room? Skip this box. Turning the iPad alone does not change the canvas.'}</p>
  <ol>
    <li>${de?'Öffne dein <strong>altes Hochformat-Bild</strong> in Sketchbook. Blende die Übungsebene aus.':'Open your <strong>old portrait drawing</strong> in Sketchbook. Hide the practice layer.'}</li>
    <li>${de?'Wähle rechts die <strong>Ebene mit Name, Datum und Titel</strong>. Sind dort auch andere Zeichnungen? Markiere zuerst nur die Überschrift mit <strong>Auswahl / Lasso</strong>.':'On the right, select the <strong>layer with your name, date and title</strong>. Other drawings on that layer? First select only the heading with <strong>Selection / Lasso</strong>.'}</li>
    <li>${de?'Tippe zweimal auf diese Ebene. Wähle <strong>Kopieren / Copy</strong>, <strong>nicht Ausschneiden</strong>. So bleibt das Original erhalten.':'Double-tap that layer. Choose <strong>Kopieren / Copy</strong>, <strong>not Cut</strong>. This keeps the original safe.'}</li>
    <li>${de?'Gehe über <strong>Menü → Galerie / Gallery</strong> zu deinem <strong>neuen Querformat-Bild</strong>. Wenn gefragt: <strong>Speichern</strong>, nicht verwerfen.':'Use <strong>menu → Galerie / Gallery</strong> to open your <strong>new landscape drawing</strong>. If asked, choose <strong>Speichern / Save</strong>, not discard.'}</li>
    <li>${de?'Noch kein Querformat-Bild? Erstelle eines wie in <strong>Do Now B · 1</strong>. Schreibe die Überschrift nicht noch einmal.':'No landscape drawing yet? Create one as in <strong>Do Now B · 1</strong>. Do not write the heading again.'}</li>
    <li>${de?'Tippe im Querformat-Bild rechts auf <strong>+</strong> für eine neue Ebene. Tippe zweimal auf diese Ebene und wähle <strong>Einfügen / Paste</strong>.':'In the landscape drawing, tap <strong>+</strong> on the right for a new layer. Double-tap that layer and choose <strong>Einfügen / Paste</strong>.'}</li>
    <li>${de?'Jetzt ist <strong>Transformieren</strong> aktiv. <strong>Ziehe zwei Finger zusammen</strong>, um die eingefügte Schrift kleiner zu machen. Schiebe sie an den oberen Rand oder in eine obere Ecke.':'You are now in <strong>Transform</strong> mode. <strong>Pinch two fingers together</strong> to shrink the pasted writing. Move it to the top edge or a top corner.'}</li>
    <li>${de?'Passt alles auf das Blatt? Sind Name, Datum und Titel noch lesbar? Ist viel Platz für die Mindmap frei? Erst dann: <strong>Fertig / Done</strong>.':'Does everything fit on the page? Are your name, date and title still readable? Is plenty of space free for the mind map? Only then tap <strong>Fertig / Done</strong>.'}</li>
  </ol>
  <p><strong>${de?'Nicht nur zoomen!':'Do not just zoom!'}</strong> ${de?'Die Zwei-Finger-Geste verkleinert die Schrift nur im Transformieren-Modus. Vor Fertig darf nichts über den Blattrand hinausragen.':'The two-finger gesture shrinks the writing only in Transform mode. Before tapping Done, keep everything inside the canvas edges.'}</p>
  <p>${de?'Überschrift auf mehreren Ebenen? Nutze <strong>Zusammengeführt kopieren / Copy Merged</strong> für die markierte Überschrift. Lass die Übungsebene ausgeblendet.':'Heading spread across several layers? Use <strong>Zusammengeführt kopieren / Copy Merged</strong> for the selected heading. Keep the practice layer hidden.'}</p>
  <p><strong>${de?'Deine Mindmap hat schon Äste?':'Already started the mind map?'}</strong> ${de?'Melde dich, damit auch diese Arbeit erhalten bleibt. Lösche das alte Bild nicht. Einfügen fehlt oder etwas ist abgeschnitten? Stoppe und frage nach Hilfe.':'Ask for help so that this work is kept too. Do not delete the old drawing. Paste missing or something cut off? Stop and ask for help.'}</p>
</section>`;}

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
  <h3>2. iPad-Stift oder Finger?</h3>
  <p class="finger"><strong>Kein iPad-Stift dabei?</strong> Schreibe mit dem Finger. Lass den <strong>Stiftmodus ausgeschaltet</strong>.</p>
  <details class="pencil-help" open><summary>Mit iPad-Stift: Stiftmodus einschalten</summary>
    <ol>
      <li>Öffne <strong>in Sketchbook</strong> das Menü ${menu} → <strong>Einstellungen / Settings</strong> ${settings} (Preferences).</li>
      <li>Wähle <strong>Stift</strong> (Pen Connection) → <strong>Apple Pencil</strong>. Auch dein iPad-Stift heißt dort so.</li>
      <li>Schalte <strong>Stiftmodus / Pen Mode</strong> ein. Lass <strong>Mehrfinger-Gesten</strong> (Enable Multi-touch Gestures) eingeschaltet.</li>
      <li>Gehe mit <strong>Fertig / Done</strong> zurück zum Blatt.</li>
    </ol>
    <p><strong>Stift:</strong> schreiben &amp; skizzieren/malen. <strong>Finger:</strong> Werkzeuge wählen; mit zwei Fingern das Blatt bewegen oder zoomen. Finger zeichnen dann nicht.</p>
    <p>Deine Menüs sehen anders aus oder der Stift schreibt nicht? Melde dich. Nicht die App zurücksetzen.</p>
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
${portraitRescue(l)}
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
  <p><strong>Dateien</strong> zeigt verschiedene Orte. <strong>OneDrive Schule</strong> nutzt dein Microsoft-Schulkonto. <strong>Z:</strong> ist ein anderer Schul-Speicherort.</p>
  <p>Eine Datei auf dem iPad oder in Z: landet <strong>nicht automatisch</strong> in OneDrive. Das testen wir mit deinem Bild.</p>
</section>
<section class="lesson-step" id="dateien-de">
  <h2>2 · Dein Bild in Dateien finden</h2>
  <ol>
    <li>Sichere dein Original: Menü → <strong>Galerie / Gallery</strong>. Wenn gefragt: <strong>Speichern</strong>. Öffne deine Zeichnung wieder.</li>
    <li>Wähle im Menü <strong>Teilen/Exportieren → In Dateien exportieren</strong> (Share/Export → Export to Files).</li>
    <li>Wähle <strong>PNG</strong>. Nenne das Bild <strong>vorname-nachname-mindmap-dateien-1a.png</strong>. Ersetze vorname und nachname durch deinen Namen.</li>
    <li>Wähle <strong>Auf meinem iPad</strong>. Speichere direkt dort, <strong>nicht in einem Unterordner</strong>. Lege hier keinen DGB-Ordner an.</li>
    <li>Speichere das PNG dort. Öffne es in <strong>Dateien</strong>. Sind Titel und Mindmap da? Die Probe-Linien sollen ausgeblendet sein.</li>
  </ol>
  <p><strong>Keine alte Datei ersetzen.</strong> Gibt es den Namen schon? Frage zuerst. Lass die Endung <strong>.png</strong> stehen.</p>
  <p>„Auf meinem iPad“ fehlt oder ist gesperrt? Melde dich. <strong>OneDrive in der Dateien-App ist kein lokaler Speicherort.</strong></p>
  <p>Die lokale Kopie ist nur für diese Übung. <strong>Künftig speicherst du deine Dateien in OneDrive → DGB.</strong></p>
  <h3>Screenshot 1 · Auf meinem iPad</h3>
  <ol>
    <li>Gehe direkt zu <strong>Auf meinem iPad</strong> zurück. Dein Bild mit dem Namen <strong>vorname-nachname-mindmap-dateien-1a.png</strong> muss sichtbar sein.</li>
    <li>Zeige auch den Ort <strong>Auf meinem iPad</strong>: etwa in der Seitenleiste oder im Pfad. Du bist direkt dort, nicht in einem Unterordner.</li>
    <li>Mache einen <strong>Screenshot</strong>. Sichere ihn in <strong>Fotos</strong>.</li>
  </ol>
  <details><summary>Ort zeigen und Screenshot machen</summary><p>Zeige Dateien kurz im Vollbild. Blende die Seitenleiste ein. Du kannst auch die Datei gedrückt halten und <strong>Informationen</strong> öffnen.</p><p>Der Ort ist noch unklar? Frage nach Hilfe. Ein Bild der geöffneten Mindmap allein zeigt den Speicherort nicht.</p><p><strong>Screenshot:</strong> obere Taste + eine Lautstärketaste kurz gleichzeitig drücken. Mit Home-Taste: Home + obere Taste.</p></details>
  <p>Das <strong>PNG</strong> ist ein flaches Bild. Dein Original mit Ebenen bleibt in Sketchbook. „Downloads“ allein sagt noch nicht, wo die Datei liegt.</p>
</section>
<section class="lesson-step" id="onedrive-de">
  <h2>3 · Eine Kopie in dein Schul-OneDrive</h2>
  <p><strong>Bleibe in der Dateien-App.</strong> Nutze dein Microsoft-Schulkonto.</p>
  <ol>
    <li>Öffne <strong>Dateien → Durchsuchen → Auf meinem iPad</strong>.</li>
    <li>Halte <strong>vorname-nachname-mindmap-dateien-1a.png</strong> gedrückt.</li>
    <li>Tippe auf <strong>Bewegen</strong>.</li>
    <li>Wähle <strong>OneDrive → DGB</strong>. Nutze den vorhandenen Ordner.</li>
    <li>Der blaue Knopf wechselt von <strong>Bewegen</strong> zu <strong>Kopieren</strong>.</li>
    <li>Tippe auf <strong>Kopieren</strong>, nicht auf Bewegen.</li>
    <li>Warte, bis die Kopie fertig ist. Öffne sie in <strong>Dateien → OneDrive → DGB</strong>. Sind Titel und Mindmap da?</li>
  </ol>
  <p class="proof"><strong>Prüfe:</strong> Ein kleines Vorschaubild allein reicht nicht. Öffne die Kopie.</p>
  <p>OneDrive oder DGB fehlt? Der Knopf heißt noch Bewegen? <strong>Stoppe und melde dich.</strong></p>
  <h3>Screenshot 2 · OneDrive in Dateien</h3>
  <ol>
    <li>Gehe in <strong>Dateien → OneDrive → DGB</strong> zurück. <strong>vorname-nachname-mindmap-dateien-1a.png</strong> muss sichtbar sein.</li>
    <li>Zeige <strong>OneDrive als Ort</strong> und den Ordner <strong>DGB</strong>. Öffne dafür nicht dein Profil.</li>
    <li>Mache den zweiten <strong>Screenshot</strong>. Sichere ihn in <strong>Fotos</strong>.</li>
  </ol>
  <p><strong>Auf beiden Screenshots:</strong> Keine Passwörter, Kontodaten oder privaten Nachrichten. Ort und Dateiname müssen sichtbar sein. Beim OneDrive-Screenshot auch DGB.</p>
  <p>Gibt es den Dateinamen schon? Frage zuerst. Nichts löschen oder ersetzen.</p>
</section>

<section class="lesson-step" id="abschluss-de">
  <h2>Zum Schluss: In Teams abgeben</h2>
  <p><strong>Diese drei Dateien gibst du ab:</strong></p>
  <ul><li><strong>Deine Mindmap:</strong> die exportierte Datei <strong>vorname-nachname-mindmap-dateien-1a.png</strong>, nicht nur ein Screenshot davon.</li><li><strong>Screenshot 1:</strong> zeigt dein Bild direkt in <strong>Auf meinem iPad</strong>.</li><li><strong>Screenshot 2:</strong> zeigt dein Bild in <strong>Schul-OneDrive → DGB</strong>.</li></ul>
  <ol>
    <li>Öffne in <strong>Teams → Aufgaben</strong> die <strong>Aufgabe, die ich nenne</strong>.</li>
    <li>Tippe auf <strong>Arbeit hinzufügen / Anfügen</strong>. Wähle deine <strong>Mindmap-PNG aus Dateien</strong> und <strong>beide Screenshots aus Fotos</strong>.</li>
    <li>Lass alle drei Dateien hochladen. Öffne jeden Anhang: deine eigene Mindmap und die zwei richtigen Speicherorte?</li>
    <li>Tippe auf <strong>Abgeben</strong>. Prüfe die Bestätigung: <strong>Abgegeben</strong>.</li>
  </ol>
  <p><strong>Nur Anhängen reicht nicht!</strong> Nicht nur in einen Chat senden. Keine öffentliche Freigabe.</p>
  <p>Eine Datei oder ein Screenshot fehlt? Melde dich, bevor du abgibst. Nichts erfinden.</p>
</section>
${browserBonus(l)}`;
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
  <h3>2. iPad stylus or finger?</h3><p class="finger"><strong>No iPad stylus today?</strong> Write with your finger. Leave <strong>Stiftmodus / Pen Mode off</strong>.</p>
  <details class="pencil-help" open><summary>With an iPad stylus: turn on Pen Mode</summary><ol>
    <li><strong>In Sketchbook</strong>, open the menu ${menu} → <strong>Einstellungen / Settings</strong> ${settings} (Preferences).</li>
    <li>Choose <strong>Stift</strong> (Pen Connection) → <strong>Apple Pencil</strong>. Your iPad stylus appears under this name too.</li>
    <li>Turn on <strong>Stiftmodus / Pen Mode</strong>. Leave <strong>Enable Multi-touch Gestures</strong> on.</li>
    <li>Return to the page with <strong>Fertig / Done</strong>.</li></ol>
    <p><strong>Stylus:</strong> write &amp; sketch/paint. <strong>Fingers:</strong> select tools; use two fingers to move or zoom the canvas. Fingers no longer draw.</p><p>Different menus, or the stylus does not write? Ask for help. Do not reset the app.</p>
  </details>
  <h3>3. Write by hand on your page</h3><p>Choose a pen on the left. Write with your <strong>Pencil</strong> or your <strong>finger</strong>:</p>
  <ul class="write-list"><li><strong>your name</strong></li><li><strong>today’s date</strong></li><li><strong>1a</strong></li><li><strong>Mindmap - Dateien/OneDrive/Schule</strong></li></ul>
  ${figure('oberflaeche.png','Official Sketchbook iPad interface: 1 canvas, 3 pens, 6 layers','<strong>1</strong> = your page · <strong>3</strong> = pens · <strong>6</strong> = layers on the right. Tap to enlarge.',copy)}
  <h3>4. A NEW LAYER for trying things</h3><ol><li>Find the <strong>Layer Editor</strong> on the right. Tap <strong>+ at its top</strong> ${plus}.</li><li>A new layer appears above your title. The <strong>blue outline</strong> shows the active layer.</li></ol>
  ${figure('neue-ebene.png','Crop of the official layer screenshot: plus at the top, blue outline on the active layer','<strong>+ at the top</strong> = new layer. The blue outline shows where you draw. Cropped from Sketchbook Help.',copy)}
  <p class="ready"><strong>👍 Give me a thumbs up!</strong><br>Three apps in the Dock, school OneDrive signed in, title written and new layer ready?</p>
  <p><strong>Until everyone is ready:</strong> try pens, colours and lines on the <strong>new layer</strong>. Your title stays underneath.</p><p class="wait"><strong>Wait for our class start signal.</strong> Only then continue below.</p>
</section>
${portraitRescue(l)}
<section class="lesson-step" id="mindmap-en"><h2>1 · Listen, then draw your OWN mind map</h2><ol>
  <li>Return to <strong>your drawing in Sketchbook</strong>.</li><li>Hide the <strong>practice layer</strong> with its <strong>eye icon</strong>. Keep your title visible.</li><li><strong>Put the Pencil down. Listen now.</strong> I will explain where files can live. Do not draw yet.</li><li>After the explanation, tap <strong>+</strong> for a new layer. Draw <strong>your OWN mind map</strong> with your pictures and words.</li><li>Show the locations and connections: <strong>iPad / Dateien</strong>, <strong>OneDrive</strong>, <strong>school computer / Z:</strong>. Which account do you need?</li></ol>
  <p><strong>The image below is only an example.</strong> Do not copy it. Your mind map can look completely different.</p>
  ${figure('mindmap-beispiel.png','Teacher-supplied example mind map: iPad, Files app, OneDrive and school computer with Z drive','Example from the other group. <strong>Draw your own version.</strong> Tap to enlarge.',copy)}
  <p><strong>Dateien</strong> shows different locations. <strong>School OneDrive</strong> uses your Microsoft school account. <strong>Z:</strong> is another school storage location.</p><p>A file on the iPad or in Z: does <strong>not automatically</strong> appear in OneDrive. We will test this with your image.</p></section>
<section class="lesson-step" id="dateien-en"><h2>2 · Find your image in Dateien</h2><ol>
  <li>Save the original: menu → <strong>Galerie / Gallery</strong>. Choose <strong>Speichern / Save</strong> if asked. Reopen your drawing.</li><li>Choose <strong>Teilen/Exportieren → In Dateien exportieren</strong> (Share/Export → Export to Files) in the menu.</li><li>Choose <strong>PNG</strong>. Name the image <strong>vorname-nachname-mindmap-dateien-1a.png</strong>. Replace vorname and nachname with your own first and last name.</li><li>Choose <strong>Auf meinem iPad</strong>. Save directly there, <strong>not inside a subfolder</strong>. Do not create a local DGB folder.</li><li>Save the PNG there. Open it in <strong>Dateien</strong>. Are title and mind map visible? Hide the practice lines before export.</li></ol>
  <p><strong>Do not replace an old file.</strong> If the name already exists, ask first. Keep the <strong>.png</strong> extension.</p><p>Auf meinem iPad missing or blocked? Ask for help. <strong>OneDrive inside Dateien is not local storage.</strong></p>
  <p>The local copy is only for this exercise. <strong>For future work, save your files in OneDrive → DGB.</strong></p>
  <h3>Screenshot 1 · On My iPad</h3><ol><li>Return directly to <strong>Auf meinem iPad</strong>. Your image named <strong>vorname-nachname-mindmap-dateien-1a.png</strong> must be visible.</li><li>Also show <strong>Auf meinem iPad</strong>, for example in the sidebar or path. Stay directly there, not inside a subfolder.</li><li>Take a <strong>screenshot</strong>. Save it in <strong>Fotos</strong>.</li></ol>
  <details><summary>Show the location and take a screenshot</summary><p>Show Dateien briefly in full screen. Open its sidebar. You can also hold the file and open <strong>Informationen</strong>.</p><p>Location still unclear? Ask for help. The opened mind map alone does not prove its location.</p><p><strong>Screenshot:</strong> briefly press the top button and a volume button together. With a Home button: Home + top button.</p></details>
  <p><strong>PNG</strong> is a flat image. Keep the layered original in Sketchbook. Downloads alone does not tell you the storage location.</p></section>
<section class="lesson-step" id="onedrive-en">
  <h2>3 · A copy in your school OneDrive</h2>
  <p><strong>Stay in the Dateien app.</strong> Use your Microsoft school account.</p>
  <ol>
    <li>Open <strong>Dateien → Durchsuchen → Auf meinem iPad</strong>.</li>
    <li>Touch and hold <strong>vorname-nachname-mindmap-dateien-1a.png</strong>.</li>
    <li>Tap <strong>Bewegen</strong> (Move).</li>
    <li>Choose <strong>OneDrive → DGB</strong>. Use the existing folder.</li>
    <li>The blue button changes from <strong>Bewegen</strong> to <strong>Kopieren</strong>.</li>
    <li>Tap <strong>Kopieren</strong> (Copy), not Bewegen.</li>
    <li>Wait for the copy to finish. Open it in <strong>Dateien → OneDrive → DGB</strong>. Are title and mind map there?</li>
  </ol>
  <p class="proof"><strong>Check:</strong> a small thumbnail alone is not enough. Open the copy.</p>
  <p>OneDrive or DGB missing? Button still says Bewegen? <strong>Stop and ask for help.</strong></p>
  <h3>Screenshot 2 · OneDrive in Dateien</h3>
  <ol>
    <li>Return to <strong>Dateien → OneDrive → DGB</strong>. <strong>vorname-nachname-mindmap-dateien-1a.png</strong> must be visible.</li>
    <li>Show <strong>OneDrive as the location</strong> and folder <strong>DGB</strong>. Do not open your profile.</li>
    <li>Take the second <strong>screenshot</strong>. Save it in <strong>Fotos</strong>.</li>
  </ol>
  <p><strong>Both screenshots:</strong> no passwords, account details or private messages. Show the location and filename. Also show DGB in the OneDrive screenshot.</p>
  <p>Filename already exists? Ask first. Do not delete or replace anything.</p>
</section>

<section class="lesson-step" id="abschluss-en"><h2>Finish: hand in through Teams</h2><p><strong>Hand in these three files:</strong></p><ul><li><strong>Your mind map:</strong> the exported <strong>vorname-nachname-mindmap-dateien-1a.png</strong>, not only a screenshot of it.</li><li><strong>Screenshot 1:</strong> shows your image directly in <strong>Auf meinem iPad</strong>.</li><li><strong>Screenshot 2:</strong> shows your image in <strong>school OneDrive → DGB</strong>.</li></ul><ol><li>Open <strong>Teams → Aufgaben</strong> and the <strong>assignment named by your teacher</strong>.</li><li>Tap <strong>Arbeit hinzufügen / Anfügen</strong>. Choose your <strong>mind map PNG from Dateien</strong> and <strong>both screenshots from Fotos</strong>.</li><li>Let all three files upload. Open each attachment: your own mind map and the two correct locations?</li><li>Tap <strong>Abgeben</strong>. Check the confirmation: <strong>Abgegeben</strong>.</li></ol><p><strong>Attaching alone is not enough!</strong> Do not send only to a chat. No public sharing.</p><p>Missing a file or screenshot? Ask for help before handing in. Do not invent evidence.</p></section>
${browserBonus(l)}`;
}
function footer(l){return `<details class="sources"><summary>${l==='de'?'Bildquellen und Hilfe':'Image sources and help'}</summary><p>${l==='de'?'Mindmap-Beispiel: von der Lehrperson bereitgestellte Vorlage. Offizielle Sketchbook-Screenshots und Symbole: © Sketchbook, Inc. Für diese Anleitung proportional verkleinert; Ebenenbild zugeschnitten. Die Bilder sind Beispiele, keine Aufnahmen unserer Schul-iPads. Antippen öffnet das Original.':'Mind map example: supplied by the teacher. Official Sketchbook screenshots and icons: © Sketchbook, Inc. Proportionally resized for this lesson; layer image cropped. These are examples, not school-iPad captures. Tap to open originals.'}</p><ul><li><a href="https://help.sketchbook.com/docs/introduction-to-sketchbook#mobile">Sketchbook: Introduction (mobile)</a></li><li><a href="https://help.sketchbook.com/docs/preferences-in-sketchbook#mobile">Sketchbook: Preferences / Apple Pencil</a></li><li><a href="https://help.sketchbook.com/docs/adding-layers#mobile">Sketchbook: Neue Ebene / new layer</a></li><li><a href="https://help.sketchbook.com/docs/creating-a-canvas#mobile">Sketchbook: New Sketch</a></li><li><a href="https://help.sketchbook.com/docs/exporting-images">Sketchbook: Export</a></li><li><a href="https://help.sketchbook.com/docs/copying-and-pasting#mobile">Sketchbook: Copy / Paste</a></li><li><a href="https://help.sketchbook.com/docs/transforms#mobile">Sketchbook: Transform</a></li><li><a href="images/sketchbook-10/SOURCES.md">${l==='de'?'Bildnachweise':'Image credits'}</a></li></ul><p>${l==='de'?'OneDrive-Anmeldung, Unt.Portal und Apple-Pencil-Menüs müssen am Schulgerät geprüft werden. Keine Käufe und keine neuen Privatkonten nötig.':'OneDrive sign-in, Unt.Portal and Apple Pencil menus need a school-device check. No purchases or new private accounts required.'}</p></details><details class="teacher"><summary>${l==='de'?'Für die Lehrperson':'For the teacher'}</summary><p>${l==='de'?'Do Now A und B stehen zuerst. Die Lernenden zeigen ihren Daumen und warten mit der Probe-Ebene auf das gemeinsame Startsignal. Danach folgen Mindmap, PNG in Dateien und OneDrive-Kopie. PNG und zwei Speicherort-Screenshots werden in der genannten Teams-Aufgabe abgegeben. Der Browser-Bonus kommt danach; sein Screenshot wird zusätzlich angehängt und erneut abgegeben. Anmeldung, Installation und Stift-Verbindung vorher prüfen.':'Do Now A and B come first. Pupils show thumbs up and experiment on a separate layer until the class start signal. Then: mind map, PNG in Files and OneDrive copy. Submit the PNG and two location screenshots to the teacher-named Teams assignment. The browser bonus follows afterwards; attach its screenshot and hand in again. Check sign-in, installation and stylus connection beforehand.'}</p><p><a href="${slug}-OneNote${l==='en'?'-EN':''}.html">${l==='de'?'Optionale Kopieransicht (Deutsch)':'Optional copy view (English)'}</a></p></details><p><a href="index.html">← 1A</a></p>`;}
export function build(){const dir=path.join(root,'1a-dgb');const sections=['de','en'].map(l=>`<section data-lang="${l}"><header class="site-header"><h1>${title}</h1><p>${l==='de'?'Beginne mit Do Now A und B.':'Start with Do Now A and B.'}</p></header><nav class="task-nav" aria-label="${l==='de'?'Aufgaben':'Tasks'}">${[['do-now-a','Do Now A'],['do-now-b','Do Now B'],['portrait-hilfe',l==='de'?'WICHTIG':'IMPORTANT'],['mindmap',l==='de'?'Gemeinsam weiter':'Continue together'],['dateien','Dateien'],['onedrive','OneDrive'],['abschluss','Teams'],['zweiter-weg','Bonus']].map(([id,label])=>`<a href="#${id}-${l}">${label}</a>`).join('')}</nav>${content(l)}${footer(l)}</section>`).join('\n');
fs.writeFileSync(path.join(dir,slug+'.html'),`<!doctype html>\n<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} – 1A</title><link rel="stylesheet" href="../assets/styles.css"><link rel="stylesheet" href="../assets/breadcrumbs.css"><link rel="stylesheet" href="${slug}.css"><script src="../assets/language.js" defer></script></head><body><div class="language-switch" role="group" aria-label="Sprache / Language"><button data-set-lang="de" aria-pressed="true">DE</button><button data-set-lang="en" aria-pressed="false">EN</button></div><main class="site-shell"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html">GRG23</a> › <a href="index.html">1A</a> › 10</nav>${sections}</main></body></html>\n`);
for(const l of ['de','en']){let s=content(l,true).replace(/<details[^>]*>/g,'<section>').replace(/<\/details>/g,'</section>').replace(/<summary>/g,'<h3>').replace(/<\/summary>/g,'</h3>').replace(/href="([^"]+)"/g,(_,v)=>`href="${new URL(v,base).href}"`).replace(/src="([^"]+)"/g,(_,v)=>`src="${new URL(v,base).href}"`).replace(/<h2>/g,'<h2 style="font-family:\'Times New Roman\',Times,serif;font-size:16pt;">').replace(/<h3>/g,'<h3 style="font-family:\'Times New Roman\',Times,serif;font-size:14pt;">');
s=s.replace(/<h2 style="([^"]+)">Do Now A/g,'<h2 style="$1background-color:#ffff00;">Do Now A');
fs.writeFileSync(path.join(dir,slug+'-OneNote'+(l==='en'?'-EN':'')+'.html'),`<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>${title}</title></head><body style="font-family:'Times New Roman',Times,serif;font-size:12pt;color:#000000;background-color:#ffffff;"><h1 style="font-family:'Times New Roman',Times,serif;font-size:22pt;">${title}</h1>${s}<p>${l==='de'?'Meine Notiz: [Was klappt schon? Wo brauche ich Hilfe?]':'My note: [What worked? Where do I need help?]'}</p><p>© Sketchbook, Inc. <a href="https://help.sketchbook.com/docs/introduction-to-sketchbook#mobile">Sketchbook Help</a></p></body></html>\n`);}
console.log('Built 1A lesson 10 and two single-language copy views');}
if(import.meta.main)build();
