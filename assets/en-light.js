// Paper Shaders 0.0.84, Water (Apache-2.0), Copyright 2026 Paper.
// Adapted caustic kernel: four passes, optical gain only. See vendor/licenses.txt.
(()=>{
const scene=document.querySelector('.arrival');
if(!scene)return;
const base=scene.querySelector('.form img'),button=scene.querySelector('.motion');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
let lamp=document.createElement('canvas');
lamp.className='ocean';lamp.setAttribute('aria-hidden','true');scene.prepend(lamp);
let paint,active=false,paused=reduced.matches,frame=0,last=0,seconds=0;
const vertex=`#version 300 es
out vec2 uv;
void main(){
 vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 uv=vec2(v.x,1.-v.y);
 gl_Position=vec4(v*2.-1.,0.,1.);
}`;
const fragment=`#version 300 es
precision highp float;
in vec2 uv;
out vec4 result;
uniform float t;
uniform vec4 box;
uniform sampler2D master;
mat2 rotate2D(float r) {
  return mat2(cos(r), sin(r), -sin(r), cos(r));
}

float getCausticNoise(vec2 uv, float t, float scale) {
  vec2 n = vec2(.1);
  vec2 N = vec2(.1);
  mat2 m = rotate2D(.5);
  for (int j = 0; j < 4; j++) {
    uv *= m;
    n *= m;
    vec2 q = uv * scale + float(j) + n + (.5 + .5 * float(j)) * (mod(float(j), 2.) - 1.) * t;
    n += sin(q);
    N += cos(q) / scale;
    scale *= 1.1;
  }
  return (N.x + N.y + 1.);
}


void main(){
 vec2 p=(uv-box.xy)/box.zw;
 vec2 q=p-.5;
 float r=length(q);
 float mask=(1.-smoothstep(.29,.50,r))*texture(master,clamp(p,0.,1.)).b;
 float d=uv.y;
 float a=(q.x-.46+.23*q.y)/(.84+d);
 float swell=.025*sin(3.*d+t)+.014*sin(6.*d-t*.7);
 float shaft=getCausticNoise(vec2((a+swell)*8.,d*.45),t*.75,1.6);
 float glow=pow(clamp(.25+.19*shaft,0.,1.),2.)*(1.-smoothstep(.02,1.,d));
 float haze=.6+.4*sin(8.*a+t*.72);
 float edge=smoothstep(0.,.16,d)*(1.-smoothstep(.67,1.,d));
 float caustic=getCausticNoise(5.8*q+vec2(sin(q.y*6.-t),cos(q.x*5.+t))*.43,t,1.7);
 float gleam=smoothstep(.8,4.3,caustic);
 vec3 deep=vec3(.22,.49,.67)*(glow*.60+.075*haze)*edge;
 vec3 vein=vec3(.69,.87,1.)*mask*(.045+.58*gleam);
 vec3 c=deep+vein; result=vec4(c,max(c.r,max(c.g,c.b)));
}`;
function shader(){
 const g=lamp.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,powerPreference:'low-power'});
 if(!g)return null;
 const prog=g.createProgram();
 for(const [type,source] of [[g.VERTEX_SHADER,vertex],[g.FRAGMENT_SHADER,fragment]]){
  const s=g.createShader(type);g.shaderSource(s,source);g.compileShader(s);
  if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(s));
  g.attachShader(prog,s);g.deleteShader(s);
 }
 g.linkProgram(prog);if(!g.getProgramParameter(prog,g.LINK_STATUS))throw Error(g.getProgramInfoLog(prog));
 g.useProgram(prog);
 const texture=g.createTexture();g.bindTexture(g.TEXTURE_2D,texture);
 const buf=document.createElement('canvas');buf.width=buf.height=512;
 buf.getContext('2d').drawImage(base,0,0,512,512);
 g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,buf);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
 lamp.style.mixBlendMode='normal';const time=g.getUniformLocation(prog,'t'),bounds=g.getUniformLocation(prog,'box');
 return (t,rect)=>{
  g.viewport(0,0,lamp.width,lamp.height);g.uniform1f(time,t*.47);
  g.uniform4fv(bounds,rect);g.drawArrays(g.TRIANGLES,0,3);
 };
}
// CPU path for devices with WebGL disabled. Draw moving refracted light ribbons.
function fallback(){
 const c=lamp.getContext('2d');
 return (t,[x,y,w,h])=>{
  c.setTransform(lamp.width,0,0,lamp.height,0,0);c.fillStyle='#000';c.fillRect(0,0,1,1);
  c.globalCompositeOperation='lighter';
  for(let i=0;i<19;i++){
   const f=t*.21+i*1.39;
   let g=c.createLinearGradient(0,0,0,1);
   g.addColorStop(0,'transparent');g.addColorStop(.25,'rgba(65,145,190,.085)');g.addColorStop(.88,'transparent');
   c.fillStyle=g;c.beginPath();
   let k=.3+.45*Math.sin(f)+.15*Math.cos(2.1*f);
   c.moveTo(k+.35,0);c.lineTo(k+.39,0);c.lineTo(k-.13,1);c.lineTo(k-.36,1);c.fill();
  }
  let px=x+w*(.5+.21*Math.cos(t*.52)),py=y+h*(.5+.25*Math.sin(t*.34));
  let spot=c.createRadialGradient(px,py,0,px,py,.24*w);
  spot.addColorStop(0,'#7ac3df70');spot.addColorStop(1,'#0000');c.fillStyle=spot;c.fillRect(0,0,1,1);
  c.globalCompositeOperation='source-over';
 };
}
function setup(){
 try{paint=shader()}catch(err){console.warn(err)}
 if(!paint){let next=lamp.cloneNode();lamp.replaceWith(next);lamp=next;paint=fallback()}
 else lamp.addEventListener('webglcontextlost',()=>{paint=null;lamp.replaceWith(lamp=lamp.cloneNode());paint=fallback();resize()},{once:true});
 resize();schedule();
}
const field=scene.querySelector('.form canvas'),brush=field.getContext('2d');
field.width=field.height=720;
const dust=Array.from({length:230},()=>[Math.random()*6.28,.17+Math.random()*.31,Math.random()]);
function resize(){
 const factor=Math.min(.78,740/scene.clientWidth,540/scene.clientHeight);
 const w=Math.round(scene.clientWidth*factor),h=Math.round(scene.clientHeight*factor);
 if(lamp.width!==w)lamp.width=w;
 if(lamp.height!==h)lamp.height=h;
 if(paint)render();
}
function render(){
 const s=scene.getBoundingClientRect(),b=base.getBoundingClientRect();
 paint(seconds,[(b.left-s.left)/s.width,(b.top-s.top)/s.height,b.width/s.width,b.height/s.height]);
 brush.clearRect(0,0,720,720);brush.fillStyle='#def8ff';
 for(const [phase,r,z] of dust){
  const a=phase+seconds*(.012+z*.026),rad=720*r+11*Math.sin(seconds*.44+phase*3);
  brush.globalAlpha=(.45+.32*Math.cos(phase*8+seconds*.65))*z;
  brush.fillRect(360+Math.cos(a)*rad,360+Math.sin(a)*rad,1+z,1+z);
 }
}
// Keep the last rendered light field during active scrolling.
let resumeAfter=0;
window.addEventListener('scroll',()=>{resumeAfter=performance.now()+115},{passive:true});
function tick(now){
 if(now<resumeAfter){last=now;frame=requestAnimationFrame(tick);return}
 if(now-last>=48){seconds+=Math.min(110,now-last)*.001;last=now;render()}
 frame=requestAnimationFrame(tick);
}
function schedule(){
 cancelAnimationFrame(frame);last=performance.now();
 button.textContent=paused?'▷':'Ⅱ';button.setAttribute('aria-label',paused?'Play animation':'Pause animation');
 if(active&&!paused&&!document.hidden&&paint)frame=requestAnimationFrame(tick);
}
new IntersectionObserver(([entry])=>{active=entry.isIntersecting;schedule()}).observe(scene);
new ResizeObserver(resize).observe(scene);
button.onclick=()=>{paused=!paused;schedule()};
reduced.onchange=()=>{paused=reduced.matches;schedule()};
document.addEventListener('visibilitychange',schedule);
window.addEventListener('pageshow',schedule);
base.decode().then(setup).catch(()=>{paint=fallback();resize();schedule()});
})();
