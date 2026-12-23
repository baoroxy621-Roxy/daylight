'use strict';
const steps={5:3,6:1,9:1,11:1,12:1,14:3,15:2,16:3,17:5,18:4,22:2,23:3,24:2,25:2,26:1,28:2,29:1,30:1,32:3,33:1,34:1};
const keyart='open poster kitchen noon street night threshold study day shelter letter closed lab0 cart flats pipe regret mom shift man xu he P23.png arc0 street shade0 bagdetail lab1 hand bed P31.png section flats flats noon'.split(' ');
const lightPages=[8,11,15,16,20,21,24,29,32,34];const pages={};

function shot(p,k=0,extra=0){
 return '<section class="'+((lightPages.includes(p)&&!(p===16&&k===3)||p===17&&k>=4)?'light':'')+'" data-scene="'+p+'" data-beat="'+k+'">'+pages[p](k,extra)+'</section>'
}
const endAlign='transform:translateX(-100%)',mid='transform:translateX(-50%)';
const small=(x,y,label,c=teal)=>t(x,y,32,label,'','color:'+c);
const timeType=(x,y,v,size=98,cl='')=>t(x,y,size,v,'num '+cl);
const wiper=(n,dir='wipe',dur=1.35)=>'animation:'+dir+' '+dur+'s cubic-bezier(.33,.1,.12,1) both';
const veil=(c,css='')=>box(0,0,1920,1080,'background:'+c+';'+css);
const edge='linear-gradient(0deg,#071513ed,transparent 42%)';
const leaf='linear-gradient(90deg,#051612ef 0%,#061313aa 24%,transparent 57%)';
const center=(x,y,z,s,c='song',css='')=>t(x,y,z,s,c,mid+';'+css);
const right=(x,y,z,s,c='song',css='')=>t(x,y,z,s,c,endAlign+';'+css);
pages[1]=(k,e)=>pic(e?'poster':'open');
pages[2]=()=>pic('poster')+fade(center(450,766,40,'包容　尚奕辰','sh','letter-spacing:9px')+line(422,781,1,'#f8eac9',32),1.14,.16);
pages[3]=()=>pic('kitchen')+veil('linear-gradient(90deg,#0b1615ee,#0816169c 28%,transparent 50%),linear-gradient(0deg,#090f0dda,transparent 22%)')+
 t(108,95,33,'近未来气候科幻　／　动画长片','gold')+t(94,220,89,'一所白昼学校','brush','letter-spacing:3px')+
 t(108,403,39,'在临江，孩子们凌晨两点放学。<br>夜班清洁工陈晚盼着女儿<br>有一天能迎着太阳去上学。<br><br>小满入学几周后，<br>家门口那条街越来越热。','song','line-height:1.66')+
 ['故事大纲','人物塑造','影片风格','创作阐释'].map((l,i)=>box(110+i*363,941,338,80,'animation:appear .73s '+i*.18+'s both',timeType(0,6,'0'+(i+1),37,'gold')+t(60,0,34,l,'song'))).join('')+right(1812,936,34,'拟定片长　122 分钟','sh');
