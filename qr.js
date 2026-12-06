/* Generador de códigos QR en JavaScript puro (sin dependencias).
   Modo byte (UTF-8), versiones 1 a 10, corrección de errores L y M.
   Uso: const q = QR.make('https://...'); q.size; q.get(x, y) -> true si el módulo es oscuro. */
(function(root){
'use strict';

// ---------- aritmética de Reed-Solomon (campo de Galois 256)
const EXP=new Uint8Array(512),LOG=new Uint8Array(256);
(function(){let x=1;for(let i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d}for(let i=255;i<512;i++)EXP[i]=EXP[i-255]})();
const mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
function rsGen(n){let g=[1];for(let i=0;i<n;i++){const h=new Array(g.length+1).fill(0);for(let j=0;j<g.length;j++){h[j]^=g[j];h[j+1]^=mul(g[j],EXP[i])}g=h}return g}
function rsRem(data,gen){const n=gen.length-1,r=new Array(n).fill(0);for(const b of data){const f=b^r.shift();r.push(0);for(let i=0;i<n;i++)r[i]^=mul(gen[i+1],f)}return r}

// ---------- tablas por versión (índice 0 = versión 1)
const ECC_PER_BLOCK={M:[10,16,26,18,24,16,18,22,22,26],L:[7,10,15,20,26,18,20,24,30,18]};
const NUM_BLOCKS={M:[1,1,1,2,2,4,4,4,5,5],L:[1,1,1,1,1,2,2,2,2,4]};
const FMT={L:1,M:0};

function rawModules(v){let r=(16*v+128)*v+64;if(v>=2){const a=Math.floor(v/7)+2;r-=(25*a-10)*a-55;if(v>=7)r-=36}return r}
function alignPos(v){if(v===1)return[];const n=Math.floor(v/7)+2,size=v*4+17,step=Math.ceil((v*4+4)/(n*2-2))*2,res=[6];for(let p=size-7;res.length<n;p-=step)res.splice(1,0,p);return res}
const dataCodewords=(v,e)=>Math.floor(rawModules(v)/8)-ECC_PER_BLOCK[e][v-1]*NUM_BLOCKS[e][v-1];

function utf8(s){return Array.from(new TextEncoder().encode(s))}

function encodeData(bytes,v,e){
  const bits=[],put=(val,len)=>{for(let i=len-1;i>=0;i--)bits.push((val>>>i)&1)};
  put(4,4);put(bytes.length,v<10?8:16);bytes.forEach(b=>put(b,8));
  const cap=dataCodewords(v,e)*8;
  for(let i=0;i<4&&bits.length<cap;i++)bits.push(0);
  while(bits.length%8)bits.push(0);
  const out=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let j=0;j<8;j++)b=(b<<1)|bits[i+j];out.push(b)}
  for(let pad=0xEC;out.length<dataCodewords(v,e);pad^=0xEC^0x11)out.push(pad);
  return out;
}

function interleave(data,v,e){
  const nb=NUM_BLOCKS[e][v-1],eb=ECC_PER_BLOCK[e][v-1],raw=Math.floor(rawModules(v)/8);
  const shortCount=nb-raw%nb,shortLen=Math.floor(raw/nb),gen=rsGen(eb),blocks=[];
  for(let i=0,k=0;i<nb;i++){
    const dat=data.slice(k,k+shortLen-eb+(i<shortCount?0:1));k+=dat.length;
    const ecc=rsRem(dat,gen);if(i<shortCount)dat.push(0);
    blocks.push(dat.concat(ecc));
  }
  const res=[];
  for(let i=0;i<blocks[0].length;i++)for(let j=0;j<nb;j++)if(i!==shortLen-eb||j>=shortCount)res.push(blocks[j][i]);
  return res;
}

