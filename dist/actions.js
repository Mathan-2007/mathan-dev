const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const root=document.documentElement,header=$('header'),menu=$('#menu');
let delay,prev=scrollY;
function flash(msg){$('#status').textContent=msg;clearTimeout(delay);delay=setTimeout(()=>$('#status').textContent='',2300)}
function expand(on){header.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'Close':'Menu'}
document.addEventListener('click',e=>expand(e.target===menu&&!header.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)});
all('nav a').forEach(a=>{if(location.pathname.startsWith(new URL(a.href).pathname))a.classList.add('current')});
function scrollPage(){
 const y=Math.max(0,scrollY);
 header.classList.toggle('shadow',y>16);
 if(Math.abs(prev-y)>5||y<80){header.classList.toggle('away',y>100&&y>prev&&!header.classList.contains('open'));prev=y}
 const panels=all('.pinned .visual');
 if(panels.length){
  const dist=all('.feature').map(f=>Math.abs(f.getBoundingClientRect().top+f.offsetHeight/2-innerHeight/2));
  const idx=dist.indexOf(Math.min(...dist));
  panels.forEach((el,i)=>{el.style.display=i===idx?'grid':'none';let f=all('.feature')[i];f.classList.toggle('fade',idx!==i);f.classList.toggle('active',idx===i)});
 }
}
window.addEventListener('scroll',scrollPage,{passive:true});scrollPage();
const appear=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('appear');appear.unobserve(e.target)}});
all('.sectionhead,.showcase,.feature,.timeline,.row,.invite').forEach(el=>appear.observe(el));
const switches={};
function change(id,on){
 switches[id]=on;$('#'+id).setAttribute('aria-checked',on);
 root.classList.toggle('still',!switches.motion);$('.bot').hidden=switches.robot===false;
}
for(const name of ['motion','robot','sound']){
 let initial=name!=='motion'||!matchMedia('(prefers-reduced-motion: reduce)').matches;
 try{const pref=localStorage.getItem('ms-'+name);if(pref!=null)initial=pref==='true'}catch{}
 change(name,initial);
 $('#'+name).onclick=()=>{change(name,!switches[name]);try{localStorage.setItem('ms-'+name,switches[name])}catch{}}
}
let audio;
function chime(){
 if(!switches.sound)return;
 try{audio=audio||new AudioContext();audio.resume();const gain=audio.createGain(),o=audio.createOscillator(),t=audio.currentTime;
 o.frequency.value=590;gain.gain.value=.025;gain.gain.exponentialRampToValueAtTime(.0001,t+.16);o.connect(gain).connect(audio.destination);o.start();o.stop(t+.18)}catch{}
}
document.addEventListener('click',e=>{if(e.target.closest('button:not(.music),.pill:not(a)'))chime()});
const format=(n)=>n>0?(n/1000).toFixed(2)+' s':'—';
let paint=0,lastEvent=0,shift=0,group=0,start=0,end=0;
function renderTime(t){
 $('#v0').textContent=format(t);
 if($('#speed')){$('#speed').textContent=format(t);$('#reading').setAttribute('stroke-dasharray',Math.min(100,t/320)+' 100')}
}
function observe(type,fn,opts={}){if(!window.PerformanceObserver||!PerformanceObserver.supportedEntryTypes.includes(type))return;
try{const o=new PerformanceObserver(list=>list.getEntries().forEach(fn));o.observe({type,buffered:true,...opts})}catch{}}
observe('largest-contentful-paint',e=>{paint=e.startTime;renderTime(paint)});
observe('paint',e=>{if(e.name==='first-contentful-paint')$('#v3').textContent=format(e.startTime)});
observe('event',e=>{if(e.interactionId){lastEvent=Math.max(lastEvent,e.duration);$('#v1').textContent=Math.round(lastEvent)+' ms'}},{durationThreshold:16});
observe('first-input',e=>{if(!lastEvent)$('#v1').textContent=Math.round(e.duration)+' ms'});
if(window.PerformanceObserver?.supportedEntryTypes.includes('layout-shift'))$('#v2').textContent='0.00';
observe('layout-shift',e=>{if(e.hadRecentInput)return;if(e.startTime-end>1000||e.startTime-start>5000){start=e.startTime;group=0}end=e.startTime;group+=e.value;shift=Math.max(group,shift);$('#v2').textContent=shift.toFixed(2)});
const kb=b=>Math.round(b/1024)+' KB';
$('details').addEventListener('toggle',()=>{
 const items=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')];
 $('#count').textContent=items.length+' requests, '+kb(items.reduce((a,e)=>a+e.transferSize,0))+' transferred. Cached responses can show 0 KB.';
 $('#files').replaceChildren(...items.map(e=>{const row=document.createElement('li'),size=document.createElement('span');row.textContent=new URL(e.name).pathname;size.textContent=kb(e.transferSize);row.append(size);return row}));
});
window.addEventListener('load',()=>{const n=performance.getEntriesByType('navigation')[0];if(n)$('#v4').textContent=Math.round(n.responseStart)+' ms'});
if($('#replay-mark')){
 const dial=$('.watch');let round=0;
 $('#replay-mark').onclick=()=>{
   const start=performance.now(),session=++round;
   dial.getAnimations({subtree:true}).forEach(a=>{a.cancel();if(a.animationName)a.play()});
   const caption=$('#hint');
   function tick(t){if(session!==round)return;
    const time=Math.max(0,(t-start)*.005);
    if(time>=30.73){caption.textContent='Press the mark to time it again.';return}
    caption.textContent=(time>=.34?'Cursor ready · ':'')+'Opening app · '+time.toFixed(2)+' s';
    requestAnimationFrame(tick)
   }
   const mark=$('.orb');
   if(switches.motion){mark.animate([{transform:'rotate(0)'},{transform:'rotate(345.71deg)'}],{duration:6146});requestAnimationFrame(tick)}
   else flash('App launch 30.73 s · Cursor 0.34 s')
 };
 const max=30.73,slider=$('.scrub input'),play=$('#play');
 let time=0,last=0,running=false,frame,touched=false;
 function update(t){
  time=Math.min(max,t);slider.value=time;$('.elapsed output').value=time.toFixed(2);
  for(const [i,limit] of [max,.34].entries()){
   const done=time>=limit,side=all('.side')[i];
   side.querySelector('output').value=Math.min(time,limit).toFixed(2);
   side.querySelector('.phone').classList.toggle('done',done);
   side.querySelector('.phase').textContent=done?'Done':time>0?'Working…':'Ready';
   side.querySelector('.feedback').textContent=done?'Completed at '+limit+' s':time>0?'Command in progress':'Waiting to start';
   all('.track i')[i].style.width=Math.min(time,limit)*100/max+'%';
  }
  if(time>=max)pause();
 }
 function animate(ts){if(!running)return;const dt=ts-last;last=ts;update(time+Math.max(0,dt)*.005);if(running)frame=requestAnimationFrame(animate)}
 function pause(){running=false;cancelAnimationFrame(frame);play.textContent='Play';play.classList.remove('running')}
 function start(reset){pause();if(reset||time>=max)update(0);running=true;last=performance.now();play.textContent='Pause';play.classList.add('running');frame=requestAnimationFrame(animate)}
 slider.oninput=()=>{touched=true;pause();update(+slider.value)};
 play.onclick=()=>{touched=true;running?pause():start(false)};
 $('#replay').onclick=()=>{touched=true;start(true)};
 const auto=new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&!touched&&switches.motion){start(true);auto.disconnect()}},{threshold:.23});auto.observe($('.comparison'));
}
all('.copy').forEach(b=>b.addEventListener('click',async()=>{
 const link=b.previousElementSibling;
 try{await navigator.clipboard.writeText(link.textContent);flash('Email copied')}catch{const r=document.createRange();r.selectNodeContents(link);getSelection().removeAllRanges();getSelection().addRange(r);flash(document.execCommand('copy')?'Email copied':'Email selected for copying')}
}));
if($('form'))$('form').onsubmit=e=>{
 e.preventDefault();const data=new FormData(e.currentTarget);
 const body=data.get('message')+'\n\n'+data.get('name')+'\n'+data.get('email');
 const subject=data.get('topic')||'Portfolio enquiry';
 const d=$('#draft');d.hidden=false;d.textContent='If no email app opens, send this to mathan007.2007@gmail.com\n\n'+body;
 location.href='mailto:mathan007.2007@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
};