function noonBase(){
 return pic('noon')+pic('noon',0,0,1920,1080,'clip-path:ellipse(23% 5% at 26% 66%);animation:heat 1.35s ease-in-out 4 alternate;filter:blur(1.5px)')+box(0,0,1920,1080,'animation:appear .24s 2.75s both',svg(circle(1419,383,13,'#231e17')+circle(1418,426,10,'#5effdb')+circle(1418,426,17,'#40ffa94f')+circle(1418,426,25,'#5bffcb20')));
}
function linesOfStreet(){
 let wires=['M151 281C290 285 461 241 671 158','M151 286C311 291 515 223 673 169','M151 292C314 296 508 232 670 176'];
 let pole='M173 550L174 388Q174 379 187 375L233 364L241 366 238 371 189 377Q177 379 177 390L178 550Z';
 let brush='M115 313L136 330 140 558H115Z M555 383L578 367 587 335 624 307 660 290 695 176 914 137V641H298L435 486 511 466Z';
 return svg('<defs><clipPath id="overhead"><path d="'+pole+' '+brush+'"/></clipPath></defs><image href="assets/noon.jpg" width="1440" height="810" clip-path="url(#overhead)" preserveAspectRatio="xMidYMid slice"/>'+wires.map(d=>path(d,'#5035279c',1.34)).join(''),0,0,1920,1080,'0 0 1440 810')
}
function fortyNine(){
 let fig='<defs><linearGradient id="baked" x2="0" y2="1"><stop stop-color="#713b22"/><stop offset=".57" stop-color="#9e4c2d"/><stop offset="1" stop-color="#aa653e" stop-opacity=".68"/></linearGradient></defs>'+
 '<g fill="url(#baked)" fill-rule="evenodd"><path d="M122 0H193V268H219V309H193V398H141V309H0V269ZM51 268H141V66Z"/><path d="M244 113Q244 -5 339 -5T434 113V278Q434 402 339 402Q254 402 246 310V288H298V308Q304 357 339 357Q382 357 382 282V216Q363 245 320 245Q244 245 244 143ZM296 147Q296 202 339 202Q382 202 382 147V96Q382 41 339 41Q296 41 296 96Z"/></g>'+
 '<circle cx="478" cy="19" r="17" fill="none" stroke="#743c28" stroke-width="8"/><path d="M564 35V28Q564 6 540 6Q516 6 516 28V90Q516 113 540 113Q564 113 564 90V82" fill="none" stroke="#743c28" stroke-width="12"/>';
 return box(201,221,640,450,'mix-blend-mode:multiply;opacity:.92;transform-origin:0 100%;animation:inkIn .87s both',svg(fig,0,0,640,450,'0 -10 579 418'))
}
pages[4]=(k,e)=> noonBase()+(e?veil('linear-gradient(0deg,#26180fb8,transparent 28%)')+t(99,850,154,'49','num sh')+t(241,863,60,'°C','num sh')+line(343,885,2,'#fff2d6',111)+t(404,876,48,'临江，正午。','song sh')+t(406,960,30,'01　故事大纲','gold'):fortyNine()+linesOfStreet()+veil('linear-gradient(0deg,#281c18be,transparent 24%)')+t(106,908,59,'临江，正午。','song sh')+chapter(1480,944,'01','故事大纲',paper));
pages[9]=k=>plant(k);
pages[13]=(k,e)=>pic(e?'labEnd':'lab0')+(e?fade(veil('linear-gradient(0deg,#0c100fe0,transparent 35%)')+t(110,813,40,'小满把给妈妈画的路线，做成了测温课题。','pen gold sh')+t(106,896,57,'小满和许夏通过初评。两周后，联合培养终审。','song sh'),1.3,6):'');
pages[31]=()=>pic('P31.png')+veil('linear-gradient(0deg,#14120fec 0%,#1e1a1566 18%,transparent 43%),linear-gradient(180deg,#0711126e,transparent 16%)')+chapter(101,77,'04','创作阐释',paper)+fade(center(961,748,102,'她们之间，隔着一个早晨。','inkpen sh','letter-spacing:3px')+right(917,947,35,'白天　　小满','gold')+line(951,955,1,gold,36)+t(997,947,35,'凌晨　　陈晚','gold'),1.48,1.15);


pages[5]=k=>{
 const to=[0,918,2028,2790],at=to[k],dx=at-to[Math.max(0,k-1)];
 const row=['18:00','22:00','02:00','05:00'],name=['傍晚开工','夜市正盛','凌晨放学','清晨闭店'];
 let still=pic('street',0,0,4710,1570,'filter:brightness('+[.98,1.05,.96,.75][k]+')');
 if(k===3)still+=Array.from({length:8},(_,i)=>box(4069,562+37*i,586,36,'background:linear-gradient(#42433f,#2d2c2b 63%,#141d1a);animation:swing .53s '+(1.02+.085*i)+'s both;transform-origin:top')).join('');
 let wall=box(-at,-429,4710,1570,'--x:'+dx+'px;animation:cross 1.56s cubic-bezier(.47,.02,.18,1) both',still);
 return wall+veil('linear-gradient(transparent 59%,#08151798 74%,#0b191bf7 97%),linear-gradient(115deg,'+['#ffaf4830','#de720e17','#0d344c2b','#7cb3cb21'][k]+',transparent 72%)')+
 row.map((v,i)=>box(120+i*454,805,332,231,'color:'+(i===k?'#ffdfa5':'#dbdfd6'),line(0,14,317,'#f5deac73',2)+(i===k?box(0,12,318,5,'background:'+gold+';transform-origin:left;animation:measure 1.3s both'):'')+timeType(0,i===k?33:63,v,i===k?110:72)+t(0,163,35,name[i],'song'))).join('')
};
pages[6]=k=>{
 const skyline=(im,css='')=>box(0,0,1920,1080,css,pic(im,0,0,1920,1080,'object-position:67% 50%')+veil('linear-gradient(25deg,#071615d9,transparent 51%)'));
 return skyline('night')+(k?skyline('day','animation:dawn 2.25s cubic-bezier(.43,0,.27,1) both'):'')+
 timeType(107,664,k?'12:00':'02:00',184,'sh')+t(115,892,53,k?'沿河路睡了。穹顶里刚下课。':'两岸的灯都亮着。','song sh')+
 (k?fade(svg(path('M1454 288V146H1733','#473e2c',3)+circle(1454,288,8,ink))+right(1736,72,38,'穹顶校园','ink','text-shadow:0 0 9px white'),.62,1.9):'')
};
pages[7]=()=>pic('threshold')+veil('linear-gradient(0deg,#042021a8,transparent 28%),linear-gradient(145deg,#ffda8233,transparent 59%)')+
 t(90,273,61,'通往白天的路','song','color:#3d2d20;letter-spacing:6px')+t(91,401,35,'最晒的，是等车那几分钟。','ink')+
 t(1060,923,39,'穹顶里，从家到学校，一路都有连廊。','song sh');
