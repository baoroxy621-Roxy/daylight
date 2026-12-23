'use strict';
const paper='#f2ede1',ink='#27231e',red='#a13d2d',gold='#f5d69b',teal='#456461',rust='#bd512e';
const pos=(x,y,w,h)=>'left:'+x+'px;top:'+y+'px;'+(w?'width:'+w+'px;':'')+(h?'height:'+h+'px;':'');
const box=(x,y,w,h,css='',html='',cl='')=>'<div class="'+cl+'" style="'+pos(x,y,w,h)+css+'">'+html+'</div>';
const t=(x,y,size,s,cl='',css='')=>box(x,y,0,0,'font-size:'+size+'px;'+css,s,'t '+cl);
const pic=(name,x=0,y=0,w=1920,h=1080,css='')=>'<img draggable="false" alt="" src="assets/'+name+(name.includes('.')?'':'.jpg')+'" style="'+pos(x,y,w,h)+css+'">';
const crop=(name,x,y,w,h,z,px,py,css='')=>box(x,y,w,h,'overflow:hidden;'+css,pic(name,-px*w*(z-1),-py*h*(z-1),w*z,h*z,'object-position:'+100*px+'% '+100*py+'%'));
const svg=(html,x=0,y=0,w=1920,h=1080,view='0 0 '+w+' '+h)=>'<svg style="'+pos(x,y,w,h)+'" viewBox="'+view+'">'+html+'</svg>';
const path=(d,c,w=3,ex='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" '+ex+'/>';
const line=(x,y,w,c=ink,h=2)=>box(x,y,w,h,'background:'+c);
const st=(x,y,s,z=32,c=ink,anchor='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" text-anchor="'+anchor+'" fill="'+c+'">'+s+'</text>';
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const chapter=(x,y,num,label,c=red)=>t(x,y,37,num,'num','color:'+c)+line(x+59,y+21,80,c)+t(x+157,y-2,31,label,'','color:'+c);
const cap=(s,sub='',x=110,y=862)=>box(x,y,0,0,'padding:17px 35px 23px;background:'+ink+'ed;color:'+paper+';white-space:nowrap;font-size:46px;font-family:s;line-height:1.45',s+(sub?'<span style="display:block;font:30px/1.7 h;color:'+gold+'">'+sub+'</span>':''));
const fade=(v,d=.7,delay=0)=>box(0,0,1920,1080,'animation:appear '+d+'s '+delay+'s both',v);
const pathdraw=(d,c,w)=>path(d,c,w,'pathLength="1" stroke-dasharray="1" style="animation:dots 1.1s var(--ease) both"');

function pencil(x,y,str,z=44,c='#374c50',rot=0){
 const sign=str==='林叙';
 return '<g transform="translate('+x+' '+y+') rotate('+rot+')"><text font-family="'+(sign?'inkpen':'pen')+',s" font-size="'+z+'" fill="'+c+'" stroke="'+c+'" stroke-width="'+(sign?1.4:.85)+'" stroke-linejoin="round">'+str+'</text></g>';
}
function map(mode,x=0,y=0,w=1160,h=1080,cropped=false){
 const hist=mode==='archive',hand=mode==='pencil'||mode==='field',field=mode==='field',miss=mode==='miss',bus=mode==='bus',truck=miss||bus,zero=mode==='zero'||miss,look=mode==='survey',low=mode==='low';
 const id='town'+mode,sea=hist?'#b4c4b9':hand?'#acccc7':'#92b7b8',sand=hand?'#f5eed9':'#f1eddf',pen=hand?'#46655e':'#345a57';
 let seed=1749;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 const rect=(a,b,c,d,col,r='')=>'<rect x="'+a+'" y="'+b+'" width="'+c+'" height="'+d+'" fill="'+col+'" '+r+'/>';
 const stream='M-60 -55H245Q185 240 306 318T780 388Q1000 363 1230 503V680Q977 498 780 548T269 479Q70 402 -60 220Z',yard='M184 697L609 603 676 903 250 997Z',near='M-20 360Q227 654 638 599T1190 748',cross='M316 1110L526 644 680 260 1070 152',bank='M0 921L1041 691 1150 811';
 let a='<defs><pattern id="'+id+'lay" width="33" height="33" patternUnits="userSpaceOnUse">'+path('M33 0H0V33','#58777038',1.35)+'</pattern><pattern id="'+id+'diag" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">'+rect(0,0,3.6,11,'#52676376')+'</pattern><clipPath id="'+id+'flow"><path d="'+stream+'"/></clipPath></defs>'+rect(-60,-60,1350,1200,sand);
 const fill=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>';
 a+=rect(-60,-60,1350,1200,'url(#'+id+'lay)')+'<g transform="rotate(-12 580 540)" opacity="'+(hand?.65:.9)+'">';
 for(let i=-2;i<11;i++)for(let j=-2;j<10;j++){
 let u=i*157,v=j*131,sw=44+rnd()*70,sh=19+rnd()*19;
 if(!hand&&rnd()<.19)a+=rect(u-6,v-5,145,108,'#bccaad80');
 for(let [dx,dy,bw,bh] of [[0,0,sw,sh],[0,sh+10,sw,21],[sw+9,0,127-sw,88],[0,sh+39,sw*.71,14]]){
 let a1=u+dx,b1=v+dy;
 if(!hand)a+=rect(a1+4,b1+6,bw,bh,'#afa88565');
 a+=rect(a1,b1,bw,bh,hand?'#ebe4d4':'#dedacc','stroke="'+(hand?'#81958f':'#a3a89e')+'" stroke-width="1.2"');
 if(!hand)a+=path('M'+a1+' '+b1+'l'+bw+' '+bh+'m-'+bw+' 0l'+bw+' -'+bh,'#acaea35b',.95)
 }}
 a+='</g>'+path(stream,sand,29)+path(stream,'#6c8984',4)+fill(stream,sea)+'<g clip-path="url(#'+id+'flow)">';
 for(let i=0;i<345;i++)a+=path('M'+Math.floor(rnd()*1150)+' '+Math.floor(rnd()*630)+'q20 -3 43 -2','#faf6de6b',.6+rnd()*1.3);
 a+='</g>';
 for(let r of [near,bank,'M0 220L880 35 1170 140','M725 1080L628 595','M825 1040L729 593',cross]){
 a+=path(r,pen,hand?26:35)+path(r,'#fdfaf0',hand?23:32)+path(r,'#9b9d8c',1.65,'stroke-dasharray="13 11"')}
 a+=fill(yard,hand?'#f2e6c6':bus?'#d0dcc9':look?'#efdbcb':'#c5cbc0')+path(yard,hand?rust:pen,3);
 a+='<g transform="translate(201 707) rotate(-12.4)">';
 for(let i=0;i<3;i++)for(let j=0;j<4;j++){
 let u=9+j*99,v=15+i*88,heat=field?['#ce7943','#b74927','#ae452b','#d67539'][(j+i)%4]:bus?(j===3?'url(#'+id+'diag)':pen):hist?'#b3bcb2':hand?'#ddba8c':'#99a696';
 if(hand)a+=circle(u+41,v+23,50,['#df794b40','#bb38243f','#ca44254c'][i]);
 a+=rect(u+3,v+8,79,39,'#4e544b99')+rect(u,v,79,39,heat,'stroke="'+pen+'" stroke-width="1.7"')+path('M'+u+' '+v+'l14 19 -14 20m79 -39l-14 19 14 20m-14 -20h-51','#f2eddfad',2);
 if(hand)a+=path('M'+(u+12)+' '+(v+7)+'l56 7 -65 8 59 8 -55 1',red,2.8);
 }
 a+='</g>';
 if(hist)return box(x,y,w,h,'overflow:hidden;background:'+sand,svg(a,0,0,w,h,'0 0 1160 1080'));
 const label=(u,v,l,z=31,c=ink)=>'<text x="'+u+'" y="'+v+'" font-size="'+z+'" fill="'+c+'" text-anchor="middle" style="paint-order:stroke;stroke:'+sand+';stroke-width:10;stroke-linejoin:round">'+l+'</text>';
 a+=st(359,454,'临　江',38,'#375f61');
 a+='<g transform="translate(839 236) rotate(-12)">'+rect(-109,-69,205,131,'#e7edde','stroke="#597872" stroke-width="3"')+circle(0,0,62,'#b6ceaf')+[-62,-44,-20,0,20,44,62].map(i=>'<ellipse rx="'+Math.abs(i)+'" ry="62" stroke="#426860" stroke-width="1.3" fill="none"/>').join('')+path('M-62 0H62M-53 -31H53M-53 31H53',pen,2)+'</g>';
 if(!hand)a+=label(858,123,'澄明实验学校',34);
 if(hand){
 a+=pencil(754,141,'学校',55,pen,-6)+(cropped?'':pencil(202,991,'家',57,red,-8))+pencil(536,306,'晒',54,red,6)+pencil(731,616,'有树荫',45,pen,-10);
 a+=pathdraw('M273 891L320 846 454 815Q479 801 528 644L678 258 756 234',pen,12)+path('M273 891L746 232',red,3,'stroke-dasharray="10 11"')+circle(273,891,12,red)+circle(756,234,12,red);
 for(let n=0;n<6;n++){let u=679+n*38,b=639-n*2;a+=circle(u,b,15,'#6b8b6a')+circle(u-6,b-3,10,'#99b08a')}
 if(field)a+=label(370,677,'沿河路住宅',33,red)
 }else{
 a+=label(335,644,'旧厂区',37)+label(946,902,'7号应急散热站',30);
 a+='<g transform="translate(920 806) rotate(-12)">'+rect(-70,-38,140,80,'#9f9f8d','stroke="#465f5a" stroke-width="3"')+[-33,33].map(i=>circle(i,0,30,pen)+[0,60,120].map(r=>path('M-27 0H27','#e3deca',6,'transform="translate('+i+' 0) rotate('+r+')"')).join('')).join('')+'</g>';
 }
 if(low||zero){
 a+=fill(yard,'#e0e0d4dc')+path(yard,teal,4)+fill(yard,'url(#'+id+'diag)');
 if(low)a+=label(434,827,'低风险',54);
 if(zero)a+='<text x="431" y="888" font-family="n" font-size="251" text-anchor="middle" fill="'+ink+'" stroke="'+sand+'" stroke-width="11" paint-order="stroke">0</text>'
 }
 if(look)a+=pathdraw('M911 790H827L735 847H688L632 810H566',red,8)+circle(566,810,16,red)+circle(622,631,16,teal)+label(398,817,'住宅背风面',36,red)+label(672,599,'厂门',32);
 if(truck){
 let bypass='M0 384Q227 654 638 599Q903 567 1107 687',route='M31 914L265 861 454 815Q493 785 528 644L680 260 747 243';
 a+=path(bypass,'#faf6ea',15)+path(bypass,teal,7,'stroke-dasharray="20 11"');
 if(bus)a+=label(346,929,'已核实',36)+label(613,928,'待查',38,red)+'<g style="animation:appear .38s .55s both">'+pathdraw(route,rust,10)+'</g>';
 a+='<g style="offset-path:path(&quot;'+(bus?route:bypass)+'&quot;);animation:travel 3s '+(bus?'.88s':'.1s')+' var(--ease) both">'+rect(-36,-17,72,34,bus?red:ink,'rx="6" stroke="#fff5df" stroke-width="4"')+path('M21 -14V14M-27 -13V13M-18 -13H12M-18 13H12',paper,4)+'</g>'
 }
 return box(x,y,w,h,'overflow:hidden;background:'+sand,svg(a,0,0,w,h,'0 0 1160 1080'))
}

