'use strict';
const stageEl=document.getElementById('stage'),screenEl=document.getElementById('scene'),over=document.getElementById('overlay'),msg=document.getElementById('tip');
let pg=1,step=0,extra=0,paused=false,muted=false,media=null,mode='',pending=[],origin=0,totalPause=0,pauseAt=0,started=false,prevAt=-1e3,frozen=0,timeout=0,lock=0;
let warm=[],preVideo=null;
function fit(){
 const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight;
 const f=Math.min(w/1920,h/1080);
 stageEl.style.transform='translate('+((w-1920*f)/2)+'px,'+((h-1080*f)/2)+'px) scale('+f+')';
}
window.visualViewport?.addEventListener('resize',fit);
addEventListener('resize',fit);fit();
function flash(s){clearTimeout(timeout);msg.textContent=s;msg.hidden=false;timeout=setTimeout(()=>msg.hidden=true,1050)}
function wait(ms,fn){pending.push({due:performance.now()+ms,fn})}
function startClock(){if(!origin)origin=performance.now()}
function stamp(v){return [Math.floor(v/60),Math.floor(v%60)].map(a=>String(a).padStart(2,'0')).join(':')}
function stopMedia(){if(media){media.onended=media.onerror=media.ontimeupdate=null;media.pause();media.removeAttribute('src');media.load();media.remove();media=null}}
function settle(){for(let a of screenEl.getAnimations({subtree:true}))if(a.effect.getTiming().iterations!==Infinity)try{a.finish()}catch{} lock=0}
function freeze(v){
 if(paused===v)return;
 paused=v;stageEl.classList.toggle('paused',v);
 if(v){pauseAt=performance.now();if(media)media.pause()}
 else{let diff=performance.now()-pauseAt;pending.forEach(q=>q.due+=diff);if(origin)totalPause+=diff;lock+=diff;if(media&&!media.ended)media.play().catch(()=>{})}
}
function overlayOff(){mode='';over.hidden=true;over.innerHTML='';if(frozen)freeze(false);frozen=0}
function panel(m){
 if(mode===m){overlayOff();return}
 if(mode)overlayOff();mode=m;over.hidden=false;
 if(!paused){frozen=1;freeze(true)}
 over.innerHTML='<div style="position:static;display:grid;grid-template-columns:repeat(7,1fr);gap:21px 15px">'+NOTES.map((a,i)=>'<button data-p="'+(i+1)+'" class="'+(pg===i+1?'sel':'')+'"><img src="assets/thumbs/'+(i+1)+'.jpg">'+String(i+1).padStart(2,'0')+'　'+a.title.slice(0,7)+'</button>').join('')+'</div>';
}
function play(src,poster,done){
 stopMedia();let v=media=document.createElement(poster?'video':'audio');v.playsInline=true;v.preload='auto';v.muted=muted;v.src='media/'+src;
 if(poster){v.poster='assets/'+poster+'.jpg';if(pg===28)screenEl.querySelector('.cineGate').append(v);else if(pg===26)screenEl.firstElementChild.firstChild.after(v);else screenEl.append(v)}
 v.onended=()=>{if(media===v){stopMedia();if(done)done()}};
 v.onerror=()=>{if(media===v){stopMedia();if(done)done();flash('媒体不可用，已切到静帧')}};
 v.play().catch(()=>{if(v===media&&v.error===null){stopMedia();if(done)done();flash('播放被拦截，按 R 重播')}})
}
// P30. Keep the sound source outside the two interchangeable picture plates.
let stationFailed=false,stationPreview=null;
function prepareStation(){
 if(pg!==29&&pg!==30){stationPreview=null;return}
 if(stationPreview||media||step&&pg===30)return;
 stationPreview=document.createElement('audio');
 stationPreview.preload='auto';
 stationPreview.src='media/Station.m4a'
}
function listenLabel(){
 const old=screenEl.querySelector('[data-listen]');if(old)old.remove();
 if(pg!==30||media&&!muted)return;
 const button=document.createElement('button');
 button.dataset.listen='';
 button.textContent=muted?'已静音　M 打开声音':stationFailed?'无法播放　R 重试':step?'R　重听':'空格试听　·　5 秒';
 screenEl.append(button)
}
function playStation(){
 const v=media=stationPreview||document.createElement('audio');stationPreview=null;
 v.preload='auto';v.hidden=true;document.body.append(v);
 listenLabel();
 function fail(){
  if(media!==v)return;
  stopMedia();stationFailed=true;step=0;extra=0;draw(true)
 }
 let activeFile;
 function attempt(file){
  activeFile=file;
  const url='media/Station.'+file;
  const retry=()=>{
   if(media!==v||activeFile!==file)return;
   if(file==='m4a')attempt('wav');else fail()
  };
  v.onerror=retry;if(v.error||v.getAttribute('src')!==url)v.src=url;
  setTimeout(()=>{if(media===v&&!paused&&v.currentTime===0&&v.readyState<2)retry()},25000);
  v.play().catch(err=>{
   if(media!==v||activeFile!==file||err.name==='AbortError')return;
   if(err.name==='NotAllowedError')fail();else retry()
  })
 }
 v.onended=()=>{if(media===v){stopMedia();extra=1;draw(true)}};
 attempt('m4a');
 function sync(){
  if(media!==v)return;
  if(v.currentTime>=2.5&&!extra){extra=1;draw()}
  const a=screenEl.getAnimations({subtree:true}).find(i=>i.animationName==='wipe');
  if(a){a.pause();a.currentTime=(123+179*9.35*v.currentTime/5)*5000/1920}
  requestAnimationFrame(sync)
 }
 sync()
}
function draw(final=false){
 screenEl.innerHTML=shot(pg,step,extra);if(pg===30)listenLabel();
 if(final)settle();
}
function warmup(){
 prepareStation();
 warm=[];if(pg>=35)return;
 const set=new Set([keyart[pg],...({5:['night','day'],10:['letter','closed'],11:['closed','openclass'],12:['labEnd'],14:['pipe'],17:['shelter','mom','shadow','hand','present','windowsday','flats'],21:['lin','jing','table'],22:['P23.png'],23:['arc0','arc1','arc2'],27:['cine280start','cine280end','cine281start','cine281end','cine282start','cine282end'],29:['bed','pipe'],30:['P31.png'],32:['flats','mom']}[pg]||[])]);
 for(let id of set){let i=new Image();i.src='assets/'+id+(id.includes('.')?'':'.jpg');warm.push(i)}
 if(pg===1||pg===12||pg===25||pg===27){preVideo=document.createElement('video');preVideo.preload='metadata';preVideo.src='media/'+({1:'Opening',12:'Lab',25:'Shade',27:'cine280'}[pg])+'.mp4'}else preVideo=null;
}
function show(p,k=0,back=false){
 if(mode)overlayOff();if(paused)freeze(false);stopMedia();pending=[];msg.hidden=true;
 stationFailed=false;let old=pg,prior=step;pg=p;step=k;extra=0;started=false;lock=0;
 if(back){
 if(pg===1)extra=0;
 if(pg===10)extra=2;
 if(pg===13||pg===28||pg===26&&k||pg===30&&k)extra=1;
 draw(true);warmup();return
 }
 draw();warmup();
 if(pg===1)return;
 if(pg===10){wait(10000,()=>{extra=1;draw()});wait(14000,()=>{extra=2;draw()})}
 if(pg===28)play('cine28'+k+'.mp4','cine28'+k+'start',()=>{extra=1;draw(true)});
 if(pg===13||pg===26&&k)play(pg===13?'Lab.mp4':'Shade.mp4',pg===13?'lab0':'shade0',()=>{extra=1;draw(pg!==13)});
 if(pg===30&&k){if(muted){step=0;draw(true)}else playStation()}
 if(pg===35)play('End.m4a');
 let ms=({5:[0,1560,1560,2180],6:[0,2520],9:[0,1580],11:[0,1260],12:[0,1780],14:[0,1250,1250,0],15:[0,950,2750],16:[0,1100,1220,2950],17:[0,0,2410,800,3100,3980],18:[2200,0,4850,0,6440],22:[700,1000,1000],23:[800,800,800,1400],24:[0,1930,1050],25:[0,1920,1920],28:[0,0,0],29:[0,3100],32:[0,1200,1250,1100],33:[0,2230],34:[0,3990]}[pg]||[])[k];
 if(ms)lock=performance.now()+ms;
 if(pg===15&&step||pg===34&&step===1||pg===17&&step===5){screenEl.firstElementChild.insertAdjacentHTML("beforeend",box(-40,-69,1270,1182,"mask-image:linear-gradient(90deg,black 82%,transparent);animation:dissolve .83s both",map(pg===15?(step===1?"field":"low"):pg===17?"miss":"zero",0,0,1270,1182)))}
}
function opening(){startClock();started=true;play('Opening.mp4','open',()=>{extra=1;draw()})}
function next(){
 if(mode){overlayOff();return}
 if(paused){freeze(false);return}
 if(!origin)startClock();if(pg===1&&!started){opening();return}
 if(pg===1&&media){stopMedia();extra=1;draw();return}
 if((pg===13||pg===26||pg===28)&&media){stopMedia();extra=1;draw();return}
 if(pg===30&&media)return;
 if(pg===35&&media){stopMedia();extra=1;draw(true);return}
 if(lock>performance.now()){settle();return}
 if(pending.length){let fn=pending[pending.length-1].fn;pending=[];fn();settle();return}
 if(step<(steps[pg]||0))show(pg,step+1);else if(pg<35)show(pg+1)
}
function prev(){if(mode){overlayOff();return}if(step)show(pg,step-1,true);else if(pg>1)show(pg-1,steps[pg-1]||0,true);else show(1)}
function nav(forward){let now=performance.now();if(now-prevAt<150)return;prevAt=now;forward?next():prev()}
function keys(e){
 let k=e.key.toLowerCase();if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;
 if(e.target?.matches?.('[data-listen]')&&[' ','enter'].includes(k)){e.preventDefault();e.target.click();return}
 if([' ','arrowright','arrowdown','pagedown','enter','arrowleft','arrowup','pageup','backspace'].includes(k)){e.preventDefault();nav([' ','arrowright','arrowdown','pagedown','enter'].includes(k));return}
 if(k==='escape'){if(mode)overlayOff();return}
 if(k==='g'){panel(k);return}
 if(k==='m'){muted=!muted;if(media)media.muted=muted;if(pg===30)listenLabel();flash(muted?'静音':'声音已开启')}
 if(k==='f'){if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>flash('请使用浏览器全屏'));else document.documentElement.webkitRequestFullscreen?.()}
 if(k==='p'&&!mode){freeze(!paused);flash(paused?'暂停':'继续')}
 if(k==='r'){if(pg===30){show(30,1);return}show(pg,pg===28||pg===18&&step===2||pg===26&&step?step:0);if(pg===1)opening()}
 if(k==='home'){show(1);origin=0;totalPause=0;prevAt=-1e3}
}
document.onkeydown=keys;
document.onclick=e=>{if(!mode&&pg===30&&e.target.closest('[data-listen]')){muted=false;show(30,1);return}if(mode){let b=e.target.closest('button');if(b){show(+b.dataset.p);return}overlayOff();return}nav(true)};
document.oncontextmenu=e=>{e.preventDefault();nav(false)};
setInterval(()=>{if(!paused){let now=performance.now();while(pending.length&&pending[0].due<=now)pending.shift().fn()}},32);
show(1);

// Warm the same CSS font faces used on stage while the first shot is waiting.
if(document.fonts) for(const face of ['pen','brush','inkpen'])document.fonts.load('42px '+face,'白昼').catch(()=>{});
