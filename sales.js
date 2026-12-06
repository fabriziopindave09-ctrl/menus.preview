/* Pedido de menú: envía el formulario a Web3Forms sin recargar la página.
   Poné tu número en WA (con código de país, sin + ni espacios, ej. 5492914000000) para mostrar el botón de WhatsApp. */
(function(){
  'use strict';
  const WA='5492914499050';
  const f=document.getElementById('reqForm');if(!f)return;
  const btn=document.getElementById('reqBtn'),msg=document.getElementById('reqMsg'),wa=document.getElementById('waBtn');
  const T=k=>I18N[S.i][k];
  if(WA){wa.href='https://wa.me/'+WA+'?text='+encodeURIComponent('Hola! Quiero mi menú digital con QR.');wa.hidden=false}
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    if(f.botcheck.checked)return;
    const label=btn.querySelector('span');
    btn.disabled=true;label.textContent=T('fo_sending');msg.className='rmsg';msg.textContent='';
    try{
      const r=await fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});
      const d=await r.json();
      if(!d.success)throw new Error(d.message||'error');
      f.reset();msg.className='rmsg ok';msg.textContent=T('fo_ok');
    }catch(err){msg.className='rmsg ko';msg.textContent=T('fo_ko')}
    btn.disabled=false;label.textContent=T('fo_send');
  });
})();
