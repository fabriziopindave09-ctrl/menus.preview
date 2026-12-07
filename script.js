/* Menú digital con QR · lógica de la preview
   Técnicas: temas con variables CSS y atributos data-*, ES/EN con diccionario, moneda ARS/USD,
   configuración compartible por link, QR generado en el navegador (qr.js) y PDF con pdf-lib
   (pdf.js se carga solo al descargar). Todo queda en el navegador. */
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const PUB=document.documentElement.classList.contains('pub');
const PUB_CUSTOM=true; // true: en el menú público visto desde un celular aparece el botón "Personalizar" (panel). false: se oculta.
const RATE=1300; // cotización de ejemplo ARS por USD
const KEYS=['p','c','t','b','l','r','d','n','g','k','u','i','s','e'];
const EMO_BGS=['emoji','emojirain'];
const EDEF={cafe:[0,1,2],bar:[16,19,20]};
const cleanE=v=>String(v||'').split('.').filter(x=>/^\d+$/.test(x)).map(Number).filter((n,i,ar)=>n<EMOJIS.length&&ar.indexOf(n)===i).slice(0,3).join('.');
function emoList(){const a=cleanE(S.e).split('.').filter(x=>x!=='').map(Number);return a.length?a:(EDEF[PRESETS[S.p].id]||[0,1,2])}

