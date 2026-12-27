import {readFileSync,writeFileSync,mkdirSync,copyFileSync,rmSync} from 'fs';import {dirname,join} from 'path';
rmSync('dist',{recursive:true,force:true});mkdirSync('dist',{recursive:true});
const manifest=JSON.parse(readFileSync('assets-bundle/manifest.json','utf8'));
for(const {path,bundle} of manifest){const out=join('dist',path);mkdirSync(dirname(out),{recursive:true});
writeFileSync(out,bundle.endsWith('.b64')?Buffer.from(readFileSync(bundle,'utf8'),'base64'):readFileSync(bundle))}
copyFileSync('index.html','dist/index.html');console.log('built dist with',manifest.length,'assets');
