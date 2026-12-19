/* Original 3D meshes for the goods gallery. No third-party runtime. */
(() => {
  "use strict";
  const PI = Math.PI, TAU = 2 * PI;
  const norm = (v) => { const d = Math.hypot(...v) || 1; return v.map(x => x / d); };
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const mix = (a,b,t)=>a+(b-a)*t;
  function mesh(kind) {
    const out = []; let seed = 72136;
    const random = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
    const rgb = hex => [16,8,0].map(s=>((hex >> s) & 255)/255);
    const material=(hex,id=0)=>[...rgb(hex),id];
    // Parametric surfaces share interpolated normals (including non-uniform scales).
    function surface(f, nx, ny, shade, normal, reverse=false) {
      const v=[];
      for(let j=0;j<=ny;j++) for(let i=0;i<=nx;i++){
        const u=i/nx,t=j/ny,p=f(u,t), e=.0002;
        const du=f(u+e,t).map((q,k)=>q-f(u-e,t)[k]), dv=f(u,Math.min(1,t+e)).map((q,k)=>q-f(u,Math.max(0,t-e))[k]);
        const n=normal ? normal(p,u,t) : norm(cross(du,dv)).map(q=>reverse?-q:q);
        v.push([...p,...n,...shade(u,t)]);
      }
      for(let j=0;j<ny;j++) for(let i=0;i<nx;i++){
        const a=j*(nx+1)+i, b=a+nx+1;
        for(const k of [a,a+1,b,b,a+1,b+1]) for(const x of v[k]) out.push(x);
      }
    }
    function ellipsoid(x,y,z,rx,ry,rz,mat,nx=12,ny=8,phase=0) {
      surface((u,t)=>{
        const a=TAU*u,b=PI*t,X=Math.sin(b)*Math.sin(a)*rx,Y=Math.cos(b)*ry,Z=Math.sin(b)*Math.cos(a)*rz;
        return [x+X*Math.cos(phase)-Y*Math.sin(phase),y+X*Math.sin(phase)+Y*Math.cos(phase),z+Z];
      }, nx,ny,()=>mat,(p)=>{
        const a=p[0]-x,b=p[1]-y,A=(a*Math.cos(phase)+b*Math.sin(phase))/(rx*rx),B=(-a*Math.sin(phase)+b*Math.cos(phase))/(ry*ry);
        return norm([A*Math.cos(phase)-B*Math.sin(phase),A*Math.sin(phase)+B*Math.cos(phase),(p[2]-z)/(rz*rz)]);
      });
    }
    function lathe(profile, shade, sides=48, waves=0){
      surface((u,t)=>{
        const a=u*TAU, v=Math.max(0,Math.min(profile.length-1.00001,t*(profile.length-1))), j=Math.floor(v), q=v-j;
        const y=mix(profile[j][0],profile[j+1][0],q),r=mix(profile[j][1],profile[j+1][1],q)*(1+waves*Math.cos(a*7));
        return [r*Math.sin(a), y, r*Math.cos(a)];
      },sides,(profile.length-1)*2,shade,null,false);
    }
    function torus(x,y,z,major,minor, mat, vertical=false, sides=38, wraps=0){
      surface((u,t)=>{
        const a=TAU*u,b=TAU*t, rr=minor*(1+(wraps ? .13*Math.cos(a*wraps+b*2) : 0)),r=major+rr*Math.cos(b);
        return vertical?[x+r*Math.sin(a),y+r*Math.cos(a),z+rr*Math.sin(b)]:[x+r*Math.sin(a),y+rr*Math.sin(b),z+r*Math.cos(a)];
      },sides,9,()=>mat,null,vertical);
    }
    function cord(points,r,mat) {
      surface((u,t)=>{
        const v=Math.max(0,Math.min(points.length-1.00001,t*(points.length-1))),j=Math.floor(v),q=v-j;
        const a=points[j],b=points[j+1],D=a.map((x,k)=>b[k]-x),N=norm(cross(D,[0,0,1])),B=norm(cross(D,N)),ph=TAU*u;
        return a.map((x,k)=>x+D[k]*q + r*(N[k]*Math.cos(ph)+B[k]*Math.sin(ph)));
      },10,points.length*3,()=>mat,null,false);
    }
    if(kind==="onigiri"){
      const boundary = a => {
        const A=a*TAU;
        const r=.88+.18*Math.cos(3*A)-.035*Math.cos(6*A);
        return [1.11*r*Math.sin(A),1.23*r*Math.cos(A)-.09];
      };
      const shape = (u,t) => {
        const b=PI*t, k=Math.pow(Math.sin(b),.64),p=boundary(u);
        return [p[0]*k,p[1]*k+.06*(1-k),.54*Math.cos(b)];
      };
      surface(shape,48,32,()=>material(0xffe8bd,1),null,false);
      // Rice grains hug both sides of the round triangular body.
      for(let j=0;j<27;j++){
        const t=.045+.91*j/26, pole=Math.sin(t*PI);
        const count=Math.max(4,Math.round(32*Math.pow(pole,.74)));
        for(let i=0;i<count;i++){
          const u=(i+.52*(j%2)+random()*.35)/count, v=t+(random()-.5)*.018, p=shape(u,v);
          if(Math.abs(p[0])<.37 && p[1]<-.12 && Math.abs(p[2])>.25) continue;
          const g=.9+.24*random();
          ellipsoid(...p,.088*g,.121*g,.076*g,material([0xffe6bc,0xffeccc,0xf6d5a2,0xfff1d4,0xecc897][Math.floor(random()*5)],1),7,5,(random()-.5)*2.9);
        }
      }
      surface((u,t)=>{
        const x=(u-.5)*.72*(1-.07*Math.abs(t-.5)),a=-.32+4.0*t,y=-.92+.78*Math.max(0,-Math.sin(a))+.32*Math.abs(Math.cos(a));
        return [x,y,.565*Math.cos(a)*(1-.15*Math.pow(x/.36,2))];
      },14,30,()=>material(0x252516,2),null,true);
      // The front face is deliberately broad, like the dark seaweed on the original.
      for(const sign of [-1,1]) surface((u,t)=>{
        const x=(u-.5)*.70, y=mix(-.77,-.10,t);
        return [x,y,sign*(.53-.17*Math.pow(x/.52,2)-.12*Math.pow((y+.26)/.73,2)+.017*Math.cos(x*12+y*16))];
      },22,24,()=>material(0x282718,2),(p)=>norm([p[0]*.55,0,sign]));
    } else if(kind==="peach-bun"){
      surface((u,t)=>{
        const a=TAU*u, b=PI*t, y=.93*Math.cos(b)-.12;
        const groove=Math.exp(-Math.pow(Math.sin(a/2)*8,2))*.16*Math.sin(b);
        const r=.94*Math.pow(Math.sin(b),.81)*(1-.30*Math.cos(b))*(1-groove);
        return [r*Math.sin(a), y+.13*Math.pow(Math.max(0,Math.cos(b)),5),r*.86*Math.cos(a)];
      },56,42,(u,t)=>{
        const p=Math.pow(Math.max(0,Math.cos(t*PI)),1.05);
        return [mix(1,.94,p),mix(.83,.39,p),mix(.66,.42,p),3];
      },null,true);
      // A swept green leaf with a central raised vein.
      surface((u,t)=>{
        const w=(u-.5)*.41*Math.pow(Math.sin(PI*t),.84);
        return [.21+.88*t+w*.5,-.84+.59*t+w,.44-.03*t+.30*Math.sin(t*PI)+.25*Math.abs(w)];
      },12,22,(u,t)=>[.23+.16*t,.33+.2*t,.08+.05*t,0],null,true);
      cord([[.22,-.83,.445],[.43,-.70,.658],[.65,-.55,.735],[.86,-.41,.651],[1.09,-.25,.42]],.014,material(0x8e9944));
      torus(0,1.18,0,.14,.027,material(0xcda560,4),true);
      torus(.09,1.46,0,.17,.027,material(0xbc8f4a,4),true);
    } else if(kind==="ninja-sake"){
      lathe([[-1.13,0],[-1.12,.39],[-1.04,.53],[-.77,.65],[-.39,.72],[-.06,.70],[.23,.60],[.44,.45],[.56,.29],[.68,.24],[.87,.24],[.94,.30],[1.01,.30],[1.04,.17],[1.05,0]],()=>material(0x4d3d33,5));
      lathe([[.88,0],[.90,.22],[.95,.28],[1.13,.23],[1.21,.30],[1.25,.35],[1.28,.31],[1.30,.19],[1.30,0]],()=>material(0xe2cfad,6),48,.10);
      for(let j=0;j<3;j++) torus(0,.67+j*.07,0,.267,.038,material(0x282f66,7),false,54,20);
      ellipsoid(.28,.78,.052,.13,.105,.11,material(0x353977,7));
      cord([[.26,.77,.09],[.42,.61,.17],[.52,.36,.30],[.63,.11,.38],[.70,-.20,.43],[.71,-.46,.49]],.036,material(0x30356e,7));
      cord([[.30,.78,.03],[.48,.68,.08],[.56,.48,.13],[.64,.37,.18],[.81,.39,.22],[.85,.50,.22],[.75,.59,.20],[.56,.64,.13]],.032,material(0x47477f,7));
      cord([[.31,.78,.01],[.54,.55,.08],[.76,.25,.16],[.90,-.07,.22],[.93,-.35,.24],[.91,-.66,.30]],.033,material(0x292e64,7));
      for(const [x,y,z] of [[.71,-.47,.49],[.91,-.67,.30]]){
        ellipsoid(x,y,z,.075,.07,.07,material(0x3c4076,7));
        for(let j=0;j<11;j++){
          const a=TAU*j/11;
          cord([[x+.035*Math.sin(a),y,z+.035*Math.cos(a)],[x+.057*Math.sin(a),y-.13,z+.057*Math.cos(a)],[x+.09*Math.sin(a),y-.25-.025*Math.cos(a*3),z+.09*Math.cos(a)]],.018,material(j%2?0x303671:0x414486,7));
        }
      }
    } else throw Error("Unknown goods");
    return new Float32Array(out);
  }
  const vertex = "attribute vec3 p;attribute vec3 n;attribute vec4 c;uniform vec2 ang;uniform float aspect;varying vec3 P,N,W;varying vec4 C;vec3 spin(vec3 v){float s=sin(ang.x),d=cos(ang.x),a=sin(ang.y),b=cos(ang.y);vec3 q=vec3(v.x*d+v.z*s,v.y,v.z*d-v.x*s);return vec3(q.x,q.y*b-q.z*a,q.y*a+q.z*b);}void main(){N=spin(n);C=c;P=p;W=spin(p);float z=4.3-W.z;gl_Position=vec4(W.x*2.65/aspect,W.y*2.65,z-3.4,z);}";
  const frag = "precision mediump float;varying vec3 P,N,W;varying vec4 C;float h(vec3 p){return fract(sin(dot(p,vec3(41.32,67.61,17.98)))*238.732);}float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}void main(){vec3 n=normalize(N),L=normalize(vec3(-0.46,0.76,0.57)),V=normalize(vec3(0,0,4.3)-W);float k=max(dot(n,L),0.0),rim=pow(1.0-max(dot(n,V),0.0),2.0);float g=noise(P*87.0);vec3 c=C.rgb;float shin=28.0,amp=0.25;if(C.a>4.5&&C.a<5.5){float a=noise(P*10.0)+noise(P*26.0)*0.35;c=mix(c*0.60,vec3(0.60,0.34,0.19),smoothstep(0.44,0.78,a));shin=42.0;amp=0.56;}else if(C.a>1.5&&C.a<2.5){c=mix(c,vec3(0.18,0.19,0.06),noise(P*28.0));amp=0.54;}else if(C.a>3.5&&C.a<4.5){shin=36.0;amp=0.63;}else if(C.a>6.5){amp=0.12;c*=0.85+0.2*sin((P.x+P.y+P.z)*134.0);}c*=0.89+0.22*g;float s=pow(max(dot(n,normalize(V+L)),0.0),shin)*amp;gl_FragColor=vec4(c*(0.60+0.48*k)+vec3(1,0.82,0.60)*(0.10*rim+s),1.0);}";
  function renderer(canvas){
    const gl=canvas.getContext("webgl",{alpha:true,antialias:true});
    if(!gl) throw Error("WebGL unavailable");
    function shader(type, source){const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh;}
    const program=gl.createProgram(),vs=shader(gl.VERTEX_SHADER,vertex),fs=shader(gl.FRAGMENT_SHADER,frag);
    gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);
    const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    for(const [name,n,offset] of [["p",3,0],["n",3,12],["c",4,24]]){
      const a=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,n,gl.FLOAT,false,40,offset);
    }
    const angles=gl.getUniformLocation(program,"ang"),aspect=gl.getUniformLocation(program,"aspect");
    let count=0;gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
    return {
      set(data){count=data.length/10;gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);},
      draw(yaw,pitch){
        const size=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.75);
        const w=Math.max(1,Math.round(size.width*d)),h=Math.max(1,Math.round(size.height*d));
        if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h;}
        gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1f(aspect,Math.max(1,w/h));gl.uniform2f(angles,yaw,pitch);gl.drawArrays(gl.TRIANGLES,0,count);
      }
    };
  }
  if(typeof module!=="undefined")module.exports={mesh,vertex,frag};
  if(typeof document==="undefined")return;
  const cards=[...document.querySelectorAll(".goods-grid .tile")];
  const names=["onigiri","peach-bun","ninja-sake"];
  if(cards.length!==names.length||typeof HTMLDialogElement==="undefined")return;
  const ja=document.documentElement.lang.toLowerCase().startsWith("ja");
  const title=(ja?"\u0033D\u3067\u898b\u308b":"View in 3D"), close=(ja?"\u9589\u3058\u308b":"Close");
  const dialog=document.createElement("dialog");
  dialog.className="goods-dialog";dialog.setAttribute("aria-labelledby","goods-dialog-title");
  dialog.innerHTML='<div class="goods-dialog-paper"><header><span>YOROZUYA / 3D</span><h3 id="goods-dialog-title"></h3></header><div class="goods-stage"><canvas tabindex="0"></canvas><img hidden alt=""></div><p class="goods-gesture"></p><button type="button" class="goods-close" autofocus></button></div>';
  document.body.append(dialog);
  const canvas=dialog.querySelector("canvas"),fallback=dialog.querySelector("img"), closeButton=dialog.querySelector("button");
  const help=dialog.querySelector(".goods-gesture");
  const helpText=ja?"\u30c9\u30e9\u30c3\u30b0\u30fb\u77e2\u5370\u30ad\u30fc\u3067\u56de\u8ee2":"Drag or use arrow keys to rotate";
  closeButton.textContent=close;
  canvas.setAttribute("aria-label",helpText);
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const cache=new Map();let view=null,disabled=false,frame=0,last=0,until=0,source=null,drag=null,yaw=.22,pitch=.13,hover=0,loaded=-1;
  const tick=time=>{
    if(!dialog.open||canvas.hidden||!view)return;
    if(!drag&&!reduced.matches&&time>until&&last)yaw=(yaw+Math.min(45,time-last)*.00057)%TAU;
    last=time;view.draw(yaw,pitch);
    if(!reduced.matches||drag)frame=requestAnimationFrame(tick);
  };
  function redraw(){if(view&&!canvas.hidden)view.draw(yaw,pitch);}
  function still(){canvas.hidden=true;fallback.hidden=false;help.textContent=ja?"\u5143\u306e\u30a4\u30e9\u30b9\u30c8\u3092\u8868\u793a\u4e2d":"Showing the original illustration";}
  function open(card,button,i){
    if(dialog.open)return;
    clearTimeout(hover);source=button;last=0;until=0;drag=null;yaw=.22;pitch=.13;
    const name=card.querySelector("h3").textContent;dialog.querySelector("h3").textContent=name;
    const art=card.querySelector("img");fallback.src=art.currentSrc||art.src;fallback.alt=name;
    canvas.hidden=false;fallback.hidden=true;help.textContent=helpText;
    dialog.showModal();
    try{
      if(disabled)throw Error("3D context unavailable");
      view=view||renderer(canvas);
      if(!cache.has(i))cache.set(i,mesh(names[i]));
      if(loaded!==i){view.set(cache.get(i));loaded=i;}
      frame=requestAnimationFrame(tick);
    }catch(e){disabled=true;still();}
  }
  cards.forEach((card,i)=>{
    const button=document.createElement("button");
    button.type="button";button.className="goods-trigger";button.textContent=title;
    button.setAttribute("aria-haspopup","dialog");
    button.setAttribute("aria-label",title+": "+card.querySelector("h3").textContent);
    card.classList.add("goods-interactive");
    card.querySelector(".tile-body").append(button);
    card.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"&&!dialog.open)hover=setTimeout(()=>{if(card.matches(":hover")&&!document.hidden)open(card,button,i);},450);});
    card.addEventListener("pointerleave",()=>clearTimeout(hover));
    card.addEventListener("click",()=>open(card,button,i));
  });
  closeButton.addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
  dialog.addEventListener("close",()=>{cancelAnimationFrame(frame);drag=null;last=0;if(source)source.focus({preventScroll:true});});
  canvas.addEventListener("webglcontextlost",()=>{disabled=true;cancelAnimationFrame(frame);if(dialog.open)still();});
  canvas.addEventListener("pointerdown",e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener("pointermove",e=>{if(!drag||drag.id!==e.pointerId)return;yaw+=(e.clientX-drag.x)*.012;pitch=Math.max(-.95,Math.min(.95,pitch+(e.clientY-drag.y)*.009));drag.x=e.clientX;drag.y=e.clientY;redraw();});
  for(const e of ["pointerup","pointercancel","lostpointercapture"])canvas.addEventListener(e,()=>{drag=null;until=performance.now()+2600;});
  canvas.addEventListener("keydown",e=>{
    if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;
    e.preventDefault();if(e.key==="ArrowLeft")yaw-=.17;if(e.key==="ArrowRight")yaw+=.17;
    if(e.key==="ArrowUp")pitch=Math.max(-.95,pitch-.13);if(e.key==="ArrowDown")pitch=Math.min(.95,pitch+.13);
    until=performance.now()+2600;redraw();
  });
  window.addEventListener("resize",redraw,{passive:true});
})();