// ---------- textos de la interfaz
const I18N={es:{
  brand:'Menú digital con QR',h1:'Tu menú, a un código QR de distancia',
  intro:'Probá cómo se vería la carta de tu cafetería o bar: cambiá el color, la tipografía y el fondo, y mirá el resultado en vivo. Después descargá el QR y el cartel para imprimir.',
  s_local:'Tu local',s_local_h:'Se ve en vivo en el menú. Si lo dejás vacío, se usa el del ejemplo.',f_name:'Nombre',f_tag:'Eslogan',f_city:'Ciudad',
  s_ex:'Ejemplo por rubro',s_ex_h:'Al elegir un rubro se carga un estilo sugerido. Después lo cambiás a gusto.',
  s_color:'Color',s_font:'Tipografía',s_bg:'Fondo',s_bg_h:'El ★ marca los fondos animados.',s_emo:'Emojis de fondo',s_emo_h:'Elegí hasta 3: van de la cafetería al bar.',s_sh:'Sombra del texto',sh0:'Sin sombra',sh1:'Suave',sh2:'Marcada',sh3:'Neón',s_lay:'Diseño de la carta',s_r:'Bordes',
  b_rand:'Sorprendeme',b_reset:'Empezar de nuevo',fab:'Personalizar',fab_done:'Listo',
  q_h:'Código QR de tu menú',q_p:'Al escanearlo, el celular abre este mismo menú con tus colores y tu tipografía.',q_url:'Dirección donde publicarás el menú',
  q_poster:'Cartel A4 con QR (PDF)',q_cards:'Tarjetas de mesa',q_menu:'Carta imprimible',q_open:'Ver menú público',q_copy:'Copiar link',
  q_note:'El QR apunta a la dirección de arriba. Publicá esta carpeta en GitHub Pages y pegá acá tu dirección real antes de imprimir.',
  foot:'Fotos de ejemplo: Pexels (uso libre). Las imágenes son ilustrativas. El menú se arma en tu navegador; solo el formulario de pedido envía tus datos (a través de Web3Forms).',
  ft_rights:'© 2026 Fabrizio Pindave, alias @rebelkidfbrii. Todos los derechos reservados.',
  fo_priv:'Usamos tus datos solo para responderte y coordinar el pedido. El formulario lo procesa Web3Forms. Para consultar o borrar tus datos escribinos a fabriziopindave09@gmail.com.',
  m_l:'Claro',m_d:'Oscuro',lay0:'Lista con foto',lay1:'Cuadrícula',lay2:'Carta clásica',r0:'Suaves',r1:'Rectos',
  all:'Todo',search:'Buscar en el menú...',none:'No encontramos nada con esa búsqueda.',
  wifi:'WiFi',ig:'Instagram',maps:'Cómo llegar',wifi_ok:'Clave de WiFi copiada',ig_ok:'Usuario copiado',
  note:'Las fotos son ilustrativas.',rate:'Cotización de ejemplo: US$ 1 = $ ',
  qr_len:n=>`${n} caracteres en el QR`,qr_cut:'El nombre y el eslogan no entran en el QR: se usarán los del ejemplo.',qr_big:'La dirección es demasiado larga para el QR. Acortala.',
  link_ok:'Link copiado',gen:'Generando...',pdf_ok:'PDF listo',pdf_ko:'No se pudo generar el PDF',surprise:'Combinación nueva',reset:'Volvimos al inicio',
  close:'Cerrar',png_ok:'QR descargado',
  poster_t:'Escaneá y mirá el menú',poster_s:'Apuntá la cámara de tu celular al código',cards_s:'Escaneá el menú',menu_t:'Carta',
  curname:{ARS:'pesos',USD:'dólares'},
  cta:`Pedí tu menú`,sa_h:`Cómo conseguir tu menú`,st1_t:`Nos contás de tu local`,st1_p:`Completás el formulario con tus datos y un link a tu carta actual o a tu Instagram.`,st2_t:`Armamos tu menú`,st2_p:`Cargamos tus platos, precios y fotos con los colores y la tipografía que elegiste acá.`,st3_t:`Recibís el QR y los carteles`,st3_p:`Te entregamos el link del menú, el QR y los PDF listos para imprimir.`,pl_mo:`/mes`,pl2_old:`$ 150.000`,pl2_off:`20% de descuento en tu primera compra`,pl1_d:`Hosting y mantenimiento incluidos`,pl1_e:`1 actualización por mes`,pl2_e:`Hosting y mantenimiento incluidos`,pl_h:`Planes`,pl1_n:`Básico`,pl1_pr:`$ 80.000`,pl1_a:`Menú digital con tu diseño`,pl1_b:`QR en PNG y SVG`,pl1_c:`Hasta 30 platos`,pl2_n:`Completo`,pl2_pr:`$ 120.000`,pl2_a:`Todo lo del plan Básico`,pl2_b:`Cartel A4 y tarjetas de mesa en PDF`,pl2_c:`Platos ilimitados`,pl2_d:`Actualizaciones mensuales (hasta 4 por mes)`,pl_note:`Precios en pesos argentinos, por mes. Incluyen hosting, mantenimiento y actualización mensual de tu carta. El 20% de descuento es solo en tu primera compra; después el plan Completo vale $ 150.000 por mes.`,fo_h:`Pedí tu menú`,fo_p:`Contanos de tu local y te respondemos por WhatsApp o mail.`,fo_local:`Nombre del local`,fo_rubro:`Rubro`,r_cafe:`Cafetería`,r_bar:`Bar`,r_resto:`Restaurante`,r_otro:`Otro`,fo_name:`Tu nombre`,fo_wa:`WhatsApp`,fo_mail:`Email (opcional)`,fo_city:`Ciudad`,fo_link:`Link a tu carta o Instagram`,fo_plan:`Plan`,fo_plan1:`Básico`,fo_plan2:`Completo`,fo_plan3:`Todavía no sé`,fo_msg:`Mensaje (opcional)`,fo_send:`Enviar solicitud`,fo_sending:`Enviando...`,fo_ok:`¡Listo! Recibimos tu solicitud y te contactamos pronto.`,fo_ko:`No se pudo enviar. Probá de nuevo o escribinos por WhatsApp.`,wa_btn:`Escribinos por WhatsApp`
},en:{
  brand:'Digital menu with QR',h1:'Your menu, one QR code away',
  intro:'Try how your café or bar menu would look: change the color, typeface and background, and see the result live. Then download the QR and the poster to print.',
  s_local:'Your venue',s_local_h:'Shown live in the menu. Leave it empty to use the sample one.',f_name:'Name',f_tag:'Tagline',f_city:'City',
  s_ex:'Sample by type',s_ex_h:'Picking a type loads a suggested style. Then change it however you like.',
  s_color:'Color',s_font:'Typography',s_bg:'Background',s_bg_h:'The ★ marks the animated backgrounds.',s_emo:'Background emojis',s_emo_h:'Pick up to 3: from the café to the bar.',s_sh:'Text shadow',sh0:'None',sh1:'Soft',sh2:'Bold',sh3:'Neon',s_lay:'Menu layout',s_r:'Corners',
  b_rand:'Surprise me',b_reset:'Start over',fab:'Customize',fab_done:'Done',
  q_h:'Your menu QR code',q_p:'When scanned, the phone opens this same menu with your colors and typeface.',q_url:'Address where you will publish the menu',
  q_poster:'A4 poster with QR (PDF)',q_cards:'Table cards',q_menu:'Printable menu',q_open:'View public menu',q_copy:'Copy link',
  q_note:'The QR points to the address above. Publish this folder on GitHub Pages and paste your real address here before printing.',
  foot:'Sample photos: Pexels (free to use). Images are illustrative. The menu is built in your browser; only the order form sends your data (through Web3Forms).',
  ft_rights:'© 2026 Fabrizio Pindave, alias @rebelkidfbrii. All rights reserved.',
  fo_priv:'We use your data only to reply and arrange the order. The form is processed by Web3Forms. To access or delete your data, write to fabriziopindave09@gmail.com.',
  m_l:'Light',m_d:'Dark',lay0:'List with photos',lay1:'Grid',lay2:'Classic menu',r0:'Soft',r1:'Square',
  all:'All',search:'Search the menu...',none:'Nothing matches that search.',
  wifi:'WiFi',ig:'Instagram',maps:'Directions',wifi_ok:'WiFi password copied',ig_ok:'Handle copied',
  note:'Photos are illustrative.',rate:'Sample rate: US$ 1 = $ ',
  qr_len:n=>`${n} characters in the QR`,qr_cut:'The name and tagline do not fit in the QR: the sample ones will be used.',qr_big:'The address is too long for the QR. Shorten it.',
  link_ok:'Link copied',gen:'Generating...',pdf_ok:'PDF ready',pdf_ko:'Could not generate the PDF',surprise:'New combination',reset:'Back to the start',
  close:'Close',png_ok:'QR downloaded',
  poster_t:'Scan to see the menu',poster_s:'Point your phone camera at the code',cards_s:'Scan the menu',menu_t:'Menu',
  curname:{ARS:'pesos',USD:'dollars'},
  cta:`Get your menu`,sa_h:`How to get your menu`,st1_t:`Tell us about your venue`,st1_p:`Fill in the form with your details and a link to your current menu or Instagram.`,st2_t:`We build your menu`,st2_p:`We add your dishes, prices and photos using the colors and typeface you picked here.`,st3_t:`You get the QR and posters`,st3_p:`We deliver the menu link, the QR and print-ready PDFs.`,pl_mo:`/month`,pl2_old:`$ 150,000`,pl2_off:`20% off your first purchase`,pl1_d:`Hosting and maintenance included`,pl1_e:`1 update per month`,pl2_e:`Hosting and maintenance included`,pl_h:`Plans`,pl1_n:`Basic`,pl1_pr:`$ 80.000`,pl1_a:`Digital menu with your design`,pl1_b:`QR as PNG and SVG`,pl1_c:`Up to 30 dishes`,pl2_n:`Complete`,pl2_pr:`$ 120.000`,pl2_a:`Everything in Basic`,pl2_b:`A4 poster and table cards as PDF`,pl2_c:`Unlimited dishes`,pl2_d:`Monthly updates (up to 4 per month)`,pl_note:`Prices in Argentine pesos, per month. They include hosting, maintenance and a monthly update of your menu. The 20% discount applies to your first purchase only; after that the Complete plan is $ 150,000 per month.`,fo_h:`Get your menu`,fo_p:`Tell us about your venue and we will reply by WhatsApp or email.`,fo_local:`Venue name`,fo_rubro:`Type`,r_cafe:`Café`,r_bar:`Bar`,r_resto:`Restaurant`,r_otro:`Other`,fo_name:`Your name`,fo_wa:`WhatsApp`,fo_mail:`Email (optional)`,fo_city:`City`,fo_link:`Link to your menu or Instagram`,fo_plan:`Plan`,fo_plan1:`Basic`,fo_plan2:`Complete`,fo_plan3:`Not sure yet`,fo_msg:`Message (optional)`,fo_send:`Send request`,fo_sending:`Sending...`,fo_ok:`Done! We received your request and will contact you soon.`,fo_ko:`Could not send. Try again or message us on WhatsApp.`,wa_btn:`Message us on WhatsApp`
}};

