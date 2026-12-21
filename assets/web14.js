(()=>{
for(const a of document.querySelectorAll('.lang12 a[lang=en],.lang12 a[lang=zh-CN]'))a.addEventListener('click',()=>a.hash=location.hash);
const list=document.querySelector('#rows14');if(!list)return;
const en=document.documentElement.lang==='en';
async function refresh(){
 if(document.hidden)return;
 try{
 const response=await fetch('/releases.json',{cache:'no-cache'});
 if(!response.ok)return;
 const data=await response.json();
 if(!data.length||data.length<list.children.length)return;
 const items=data.map(row=>{
 const el=document.createElement('article'),title=document.createElement('strong'),body=document.createElement('p');
 title.textContent=row[1]+' · Build '+row[0];body.textContent=row[en?3:2];el.append(title,body);return el});
 if(items.every((el,i)=>el.textContent===list.children[i]?.textContent))return;
 list.replaceChildren(...items);document.querySelector('#total14').textContent=data.length+(en?' documented builds':' 条构建记录')
 }catch{}
}
refresh();setInterval(refresh,60000);document.addEventListener('visibilitychange',refresh)
})();
