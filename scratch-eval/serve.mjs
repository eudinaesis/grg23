import path from 'node:path';
const root=import.meta.dir;
Bun.serve({hostname:'127.0.0.1',port:Number(process.env.PORT)||8766,fetch(req){let file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url).pathname));if(!file.startsWith(root+'/')&&file!==root)return new Response('Forbidden',{status:403});if(file===root)file+='/index.html';const f=Bun.file(file);return f.exists().then(ok=>ok?new Response(f):new Response('Not found',{status:404}))}});
console.log('Scratch Review http://127.0.0.1:8766');