// ---------- estado
const look=p=>({c:p.look.c,t:p.look.t,b:p.look.b,d:p.look.d,l:p.look.l});
const DEF=()=>({p:0,...look(PRESETS[0]),r:0,n:'',g:'',k:'',u:'ARS',i:(navigator.language||'es').startsWith('en')?'en':'es',s:0,e:''});
let S=DEF(),Q='',FLT='';
const T=k=>I18N[S.i][k],L=(a,b)=>S.i==='en'?b:a;
const clamp=(v,max,d)=>{v=parseInt(v,10);return isNaN(v)||v<0||v>max?d:v};
function readURL(){
  const u=new URLSearchParams(location.search);if(![...u.keys()].some(k=>KEYS.includes(k)))return null;
  const D=DEF(),o={};
  o.p=clamp(u.get('p'),PRESETS.length-1,D.p);o.c=clamp(u.get('c'),THEMES.length-1,D.c);o.t=clamp(u.get('t'),FONTS.length-1,D.t);
  o.b=clamp(u.get('b'),BGS.length-1,D.b);o.l=clamp(u.get('l'),2,D.l);o.r=clamp(u.get('r'),1,0);o.s=clamp(u.get('s'),3,0);o.e=cleanE(u.get('e'));
  o.d=u.get('d')==='d'?'d':'l';o.u=u.get('u')==='USD'?'USD':'ARS';o.i=u.get('i')==='en'?'en':(u.get('i')==='es'?'es':D.i);
  o.n=(u.get('n')||'').slice(0,32);o.g=(u.get('g')||'').slice(0,60);o.k=(u.get('k')||'').slice(0,40);
  return o;
}
function load(){
  const fromUrl=readURL();if(fromUrl){S=fromUrl;return true}
  if(!PUB)try{const j=JSON.parse(localStorage.getItem('mq-state')||'null');if(j&&typeof j==='object'){const D=DEF();S={...D,...j};S.p=clamp(S.p,PRESETS.length-1,0);S.c=clamp(S.c,THEMES.length-1,0);S.t=clamp(S.t,FONTS.length-1,0);S.b=clamp(S.b,BGS.length-1,0);S.l=clamp(S.l,2,0);S.r=clamp(S.r,1,0);S.s=clamp(S.s,3,0);S.e=cleanE(S.e);return true}}catch(e){}
  return false;
}
function save(){if(PUB)return;try{localStorage.setItem('mq-state',JSON.stringify(S))}catch(e){}}