let context,master,measure=0,loopId,playing=false;
const chords=[[50,57,61,64,69],[45,52,56,59,64],[47,54,57,61,66],[42,49,54,57,61],[43,50,54,57,62],[50,57,61,64,69],[40,47,52,55,62],[45,52,57,59,64]];
function chord(){
  const notes=chords[measure%chords.length],t=context.currentTime+.03;
  function tone(midi,start,duration,gain,attack){
    const osc=context.createOscillator(),env=context.createGain();
    osc.type='sine';osc.frequency.value=440*Math.pow(2,(midi-69)/12);
    env.gain.setValueAtTime(.0001,start);
    env.gain.exponentialRampToValueAtTime(gain,start+attack);
    env.gain.exponentialRampToValueAtTime(.0001,start+duration);
    osc.connect(env).connect(master);osc.start(start);osc.stop(start+duration+.1)
  }
  notes.forEach((note,i)=>tone(note,t+i*.07,7.7,.09/(1+i*.25),.85));
  const melody=[[3,2,1],[2,4],[4,2,3],[2,0],[1,3,4],[3,1],[2,4,3],[4,2]][measure%8];
  melody.forEach((k,i)=>tone(notes[k]+12,t+i*.86+.04,2.87,.052,.034));measure++
}
const music=$('.music');
function musicState(on){
  playing=on;all('.music').forEach(music=>{music.setAttribute('aria-pressed',on);music.title=on?'Pause music':'Play music';
  music.setAttribute('aria-label',on?'Pause ambient music':'Play ambient music')});
}
music.addEventListener('click',async()=>{
  music.disabled=true;
  try{
    if(playing){
      clearInterval(loopId);const old=context;master.gain.setTargetAtTime(.0001,old.currentTime,.055);
      setTimeout(()=>old.close().catch(()=>{}),400);musicState(false);flash('Music paused')
    }else{
      context=new (window.AudioContext||window.webkitAudioContext)();await context.resume();
      master=context.createGain();master.gain.value=.45;master.connect(context.destination);
      chord();loopId=setInterval(chord,3450);musicState(true);flash('Playing · Midnight in Tamil Nadu')
    }
  }catch{clearInterval(loopId);musicState(false);flash('Audio is unavailable in this browser.')}
  finally{music.disabled=false}
});
window.addEventListener('pagehide',()=>{if(playing){clearInterval(loopId);context.close();musicState(false)}});
all('.music')[1].onclick=()=>music.click();
