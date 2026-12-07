import {build} from 'vite';
import {mkdir,rm,readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {root,paths,names,hash,json} from './paths.mjs';
const track=process.argv[2], {project,out,folder,site,evidence}=paths(track);
await rm(out,{recursive:true,force:true});await rm(evidence,{recursive:true,force:true});await mkdir(evidence,{recursive:true});
await build({configFile:join(project,'dev','vite.config.mjs'),configLoader:'native'});
const htmlPath=join(site,'index.html');let html=await readFile(htmlPath,'utf8');
let csp;
if(track==='internal'){
  const policy=await json(join(project,'deploy/policy.json'));
  assert.deepEqual(await names(site),policy.allowedRuntimeFiles);
  const hashes=tag=>[...html.matchAll(new RegExp(`<${tag}\\b([^>]*)>([\\s\\S]*?)</${tag}>`,'gi'))].filter(m=>!m[1].includes('type="application/json"')).map(m=>`'sha256-${hash(m[2],'base64')}'`).join(' ');
  assert(hashes('script')&&hashes('style'),'인라인 코드가 없습니다.');
  csp=`default-src 'none'; script-src ${hashes('script')}; style-src ${hashes('style')}; img-src data:; connect-src 'none'; frame-src 'none'; form-action 'none'; base-uri 'none'`;
}else{
  const headers=await json(join(project,'deploy/headers.json'));
  csp=headers['Content-Security-Policy'].replace(/frame-ancestors[^;]*;\s*/,''); // frame-ancestors is an HTTP-only directive.
  const esc=v=>v.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
  const lines=Object.entries(headers).map(([k,v])=>`<remove name="${esc(k)}"/><add name="${esc(k)}" value="${esc(v)}"/>`);
  await writeFile(join(site,'web.config'),`<?xml version="1.0" encoding="utf-8"?>\n<configuration><system.webServer><directoryBrowse enabled="false"/><defaultDocument enabled="true"><files><clear/><add value="index.html"/></files></defaultDocument><staticContent><remove fileExtension=".json"/><mimeMap fileExtension=".json" mimeType="application/json"/></staticContent><httpProtocol><customHeaders>${lines.join('\n')}</customHeaders></httpProtocol></system.webServer></configuration>\n`);
  assert((await readFile(join(evidence,'bundle.json'))).length>0);
}
html=html.replace(/<head>/i,`<head><meta http-equiv="Content-Security-Policy" content="${csp}">`);
await writeFile(htmlPath,html);
if(track==='internal'){
  const author=join(root,'authoring','internal');await mkdir(author,{recursive:true});
  const {maxBytes}=await json(join(project,'deploy/policy.json'));
  let editor=(await readFile(join(project,'dev/editor.html'),'utf8')).replace('@@TEMPLATE@@',Buffer.from(html).toString('base64')).replace('@@MAX_BYTES@@',String(maxBytes));
  const js=editor.match(/<script>([\s\S]*?)<\/script>/)[1],css=editor.match(/<style>([\s\S]*?)<\/style>/)[1];
  const authorPolicy=`default-src 'none'; script-src 'sha256-${hash(js,'base64')}'; style-src 'sha256-${hash(css,'base64')}'; img-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'`;
  editor=editor.replace('<head>',`<head><meta http-equiv="Content-Security-Policy" content="${authorPolicy}">`);
  await writeFile(join(author,'catalog-editor.html'),editor);
}
const files=[];
for(const path of await names(site)){
  const bytes=await readFile(join(site,path));files.push({path:folder+'/'+path,bytes:bytes.length,sha256:hash(bytes)});
}
if(track==='internal') assert(files[0].bytes<=(await json(join(project,'deploy/policy.json'))).maxBytes,'단일 파일 용량 한도를 초과했습니다.');
else assert(files.every(f=>/^site\/(index\.html|toolkit\.json|web\.config|assets\/[\w.-]+\.(js|css))$/.test(f.path)),'운영 파일 허용 목록 위반');
let revision=process.env.GITHUB_SHA||null;
if(!revision){try{
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();
  if(!git('status','--porcelain'))revision=git('rev-parse','HEAD');
}catch{ /* An unpacked source folder has no verifiable commit. */ }}
// Local builds without CI provenance must never be mistaken for a signed release.
await writeFile(join(out,'manifest.json'),JSON.stringify({track,source:process.env.GITHUB_SHA||'local-working-copy',commit:revision||null,entry:folder+'/index.html',files},null,2)+'\n');