// ---------- utilidades
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const initials=n=>(n.trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('')||'M').toUpperCase();
const slug=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'menu';
function money(ars){
  if(S.u==='USD'){const u=Math.round(ars/RATE*2)/2;return('US$ '+u.toLocaleString(S.i==='en'?'en-US':'es-AR',{minimumFractionDigits:2,maximumFractionDigits:2})).replace(/[  ]/g,' ')}
  return('$ '+ars.toLocaleString('es-AR',{maximumFractionDigits:0})).replace(/[  ]/g,' ');
}
let tt;
function toast(msg,ic){const t=$('#toast');$('#tm').textContent=msg;$('#ti').className='fas '+(ic||'fa-check');t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2800)}
function copy(text,msg){
  const done=()=>toast(msg,'fa-copy');
  if(navigator.clipboard)navigator.clipboard.writeText(text).then(done,done);
  else{const i=document.createElement('input');i.value=text;document.body.appendChild(i);i.select();document.execCommand('copy');i.remove();done()}
}
const _ld={};
function loadJs(src){return _ld[src]||(_ld[src]=new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete _ld[src];ko(new Error('No se pudo cargar '+src))};document.head.appendChild(s)}))}

// ---------- color (mismas ideas que el generador de PDF del portafolio: contraste mínimo garantizado)
const hex2=h=>{h=h.replace('#','');const n=parseInt(h,16);return[(n>>16)&255,(n>>8)&255,n&255]};
const rgb2=c=>'#'+c.map(v=>Math.max(0,Math.min(255,v)).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const lum=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
const ratio=(a,b)=>{const x=lum(a),y=lum(b),hi=Math.max(x,y),lo=Math.min(x,y);return(hi+.05)/(lo+.05)};
function fit(c,bg,to,min){let t=0,o=c;while(ratio(o,bg)<min&&t<1){t+=.04;o=mix(c,to,t)}return o}
const WHITE=[255,255,255],BLACK=[0,0,0];
function palette(){
  const st=hex2(THEMES[S.c].hex),dark=S.d==='d',base=dark?[20,17,16]:[251,247,241];
  return{st,on:ratio(st,WHITE)>=4.0||ratio(st,WHITE)>=ratio(st,BLACK)?WHITE:[17,17,17],stx:fit(st,base,dark?WHITE:BLACK,4.5),ink:fit(st,WHITE,BLACK,7),dark};
}
function applyTheme(){
  const r=document.documentElement,pl=palette(),F=FONTS[S.t];
  r.dataset.mode=S.d==='d'?'dark':'light';
  r.style.setProperty('--st',rgb2(pl.st));r.style.setProperty('--on',rgb2(pl.on));r.style.setProperty('--stx',rgb2(pl.stx));r.style.setProperty('--ink',rgb2(pl.ink));
  r.style.setProperty('--hf',F.h);r.style.setProperty('--bf',F.b);
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=S.d==='d'?'#141110':'#fbf7f1';
}

// ---------- panel
function buildPanel(){
  $('#presets').innerHTML=PRESETS.map((p,i)=>`<button class="opt" data-p="${i}"></button>`).join('');
  $('#swatches').innerHTML=THEMES.map((t,i)=>`<button data-c="${i}" style="--c:${t.hex}"></button>`).join('');
  $('#modes').innerHTML='<button class="opt" data-d="l"></button><button class="opt" data-d="d"></button>';
  $('#fonts').innerHTML=FONTS.map((f,i)=>`<button data-t="${i}"><b style="font-family:${f.h}">Aa</b><small></small></button>`).join('');
  $('#bgs').innerHTML=BGS.map((b,i)=>`<button data-b="${i}"><i data-bg="${b.id}"></i>${b.an?'<b class="an" title="Animado">★</b>':''}<span></span></button>`).join('');
  $('#lays').innerHTML=[0,1,2].map(i=>`<button class="opt" data-l="${i}"></button>`).join('');
  $('#radii').innerHTML=[0,1].map(i=>`<button class="opt" data-r="${i}"></button>`).join('');
  $('#shadows').innerHTML=[0,1,2,3].map(i=>`<button class="opt" data-s="${i}"></button>`).join('');
  $('#emos').innerHTML=EMOJIS.map((e,i)=>`<button data-e="${i}" aria-label="${e}">${e}</button>`).join('');
}
function syncPanel(){
  const on=(sel,attr,val)=>$$(sel).forEach(b=>b.classList.toggle('on',String(b.dataset[attr])===String(val)));
  on('#presets button','p',S.p);on('#swatches button','c',S.c);on('#modes button','d',S.d);on('#fonts button','t',S.t);
  on('#bgs button','b',S.b);on('#lays button','l',S.l);on('#radii button','r',S.r);
  on('#shadows button','s',S.s);
  $('#emojiBox').hidden=!EMO_BGS.includes(BGS[S.b].id);
  {const el=emoList();$$('#emos button').forEach(b=>b.classList.toggle('on',el.includes(+b.dataset.e)))}
  $$('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===S.i));
  $$('[data-cur]').forEach(b=>b.classList.toggle('on',b.dataset.cur===S.u));
  const P=PRESETS[S.p];
  $$('#presets button').forEach((b,i)=>b.textContent=L(PRESETS[i].es,PRESETS[i].en));
  $$('#swatches button').forEach((b,i)=>{b.title=L(THEMES[i].es,THEMES[i].en);b.setAttribute('aria-label',b.title)});
  $$('#modes button').forEach(b=>b.textContent=T('m_'+b.dataset.d));
  $$('#fonts button small').forEach((s,i)=>s.textContent=L(FONTS[i].es,FONTS[i].en));
  $$('#bgs button span').forEach((s,i)=>s.textContent=L(BGS[i].es,BGS[i].en));
  $$('#lays button').forEach(b=>b.textContent=T('lay'+b.dataset.l));
  $$('#radii button').forEach(b=>b.textContent=T('r'+b.dataset.r));
  $$('#shadows button').forEach(b=>b.textContent=T('sh'+b.dataset.s));
  const set=(id,v,ph)=>{const e=$(id);if(document.activeElement!==e)e.value=v;e.placeholder=ph};
  set('#inName',S.n,P.name);set('#inTag',S.g,L(P.tag.es,P.tag.en));set('#inCity',S.k,P.city);
}
function updateI18N(){
  document.documentElement.lang=S.i;
  $$('[data-i]').forEach(e=>{const v=I18N[S.i][e.dataset.i];if(typeof v==='string')e.textContent=v});
  document.title=(S.n.trim()||PRESETS[S.p].name)+' | '+(PUB?T('menu_t')||'Menú':T('brand'));
}

// ---------- menú
const isWin=()=>PUB; // solo el menú público scrollea con la página; la preview (también en celular) scrollea dentro del teléfono
const tagHtml=tg=>(tg||'').split(' ').filter(Boolean).map(t=>`<span class="tg ${t}">${esc(L(TAGS[t].es,TAGS[t].en))}</span>`).join('');
const img=(id,w)=>`<img src="${PX(id,w)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.classList.add('bad')">`;
function info(){const P=PRESETS[S.p];return{P,name:S.n.trim()||P.name,tag:S.g.trim()||L(P.tag.es,P.tag.en),city:S.k.trim()||P.city}}
function renderMenu(){
  const{P,name,tag,city}=info(),menu=$('#menu'),sc=$('#screen'),keep=sc.scrollTop;
  menu.dataset.bg=BGS[S.b].id;menu.dataset.lay=S.l;menu.dataset.r=S.r;menu.dataset.sh=S.s;
  const promo=P.promo;
  menu.innerHTML=`
  <header class="cover" style="background-image:url('${PX(P.hero,1200)}')">
    <div class="cvtools">
      <div class="seg sm"><button data-lang="es">ES</button><button data-lang="en">EN</button></div>
      <div class="seg sm"><button data-cur="ARS">ARS</button><button data-cur="USD">USD</button></div>
    </div>
    <div class="mono">${esc(initials(name))}</div>
    <h1>${esc(name)}</h1><p>${esc(tag)}</p>
    <div class="chips"><span class="chip"><i class="fas fa-location-dot"></i>${esc(city)}</span><span class="chip"><i class="far fa-clock"></i>${esc(L(P.hours.es,P.hours.en))}</span></div>
  </header>
  <div class="infobar">
    <button class="ib" data-copy="${esc(P.wifi)}" data-msg="wifi_ok"><i class="fas fa-wifi"></i>${T('wifi')}</button>
    <button class="ib" data-copy="${esc(P.ig)}" data-msg="ig_ok"><i class="fab fa-instagram"></i>${esc(P.ig)}</button>
    <a class="ib" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name+' '+city)}"><i class="fas fa-route"></i>${T('maps')}</a>
  </div>
  <div class="promo"><div><b>${esc(L(promo.t.es,promo.t.en))}</b><small>${esc(L(promo.d.es,promo.d.en))}</small></div><em>${promo.x||money(promo.p)}</em></div>
  <div class="tools">
    <label class="search"><i class="fas fa-magnifying-glass"></i><span class="sr">${T('search')}</span><input id="q" type="search" value="${esc(Q)}" placeholder="${esc(T('search'))}" autocomplete="off"></label>
    <div class="flt">${[['',T('all')],['pop',L(TAGS.pop.es,TAGS.pop.en)],['v',L(TAGS.v.es,TAGS.v.en)],['gf',L(TAGS.gf.es,TAGS.gf.en)]].map(([k,t])=>`<button data-f="${k}" class="${FLT===k?'on':''}">${esc(t)}</button>`).join('')}</div>
  </div>
  <nav class="tabs" id="tabs">${P.cats.map(c=>`<button data-tab="${c.id}">${esc(L(c.es,c.en))}</button>`).join('')}</nav>
  <div id="secs"></div>
  <footer class="foot"><b>${esc(name)}</b>${T('note')}${S.u==='USD'?'<br>'+T('rate')+RATE.toLocaleString('es-AR'):''}</footer>`;
  renderSecs();syncPanel();window.fxSync&&fxSync();
  sc.scrollTop=keep;
}
function renderSecs(){
  const{P}=info(),q=Q.trim().toLowerCase();let total=0;
  const html=P.cats.map((c,ci)=>{
    const items=c.items.map((it,ii)=>({it,ii})).filter(({it})=>(!FLT||it.tg.split(' ').includes(FLT))&&(!q||(L(it.n[0],it.n[1])+' '+L(it.d[0],it.d[1])).toLowerCase().includes(q)));
    $(`[data-tab="${c.id}"]`).hidden=!items.length;
    if(!items.length)return'';total+=items.length;
    return`<section class="sec" id="sec-${c.id}" data-sec="${c.id}"><h2>${esc(L(c.es,c.en))}</h2><div class="items">${items.map(({it,ii})=>{
      const nm=L(it.n[0],it.n[1]),ds=L(it.d[0],it.d[1]);
      return`<button class="it" data-ci="${ci}" data-ii="${ii}"><div class="ph" data-ini="${esc(nm[0])}">${img(it.img,500)}</div><div class="tx"><h3>${esc(nm)}</h3><p>${esc(ds)}</p><div class="tgs">${tagHtml(it.tg)}</div><div class="pr"><b>${money(it.p)}</b>${tagHtml(it.tg)}</div></div></button>`}).join('')}</div></section>`;
  }).join('');
  $('#secs').innerHTML=html||`<div class="empty">${T('none')}</div>`;
  $$('.flt button').forEach(b=>b.classList.toggle('on',b.dataset.f===FLT));
  trackTabs();
}
function openItem(ci,ii){
  const it=PRESETS[S.p].cats[ci].items[ii],nm=L(it.n[0],it.n[1]),d=$('#dlg');
  d.innerHTML=`<button class="x" aria-label="${T('close')}"><i class="fas fa-xmark"></i></button><div class="ph" data-ini="${esc(nm[0])}">${img(it.img,1000)}</div><div class="bd"><h3>${esc(nm)}</h3><p>${esc(L(it.d[0],it.d[1]))}</p><div class="pr"><b>${money(it.p)}</b>${tagHtml(it.tg)}</div></div>`;
  d.showModal();
}
// pestañas: ir a la sección y marcar la activa mientras se desplaza
const SAT=()=>isWin()?0:59; // zona de la isla dinámica en la preview de escritorio
const offIn=(el,root)=>{let y=0;while(el&&el!==root){y+=el.offsetTop;el=el.offsetParent}return y};
function tabsOffset(){return(PUB?0:(matchMedia('(max-width:900px)').matches?54:0))+($('#tabs')?$('#tabs').offsetHeight:0)}
function goTab(id){
  const sec=$('#sec-'+id);if(!sec)return;
  if(isWin())scrollTo({top:sec.getBoundingClientRect().top+scrollY-tabsOffset()-2,behavior:'smooth'});
  else{const sc=$('#screen');sc.scrollTo({top:offIn(sec,sc)-$('#tabs').offsetHeight-SAT()-2,behavior:'smooth'})}
}
let raf=0;
function trackTabs(){
  cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
    const sb=$('#sbar'),cv=$('.cover');
    if(sb&&cv&&!isWin())sb.classList.toggle('solid',$('#screen').scrollTop>cv.offsetHeight-80);
    const secs=$$('.sec');if(!secs.length)return;
    let cur=secs[0];
    if(isWin()){const top=tabsOffset()+14;secs.forEach(s=>{if(s.getBoundingClientRect().top<=top)cur=s})}
    else{const sc=$('#screen'),top=sc.scrollTop+$('#tabs').offsetHeight+SAT()+14;secs.forEach(s=>{if(offIn(s,sc)<=top)cur=s})}
    const tabs=$('#tabs');
    $$('.tabs button').forEach(b=>{const on=b.dataset.tab===cur.dataset.sec;if(on&&!b.classList.contains('on'))tabs.scrollTo({left:b.offsetLeft-tabs.clientWidth/2+b.clientWidth/2,behavior:'smooth'});b.classList.toggle('on',on)});
  });
}

