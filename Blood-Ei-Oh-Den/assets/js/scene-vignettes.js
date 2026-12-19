(() => {
  "use strict";
  const doc=document,lang=doc.documentElement.lang.startsWith("ja")?0:1;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const base=new URL("../",doc.currentScript.src);
  const local=(ja,en)=>[ja,en][lang];
  const asset=name=>new URL("vignette-"+name+".webp",base).href;
  const vision=[
    {key:"night",alt:local("\u96e8\u4e0a\u304c\u308a\u306e\u57ce\u4e0b\u753a","The castle town after the rain"),pos:"56% 48%"},
    {key:"gate",alt:local("\u685c\u306e\u7a3d\u53e4\u5834\u3068\u6731\u306e\u9580","\u0053pring light at the training hall"),pos:"62% 50%"},
    {key:"smith-off",alt:local("\u5ddd\u8fba\u3067\u4f11\u3080\u936c\u6cbb\u5c4b\u3068\u53cb\u4eba","The blacksmith resting by the river"),pos:"55% 42%"}
  ];
  const shop=[
    [
      {key:"smith-work",label:local("\u5546\u3044","At work"),alt:local("\u936c\u6cbb\u5c4b\u306e\u89aa\u65b9\u304c\u4fee\u7406\u3057\u305f\u936c\u3092\u8fb2\u5bb6\u306b\u6e21\u3059","The blacksmith hands a repaired hoe to a farmer"),pos:"61% 31%"},
      {key:"smith-off",label:local("\u3072\u3068\u4f11\u307f","Off duty"),alt:local("\u79c1\u670d\u306e\u89aa\u65b9\u304c\u5ddd\u8fba\u3067\u53cb\u4eba\u3068\u304a\u8336\u3092\u98f2\u3080","The blacksmith and a friend taking tea by the river"),pos:"54% 34%"}
    ],[
      {key:"shop-work",label:local("\u304a\u5e97","At the shop"),alt:local("\u4e07\u4e8b\u5c4b\u306e\u770b\u677f\u5a18\u304c\u5ba2\u306b\u304a\u306b\u304e\u308a\u3092\u6e21\u3059","The shopkeeper wraps and serves rice balls"),pos:"43% 31%"},
      {key:"shop-off",label:local("\u4f11\u307f\u306e\u65e5","Day off"),alt:local("\u79c1\u670d\u306e\u770b\u677f\u5a18\u304c\u53cb\u4eba\u3068\u7fd2\u5b57\u3092\u3059\u308b","The shopkeeper practices calligraphy with a friend"),pos:"53% 36%"}
    ]
  ];
  const load=new Map();
  function ready(name) {
    if(load.has(name))return load.get(name);
    const image=new Image();
    image.decoding="async";image.src=asset(name);
    const result=image.decode().then(()=>image);
    result.catch(()=>load.delete(name));
    load.set(name,result);
    return result;
  }
  function choice(key,items) {
    if(items.length<2)return 0;
    let first=Math.floor(Math.random()*items.length);
    try {
      const prior=Number(sessionStorage.getItem(key) ?? "-1");
      if(first===prior) first=(first+1+Math.floor(Math.random()*(items.length-1)))%items.length;
      sessionStorage.setItem(key,String(first));
    } catch {}
    return first;
  }
  function mount(frame, original, items, group, on){
    if(!frame||!original)return null;
    let current=-1, serial=0, live=original;
    async function show(index){
      if(index===current)return;
      const ticket=++serial, scene=items[index];
      try{
        const decoded=await ready(scene.key);
        if(ticket!==serial)return;
        const next=decoded.cloneNode();
        next.alt=scene.alt;next.className="vignette-img entering";next.style.objectPosition=scene.pos;
        next.width=decoded.naturalWidth;next.height=decoded.naturalHeight;
        const old=live;live=next;current=index;
        if(reduced.matches){old.replaceWith(next);next.classList.remove("entering");}
        else{
          old.classList.remove("entering");old.classList.add("leaving");old.alt="";
          frame.append(next);
          setTimeout(()=>{if(old!==live)old.remove();},780);
        }
        on?.(index);
      }catch{}
    }
    return {start:()=>show(choice("blood-vignette-"+group,items)),show};
  }
  const hero=doc.querySelector(".hero-art");
  if(hero){
    const original=hero.querySelector("img");
    hero.classList.add("vignette-frame");
    mount(hero,original,vision,"hero")?.start();
  }
  const observer=("IntersectionObserver" in window)?new IntersectionObserver(entries=>{
    for(const entry of entries){
      entry.target.classList.toggle("ken-in-view",entry.isIntersecting);
      if(entry.isIntersecting)entry.target.dispatchEvent(new Event("vignette-enter"));
    }
  },{threshold:.18}):null;
  for(const [i,card] of [...doc.querySelectorAll(".shop-grid .tile")].entries()){
    const deck=shop[i], original=card.querySelector("img"),body=card.querySelector(".tile-body");
    if(!deck||!original||!body)continue;
    const frame=doc.createElement("div");frame.className="ken-frame vignette-frame";
    original.before(frame);frame.append(original);
    const nav=doc.createElement("div");nav.className="vignette-switch";
    nav.setAttribute("role","group");nav.setAttribute("aria-label",card.querySelector("h3")?.textContent||local("\u5834\u9762","Scenes"));
    let run;
    const buttons=deck.map((item,k)=>{
      const b=doc.createElement("button");b.type="button";b.textContent=item.label;
      b.setAttribute("aria-pressed","false");
      b.addEventListener("click",()=>run.show(k));
      nav.append(b);return b;
    });
    body.append(nav);
    run=mount(frame,original,deck,"shop-"+i,k=>buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(j===k))));
    frame.addEventListener("vignette-enter",()=>run.start(),{once:true});
    if(observer)observer.observe(frame);else run.start();
  }
  for(const portrait of doc.querySelectorAll("#characters .character-panel .portrait")){
    const frame=doc.createElement("div");frame.className="ken-frame portrait-ken";
    portrait.before(frame);frame.append(portrait);
    observer?.observe(frame);
  }
})();
