// Test fixture only: exercise a nested HTTPS mount without modifying any host or trusting its certificate globally.
import https from 'node:https';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,extname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {once} from 'node:events';
export async function host(site,files,headers){
  const dir=await mkdtemp(join(tmpdir(),'mindlogic-tls-'));
  let server,fail=false;
  const cleanup=async()=>{if(server?.listening){server.closeAllConnections();await new Promise(r=>server.close(r));}await rm(dir,{recursive:true,force:true});};
  try{
    const winSSL=join(process.env.ProgramFiles||'C:/Program Files','Git/usr/bin/openssl.exe');
    const ssl=process.platform==='win32'&&existsSync(winSSL)?winSSL:'openssl';
    execFileSync(ssl,['req','-x509','-newkey','rsa:2048','-nodes','-days','1','-subj','/CN=localhost','-keyout','test.key','-out','test.crt'],{cwd:dir,stdio:'ignore'});
    const types={'.html':'text/html; charset=utf-8','.json':'application/json; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
    server=https.createServer({key:await readFile(join(dir,'test.key')),cert:await readFile(join(dir,'test.crt'))},async(req,res)=>{
      const url=new URL(req.url,'https://localhost'),sub='/handbook/';const name=url.pathname.startsWith(sub)?url.pathname.slice(sub.length)||'index.html':null;
      if(!files.includes(name)||!types[extname(name||'')]){res.writeHead(404);res.end();return;}
      if(fail&&name==='toolkit.json'){res.writeHead(503,headers);res.end();return;}
      try{res.writeHead(200,{...headers,'Content-Type':types[extname(name)]});res.end(await readFile(join(site,name)));}catch{res.destroy();}
    });
    server.listen(0,'127.0.0.1');await once(server,'listening');
    return {url:`https://127.0.0.1:${server.address().port}/handbook/`,fail:v=>{fail=v;},close:cleanup};
  }catch(e){await cleanup();throw e;}
}
