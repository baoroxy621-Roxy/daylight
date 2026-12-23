'use strict';
(()=>{
 const end='transform:translateX(-100%);';
 const styles=s=>'<style>'+s+'</style>';
 const appear=(delay=0,secs=.62)=>'animation:appear '+secs+'s '+delay+'s both;';
 // 立柱、横梁与雨棚保留原图同一像素坐标。材质步只描出招牌现存的三边。
 pages[24]=(k,e)=>{
  let header=chapter(107,38,'03','影片风格')+t(102,95,70,'沿河路的骑楼','song')+
   ['灰模','材质','灯光'].map((word,i)=>t(1210+240*i,43,40,word,'','color:'+(i===k?red:teal)+(i===k?'':'e0'))+
     (i<2?line(1332+240*i,74,76,'#4564615c',2):'')).join('')+
   t(1770,126,37,['雨棚挡住了几扇窗？','斜着看，也要认得出「临江面馆」。','招牌暗一点，店里的灯就亮出来了。'][k],'',end);
  const frame=(n,motion=false)=>pic('arc'+n,0,212,1920,868,'object-position:50% bottom;'+(motion?'animation:cineAwning 1.05s cubic-bezier(.39,.16,.56,.95) both;':''));
  let sign=path('M610 731 L610 624 L1199 704 L1199 863','#ffdf95',4,'pathLength="1" stroke-dasharray="1" style="animation:cineTrace .8s .68s both"')+
     path('M610 624 L215 570 M610 731 L496 705 M1199 704 L1372 727.5','#ffdf95',2,'pathLength="1" stroke-dasharray="1" style="animation:cineTrace .8s 1.13s both"')+
     [ [610,731],[610,624],[1199,704],[1199,863]].map(([x,y])=>circle(x,y,6,'#ffdf95')).join('');
  return styles('@keyframes cineAwning{from{clip-path:polygon(0 -90%,100% -90%,100% -1%,0 -60%)}to{clip-path:polygon(0 -90%,100% -90%,100% 160%,0 101%)}} @keyframes cineTrace{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}')
   +header+frame(Math.max(0,k-1))+(k?frame(k,true):'')+(k===1?box(0,0,1920,1080,appear(.7,.3)+'filter:drop-shadow(0 1px 3px #0e2227)',svg(sign)):'')
 };
 const palettes=[[[251,285,"#2e4d46"],[364,228,"#6b403f"],[424,277,"#faba48"],[659,272,"#b48961"],[881,254,"#50695d"],[1187,513,"#365052"],[1320,539,"#323732"]],[[121,332,"#202918"],[348,548,"#494b46"],[473,205,"#24291b"],[695,141,"#616c41"],[1038,403,"#909f5c"],[1316,339,"#653321"],[1454,78,"#f6f4e9"]],[[53,136,"#2f2716"],[369,532,"#fadcb1"],[411,59,"#fdfef9"],[722,334,"#8f7963"],[1003,607,"#c29b7e"],[1289,220,"#786751"],[1454,585,"#966e46"]]];
 pages[25]=(k,e)=>{
  const width=1584,height=624;
  let strip='';
  for(let i=0;i<3;i++){
   const samples=palettes[i];
   let slices='',points='';
   samples.forEach(([x,y,color],j)=>{
    const left=j===0?0:Math.round((x+samples[j-1][0])/2),right=j===6?width:Math.round((samples[j+1][0]+x)/2);
    slices+=line(left,height,right-left,color,60);
    if(i===k)points+=box(x-11,y-11,22,22,'--d:'+(height+30-y)+'px;background:'+color+';border:3px solid '+paper+';box-shadow:0 1px 6px #0715119c;border-radius:100%;animation:cineSample .95s '+((k ? .7 : .1)+j*.042)+'s var(--ease) both;')
   });
   strip+=box(i*width,0,width,height+60,'overflow:hidden;',pic(['street','dome','noon'][i],0,0,width,height,i===2?'object-position:50% 24%;':'')+slices+points+
    box(0,0,width,height+60,'background:'+ink+'aa;opacity:'+(i===k?0:1)+';'+(k&&i===k?'animation:cineDim .86s both reverse':k&&i===k-1?'animation:cineDim .86s both':'')));
  }
  return styles('@keyframes cineSample{0%{opacity:0;transform:scale(.3)}24%,50%{opacity:1;transform:scale(1)}87%{opacity:1;transform:translateY(var(--d))}100%{opacity:0;transform:translateY(var(--d))}} @keyframes cineDim{from{opacity:0}to{opacity:1}} @keyframes cineReel{from{transform:translateX(1584px)}to{transform:translateX(0)}}')+
   t(161,66,68,'日光的两面','song')+t(1750,94,36,'临江　／　色彩脚本','gold',end)+
   box(168-k*width,203,width*3,height+60,k?'animation:cineReel .86s var(--ease) both;':'',strip)+
   box(168,940,width,100,appear(k ? .34 : 0),t(0,-5,50,['雨夜的老街','穹顶下的树荫','正午的路口'][k],'song gold')+
    t(width,2,38,['冷雨里，面摊亮着一盏暖灯。','阴影里，绿也分得出深浅。','路面白得晃眼。'][k],'',end))
 };
 pages[26]=(k,e)=>{
  let closing=k&&!e;
  let stripes=k?box(0,0,450,1080,'background:linear-gradient(160deg,#17130ffd,#231d17d6);'+(closing?'animation:nightShut 4s ease-in-out both;':'')):'';
  return box(450,0,1470,1080,'overflow:hidden;',pic(k&&e?'shade1':'shade0',0,0,1470,1080,'object-position:left center'),'cineShade')+
   styles('.cineShade+video{left:450px;width:1470px;height:1080px;object-position:left center}@keyframes nightShut{0%,24%{clip-path:inset(0 0 100% 0);opacity:0}64%,100%{clip-path:inset(0);opacity:1}}')+
   box(0,0,450,1080,'overflow:hidden;',stripes)+t(72,116,33,'旧城　／　清晨','gold')+
   t(67,209,74,'窗上百叶','song')+
   ((!k||closing)?t(71,811,41,'天快亮了，<br>妈妈该睡了。','song','line-height:1.63;'+(closing?'animation:appear .36s 1.74s both reverse;':'')):'')+
   (k?t(71,757,41,'在教室里，<br>小满替妈妈<br>拉上了窗帘。','song','line-height:1.63;'+(closing?appear(2.12,.5):'')):'')
 };
 pages[27]=(k,e)=>{
  let callout=box(103,366,238,353,'overflow:hidden;outline:3px solid '+paper,pic('bagdetail',-550*4.0+119,-264*4.0+176,720*4.0,405*4.0))+
   svg(path('M341 568 H400 L438 530 H626',paper,2)+circle(341,568,6,gold))+
   t(438,435,48,'兔子挂件','pen sh')+svg(path('M846 824 L937 998 H1137',paper,2)+circle(846,824,6,gold))+
   t(969,907,48,'测温仪','pen sh');
  return pic('bagdetail')+box(0,0,940,1080,'background:linear-gradient(90deg,#201810ae,transparent)')+
   box(0,815,1920,265,'background:linear-gradient(transparent,#2319127d)')+t(104,115,34,'陈小满　　十二岁','gold')+t(96,179,96,'砖红色书包','brush sh')+
   box(0,0,1920,1080,appear(1.3,.85),callout)
 };
 const gateStyle=styles('.cineGate{overflow:hidden}.cineGate img,.cineGate video{object-position:50% 76%}.cineGate video{inset:0;width:100%;height:100%;object-fit:cover}.cineGate:has(video)~.cineDone{visibility:hidden}');
 const coat=(k,x,y,w,h)=>box(x,y,w,h,'',pic('cine28'+k+'end',0,0,w,h),'cineGate');
 const labels=['杯子拿走了，镜头没动。','借记录夹一挡，白天换成凌晨。','陈晚擦的，正是小满用过的地方。'];
 // 单一大画幅。以记录夹前后的真实末帧对齐桌面，停在两种光线的交界。
 pages[28]=(k,e)=>{
   let foot=k===1?box(0,210,1920,870,'',t(111,735,39,'白天','sh')+t(1812,735,39,'凌晨','sh',end),'cineDone'):'';
   return gateStyle+coat(k,0,210,1920,870)+foot+
    t(109,43,32,'同一张实验台　／　镜头细读','gold')+
    t(103,99,66,labels[k],'song')+t(1812,59,31,'原片时间码　／　24 帧','gold',end)+
    t(1812,117,47,['00:01:23  —  00:04:01','00:04:01  —  00:06:12','00:06:12  —  00:09:20'][k],'num',end+'letter-spacing:1px')
 };
})();
