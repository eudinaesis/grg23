// Inspect the ZIP directory before allocating decompressed assets.
export function validateSb3Zip(buffer) {
 const v=new DataView(buffer);if(v.byteLength<22)throw Error('Not a valid .sb3 ZIP file.');
 let end=-1;for(let i=v.byteLength-22;i>=Math.max(0,v.byteLength-65557);i--)if(v.getUint32(i,true)===0x06054b50){end=i;break}
 if(end<0)throw Error('Missing ZIP directory.');
 if(v.getUint16(end+4,true)||v.getUint16(end+6,true))throw Error('Multi-part ZIP files are not supported.');
 const count=v.getUint16(end+10,true),start=v.getUint32(end+16,true);if(count===65535||count>4000)throw Error('Too many ZIP entries (maximum 4000).');
 let p=start,total=0,projects=0;const decoder=new TextDecoder();
 for(let n=0;n<count;n++){
  if(p+46>end||v.getUint32(p,true)!==0x02014b50)throw Error('Damaged ZIP directory.');
  if(v.getUint16(p+8,true)&1)throw Error('Encrypted projects are unsupported.');
  const size=v.getUint32(p+24,true),a=v.getUint16(p+28,true),b=v.getUint16(p+30,true),c=v.getUint16(p+32,true);
  if(size===0xffffffff||p+46+a+b+c>end)throw Error('Invalid ZIP entry.');
  total+=size;if(total>200*1024*1024)throw Error('Expanded project exceeds the 200 MiB safety limit.');
  const name=decoder.decode(new Uint8Array(buffer,p+46,a));if(name.endsWith('/project.json'))throw Error('Expected exactly one project.json in the .sb3 file.');if(name==='project.json')projects++;
  if(name.includes('..')||name.includes('\0'))throw Error('Unsafe ZIP entry name.');
  p+=46+a+b+c;
 }
 if(projects!==1)throw Error('Expected exactly one project.json in the .sb3 file.');
 return {entries:count,expandedBytes:total};
}
