/* Fondos animados del menú. Mismas técnicas que el portafolio:
   Foco (halo que sigue al cursor con variables --mx/--my), Lluvia (canvas con estela),
   Aurora (gradientes que derivan), Trazos (SVG con stroke-dashoffset) y Brindis (burbujas CSS).
   Respetan prefers-reduced-motion y se pausan fuera de pantalla, con la pestaña oculta o con un diálogo abierto. */
(function(){
  'use strict';
  const KIND={foco:1,rain:1,aurora:1,draw:1,fizz:1};
  const rm=matchMedia('(prefers-reduced-motion:reduce)');
  const CH='$0123456789.,+%'.split('');
  const FX={k:null,wrap:null,cv:null,cx:null,raf:0,io:null,vis:true,w:0,h:0,drops:[],fs:15,last:0,col:'#c4572d',hd:'#fff',x:0,y:0,tx:0,ty:0,mvT:0};
  const still=()=>rm.matches;
  const busy=()=>document.hidden||!FX.vis||!!document.querySelector('dialog[open]');

  // ---- Trazos: SVG que se dibuja y se borra (stroke-dashoffset)
  const DRAW='<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">'
   +[['circle cx="330" cy="130" r="70"',0],['circle cx="330" cy="130" r="46"',.5],['circle cx="330" cy="130" r="22"',1],
     ['circle cx="60" cy="420" r="90"',2],['circle cx="60" cy="420" r="60"',2.5],
     ['circle cx="340" cy="650" r="80"',4],['circle cx="340" cy="650" r="52"',4.5],
     ['path d="M-10 300 Q 40 250 90 300 T 190 300 T 290 300 T 390 300 T 490 300"',1.5],
     ['path d="M-10 560 Q 40 510 90 560 T 190 560 T 290 560 T 390 560 T 490 560"',3.5],
     ['path d="M120 790 C 90 730 150 700 120 640 S 150 570 120 510"',5],
     ['path d="M200 790 C 170 740 230 710 200 660 S 230 590 200 540"',5.6]]
   .map(a=>'<'+a[0]+' class="dr" pathLength="1" style="--fxd:'+a[1]+'s"/>').join('')+'</svg>';

  // ---- Brindis: burbujas que suben
  function fizz(){
    const n=matchMedia('(max-width:520px)').matches?16:24;let s='';
    for(let i=0;i<n;i++){
      const sz=4+Math.random()*12,d=8+Math.random()*10;
      s+='<span class="fxb" style="left:'+(Math.random()*100).toFixed(1)+'%;width:'+sz.toFixed(1)+'px;height:'+sz.toFixed(1)+'px;--d:'+d.toFixed(1)+'s;--dl:-'+(Math.random()*d).toFixed(1)+'s;--sw:'+(Math.random()*30-15).toFixed(0)+'px;--p:'+Math.random().toFixed(2)+'"></span>';
    }
    return s;
  }

  // ---- Lluvia: canvas con estela
  function sizeRain(){
    const dpr=Math.min(devicePixelRatio||1,2),w=FX.w,h=FX.h,cs=getComputedStyle(document.documentElement);
    FX.cv.width=Math.round(w*dpr);FX.cv.height=Math.round(h*dpr);
    FX.fs=w<420?13:15;
    FX.col=cs.getPropertyValue('--st').trim()||'#c4572d';
    FX.hd=cs.getPropertyValue('--tx').trim()||'#fff';
    FX.drops=Array.from({length:Math.ceil(w/FX.fs)},()=>({y:Math.random()*(h/FX.fs)*1.2-8,v:.22+Math.random()*.5}));
    FX.cx.setTransform(dpr,0,0,dpr,0,0);
    FX.cx.font='600 '+FX.fs+'px ui-monospace,Menlo,Consolas,"Courier New",monospace';
    FX.cx.textBaseline='top';
    for(let k=0;k<45;k++)stepRain();
  }
  function stepRain(){
    const cx=FX.cx,fs=FX.fs,w=FX.w,h=FX.h;
    cx.globalCompositeOperation='destination-out';cx.fillStyle='rgba(0,0,0,.1)';cx.fillRect(0,0,w,h);
    cx.globalCompositeOperation='source-over';
    for(let i=0;i<FX.drops.length;i++){
      const d=FX.drops[i],p=Math.floor(d.y);d.y+=d.v;const r=Math.floor(d.y);
      if(r!==p&&r>=0&&r*fs<h){cx.fillStyle=Math.random()<.08?FX.hd:FX.col;cx.fillText(CH[Math.random()*CH.length|0],i*fs,r*fs)}
      if(d.y*fs>h&&Math.random()>.97){d.y=-Math.random()*24;d.v=.22+Math.random()*.5}
    }
  }

  // ---- Foco: halo que sigue al cursor (o pasea solo)
  function setFoco(){FX.wrap.style.setProperty('--mx',FX.x.toFixed(1)+'px');FX.wrap.style.setProperty('--my',FX.y.toFixed(1)+'px')}
  function onMove(e){
    if(FX.k!=='foco'||!FX.wrap)return;
    const r=FX.wrap.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;
    FX.tx=e.clientX-r.left;FX.ty=e.clientY-r.top;FX.mvT=performance.now();
    if(still()){FX.x=FX.tx;FX.y=FX.ty;setFoco()}
  }
  document.addEventListener('pointermove',onMove,{passive:true});
  document.addEventListener('pointerdown',onMove,{passive:true});

  function tick(t){
    FX.raf=0;
    if(!FX.wrap||!FX.wrap.isConnected||still())return;
    if(!busy()){
      if(FX.k==='rain'){if(t-FX.last>=45){FX.last=t;stepRain()}}
      else if(FX.k==='foco'){
        if(t-FX.mvT>2500){FX.tx=FX.w*(.5+.3*Math.sin(t/2600));FX.ty=FX.h*(.38+.18*Math.sin(t/1900+1))}
        FX.x+=(FX.tx-FX.x)*.12;FX.y+=(FX.ty-FX.y)*.12;setFoco();
      }
    }
    FX.raf=requestAnimationFrame(tick);
  }

  function size(){
    const wr=FX.wrap;if(!wr)return;
    FX.h=PUB?innerHeight:document.getElementById('screen').clientHeight;
    wr.style.setProperty('--fxh',FX.h+'px');
    FX.w=wr.clientWidth;
    if(FX.k==='rain')sizeRain();
  }

  // Lo llama renderMenu() después de armar el menú (que reemplaza su contenido)
  window.fxSync=function(){
    if(FX.raf){cancelAnimationFrame(FX.raf);FX.raf=0}
    if(FX.io){FX.io.disconnect();FX.io=null}
    FX.wrap=null;FX.cv=null;FX.k=null;
    const menu=document.getElementById('menu'),k=BGS[S.b].id;
    if(!menu||!KIND[k])return;
    const wr=document.createElement('div');wr.id='fx';wr.dataset.k=k;wr.setAttribute('aria-hidden','true');
    if(k==='rain'){const c=document.createElement('canvas');wr.appendChild(c);FX.cv=c;FX.cx=c.getContext('2d')}
    else if(k==='draw')wr.innerHTML=DRAW;
    else if(k==='fizz')wr.innerHTML=fizz();
    menu.insertBefore(wr,menu.firstChild);
    FX.wrap=wr;FX.k=k;size();
    if(k==='foco'){FX.x=FX.tx=FX.w/2;FX.y=FX.ty=FX.h*.38;setFoco()}
    if('IntersectionObserver' in window){
      FX.io=new IntersectionObserver(es=>{FX.vis=es[0].isIntersecting;wr.classList.toggle('off',!FX.vis||document.hidden)});
      FX.io.observe(wr);
    }
    if(!still()&&(k==='rain'||k==='foco'))FX.raf=requestAnimationFrame(tick);
  };

  document.addEventListener('visibilitychange',()=>{if(FX.wrap)FX.wrap.classList.toggle('off',document.hidden||!FX.vis)});
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(size,120)});
})();
