(()=>{
 const toc=document.querySelector('.toc19');
 if(!toc)return;
 const english=document.documentElement.lang==='en';
 const back=document.createElement('button');
 back.className='jump19';back.type='button';back.hidden=true;
 back.textContent=english?'↑ Steps':'↑ 目录';
 document.body.append(back);
 const sync=()=>{back.hidden=scrollY<innerHeight*.9||scrollY+innerHeight>=document.documentElement.scrollHeight-100};
 window.addEventListener('scroll',sync,{passive:true});sync();
 back.onclick=()=>{
  toc.open=true;
  toc.querySelector('summary').focus({preventScroll:true});
  toc.scrollIntoView({behavior:'instant',block:'start'});
 };
 toc.addEventListener('click',event=>{
  const a=event.target.closest('a[href^="#"]');
  if(!a||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const target=document.getElementById(a.hash.slice(1));
  if(!target)return;
  event.preventDefault();toc.open=false;
  if(location.hash!==a.hash)history.pushState(null,'',a.hash);
  target.tabIndex=-1;target.focus({preventScroll:true});
  target.scrollIntoView({behavior:'instant',block:'start'});
 });
})();