function stock(css=''){
 return box(0,0,1920,1080,css,'','windowPaper')
}
function printPhoto(name,x,y,w,h,angle=0,py=40,tail=''){
 return box(x,y,w,h,'transform:rotate('+angle+'deg);background:#fffbed;box-shadow:0 3px 5px #513d293b,6px 15px 27px #21160438',pic(name,14,14,w-28,h-(tail?102:28),'object-position:50% '+py+'%')+(tail?t(31,h-74,34,tail,'song ink'):''))
}
pages[8]=()=>stock()+pic('study',0,0,1920,635)+veil('linear-gradient(120deg,#0a211d88,transparent 27%)')+t(94,80,60,'澄明实验学校','song sh','color:'+paper)+
 box(119,578,610,416,'background:#fffae9;transform:rotate(-3deg);box-shadow:1px 9px 18px #281c0933',crop('study',16,16,578,301,5,.452,.566)+t(36,330,42,'探头放在幼苗旁边。','pen ink','letter-spacing:2px'))+
 svg(path('M852 350C789 389 772 465 683 573',paper,3)+circle(850,349,9,gold)+path('M670 550L680 578L711 567',paper,3))+
 t(844,703,57,'同一刻，校内外差几度？','song')+t(848,826,37,'小满能连测几周，跟大学老师一起看数据。<br>联合培养终审，要求连续、完整的测温记录。','','line-height:1.83');
pages[10]=(_,e)=>e===2?box(0,0,1920,1080,'background:#070907',center(960,486,75,'九十七天前','song rise','letter-spacing:10px;animation-delay:1s')):e?pic('hand'):pic('shelter')+veil('linear-gradient(230deg,#101b1b95,transparent 30%)')+timeType(1469,125,'11:47',122,'sh');
function notebook(x,y,w,h,deg,cropped=false){
 let folds=box(0,0,w,h,'background:linear-gradient(91deg,transparent 48%,#61401c15 49.8%,#fffbeeac 50%,transparent 51.5%),linear-gradient(-.6deg,transparent 35%,#633b1b12 36.75%,#fffee284 36.95%,transparent 38%)');
 let marks=svg(pencil(244,149,'给妈妈的路',72,ink,-4)+pencil(205,250,'多走一段',49,red,-5)+(cropped?'':pencil(696,1040,'这里凉快',53,penGreen,-6))+path('M729 969Q742 893 713 867M701 896L713 864L747 881',penGreen,4)+path('M219 178L599 153',red,3),0,0,w,h,'0 0 1160 1080');
 return box(x,y,w,h,'background:#eee6d3;transform:rotate('+deg+'deg);box-shadow:0 2px 5px #3a251788,9px 19px 29px #25160741;border:12px solid #f5eed9',map('pencil',0,0,w-24,h-24,cropped)+marks+folds)
}
const penGreen='#345749';
pages[11]=k=>{
 let a=box(123,81,969,913,'background:linear-gradient(120deg,#fffbef,#ede4cf);box-shadow:0 8px 20px #25170485;transform:rotate(-3deg)',small(80,84,'澄明实验学校',red)+line(81,153,791,red,3)+t(78,233,80,'录取通知书','song')+t(81,419,38,'陈小满同学：<br>你已获我校免费专项学位。<br>可申请校方支持的家庭寄宿。','','line-height:1.86')+line(80,715,788,teal)+right(862,761,41,'澄明实验学校'));
 return pic('letter')+veil('linear-gradient(110deg,transparent 29%,#130d068f 74%)')+(k?a:'')+box(106,68,1021,944,'transform-origin:0 50%;'+(k?'animation:pageTurn 1.26s var(--ease) both':''),notebook(0,0,1008,937,-4))+
 box(1224,599,610,457,'color:'+paper,small(0,0,k?'澄明实验学校':'小满的测温本',gold)+t(-4,80,60,k?'下午三点放学':'多走一条巷子',k?'song sh':'pen sh')+t(0,219,37,k?'公交还没开，妈妈还在睡。<br>谁来接小满？':'抄近路，地上烫脚。<br>妈妈下班走这边，有树荫。','sh','line-height:1.75'))
};
// P12. The closed and open plates share the desk edge. Borrow only the sunlight on its top.
pages[12]=k=>{
 const tabletop=pic('openclass',0,0,1920,1080,'clip-path:polygon(265px 710px,518px 651px,1035px 667px,911px 735px,269px 714px);mask-image:linear-gradient(112deg,transparent 26%,#000 32%,#000 38%,transparent 49%);');
 const light=veil('radial-gradient(ellipse 455px 160px at 562px 702px,#ffcf7029,transparent),radial-gradient(ellipse 96px 520px at 391px 325px,#ffdf893d,transparent)','mix-blend-mode:screen');
 const room=pic('closed')+tabletop+light+veil('radial-gradient(ellipse 1010px 630px at 31% 66%,transparent 23%,#17160f36 70%,#0f110ecc 140%)');
 const plate=k?pic('openclass')+veil('radial-gradient(ellipse 1420px 870px at 31% 60%,transparent 30%,#271f1747 100%)')+box(0,0,1920,1080,'mask-image:linear-gradient(96deg,#000 43%,transparent 57%);mask-size:250% 100%;mask-repeat:no-repeat;animation:classLight 1.78s cubic-bezier(.36,.25,.21,1) both',room):room;
 return box(0,0,1920,1080,'transform-origin:33% 65%;transform:scale(1.055);isolation:isolate',plate)+(k?'':veil('linear-gradient(0deg,#10130fd1,transparent 29%)')+t(107,902,47,'新同学许夏一家，愿意接小满寄宿。','song sh'));
};
pages[14]=k=>{
 const c=['何秀琴没来上班。','电话没人接。','声音是从窗外来的。','风机还在转。'][k];
 let a=pic('cart')+veil('linear-gradient(90deg,transparent 43%,#0a1919b5 77%)');
 if(k===1||k===2)a+=box(0,0,1920,1080,wiper(k,'cover',1.08),pic(k===1?'bed':'pipe',723,0,1197,1080,'mask-image:linear-gradient(90deg,transparent,black 30%);object-position:58%')+veil('linear-gradient(-25deg,#091d1afc 2%,transparent 65%)'));
 if(k===3)a+=box(1030,137,745,391,'transform:rotate(-4deg);background:'+paper+';box-shadow:8px 9px 25px #0009;'+wiper(k,'hang',.78),small(53,56,'7号应急散热站　／　投诉答复',red)+line(54,133,634,red)+t(52,179,53,'应急排热许可','song ink')+t(54,280,35,'登记状态　　有效','ink'));
 return a+small(1100,602,['陈晚的夜班搭档','何秀琴家','第二天正午','第一次投诉'][k],gold)+t(1094,691,67,c,'song sh')+t(1100,853,37,['','邻居进屋时，她已失去意识。<br>严重热暴露，病因待查。','陈晚沿着旧管道，<br>找到了七号应急散热站。',''][k],'sh','line-height:1.6')
};


