(()=>{
const q=k=>document.querySelector(k),all=k=>[...document.querySelectorAll(k)],L=(a,b)=>document.documentElement.lang==='en'?b:a
const book=L([
 ['6 月 3 日','Ana 的生日','葡萄牙 · 柏林','给 Ana 寄一段海浪声','搬到柏林后，Ana 最想念清晨开窗就能听见的海浪声。','我答应录下海边的声音，做成一张声音明信片，在她生日那天寄给她。'],
 ['6 月 15 日','和 Leo 的湖边午餐','阿尔卑斯山 · 徒步','周日上午十点，在木桥见','我们原本约在车站。后来决定少走一段，直接到湖边的木桥碰面。','Leo 带午餐，我来选一条沿湖散步的路线。'],
 ['6 月 22 日','和 Mia 的海边晚餐','希腊 · 帕罗斯岛','我来订露台靠海的座位','Mia 想趁日落前吃晚饭。我们选了上次路过的那家海边餐厅。','约在周六晚上七点。我答应提前打电话，订一张靠海的双人桌。']
],[
 ['June 3','Ana’s birthday','Portugal · Berlin','Record the waves for Ana','Since moving to Berlin, Ana has missed waking up to the sound of the sea.','I promised to record the waves and send her an audio postcard on her birthday.'],
 ['June 15','Lunch with Leo','The Alps · Hiking','Sunday at 10 a.m. by the bridge','We agreed on a shorter walk. We’ll meet at the wooden bridge by the lake instead of the station.','Leo will bring lunch. I’ll pick the route.'],
 ['June 22','Dinner at Mia’s','Copenhagen · Music','Bring the jazz record','Mia loved the record in the pale blue sleeve when we last had dinner together.','I promised to bring it to her place on Saturday so we can play it again.']
])
const photos=['field/1500375592092-40eb2168fd21.jpg','media/ridge.jpg','terrace24.jpg']
const card=q('.turn'),rotor=q('.rotor'),toggle=q('.toggle24'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let i=0,back=false,busy=false,hold=null,skip=false
function label(){
 const name=back?L('返回照片','Show photo'):L('轻点翻面','Tap to turn over')
 card.setAttribute('aria-pressed',back)
 card.setAttribute('aria-label',(back?book[i].join(' · '):book[i].slice(0,3).join(' · '))+' · '+name)
 toggle.textContent=name
}
function update(){
 const [date,title,sub,heading,body,next]=book[i]
 q('.front img').src='/assets/'+photos[i]
 q('.caption').innerHTML='<small>'+date+'</small><strong>'+title+'</strong><span>'+sub+'</span>'
 q('.reverse').innerHTML='<strong>'+date+'　/　'+sub+'</strong><span class="heading24">'+heading+'</span><span class="body24">'+body+'</span><span class="body24">'+next+'</span>'
 all('.dots24 button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 q('.leaves').style.setProperty('--pic','url(/assets/'+photos[(i+1)%3]+')')
 label()
}
function pose(angle,x=0){rotor.style.transform='translateX('+x+'px) rotateY('+angle+'deg)'}
function play(ms,frame,end){
 busy=true;toggle.style.opacity='0'
 const start=performance.now()
 function tick(now){
  const p=motion.matches?1:Math.min(1,Math.max(0,(now-start)/ms))
  frame(.5-.5*Math.cos(Math.PI*p))
  if(p<1)requestAnimationFrame(tick)
  else{busy=false;end();toggle.style.opacity='1'}
 }
 tick(start)
}
function flip(){
 if(busy||hold)return
 const from=back?180:0
 back=!back;label()
 play(560,t=>pose(from+(back?180:-180)*t),()=>pose(back?180:0))
}
card.onclick=e=>{if(!skip||!e.detail)flip();skip=false}
toggle.onclick=flip
function change(d,dx=0){
 if(busy||hold)return
 const angle=back?180:0,start=dx*.65
 let swapped=false
 play(580,t=>{
  if(t>=.5&&!swapped){swapped=true;i=(i+3+d)%3;back=false;update()}
  if(t<.5)pose(angle+dx*.12*(1-2*t)-d*180*t,start*(1-2*t)-d*330*t)
  else pose(d*180*(1-t),d*330*(1-t))
  rotor.style.opacity=Math.min(1,Math.abs(t-.5)*10)
 },()=>{pose(0);rotor.style.opacity=1})
}
all('.flips > button').forEach((b,j)=>b.onclick=()=>change(j?1:-1))
card.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();change(e.key==='ArrowRight'?1:-1)}}
card.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 skip=busy
 if(!busy){hold={x:e.clientX,y:e.clientY,id:e.pointerId};card.setPointerCapture(e.pointerId)}
}
card.onpointermove=e=>{
 if(!hold||e.pointerId!==hold.id)return
 const x=e.clientX-hold.x
 if(!skip&&(Math.abs(x)<7||Math.abs(x)<Math.abs(e.clientY-hold.y)))return
 skip=true;toggle.style.opacity='0'
 if(!motion.matches)pose((back?180:0)+x*.12,x*.65)
}
card.onpointercancel=card.onlostpointercapture=card.onpointerup=e=>{
 if(!hold||hold.id!==e.pointerId)return
 const dx=e.clientX-hold.x;hold=null
 if(skip&&Math.abs(dx)>=36&&e.type==='pointerup')change(-Math.sign(dx),dx)
 else {pose(back?180:0);toggle.style.opacity='1'}
}
all('.dots24 button').forEach((b,j)=>b.onclick=()=>{if(j!==i)change((j+3-i)%3===1?1:-1)})
update()
const watch=new IntersectionObserver(events=>{if(events.some(e=>e.isIntersecting)){photos.slice(1).forEach(n=>{const im=new Image();im.src='/assets/'+n});watch.disconnect()}},{rootMargin:'400px'})
watch.observe(card)
const section=q('.folio')
const reveal=new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting)return
 section.classList.add('arrived')
 reveal.disconnect()
},{threshold:.12})
reveal.observe(section)
const stages=L([
 ['6 月 3 日','Leo 提议周日去湖边徒步。','我们打算在车站碰面，一起绕湖走一圈。'],
 ['6 月 12 日','Leo 想走短一点的路线。','我们改约在湖边的木桥见，具体几点还没定。'],
 ['6 月 15 日','周日上午十点，在湖边的木桥见。','Leo 准备午餐，我来选沿湖散步的路线。']
],[
 ['June 3','Leo suggested a hike on Sunday.','We planned to meet at the station and walk around the lake.'],
 ['June 12','Leo wanted a shorter walk.','We decided to meet at the wooden bridge by the lake instead. We hadn’t set a time yet.'],
 ['June 15','We’ll meet at the wooden bridge by the lake at 10 a.m. on Sunday.','Leo will pack lunch. I’ll pick a route along the shore.']
])
const range=q('.rail24 input'),days=all('.rail24 button'),phrase=q('.phrase')
function phase(x){
 range.style.setProperty('--done',x*50+'%');q('.track24').dataset.day=x;range.value=x;range.setAttribute('aria-valuetext',days[x].textContent)
 days.forEach((b,n)=>b.setAttribute('aria-pressed',n===x))
 const [stage,first,second]=stages[x]
 phrase.setAttribute('aria-label',stage);phrase.innerHTML='<p>'+first+'</p><p>'+second+'</p>'
 phrase.getAnimations().forEach(a=>a.cancel());if(!motion.matches)phrase.animate([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'none'}],280)
}
range.oninput=()=>phase(+range.value);days.forEach((b,x)=>b.onclick=()=>phase(x));phase(2)
})()
