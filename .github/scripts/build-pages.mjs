import {prerender,renderPage} from './prerender.mjs'
import {buildSilver} from './build-silver.mjs'
import {build} from 'vite'
import {cpSync, existsSync, readFileSync, readdirSync, writeFileSync} from 'node:fs'
import {join, resolve, sep} from 'node:path'
import {execFileSync} from 'node:child_process'

const root=process.cwd()
const out=resolve('_site')
const native=['Musou','Ei-Oh-Den','Shinso_Gakuen','TurfOfAngel']
// TurfOfAngel2 is temporarily unpublished. Keep its policy source for relaunch.
const content=['Blood-Ei-Oh-Den','LeadProtectors','pocketPatrol','Mofumofu','MaronTea']
const copy=(name)=>cpSync(join(root,name),join(out,name),{recursive:true})
// Treat each editorial route as a Vite entry. Classic scripts and dynamic
// media URLs must keep their original names and relative directory structure.
const routes=['privacy-policy.html',...content.flatMap(site=>
  readdirSync(site,{recursive:true}).filter(file=>file.endsWith('.html')).map(file=>join(site,file)))]
const reader=resolve('.github/pages/reader.jsx')
const shared=await build({
  configFile:false,publicDir:false,base:'/policy/',
  plugins:[prerender(),{
    name:'policy-pages',
    transformIndexHtml:{order:'pre',handler(html){
      const source=html.replace(/<(img|source|audio|video|link|script|track|iframe)\b(?=[^>]*\s(?:src|srcset|href|poster)=)/gi,'<$1 vite-ignore')
      if(/http-equiv=["']?refresh/i.test(html))return source
      const module='<script type="module" src="/.github/pages/reader.jsx"></script>'
      return /<\/head>/i.test(source)?source.replace(/<\/head>/i,module+'</head>'):source+module
    }}
  }],
  build:{outDir:out,emptyOutDir:true,rollupOptions:{
    input:[reader,...routes],output:{entryFileNames:'common/[name]-[hash].js'}
  }}
})
await buildSilver()
const entry=shared.output.find(file=>file.facadeModuleId?.endsWith('/pages/reader.jsx')).fileName
// Only allow public media from common.
for(const f of readdirSync('common',{withFileTypes:true})){
  if(f.isFile() && /\.(?:svg|webp|png|jpe?g|css|woff2?)$/i.test(f.name))copy(join('common',f.name))
}
copy('.nojekyll')
if(!existsSync(join(out,'common/STORE_1_6a05cad241.jpeg'))){
  cpSync('common/LINE_STORE.jpeg',join(out,'common/STORE_1_6a05cad241.jpeg'))
}
for(const site of content){
  for(const file of readdirSync(site,{recursive:true,withFileTypes:true})){
    if(!file.isFile()||!/[.](css|js|json|png|webp|jpe?g|svg|gif|ico|mp4|woff2?|ttf|txt|xml|webmanifest|avif|mp3|ogg)$/i.test(file.name))continue
    copy(join(file.parentPath,file.name))
  }
}
for(const name of ['Ei-Oh-Den/images','Ei-Oh-Den/data','Ei-Oh-Den/i18n','Ei-Oh-Den/en',
 'Ei-Oh-Den/privacy.html','Ei-Oh-Den/sitemap.xml','Shinso_Gakuen/en',
 'Shinso_Gakuen/sitemap.xml','Shinso_Gakuen/robots.txt','Shinso_Gakuen/llms.txt',
 'TurfOfAngel/en','TurfOfAngel/images'])copy(name)

// Production JS and CSS come from Vite, except the standalone back-to-top control.
cpSync('Shinso_Gakuen/assets',join(out,'Shinso_Gakuen/assets'),{
  recursive:true,filter:file=>!/[.](js|css)$/.test(file)||file.includes('back-to-top.')
})

for(const name of native){
  process.chdir(join(root,name))
  try{
    if(name==='Shinso_Gakuen')execFileSync(process.execPath,['scripts/ensure-single-assets-root.mjs'])
    const target=join(out,name)
    // Bundle the reader into each existing React app so it shares ReactDOM.
    const plugins=name==='Musou'?[]:[{
      name:'policy-reader',
      transformIndexHtml:{order:'pre',handler(html){
        const src=name==='Ei-Oh-Den'?'../.github/pages/reader.jsx':'../../.github/pages/reader.jsx'
        return html.replace('</body>', '<script type="module" src="'+src+'"></script></body>')
      }}
    }]
    const options={outDir:target,emptyOutDir:false}
    // Reuse the paths used by the image optimizer and runtime locale data.
    if(name==='Ei-Oh-Den')options.rollupOptions={output:{
      assetFileNames:asset=>asset.names.some(n=>n.endsWith('.png'))?'images/[name][extname]':'assets/[name]-[hash][extname]'
    }}
    await build({plugins:name==='Musou'?[]:[prerender(),...plugins],build:options})
    if(name==='Shinso_Gakuen')execFileSync(process.execPath,[resolve('scripts/version-guide-assets.mjs')],{cwd:target})
  }finally{process.chdir(root)}
}

// Every public HTML route (including translated policies) must survive the build.
const files=readdirSync(out,{recursive:true})
if(files.some(f=>f.split(sep).includes('node_modules')))throw Error('Dependencies in Pages artifact')
const pages=files.filter(f=>f.endsWith('.html'))
for(const name of [...native,...content]){
  for(const f of readdirSync(name).filter(f=>f.endsWith('.html'))){
    if(!existsSync(join(out,name,f)))throw Error('Missing '+name+'/'+f)
  }
}
for(const page of pages){
  const path=join(out,page)
  const original=readFileSync(path,'utf8')
  let html=await renderPage(resolve(root,page),original)
  if(html!==original)writeFileSync(path,html)
  if(html.includes('<!--react-page-->'))throw Error('Unrendered '+page)
  if(/mailto:|[a-z0-9._+-]+(?:@|%40)[a-z0-9.-]+\.[a-z]{2,}/i.test(html))throw Error('Contact check: '+page)
  if(routes.includes(page)||page.startsWith('gin_no_tsubasa'+sep)||page.startsWith('Musou'+sep)||/http-equiv=["']?refresh/i.test(html))continue
  if(!page.includes(sep+'en'+sep) && page!=='Ei-Oh-Den'+sep+'privacy.html')continue
  const script='<script type="module" src="/policy/'+entry+'"></script>'
  // Some older pages omit both body tags.
  const end=html.search(/<\/body\s*>|<\/html\s*>/i)
  html=end<0?html+script:html.slice(0,end)+script+html.slice(end)
  writeFileSync(path,html)
}
console.log('Pages ready:',pages.length,'HTML routes')
