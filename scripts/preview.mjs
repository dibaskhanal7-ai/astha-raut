import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
const root = resolve('dist');
const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png'};
const port = Number(process.env.PORT || 4173);
createServer(async (request,response) => {
  try {
    const url = new URL(request.url,'http://127.0.0.1');
    const path = resolve(root,'.' + decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
    if (!path.startsWith(root + sep)) { response.writeHead(403).end(); return; }
    const body = await readFile(path);
    response.writeHead(200,{'Content-Type':mime[extname(path)] || 'application/octet-stream'}).end(body);
  } catch { response.writeHead(404).end('Not found'); }
}).listen(port,'127.0.0.1',() => console.log('Preview: http://127.0.0.1:' + port));