function atlas(mode,extra=''){
 let base=map(mode,0,0,1270,1182);
 return stock()+box(-40,-69,1270,1182,'mask-image:linear-gradient(90deg,black 82%,transparent);'+extra,base)+
 svg(path('M129 202V113L116 145L129 137 142 145 129 113',teal,3)+st(129,96,'北',27,teal))
}
const keyLine=(label,at=202)=>small(1230,at,label,red);
pages[15]=k=>{
 let sheet=atlas(['field','low','zero'][k]);
 if(k===0)return sheet+keyLine('科学课　／　手绘测温图')+t(1223,327,74,'最热的几栋楼','song')+t(1229,498,50,'小满家就在其中。','pen')+svg(pencil(1241,811,'这里最烫',62,red,-5)+pathdraw('M1230 849Q1378 808 1511 820',red,3))+t(1231,910,34,'沿河路　／　旧厂区住宅','muted');
 return sheet+keyLine('排热风险评估　／　旧厂区')+(k===1?t(1222,327,78,'低风险','song')+t(1233,567,38,'林叙老师调出评估图。<br>最热的几栋楼，全在灰区。','','line-height:1.78'):t(1228,332,49,'日间常驻人数','song')+timeType(1224,405,'0',282,'red')+t(1199,789,85,'“那我妈呢？”','pen rise','animation-delay:1.98s'))
};
pages[16]=k=>{
 if(k===3)return plant(2);
 if(!k)return atlas('survey')+printPhoto('pipe',1156,128,635,432,3,39,'7号应急散热站　／　旧厂区')+keyLine('林叙当晚报请复核',621)+t(1228,709,62,'热风吹向哪儿？','song')+t(1231,815,36,'厂门口通风，住宅楼后背风。<br>风机一停，楼后就凉了些。','','line-height:1.62');
 let dates=box(114,267,1677,246,'',svg(path('M28 94H1635',ink,3)+Array.from({length:37},(_,i)=>path('M'+(28+44.64*i)+' 93v'+(i%6===0?29:12),teal,2)).join('')+pathdraw('M1099 94H1635',red,9)+[28,1099,1635].map(x=>circle(x,94,10,red)).join(''))+
 timeType(6,-24,'36',95,'red')+t(106,13,40,'天前')+timeType(1077,-24,'12',95,'red')+t(1167,13,40,'天前')+t(1562,15,37,'今天')+t(9,147,34,'何秀琴留下语音')+t(1078,147,34,'应急许可生效','red'));
 let ledger=box(701,568,1055,400,'transform:rotate(1.5deg);background:#fff9e8;box-shadow:5px 10px 20px #44281240;'+wiper(1,'hang',1.22),small(55,52,'复核组调取的运营方分回路计量明细',red)+line(55,125,924,teal)+t(57,164,35,'语音发出那天下午，七号回路向厂区排热')+t(57,264,49,'连续运行','song')+timeType(603,189,'4',129,'red')+t(714,255,44,'小时')+svg(pathdraw('M845 199C700 149 565 176 557 257S712 362 835 318Q984 267 834 182',red,4)));
 return stock()+t(106,77,70,'许可生效前，风机就响了？','song')+dates+printPhoto('he',139,549,490,445,-4,26,'何秀琴　／　夜班清洁工')+
 (k===1?t(786,660,55,'“风机吵，睡不着。”','pen')+t(788,803,40,'比许可早了 24 天。会不会只是试机？','muted'):ledger)
};
pages[17]=k=>{
 if(!k)return pic('regret')+veil('linear-gradient(60deg,#0e1a1bdf,transparent 57%)')+t(78,580,70,'“早知道我就不举手了。”','pen sh','transform:rotate(-1.7deg)')+t(108,808,36,'她还能留在澄明。<br>可测温一断，两个人都赶不上这轮终审。','sh','line-height:1.67');
 if(k===1)return pic('table',0,0,1920,606,'object-position:50% 41%')+pic('bed',0,604,1920,476,'object-position:50% 66%;filter:brightness(.73)')+veil('linear-gradient(transparent 30%,#100e0b94 50%,#14120ff2 56%,transparent 89%)')+center(960,477,149,'12:00 — 14:00','num gold sh')+center(960,388,37,'许兰的联名信　　未来两周，每天正午补冷两小时','pen sh')+center(960,697,49,'实验楼最缺冷气的两小时，正是陈晚睡得最沉的时候。','song sh');
 if(k===2)return pic('study',0,0,1920,1080,'object-position:90% 50%;filter:brightness(.77)')+veil('linear-gradient(90deg,#201b17f7,#211c17dc 48%,transparent 83%)')+small(110,118,'正午高峰，商场停冷也补不上缺口。',gold)+t(106,231,73,'主管部门叫停七号站违规排热','song')+
 [ ['生态实验区','停冷','无法恒温，实验中断。'],['教室与体育馆','保留基本降温','可供居民临时避暑。'] ].map(([s,v,h],i)=>box(114,473+i*234,864,191,'animation:appear .87s '+(.32+i*.6)+'s both',line(0,0,853,'#e9dfbe78')+t(0,37,45,s,'song')+t(348,37,45,v,'song gold')+t(350,125,34,h))).join('');
 if(k===3)return pic('bed')+veil('linear-gradient(0deg,#151713f0,transparent 72%)')+small(111,625,'次日清晨　／　旧厂区住宅',gold)+t(105,707,74,'风机停了，楼里还热着。','song sh')+t(112,863,39,'住宅楼的降温设备又坏了。陈晚在路口等安置车。','sh');
 let a=k===4;
 return atlas(a?'miss':'bus')+keyLine('疏散调度　／　旧厂区',135)+t(1227,249,61,a?'没有车开进厂区':'安置车转进了厂区','song')+t(1231,450,44,a?'待疏散人数　0':'调度核实后，改派车辆。','song red')+
 t(1231,582,37,a?'风险图上的错误已经上报。<br>派车名单还在用旧数据。':'林叙交上现场核查记录。<br>安置车先接已核实的居民。<br>没敲开的门，记为待查。','','line-height:1.7')+
 (a?'':line(1233,787,543,teal)+t(1234,831,35,'陈晚另找返程班车，<br>接还没到家的夜班工人。','muted','line-height:1.7'))
};
pages[18]=k=>{
 if(!k)return pic('shelter')+pic('unfold',0,0,1920,1080,'animation:dissolve .65s 1.54s both');
 if(k===1)return pic('mom');
 if(k===2)return pic('mom')+pic('shadow',0,0,1920,1080,'mask-image:linear-gradient(110deg,black calc(var(--edge) - 3.3%),transparent calc(var(--edge) + 3.3%));animation:fabric 3.56s 1.26s cubic-bezier(.42,.04,.47,1) both')+pic('hand',0,0,1920,1080,'animation:cut 1.51s both');
 const l='mask-image:linear-gradient(90deg,transparent,black 19%);object-position:40%;';
 return pic('present',0,0,1220,1080,'object-position:53% 50%')+pic('windowsday',969,0,951,1080,l)+(k===4?pic('flats',969,0,951,1080,l+'animation:appear 2.74s both'):'')+veil(edge)+t(95,804,65,'一年后','song')+t(99,943,35,'澄明夜课　／　小满的回访记录','gold')+t(1143,829,45,k===4?'凌晨，还是那栋楼。':'正午，没人应门。','song')+(k===4?fade(t(1112,902,76,'“绕一点，凉快。”','pen gold sh'),.8,5.6):'')
};


