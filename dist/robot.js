/* OBITO — standalone interactive pixel companion, adapted to this static site. */
(()=>{
 const bot=document.querySelector('.bot'); if(!bot)return;
 const eyes=bot.querySelector('.bot-eyes'), bubble=bot.querySelector('.bot-bubble');
 const rand=(a,b)=>a+Math.random()*(b-a), clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const choose=a=>a[Math.floor(Math.random()*a.length)];
 const ground=()=>Math.max(0,innerHeight-62), right=()=>Math.max(0,innerWidth-62);
 let x=right(),y=innerHeight*.32,vx=0,vy=0,mode='fly',pose='fly',direction=-1,perch=null,flight=null,drag=null;
 let next=0,last=performance.now(),lastInput=last,bubbleUntil=0,clicks=[],landUntil=0,hover=false,walkTo=0,shakeUntil=0,danceUntil=0;
 const enabled=()=>!bot.hidden&&!document.documentElement.classList.contains('still');
 const sound=()=>{if(typeof chime==='function')chime()};
 function say(text,ms=1500){bubble.textContent=text;bubble.hidden=false;bubbleUntil=performance.now()+ms}
 function setPose(p){if(p!==pose){pose=p;bot.dataset.pose=p}}
 function face(delta){if(Math.abs(delta)>1){direction=Math.sign(delta);bot.dataset.facing=direction}}
 function paint(){bot.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;bot.style.setProperty('--shadow',String(clamp(1-(ground()-y)/400,.1,1)))}
 function platform(el,offset){if(!el?.isConnected)return null;const r=el.getBoundingClientRect();return {x:clamp(r.left+offset,0,right()),y:r.top-47}}
 function candidates(){return [...document.querySelectorAll('main h1,main h2,main h3,[data-perch]')].map(el=>{let r=el.getBoundingClientRect();return {el,r}}).filter(({el,r})=>r.width>=(el.matches("[data-perch]")?48:75)&&r.top>100&&r.top<innerHeight-95&&r.left<innerWidth-55&&r.right>40)}
 function idle(now=performance.now()){mode='idle';setPose(hover?'wave':document.querySelector('.music[aria-pressed=true]')?'dance':'idle');next=now+rand(2200,4600)}
 function fly(tx,ty,target=null){face(tx-x);mode='fly';setPose('fly');perch=null;flight={x,y,tx,ty,target,start:performance.now(),duration:clamp(Math.hypot(tx-x,ty-y)*1.5,650,1600)};next=Infinity}
 function fall(dx=0,dy=0){perch=null;flight=null;vx=dx;vy=dy;mode='fall';setPose('fall');face(dx);next=Infinity}
 function land(now,target=null){perch=target;mode='land';setPose('land');landUntil=now+230;next=now+rand(2600,5000)}
 function action(now){if(hover){next=now+1000;return}if(now-lastInput>30000){setPose('sleep');say('Zzz',1800);next=now+6000;return}
  if(perch){fall(rand(-100,100),-180);return}
  const options=candidates();let r=Math.random();if(options.length&&r<.50){const {el,r}=choose(options);const offset=rand(6,Math.max(7,Math.min(r.width-48,360)));const target={el,offset};const p=platform(el,offset);fly(p.x,p.y,target)}else if(r<.85){walkTo=clamp(x+choose([-1,1])*rand(120,350),8,right());face(walkTo-x);mode='walk';setPose('walk')}else{fall(rand(-90,90),-460)}
 }
 function frame(now){const dt=Math.min(.035,(now-last)/1000);last=now;
  if(bubbleUntil&&now>bubbleUntil){bubble.hidden=true;bubbleUntil=0}
  if(!enabled()){if(mode!=='paused'){mode='paused';drag=null;flight=null;perch=null;bubble.hidden=true;setPose('idle');x=right();y=ground();paint()}requestAnimationFrame(frame);return}
  if(mode==='paused'){x=right();y=ground();idle(now)}
  if(mode==='fly'&&flight){const f=flight;if(f.target){const p=platform(f.target.el,f.target.offset);if(!p||p.y<0||p.y>ground()){fall();requestAnimationFrame(frame);return}f.tx=p.x;f.ty=p.y}const t=clamp((now-f.start)/f.duration,0,1),s=t*t*(3-2*t);x=f.x+(f.tx-f.x)*s;y=f.y+(f.ty-f.y)*s-Math.sin(Math.PI*t)*Math.min(110,Math.max(28,Math.abs(f.tx-f.x)*.25));if(t===1){x=f.tx;y=f.ty;flight=null;land(now,f.target)}}
  else if(mode==='walk'){let d=walkTo-x;x+=Math.sign(d)*Math.min(Math.abs(d),85*dt);if(Math.abs(d)<2)idle(now)}
  else if(mode==='fall'){const oldY=y;vy+=1800*dt;x+=vx*dt;y+=vy*dt;vx*=1-.55*dt;if(x<0||x>right()){x=clamp(x,0,right());vx*=-.48;face(vx)}if(y<0){y=0;vy=Math.abs(vy)*.35}if(vy>0){const hit=candidates().find(({r})=>oldY<=r.top-47&&y>=r.top-47&&x+24>=r.left&&x+24<=r.right);if(hit){y=hit.r.top-47;land(now,{el:hit.el,offset:x-hit.r.left})}else if(y>=ground()){y=ground();if(now<shakeUntil||vy>1150){say('Whoa!',1300);shakeUntil=now+1100}land(now)}}}
  else if(mode==='land'){if(now>landUntil){idle(now);if(now<shakeUntil){setPose('dizzy');next=shakeUntil}}}
  else if(mode==='idle'){if(perch){const p=platform(perch.el,perch.offset);if(!p||p.y<0||p.y>ground())fall();else{x=p.x;y=p.y}}else y=ground();if(now>=next)action(now);else if(pose==='idle'||pose==='dance'){setPose(now<danceUntil||document.querySelector('.music[aria-pressed=true]')?'dance':'idle')}}
  x=clamp(x,0,right());y=Math.min(y,ground());paint();requestAnimationFrame(frame)
 }
 window.addEventListener('pointermove',e=>{lastInput=performance.now();if(pose==='sleep'){setPose('idle');next=lastInput+1000}if(!enabled())return;eyes.style.transform=`translate(${clamp((e.clientX-x-24)/180,-1,1)*direction}px,${clamp((e.clientY-y-20)/180,-.6,.6)}px)`},{passive:true});
 bot.addEventListener('pointerenter',()=>{hover=true;if(!enabled())return;if(mode==='walk'||mode==='idle'){mode='idle';setPose('wave');say(choose(['Hi!','Hello!','Hey there!','I’m OBITO!']));next=performance.now()+1300}});
 bot.addEventListener('pointerleave',()=>{hover=false;if(mode==='idle'){setPose('idle');next=performance.now()+1200}});
 bot.addEventListener('pointerdown',e=>{if(e.button!==0||!enabled())return;e.preventDefault();bot.setPointerCapture(e.pointerId);drag={id:e.pointerId,sx:e.clientX,sy:e.clientY,ox:e.clientX-x,oy:e.clientY-y,samples:[{x:e.clientX,y:e.clientY,t:performance.now()}],moved:false,flips:0,dir:0};mode='drag';flight=null;perch=null;setPose('drag')});
 bot.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const now=performance.now(),d=drag;if(Math.hypot(e.clientX-d.sx,e.clientY-d.sy)>5&&!d.moved){d.moved=true;say('Wheee!')};if(!d.moved)return;const delta=e.clientX-d.samples.at(-1).x;if(Math.abs(delta)>7){const sign=Math.sign(delta);if(d.dir&&sign!==d.dir)d.flips++;d.dir=sign;if(d.flips===5){say('Stop shaking me!',1800);shakeUntil=now+2500}}x=clamp(e.clientX-d.ox,0,right());y=clamp(e.clientY-d.oy,0,ground());d.samples.push({x:e.clientX,y:e.clientY,t:now});d.samples=d.samples.filter(s=>now-s.t<110);paint()});
 function activate(){if(!enabled())return;const now=performance.now();lastInput=now;clicks=clicks.filter(t=>now-t<1500);clicks.push(now);sound();if(clicks.length>=3){clicks=[];mode='idle';danceUntil=now+1700;setPose('dance');say('That tickles!');next=danceUntil}else{say(choose(['Boing!','Again!','Hehe!']));fall(rand(-50,50),-590)}}
 function release(e){if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;if(bot.hasPointerCapture(e.pointerId))bot.releasePointerCapture(e.pointerId);if(!d.moved&&e.type==='pointerup'){activate();return}const a=d.samples[0],b=d.samples.at(-1),t=Math.max(.016,(b.t-a.t)/1000),stale=performance.now()-b.t>90||e.type==='pointercancel';fall(stale?0:clamp((b.x-a.x)/t,-1300,1300),stale?0:clamp((b.y-a.y)/t,-1300,1300))}
 bot.addEventListener('pointerup',release);bot.addEventListener('pointercancel',release);bot.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate()}});
 bot.addEventListener('lostpointercapture',()=>{if(drag){drag=null;fall()}});
 window.addEventListener('resize',()=>{x=clamp(x,0,right());y=clamp(y,0,ground());walkTo=clamp(walkTo,0,right());paint()});
 fly(Math.max(0,right()-Math.min(250,innerWidth*.27)),ground());paint();requestAnimationFrame(frame);
})();
