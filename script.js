(()=>{'use strict';
const pre=document.getElementById('eye'),state=document.getElementById('state'),coords=document.getElementById('coords'),msg=document.getElementById('message'),stage=document.getElementById('terminal');
const W=79,H=25;let tx=0,ty=0,px=0,py=0,blink=0,glitchUntil=0,last=0,frame=0;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const chars=' .,:;irsXA253hMHGS#9B&@';const eyeShape=(x,y)=>{const nx=(x-39)/34,ny=(y-12)/9;return Math.abs(ny)<Math.sqrt(Math.max(0,1-nx*nx))};
function render(now){const dt=Math.min((now-last)/1000,.05);last=now;px+=(tx-px)*Math.min(1,dt*5);py+=(ty-py)*Math.min(1,dt*5);const closed=now<blink?1:0;let out='';
for(let y=0;y<H;y++){let line='';for(let x=0;x<W;x++){const dx=(x-39)/34,dy=(y-12)/9,inside=eyeShape(x,y);let ch=' ';if(inside){const irisX=39+px*9,irisY=12+py*3.4,dist=Math.hypot((x-irisX)/9,(y-irisY)/4.8);if(closed){ch=Math.abs(y-12)<1?'_':(Math.abs(y-11)<2?'━':' ')}else if(dist<.29)ch=dist<.13?'@':'#';else if(dist<.58)ch=chars[(x*7+y*11+frame)%chars.length];else{const edge=Math.abs(dy)/Math.max(.01,Math.sqrt(Math.max(0,1-dx*dx)));ch=edge>.83?'#':(Math.random()<.045?'.':(Math.random()<.08?':':' '))}}else if(y===12&&Math.abs(x-39)<35)ch=' ';if(now<glitchUntil&&Math.random()<.12)ch='#$%/\\'[Math.floor(Math.random()*5)];line+=ch}out+=line+'\n'}
pre.textContent=out;frame++;if(now%120<18){state.textContent=closed?'SHUTTER CYCLE':'OBSERVING';coords.textContent='X: '+String(Math.round((px+1)*50)).padStart(3,'0')+' / Y: '+String(Math.round((py+1)*50)).padStart(3,'0')}requestAnimationFrame(render)}
stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();tx=clamp((e.clientX-r.left)/r.width*2-1,-1,1);ty=clamp((e.clientY-r.top)/r.height*2-1,-1,1);msg.textContent='GAZE VECTOR UPDATED.'},{passive:true});
document.getElementById('blink').addEventListener('click',()=>{blink=performance.now()+520;msg.textContent='MANUAL SHUTTER CYCLE.'});
document.getElementById('glitch').addEventListener('click',()=>{glitchUntil=performance.now()+1800;msg.textContent='SIGNAL CORRUPTION INJECTED.'});
document.getElementById('full').addEventListener('click',async()=>{try{if(!document.fullscreenElement)await stage.requestFullscreen();else await document.exitFullscreen()}catch(e){msg.textContent='FULLSCREEN NOT AVAILABLE.'}});
requestAnimationFrame(render);
})();