pages[19]=()=>pic('shift')+veil('linear-gradient(105deg,#04151390 4%,transparent 61%),radial-gradient(ellipse at 70% 37%,#f1a84210,transparent 39%)')+chapter(109,111,'02','人物塑造',gold)+t(86,266,193,'陈晚','brush','letter-spacing:11px;transform:rotate(-3deg)')+t(112,545,35,'38 岁　／　澄明夜班清洁工','gold')+t(107,738,43,'她盼女儿能白天上学。<br>可她也忘不了那辆空车。','song','line-height:1.55');
function portrait(){
 const silhouette='M169 750L146 718 155 692Q127 688 129 658L159 606Q93 605 89 543L106 505Q104 458 133 427L137 414Q117 355 151 343L161 342 168 327Q174 322 187 341L197 372Q222 318 262 314L271 299Q252 299 229 268L222 299Q188 285 184 249Q169 182 219 113Q310 40 370 141Q406 208 365 270L341 277 352 291Q374 260 398 310L444 332Q458 344 463 374Q540 455 532 533L537 585 535 612 541 641 525 666Q517 754 410 736L413 752Z';
 let cable='M160 343L135 312Q101 254 111 297L138 350 144 338 117 295Q112 271 123 284L137 303 146 293 179 334Z';
 return box(894,-79,899,1201,'filter:drop-shadow(-12px 6px 12px #12251c36)',svg('<defs><clipPath id="outline"><path d="'+silhouette+' '+cable+'"/></clipPath></defs><image href="assets/man.jpg" width="560" height="748" clip-path="url(#outline)"/>',0,0,899,1201,'0 0 560 748'))
}
pages[20]=()=>stock()+pic('day',790,0,1130,1080,'mask-image:linear-gradient(110deg,transparent 16%,#000b);object-position:94% 50%;filter:sepia(.4)')+notebook(54,447,821,767,-10,true)+
 t(89,49,134,'陈小满','brush','transform:rotate(-2deg)')+small(544,134,'12 岁　／　澄明寄宿生',red)+t(105,235,48,'妈妈下班走哪条路凉快？<br>晚点走，能差几度？','pen','line-height:1.44;transform:rotate(-1deg)')+portrait()+
 svg(pathdraw('M723 669Q844 557 941 556T1134 483',red,3)+circle(1134,483,7,red)+pencil(819,479,'测温记录',43,red,-6));
