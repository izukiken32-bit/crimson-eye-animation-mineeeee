(()=>{
'use strict';
const stage=document.getElementById('stage'),eye=document.getElementById('eye'),fx=document.getElementById('glitch'),tear=document.getElementById('tear'),full=document.getElementById('fullscreen');
const ctx=eye.getContext('2d',{alpha:false}),g=fx.getContext('2d',{alpha:true});
if(!ctx||!g)return;
let w=0,h=0,dpr=1,last=0,lastInput=0,nextGlitch=0,glitch=0,frame=0,burst=0,nextBurst=0;
const target={x:0,y:0},look={x:0,y:0},rand=(a,b)=>a+Math.random()*(b-a);
function resize(){const r=stage.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(devicePixelRatio||1,1.5);for(const c of [eye,fx]){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);c.style.width=w+'px';c.style.height=h+'px'}ctx.setTransform(dpr,0,0,dpr,0,0);g.setTransform(dpr,0,0,dpr,0,0)}
function track(e){const r=stage.getBoundingClientRect();target.x=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));target.y=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));lastInput=performance.now()}
stage.addEventListener('pointermove',track,{passive:true});stage.addEventListener('pointerdown',track,{passive:true});
function draw(){
 const t=performance.now()*.001,cx=w*.5,cy=h*.51,R=Math.min(w*.68,h*.68),ir=R*.72,px=cx+look.x*R*.055+Math.sin(t*1.7)*R*.008,py=cy+look.y*R*.045+Math.cos(t*1.4)*R*.006;
 ctx.fillStyle='#020202';ctx.fillRect(0,0,w,h);
 const bg=ctx.createRadialGradient(cx,cy,R*.25,cx,cy,R*1.65);bg.addColorStop(0,'#171717');bg.addColorStop(.58,'#090909');bg.addColorStop(1,'#000');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 // Wet, high-contrast outer eye tissue.
 ctx.save();ctx.translate(cx,cy);ctx.scale(1,Math.min(1.25,h/w));ctx.translate(-cx,-cy);
 const outer=ctx.createRadialGradient(cx,cy,R*.48,cx,cy,R*1.12);outer.addColorStop(0,'#050505');outer.addColorStop(.58,'#171717');outer.addColorStop(.72,'#777');outer.addColorStop(.79,'#d0d0d0');outer.addColorStop(.88,'#333');outer.addColorStop(1,'#050505');ctx.fillStyle=outer;ctx.beginPath();ctx.ellipse(cx,cy,R*1.08,R*.88,0,0,Math.PI*2);ctx.fill();
 for(let i=0;i<2100;i++){const a=rand(0,Math.PI*2),rr=rand(R*.69,R*1.04),x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr*.82;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rand(-12,12),y+rand(-18,18));ctx.strokeStyle=Math.random()>.5?'rgba(245,245,245,.17)':'rgba(0,0,0,.42)';ctx.lineWidth=rand(.4,2.6);ctx.stroke()}
 // Black iris/pupil mass.
 const iris=ctx.createRadialGradient(px-ir*.12,py-ir*.2,ir*.08,px,py,ir);iris.addColorStop(0,'#000');iris.addColorStop(.72,'#020202');iris.addColorStop(.88,'#090909');iris.addColorStop(.96,'#242424');iris.addColorStop(1,'#050505');ctx.fillStyle=iris;ctx.beginPath();ctx.arc(px,py,ir,0,Math.PI*2);ctx.fill();
 for(let i=0;i<520;i++){const a=i/520*Math.PI*2+rand(-.015,.015),r1=ir*rand(.76,.99),r2=ir*rand(1.0,1.08);ctx.beginPath();ctx.moveTo(px+Math.cos(a)*r1,py+Math.sin(a)*r1);ctx.lineTo(px+Math.cos(a+rand(-.02,.02))*r2,py+Math.sin(a+rand(-.02,.02))*r2);ctx.strokeStyle=Math.random()>.5?'rgba(225,225,225,.16)':'rgba(0,0,0,.8)';ctx.lineWidth=rand(.4,2.2);ctx.stroke()}
 // Irregular wet reflections.
 for(let i=0;i<34;i++){const a=rand(0,Math.PI*2),rr=ir*rand(.96,1.08),x=px+Math.cos(a)*rr,y=py+Math.sin(a)*rr*.85;ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.filter='blur('+rand(2,8)+'px)';ctx.fillStyle='rgba(245,245,245,'+rand(.12,.55)+')';ctx.beginPath();ctx.ellipse(0,0,rand(5,25),rand(2,9),0,0,Math.PI*2);ctx.fill();ctx.restore()}
 ctx.restore();
 // Thin red targeting geometry.
 ctx.save();ctx.strokeStyle='rgba(143,17,24,.62)';ctx.lineWidth=1;
 const lines=[[.05,.18,.76,.12],[.12,.08,.16,.92],[.84,.02,.76,.98],[.02,.78,.94,.82],[.02,.31,.96,.17]];
 for(const q of lines){ctx.beginPath();ctx.moveTo(w*q[0],h*q[1]);ctx.lineTo(w*q[2],h*q[3]);ctx.stroke()}
 ctx.strokeStyle='rgba(190,20,28,.36)';ctx.strokeRect(w*.19,h*.13,w*.62,h*.73);ctx.restore();
 // Vertical red Japanese warning glyphs, like an optical system annotation.
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 '+Math.max(17,Math.min(27,w*.065))+'px serif';ctx.shadowColor='#d22';ctx.shadowBlur=10;ctx.fillStyle='rgba(255,225,220,.92)';
 const label='システムエラー';const chars=[...label],step=Math.min(h*.052,31),start=cy-(chars.length-1)*step/2;
 chars.forEach((ch,i)=>ctx.fillText(ch,px,start+i*step));
 ctx.restore();
 // Subtle red ember flecks near the lower pupil.
 for(let i=0;i<24;i++){const a=rand(0,Math.PI*2),rr=ir*rand(.68,.9),x=px+Math.cos(a)*rr,y=py+Math.sin(a)*rr;ctx.fillStyle='rgba(160,15,20,'+rand(.12,.55)+')';ctx.beginPath();ctx.arc(x,y,rand(.5,2.3),0,Math.PI*2);ctx.fill()}
}
function glitchPass(){g.clearRect(0,0,w,h);if(glitch<=0)return;const n=Math.ceil(glitch*25+burst*15);for(let i=0;i<n;i++){const y=rand(0,h),hh=rand(1,Math.max(4,h*.035)),shift=rand(-42,42)*(1+burst);g.drawImage(eye,0,y*dpr,w*dpr,hh*dpr,shift,y,w,hh);g.fillStyle=Math.random()>.5?'rgba(170,0,18,.32)':'rgba(255,255,255,.12)';g.fillRect(0,y,w,hh)}}
function animate(now){const dt=Math.min((now-last)/1000,.04);last=now;if(now-lastInput>2200){target.x=Math.sin(now*.00035)*.34;target.y=Math.cos(now*.00027)*.16}const ease=1-Math.exp(-dt*5);look.x+=(target.x-look.x)*ease;look.y+=(target.y-look.y)*ease;if(now>nextGlitch){glitch=rand(.35,1);nextGlitch=now+rand(550,1900)}else glitch=Math.max(0,glitch-dt*1.5);if(now>nextBurst){burst=rand(.25,.9);nextBurst=now+rand(3000,7000)}else burst=Math.max(0,burst-dt*2);draw();glitchPass();const active=glitch>.4||burst>.3;tear.style.height=active?rand(2,Math.max(8,h*.02))+'px':'0';tear.style.top=active?rand(5,95)+'%':'0';tear.style.transform='translateX('+rand(-16,16)+'px)';tear.style.opacity=String(Math.min(1,glitch+burst));requestAnimationFrame(animate)}
full.addEventListener('click',async()=>{try{if(!document.fullscreenElement)await stage.requestFullscreen?.();else await document.exitFullscreen?.()}catch(e){full.textContent='FULLSCREEN UNAVAILABLE'}});
document.addEventListener('fullscreenchange',()=>{full.innerHTML=document.fullscreenElement?'↙ <span>EXIT FULLSCREEN</span>':'⛶ <span>FULLSCREEN</span>';resize()});
if('ResizeObserver'in window)new ResizeObserver(resize).observe(stage);else addEventListener('resize',resize);resize();requestAnimationFrame(animate);
})();