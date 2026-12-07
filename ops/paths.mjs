import {resolve,join,relative,sep} from 'node:path';
import {readdir,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
export const root=resolve(import.meta.dirname,'..');
export function paths(track){
  if(!['internal','external'].includes(track)) throw new Error('대상은 internal 또는 external이어야 합니다.');
  const project=join(root,'tracks',track),out=join(project,'deploy','out'),folder=track==='internal'?'offline':'site';
  return {project,out,folder,site:join(out,folder),evidence:join(root,'evidence',track)};
}
export async function names(dir,at=dir){
  const files=[];
  for(const e of await readdir(at,{withFileTypes:true})){
    const p=join(at,e.name);
    if(e.isDirectory()) files.push(...await names(dir,p));
    else if(e.isFile())files.push(relative(dir,p).split(sep).join('/'));
    else throw new Error('배포 폴더에 일반 파일이 아닌 항목이 있습니다.');
  }
  return files.sort();
}
export const hash=(b,enc='hex')=>createHash('sha256').update(b).digest(enc);
export const json=async p=>JSON.parse(await readFile(p,'utf8'));
