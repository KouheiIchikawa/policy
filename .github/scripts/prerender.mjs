import {build} from 'esbuild'
import {readFileSync} from 'node:fs'
import {join,resolve,relative,sep} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'

const repo=fileURLToPath(new URL('../../',import.meta.url))
const cache=join(repo,'node_modules/.vite/policy-ssr')
const marker='<!--react-page-->'
export async function renderPage(file,source=readFileSync(file,'utf8')){
  if(!source.includes(marker))return source
  const segments=relative(repo,resolve(file)).split(sep)
  const site=segments.length>1?segments.shift():'.github/pages'
  const route=segments.join('/').replace(/\.html$/,'.jsx')
  const entry=resolve(repo,site,'views',route)
  const output=resolve(cache,site,route.replace(/\.jsx$/,'.mjs'))
  await build({entryPoints:[entry],outfile:output,bundle:true,packages:'external',
    platform:'node',format:'esm',jsx:'automatic',minify:false})
  const {default:Page}=await import(pathToFileURL(output).href)
  // React can add eager image hints. Keep the explicit page preload policy.
  const markup=renderToStaticMarkup(createElement(Page)).replace(/^(?:<link rel="preload"[^>]*>)+/,'')
  if(!markup.trim())throw Error('Empty React page: '+file)
  return source.replace(marker,()=>markup)
}
export function prerender(){
  return {name:'policy-react-pages',transformIndexHtml:{
    order:'pre',handler:(html,ctx)=>renderPage(ctx.filename,html)
  }}
}
