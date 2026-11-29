// Vanilla JavaScript: navigation, current section, copyright.
document.addEventListener('DOMContentLoaded',()=>{const menu=document.querySelector('#menu'),links=document.querySelector('.links');menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');}));document.querySelector('#year').textContent=new Date().getFullYear();const filter=(button)=>{document.querySelectorAll('.filters button').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});const type=button.dataset.filter;document.querySelectorAll('.cards article').forEach(card=>{const show=type==='all'||card.dataset.type===type;if(window.jQuery){window.jQuery(card).stop(true,true);if(show)window.jQuery(card).fadeIn(180);else window.jQuery(card).hide();}else card.style.display=show?'':'none';});};document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>filter(b)));});

document.addEventListener('DOMContentLoaded',()=>{const toggle=document.querySelector('.drop-toggle'),menu=document.querySelector('.drop-menu');const setOpen=open=>{menu.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));};toggle.addEventListener('click',()=>setOpen(!menu.classList.contains('open')));menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));document.addEventListener('click',e=>{if(!e.target.closest('.dropdown'))setOpen(false);});document.addEventListener('keydown',e=>{if(e.key==='Escape'){setOpen(false);}});});
// Sliding detail explorer; direct About Me links remain usable.
document.addEventListener('DOMContentLoaded',()=>{
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('[data-explorer]').forEach(root=>{
  const buttons=[...root.querySelectorAll('.explorer-choice')],panels=[...root.querySelectorAll('.explorer-panel')];
  function select(id,scroll=false){const selected=panels.find(p=>p.id===id);if(!selected)return;root.classList.add('is-open');buttons.forEach(b=>b.setAttribute('aria-expanded',String(b.getAttribute('aria-controls')===id)));panels.forEach(p=>{p.hidden=p!==selected;p.classList.remove('is-entering');});void selected.offsetWidth;selected.classList.add('is-entering');if(scroll)selected.scrollIntoView({block:'nearest',behavior:reduced.matches?'auto':'smooth'});}
  buttons.forEach(b=>b.addEventListener('click',()=>select(b.getAttribute('aria-controls'))));
  function fromHash(){select(decodeURIComponent(location.hash.slice(1)),true);}
  window.addEventListener('hashchange',fromHash);fromHash();
  function motion(){root.querySelectorAll('[data-still]').forEach(img=>{if(!img.dataset.animated)img.dataset.animated=img.getAttribute('src');img.src=reduced.matches?img.dataset.still:img.dataset.animated;});}motion();reduced.addEventListener('change',motion);
 });
});
