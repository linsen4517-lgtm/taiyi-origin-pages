(()=>{
for(const a of document.querySelectorAll('.lang12 a[lang=en],.lang12 a[lang=zh-CN]'))a.addEventListener('click',()=>a.hash=location.hash);
const list=document.querySelector('#rows14');if(!list)return;
const en=document.documentElement.lang==='en';
async function refresh(){
 if(document.hidden)return;
 try{
 const response=await fetch(location.pathname,{cache:"no-cache"});
 if(!response.ok)return;
 const doc=new DOMParser().parseFromString(await response.text(),"text/html");
 const fresh=doc.querySelector("#rows14");
 if(fresh?.querySelector(".ver15")&&fresh.textContent!==list.textContent){list.replaceChildren(...fresh.children);document.querySelector("#total14").textContent=doc.querySelector("#total14").textContent}
 }catch{}
}
refresh();setInterval(refresh,60000);document.addEventListener('visibilitychange',refresh)
})();
