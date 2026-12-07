import { defineConfig } from 'vite';
import { visualizer } from 'rollup-plugin-visualizer';
import { resolve } from 'node:path';
export default defineConfig({root:import.meta.dirname,base:'./',server:{fs:{allow:[resolve(import.meta.dirname,'../../..')]}},plugins:[visualizer({template:'raw-data',filename:resolve(import.meta.dirname,'../../../evidence/external/bundle.json')})],build:{modulePreload:false,outDir:resolve(import.meta.dirname,'../deploy/out/site'),emptyOutDir:true}});