pages[21]=()=>{
 let road='M1067 575H1195Q1260 575 1306 480T1441 381H1726',second='M1195 575Q1260 576 1306 677T1441 776H1528';
 return stock()+box(0,0,1920,1080,'opacity:.18;mask-image:linear-gradient(90deg,black,transparent 84%)',map('archive',-165,-152,1600,1490))+printPhoto('xu',107,127,789,802,-5,45,'许兰与女儿许夏　／　小满的寄宿家庭')+
 t(988,79,64,'如果转学，谁来接？','song')+t(993,190,36,'许兰想让两个孩子一起做完实验。','muted')+
 svg(path(road,'#cecbba',34)+path(second,'#cecbba',34)+path(road,'#fff9ec',24)+path(second,'#fff9ec',24)+pathdraw(road,teal,6)+pathdraw(second,red,6)+path('M1528 776H1741',red,5,'stroke-dasharray="9 15"')+circle(1726,381,14,teal)+circle(1067,575,12,ink))+
 timeType(993,448,'15:00',80,'red')+t(1005,628,35,'放学')+small(1394,292,'许夏')+t(1395,431,42,'家里有人来接。','song')+small(1398,680,'小满',red)+t(1396,839,42,'得另找寄宿家庭。','song')
};
pages[29]=k=>!k?pic('hand',0,0,1175,1080,'object-position:61% 50%')+pic('shadow',830,0,1090,1080,'object-position:65%;mask-image:linear-gradient(100deg,transparent 15%,black 36%);animation:appear 1.42s .35s both')+veil(edge)+
 t(104,760,38,'十一点四十七分','gold')+t(1096,760,38,'倒叙结束，回到同一刻','gold')+t(100,845,60,'手刚抬起，镜头切走。','song','color:'+paper)+t(1092,845,60,'小满替妈妈拉上窗帘。','song','color:'+paper):atlas('miss')+keyLine('第二次看见零',151)+t(1224,302,63,'车还没到路口，<br>我们就知道<br>它不会拐弯。','song','line-height:1.5')+t(1229,805,43,'我们认得这栋楼了。','pen red');
