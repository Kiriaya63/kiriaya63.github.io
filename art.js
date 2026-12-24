'use strict';
// Schematic illustrations only. No experimental measurements are plotted here.
function artwork(id){
 const f=n=>n.toFixed(2), {sin,cos,PI}=Math;
 const path=(d,c,w=1,o=1,extra='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" opacity="'+o+'" '+extra+'/>';
 const dot=(x,y,r,c,s='none',w=1)=>'<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const teal='var(--teal)',grey='var(--muted)',fill='var(--tone)',orange='var(--copper)',blue='var(--blue)';
 let state=1833;
 const rand=()=>{state=(state*16807)%2147483647;return state/2147483647};
 let content='';
 if(id===0){
  const project=(x,y,z)=>[177+x*98-y*43,99-x*17-y*17-z*48];
  const point=q=>q.map(f).join(' ');
  for(let j=-5;j<=5;j++){
   const v=j/5;
   content+=path('M'+point(project(-1,v,-.55))+'L'+point(project(1,v,-.55))+' M'+point(project(v,-1,-.55))+'L'+point(project(v,1,-.55)),grey,.65,.26);
  }
  for(let k=0;k<29;k++){
   const a=(k-14)/14;let d='';
   for(let i=0;i<186;i++){
    const t=i/185, angle=t*PI*3.1+.68+a*.38, r=1.03-.32*t;
    const x=(r*cos(angle)+a*.18)*.98,y=r*sin(angle),z=.25+.62*sin(angle-.8)+.21*a-.18*t;
    const p=project(x,y,z);
    d+=(i?'L':'M')+point(p);
   }
   content+=path(d,k===26?orange:k>9?teal:blue,k===26?2:1.03,k===26?1:.33+.35*Math.pow(sin(k*1.7),2));
  }
  for(let t of [.18,.46,.78]){
   const a=12/14,an=t*PI*3.1+.68+a*.38,r=1.03-.32*t;
   const [x,y]=project((r*cos(an)+a*.18)*.98,r*sin(an),.25+.62*sin(an-.8)+.21*a-.18*t);
   content+=dot(x,y,4.3,orange,fill,1.25);
  }
 }else if(id===1){
  const nodes=[];
  for(let i=0;i<14;i++){
   const a=i*PI/7;
   nodes.push([180+103*cos(a),80+60*sin(a)]);
  }
  const edge=(i,j,c,w,o,dash='')=>path('M'+nodes[i].map(f).join(' ')+' L'+nodes[j].map(f).join(' '),c,w,o,dash);
  for(let i=0;i<14;i++){
   content+=edge(i,(i+1)%14,grey,1,.68)+edge(i,(i+5)%14,teal,.95,.42)+edge(i,(i+3)%14,blue,.83,.28);
  }
  for(let [i,j] of [[6,8],[8,12],[12,0],[0,3],[3,6],[6,12]])content+=edge(i,j,teal,1.65,.94);
  content+=edge(8,3,orange,1.8,1,'stroke-dasharray="4 4"')+edge(3,12,orange,1.8,1,'stroke-dasharray="4 4"');
  nodes.forEach(([x,y],i)=>{const hot=[3,8,12].includes(i),active=[0,6].includes(i);content+=dot(x,y,hot?6.2:4.6,hot?orange:active?teal:fill,hot||active?fill:teal,1.6)});
 }else{
  for(let i=0;i<6;i++)content+=path('M'+(34+i*58.4)+' 19v122',grey,.7,.26,'stroke-dasharray="2 3"');
  for(let k=0;k<3;k++){
   let d='';
   for(let j=0;j<=584;j++){
    const t=j/584, x=34+t*292;
    const e=1+1.25*Math.exp(-((t-.35)**2)/.008)+1.5*Math.exp(-((t-.75)**2)/.002);
    const y=31+k*27+e*(2.1*sin(53*t+k)+2.48*sin(117*t+2*k)+sin(196*t)+1.7*(rand()-.5))+2*sin(29*t+3*k)+1.7*(rand()-.5);
    d+=(j?'L':'M')+f(x)+' '+f(y);
   }
   content+=path(d,[teal,blue,teal][k],1.18,.96);
  }
  for(let i=0;i<7;i++){
   let d='';
   for(let j=0;j<49;j++){let t=rand();if(j<20)t=.35+(rand()-.5)*.148;if(j<8)t=.75+(rand()-.5)*.084;d+='M'+f(34+292*t)+' '+(105+i*5.5)+'v3.6'}
   content+=path(d,i===3?orange:teal,.97,.92);
  }
  content+=path('M253 18v126',orange,1.1,.85,'stroke-dasharray="3 3"');
 }
 return '<svg aria-hidden="true" viewBox="0 0 360 160" fill="none" stroke="none" xmlns="http://www.w3.org/2000/svg">'+content+'</svg>';
}
// Lorenz flow. RK4, sigma = 10, rho = 28 and beta = 8/3.
const field=([x,y,z])=>[10*(y-x),x*(28-z)-y,x*y-8*z/3];
function step(v,h){
 const move=(k,r)=>v.map((p,j)=>p+k[j]*r);
 const a=field(v),b=field(move(a,h/2)),c=field(move(b,h/2)),d=field(move(c,h));
 return v.map((p,j)=>p+h*(a[j]+2*b[j]+2*c[j]+d[j])/6);
}
// Two states are advanced with the same RK4 step. The faint background shows
// a long trajectory, computed only once. Neither curve uses empirical data.
const stepSize=.005, historyLimit=345, curve=[];
let seed=[-6,-8,22];
for(let i=0;i<48000;i++){
 seed=step(seed,stepSize);
 if(i>=1300)curve.push(seed);
}
const fig=document.querySelector('.plot'), base=document.querySelector('#phase'), topLayer=document.querySelector('#tracer');
const pen=base.getContext('2d'), ink=topLayer.getContext('2d');
const toggle=document.querySelector('#motion'),resetBtn=document.querySelector('#reset');
const probe=document.querySelector('#probe'), perturb=document.querySelector('#perturb'), readout=document.querySelector('#distance');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const initialView=[.84,-.24];
let [yaw,pitch]=initialView;
let drag=null,prev=0,raf=0,queued=0,carry=0,visible=false,playing=!reduced.matches;
let width=0,height=0,originX=0,originY=0,scale=1,project,colors;
const history=curve.slice(5050-historyLimit,5050);
let twin=null,previousPlaying=false;
const num=curve.length, px=new Float32Array(num),py=new Float32Array(num),pz=new Float32Array(num);
const latest=a=>a[a.length-1];
function setupCamera(){
 const ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch),cr=Math.cos(-.17),sr=Math.sin(-.17);
 const ex=[ca*cr+sa*sb*sr,ca*sr-sa*sb*cr,-sa*cb];
 const ey=[sa*cr-ca*sb*sr,sa*sr+ca*sb*cr,ca*cb];
 const ez=[cb*sr,-cb*cr,sb];
 const raw=(x,y,z)=>{
  const depth=x*ex[2]+y*ey[2]+z*ez[2], perspective=1/(1-.004*depth);
  return [(x*ex[0]+y*ey[0]+z*ez[0])*perspective,(x*ex[1]+y*ey[1]+z*ez[1])*perspective,depth];
 };
 let xmin=1e5,xmax=-1e5,ymin=1e5,ymax=-1e5;
 for(let i=0;i<num;i++){
  const point=curve[i],[a,b,d]=raw(point[0],point[1],point[2]-25);
  xmin=Math.min(a,xmin);xmax=Math.max(a,xmax);ymin=Math.min(b,ymin);ymax=Math.max(b,ymax);
  px[i]=a;py[i]=b;pz[i]=d;
 }
 scale=Math.min(width*.957/(xmax-xmin),height*.94/(ymax-ymin));
 originX=width/2-(xmin+xmax)*scale/2; originY=height/2-(ymin+ymax)*scale/2;
 for(let i=0;i<num;i++){px[i]=originX+scale*px[i];py[i]=originY+scale*py[i]}
 project=([x,y,z])=>{const [a,b,d]=raw(x,y,z-25);return [originX+scale*a,originY+scale*b,d]};
 return [ex,ey,ez];
}
function drawAxes(axes){
 // A rotating, unscaled orientation guide in the lower left.
 const ox=width*.086,oy=height*.839,r=Math.min(23,width*.047);
 pen.save();pen.translate(ox,oy);pen.lineWidth=.95;pen.font='italic '+(width<400?11:12)+'px Georgia,serif';
 pen.textAlign='center';pen.textBaseline='middle';
 axes.forEach(([x,y,z],i)=>{
  pen.globalAlpha=.8+z*.14;pen.strokeStyle=pen.fillStyle=colors.axis[i];
  pen.beginPath();pen.moveTo(-x*r*.32,-y*r*.32);pen.lineTo(x*r,y*r);pen.stroke();
  if(x*x+y*y>.22)pen.fillText('xyz'[i],x*(r+10),y*(r+10));
 });
 pen.restore();
}
function drawPhase(){
 const box=fig.getBoundingClientRect();
 width=box.width;height=box.height;if(!width||!height)return;
 const dark=document.documentElement.dataset.theme==='dark',css=getComputedStyle(fig);
 colors={dark,background:css.getPropertyValue('--paper').trim(),a:css.getPropertyValue('--primary-trace').trim(),b:css.getPropertyValue('--secondary-trace').trim(),
  axis:dark?['#9dcbc8','#87bfdf','#c9d9de']:['#206e68','#345f76','#536b70']};
 const density=Math.min(Math.max(window.devicePixelRatio||1,2),3);
 for(const canvas of [base,topLayer]){
   const dw=Math.round(width*density),dh=Math.round(height*density);
   if(canvas.width!==dw||canvas.height!==dh){canvas.width=dw;canvas.height=dh}
   const ctx=canvas.getContext('2d');ctx.setTransform(dw/width,0,0,dh/height,0,0);
   ctx.clearRect(0,0,width,height);ctx.lineCap='round';ctx.lineJoin='round';
 }
 const axes=setupCamera();
 // Paint back to front. Short connected segments preserve the curvature and
 // let the density, depth and angle of the flow determine the shading.
 const bins=Array.from({length:32},()=>[]), stride=10;
 for(let i=0;i<num-1;i+=stride){
  const depth=pz[Math.min(i+5,num-1)];
  bins[Math.max(0,Math.min(31,Math.floor(16+depth*.98)))].push(i);
 }
 const gradient=pen.createLinearGradient(width*.035,height*.54,width*.92,height*.32);
 const shades=dark?['#7fd8c3','#55bfaf','#76b4cb','#90bce3','#bfd4ed']:['#159383','#04746b','#095669','#1c4e71','#1a375d'];
 shades.forEach((s,k)=>gradient.addColorStop(k/4,s));
 const unit=Math.min(1.14,Math.max(.76,width/495));
 for(let layer=0;layer<bins.length;layer++){
  if(!bins[layer].length)continue;
  const near=layer/31;
  const paths=[new Path2D(),new Path2D(),new Path2D()];
  for(const start of bins[layer]){
   const path=paths[Math.floor(start/175)%3];
   path.moveTo(px[start],py[start]);
   const stop=Math.min(start+stride,num-1);
   for(let j=start+1;j<=stop;j++)path.lineTo(px[j],py[j]);
  }
  for(let k=0;k<3;k++){
   const path=paths[k],alpha=(.18+.54*near)*[.67,.91,1.03][k];
   if(layer>19){
    pen.globalAlpha=(near-.6)*.59;pen.lineWidth=1.55*unit;pen.strokeStyle=colors.background;pen.stroke(path);
   }
   pen.globalAlpha=alpha;pen.lineWidth=(.41+.50*near)*unit;
   pen.strokeStyle=gradient;pen.stroke(path);
  }
 }
 pen.globalAlpha=1;drawAxes(axes);trace();
}
function drawTrail(track,color,secondary){
 const length=track.length,tip=latest(track),p=project(tip),small=width<390;
 const start=Math.max(0,length-(twin?215:270)),line=twin?2.05:1.7;
 const coords=[];for(let i=start;i<length;i++)coords.push(project(track[i]));
 const r=small?3.5:4.4;
 ink.save();
 for(let i=1;i<coords.length;i++){
  const t=i/coords.length, a=coords[i-1],b=coords[i];
  ink.globalAlpha=.05+.93*t**1.35;ink.lineWidth=(.43+line*t)*(small?.87:1);
  ink.strokeStyle=color;ink.beginPath();ink.moveTo(a[0],a[1]);ink.lineTo(b[0],b[1]);ink.stroke();
 }
 ink.globalAlpha=1;
 const [x,y]=p;
 const glow=ink.createRadialGradient(x,y,0,x,y,r*3.4);glow.addColorStop(0,color+'95');glow.addColorStop(1,color+'00');
 ink.fillStyle=glow;ink.fillRect(x-r*3.4,y-r*3.4,r*6.8,r*6.8);
 ink.beginPath();
 if(secondary){ink.moveTo(x,y-r*1.3);ink.lineTo(x+r*1.3,y);ink.lineTo(x,y+r*1.3);ink.lineTo(x-r*1.3,y);ink.closePath()}
 else ink.arc(x,y,r,0,Math.PI*2);
 ink.fillStyle=color;ink.fill();ink.strokeStyle=colors.dark?'#14262a':'#ffffff';ink.lineWidth=1.2;ink.stroke();
 ink.restore();
}
// Fine highlights follow the sampled orbit at the same rate as the main trace.
// Fade at the ends of the recorded orbit so the loop never joins distant points.
let flowTime=0;
function drawFlow(){
 const count=width<390?29:46, span=num-1;
 ink.save();
 ink.lineWidth=width<390?1:1.3;
 for(let j=0;j<count;j++){
  const head=(flowTime+carry/stepSize+(j+.47+.27*Math.sin(119*j))*span/count)%span;
  const k=Math.floor(head),frac=head-k;
  if(k<25)continue;
  const fade=Math.min(1,(span-head)/50,(head-25)/50);
  const alpha=fade*Math.min(.72,Math.max(.12,.43+pz[k]*.015));
  ink.strokeStyle=colors.dark?(px[k]<width/2?'#aeffea':'#bedcff'):(px[k]<width/2?'#00665a':'#19476c');
  for(let i=0;i<4;i++){
   const start=k-24+6*i;
   ink.globalAlpha=alpha*(i+1)/4;ink.beginPath();
   for(let n=start;n<=start+6;n++){
    const x=px[n]+frac*(px[n+1]-px[n]),y=py[n]+frac*(py[n+1]-py[n]);
    if(n===start)ink.moveTo(x,y);else ink.lineTo(x,y);
   }
   ink.stroke();
  }
 }
 ink.restore();
}
function trace(){
 if(!project)return;
 ink.clearRect(0,0,width,height);
 if(!twin)drawFlow();
 if(twin){
  const a=latest(history),b=latest(twin);
  const d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
  readout.textContent=(document.documentElement.lang==='zh-CN'?'间距 ':'Distance ')+d.toFixed(2);
  const p=project(a),q=project(b);
  ink.save();ink.strokeStyle=colors.axis[2];ink.lineWidth=.97;ink.globalAlpha=.67;ink.setLineDash([2.5,4.5]);
  ink.beginPath();ink.moveTo(p[0],p[1]);ink.lineTo(q[0],q[1]);ink.stroke();ink.restore();
 }
 drawTrail(history,colors.a,false);if(twin)drawTrail(twin,colors.b,true);
}
function advance(track){track.push(step(latest(track),stepSize));if(track.length>historyLimit)track.shift()}
function tick(now){
 if(!playing||!visible||document.hidden){raf=0;prev=0;return}
 if(prev)carry+=Math.min(64,now-prev)*(twin?.82:.245)/1000;
 while(carry>=stepSize){
  advance(history); if(twin)advance(twin);flowTime=(flowTime+1)%(num-1);
  carry-=stepSize;
 }
 prev=now;trace();raf=requestAnimationFrame(tick);
}
function animate(){if(!raf&&playing&&visible&&!document.hidden&&project)raf=requestAnimationFrame(tick)}
function phaseLabels(){
 const cn=document.documentElement.lang==='zh-CN';
 toggle.innerHTML='<svg><use href="'+(playing?'#pause':'#play')+'"/></svg>';
 toggle.title=playing?(cn?'暂停轨迹':'Pause trajectory'):(cn?'播放轨迹':'Play trajectory');
 toggle.setAttribute('aria-label',toggle.title);
 perturb.querySelector('span').textContent=twin?(cn?'结束对比':'End comparison'):(cn?'施加扰动':'Perturb');
 perturb.title=twin?(cn?'回到单条轨迹':'Return to a single path'):(cn?'仅将初始 x 增加 0.1，对比两条轨迹':'Compare with a trajectory starting 0.1 away along x');
 if(twin)trace();
}
perturb.onclick=()=>{
 if(twin){
  twin=null;playing=previousPlaying;
 }else{
  previousPlaying=playing;
  const [x,y,z]=latest(history);
  twin=[[x+.1,y,z]];playing=true;
 }
 prev=0;carry=0;
 probe.hidden=!twin;perturb.setAttribute('aria-pressed',String(!!twin));
 fig.parentNode.classList.toggle('comparing',!!twin);
 phaseLabels();trace();animate();
};
function rotate(a,b,reset=false){
 yaw=a;pitch=b;resetBtn.hidden=reset;document.querySelector('#hint').hidden=!reset;
 if(!queued)queued=requestAnimationFrame(()=>{queued=0;drawPhase()});
}
function reset(){rotate(...initialView,true)}
toggle.onclick=()=>{playing=!playing;prev=0;phaseLabels();animate()};
resetBtn.onclick=reset;
fig.ondblclick=reset;
fig.onpointerdown=e=>{if(e.button!==0)return;drag={x:e.clientX,y:e.clientY,a:yaw,b:pitch};fig.setPointerCapture(e.pointerId)};
fig.onpointermove=e=>{if(drag)rotate(drag.a+(e.clientX-drag.x)*.009,drag.b+(e.clientY-drag.y)*.009)};
fig.onpointerup=fig.onlostpointercapture=fig.onpointercancel=()=>drag=null;
fig.onkeydown=e=>{
 const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
 if(dir){e.preventDefault();rotate(yaw+dir[0]*.14,pitch+dir[1]*.14)}
 if(e.key==='Home'){e.preventDefault();reset()}
};
new ResizeObserver(()=>{drawPhase();animate()}).observe(fig);
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;animate()}).observe(fig);
document.addEventListener('visibilitychange',animate);drawPhase();

