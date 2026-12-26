(()=>{
'use strict';
const stage=document.getElementById('stage'),eye=document.getElementById('eye'),fx=document.getElementById('glitch'),tear=document.getElementById('tear'),full=document.getElementById('fullscreen');
const ctx=eye.getContext('2d',{alpha:true}),g=fx.getContext('2d',{alpha:true});
if(!ctx||!g)return;
let w=0,h=0,dpr=1,last=0,lastInput=0,nextGlitch=0,glitch=0,frame=0,burst=0,nextBurst=0;
const target={x:0,y:0},look={x:0,y:0};
const rand=(a,b)=>a+Math.random()*(b-a);
function resize(){
 const r=stage.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(window.devicePixelRatio||1,1.5);
 for(const c of [eye,fx]){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);c.style.width=w+'px';c.style.height=h+'px'}
 ctx.setTransform(dpr,0,0,dpr,0,0);g.setTransform(dpr,0,0,dpr,0,0);
}
function track(e){const r=stage.getBoundingClientRect();target.x=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2));target.y=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2));lastInput=performance.now()}
stage.addEventListener('pointermove',track,{passive:true});stage.addEventListener('pointerdown',track,{passive:true});
function almond(c,x,y,rx,ry){c.beginPath();c.moveTo(x-rx,y);c.bezierCurveTo(x-rx*.48,y-ry*1.12,x+rx*.48,y-ry*1.12,x+rx,y);c.bezierCurveTo(x+rx*.48,y+ry*1.12,x-rx*.48,y+ry*1.12,x-rx,y);c.closePath()}
function draw(){
 ctx.clearRect(0,0,w,h);const compact=w<600,cx=w*.5,cy=h*.51,rx=Math.min(w*(compact?.455:.39),h*.47),ry=Math.min(h*.205,rx*.49);
 const aura=ctx.createRadialGradient(cx,cy,ry*.2,cx,cy,rx*1.55);aura.addColorStop(0,'rgba(130,0,9,.2)');aura.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=aura;ctx.fillRect(0,0,w,h);
 ctx.save();almond(ctx,cx,cy,rx,ry);ctx.clip();
 const scl=ctx.createLinearGradient(cx,cy-ry,cx,cy+ry);scl.addColorStop(0,'#35201f');scl.addColorStop(.2,'#d9cbb5');scl.addColorStop(.5,'#eee2ca');scl.addColorStop(.82,'#c9b69e');scl.addColorStop(1,'#30191a');ctx.fillStyle=scl;ctx.fillRect(cx-rx,cy-ry,rx*2,ry*2);
 for(let i=0;i<48;i++){const x=rand(cx-rx,cx+rx),y=rand(cy-ry,cy+ry);ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+rand(-14,14),y+rand(-7,7),x+rand(-18,18),y+rand(-7,7),x+rand(-24,24),y+rand(-10,10));ctx.strokeStyle='rgba(115,18,28,.16)';ctx.lineWidth=rand(.4,1);ctx.stroke()}
 for(let i=0;i<36;i++){const side=i%2?1:-1,x=cx+side*rand(rx*.34,rx*.9),y=cy+rand(-ry*.75,ry*.75);ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+side*rand(-5,16),y+rand(-8,8),x+side*rand(-8,20),y+rand(-12,12),x+side*rand(-15,25),y+rand(-13,13));ctx.strokeStyle='rgba(125,8,22,.25)';ctx.lineWidth=.8;ctx.stroke()}
 const ir=Math.min(ry*.91,rx*.34),t=performance.now()*.001, twitch=Math.sin(t*17)*.012+Math.sin(t*6.3)*.009,ix=cx+look.x*rx*.12+Math.sin(t*2.4)*rx*.012+twitch*rx,iy=cy+look.y*ry*.12+Math.cos(t*1.8)*ry*.025+Math.sin(t*13)*ry*.008;
 const iris=ctx.createRadialGradient(ix-ir*.12,iy-ir*.15,ir*.1,ix,iy,ir);iris.addColorStop(0,'#16090b');iris.addColorStop(.28,'#5c1115');iris.addColorStop(.52,'#c43a32');iris.addColorStop(.74,'#951820');iris.addColorStop(.91,'#d4b99c');iris.addColorStop(1,'#241014');ctx.fillStyle=iris;ctx.beginPath();ctx.arc(ix,iy,ir,0,Math.PI*2);ctx.fill();
 for(let i=0;i<170;i++){const a=i/170*Math.PI*2+rand(-.02,.02),inner=ir*rand(.32,.52),outer=ir*rand(.76,.98),bend=a+rand(-.035,.035);ctx.beginPath();ctx.moveTo(ix+Math.cos(a)*inner,iy+Math.sin(a)*inner);ctx.quadraticCurveTo(ix+Math.cos(bend)*ir*.72,iy+Math.sin(bend)*ir*.72,ix+Math.cos(bend)*outer,iy+Math.sin(bend)*outer);ctx.strokeStyle=Math.random()>.48?'rgba(242,174,135,.34)':'rgba(45,0,8,.48)';ctx.lineWidth=rand(.45,1.3);ctx.stroke()}
 ctx.strokeStyle='rgba(25,3,7,.9)';ctx.lineWidth=ir*.05;ctx.beginPath();ctx.arc(ix,iy,ir*.97,0,Math.PI*2);ctx.stroke();
 const pr=ir*.43,pg=ctx.createRadialGradient(ix-pr*.3,iy-pr*.38,pr*.03,ix,iy,pr);pg.addColorStop(0,'#292323');pg.addColorStop(.32,'#050505');pg.addColorStop(1,'#000');ctx.fillStyle=pg;ctx.beginPath();ctx.arc(ix,iy,pr,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='rgba(255,255,245,.88)';ctx.beginPath();ctx.ellipse(ix-pr*.28,iy-pr*.34,pr*.16,pr*.09,-.5,0,Math.PI*2);ctx.fill();
 const shade=ctx.createLinearGradient(0,cy-ry,0,cy+ry);shade.addColorStop(0,'rgba(8,0,0,.82)');shade.addColorStop(.2,'rgba(15,0,0,0)');shade.addColorStop(.8,'rgba(20,0,0,0)');shade.addColorStop(1,'rgba(5,0,0,.8)');ctx.fillStyle=shade;ctx.fillRect(cx-rx,cy-ry,rx*2,ry*2);ctx.restore();
 almond(ctx,cx,cy,rx,ry);ctx.strokeStyle='rgba(125,18,25,.8)';ctx.lineWidth=2;ctx.stroke();
}
function glitchPass(){
 g.clearRect(0,0,w,h);if(glitch<=0)return;
 const strips=Math.ceil(glitch*22)+Math.ceil(burst*18);
 for(let i=0;i<strips;i++){const y=rand(0,h),hh=rand(1,Math.max(4,h*.035)),shift=rand(-48,48)*(1+burst);g.drawImage(eye,0,y*dpr,w*dpr,hh*dpr,shift,y,w,hh);g.fillStyle=Math.random()>.5?'rgba(255,0,35,.38)':'rgba(0,210,255,.24)';g.fillRect(0,y,w,hh);if(Math.random()>.55){g.fillStyle='rgba(255,255,255,.16)';g.fillRect(rand(0,w*.8),y,rand(8,w*.3),hh)}}
}
function animate(now){
 const dt=Math.min((now-last)/1000,.04);last=now;
 if(now-lastInput>2200){target.x=Math.sin(now*.00038)*.42;target.y=Math.cos(now*.00029)*.18}
 const ease=1-Math.exp(-dt*7);look.x+=(target.x-look.x)*ease;look.y+=(target.y-look.y)*ease;
 if(now>nextGlitch){glitch=rand(.45,1);nextGlitch=now+rand(420,1700)}else glitch=Math.max(0,glitch-dt*1.35);if(now>nextBurst){burst=rand(.35,1);nextBurst=now+rand(2600,6200)}else burst=Math.max(0,burst-dt*2.4);
 draw();glitchPass();tear.style.height=glitch>.35||burst>.2?rand(2,Math.max(8,h*.025))+'px':'0';tear.style.top=glitch>.35||burst>.2?rand(5,95)+'%':'0';tear.style.transform='translateX('+(glitch>.35||burst>.2?rand(-22,22):0)+'px)';tear.style.opacity=String(Math.min(1,glitch+burst));
 if(now-frame>30){frame=now;requestAnimationFrame(animate)}else requestAnimationFrame(animate);
}
full.addEventListener('click',async()=>{try{if(!document.fullscreenElement){await stage.requestFullscreen?.()}else{await document.exitFullscreen?.()}}catch(e){full.textContent='FULLSCREEN UNAVAILABLE'}});
document.addEventListener('fullscreenchange',()=>{full.innerHTML=document.fullscreenElement?'↙ <span>EXIT FULLSCREEN</span>':'⛶ <span>FULLSCREEN</span>';resize()});
if('ResizeObserver'in window)new ResizeObserver(resize).observe(stage);else window.addEventListener('resize',resize);
resize();requestAnimationFrame(animate);
})();