pages[30]=(k,e)=>{
 let graph=WAVE.map((v,i)=>path('M'+(123+i*9.35)+' '+(904-101*v)+'v'+(v*202+1),'currentColor',4.5)).join('');
 return pic(e?'pipe':'bed')+veil('linear-gradient(0deg,#061617fa,transparent 48%)')+t(112,684,56,k?e?'风机旁':'隔着卧室的墙':'听窗外。','song sh')+box(0,0,1920,1080,"color:#b8c7bf62",svg(graph))+box(0,0,1920,1080,'color:'+gold+';'+(k?'animation:wipe 5s linear both':'opacity:0'),svg(graph))+
 svg(path('M110 905H1814','#f7e8cc70',1))
};


pages[32]=k=>{
 const title=['穹顶下的凉气','正午的两岸','地图停在十年前','如果妈妈也上白班'][k];
 const note=['七号支路把实验楼的热排到陈晚家窗外。','小满的实验需要恒温。陈晚下了夜班，得睡个整觉。','厂房早改成了住宅，系统还以为白天没人。','如果母女都在白天出门，卧室也许真是空的。'][k];
 let s=stock()+pic('section',0,212,1920,640,'mask-image:linear-gradient(transparent,black 9%,black 89%,transparent 100%)');
 let ptr=(x,y,l)=>svg(path('M'+x+' '+y+'V173',teal,2.7)+circle(x,y,8,ink))+center(x,122,32,l,'muted');
 let overlay='';
 if(!k){
 let tube=(p,c,tip)=>path(p,'#092329d9',18)+pathdraw(p,c,10)+path(tip,c,8);
 overlay=svg(tube('M1613 697V738Q1613 749 1592 749H880','#f4c578','M1210 734L1187 749L1210 764')+tube('M882 749H811V546','#ff8160','M796 645L811 624 826 645')+tube('M761 546V780H884','#b1d1bd','M821 766L843 780L821 794')+tube('M884 780H1553V691','#80ddec','M1187 765L1210 780L1187 795')+'<rect x="855" y="719" width="87" height="88" fill="'+ink+'" stroke="'+paper+'" stroke-width="3"/>'+path('M869 737H926M869 750H926M869 763H926M869 776H926M869 789H926',paper,5)+path('M899 714V655H1070',ink,3)+'<text x="1035" y="630" font-size="35" text-anchor="middle" fill="#0d2024" stroke="#f2ede1" stroke-width="9" paint-order="stroke">制冷机</text>')+ptr(733,456,'7号应急散热站')+ptr(1621,462,'穹顶校区');
 }
 if(k===1)overlay=box(0,210,665,647,'background:linear-gradient(90deg,#091f36ae 66%,transparent);mask-image:linear-gradient(transparent,black 14%,black 85%,transparent);animation:appear 1s both')+ptr(245,393,'陈晚　／　正午熟睡')+ptr(1597,504,'小满　／　白天上课')+timeType(971,328,'12:00',107,'ink');
 if(k===2)overlay=box(51,267,542,515,'background:'+paper+';box-shadow:2px 5px 16px #291d1642;transform:rotate(-3deg);'+wiper(k,'hang',1.05),map('zero',8,8,526,499))+ptr(765,454,'风机仍在运转');
 if(k===3)overlay=svg(pathdraw('M257 474Q947 20 1590 474',ink,4)+circle(257,474,11,red)+circle(1590,474,11,red))+center(934,331,47,'同时出门','song');
 return s+overlay+t(95,32,60,title,'song')+right(1816,56,32,'临江　／　城市剖面','muted')+center(960,904,43,note,'song')
};
pages[33]=k=>{
 const zero='M553 34C825 34 948 208 948 535S826 1047 551 1047 149 869 149 537 278 34 553 34ZM552 225C457 225 419 299 419 537S456 854 552 854 679 783 679 537 648 225 552 225Z';
 let masked=svg('<defs><clipPath id="inhabited"><path d="'+zero+'" clip-rule="evenodd"/></clipPath><linearGradient id="inhale" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e8d9b9"/><stop offset="1" stop-color="#9e8d74"/></linearGradient><linearGradient id="maskD" x2="0" y2="1"><stop offset=".36" stop-color="white" stop-opacity="0"/><stop offset=".66" stop-color="white"/></linearGradient><mask id="sleep"><rect width="1020" height="1080" fill="url(#maskD)"/></mask></defs><g clip-path="url(#inhabited)"><path d="'+zero+'" fill="url(#inhale)"/>'+(k?'<g style="animation:appear 1.19s both"><image href="assets/flats.jpg" x="90" width="912" height="1040" preserveAspectRatio="xMidYMid slice"/><g mask="url(#sleep)" style="animation:appear 1.72s .51s both"><image href="assets/mom.jpg" x="49" y="382" width="1001" height="674" preserveAspectRatio="xMidYMid slice"/></g></g>':'')+'</g>');
 return masked+small(1079,208,'旧厂区　／　日间常驻人数',gold)+t(1070,342,66,k?'六年前，陈晚搬来了。':'十年前，厂房停产。','song')+line(1080,543,624,'#9d896e')+
 (k?fade(t(1078,642,39,'图上还是零。<br>评估说风险低，安置车也没来。','','line-height:1.85'),1,.52):t(1078,642,39,'林叙去调查时，厂里确实没人。','','line-height:1.85'))
};
pages[34]=k=>atlas(k?'bus':'zero')+keyLine('入户复核　／　未应门住户的居住情况',122)+t(1220,257,k?155:169,k?'待查':'0',k?'inkpen red rise':'num')+line(1229,466,532,teal)+t(1229,532,39,k?'林叙签字，留下待核实的地址。':'旧图把这里记成了无人居住。','song')+t(1230,659,36,k?'一年后，小满正午敲门，<br>没人应。到了凌晨，<br>她又去了一趟。':'敲门没人应，<br>就能确认屋里没人吗？','','line-height:1.72')+(k?svg(pencil(1567,969,'林叙',55,ink,-6)):'');

