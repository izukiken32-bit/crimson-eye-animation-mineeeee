(()=>{
'use strict';
const stage=document.getElementById('stage'),eye=document.getElementById('eye'),fx=document.getElementById('glitch'),tear=document.getElementById('tear'),full=document.getElementById('fullscreen');
const ctx=eye.getContext('2d',{alpha:false}),g=fx.getContext('2d',{alpha:true});if(!ctx||!g)return;
let w=0,h=0,dpr=1,last=0,lastInput=0,nextGlitch=0,glitch=0,burst=0,nextBurst=0;
const target={x:0,y:0},look={x:0,y:0},rand=(a,b)=>a+Math.random()*(b-a);
function resize(){const r=stage.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(devicePixelRatio||1,1.5);for(const c of [eye,fx]){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);c.style.width=w+'px';c.style.height=h+'px'}ctx.setTransform(dpr,0,0,dpr,0,0);g.setTransform(dpr,0,0,dpr,0,0)}
function track(e){const r=stage.getBoundingClientRect();target.x=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));target.y=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));lastInput=performance.now()}
stage.addEventListener('pointermove',track,{passive:true});stage.addEventListener('pointerdown',track,{passive:true});
function almond(x,y,rx,ry){ctx.beginPath();ctx.moveTo(x-rx,y);ctx.bezierCurveTo(x-rx*.48,y-ry*1.12,x+rx*.48,y-ry*1.12,x+rx,y);ctx.bezierCurveTo(x+rx*.48,y+ry*1.12,x-rx*.48,y+ry*1.12,x-rx,y);ctx.closePath()}
function draw(){
 const t=performance.now()*.001,cx=w*.5,cy=h*.49,rx=Math.min(w*.43,h*.43),ry=Math.min(h*.255,w*.23),pr=ry*.91;
 const px=cx+look.x*rx*.20+Math.sin(t*1.5)*rx*.012,py=cy+look.y*ry*.22;
 ctx.fillStyle='#070707';ctx.fillRect(0,0,w,h);
 // Clean gallery-like charcoal background with restrained warped ink marks.
 const bg=ctx.createRadialGradient(cx,cy,ry*.3,cx,cy,Math.max(w,h)*.72);bg.addColorStop(0,'#242323');bg.addColorStop(.62,'#101010');bg.addColorStop(1,'#050505');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 ctx.save();ctx.globalAlpha=.18;for(let i=0;i<22;i++){const yy=rand(0,h),xx=rand(-w*.2,w),len=rand(w*.08,w*.55);ctx.strokeStyle=i%2?'#aaa':'#8d1019';ctx.lineWidth=rand(.5,2.5);ctx.beginPath();ctx.moveTo(xx,yy);ctx.bezierCurveTo(xx+len*.3,yy+rand(-20,20),xx+len*.7,yy+rand(-24,24),xx+len,yy+rand(-6,6));ctx.stroke()}ctx.restore();
 // Shadowed orbital socket.
 ctx.save();ctx.shadowColor='#000';ctx.shadowBlur=42;ctx.fillStyle='#020202';ctx.beginPath();ctx.ellipse(cx,cy,rx*1.13,ry*1.55,0,0,Math.PI*2);ctx.fill();ctx.restore();
 // White eye, clipped to an almond shape.
 ctx.save();almond(cx,cy,rx,ry);ctx.clip();
 const sclera=ctx.createLinearGradient(cx,cy-ry,cx,cy+ry);sclera.addColorStop(0,'#f0eeee');sclera.addColorStop(.42,'#c7c5c5');sclera.addColorStop(1,'#777575');ctx.fillStyle=sclera;ctx.fillRect(cx-rx,cy-ry,cx+rx,ry*2);
 // Fine red capillaries and smoky painterly streaks.
 for(let i=0;i<90;i++){const side=Math.random()<.5?-1:1,x=cx+side*rand(rx*.48,rx*.98),y=cy+rand(-ry*.78,ry*.78);ctx.strokeStyle=Math.random()>.45?'rgba(120,12,20,.25)':'rgba(35,20,22,.24)';ctx.lineWidth=rand(.4,1.2);ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+rand(-15,15),y+rand(-12,12),x+rand(-28,28),y+rand(-18,18));ctx.stroke()}
 // Iris and pupil, both clearly visible.
 const iris=ctx.createRadialGradient(px-pr*.08,py-pr*.15,pr*.12,px,py,pr);iris.addColorStop(0,'#020202');iris.addColorStop(.42,'#080808');iris.addColorStop(.7,'#26090c');iris.addColorStop(.88,'#7d1018');iris.addColorStop(1,'#160507');ctx.fillStyle=iris;ctx.beginPath();ctx.ellipse(px,py,pr*.83,pr,0,0,Math.PI*2);ctx.fill();
 for(let i=0;i<460;i++){const a=i/460*Math.PI*2,ri=pr*rand(.53,.98),ro=pr*rand(.98,1.08);ctx.strokeStyle=Math.random()>.5?'rgba(230,160,155,.23)':'rgba(0,0,0,.7)';ctx.lineWidth=rand(.5,1.7);ctx.beginPath();ctx.moveTo(px+Math.cos(a)*ri,py+Math.sin(a)*ri);ctx.lineTo(px+Math.cos(a+rand(-.025,.025))*ro,py+Math.sin(a+rand(-.025,.025))*ro);ctx.stroke()}
 ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(px,py,pr*.34,pr*.52,0,0,Math.PI*2);ctx.fill();
 // Wet catchlights.
 ctx.fillStyle='rgba(255,255,255,.88)';ctx.shadowColor='#fff';ctx.shadowBlur=12;ctx.beginPath();ctx.ellipse(px-pr*.32,py-pr*.38,pr*.12,pr*.055,-.5,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(px+pr*.34,py+pr*.18,pr*.035,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
 // Vertical Japanese warning lettering over the pupil, kept narrow.
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 '+Math.max(13,Math.min(21,w*.043))+'px serif';ctx.shadowColor='#b21b25';ctx.shadowBlur=8;ctx.fillStyle='rgba(255,225,220,.9)';const chars=[...'システムエラー'];const step=Math.min(ry*.22,24),start=cy-(chars.length-1)*step/2;chars.forEach((ch,i)=>ctx.fillText(ch,px,start+i*step));ctx.restore();
 ctx.restore();
 // Eyelids: layered ink contours and subtle pale rims.
 ctx.lineCap='round';ctx.lineJoin='round';
 ctx.strokeStyle='#080808';ctx.lineWidth=Math.max(9,ry*.12);almond(cx,cy,rx,ry);ctx.stroke();
 ctx.strokeStyle='rgba(235,230,230,.78)';ctx.lineWidth=Math.max(1.5,ry*.025);ctx.beginPath();ctx.moveTo(cx-rx,cy);ctx.bezierCurveTo(cx-rx*.45,cy-ry*1.1,cx+rx*.5,cy-ry*1.1,cx+rx,cy);ctx.stroke();
 ctx.strokeStyle='rgba(210,205,205,.55)';ctx.beginPath();ctx.moveTo(cx-rx,cy);ctx.bezierCurveTo(cx-rx*.45,cy+ry*1.1,cx+rx*.5,cy+ry*1.1,cx+rx,cy);ctx.stroke();
 // Individual upper and lower eyelashes, tapered with varied lengths.
 for(let i=0;i<=68;i++){const u=-1+i/68*2,x=cx+u*rx,shape=Math.sqrt(Math.max(0,1-u*u)),baseY=cy-ry*1.025*shape,len=ry*rand(.16,.43)*(.42+shape*.72);ctx.strokeStyle='#020202';ctx.lineWidth=rand(1.1,3.8);ctx.beginPath();ctx.moveTo(x,baseY);ctx.quadraticCurveTo(x+u*len*.28,baseY-len*.62,x+u*len*.78+rand(-4,4),baseY-len);ctx.stroke();if(i%2===0){ctx.strokeStyle='rgba(5,4,5,.88)';ctx.lineWidth=rand(.6,1.5);ctx.beginPath();ctx.moveTo(x+1,baseY-1);ctx.quadraticCurveTo(x+u*len*.4,baseY-len*.7,x+u*len*.95,baseY-len*.72);ctx.stroke()}}
 for(let i=0;i<=54;i++){const u=-1+i/54*2,x=cx+u*rx,shape=Math.sqrt(Math.max(0,1-u*u)),baseY=cy+ry*.98*shape,len=ry*rand(.07,.22)*shape;ctx.strokeStyle='#080808';ctx.lineWidth=rand(.8,2.4);ctx.beginPath();ctx.moveTo(x,baseY);ctx.quadraticCurveTo(x+u*len*.4,baseY+len*.5,x+u*len,baseY+len);ctx.stroke()}
 // Small red misregistration marks, not a busy HUD.
 ctx.save();ctx.strokeStyle='rgba(155,20,28,.55)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(w*.08,h*.22);ctx.lineTo(w*.24,h*.19);ctx.moveTo(w*.78,h*.81);ctx.lineTo(w*.93,h*.78);ctx.stroke();ctx.restore();
}
function glitchPass(){g.clearRect(0,0,w,h);if(glitch<=0)return;const power=glitch+burst*.9,n=Math.ceil(power*24);for(let i=0;i<n;i++){const y=rand(0,h),hh=rand(1,Math.max(4,h*.035)),shift=rand(-48,48)*(1+burst);g.drawImage(eye,0,y*dpr,w*dpr,hh*dpr,shift,y,w,hh);g.fillStyle=Math.random()>.5?'rgba(190,0,22,.34)':'rgba(255,255,255,.12)';g.fillRect(rand(-20,w*.8),y,rand(w*.04,w*.38),hh)}for(let i=0;i<Math.ceil(power*95);i++){const x=rand(0,w),y=rand(0,h),sz=rand(1,Math.max(2,w*.009));g.fillStyle=Math.random()>.5?'rgba(235,225,225,.72)':'rgba(150,0,20,.72)';g.fillRect(x,y,sz*rand(1,4),sz*rand(.4,1.4))}if(burst>.25){g.save();g.globalAlpha=Math.min(.5,burst*.55);g.font='bold '+Math.max(8,w*.018)+'px monospace';for(let i=0;i<14;i++){g.fillStyle=i%2?'#d8d2d2':'#a20d18';g.fillText(['ERROR','0x09','SIGNAL LOST','////','0101','NO DATA'][Math.floor(rand(0,6))],rand(0,w*.88),rand(0,h))}g.restore()}}
function animate(now){const dt=Math.min((now-last)/1000,.04);last=now;if(now-lastInput>2200){target.x=Math.sin(now*.0003)*.28;target.y=Math.cos(now*.00025)*.12}const ease=1-Math.exp(-dt*4);look.x+=(target.x-look.x)*ease;look.y+=(target.y-look.y)*ease;if(now>nextGlitch){glitch=rand(.2,.7);nextGlitch=now+rand(900,2400)}else glitch=Math.max(0,glitch-dt*1.35);if(now>nextBurst){burst=rand(.2,.55);nextBurst=now+rand(4200,8500)}else burst=Math.max(0,burst-dt*1.6);draw();glitchPass();const active=glitch>.4||burst>.3;tear.style.height=active?rand(1,Math.max(5,h*.012))+'px':'0';tear.style.top=active?rand(5,95)+'%':'0';tear.style.transform='translateX('+rand(-10,10)+'px)';tear.style.opacity=String(Math.min(.65,glitch+burst));requestAnimationFrame(animate)}
full.addEventListener('click',async()=>{try{if(!document.fullscreenElement)await stage.requestFullscreen?.();else await document.exitFullscreen?.()}catch(e){full.textContent='FULLSCREEN UNAVAILABLE'}});
document.addEventListener('fullscreenchange',()=>{full.innerHTML=document.fullscreenElement?'↙ <span>EXIT FULLSCREEN</span>':'⛶ <span>FULLSCREEN</span>';resize()});
if('ResizeObserver'in window)new ResizeObserver(resize).observe(stage);else addEventListener('resize',resize);resize();requestAnimationFrame(animate);
})();