import {prerender} from './prerender.mjs'
import {build} from 'vite'
import {resolve} from 'node:path'
import {existsSync, readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

// Keep one source for common artwork and dependencies. Publish a relocatable site.
const repo=fileURLToPath(new URL('../../',import.meta.url))
const site='gin_no_tsubasa'
const root=resolve(repo,site)
const target=resolve(repo,'_site',site)
const pages=['index.html','en/index.html','privacy-policy.html','delete-data.html']

export async function buildSilver(){
  await build({
    root,configFile:false,publicDir:false,base:'./',
    cacheDir:resolve(repo,'node_modules/.vite/silver-wings'),
    plugins:[prerender(),{
      name:'silver-wings-reader',
      transformIndexHtml:{order:'pre',handler(html,ctx){
        const path=ctx.path.startsWith('/en/')?'../../':'../'
        const module='<script type="module" src="'+path+'.github/pages/reader.jsx"></script>'
        return html.replace('</body>',module+'</body>')
      }}
    }],
    build:{
      outDir:target,emptyOutDir:true,assetsInlineLimit:0,
      rollupOptions:{
        input:pages.map(page=>resolve(root,page)),
        output:{assetFileNames:asset=>asset.names.some(name=>/[.](png|webp|svg)$/.test(name))
          ?'assets/[name][extname]':'assets/[name]-[hash][extname]'}
      }
    }
  })
  // Treat the output folder as a complete site mounted at an arbitrary path.
  for(const page of pages){
    const html=readFileSync(resolve(target,page),'utf8')
    for(const [,value] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
      const url=new URL(value,'https://test.invalid/standalone/'+page)
      if(url.origin!=='https://test.invalid')continue
      if(!url.pathname.startsWith('/standalone/') ||
         !existsSync(resolve(target,url.pathname.slice('/standalone/'.length)))){
        throw new Error(page+' references a missing or external site file: '+value)
      }
    }
  }
}

if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url))await buildSilver()
