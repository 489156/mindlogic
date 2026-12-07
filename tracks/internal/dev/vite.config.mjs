import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { resolve } from 'node:path';
import {readFileSync} from 'node:fs';
// Non-executable data island: editable independently of the approved JS/CSS when offline.
const inlineData={name:'mindlogic-local-data',transformIndexHtml(html){
  const data=JSON.stringify(JSON.parse(readFileSync(new URL('./toolkit.json',import.meta.url),'utf8'))).replaceAll('<','\\u003c');
  return html.replace('</head>',()=>`<script id="directory" type="application/json">${data}</script></head>`);
}};
export default defineConfig({root:import.meta.dirname,publicDir:false,base:'./',server:{fs:{allow:[resolve(import.meta.dirname,'../../..')]}},plugins:[viteSingleFile(),inlineData],build:{modulePreload:false,outDir:resolve(import.meta.dirname,'../deploy/out/offline'),emptyOutDir:true}});
