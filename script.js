(function(){
'use strict';
const dot=document.getElementById('cur-dot'),ring=document.getElementById('cur-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px'});
(function ar(){rx+=(mx-rx)*.1;ry+=(my-ry)*.1;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(ar)})();
document.querySelectorAll('a,button,.tb,.ba-item,.proto-row').forEach(el=>{el.addEventListener('mouseenter',()=>document.body.classList.add('hov'));el.addEventListener('mouseleave',()=>document.body.classList.remove('hov'))});

// Scan line on hover images
const scanLine=document.getElementById('scanLine');
document.querySelectorAll('.scan-trigger').forEach(el=>{
  el.addEventListener('mouseenter',()=>scanLine.classList.add('active'));
  el.addEventListener('mouseleave',()=>scanLine.classList.remove('active'));
});

// Navbar
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>60);
  const w=document.getElementById('waBtn');if(w)w.classList.toggle('show',window.scrollY>200);
},{passive:true});

// Burger
const burger=document.getElementById('burger'),mob=document.getElementById('mobMenu');let open=false;
if(burger){burger.addEventListener('click',()=>{open=!open;mob.classList.toggle('open',open);const s=burger.querySelectorAll('span');s[0].style.transform=open?'rotate(45deg) translate(4px,4px)':'';s[1].style.transform=open?'rotate(-45deg) translate(4px,-4px)':''});document.querySelectorAll('.mml').forEach(l=>l.addEventListener('click',()=>{open=false;mob.classList.remove('open');burger.querySelectorAll('span').forEach(s=>s.style.transform='')}))}

// Reveal
const obs=new IntersectionObserver((entries)=>{entries.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('in'),i%5*70);obs.unobserve(e.target)}})},{threshold:.07,rootMargin:'0px 0px -50px 0px'});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

// Protocolos
const PROTO={
  facial:[
    {num:'01',name:'Rejuvenecimiento Integral',desc:'Láser CO₂ + Radiofrecuencia + Vitaminas. Protocolo completo para piel opaca o con manchas.',tag:'8 sesiones'},
    {num:'02',name:'Lifting Sin Bisturí',desc:'HIFU + PRP + Mascarilla biocelulosa. Efecto lifting inmediato con resultados hasta 18 meses.',tag:'Sesión única'},
    {num:'03',name:'Acné & Cicatrices',desc:'Láser fraccionado + Peeling químico + LED azul. Reducción del 80% en cicatrices de acné.',tag:'6 sesiones'},
    {num:'04',name:'Fotorrejuvenecimiento',desc:'IPL + Vitamina C tópica + Protector solar mineral. Manchas, rojeces y poros en 4 sesiones.',tag:'4 sesiones'},
  ],
  corporal:[
    {num:'01',name:'Escultura Corporal',desc:'Criolipolisis + Radiofrecuencia + Mesoterapia. Reducción de medidas y firmeza de piel.',tag:'6 sesiones'},
    {num:'02',name:'Celulitis Avanzada',desc:'Carboxy + Liposhock + Drenaje linfático. Ataca la celulitis desde las 3 capas de la piel.',tag:'10 sesiones'},
    {num:'03',name:'Depilación Definitiva',desc:'Láser Diodo 808nm. Efectivo en todos los fototipos. Pierna completa en 30 min.',tag:'6-8 sesiones'},
  ],
  capilar:[
    {num:'01',name:'Alopecia & Caída',desc:'Láser de bajo nivel + PRP capilar + Mesoterapia. Estimulación del folículo piloso.',tag:'12 sesiones'},
    {num:'02',name:'Tratamiento Anticaspa',desc:'Láser LED + Sérums activos + Oxigenación del cuero cabelludo.',tag:'6 sesiones'},
  ],
  intimo:[
    {num:'01',name:'Rejuvenecimiento Íntimo',desc:'Láser CO₂ fraccionado vaginal. Tensión, lubricación y bienestar. En consultorio privado.',tag:'3 sesiones'},
    {num:'02',name:'Laser Genital Externo',desc:'Uniformidad de tono, manchas y firmeza. Procedimiento ambulatorio.',tag:'4 sesiones'},
  ]
};

function renderProto(cat){
  const list=document.getElementById('protoList');list.innerHTML='';
  (PROTO[cat]||[]).forEach(item=>{
    const d=document.createElement('div');d.className='proto-row reveal';
    d.innerHTML=`<span class="pr-num">${item.num}</span><div><div class="pr-name">${item.name}</div><div class="pr-desc">${item.desc}</div></div><span class="pr-tag">${item.tag}</span>`;
    list.appendChild(d);
    obs.observe(d);
  });
}
document.querySelectorAll('.ptab').forEach(t=>{t.addEventListener('click',()=>{document.querySelectorAll('.ptab').forEach(x=>x.classList.remove('active'));t.classList.add('active');renderProto(t.dataset.cat)})});
renderProto('facial');

// Labels focus
document.querySelectorAll('.fg input,.fg select').forEach(inp=>{
  const label=inp.closest('.fg')?.querySelector('label');
  inp.addEventListener('focus',()=>label&&label.classList.add('focused'));
  inp.addEventListener('blur',()=>label&&label.classList.remove('focused'));
});

// Form
const form=document.getElementById('agendaForm');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const b=form.querySelector('.btn-lila-full');const o=b.textContent;b.textContent='Diagnóstico confirmado ✓';b.style.background='#7af5a0';setTimeout(()=>{b.textContent=o;b.style.background='';form.reset()},3500)})}

// Smooth anchors
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-80,behavior:'smooth'})}})});
})();
