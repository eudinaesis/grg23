#!/usr/bin/env node
// Verify recorded vendor bytes and source archive. This intentionally does not
// claim to regenerate the packager's unversioned prebuilt scaffolding bundle.
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(await readFile(resolve(root, 'vendor/manifest.json'), 'utf8'));
for (const [file, info] of Object.entries(manifest.assets)) {
  const vendorPath = resolve(root, 'vendor', file);
  let bytes;
  try { bytes = await readFile(vendorPath); }
  catch { bytes = await readFile(resolve(root, 'src', file)); }
  const actual = createHash('sha256').update(bytes).digest('hex');
  if (actual !== info.sha256) throw new Error(`${file}: SHA-256 mismatch (${actual})`);
  console.log(`verified ${file}`);
}
const archive = await readFile(resolve(root, 'vendor/blocks-source.tar.gz'));
const archiveHash = createHash('sha256').update(archive).digest('hex');
if (archiveHash !== manifest.assets['blocks.js'].sourceArchiveSha256) throw new Error('blocks source archive SHA-256 mismatch');
console.log('verified blocks source archive');
for(const [file,hash]of Object.entries(manifest.sources)){const bytes=await readFile(resolve(root,'vendor/source',file));if(createHash('sha256').update(bytes).digest('hex')!==hash)throw Error(file+': source hash mismatch');console.log('verified source '+file)}
