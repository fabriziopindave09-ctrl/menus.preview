/* Generador de PDF del menú: cartel A4 con QR, hoja de tarjetas de mesa y carta imprimible.
   Usa pdf-lib (se carga solo al descargar). Recibe los datos ya calculados por script.js. */
(function(){
'use strict';
const{PDFDocument,StandardFonts,rgb}=PDFLib;
const W=595.28,H=841.89,mm=v=>v*72/25.4;
const col=c=>rgb(c[0]/255,c[1]/255,c[2]/255);
const mixc=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const WHITE=[255,255,255],BLACK=[0,0,0],INK=[30,26,23],MUT=[105,98,92];

async function fonts(doc,d){
  return{h:await doc.embedFont(d.serif?StandardFonts.TimesRomanBold:StandardFonts.HelveticaBold),
    b:await doc.embedFont(StandardFonts.Helvetica),bb:await doc.embedFont(StandardFonts.HelveticaBold)};
}
// quita caracteres que la fuente estándar no puede dibujar (emojis, símbolos raros)
const clean=(f,s)=>[...String(s).replace(/[  ]/g,' ')].filter(ch=>{try{f.encodeText(ch);return true}catch(e){return false}}).join('');
function wrap(f,size,text,max){
  const out=[];let line='';
  for(const w of text.split(/\s+/)){
    let t=line?line+' '+w:w;
    if(f.widthOfTextAtSize(t,size)<=max){line=t;continue}
    if(line)out.push(line);
    while(f.widthOfTextAtSize(w,size)>max&&w.length>1){let i=w.length;while(i>1&&f.widthOfTextAtSize(w.slice(0,i),size)>max)i--;out.push(w.slice(0,i));w=w.slice(i)}
    line=w;
  }
  if(line)out.push(line);return out;
}
const fitSize=(f,text,max,start,min)=>{let s=start;while(s>min&&f.widthOfTextAtSize(text,s)>max)s-=1;return s};
function centered(page,f,text,size,cx,y,color){page.drawText(text,{x:cx-f.widthOfTextAtSize(text,size)/2,y,size,font:f,color})}

// QR: fondo blanco (con su zona de silencio) y un cuadrado por módulo
function drawQR(page,d,x,y,size){
  const q=4,u=size/(d.qr.size+2*q);
  page.drawRectangle({x,y,width:size,height:size,color:WHITE_,});
  const c=col(d.ink);
  for(const[mx,my]of d.qr.mods)page.drawRectangle({x:x+(mx+q)*u,y:y+size-(my+q+1)*u,width:u+.12,height:u+.12,color:c});
}
const WHITE_=rgb(1,1,1);
const save=async(doc,name)=>({bytes:await doc.save(),name});

// ---------- cartel A4
async function poster(d){
  const doc=await PDFDocument.create(),pg=doc.addPage([W,H]),F=await fonts(doc,d);
  const bg=d.dark?mixc([18,15,13],d.st,.12):mixc(WHITE,d.st,.07),tx=d.dark?[244,237,230]:INK,mu=d.dark?[172,161,151]:MUT;
  pg.drawRectangle({x:0,y:0,width:W,height:H,color:col(bg)});
  const bandH=310;
  pg.drawRectangle({x:0,y:H-bandH,width:W,height:bandH,color:col(d.st)});
  pg.drawCircle({x:W-40,y:H-40,size:130,color:WHITE_,opacity:.08});pg.drawCircle({x:50,y:H-bandH+20,size:70,color:WHITE_,opacity:.08});
  const on=col(d.on),name=clean(F.h,d.name),maxW=W-110;
  let lines=[name],size=60;
  while(size>30&&F.h.widthOfTextAtSize(name,size)>maxW)size-=2;
  if(F.h.widthOfTextAtSize(name,size)>maxW){lines=wrap(F.h,34,name,maxW);size=34}
  const lh=size*1.08,blockH=lines.length*lh;let y=H-bandH/2+blockH/2+18-size*.8;
  lines.forEach(l=>{centered(pg,F.h,l,size,W/2,y,on);y-=lh});
  const tag=clean(F.b,d.tag),ts=fitSize(F.b,tag,maxW,16,10);
  centered(pg,F.b,tag,ts,W/2,y-8,on);
  const city=clean(F.bb,d.city.toUpperCase());centered(pg,F.bb,city,10,W/2,H-bandH+26,on);
  const t1=clean(F.h,d.t.poster),s1=fitSize(F.h,t1,W-90,34,18);
  centered(pg,F.h,t1,s1,W/2,H-bandH-70,col(tx));
  centered(pg,F.b,clean(F.b,d.t.posterSub),13,W/2,H-bandH-94,col(mu));
  const qs=330,qx=(W-qs)/2,qy=H-bandH-130-qs;
  pg.drawRectangle({x:qx-9,y:qy-9,width:qs+18,height:qs+18,color:col(d.st),opacity:.18});
  drawQR(pg,d,qx,qy,qs);
  const u=clean(F.b,d.url.replace(/^https?:\/\//,'').replace(/\/$/,''));
  centered(pg,F.bb,u,fitSize(F.bb,u,W-100,13,8),W/2,qy-34,col(tx));
  centered(pg,F.b,clean(F.b,d.hours),10.5,W/2,qy-54,col(mu));
  return save(doc,'cartel-qr');
}

// ---------- hoja de tarjetas de mesa (2 x 4) con líneas de corte
async function cards(d){
  const doc=await PDFDocument.create(),pg=doc.addPage([W,H]),F=await fonts(doc,d);
  const cw=mm(95),ch=mm(66),cols=2,rows=4,ox=(W-cw*cols)/2,oy=(H-ch*rows)/2,on=col(d.on);
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const x=ox+c*cw,y=oy+(rows-1-r)*ch;
    pg.drawRectangle({x,y,width:cw,height:ch,color:col(d.st)});
    pg.drawCircle({x:x+10,y:y+ch-6,size:46,color:WHITE_,opacity:.08});
    const qs=mm(46),qx=x+cw-qs-mm(5),qy=y+(ch-qs)/2;
    drawQR(pg,d,qx,qy,qs);
    const tw=qx-x-mm(9)-6,name=clean(F.h,d.name);let sz=17,ls=wrap(F.h,sz,name,tw);
    while(ls.length>4&&sz>10){sz-=1;ls=wrap(F.h,sz,name,tw)}
    const sub=wrap(F.b,9,clean(F.b,d.t.cards),tw),hh=ls.length*sz*1.1+6+sub.length*11;
    let ty=y+ch/2+hh/2-sz*.85;
    ls.forEach(l=>{pg.drawText(l,{x:x+mm(7),y:ty,size:sz,font:F.h,color:on});ty-=sz*1.1});
    ty-=6;sub.forEach(l=>{pg.drawText(l,{x:x+mm(7),y:ty,size:9,font:F.b,color:on,opacity:.92});ty-=11});
  }
  const dash=[3,3],gray=rgb(.45,.45,.45);
  for(let c=0;c<=cols;c++){const x=ox+c*cw;pg.drawLine({start:{x,y:oy-mm(6)},end:{x,y:oy+ch*rows+mm(6)},thickness:.5,color:gray,dashArray:dash})}
  for(let r=0;r<=rows;r++){const y=oy+r*ch;pg.drawLine({start:{x:ox-mm(6),y},end:{x:ox+cw*cols+mm(6),y},thickness:.5,color:gray,dashArray:dash})}
  return save(doc,'tarjetas-mesa');
}

// ---------- carta imprimible (con un QR chico en cada página)
async function menu(d){
  const doc=await PDFDocument.create(),F=await fonts(doc,d),MX=46,CW=W-MX*2,BOT=104;
  const acc=col(d.ink),stc=col(d.st);let pg,y,n=0;
  const footer=()=>{
    const q=58;drawQR(pg,d,W-MX-q,34,q);
    pg.drawText(clean(F.b,d.t.cards),{x:W-MX-q-8-F.bb.widthOfTextAtSize(clean(F.bb,d.t.cards),8.5),y:58,size:8.5,font:F.bb,color:col(MUT)});
    const note=clean(F.b,d.t.note+(d.t.rate?'  '+d.t.rate:''));pg.drawText(note,{x:MX,y:44,size:8,font:F.b,color:col(MUT)});
    pg.drawLine({start:{x:MX,y:BOT-8},end:{x:W-MX,y:BOT-8},thickness:.6,color:col(mixc(WHITE,d.st,.35))});
  };
  const newPage=first=>{
    pg=doc.addPage([W,H]);n++;
    if(first){
      pg.drawRectangle({x:0,y:H-150,width:W,height:150,color:stc});
      pg.drawCircle({x:W-50,y:H-30,size:110,color:WHITE_,opacity:.08});
      const name=clean(F.h,d.name),sz=fitSize(F.h,name,CW,40,20);
      pg.drawText(name,{x:MX,y:H-80,size:sz,font:F.h,color:col(d.on)});
      pg.drawText(clean(F.b,d.tag),{x:MX,y:H-104,size:12,font:F.b,color:col(d.on)});
      pg.drawText(clean(F.bb,(d.city+'  ·  '+d.hours).toUpperCase()),{x:MX,y:H-128,size:8.5,font:F.bb,color:col(d.on),opacity:.9});
      y=H-190;
    }else{
      pg.drawRectangle({x:0,y:H-34,width:W,height:34,color:stc});
      pg.drawText(clean(F.h,d.name),{x:MX,y:H-23,size:12,font:F.h,color:col(d.on)});
      y=H-70;
    }
    footer();
  };
  newPage(true);
  for(const cat of d.cats){
    if(y<BOT+110)newPage(false);
    const title=clean(F.h,cat.title);
    pg.drawText(title,{x:MX,y,size:22,font:F.h,color:acc});
    pg.drawLine({start:{x:MX+F.h.widthOfTextAtSize(title,22)+12,y:y+7},end:{x:W-MX,y:y+7},thickness:.8,color:col(mixc(WHITE,d.st,.4))});
    y-=26;
    for(const it of cat.items){
      const desc=wrap(F.b,9.5,clean(F.b,it.desc),CW-90),need=16+desc.length*12+(it.tags.length?12:0)+10;
      if(y-need<BOT){newPage(false);pg.drawText(clean(F.h,cat.title),{x:MX,y,size:16,font:F.h,color:acc});y-=22}
      const price=clean(F.bb,it.price);
      pg.drawText(clean(F.bb,it.name),{x:MX,y,size:12,font:F.bb,color:col(INK)});
      pg.drawText(price,{x:W-MX-F.bb.widthOfTextAtSize(price,12),y,size:12,font:F.bb,color:acc});
      y-=14;desc.forEach(l=>{pg.drawText(l,{x:MX,y,size:9.5,font:F.b,color:col(MUT)});y-=12});
      if(it.tags.length){pg.drawText(clean(F.bb,it.tags.join('  ·  ').toUpperCase()),{x:MX,y:y-1,size:7,font:F.bb,color:acc});y-=12}
      y-=10;
    }
    y-=8;
  }
  return save(doc,'carta');
}
window.MQPdf={poster,cards,menu};
})();
