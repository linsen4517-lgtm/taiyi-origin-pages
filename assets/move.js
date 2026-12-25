(()=>{
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),fine=matchMedia('(pointer:fine)');
const one=s=>document.querySelector(s);
let lenis,raf=0;
const clamp=x=>Math.max(0,Math.min(1,x));
const map=[];
function scene(selector,action){
 const el=one(selector);
 if(el)map.push([el,action]);
}
scene('.arrival',(e,t,r)=>{
 const k=clamp(-r.top/r.height);if(innerWidth>=1024)return;
 e.style.setProperty('--dive',k);
});
scene('.ribbon',(e,t)=>{
 const k=1-clamp(t*2.15);
 e.style.setProperty('--inset',k*8+'%');
 e.style.setProperty('--drift',(t-.5)*12+'%');
 e.style.setProperty('--lag',k*58+'px');
});
scene('.gallery',(e,t)=>e.style.setProperty('--focus',t));
scene('.devices005',(e,t)=>e.style.setProperty('--wrist',t-.5));
scene('.lab',(e,t)=>e.style.setProperty('--light',Math.round(246-227*Math.sin(Math.PI*t)**2)));
function scrub(){
 for(const [el,action] of map){
  const r=el.getBoundingClientRect();
  if(r.top>innerHeight||r.bottom<0)continue;
  action(el,clamp((innerHeight-r.top)/(innerHeight+r.height)),r);
 }
}
function update(){
 if(raf||reduced.matches||!map.length)return;
 raf=requestAnimationFrame(()=>{raf=0;scrub()});
}
// Adapted from Codrops ScrollBasedLayoutAnimations initSmoothScrolling.
// Native touch, browser history and keyboard remain independent of the wheel.
function configure(){
 lenis?.destroy();lenis=null;
 if(!reduced.matches&&fine.matches&&window.Lenis&&one('.home .arrival')){
  lenis=new Lenis({lerp:.19,smoothWheel:true,autoRaf:true,syncTouch:false,
    prevent:node=>node.matches?.('aside,dialog,textarea,select,input,[data-lenis-prevent]')});
 }
 update();
}
configure();
for(const signal of [reduced,fine])signal.addEventListener('change',configure);
window.addEventListener('scroll',update,{passive:true});
window.addEventListener('resize',update);
window.addEventListener('pageshow',e=>{if(e.persisted)configure();else update()});
window.addEventListener('pagehide',()=>{lenis?.destroy();lenis=null});
document.addEventListener('visibilitychange',()=>{if(document.hidden){lenis?.destroy();lenis=null}else configure()});
if(map.length)new ResizeObserver(update).observe(one('main'));
function animate(el,frames,ms=300){
 if(!el||reduced.matches)return;
 el.animate(frames,{duration:ms,easing:'cubic-bezier(.2,.65,.25,1)'});
}
for(const el of document.querySelectorAll('[role="status"],#amount,#receipt,#destination,[data-demo-result]')){
 new MutationObserver(()=>animate(el,[{opacity:.55,transform:'scale(.976)'},{opacity:1,transform:'none'}])).observe(el,{childList:true,subtree:true});
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button');
 if(!el)return;
 if(el.closest('.picker')||el.matches('.trail button'))animate(el,[{transform:'scale(.94)'},{transform:'scale(1)'}],210);
 if(el.matches('.privacy-toggle button'))document.querySelectorAll('.flow>div').forEach((n,i)=>animate(n,[{borderColor:'#6fc6c3',transform:'translateY(5px)'},{transform:'none'}],260+i*120));
 if(el.matches('[data-view],[data-img]'))animate(one('#archive'),[{clipPath:'inset(0 20% 0 0)'},{clipPath:'inset(0)'}],400);
 if(el.closest('.site-header')&&el.getAttribute('aria-expanded')==='true')animate(one('.site-header nav'),[{clipPath:'inset(0 0 100%)'},{clipPath:'inset(0)'}]);
});
document.querySelectorAll('details>summary').forEach(s=>{
 let a;
 s.addEventListener('click',e=>{
  if(s.closest(".toc19,.lang12")||reduced.matches||e.defaultPrevented||e.target.closest('a,button'))return;
  e.preventDefault();const d=s.parentElement;
  const from=d.offsetHeight;const open=d.dataset.closing==='yes'||!d.open;
  a?.cancel();d.dataset.closing=open?'no':'yes';d.open=true;
  const to=open?d.offsetHeight:s.offsetHeight;
  a=d.animate([{height:from+'px',overflow:'hidden'},{height:to+'px',overflow:'hidden'}],{duration:260,easing:'ease-out'});
  a.onfinish=()=>{d.open=open;delete d.dataset.closing};
 });
});
const headings=[...document.querySelectorAll('.reader [id]')];
if(headings.length){
 const toc=new IntersectionObserver(entries=>{for(const e of entries){
  if(!e.isIntersecting)continue;
  for(const a of document.querySelectorAll('aside a'))a.toggleAttribute('aria-current',a.hash==='#'+e.target.id);
 }},{rootMargin:'-2% 0px -67%'});
 headings.forEach(h=>toc.observe(h));
}
window.addEventListener('hashchange',()=>animate(one(':target h2,:target h3'),[{color:'#008987'},{color:'inherit'}],720));
})();
