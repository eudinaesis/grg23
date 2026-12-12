import {describe, expect, test} from 'bun:test';
import JSZip from '@turbowarp/jszip';
import {validateSb3Zip} from '../src/zip.js';

async function zip(files = {'project.json':'{}'}) {
  const archive = new JSZip();
  for (const [name, data] of Object.entries(files)) archive.file(name, data);
  return archive.generateAsync({type:'arraybuffer', compression:'STORE'});
}
function centralOffsets(buffer) {
  const view = new DataView(buffer), out = [];
  for (let i=0; i+46<=buffer.byteLength; i++) if (view.getUint32(i,true)===0x02014b50) out.push(i);
  return out;
}

describe('validateSb3Zip', () => {
  test('accepts a valid archive and reports entry and expanded sizes', async () => {
    const result = validateSb3Zip(await zip({'project.json':'{}','asset.dat':'abc'}));
    expect(result).toEqual({entries:2, expandedBytes:5});
  });
  test('rejects invalid and truncated archives', async () => {
    expect(() => validateSb3Zip(new ArrayBuffer(8))).toThrow('Not a valid');
    const valid = await zip();
    expect(() => validateSb3Zip(valid.slice(0, valid.byteLength-10))).toThrow();
  });
  test('requires exactly one root project.json', async () => {
    const missing = await zip({'other.txt':'x'});
    const nested = await zip({'project.json':'{}','folder/project.json':'{}'});
    expect(() => validateSb3Zip(missing)).toThrow('exactly one project.json');
    expect(() => validateSb3Zip(nested)).toThrow('exactly one project.json');
  });
  test('rejects traversal names', async () => {
    const parent = await zip({'project.json':'{}','../escape':'x'});
    const embedded = await zip({'project.json':'{}','folder/../escape':'x'});
    expect(() => validateSb3Zip(parent)).toThrow('Unsafe ZIP entry');
    expect(() => validateSb3Zip(embedded)).toThrow('Unsafe ZIP entry');
  });
  test('rejects more than 4000 entries', async () => {
    const files = {'project.json':'{}'};
    for (let i=0; i<4000; i++) files[`f${i}`] = '';
    const buffer = await zip(files);
    expect(() => validateSb3Zip(buffer)).toThrow('Too many ZIP entries');
  });
  test('rejects encryption flagged in central directory metadata', async () => {
    const buffer = await zip();
    const offset = centralOffsets(buffer)[0];
    new DataView(buffer).setUint16(offset+8, 1, true);
    expect(() => validateSb3Zip(buffer)).toThrow('Encrypted projects');
  });
  test('rejects expanded-size limit using central metadata only', async () => {
    const buffer = await zip();
    const view = new DataView(buffer), offset = centralOffsets(buffer)[0];
    view.setUint32(offset+24, 200*1024*1024+1, true);
    expect(() => validateSb3Zip(buffer)).toThrow('200 MiB safety limit');
  });
});
