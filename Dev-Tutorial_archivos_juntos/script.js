const menuToggle=document.getElementById('menuToggle');
const sidebar=document.getElementById('sidebar');
const navLinks=[...document.querySelectorAll('#mainNav a')];
menuToggle.addEventListener('click',()=>{const opened=sidebar.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(opened));menuToggle.textContent=opened?'×':'☰';});
navLinks.forEach(link=>link.addEventListener('click',()=>{sidebar.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰';}));
const backTop=document.getElementById('backTop');
const order=['inicio','modulo1','modulo2','modulo3','modulo4','modulo5','modulo6','modulo7','biblioteca','referencias'];
const main=document.querySelector('main');
const homeParts=[...document.querySelectorAll('main > section.hero, main > section.welcome, main > section.module-grid, main > section.learning-progress')];
const viewMap={inicio:homeParts};
order.slice(1).forEach(id=>{const el=document.getElementById(id);if(el)viewMap[id]=[el];});
const titles={};
navLinks.forEach(l=>{titles[l.getAttribute('href').slice(1)]=l.lastChild.textContent.trim();});
let visited=new Set();
try{visited=new Set(JSON.parse(localStorage.getItem('mdt_visited')||'[]'));}catch(e){}
function updateVisited(){
 const total=7,n=[...visited].filter(v=>/^modulo\d$/.test(v)).length;
 const pct=Math.round(n/total*100);
 document.getElementById('progressBar').style.width=pct+'%';
 document.getElementById('progressPercent').textContent=n+' de '+total;
}
order.slice(1).forEach((id,i)=>{
 const el=document.getElementById(id);if(!el)return;
 const idx=i+1,prev=order[idx-1],next=order[idx+1];
 const nav=document.createElement('nav');nav.className='pager';nav.setAttribute('aria-label','Navegación entre secciones');
 nav.innerHTML=
  '<a class="pager-btn" href="#'+prev+'"><small>← Anterior</small><b>'+titles[prev]+'</b></a>'+
  (next?'<a class="pager-btn next" href="#'+next+'"><small>Siguiente →</small><b>'+titles[next]+'</b></a>':'<a class="pager-btn next" href="#inicio"><small>Terminar</small><b>Volver al inicio</b></a>');
 el.appendChild(nav);
});
function show(id){
 if(!viewMap[id])id='inicio';
 Object.keys(viewMap).forEach(k=>viewMap[k].forEach(el=>el.classList.toggle('is-hidden',k!==id)));
 navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+id));
 document.title=(id==='inicio'?'':titles[id]+' · ')+'Mobile Dev Tutorial';
 if(/^modulo\d$/.test(id)){visited.add(id);try{localStorage.setItem('mdt_visited',JSON.stringify([...visited]));}catch(e){}}
 updateVisited();
 window.scrollTo(0,0);
 updateProgress();
}
function route(){show(location.hash.slice(1)||'inicio');}
function updateProgress(){
 const doc=document.documentElement;
 const max=doc.scrollHeight-window.innerHeight;
 const pct=max>0?Math.min(100,Math.round((window.scrollY/max)*100)):0;
 document.getElementById('readingProgress').style.width=pct+'%';
 backTop.classList.toggle('show',window.scrollY>500);
}
window.addEventListener('scroll',updateProgress,{passive:true});window.addEventListener('resize',updateProgress);
window.addEventListener('hashchange',route);
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
route();
const filterButtons=[...document.querySelectorAll('.filter')];
const libraryItems=[...document.querySelectorAll('.library-item')];
const searchInput=document.getElementById('videoSearch');
let activeFilter='all';
function filterLibrary(){
 const term=searchInput.value.trim().toLowerCase();
 libraryItems.forEach(item=>{
  const categoryMatch=activeFilter==='all'||item.dataset.category===activeFilter;
  const textMatch=(item.dataset.title+' '+item.innerText).toLowerCase().includes(term);
  item.classList.toggle('hidden',!(categoryMatch&&textMatch));
 });
}
filterButtons.forEach(btn=>btn.addEventListener('click',()=>{
 activeFilter=btn.dataset.filter;
 filterButtons.forEach(b=>b.classList.toggle('active',b===btn));
 filterLibrary();
}));
searchInput.addEventListener('input',filterLibrary);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){sidebar.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰';}});
