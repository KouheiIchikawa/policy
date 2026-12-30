import {ArtDirection} from './direction.jsx'
import React, {useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {gsap} from 'gsap'

const site=document.querySelector('[data-page] .hero-stage')?'gin_no_tsubasa':location.pathname.split('/')[2]
const accent={
 'Blood-Ei-Oh-Den':'#ed3757','Ei-Oh-Den':'#d58924',gin_no_tsubasa:'#5499ff',
 MaronTea:'#ca4525',LeadProtectors:'#ec8c36',pocketPatrol:'#c6a55b',Shinso_Gakuen:'#36c8a3',
 TurfOfAngel:'#1ea879',TurfOfAngel2:'#1ea879'
}[site] || '#5679ce'
const nativeNav=['TurfOfAngel','Shinso_Gakuen','MaronTea'].includes(site)
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const headings=()=>[...document.querySelectorAll('h2')].filter(el=>
 el.getClientRects().length && !el.closest('dialog,[hidden],[aria-hidden=true],nav,[role=dialog],footer') && el.innerText.trim())

function Reader(){
 const bar=useRef(null),panel=useRef(null)
 const [ready,setReady]=useState(false)
 const [list,setList]=useState([])
 const [english,setEnglish]=useState(false)
 useEffect(()=>{
  const seen=new WeakSet()
  const progress=()=>{
   const max=document.documentElement.scrollHeight-innerHeight
   bar.current.style.transform='scaleX('+(max>0?Math.min(1,Math.max(0,scrollY/max)):0)+')'
   setReady(scrollY>Math.min(360,innerHeight*.55))
  }
  window.addEventListener('scroll',progress,{passive:true})
  const reveal=new IntersectionObserver(entries=>{
   for(const {target:el,isIntersecting} of entries){
    if(!isIntersecting)continue
    reveal.unobserve(el)
    if(reduce.matches)continue
    const heading=el.matches('h2')
    gsap.from(el,heading
      ? {clipPath:'inset(0 100% 0 0)',duration:.55,ease:'power3.out',clearProps:'clipPath'}
      : {y:26,opacity:.55,duration:.7,ease:'power3.out',clearProps:'transform,opacity'})
   }
  },{rootMargin:'0px 0px -4% 0px'})
  let timer
  function update(){
   progress()
   setEnglish(document.documentElement.lang.startsWith('en'))
   const items=headings()
   setList(items.map(el=>({el,title:el.innerText.replace(/\s+/g,' ').trim()})))
   if(reduce.matches)return
   const target=document.querySelector('.hero,.key-visual,main h1,h1')
   if(target&&!seen.has(target)){
    seen.add(target)
    gsap.from(target,{opacity:.55,duration:.65,clearProps:'opacity'})
   }
   const selector={
    'Blood-Ei-Oh-Den':'.section-heading, .cinema-copy',
    LeadProtectors:'.chapters > *, .intro > p',
    gin_no_tsubasa:'main > .card',pocketPatrol:'main > section:not(.hero)',
    'Ei-Oh-Den':'main section',Shinso_Gakuen:'.site-info,.content-visual',
    TurfOfAngel:'main article'
   }[site] || 'main section'
   for(const el of [...items,...document.querySelectorAll(selector)]){
    if(seen.has(el)||!el.getClientRects().length)continue
    seen.add(el)
    if(el.getBoundingClientRect().top>=innerHeight&&!el.querySelector('dialog'))reveal.observe(el)
   }
  }
  function schedule(){clearTimeout(timer);timer=setTimeout(update,120)}
  const resize=new ResizeObserver(schedule)
  resize.observe(document.body)
  const observer=new MutationObserver(schedule)
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  observer.observe(document.body,{subtree:true,childList:true,characterData:true})
  update()
  return ()=>{clearTimeout(timer);resize.disconnect();observer.disconnect();reveal.disconnect();window.removeEventListener('scroll',progress)}
 },[])
 function jump(el){
  panel.current.close()
  window.scrollTo({top:el?Math.max(0,scrollY+el.getBoundingClientRect().top-96):0,behavior:reduce.matches?'instant':'smooth'})
  if(el){if(!el.hasAttribute('tabindex'))el.tabIndex=-1;el.focus({preventScroll:true})}
 }
 const title=english?'Contents':'目次'
 return <>
  <div ref={bar} className="bar"/>
  {!nativeNav&&list.length>=2&&<button className="open" hidden={!ready} onClick={()=>panel.current.showModal()} aria-haspopup="dialog">☰　{title}</button>}
  <dialog ref={panel} aria-label={title} onClick={e=>{if(e.target===panel.current)panel.current.close()}}>
   <div className="sheet">
    <header><b>{title}</b><button onClick={()=>panel.current.close()} aria-label={english?'Close':'閉じる'}>×</button></header>
    <button onClick={()=>jump(null)}>↑　{english?'Back to top':'ページの先頭へ'}</button>
    {list.map(({el,title},i)=><button key={i} onClick={()=>jump(el)}><span>{String(i+1).padStart(2,'0')}</span>{title}</button>)}
   </div>
  </dialog>
 </>
}

// Shadow DOM isolates the reader controls from each game's typography and CSS resets.
const host=document.createElement('div')
host.dataset.policyReader=site
document.body.append(host)
const shadow=host.attachShadow({mode:'open'})
const style=document.createElement('style')
style.textContent=`
 :host{--accent:${accent};font:600 14px/1.5 system-ui,sans-serif}
 .bar{position:fixed;top:0;left:0;width:100%;height:3px;pointer-events:none;background:var(--accent);transform:scaleX(0);transform-origin:left;z-index:9998}
 button{color:inherit;font:inherit;cursor:pointer;background:transparent;border:0;padding:12px}
 .open{position:fixed;left:max(14px,env(safe-area-inset-left));bottom:max(16px,env(safe-area-inset-bottom));z-index:40;background:#10131bef;border:1px solid #ffffff47;border-left:4px solid var(--accent);border-radius:6px;color:white;box-shadow:0 3px 18px #0004}
 dialog{border:1px solid #ffffff32;color:white;background:#10131b;border-radius:12px;width:min(88vw,420px);padding:0;max-height:74dvh;overscroll-behavior:contain}
 dialog::backdrop{background:#050912b8}
 header{position:sticky;top:0;background:#10131b;border-bottom:2px solid var(--accent);display:flex;align-items:center;justify-content:space-between;padding:0 12px;font-size:18px}
 .sheet>button{display:flex;width:100%;gap:16px;text-align:left;border-bottom:1px solid #ffffff20;overflow-wrap:anywhere}
 span{color:var(--accent);font-variant-numeric:tabular-nums}
 button:hover,button:focus-visible{background:#242b39}
 @media(prefers-reduced-motion:no-preference){dialog[open],.open:not([hidden]){animation:show .22s ease-out}@keyframes show{from{opacity:0;translate:0 12px}}}
`
const mount=document.createElement('div')
shadow.append(style,mount)
createRoot(mount).render(<><ArtDirection site={site}/><Reader/></>)
