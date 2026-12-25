(()=>{
for(const menu of document.querySelectorAll('.lang12')){
 document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}})
}
for(const group of document.querySelectorAll('.story12')){
 const source=group.querySelector('details'), quote=source.querySelector('blockquote')
 group.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   group.querySelector('[aria-pressed=true]').setAttribute('aria-pressed','false')
   b.setAttribute('aria-pressed','true')
   group.querySelector('p').textContent=b.dataset.answer
   quote.textContent=b.dataset.source
   source.open=false
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)group.querySelector('p').animate([{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:240})
 })
 source.ontoggle=()=>{source.querySelector('summary').textContent=source.open?source.dataset.hide:source.dataset.show}
}
const copy=document.querySelector('#copy12')
if(copy)copy.onclick=async()=>{
 try{await navigator.clipboard.writeText(document.querySelector('#report12').textContent);copy.textContent='Copied. Paste into Notes.'}
 catch{copy.textContent='Select and copy the template above'}
}
const motion12=document.querySelector('.international .motion')
if(motion12){
 const label=()=>motion12.setAttribute('aria-label',motion12.textContent==='Ⅱ'?motion12.dataset.pause:motion12.dataset.play)
 new MutationObserver(label).observe(motion12,{childList:true});label()
}

})();
