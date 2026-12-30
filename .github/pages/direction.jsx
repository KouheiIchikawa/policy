import React,{useEffect,useRef,useState} from 'react'
import {createPortal} from 'react-dom'
import {gsap} from 'gsap'
import styles from './direction.css?inline'

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const two=n=>String(n).padStart(2,'0')

// A separate motion layer lets the illustration, existing carousel and copy move independently.
function Light({count=14}){
 return <div className="fx-light" aria-hidden="true">
   {Array.from({length:count},(_,i)=><i key={i} style={{
    left:(i*61.8+6)%99+'%',top:(i*37.3+9)%98+'%',animationDelay:-i*.91+'s',
    animationDuration:6+i%6+'s',fontSize:7+(i*13%11)
   }}>✦</i>)}
 </div>
}

function School({target,ja}){
 function enter(){
   document.querySelector('.site-info')?.scrollIntoView({behavior:reduced.matches?'instant':'smooth'})
 }
 return <>
  <Light count={22}/>
  <div className="fx-school-glass" aria-hidden="true"/>
  {target.matches('.key-visual')&&<button className="fx-enter" onClick={enter}>
   {ja?'学園を探索する':'Explore the school'} <span>↓</span>
  </button>}
 </>
}

function Wings(){
 return <><div className="fx-orbit" aria-hidden="true"/><Light count={18}/></>
}

function Ride({target,ja}){
 const [current,setCurrent]=useState(0)
 const [paused,pause]=useState(reduced.matches)
 const [visible,show]=useState(!document.hidden)
 const meter=useRef(null)
 useEffect(()=>{
  const changed=()=>show(!document.hidden)
  const stop=()=>pause(true)
  document.addEventListener('visibilitychange',changed)
  reduced.addEventListener('change',stop)
  return ()=>{document.removeEventListener('visibilitychange',changed);reduced.removeEventListener('change',stop)}
 },[])
 useEffect(()=>{
  const slides=[...target.querySelectorAll('[data-cover-slide]')]
  slides.forEach((el,i)=>el.hidden=i!==current)
  const ctx=gsap.context(()=>{
   if(!reduced.matches)gsap.fromTo(slides[current],{clipPath:'polygon(-25% 0, 0% 0, -25% 100%, -25% 100%)'},
     {clipPath:'polygon(0% 0, 125% 0, 100% 100%, 0% 100%)',ease:'power3.out',duration:.72,clearProps:'clipPath'})
  })
  return ()=>ctx.revert()
 },[current,target])
 useEffect(()=>{
  if(paused||!visible)return
  const tween=gsap.fromTo(meter.current,{scaleX:0},{scaleX:1,ease:'none',duration:6.5,onComplete:()=>setCurrent(i=>1-i)})
  return ()=>tween.revert()
 },[paused,visible,current])
 const names=ja?['海沿い','田園']:['Coast','Countryside']
 return <div className="fx-trip">
  {names.map((name,i)=><button key={name} aria-pressed={current===i} onClick={()=>{setCurrent(i);pause(true)}}>{two(i+1)}　{name}</button>)}
  <button aria-label={paused?(ja?'再生':'Play'):(ja?'一時停止':'Pause')} onClick={()=>pause(v=>!v)}>{paused?'▶':'Ⅱ'}</button>
  <i ref={meter} hidden={paused}/>
 </div>
}

function Patrol({target}){
 const [frame,setFrame]=useState(0)
 useEffect(()=>{
  const slides=[...target.querySelectorAll('.kv-slide')]
  let tween
  function update(){
   const n=slides.findIndex(el=>el.classList.contains('is-active'))
   if(n<0)return
   setFrame(n)
   tween?.revert()
   if(!reduced.matches)tween=gsap.from(slides[n].querySelector('img'),{scale:1.07,ease:'power3.out',duration:1.75,clearProps:'transform,filter'})
  }
  const observer=new MutationObserver(update)
  slides.forEach(slide=>observer.observe(slide,{attributes:true,attributeFilter:['class']}))
  update()
  return ()=>{observer.disconnect();tween?.revert()}
 },[target])
 return <div className="fx-patrol" aria-hidden="true"><b>{two(frame+1)}</b>{[0,1,2,3].map(i=><i key={i} className={frame===i?'active':''}/>)}04</div>
}

