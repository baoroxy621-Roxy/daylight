/* 白昼 | P09 → P16       0 冷冻水，1 正常排热，2 复核支路
   所有设备均以供水管、回水管中心线为基准。名称空间只在当前剖面内生效。 */
function plant(k){
  const on=k>0, audit=k===2;
  const [base,fg,accent,edge,shade,metal,faint,lit,water,warm,hot,back]=
    ['#25231f','#f6f0df','#f6d399','#d0cebc','#302e29','#58574c','#8c8876','#ebce99','#80ddec','#f4c578','#ff8160','#b1d1bd'];

  const N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const G=(s,tr='',attrs='')=>`<g transform="${tr}" ${attrs}>${s}</g>`;
  const at=(x,y,s,z=1)=>G(s,`translate(${x} ${y}) scale(${z})`);
  const alpha=(v,s)=>G(s,'',`opacity="${v}"`);
  const D=(d,c=edge,w=2,f='none',attr='')=>`<path fill="${f}" stroke="${c}" stroke-width="${w}" d="${d}" ${attr}/>`;
  const R=(x,y,w,h,f=base,c='none',b=1.5,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${c}" stroke-width="${b}"/>`;
  const C=(x,y,r,f,c='none',b=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${b}"/>`;
  const TXT=(x,y,s,z=36,c=fg,anchor='middle',font='h')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${anchor}" font-family="${font}" font-size="${z}">${s}</text>`;
  const fade=(s,d=0)=>audit?s:G(s,'',`style="animation:plRise .65s ${d}s both"`);
  const grad=(id,c1,c2,x=0,y=1)=>`<linearGradient id="pl${id}" x2="${x}" y2="${y}"><stop stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`;
  const defs=`<defs>${grad('Glass','#4c544b',base)}${grad('Ground',shade,base)}${grad('Steel',metal,shade)}
  <pattern id="plM" patternUnits="userSpaceOnUse" width="10" height="10" patternTransform="rotate(37)"><path stroke="${faint}" stroke-width="2" d="M0 0V10"/></pattern>
  <pattern id="plG" patternUnits="userSpaceOnUse" width="32" height="24"><path stroke="${faint}" stroke-width="1" fill="none" d="M0 0H32V24H0Z"/></pattern>
  </defs>`;
  const hatch='url(#plM)',glass='url(#plGlass)',steel='url(#plSteel)';
  // Street profile and silhouettes. All roofs and doors meet a single cut line.
  let seed=813;
  const r=()=>((seed=seed*16807%2147483647)/2147483647);
  const tree=(x,y,z=1,col=metal)=>{
    const dots=N(21,()=>{let u=r()*Math.PI*2,l=r()*18;return C(Math.cos(u)*l,-54+Math.sin(u)*l*1.06,6+10*r(),col)});
    return at(x,y,D('M0 0V-69M0 -49L-17 -60M0 -29L14 -54',edge,2)+dots+
      D('M0 -1V-59M0 -27L-11 -48M0 -36L10 -53M0 -50L-6 -59',edge,1.4),z)
  };
  const person=(x,y,z,clr=edge)=>at(x,y,C(0,-26,3.3,clr)+D('M-3 -13L-4 -19Q-3 -24 2 -22L4 -13Z',clr,1,clr)+D('M-2 -14L-4 -1H-7M1 -14L5 -1H7M-2 -20L-8 -11M3 -20L6 -14L10 -16',clr,2.4),z);
  let city='';
  for(let i=-5;i<1930;){
    const w=Math.trunc(22+r()*58),h=Math.trunc(36+r()*79);
    city+=at(i,523-h,R(0,0,w,h,metal,faint)+R(4,-8,w/3,8,metal,faint)+N(Math.floor(h/15),j=>R(5,15*j+6,w-10,6,shade)));
    i+=w+r()*13
  }
  const street=alpha(.32,city)+alpha(.62,N(29,i=>tree(i*65+6,521,.46+.49*r())))+
    alpha(.67,D('M0 486H1920M0 513H1920',faint,1)+N(66,i=>D(`M${i*30} 486V520`,faint,1.3)))+
    N(4,i=>at([622,710,1241,1332][i],522,D('M0 0V-80H21M2 -77L11 -80',edge,2)+R(14,-81,12,3,lit)))+
    N(5,i=>person([577,597,635,1284,1321][i],524,i===0?.81:1,i===0?accent:edge));
  // A radial steel shell, a half-section with an occupied classroom and a tall greenhouse.
  const pavilion=()=>{
    let half='';
    for(let a=-8;a<=8;a++){
      const w=244*Math.sin(a/8*Math.PI/2);
      half+=D(`M306 263C${306+w*.552} 263 ${306+w} 352 ${306+w} 451`,a%2===0?edge:faint,a%2===0?2.4:1.3)
    }
    const rows=[275,293,319,349,382,418,448].map(y=>{
      const b=244*Math.sqrt(1-((451-y)/188)**2);return D(`M${306-b} ${y}h${b*2}`,faint,1.6)
    }).join('')
    const facade=D('M62 451A244 188 0 0 1 550 451Z',edge,3,glass)+rows+half+
      D('M76 451A230 175 0 0 1 536 451',edge,2.7)+R(280,260,52,6,metal,edge)+
      N(2,i=>G(N(13,j=>{
        const t0=j*Math.PI/28,t1=(j+1)*Math.PI/28
        return D(`M${244*Math.cos(t0)} ${188*Math.sin(-t0)}L${230*Math.cos(t1)} ${175*Math.sin(-t1)}`,edge,1.7)
      }),`translate(306 451) scale(${i?-1:1} 1)`));
    const bench=at(0,0,D('M0 0V-20H34V0M2 -16H34',edge,2)+D('M8 -17V-26H18V-18M24 -21V-30H23',lit,2)+R(1,-13,30,10,metal));
    const classroom=R(266,390,214,134,shade,edge,2)+
      N(2,j=>at(266,390+j*65,
        N(5,i=>at(5+i*41,11,R(0,0,38,33,metal,faint)+R(2,1,14,32,shade)+alpha(.55,R(20,1,14,32,i%3===0?lit:shade))))+
        R(0,0,221,5,edge)+R(0,5,221,4,hatch)+
        N(4,i=>at(9+49*i,65,bench+((i===0&&j||i===1&&!j)?'':person(39,0,i===2?1.01:1.15,i===2?accent:edge))))+
        D('M202 0V65M120 0V65M0 0V65',edge,3.2)))+
      R(251,382,242,8,metal,edge)+D('M300 382V368H355V382M389 382V359H439V382M394 365H431M394 371H431',edge,1.7);
    return facade+R(70,450,472,74,shade,edge)+N(18,i=>D(`M${72+27*i} 450v74`,faint,2.2))+
      R(60,446,492,8,metal,edge)+alpha(.9,tree(153,523,1.48)+tree(231,523,1.93)+tree(111,523,.82))+
      tree(172,524,1.01,shade)+tree(515,524,.84)+classroom+person(212,523,1.3,lit)+person(191,523,1.02)+
      D('M54 524H562',edge,7)
  };
  // Chiller: drive and compressor above the two separate water boxes.
  function drive(){
    let v=R(795,488,329,17,metal,edge,2)+R(784,506,353,17,hatch,edge,2)+
      D('M818 488V447H897V488M973 488V440H1094V488',edge,3,shade)+
      D('M918 393V357H1050V413M852 426V372Q852 357 868 357H935',faint,12)+
      D('M918 393V357H1050V413M852 426V372Q852 357 868 357H935',edge,2.3)+
      R(921,384,171,82,steel,edge,2,20)+R(944,384,102,82,steel,edge,2)+N(16,i=>R(951+5.9*i,390,2.8,69,faint))+
      R(909,404,44,47,metal,edge)+R(926,398,8,58,shade,edge)+
      R(969,368,52,16,metal,edge)+
      at(865,428,C(0,0,60,steel,edge,3)+C(0,0,48,shade,edge)+C(0,0,37,metal,faint)+
      N(12,i=>G(C(0,-54,2.2,edge)+D('M0 -10C13 -14 12 -28 4 -36',edge,2.3),'rotate('+30*i+')'))+C(0,0,15,shade,edge)+C(0,0,6,edge))+
      R(1066,424,52,62,shade,edge,2)+R(1074,431,36,16,metal,edge)+
      N(3,i=>C(1079+13*i,459,3,i?faint:accent))+D('M1075 474H1109M1075 479H1109',faint,2);
    let building=D('M764 520V333H1153V520',faint,2,shade)+R(753,325,412,8,metal,edge)+R(801,306,77,18,metal,edge)+
      N(5,i=>R(807+i*14,308,7,13,shade))+
      N(5,i=>R(774+i*75,345,62,133,'url(#plG)',faint))+
      D('M770 520V341H1148V520M777 520V341M1141 520V341M1142 412L1074 342M774 412L842 342',edge,2);
    return building+v
  }
  // The air side of a finned dry cooler vents upward. This equipment has no shared water line with the school.
  const exhaust=(x,y,l=47)=>at(x,y,D(`M0 0C15 -19 -15 -29 0 -${l}m-10 6 10 -7 4 11`,hot,3.8));
  function towers(){
    let tw=R(1419,509,421,15,hatch,edge,2)+D('M1420 510V343H1840V510',faint,3,shade)+
      N(2,i=>at(1431+203*i,349,R(0,0,192,146,steel,edge,2)+
       D('M12 147V160M180 147V160M89 147V160M109 147V160',edge,5)+
       D('M18 0L25 -27H167L174 0Z',edge,2,shade)+R(19,-30,154,6,metal,edge)+
       N(11,j=>R(32+12*j,-21,6,17,faint))+
       N(2,j=>G(N(18,a=>R(0,a*6,45,2.6,faint))+D('M0 0V109M45 0V109',edge,2.4),'translate('+(j?184:8)+' 9) scale('+(j?-1:1)+' 1) skewX(19)'))+
       D('M8 8L46 118H146L184 8M8 8L52 118M184 8L140 118M89 8V116M103 8V116M90 26H103M90 44H103M90 62H103M90 80H103M90 98H103',edge,2)+
       R(6,119,179,20,shade,edge)+N(18,n=>R(10+9.8*n,123,5,12,faint))+
       N(2,n=>D(`M${5+n*183} 8v107`,edge,3))))+
      D('M1406 344H1854M1416 497H1840',edge,4)+D('M1409 493V399H1391V516M1392 412H1408M1392 486H1408',edge,2)+N(7,i=>D(`M1392 ${421+i*9}h16`,edge,2));
    if(on)tw+=N(2,i=>N(3,j=>exhaust(1489+203*i+39*j,302,j===1?49:42)))
    return tw
  }
  // Header labels are kept clear of the risers and the glass roof.

  let skyline=street+pavilion()+drive()+(on?fade(towers()):alpha(.19,towers()))+
    TXT(306,225,'校园换热端',40,fg)+TXT(954,225,'制冷机',40,fg)+
    (on?fade(TXT(1630,225,'远端散热',40,fg)+
       TXT(991,287,'电能输入',36,accent,'start')+D('M955 251V313L975 333V364M965 350L975 364L985 350',accent,4)):'');

  // Concrete section hatch and pipe sleeves.
  const ground=R(0,525,1920,246,'url(#plGround)')+
    R(0,526,1920,14,hatch)+D('M0 524H1920',edge,3)+
    D('M0 542H1920',faint,1.5)+
    N(3,i=>at([79,768,1490][i],540,R(0,0,345,219,base,faint,2)+
      R(0,0,14,219,hatch)+R(331,0,14,219,hatch)+R(-8,213,361,12,hatch,faint)+
      D('M14 0V212H331V0',edge,2)+D('M43 0L14 30M301 0L331 30M14 180L46 212M331 180L299 212',faint,2)))+
    N(150,i=>{let x=r()*1920,y=542+r()*245;return (x<69||x>1840||x>429&&x<758||x>1115&&x<1481)?D(`M${x} ${y}l4 -2m-10 6 2 -1`,faint,1.4):''});
  // Vertical sleeves set the room on its own pipes, in contact with the building profile above.
  const duct=(x,w,top,bottom)=>at(x,top,R(0,0,w,bottom-top,shade,edge,2)+R(6,0,5,bottom-top,metal)+R(w-13,0,6,bottom-top,metal)+N(3,j=>R(-2,j*(bottom-top-3)/2,w+4,3,metal,edge,1)));
  function flange(x,y,c){
    return at(x,y,R(-10,-16,20,32,shade,c,2,1)+R(-5,-18,10,36,metal,c,2)+D('M-16 -10H-9M9 -10H16M-16 10H-9M9 10H16',c,2.2))
  }
  const hx=(left,active)=>at(left?819:1063,0,G(
     R(0,560,103,172,steel,edge,2,14)+R(9,560,85,172,base,edge,1.5)+
     R(15,568,73,149,shade,faint,2)+N(11,i=>R(19,579+i*12,65,5,active?(i<5?left?water:hot:left?warm:back):faint))+
     D('M23 733V749M76 733V749M-1 571V720M103 571V720',edge,5)+
     R(1,556,99,19,hatch,edge)+R(0,717,100,13,metal,edge),'scale('+(left?1:-1)+' 1)'));
  let machine=D('M854 522V553M1002 522V554M917 586H961M917 700H961',edge,11)+
    D('M854 522V553M1002 522V554M917 586H961M917 700H961',metal,6)+
    hx(true,true)+hx(false,on)+
    R(801,745,280,7,metal,edge)+
    D('M941 587V611M941 700V675',edge,3)+C(941,613,7,metal,edge)+C(941,675,7,metal,edge);
  function grid(x,right){
    const start=right?hot:water,end=right?back:warm;
    return at(x,0,G(
      R(0,565,194,165,steel,edge,2,4)+
      D('M28 731V750M170 731V750',edge,6)+R(10,575,174,144,base,faint,2)+

      N(15,j=>R(23+10.2*j,576,5,142,metal))+
      D('M195 586H36Q21 586 21 601T36 616H151Q166 616 166 631T151 646H36',start,7)+
      D('M36 646Q21 646 21 661T36 676H151Q166 676 166 691T151 706H195',end,7)+
      R(0,557,194,9,hatch,edge)+D('M4 732H191',edge,2),'scale('+(right?-1:1)+' 1)'))
  }
  let school=grid(146,false)+duct(271,34,519,558)+duct(315,22,519,558);
  // Wide arrows are distinct from the thin traveling section, and remain after playback.
  function pipe(d,c,arrows,flanges,animate=false){
    let out=D(d,base,22)+D(d,c,13)+D(d,base,3,'none',animate?'class="plFlow" stroke-dasharray="11 21"':'stroke-dasharray="11 21"');
    return out+flanges.map(([x,y])=>flange(x,y,c)).join('')+arrows.map(([x,y,a])=>
      at(x,y,G(D('M-14 -17L17 0L-14 17L-9 0Z',c,3,c),'rotate('+a+')'))).join('');
  }
  school+=pipe('M819 586H340',water,[[467,586,180],[711,586,180]],[[369,586],[793,586]],!on)+
    pipe('M340 706H819',warm,[[467,706,0],[711,706,0]],[[369,706],[793,706]],!on)+
    TXT(590,631,'冷冻水供水',36,water)+TXT(590,685,'升温回水',36,warm);
  let remote=grid(1764,true)+duct(1564,43,495,558)+duct(1671,43,495,558)+pipe('M1063 586H1570',hot,[[1141,586,0],[1454,586,0]],[[1090,586],[1544,586]],!audit)+
    pipe('M1570 706H1063',back,[[1278,706,180],[1454,706,180]],[[1090,706],[1544,706]],!audit)+
    TXT(1342,631,'排热侧出水',36,hot)+TXT(1342,685,'降温回流',36,back);
  const p16=()=>{
    const fan=at(0,0,C(0,0,50,metal,edge,2)+C(0,0,47,base,faint,1.7)+C(0,0,42,base,faint,1.8)+
       N(7,i=>G(D('M-3 -5C-20 -15 -17 -32 5 -39Q15 -40 15 -28L5 -6Z',edge,1.3,faint)+D('M-3 -12L5 -33',metal,2.3),'rotate('+i*360/7+')'))+
       N(8,i=>G(D('M0 -9V-43',edge,1)+C(0,-45,1.7,edge),'rotate('+i*45+')'))+
       N(4,i=>C(0,0,9+9*i,'none',faint,.9))+C(0,0,10,metal,edge)+C(0,0,5,accent));
    let station=R(1396,861,241,118,steel,edge,2)+R(1510,865,9,104,hatch,edge,1)+N(2,i=>at(1399+i*121,865,R(0,0,110,109,shade,faint)+N(4,j=>C(j%2?4:106,j>1?5:104,2.4,edge))))+R(1380,977,267,10,hatch,edge)+
      R(1392,852,251,12,hatch,edge)+N(2,i=>R(1406+i*117,842,101,10,shade,edge))+at(1458,920,fan)+at(1573,920,fan)+
      D('M1647 890Q1672 881 1698 891M1647 915Q1680 915 1695 908M1647 933Q1673 928 1699 937',hot,3)+
      D('M1662 987H1858',edge,3)+
      R(1710,834,127,148,steel,edge)+R(1702,826,141,11,metal,edge)+R(1718,840,113,134,shade,faint)+
      D('M1703 984V855H1709M1844 984V855H1837M1704 837V852M1844 837V852M1755 845V978M1792 845V978M1751 822H1718V802M1718 813V798M1710 802H1730',edge,2)+
      N(3,i=>at(1714,843+42*i,R(0,0,122,5,hatch,faint)+D('M7 0L13 6M118 0L112 6',edge,1.7)))+
      R(1760,817,48,9,hatch,edge)+N(3,i=>N(3,j=>at(1724+37*i,852+41*j,R(0,0,25,30,base,edge,1)+N(5,m=>R(1,2+5*m,23,3,m===4&&(i+j)%3?accent:metal))+R(-2,30,29,3,edge))))+
      TXT(1494,815,'7号应急散热站',36,hot)+TXT(1773,810,'住宅',36,fg);
    const branch=pipe('M1200 586V685C1200 696 1216 694 1216 706S1200 717 1200 727V854Q1200 889 1235 889H1396',hot,[[1200,792,90],[1315,889,0]],[[1366,889]],true)+
      pipe('M1396 957H1171Q1140 957 1140 926V706',back,[[1140,792,270],[1258,957,180]],[[1366,957]],true)+
      C(1200,586,10,base,hot,5)+C(1140,706,10,base,back,5)+
      C(1200,586,4,hot)+C(1140,706,4,back);
    return G(station,'','style="animation:plRise .62s .19s both"')+G(branch,'','class="plReveal"')
  };
  const rig=skyline+ground+machine+school+(on?(audit?remote:fade(remote,.07)):alpha(.15,grid(1764,true)));
  const image=audit?alpha(.84,rig):rig;
  const cap=audit?'七号站就在住宅楼旁':'热量去了哪里？';
  const text=audit?
    D('M104 819H1034',faint,1.5)+TXT(103,896,'连续多日供冷排热，运营方却申报为「试机检修」。',45,fg,'start','s')+
    TXT(105,971,'停掉七号支路，正午高峰的冷量就不够维持实验楼恒温。',35,accent,'start'):
    D('M108 855H1812',faint,1.5)+
    (on?fade(TXT(960,958,'排出的热量  ＝  从建筑吸收的热量  ＋  设备做功带来的热量',45,fg,'middle','s'),.17):TXT(960,958,'冷冻水流进学校，吸收室内的热，再回到制冷机。',45,fg,'middle','s'));
  const header=D('M108 159H1812',faint,1.5)+TXT(102,119,cap,74,fg,'start','s')+TXT(1812,110,audit?'独立复核组　／　原始运行日志':'集中供冷　／　正常工况',33,accent,'end');
  const css=`<style>
    @keyframes plFlow{to{stroke-dashoffset:-64}}
    @keyframes plRise{from{opacity:0}to{opacity:1}}
    @keyframes plReveal{from{clip-path:inset(0 0 100% 0) fill-box}to{clip-path:inset(0) fill-box}}
    .plFlow{animation:plFlow 1.1s linear 1}
    .plReveal{animation:plReveal .81s cubic-bezier(.25,.62,.23,1) both}
    @media (prefers-reduced-motion:reduce){.plRig *{animation:none!important}}
  </style>`;
  return css+svg(defs+header+G(image+(audit?p16():'')+text,'','class="plRig"'));
}
