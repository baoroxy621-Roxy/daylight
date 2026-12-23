/* DAYLIGHT / P22–23. The desk and portrait overlays are rebuilt at every
   navigation step. All motion is local to the stage and settles without JS. */
(()=>{
'use strict';
const i='#102627',g='#f6d599',w='#f2ede1',r='#a33824',light='#fffbed';
const enter='cubic-bezier(.19,.68,.21,1)';
const cloth='box-shadow:0 19px 35px #0006,0 3px 8px #0004;';
const grain='background-image:repeating-linear-gradient(80deg,#58330703 0 1px,transparent 1px 3px),linear-gradient(123deg,#fff2,transparent 56%,#75471909 100%);';

const alpha=(delay=.04,d=.45)=>'animation:pp-appear '+d+'s '+delay+'s both;';
const align='transform:translateX(-100%);',ctr='transform:translateX(-50%);';
const anim=`<style>
@keyframes pp-appear{from{opacity:0}to{opacity:1}}
@keyframes pp-arrive{from{opacity:0;transform:translateX(var(--pp-x)) scale(var(--pp-s))}to{opacity:1;transform:none}}
@keyframes pp-recede{0%{opacity:1;transform:none}100%{opacity:0;transform:translateX(-120px) scale(.8)}}
.pp-depart *{animation-delay:-3s!important}
@keyframes pp-mark{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes pp-brush{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
@keyframes pp-rest{from{opacity:1}to{opacity:0}}
@keyframes pp-edge{from{opacity:1;transform:none}to{opacity:0;transform:translateX(var(--pp-edge))}}
@keyframes pp-lintel{from{opacity:1;transform:none}to{opacity:0;transform:translateY(-132px)}}
@keyframes pp-center{from{opacity:1;transform:scaleX(1)}to{opacity:0;transform:scaleX(.08)}}
@keyframes pp-lit{from{opacity:var(--pp-old)}to{opacity:var(--pp-new)}}
@keyframes pp-wire{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes pp-fall{from{opacity:0;transform:translateY(-18px) rotate(1.6deg)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.pp-slide *{animation-duration:.01s!important;animation-delay:0s!important}}
</style>`;
const sheet=(x,y,a,b,z,bg,inner,css='')=>box(x,y,a,b,'color:'+i+';background:'+bg+';transform:rotate('+z+'deg);'+cloth+grain+css,inner);
const brush=(de,d)=>'animation:pp-brush '+d+'s '+de+'s '+enter+' both;';
const mark=(p,de=.39,d=.53,sz=5)=>path(p,r,sz,'stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" style="animation:pp-mark '+d+'s '+de+'s cubic-bezier(.39,.08,.17,.97) both"');
const grid=(a,b)=>box(21,18,a-42,b-36,'background:linear-gradient(#375f5916 1px,transparent 1px),linear-gradient(90deg,#375f5916 1px,transparent 1px);background-size:25px 25px');
const signature=(x,y)=>svg(pencil(7,72,'林叙',79,i,-4),x,y,200,90);
// The archive shares the survey geometry, roads and parcels with P15.
// A second drawing may still be visible as the previous page recedes.
function survey(focus){
 const h=map('archive',-35,-214,620,577).replaceAll('townarchive',focus?'ppFull':'ppEdge');
 const m=focus?svg(mark('M572 583C320 582 96 721 134 888C165 1055 497 1052 665 946C846 833 714 559 540 599',.36,.46,10),-35,-214,620,577,'0 0 1160 1080'):'';
 return box(0,0,534,350,'overflow:hidden;outline:1px solid #45646155',h+m)
}
// Only a graphic symbol for a saved voice message. No audio samples or timings.
function voiceIcon(x,y,width,h){
 let m='';
 for(let j=0;j<59;j++){
  const a=(.11+Math.sin(j*.16)**2*(.30+.58*Math.cos(j*.58)**2))*h/2;
  m+=path('M'+(2+j*(width-4)/58)+' '+(h/2-a)+'v'+2*a,g,3.2);
 }
 return svg(m,x,y,width,h)
}
const mobile=(x,y,z,content)=>box(x,y,392,712,'color:'+w+';background:linear-gradient(150deg,#343735,#1b1a17 81%);box-shadow:inset 0 0 0 3px #64706c,inset 0 0 0 11px #0c1515,0 4px 0 #050a0a,0 22px 38px #0008;border-radius:46px;transform:rotate('+z+'deg)',box(144,22,104,8,'border-radius:4px;background:#071112')+box(137,680,118,5,'border-radius:5px;background:#718381')+content);
const heSide=()=>mobile(-10,261,-5.5,
 pic('he',21,48,350,261,'border-radius:20px 20px 0 0')+
 t(72,330,48,'何秀琴','song')+t(73,402,31,'夜班清洁工')+
 voiceIcon(49,466,294,78)+t(72,555,32,'语音  /  36 天前','gold')+t(72,610,31,'风机吵，睡不着。'));
const heMain=()=>sheet(96,253,701,702,-3.7,light,
 pic('he',19,19,663,551,'object-position:49% 50%')+t(38,580,76,'何秀琴','inkpen')+t(535,619,36,'夜班清洁工','',align))+
 box(718,209,392,712,'transform:scale(1.075);transform-origin:left top',mobile(0,0,4,
 t(197,74,32,'何秀琴','',ctr)+line(38,145,316,'#8fa6a370')+
 t(195,185,31,'语音消息','gold',ctr)+
 t(133,222,119,'36','num',ctr+'color:'+g)+t(199,268,48,'天前','song gold')+
 box(0,370,391,127,brush(.13,.54),voiceIcon(36,0,320,122))+
 t(198,549,39,'风机吵，睡不着。','song',ctr)+line(49,632,294,'#8fa6a34a')));
const linSide=x=>sheet(x,280,373,668,-2.1,'#d4cbb7',
 t(25,29,39,'旧厂区调查底图','song')+line(26,99,318,teal)+box(24,117,534,350,'transform:scale(.60);transform-origin:left top;overflow:hidden',survey(false))+
 sheet(42,283,321,345,5.6,'#f2ede1',pic('lin',12,12,297,250)+t(19,276,39,'林叙','inkpen')+t(298,284,29,'科学老师','',align)));
const linMain=()=>sheet(443,216,1080,790,-1.95,w,
 grid(1080,790)+t(60,48,55,'旧厂区调查底图','song')+t(1017,64,35,'十年前','',align)+line(60,133,958,i,3)+
 box(61,158,534,350,'overflow:hidden',survey(true))+
 t(58,530,52,'厂房停产，日间无人。','inkpen','color:'+r)+
 box(65,613,469,8,brush(.66,.31),svg(path('M0 6Q180 2 464 4',r,4),0,0,469,8))+
 t(65,684,34,'调查签字')+line(225,741,315,i,2)+signature(256,653)+
 sheet(579,183,446,525,5.1,light,pic('lin',15,15,416,407,'object-position:48% 24%')+t(27,440,46,'林叙','inkpen')+t(416,452,32,'科学老师','',align)));
const jingSide=()=>sheet(1556,221,490,765,2.5,'#bfb49e',
 pic('jing',21,22,424,328,'object-position:43% 49%')+t(37,383,52,'徐敬川','inkpen')+t(38,471,32,'供冷运营负责人')+line(36,555,390,i)+t(44,589,33,'七号回路')+t(42,648,42,'试机记录','song'));
const jingMain=()=>sheet(792,225,1020,744,1.7,'#c9baa0',
 sheet(35,22,929,393,-3.4,w,
 t(50,36,52,'七号回路','song')+t(866,53,34,'运行记录','',align)+line(51,124,814,teal,3)+
 t(52,179,34,'申报')+t(46,234,62,'试机检修','song')+
 box(47,327,315,6,brush(.34,.31),svg(path('M0 5Q179 -1 302 3',r,4),0,0,315,6)))+
 sheet(4,396,945,324,-.8,'#f8f2df',
 grid(945,324)+t(49,30,39,'运营方分回路计量明细','song')+line(48,93,770,teal)+t(51,115,34,'向厂区连续输热')+
 t(54,189,105,'4','num red')+t(130,215,53,'小时','song red')+
 svg(mark('M171 188C64 161 7 211 31 270S278 307 261 232Q250 181 148 183',.55,.42,4),0,0,340,320))+
 sheet(468,147,484,562,3.5,light,pic('jing',16,16,452,384,'object-position:50% 48%')+t(30,414,49,'徐敬川','inkpen')+t(32,494,33,'供冷运营负责人')));
const front=[heMain,linMain,jingMain],heading=['她只想睡个好觉','他要复查自己签过的图','谁把日常运行报成了试机？'];
function desk(k){
 const active=(which,css)=>box(0,0,1920,1080,'transform-origin:'+([580,985,1285][which])+'px 580px;'+css,front[which](),which!==k?"pp-depart":"");
 const arrive=(x,scale,d=.71)=>'--pp-x:'+x+'px;--pp-s:'+scale+';animation:pp-arrive '+d+'s '+enter+' both;';
 const outer=(a,css='')=>box(0,0,1920,1080,css,a);
 let s=pic('table',0,0,1920,1080,'opacity:.18;filter:grayscale(.4) blur(3px);mix-blend-mode:luminosity')+outer('','background:linear-gradient(#130d0975,transparent 44%,#160f0a40)');
 const retire='animation:pp-rest .24s both;';
 const header=n=>t(103,57,71,heading[n],'song')+t(1810,86,34,'人物塑造　 /　 '+['何秀琴','林叙','徐敬川'][n],'gold',align);
 if(k<2)s+=jingSide();
 if(k)s+=outer((k===1?linSide(1160):jingSide())+header(k-1),retire);
 if(k>0)s+=outer(heSide(),k===1?alpha(.14,.42):'');
 if(k!==1)s+=outer(linSide(k===0?1160:397),k===2?alpha(.12,.5):'');
 if(k)s+=active(k-1,'animation:pp-recede .49s '+enter+' both;');
 s+=active(k,k?arrive(315,.75):'animation:pp-fall .66s '+enter+' both;');
 return s+outer(header(k),alpha(k?.14:0,.33))
}
pages[22]=k=>anim+box(0,0,1920,1080,'isolation:isolate;background:url(assets/afterhours.png) center/cover;color:'+w,desk(k),'pp-slide');
// P23. The full-bleed art never changes scale or position. The edges carry
// the supporting cast. Each step draws only the relationships being discussed.
const outerMasks=exit=>{
 const panel=(x,dir)=>box(x,0,424,1080,'background:url(assets/afterhours.png) '+(-x)+'px 0 /1920px 1080px;filter:brightness(.8) saturate(.75);mask-image:linear-gradient('+(x===0?'90deg':'270deg')+',black 0%,black 96%,#000e);'+(exit?'--pp-edge:'+dir+'px;animation:pp-edge .85s .12s '+enter+' both':''));
 const mullion=box(865,0,190,1080,'background:url(assets/afterhours.png) -865px 0/1920px 1080px;filter:brightness(.8) saturate(.75);'+(exit?'animation:pp-center .79s .1s '+enter+' both':''));
 const top=box(0,0,1920,167,'background:url(assets/afterhours.png) 0 0/1920px 1080px;filter:brightness(.8) saturate(.75);mask-image:linear-gradient(180deg,black 0 44%,#000c 65%,transparent);'+(exit?'animation:pp-lintel .79s .1s '+enter+' both':''));
 const fadeout=box(0,0,1920,1080,'background:url(assets/afterhours.png) 0 0/1920px 1080px;filter:brightness(.8) saturate(.75);mask-image:linear-gradient(180deg,black 0%,transparent 26%,transparent 40%,#0007 48%,#000e 65%,black 74%);'+(exit?'animation:pp-rest .97s .1s both;':''));
 return panel(0,-420)+panel(1496,420)+mullion+top+fadeout
};
const focus=[[1,1,.48,.48],[.48,.48,.48,1],[.48,.48,1,1]];
const side=(k,j,exit=false)=>{
 const x=[89,1565,89,1565][j],y=j<2?218:667;
 const image=['he','xu','jing','lin'][j],name=['何秀琴','许兰、许夏','徐敬川','林叙'][j];
 const v=focus[k][j],prev=focus[Math.max(k-1,0)][j];
 let css=exit?'opacity:'+v+';':'--pp-old:'+prev+';--pp-new:'+v+';animation:pp-lit .52s both;';
 let photo=pic(image,0,0,266,187,'object-position:50% 28%');
 return box(x,y,266,261,css,photo+t(133,205,42,name,'song',ctr));
};
const duoNames=()=>t(635,594,64,'陈晚','song',ctr+'text-shadow:0 2px 10px #021315aa;')+t(1285,594,64,'陈小满','song',ctr+'text-shadow:0 2px 10px #021315aa;');
const rule=(d,x,y,wait=0)=>svg(path(d,g,3,'pathLength="1" stroke-dasharray="1" style="animation:pp-wire .58s '+wait+'s '+enter+' both"')+'<g style="'+alpha(.38+wait,.2)+'">'+circle(x,y,6,g)+'</g>');
const rel=(x,y,c,sz=37)=>t(x,y,sz,c,'gold',ctr+'text-shadow:0 3px 8px #041517;'+alpha(.28,.49));
function edges(k){
 if(!k)return rule('M182 494V564H480V623H545',545,623)+rel(305,494,'邻居与同事')+
  rule('M1738 494V564H1440V623H1410',1410,623,.07)+rel(1615,494,'接送与寄宿')+
  rule('M635 697V911H812',812,911)+rule('M1285 697V911H1108',1108,911,.09)+
  rel(730,837,'还在睡觉')+rel(1200,837,'去许家')+t(958,870,54,'下午三点','song',ctr+alpha(.32,.45));
 if(k===1)return rule('M1562 766H1285V697',1285,697,.07)+rel(1455,702,'指导研究')+
  rule('M635 697V911H812',812,911)+rule('M1285 766V911H1108',1108,911,.09)+
  rel(730,837,'夜班清洁')+rel(1190,837,'白天上课')+t(958,881,39,'澄明实验学校','song',ctr+alpha(.32,.45));
 return rule('M783 766H361',361,766,.17)+rel(483,790,'执行停机')+
  rule('M1561 766H1137',1137,766)+rel(1437,790,'报请复核')+
  t(960,727,55,'主管部门','song',ctr+alpha(.1,.56))+
  t(960,857,68,'决定停机','song gold',ctr+alpha(.29,.49));
}
function relationship(k,exit=false){
 const title=n=>t(100,32,66,['谁来接小满放学？','谁带小满做研究？','谁能让风机停下？'][n],'song',alpha(.11,.37));
 let parts=duoNames()+title(k);
 for(let j=0;j<4;j++)parts+=side(k,j,exit);
 return outerMasks(exit)+((k&&!exit)?box(0,0,1920,1080,'animation:pp-rest .17s both;',title(k-1)+edges(k-1),'pp-depart'):'')+box(0,0,1920,1080,exit?'animation:pp-rest .42s both':'',parts+edges(k),exit?'pp-depart':'')
}
function wishes(){
 const shade=box(0,551,1920,529,'background:linear-gradient(180deg,#1b130a00,#150f0bf7);'+alpha(.1,.59));
 const finale=box(0,0,1920,1080,alpha(.68,.68),
  t(105,733,68,'陈晚','brush gold')+t(1805,733,68,'陈小满','brush gold',align)+
  t(110,848,82,'愿你能离开旧城','song')+t(1809,848,82,'想让家里凉一点','song',align)+
  line(956,810,2,g,163));
 return shade+relationship(2,true)+finale
}
pages[23]=k=>anim+box(0,0,1920,1080,'background:#211b15;color:'+w,pic('P23.png')+(k<3?relationship(k):wishes()),'pp-slide');
})();
