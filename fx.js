/* Fondos animados del menú. Mismas técnicas que el portafolio:
   Foco (halo que sigue al cursor con variables --mx/--my), Lluvia (canvas con gotas),
   Aurora (gradientes que derivan), Trazos (SVG con stroke-dashoffset), Brindis (burbujas CSS)
   y Emojis cayendo (CSS). "Emojis" es un patrón fijo dibujado en un canvas y usado como imagen de fondo.
   Respetan prefers-reduced-motion y se pausan fuera de pantalla, con la pestaña oculta o con un diálogo abierto. */
(function(){
  'use strict';
  const KIND={foco:1,rain:1,aurora:1,draw:1,fizz:1,emojirain:1};
  const rm=matchMedia('(prefers-reduced-motion:reduce)');
  const FX={k:null,wrap:null,cv:null,cx:null,raf:0,io:null,vis:true,w:0,h:0,drops:[],col:'#c4572d',last:0,x:0,y:0,tx:0,ty:0,mvT:0};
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

  // ---- Emojis cayendo: los que eligió la persona (de la cafetería al bar)
  function emofall(){
    const l=emoList().map(i=>EMOJIS[i]),n=matchMedia('(max-width:520px)').matches?12:18;let s='';
    for(let i=0;i<n;i++){
      const d=9+Math.random()*9;
      s+='<span class="fxe" style="left:'+(Math.random()*96).toFixed(1)+'%;font-size:'+(16+Math.random()*16).toFixed(0)+'px;--d:'+d.toFixed(1)+'s;--dl:-'+(Math.random()*d).toFixed(1)+'s;--sw:'+(Math.random()*60-30).toFixed(0)+'px;--rot:'+(Math.random()*120-60).toFixed(0)+'deg;--p:'+Math.random().toFixed(2)+'">'+l[i%l.length]+'</span>';
    }
    return s;
  }

  // ---- Emojis (patrón fijo): se dibuja una baldosa en un canvas y se repite como fondo
  const tiles={};
  function emojiTile(){
    const l=emoList().map(i=>EMOJIS[i]),key=l.join('');
    if(tiles[key])return tiles[key];
    const Z=2,W=120,c=document.createElement('canvas');c.width=c.height=W*Z;
    const x=c.getContext('2d');x.scale(Z,Z);x.textAlign='center';x.textBaseline='middle';x.globalAlpha=.24;
    [[30,32,-14,26],[90,58,12,22],[42,96,-8,24],[100,106,18,20]].forEach((p,i)=>{
      x.save();x.translate(p[0],p[1]);x.rotate(p[2]*Math.PI/180);
      x.font=p[3]+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
      x.fillText(l[i%l.length],0,0);x.restore();
    });
    return tiles[key]=c.toDataURL('image/png');
  }

  // ---- Lluvia: gotas que caen en diagonal (canvas)
  const SLANT=.16;
  const newDrop=init=>({x:Math.random()*(FX.w+60)-30,y:init?Math.random()*FX.h:-Math.random()*80,l:10+Math.random()*18,v:2.6+Math.random()*3.4,a:.3+Math.random()*.5});
  function sizeRain(){
    const dpr=Math.min(devicePixelRatio||1,2),w=FX.w,h=FX.h;
    FX.cv.width=Math.round(w*dpr);FX.cv.height=Math.round(h*dpr);
    FX.col=getComputedStyle(document.documentElement).getPropertyValue('--st').trim()||'#c4572d';
    FX.drops=Array.from({length:Math.max(14,Math.round(w/11))},()=>newDrop(true));
    FX.cx.setTransform(dpr,0,0,dpr,0,0);FX.cx.lineCap='round';
    stepRain();
  }
  function stepRain(){
    const cx=FX.cx,w=FX.w,h=FX.h;
    cx.clearRect(0,0,w,h);cx.strokeStyle=cx.fillStyle=FX.col;
    for(const d of FX.drops){
      d.y+=d.v;d.x+=d.v*SLANT;
      if(d.y-d.l>h||d.x>w+30){Object.assign(d,newDrop(false));if(Math.random()<.5)d.x=Math.random()*w}
      const tx=d.x-d.l*SLANT,ty=d.y-d.l,mx=d.x-d.l*.4*SLANT,my=d.y-d.l*.4;
      cx.lineWidth=1.1;cx.globalAlpha=d.a*.35;cx.beginPath();cx.moveTo(tx,ty);cx.lineTo(mx,my);cx.stroke();   // estela
      cx.lineWidth=2.2;cx.globalAlpha=Math.min(1,d.a+.15);cx.beginPath();cx.moveTo(mx,my);cx.lineTo(d.x,d.y);cx.stroke();      // cuerpo
      cx.beginPath();cx.arc(d.x,d.y,1.5,0,6.283);cx.fill();                                                    // punta de la gota
    }
    cx.globalAlpha=1;
  }

  // ---- Foco: halo que sigue al cursor (o pasea solo)
  function setFoco(){FX.wrap.style.setProperty('--mx',FX.x.toFixed(1)+'px');FX.wrap.style.setProperty('--my',FX.y.toFixed(1)+'px')}
  function onMove(e){
    if(FX.k!=='foco'||!FX.wrap)return;
    const r=FX.wrap.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;
    FX.tx=(e.clientX-r.left)*FX.w/r.width;FX.ty=(e.clientY-r.top)*FX.h/r.height;FX.mvT=performance.now();
    if(still()){FX.x=FX.tx;FX.y=FX.ty;setFoco()}
  }
  document.addEventListener('pointermove',onMove,{passive:true});
  document.addEventListener('pointerdown',onMove,{passive:true});

  function tick(t){
    FX.raf=0;
    if(!FX.wrap||!FX.wrap.isConnected||still())return;
    if(!busy()){
      if(FX.k==='rain'){if(t-FX.last>=33){FX.last=t;stepRain()}}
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
    if(!menu)return;
    menu.style.removeProperty('--etile');
    if(k==='emoji')menu.style.setProperty('--etile','url('+emojiTile()+')');
    if(!KIND[k])return;
    const wr=document.createElement('div');wr.id='fx';wr.dataset.k=k;wr.setAttribute('aria-hidden','true');
    if(k==='rain'){const c=document.createElement('canvas');wr.appendChild(c);FX.cv=c;FX.cx=c.getContext('2d')}
    else if(k==='draw')wr.innerHTML=DRAW;
    else if(k==='fizz')wr.innerHTML=fizz();
    else if(k==='emojirain')wr.innerHTML=emofall();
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
