import {gsap} from 'gsap'
const root=document.querySelector('.related-series-inner')
if(root && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const cards=[...root.querySelectorAll('.series-tile')]
 let revealed=false
 const reveal=()=>{if(revealed)return;revealed=true;gsap.from(cards,{y:20,scale:.96,opacity:0,duration:.55,stagger:.07,ease:'back.out(1.3)',clearProps:'opacity,transform'})}
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>{if(entries.some(x=>x.isIntersecting)){io.disconnect();reveal()}},{threshold:.15});io.observe(root)}else reveal()
 if(matchMedia('(hover:hover) and (pointer:fine)').matches) for(const card of cards){
  card.addEventListener('pointerenter',()=>gsap.to(card,{y:-5,scale:1.025,duration:.22,ease:'power2.out',overwrite:'auto'}))
  card.addEventListener('pointerleave',()=>gsap.to(card,{y:0,scale:1,duration:.23,ease:'power2.out',overwrite:'auto',clearProps:'transform'}))
 }
}