// ---------- QR
const placeholderBase='https://tu-usuario.github.io/menu-digital/';
function defaultBase(){return/^https?:$/.test(location.protocol)&&!/^(localhost|127\.|0\.0\.0\.0)/.test(location.hostname)?location.origin+location.pathname.replace(/index\.html$/,''):placeholderBase}
const cleanBase=u=>(u||'').trim().split('#')[0].split('?')[0];
function query(withText){
  const q=['menu=1','p='+S.p,'c='+S.c,'t='+S.t,'b='+S.b,'l='+S.l,'r='+S.r,'d='+S.d,'u='+S.u,'i='+S.i];
  if(S.s)q.push('s='+S.s);
  if(EMO_BGS.includes(BGS[S.b].id)&&S.e)q.push('e='+S.e);
  if(withText)[['n',S.n.trim()],['g',S.g.trim()],['k',S.k.trim()]].forEach(([k,v])=>{if(v)q.push(k+'='+encodeURIComponent(v))});
  return q.join('&');
}
let QRD=null;
function renderQR(){
  if(PUB)return;
  const base=cleanBase($('#inUrl').value)||defaultBase();let cut=false,txt=base+'?'+query(true),qr=QR.make(txt);
  if(!qr){txt=base+'?'+query(false);qr=QR.make(txt);cut=!!qr}
  const info_=$('#qrinfo');
  if(!qr){QRD=null;$('#qrsvg').innerHTML='';info_.className='tl bad';info_.textContent=T('qr_big');return}
  const pl=palette(),ink=rgb2(pl.ink),W=qr.size+8;
  $('#qrsvg').innerHTML=`<svg viewBox="0 0 ${W} ${W}" shape-rendering="crispEdges" role="img" aria-label="QR"><rect width="${W}" height="${W}" fill="#fff"/><path d="${qr.path(4)}" fill="${ink}"/></svg>`;
  $('#qrcap').textContent=info().name;
  info_.className='tl'+(cut?' bad':'');info_.textContent=cut?T('qr_cut'):T('qr_len')(txt.length);
  QRD={qr,ink,pl,txt,base};
}
function publicURL(){const b=location.href.split('#')[0].split('?')[0];return b+'?'+query(true)}
function qrCanvas(scale){
  const{qr,ink}=QRD,n=(qr.size+8)*scale,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');
  g.fillStyle='#fff';g.fillRect(0,0,n,n);g.fillStyle=ink;
  for(let y=0;y<qr.size;y++)for(let x=0;x<qr.size;x++)if(qr.get(x,y))g.fillRect((x+4)*scale,(y+4)*scale,scale,scale);
  return c;
}
function saveBlob(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}

