(()=>{
 const audio=document.getElementById('ocean-sound'),button=document.getElementById('sound24')
 const en=document.documentElement.lang==='en'
 let enabled=true,autoResume=false
 const render=()=>{
  const on=!audio.paused
  button.setAttribute('aria-pressed',String(on))
  const title=on?(en?'Pause music':'暂停音乐'):(en?'Play music':'播放音乐')
  button.title=title;button.setAttribute('aria-label',title)
  button.querySelector('b').textContent=on?'':(en?'Music':'音乐')
 }
 let waiting=enabled
 const start=()=>{
  if(!enabled||document.hidden)return
  const attempt=audio.play()
  if(attempt)attempt.then(render).catch(()=>{waiting=enabled&&audio.paused;render()})
 }
 const unlock=e=>{
  if(!waiting||!enabled||!e.isTrusted||document.hidden||e.composedPath().includes(button))return
  if(e.type==='keydown'&&(e.repeat||e.metaKey||e.altKey||e.ctrlKey||!['Enter',' '].includes(e.key)))return
  if(e.type==='touchend'&&e.touches.length)return
  start()
 }
 for(const type of ['touchend','click','keydown','pointerup','mousedown','touchstart']){
  document.addEventListener(type,unlock,{capture:true,passive:true})
 }
 audio.addEventListener('playing',()=>{waiting=false})
 button.hidden=false
 audio.addEventListener('playing',render);audio.addEventListener('pause',render)
 button.onclick=()=>{
  enabled=audio.paused;waiting=enabled;autoResume=false
  if(enabled)audio.currentTime=0
  audio.autoplay=enabled;if(enabled)start();else audio.pause()
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){autoResume=!audio.paused;audio.pause()}
  else if(enabled&&autoResume){autoResume=false;start()}
 })
 let lastRetry=0
 const retry=e=>{
  if(!waiting||!enabled||document.hidden||!audio.paused||!e.isTrusted)return
  const now=performance.now()
  if(lastRetry&&now-lastRetry<1800)return
  lastRetry=now;start()
 }
 for(const type of ['wheel','scroll','pageshow','focus']){
  window.addEventListener(type,retry,{passive:true})
 }
 render()
 if(enabled){audio.preload='auto';audio.autoplay=true;if(!document.hidden)start();else autoResume=true}
})()
document.addEventListener('DOMContentLoaded',()=>{
 const hero=document.querySelector('.arrival')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 if(!hero||reduce.matches||location.hash||scrollY>5)return
 const reveal=()=>hero.classList.remove('dawn15')
 hero.classList.add('dawn15')
 hero.addEventListener('focusin',reveal,{once:true})
 hero.querySelector('.motion')?.addEventListener('click',reveal,{once:true})
 const onScroll=()=>{if(scrollY>innerHeight*.16){reveal();window.removeEventListener('scroll',onScroll)}}
 window.addEventListener('scroll',onScroll,{passive:true})
 const see=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('shown15');see.unobserve(entry.target)}
 },{rootMargin:'0px 0px -7% 0px'})
 for(const node of document.querySelectorAll('.ribbon>div,.folio>div:first-child'))see.observe(node)
})