pages[35]=()=>{
 // Top-right crop of noon.jpg starts at (1310,0) on stage. Each row follows a particular gap.
 const apertures=[
 [[28,128,65,108],[27,141,64,122],[26,154,63,135],[25,167,62,149],[24,180,61,163],[23,194,60,176],[22,207,58,190],[70,105,118,79],[69,119,117,94],[68,132,116,108],[67,146,115,122],[66,159,114,136],[65,173,113,150],[64,188,111,164]],
 [[127,72,179,43],[126,86,178,58],[125,100,177,72],[124,114,176,88],[123,128,175,102],[122,143,174,117],[121,157,172,131],[188,39,252,6],[187,54,251,20],[186,69,250,36],[185,84,249,51],[184,99,248,67],[183,114,247,82],[182,129,246,98]],
 [[188,269,259,239],[186,285,258,255],[185,301,257,273],[184,317,256,289],[183,333,255,305],[182,349,253,322],[181,365,251,339],[268,236,342,205],[267,253,340,223],[266,270,339,240],[265,287,337,258],[264,304,336,275],[262,321,334,293],[261,337,332,310]],
 [[420,182,494,153],[418,201,494,172],[416,220,493,192],[414,240,493,212],[413,259,492,232],[412,279,491,252],[410,298,490,272],[505,151,570,126],[504,170,569,146],[504,190,568,166],[503,210,567,186],[502,230,566,207],[502,250,565,228],[501,270,563,249]]];
 const homes=['M31 202Q30 170 56 164L94 144Q104 154 111 169L105 229H30Z','M120 175L125 116Q157 89 195 93L219 146L196 171Z','M185 357Q188 318 214 303L259 293L298 271Q329 266 340 319V374H185Z','M407 320V265Q426 232 451 233L493 242Q508 244 522 303V326Z'];
 const heads=[[85,133,13,17],[173,72,18,24],[307,253,22,16],[463,207,22,28]];
 let windows=svg(apertures.map((rows,i)=>{
  let id='slat'+i,[x,y,rx,ry]=heads[i];
  let mask=rows.map(([a,b,c,d])=>path('M'+a+' '+b+'L'+c+' '+d,'white',[4.3,4.7,5.4,6.6][i])).join('');
  return '<defs><mask id="'+id+'" maskUnits="userSpaceOnUse" x="0" y="0" width="610" height="445">'+mask+'</mask></defs>'+
   '<g mask="url(#'+id+')" style="animation:windowlight 2.55s '+[5.3,5.3,7.1,4][i]+'s both"><rect width="610" height="445" fill="#ffbd5f"/><g fill="#412617"><ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"/><path d="'+homes[i]+'"/></g></g>'
 }).join(''),1310,0,610,445);
 return noonBase()+windows+fade(pic('title.svg',204,245,558,270,'filter:brightness(0) saturate(100%) invert(11%) sepia(13%) saturate(1263%) hue-rotate(350deg);mix-blend-mode:multiply')+center(489,545,39,'DAYLIGHT','num ink','letter-spacing:23px')+linesOfStreet()+center(482,632,39,'包容　尚奕辰','ink','letter-spacing:6px;text-shadow:0 0 5px #ffe8bc'),2.2,9.3)+fade(veil('linear-gradient(0deg,#241911ad,transparent 24%)')+t(102,895,77,'他们一直都在。','inkpen sh','letter-spacing:5px'),1.2,16.4)
};