// ---------- PDF (se cargan solo al descargar)
function pdfData(){
  const{P,name,tag,city}=info(),pl=palette(),F=FONTS[S.t];
  return{lang:S.i,name,tag,city,hours:L(P.hours.es,P.hours.en),serif:!!F.serif,
    st:pl.st,on:pl.on,ink:pl.ink,dark:pl.dark,url:QRD.base,qr:{size:QRD.qr.size,mods:(()=>{const a=[];for(let y=0;y<QRD.qr.size;y++)for(let x=0;x<QRD.qr.size;x++)if(QRD.qr.get(x,y))a.push([x,y]);return a})()},
    t:{poster:T('poster_t'),posterSub:T('poster_s'),cards:T('cards_s'),menu:T('menu_t'),note:T('note'),rate:S.u==='USD'?T('rate')+RATE.toLocaleString('es-AR'):''},
    cats:P.cats.map(c=>({title:L(c.es,c.en),items:c.items.map(it=>({name:L(it.n[0],it.n[1]),desc:L(it.d[0],it.d[1]),price:money(it.p),tags:it.tg.split(' ').filter(Boolean).map(t=>L(TAGS[t].es,TAGS[t].en))}))}))};
}
let busy=false;
async function pdf(kind,btn){
  if(busy||!QRD)return;busy=true;
  const bs=$$('.qrcard .btn'),lab=btn.querySelector('span'),orig=lab.textContent;bs.forEach(b=>b.disabled=true);lab.textContent=T('gen');
  try{
    if(!window.PDFLib)await loadJs('pdf-lib.min.js?v=1');
    if(!window.MQPdf)await loadJs('pdf.js?v=1');
    const r=await window.MQPdf[kind](pdfData());
    saveBlob(new Blob([r.bytes],{type:'application/pdf'}),`${r.name}-${slug(info().name)}.pdf`);toast(T('pdf_ok'),'fa-file-pdf');
  }catch(e){console.error(e);toast(T('pdf_ko'),'fa-triangle-exclamation')}
  bs.forEach(b=>b.disabled=false);lab.textContent=orig;busy=false;
}

