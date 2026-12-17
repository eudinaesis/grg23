/** Generate the public Rome pages from student-only bilingual content.json. No teacher/private source dependency. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dir=path.join(root,'5d-gpb/rom-macht');
const data=JSON.parse(fs.readFileSync(path.join(dir,'content.json'),'utf8'));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rich=s=>String(s).split(/(\*\*[^]*?\*\*)/g).map(s=>s.startsWith('**')?'<strong>'+esc(s.slice(2,-2))+'</strong>':esc(s)).join('');
const pair=(de,en)=>`<span data-lang="de">${de}</span><span data-lang="en">${en}</span>`;
const nav=()=>`<nav class="unit-nav"><a href="index.html">${pair('Übersicht','Overview')}</a>${data.lessons.map(d=>`<a href="${d.id}.html">${pair(d.id==='republik'?'Machtbegrenzung':'Institutioneller Zusammenbruch',d.id==='republik'?'Checks and balances':'Institutional collapse')}</a>`).join('')}</nav>`;
function block(b,l){
 const t=x=>{if(!x||typeof x[l]!=='string')throw Error('Missing translation');return rich(x[l]);};
 if(b.kind==='p')return `<p>${t(b.text)}</p>`;
 if(b.kind==='h'){const id=b.text.en.match(/^Activity (\d+)/)?.[1];return `<h2${id?` id="activity-${id}-${l}"`:''}>${t(b.text)}</h2>`;}
 if(b.kind==='list')return `<ul>${b.items.map(x=>`<li>${t(x)}</li>`).join('')}</ul>`;
 if(b.kind==='box')return `<div class="answer-space" style="--answer-height:${Number(b.h)}cm" role="img" aria-label="${l==='de'?'Leerer Schreibbereich':'Blank writing space'}"></div>`;
 if(b.kind==='table'){
  const total=b.widths.reduce((a,b)=>a+b,0);
  return `<div class="table-scroll" role="region" tabindex="0" aria-label="${l==='de'?'Tabelle; bei Bedarf seitlich scrollen':'Table; scroll sideways if needed'}"><table><colgroup>${b.widths.map(w=>`<col style="width:${(w/total*100).toFixed(3)}%">`).join('')}</colgroup><thead><tr>${b.headers.map(x=>`<th scope="col">${t(x)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(row=>'<tr>'+row.map((x,i)=>x.blank!==undefined?`<td class="blank-cell" aria-label="${l==='de'?'Leeres Antwortfeld':'Blank answer cell'}"><div style="min-height:${Number(x.blank)}cm"></div></td>`:`<${i===0?'th scope="row"':'td'}>${t(x)}</${i===0?'th':'td'}>`).join('')+'</tr>').join('')}</tbody></table></div>`;
 }
 throw Error('Unsupported public block '+b.kind);
}
const blocks=(bs,l)=>bs.map(b=>block(b,l)).join('\n');

function shell(title,body){return `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} · 5D GPB</title><link rel="stylesheet" href="../../assets/styles.css"><link rel="stylesheet" href="rome.css"><script src="../../assets/language.js" defer></script></head><body><div class="language-switch" role="group" aria-label="Sprache / Language"><button data-set-lang="de" aria-pressed="true">DE</button><button data-set-lang="en" aria-pressed="false">EN</button></div><main class="site-shell"><nav aria-label="Breadcrumb"><a href="../../index.html">GRG23</a> → <a href="../index.html">5D GPB</a> → <a href="index.html">Rom / Rome</a></nav>${nav()}${body}</main><footer class="site-shell credits">${pair('Buchbezüge: Zeitbilder 5/6, ÖBV 2017. Nutze dein Buch; gedruckte Seitenzahlen.','Book references: Zeitbilder 5/6, ÖBV 2017. Use your book; printed page numbers.')}</footer></body></html>`;}
for(const lesson of data.lessons){
 let body=`<header class="site-header"><h1>${pair(lesson.title.de,lesson.title.en)}</h1><p>${pair(lesson.subtitle.de,lesson.subtitle.en)}</p></header><aside class="note">${pair(rich(lesson.notice.de),rich(lesson.notice.en))}</aside><p><a href="${lesson.pdf}">${pair('Ursprüngliches Arbeitsblatt · PDF · Englisch','Original worksheet · PDF · English')}</a> · OneNote: <a href="${lesson.id}-OneNote.html">DE</a> / <a href="${lesson.id}-OneNote-EN.html">EN</a></p>`;
 for(const l of ['de','en'])body+=`<div data-lang="${l}" class="handout">${blocks([...lesson.pages.flat(),...lesson.help],l)}</div>`;
 fs.writeFileSync(path.join(dir,lesson.id+'.html'),shell(lesson.title.de,body));
 for(const l of ['de','en']){
 let material=blocks([...lesson.pages.flat(),...lesson.help],l).replaceAll(/href="(?!https:)([^"#]+)"/g,(_,u)=>`href="https://pnorthup.me/grg23/5d-gpb/rom-macht/${u}"`);
 const copy=`<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(lesson.title[l])} – OneNote</title></head><body style="font-family:'Times New Roman',Times,serif;font-size:12pt;color:#000000;background-color:#ffffff;"><h1 style="font-family:'Times New Roman',Times,serif;font-size:22pt;">${esc(lesson.title[l])}</h1><p><span style="background-color:#ffff00;">${rich(lesson.notice[l])}</span></p><p><a href="https://pnorthup.me/grg23/5d-gpb/rom-macht/${lesson.pdf}">PDF</a></p>${material.replaceAll('<h2','<h2 style="font-family:&#39;Times New Roman&#39;,Times,serif;font-size:16pt;"')}</body></html>`;
 fs.writeFileSync(path.join(dir,lesson.id+(l==='de'?'-OneNote.html':'-OneNote-EN.html')),copy);
 }
}
const cards=data.lessons.map(d=>`<a class="card" href="${d.id}.html"><h2>${pair(d.title.de,d.title.en)}</h2><p>${pair(d.subtitle.de,d.subtitle.en)}</p></a>`).join('');
fs.writeFileSync(path.join(dir,'index.html'),shell('Römische Republik',`<header class="site-header"><h1>${pair('Römische Republik','Roman Republic')}</h1><p>${pair('Unsere bisherigen Unterrichtseinheiten','Our lessons so far')}</p></header><div class="card-grid">${cards}</div><aside class="note">${pair('Unser Stand: Nach den Machtbegrenzungen haben wir A–E, Caesar und die Gracchen besprochen. Die zweite Seite zeigt genau, was gemeinsam bearbeitet wurde und wo wir aufgehört haben.','Where we are: after checks and balances we discussed A–E, Caesar and the Gracchi. The second page distinguishes what we covered together and where we stopped.')}</aside>`));
console.log('Built two current bilingual lessons, overview and four OneNote companions.');