function Film({target,ja}){
 const [scene,setScene]=useState(null)
 useEffect(()=>{
  const detect=()=>{
   const src=target.querySelector('img:not(.leaving)')?.src||''
   setScene(['night','gate','smith-off'].findIndex(name=>src.includes('vignette-'+name)))
  }
  detect()
  const observer=new MutationObserver(detect)
  observer.observe(target,{childList:true})
  return ()=>observer.disconnect()
 },[target])
 const labels=ja?['雨上がりの城下町','桜の稽古場','川辺の休息']:['After the rain','Spring at the dojo','By the riverside']
 return <><div className="fx-film-gate" aria-hidden="true"/>
 {scene>=0&&scene!=null&&<span className="fx-scene" aria-hidden="true"><i>景</i>{labels[scene]}</span>}</>
}

function Blossom({target}){
 useEffect(()=>{
  let tween
  function draw(){
   const active=target.querySelector('.hero-kv-slide.is-active')
   if(!active||reduced.matches)return
   tween?.revert()
   tween=gsap.from(active,{clipPath:'polygon(0 0, 0 0, 0 100%, 0 100%)',duration:.85,ease:'power2.out',clearProps:'clipPath'})
  }
  const observer=new MutationObserver(draw)
  target.querySelectorAll('.hero-kv-slide').forEach(s=>observer.observe(s,{attributes:true,attributeFilter:['class']}))
  draw()
  return ()=>{observer.disconnect();tween?.revert()}
 },[target])
 return <div className="fx-lustre" aria-hidden="true"/>
}

function Winter({target}){
 const snow=useRef(null)
 useEffect(()=>{
  if(reduced.matches)return
  const ctx=gsap.context(()=>{
   const bg=target.querySelector('.hero-bg'), cast=target.querySelector('.hero-foreground')
   const glyphs=[...target.querySelectorAll('.logo-glyph')]
   gsap.fromTo(cast,{opacity:0,y:32,scale:.97},{opacity:1,y:0,scale:1,duration:1.35,ease:'power3.out'})
   gsap.to(bg,{scale:1.045,xPercent:-.9,duration:11,repeat:-1,yoyo:true,ease:'sine.inOut'})
   gsap.to(cast,{y:-4,duration:3,repeat:-1,yoyo:true,ease:'sine.inOut',delay:1.4})
   gsap.from(target.querySelector('.hero-copy'),{opacity:0,y:18,duration:.95,ease:'power2.out',delay:.2,clearProps:'opacity,transform'})
   glyphs.forEach((el,i)=>{
    const scarf=el.classList.contains('logo-scarf-text')
    gsap.from(el,{opacity:0,scale:.7,y:9,rotation:i%2?-7:7,duration:.62,delay:.22+i*.055,ease:'back.out(1.7)',clearProps:'opacity'})
    gsap.to(el,scarf?{scaleX:1.045,scaleY:1.11,duration:.9+i%3*.1,repeat:-1,yoyo:true,delay:1.4+i*.16,ease:'sine.inOut'}:{rotation:i%2?-5:5,scale:1.025,duration:1.5+i%4*.24,repeat:-1,yoyo:true,delay:1.18+i*.18,ease:'sine.inOut'})
   })
   const flakes=[...snow.current.querySelectorAll('.winter-flake')]
   flakes.forEach((el,i)=>gsap.fromTo(el,{yPercent:-80,y:-40,rotation:i*31,opacity:0},{y:Math.max(target.clientHeight,600)+80,x:80+i%4*20,rotation:i*31+150,opacity:.65,repeat:-1,ease:'none',duration:8+i%5*1.2,delay:-i*.9}))
   snow.current.querySelectorAll('.winter-glint').forEach((el,i)=>gsap.to(el,{opacity:.85,scale:1.4,duration:.8,repeat:-1,yoyo:true,delay:.9+i*.9,repeatDelay:2+i*.4,ease:'sine.inOut'}))
  },target)
  const mq=matchMedia('(prefers-reduced-motion: reduce)')
  const pause=()=>{for(const t of ctx.getTweens())document.hidden||mq.matches?t.pause():t.resume()}
  document.addEventListener('visibilitychange',pause);mq.addEventListener('change',pause)
  return ()=>{document.removeEventListener('visibilitychange',pause);mq.removeEventListener('change',pause);ctx.revert()}
 },[target])
 return <div ref={snow} className="mofu-snow" aria-hidden="true">{Array.from({length:14},(_,i)=><img key={'flake'+i} className="winter-flake" src="/policy/Mofumofu/assets/icon-snow.webp" alt="" style={{left:((i*29+2)%96)+'%',width:(10+(i*7%15))+'px'}}/>)}{Array.from({length:5},(_,i)=><img key={'glint'+i} className="winter-glint" src="/policy/Mofumofu/assets/official-glint.webp" alt="" style={{left:(38+i*13)+'%',top:(18+(i*19)%64)+'%',width:(17+i%3*6)+'px'}}/>)}</div>
}

