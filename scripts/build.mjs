import { access, cp, mkdir, readFile, rm } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { spawnSync } from 'node:child_process';
const files = ['index.html','styles.css','app.js','projects-app.js','images'];
const output = resolve('dist');
const html = await readFile('index.html','utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
if (new Set(ids).size !== ids.length) throw new Error('Duplicate HTML ID');
for (const [,url] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
  if (url.startsWith('#') && !ids.includes(url.slice(1))) throw new Error('Broken anchor ' + url);
  if (url.startsWith('./')) {
    const asset = resolve(url.split(/[?#]/,1)[0]);
    if (!asset.startsWith(process.cwd() + sep)) throw new Error('Asset escapes project directory');
    await access(asset);
  }
}
for (const script of ['app.js','projects-app.js']) {
  const syntax = spawnSync(process.execPath,['--check',script],{stdio:'inherit'});
  if (syntax.status !== 0) throw new Error('JavaScript syntax check failed: ' + script);
}
await rm(output,{recursive:true,force:true});
await mkdir(output);
for (const file of files) await cp(file,resolve(output,file),{recursive:true});
console.log('Build complete. Local assets, anchors, and JavaScript syntax checked.');

