import {readdirSync,readFileSync,writeFileSync,mkdirSync,statSync} from 'fs';import {join,relative} from 'path';
const files=[];function walk(d){for(const e of readdirSync(d)){const p=join(d,e);statSync(p).isDirectory()?walk(p):files.push(p)}}
walk('assets');mkdirSync('assets-bundle',{recursive:true});const manifest=[];
for(const f of files.sort()){const rel=relative('.',f);if(rel.endsWith('manifest.json')){writeFileSync('assets-bundle/manifest-src.json',readFileSync(f));manifest.push({path:rel,bundle:'assets-bundle/manifest-src.json'});continue}
const b='assets-bundle/'+rel.replaceAll('/','__')+'.b64';writeFileSync(b,readFileSync(f).toString('base64'));manifest.push({path:rel,bundle:b})}
writeFileSync('assets-bundle/manifest.json',JSON.stringify(manifest,null,1));console.log(manifest.length,'files packed');