const scenes={
 Mofumofu:['.mofumofu .hero',Winter],
 Shinso_Gakuen:['.key-visual,.content-visual,.book-hero,.app-hero,.guide-hero',School],
 gin_no_tsubasa:['.hero-stage',Wings],
 LeadProtectors:['.cover-frame',Ride],
 pocketPatrol:['.kv-stage',Patrol],
 'Blood-Ei-Oh-Den':['.hero-art',Film],
 'Ei-Oh-Den':['.hero-kv-stage',Blossom],

}

const cues={
 MaronTea:['.lesson .tutor,.notes article,.modes article',{y:20,scale:.97}],
 Mofumofu:['.feature-stat,.cast-card,.rules-visual,.rule-card,.mode-grid article,.character-faq,.policy h2',{scale:.97,y:24}],
 Shinso_Gakuen:['.site-nav a,.character-card,.book-card',{y:15,filter:'blur(4px)'}],
 gin_no_tsubasa:['.hero-stage .angel-left,.hero-stage .angel-right,.card-mascot',{scale:.76,y:24}],
 LeadProtectors:['.game-logo,.world-chapters article,.guide-main article',{x:-28,skewX:-5}],
 pocketPatrol:['.character-art,.chibi-stage,.arcade-card',{scale:.92,filter:'brightness(1.65)'}],
 'Blood-Ei-Oh-Den':['.hero-title img, .document h1, .dev-cover',{x:26,filter:'blur(5px)'}],
 'Ei-Oh-Den':['.hero-title-row,.hero-description,.hero-cta-grid,.faq-card',{y:20}],
 TurfOfAngel:['.prose-shell h3',{y:18,filter:'brightness(1.6)'}],
 TurfOfAngel2:['h1,h2',{x:-18}],
}

export function ArtDirection({site}){
 const [target,setTarget]=useState(null)
 const [ja,language]=useState(!document.documentElement.lang.startsWith('en'))
 const [selector,Scene]=scenes[site]||[]
 useEffect(()=>{
  document.documentElement.dataset.edition=site
  const seen=new WeakSet()
  const [actors,from]=cues[site]||[]
  const effects=gsap.context(()=>{})
  const reveal=new IntersectionObserver(entries=>{
   const actors=entries.filter(entry=>entry.isIntersecting).map(entry=>entry.target)
   actors.forEach(el=>reveal.unobserve(el))
   if(!actors.length||reduced.matches)return
   effects.add(()=>{
    gsap.from(actors,{...from,opacity:.25,duration:.85,stagger:.075,ease:'power3.out',clearProps:'transform,opacity,filter'})
    if(site==='Mofumofu')actors.filter(el=>el.classList.contains('feature-stat')).forEach((el,i)=>{
     gsap.from(el.querySelector('.stat-illustration'),{opacity:0,scale:.7,rotation:-9,y:9,duration:.76,delay:.10+i*.075,ease:'back.out(1.5)',clearProps:'opacity,transform'})
     gsap.from(el.querySelector('.stat-copy'),{opacity:0,x:8,duration:.64,delay:.26+i*.075,ease:'power2.out',clearProps:'opacity,transform'})
    })
    if(site==='Mofumofu')actors.filter(el=>el.classList.contains('cast-card')).forEach((el,i)=>{
     gsap.from(el.querySelector('.cast-image img'),{scale:1.12,y:8,duration:.95,delay:.08+i*.08,ease:'power2.out',clearProps:'transform'})
     gsap.from(el.querySelector('.cast-role'),{opacity:0,scale:.72,duration:.56,delay:.30+i*.06,ease:'back.out(1.8)',clearProps:'opacity,transform'})
    })
   })
  })
  function sync(){
   language(!document.documentElement.lang.startsWith('en'))
   if(selector)setTarget(document.querySelector(selector))
   if(actors)document.querySelectorAll(actors).forEach(el=>{
    if(!seen.has(el)){seen.add(el);reveal.observe(el)}
   })
  }
  const observer=new MutationObserver(sync)
  observer.observe(document.body,{subtree:true,childList:true})
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  sync()
  return ()=>{delete document.documentElement.dataset.edition;observer.disconnect();reveal.disconnect();effects.revert()}
 },[site,selector])
 return <>
  {createPortal(<style>{styles}</style>,document.head)}
  {target&&Scene&&createPortal(<Scene target={target} ja={ja}/>,target)}
 </>
}