// ---------- matriz
function build(codewords,v,e){
  const size=v*4+17,m=[],fn=[];
  for(let i=0;i<size;i++){m.push(new Array(size).fill(false));fn.push(new Array(size).fill(false))}
  const setFn=(x,y,d)=>{m[y][x]=d;fn[y][x]=true},setF=setFn;
  const bit=(n,i)=>((n>>>i)&1)!==0;
  for(let i=0;i<size;i++){setF(6,i,i%2===0);setF(i,6,i%2===0)}
  const finder=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const x=cx+dx,y=cy+dy;if(x>=0&&x<size&&y>=0&&y<size)setF(x,y,Math.max(Math.abs(dx),Math.abs(dy))!==2&&Math.max(Math.abs(dx),Math.abs(dy))!==4)}};
  finder(3,3);finder(size-4,3);finder(3,size-4);
  const ap=alignPos(v),n=ap.length;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    if((i===0&&j===0)||(i===0&&j===n-1)||(i===n-1&&j===0))continue;
    for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)setF(ap[i]+dx,ap[j]+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
  }
  const drawFormat=(mask,target)=>{
    const setF=target?(x,y,d)=>{target[y][x]=d}:setFn;
    const data=(FMT[e]<<3)|mask;let rem=data;
    for(let i=0;i<10;i++)rem=(rem<<1)^((rem>>>9)*0x537);
    const bits=((data<<10)|rem)^0x5412;
    for(let i=0;i<=5;i++)setF(8,i,bit(bits,i));
    setF(8,7,bit(bits,6));setF(8,8,bit(bits,7));setF(7,8,bit(bits,8));
    for(let i=9;i<15;i++)setF(14-i,8,bit(bits,i));
    for(let i=0;i<8;i++)setF(size-1-i,8,bit(bits,i));
    for(let i=8;i<15;i++)setF(8,size-15+i,bit(bits,i));
    setF(8,size-8,true);
  };
  drawFormat(0);
  if(v>=7){
    let rem=v;for(let i=0;i<12;i++)rem=(rem<<1)^((rem>>>11)*0x1F25);
    const bits=(v<<12)|rem;
    for(let i=0;i<18;i++){const c=bit(bits,i),a=size-11+i%3,b=Math.floor(i/3);setF(a,b,c);setF(b,a,c)}
  }
  // datos en zigzag
  let k=0;const total=codewords.length*8;
  for(let right=size-1;right>=1;right-=2){
    if(right===6)right=5;
    for(let vert=0;vert<size;vert++)for(let j=0;j<2;j++){
      const x=right-j,up=((right+1)&2)===0,y=up?size-1-vert:vert;
      if(!fn[y][x]&&k<total){m[y][x]=bit(codewords[k>>>3],7-(k&7));k++}
    }
  }
  return{m,fn,size,drawFormat};
}

const MASKS=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,
  (x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,
  (x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];

function penalty(m,size){
  let p=0,dark=0;
  const lines=[];
  for(let y=0;y<size;y++){lines.push(m[y].map(b=>b?1:0).join(''))}
  for(let x=0;x<size;x++){let s='';for(let y=0;y<size;y++)s+=m[y][x]?1:0;lines.push(s)}
  for(const s of lines){
    const runs=s.match(/0+|1+/g);for(const r of runs)if(r.length>=5)p+=3+r.length-5;
    for(const pat of['10111010000','00001011101']){let i=-1;while((i=s.indexOf(pat,i+1))>=0)p+=40}
  }
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    if(m[y][x])dark++;
    if(x<size-1&&y<size-1&&m[y][x]===m[y][x+1]&&m[y][x]===m[y+1][x]&&m[y][x]===m[y+1][x+1])p+=3;
  }
  const tot=size*size;p+=(Math.ceil(Math.abs(dark*20-tot*10)/tot)-1)*10;
  return p;
}

function make(text,opts){
  const bytes=utf8(String(text)),levels=(opts&&opts.ecc)?[opts.ecc]:['M','L'];
  for(const e of levels)for(let v=1;v<=10;v++){
    if(bytes.length>dataCodewords(v,e)-(v<10?2:3))continue;
    const cw=interleave(encodeData(bytes,v,e),v,e),b=build(cw,v,e);
    let best=null,bestP=Infinity;
    for(let mk=0;mk<8;mk++){
      const mm=b.m.map(r=>r.slice());
      for(let y=0;y<b.size;y++)for(let x=0;x<b.size;x++)if(!b.fn[y][x]&&MASKS[mk](x,y))mm[y][x]=!mm[y][x];
      b.drawFormat(mk,mm); // escribe los bits de formato de esta máscara
      const pn=penalty(mm,b.size);
      if(pn<bestP){bestP=pn;best=mm}
    }
    return{size:b.size,version:v,ecc:e,get:(x,y)=>x>=0&&y>=0&&x<b.size&&y<b.size&&best[y][x],
      // ruta SVG (un cuadrado por módulo oscuro) con zona de silencio `q`
      path:(q)=>{q=q===undefined?4:q;let d='';for(let y=0;y<b.size;y++)for(let x=0;x<b.size;x++)if(best[y][x])d+='M'+(x+q)+' '+(y+q)+'h1v1h-1z';return d}};
  }
  return null; // no entra en versión 10
}
root.QR={make};
})(typeof window!=='undefined'?window:globalThis);
