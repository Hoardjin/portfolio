(() => {
 const slots = [...document.querySelectorAll('.tm-grid [data-demo-step]')];
 const allowed = /\.(png|jpe?g|gif|mp4|webm)$/i;
 function render(parent,url,name,title) {
  if (!allowed.test(name)) return;
  const figure=document.createElement('figure');
  const video=/\.(mp4|webm)$/i.test(name);
  const media=document.createElement(video?'video':'img');
  if(video){media.controls=true;media.playsInline=true;media.preload='metadata';} else {media.alt=title;media.loading='lazy';}
  media.src=url; const caption=document.createElement('figcaption');caption.textContent=title;if(video){figure.append(media);}else{const link=document.createElement("a");link.href=url;link.target="_blank";link.rel="noopener noreferrer";link.title="Afficher en grand / View full size";link.append(media);figure.append(link);}figure.append(caption);parent.append(figure);
 }
 slots.forEach(slot=>{
  const published=slot.querySelector('.tm-published');
  for(const item of window.talentDemoMedia||[]){if(Number(item.step||1)===Number(slot.dataset.demoStep)) render(published,'assets/talent-demo/'+encodeURIComponent(item.file),item.file,item.title||item.file);}
 });
})();
