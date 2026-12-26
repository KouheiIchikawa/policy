import React,{useState,useRef,useLayoutEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import ja from './ja.json'
import en from './en.json'
import glove from './assets/uppercut.webp'
import logo from './assets/logo.svg'
import xLogo from '../common/x-logo.svg'
import lab from '../common/kohei-elimi-lab.png'
import apple from '../common/appstore_badge.svg'
import playJa from '../common/Google_Play_Badge_JA.svg'
import playEn from '../common/Google_Play_Badge_EN.png'

gsap.registerPlugin(ScrollTrigger)
const english=document.documentElement.lang==='en'
const t=english?en:ja
const assets=import.meta.glob('./assets/*.webp',{eager:true,import:'default'})
const art=name=>assets['./assets/'+name+'.webp']
const x='https://x.com/sio_sio_bull'
const ids=['about','system','guide','app']
const motion='(prefers-reduced-motion: no-preference)'

function Header(){
 const [open,set]=useState(false)
 return <header onKeyDown={e=>{if(e.key==='Escape')set(false)}}>
  <a className="brand" href="#top" onClick={()=>set(false)}><img src={logo} alt={t.title}/></a>
  <nav id="nav" className={open?'open':''}>{t.nav.map((label,i)=><a key={label} href={'#'+ids[i]} onClick={()=>set(false)}>{label}</a>)}</nav>
  <a className="locale" lang={english?'ja':'en'} href={english?'../index.html':'en/index.html'}>{english?'日本語':'English'}</a>
  <a className="red" href="#app" onClick={()=>set(false)}>{t.cta}</a>
  <button id="menu" aria-controls="nav" aria-expanded={open} onClick={()=>set(!open)}>{open?'CLOSE':'MENU'}</button>
  <div className="progress"/>
 </header>
}

function Hero(){
 const [frame,set]=useState(0)
 const image=useRef()
 useLayoutEffect(()=>{
  if(!matchMedia(motion).matches)return
  const ctx=gsap.context(()=>{
   gsap.fromTo('.round-call',{letterSpacing:'.38em',opacity:0,x:24},{letterSpacing:'.16em',opacity:1,x:0,duration:.55,ease:'power3.out'})
   gsap.timeline().fromTo(image.current,{scale:1.25,xPercent:6,filter:'brightness(2)'},{scale:1,xPercent:0,filter:'brightness(1)',duration:.78,ease:'expo.out',clearProps:'filter,transform'})
    .fromTo('.slash',{xPercent:-130},{xPercent:140,duration:.45,ease:'power3.inOut'},0)
  })
  return ()=>ctx.revert()
 },[frame])
 return <section className="hero">
  <div className="portrait"><img ref={image} className="fighter" data-frame={frame} src={art(['drive','face','guard'][frame])} alt={t.frames[frame]} fetchPriority="high"/></div>
  <div className="slash" aria-hidden="true"/>
  <div className="round-call" aria-hidden="true">ROUND <b>0{frame+1}</b></div>
  <div className="poster"><h1><img src={logo} alt={t.title}/><span>– MUSOU –</span></h1><strong>{t.slogan}</strong><p>{t.genre}</p></div>
  <a className="scroll" href="#about">SCROLL　↓</a>
  <div className="slides" role="group" aria-label={t.slides}>{t.frames.map((label,i)=><button key={label} aria-pressed={frame===i} aria-label={label} onClick={()=>set(i)}>0{i+1}</button>)}</div>
 </section>
}

function Heading({index}){
 return <h2>{ids[index].toUpperCase()}<small>{t.labels[index]}</small></h2>
}

function Gameplay(){
 const modal=useRef()
 const [selection,select]=useState(null)
 return <section id="system"><Heading index={1}/>
  <div className="grid">{t.cards.map((card,i)=>{
   const src=art(['training','home','fight'][i])
   return <article key={card.name}>
    <a href={src} onClick={e=>{e.preventDefault();select({src,alt:card.alt});modal.current.showModal()}}><img loading="lazy" src={src} alt={card.alt}/></a>
    <b>{card.name}</b><h3>{card.heading}</h3><p>{card.body}</p>
   </article>
  })}</div><aside>{t.hint}</aside>
  <dialog ref={modal} onClick={()=>modal.current.close()}><button aria-label={t.close}>×</button>{selection&&<img {...selection}/>}</dialog>
 </section>
}

function Release(){
 return <>
  <section id="app"><Heading index={3}/><img loading="lazy" src={art('icon')} alt={t.title}/><h3>{t.app}</h3>
   <p>{t.description[0]}<br/>{t.description[1]}</p>
   <div className="stores"><img src={english?playEn:playJa} alt="Google Play"/><img src={apple} alt="App Store"/></div>
   <a className="social" href={x} aria-label={t.contact}>
    <img src={xLogo} alt=""/>@sio_sio_bull<span aria-hidden="true">↗</span>
   </a>
  </section>
  <div className="studio"><img src={lab} alt=""/>
   <div><h3>Kohei Elimi Lab</h3><p>{t.intro}</p></div>
  </div>
 </>
}

function Uppercut(){
 const [shown,setShown]=useState(false)
 useLayoutEffect(()=>{
  const update=()=>setShown(window.scrollY>320)
  update()
  window.addEventListener('scroll',update,{passive:true})
  return ()=>window.removeEventListener('scroll',update)
 },[])
 function punch(event){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  event.currentTarget.querySelector('img').animate([
   {transform:'rotate(0deg)'},
   {transform:'translate(-6px,7px) rotate(-22deg)',offset:.24},
   {transform:'translate(4px,-18px) rotate(-6deg) scale(1.15)',offset:.54},
   {transform:'rotate(0deg)'}
  ],{duration:420,easing:'ease-in-out'})
 }
 return <a className="uppercut" href="#top" aria-label={english?'Back to top':'ページの先頭へ'}
  hidden={!shown} onClick={punch}><img src={glove} alt=""/><span>TOP</span></a>
}

function App(){
 useLayoutEffect(()=>{
  const media=gsap.matchMedia()
  media.add(motion,()=>{
   gsap.from('.poster > *',{xPercent:-14,opacity:0,stagger:.11,duration:.65,ease:'power4.out',delay:.2})
   gsap.to('.progress',{scaleX:1,ease:'none',scrollTrigger:{scrub:true,start:0,end:'max'}})
   const exit={trigger:'.hero',start:'top top',end:'bottom top',scrub:true}
   gsap.to('.portrait',{scale:1.22,yPercent:14,ease:'none',scrollTrigger:exit})
   gsap.to('.poster',{yPercent:-42,opacity:0,scrollTrigger:{...exit,end:'75% top'}})
   for(const el of document.querySelectorAll('h2,.split>img,article,details,#app>img,.studio')){
    const picture=el.matches('.split>img')
    gsap.from(el,{scrollTrigger:{trigger:el,start:'top 94%',once:true},
     ...(picture?{clipPath:'polygon(0 0,0 0,0 100%,0 100%)'}:{y:44,opacity:0}),
     delay:el.matches('article')&&innerWidth>760?[...el.parentElement.children].indexOf(el)*.13:0,
     duration:.8,ease:'power3.out',clearProps:'transform,opacity,clipPath'})
   }
  })
  const refresh=()=>ScrollTrigger.refresh()
  const observer=new ResizeObserver(refresh)
  observer.observe(document.querySelector('main'))
  document.getElementById(location.hash.slice(1))?.scrollIntoView()
  return ()=>{observer.disconnect();media.revert()}
 },[])
 return <><Header/><main><Hero/>
  <section id="about" className="split"><img src={art('street')} alt={t.street} loading="lazy"/>
   <div><Heading index={0}/><h3>{t.about[0]}<br/>{t.about[1]}</h3>{t.story.map(p=><p key={p}>{p}</p>)}</div>
  </section>
  <Gameplay/>
  <section id="guide" className="split"><img loading="lazy" src={art('last')} alt={t.gloves}/>
   <div><Heading index={2}/><h3>{t.guide}</h3>{t.tips.map(([q,a],i)=><details key={q} open={i===0}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </section>
  <Release/></main>
  <footer><a href="privacy-policy.html">{t.privacy}</a><span>© Kohei Elimi Lab</span></footer><Uppercut/></>
}
createRoot(document.getElementById('root')).render(<App/>)
