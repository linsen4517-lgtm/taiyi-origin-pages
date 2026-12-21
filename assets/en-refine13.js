(()=>{
 const copy=document.querySelector('#copyInvite');
 if(copy)copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(copy.previousElementSibling.href);copy.textContent='Copied'}
  catch{copy.textContent='Press and hold to copy'}
 };
 const topLink=document.querySelector('.wordmark');
 if(topLink)topLink.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0||topLink.pathname!==location.pathname)return;
  e.preventDefault(); history.replaceState(history.state,'',topLink.pathname);
  window.scrollTo({top:0,behavior:'instant'});
  topLink.focus({preventScroll:true});
 });
 const filter=document.querySelector('.support13 [data-faq-filter]');
 if(filter){
  const input=filter.querySelector('input');
  const detail=document.querySelector('#answers13');
  const go=()=>{if(input.value.trim())detail.scrollIntoView({block:'start'})};
  input.addEventListener('keydown',e=>{if(e.key==='Enter')go()});
 }
})();
