document.addEventListener('DOMContentLoaded',()=>{
 const key='purple-portfolio-language'; let lang='fr'; try{lang=localStorage.getItem(key)==='en'?'en':'fr';}catch(e){}
 const elements=[...document.querySelectorAll('[data-i18n-text]')];
 const entries=elements.map(el=>({el, pairs:JSON.parse(el.dataset.i18nText).map(([i,fr,en])=>({node:el.childNodes[i],fr,en}))}));
 function apply(l){lang=l; document.documentElement.lang=l;
 entries.forEach(({pairs})=>pairs.forEach(({node,fr,en})=>{if(node&&node.nodeType===3)node.nodeValue=l==='fr'?fr:en;}));
 ['alt','title','aria-label'].forEach(attr=>document.querySelectorAll('[data-i18n-'+attr+']').forEach(el=>{el.setAttribute(attr,JSON.parse(el.getAttribute('data-i18n-'+attr))[l==='fr'?0:1]);}));
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===l)));try{localStorage.setItem(key,l)}catch(e){}
 }
 document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>apply(b.dataset.lang)));apply(lang);
});