// ---------- orquestación
function apply(){applyTheme();updateI18N();renderMenu();renderQR();save()}
function patch(o){Object.assign(S,o);apply()}
document.addEventListener('click',e=>{
  const t=e.target,c=s=>t.closest(s);let b;
  if(b=c('[data-lang]'))return patch({i:b.dataset.lang});
  if(b=c('[data-cur]'))return patch({u:b.dataset.cur});
  if(b=c('#presets [data-p]')){Q='';FLT='';const p=+b.dataset.p;return patch({p,...look(PRESETS[p])})}
  if(b=c('#swatches [data-c]'))return patch({c:+b.dataset.c});
  if(b=c('#modes [data-d]'))return patch({d:b.dataset.d});
  if(b=c('#fonts [data-t]'))return patch({t:+b.dataset.t});
  if(b=c('#bgs [data-b]'))return patch({b:+b.dataset.b});
  if(b=c('#emos [data-e]')){const i=+b.dataset.e,l=emoList();let n=l.includes(i)?l.filter(x=>x!==i):[...l,i].slice(-3);if(!n.length)n=[i];return patch({e:n.join('.')})}
  if(b=c('#shadows [data-s]'))return patch({s:+b.dataset.s});
  if(b=c('#lays [data-l]'))return patch({l:+b.dataset.l});
  if(b=c('#radii [data-r]'))return patch({r:+b.dataset.r});
  if(b=c('.tabs [data-tab]'))return goTab(b.dataset.tab);
  if(b=c('.flt [data-f]')){FLT=b.dataset.f;return renderSecs()}
  if(b=c('.ib[data-copy]'))return copy(b.dataset.copy,T(b.dataset.msg));
  if(b=c('.it'))return openItem(+b.dataset.ci,+b.dataset.ii);
  if(c('#dlg .x')||t===$('#dlg'))return $('#dlg').close();
  if(c('#fab')){const o=$('#panel').classList.toggle('open');$('#fab').classList.toggle('open',o);$('#fab span').dataset.i=o?'fab_done':'fab';updateI18N();return}
  if(!c('#panel')&&$('#panel').classList.contains('open')&&!c('#fab')){$('#panel').classList.remove('open');$('#fab').classList.remove('open');$('#fab span').dataset.i='fab';updateI18N()}
});
document.addEventListener('input',e=>{
  const id=e.target.id;
  if(id==='q'){Q=e.target.value;renderSecs()}
  else if(id==='inName')patch({n:e.target.value});
  else if(id==='inTag')patch({g:e.target.value});
  else if(id==='inCity')patch({k:e.target.value});
  else if(id==='inUrl'){try{localStorage.setItem('mq-url',e.target.value)}catch(_){}renderQR()}
});
$('#screen').addEventListener('scroll',trackTabs,{passive:true});addEventListener('scroll',trackTabs,{passive:true});addEventListener('resize',trackTabs);
// la preview de escritorio es un iPhone 14 Pro de 393×852: se achica (zoom) si la ventana es baja
function fitPhone(){const z=Math.max(.5,Math.min(1,innerWidth<=900?(Math.min(innerWidth,screen.width||innerWidth)-24)/425:(innerHeight-84)/880));document.documentElement.style.setProperty('--pz',z.toFixed(3))}
fitPhone();addEventListener('resize',fitPhone);
$('#btnRand').onclick=()=>{
  const pick=(n,not)=>{let v;do{v=Math.floor(Math.random()*n)}while(v===not&&n>1);return v};
  patch({c:pick(THEMES.length,S.c),t:pick(FONTS.length,S.t),b:pick(BGS.length,S.b),l:pick(3,S.l),d:Math.random()<.4?'d':'l',r:Math.random()<.3?1:0});toast(T('surprise'),'fa-wand-magic-sparkles');
};
$('#btnReset').onclick=()=>{const keep={u:S.u,i:S.i};Q='';FLT='';S={...DEF(),...keep};apply();toast(T('reset'),'fa-rotate-left')};
$('#dPoster').onclick=e=>pdf('poster',e.currentTarget);
$('#dCards').onclick=e=>pdf('cards',e.currentTarget);
$('#dMenu').onclick=e=>pdf('menu',e.currentTarget);
$('#dPng').onclick=()=>{if(!QRD)return;qrCanvas(14).toBlob(b=>{saveBlob(b,'qr-menu-'+slug(info().name)+'.png');toast(T('png_ok'),'fa-image')})};
$('#dSvg').onclick=()=>{if(!QRD)return;const W=QRD.qr.size+8;saveBlob(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${W}" shape-rendering="crispEdges"><rect width="${W}" height="${W}" fill="#fff"/><path d="${QRD.qr.path(4)}" fill="${rgb2(QRD.pl.ink)}"/></svg>`],{type:'image/svg+xml'}),'qr-menu-'+slug(info().name)+'.svg');toast(T('png_ok'),'fa-vector-square')};
$('#bOpen').onclick=()=>window.open(publicURL(),'_blank','noopener');
$('#bCopy').onclick=()=>copy(QRD?QRD.txt:publicURL(),T('link_ok'));

// ---------- arranque
(function init(){
  load();
  if(PUB&&PUB_CUSTOM)document.documentElement.classList.add('pubc');
  buildPanel();
  if(!PUB){let u='';try{u=localStorage.getItem('mq-url')||''}catch(e){}$('#inUrl').value=u||defaultBase()}
  apply();
})();
