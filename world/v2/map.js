// REGION-001 The Ashgrove Vale - cartographer's map v2. Same geography & names as v1 (phase1/world_map.png).
function map(){ const r=mk(2024), ink=V.ink, sepia="#5a3e24", red="#8a3a2a"; let o="", lab="";
  const halo=(x,y,t,sz,fam="Fell",col=ink,anchor="middle",extra="")=>TX(x,y,t,sz,fam,col,anchor,`stroke="#eadcb8" stroke-width="${f1(sz*0.28)}" stroke-linejoin="round" paint-order="stroke" ${extra}`);
  // parchment
  o+=`<rect width="1920" height="1080" fill="#e6d5ae"/><rect width="1920" height="1080" filter="url(#blot)" opacity="0.55"/><rect width="1920" height="1080" filter="url(#paper2)" opacity="0.25"/>`;
  o+=`<radialGradient id="burn" cx="0.5" cy="0.5" r="0.72"><stop offset="0.62" stop-color="#6a4a28" stop-opacity="0"/><stop offset="1" stop-color="#6a4a28" stop-opacity="0.55"/></radialGradient><rect width="1920" height="1080" fill="url(#burn)"/>`;
  o+=LN("M960,0 L962,1080",2,0.12,"#6a4a28")+LN("M0,540 L1920,537",2,0.1,"#6a4a28");
  // rhumb lines from the compass
  const cxr=1740, cyr=930; for(let k=0;k<32;k++){ const a=k/32*6.283; o+=LN(`M${cxr},${cyr} l${f1(Math.cos(a)*2400)},${f1(Math.sin(a)*2400)}`,k%4?0.6:1,k%4?0.12:0.2,sepia); }
  // sea + coastline (same coastline as v1) with hand-drawn shore ripples
  const coast="M38,38 L420,38 Q380,160 450,260 Q520,360 430,470 Q360,560 470,660 Q560,760 450,880 Q400,960 470,1042 L38,1042Z";
  const shore="M420,38 Q380,160 450,260 Q520,360 430,470 Q360,560 470,660 Q560,760 450,880 Q400,960 470,1042";
  o+=PA(coast,"#b6c3b0","opacity=\"0.7\"")+PA(coast,"url(#mh1)","opacity=\"0.35\"");
  for(let i=1;i<9;i++) o+=`<path d="${shore}" transform="translate(${-i*9},0)" fill="none" stroke="#5c7468" stroke-width="${f1(1.6-i*0.12)}" opacity="${f1(0.55-i*0.055)}"/>`;
  o+=INK(`<path d="${shore}" fill="none" stroke="${ink}" stroke-width="3.2"/>`,"ink");
  for(let i=0;i<46;i++){ const x=70+r()*300, y=120+r()*880; o+=LN(`M${f1(x)},${f1(y)} q7,-5 14,0 q7,5 14,0`,1.2,0.45,"#4f665c"); }
  // Saltmere harbour: breakwaters, quays, lighthouse, town grid
  const hx=560, hy=980; o+=INK(LN(`M${hx-100},${hy-30} q-40,20 -60,60`,6,0.9)+LN(`M${hx-110},${hy+40} q-30,0 -48,-14`,6,0.9)+LN(`M${hx-80},${hy-6} l-40,0 M${hx-80},${hy+12} l-40,0 M${hx-80},${hy+30} l-40,0`,3,0.8));
  o+=`<circle cx="${hx-160}" cy="${hy+30}" r="7" fill="${V.gold}" stroke="${ink}" stroke-width="2"/>`+LN(`M${hx-160},${hy+22} l0,-14`,3)+`<path d="M${hx-160},${hy+18} l-40,-16 a44,44 0 0 1 0,32Z" fill="#ffe2a0" opacity="0.4"/>`;
  for(let i=0;i<26;i++){ const bx=hx-60+(i%6)*20+(Math.floor(i/6)%2)*6, by=hy-40+Math.floor(i/6)*18; o+=R(bx,by,13,10,"#a0583a","stroke=\"#2a1c10\" stroke-width=\"1\" opacity=\"0.9\""); }
  o+=PA(`M${hx-100},${hy+70} q20,-14 40,0 l-4,8 q-16,-6 -32,0Z`,ink)+LN(`M${hx-80},${hy+66} l0,-26 l14,18 Z`,1.4);
  // Greyspine mountains: shaded, hatched glyphs in depth rows
  const mtn=(x,y,s)=>{ const pk=[x+(r()-0.5)*8*s,y-60*s]; const L=[x-48*s,y], Rr=[x+48*s,y];
    let g=PA(poly([L,pk,Rr]),"#e3d4ac")+PA(poly([pk,Rr,[x+8*s,y]]),"#9c8a66");
    for(let k=1;k<9;k++){ const p=lerp(pk,Rr,k/9); g+=LN(`M${f1(p[0])},${f1(p[1])} l${f1(-10*s)},${f1(12*s)}`,1,0.55); }
    g+=LN(line([L,[pk[0]-14*s,pk[1]+26*s],pk,[pk[0]+10*s,pk[1]+18*s],Rr]),2.4,0.95)+LN(`M${f1(pk[0])},${f1(pk[1])} l${f1(-4*s)},${f1(22*s)} l${f1(8*s)},${f1(16*s)}`,1.2,0.7);
    g+=PA(poly([pk,[pk[0]-9*s,pk[1]+14*s],[pk[0]-2*s,pk[1]+10*s],[pk[0]+6*s,pk[1]+15*s]]),"#f4ecd8"); return g; };
  let mt=""; for(let row=0;row<4;row++) for(let i=0;i<9-row;i++){ const x=1215+i*76+row*34+(r()-0.5)*20, y=150+row*46+(r()-0.5)*14; mt+=mtn(x,y,0.95-row*0.08+r()*0.15); }
  for(let i=0;i<6;i++) mt+=mtn(1180+i*30,300+i*8,0.45);
  o+=INK(mt);
  // mountain road + pass
  o+=INK(LN("M1700,360 L1680,330 L1720,300 L1690,270 L1740,240 L1710,205 L1760,180",2.4,0.9,sepia)+`<path d="M1700,360 L1680,330 L1720,300 L1690,270 L1740,240 L1710,205 L1760,180" fill="none" stroke="#eadcb8" stroke-width="1" stroke-dasharray="5 5"/>`);
  lab+=halo(1790,176,"Greyspine Pass",17,"Fell",sepia,"start",'font-style="italic"');
  // Mirrormere (same outline) with contour ripples
  const lake="M860,130 Q980,90 1080,150 Q1120,230 1010,260 Q890,270 850,200Z"; o+=PAINT(PA(lake,"#a9bbb2"),"wcs");
  for(let i=1;i<4;i++) o+=`<path d="${lake}" fill="none" stroke="#56706a" stroke-width="1" opacity="${0.5-i*0.12}" transform="translate(${965*(1-(1-i*0.12))},${190*(1-(1-i*0.12))}) scale(${1-i*0.12})"/>`;
  o+=INK(`<path d="${lake}" fill="none" stroke="${ink}" stroke-width="2.8"/>`,"ink");
  // rivers: Vell (same course) + new tributaries incl. Hollow Brook through Hollow Ferry
  const vell="M1300,230 Q1150,240 1080,200 M1000,260 Q960,380 900,460 Q820,560 700,600 Q600,630 470,660";
  const brook="M1330,600 Q1200,640 1120,690 Q1060,710 1010,700 Q940,680 880,640 Q820,610 760,600";
  const trib=["M1420,250 Q1380,260 1340,236","M1500,300 Q1420,300 1360,245","M1260,330 Q1180,300 1120,230"];
  for(const [d,w] of [[vell,13],[brook,7],...trib.map(t=>[t,4])]){ o+=`<path d="${d}" fill="none" stroke="${ink}" stroke-width="${w+3}" stroke-linecap="round" opacity="0.9"/><path d="${d}" fill="none" stroke="#a9c0b8" stroke-width="${w}" stroke-linecap="round"/>`; }
  lab+=halo(905,535,"River Vell",22,"Fell","#3f5c58","middle",'font-style="italic" transform="rotate(-36 905 535)" letter-spacing="2"')+halo(1180,660,"Hollow Brook",16,"Fell","#3f5c58","middle",'font-style="italic" transform="rotate(-22 1180 660)"');
  // Whisperwood: tree glyphs + forest paths + woodcutter's lodge
  let fw=""; const tg=(x,y,s)=>`<ellipse cx="${f1(x+3*s)}" cy="${f1(y+2*s)}" rx="${f1(9*s)}" ry="${f1(3*s)}" fill="#6a5a3a" opacity="0.3"/>`+LN(`M${f1(x)},${f1(y)} l0,${f1(-6*s)}`,1.6*s,0.9)+PA(blob(x,y-12*s,8*s,8*s,r,7),pick(r,["#7a7a4c","#6b6c42","#878552"]),`stroke="${ink}" stroke-width="1.4"`)+LN(`M${f1(x+2*s)},${f1(y-16*s)} q3,2 4,6`,1,0.5);
  const trees=[]; for(let i=0;i<190;i++){ const a=r()*6.283, d=Math.sqrt(r()); const x=1460+Math.cos(a)*d*230, y=580+Math.sin(a)*d*155; if(Math.hypot(x-1460,y-560)<38) continue; trees.push([x,y]); }
  trees.sort((a,b)=>a[1]-b[1]); for(const [x,y] of trees) fw+=tg(x,y,1+r()*0.4);
  // a few trees along the brook & scattered copses
  for(let i=0;i<40;i++){ const x=600+r()*1200, y=330+r()*480; if(Math.hypot(x-700,y-560)<170||Math.hypot(x-1460,y-580)<260||y<380&&x>1150) continue; fw+=tg(x,y,0.8); }
  o+=INK(fw)+INK(LN("M1240,560 Q1320,520 1400,560 Q1460,590 1520,560 Q1600,520 1680,560",2,0.9,sepia)+`<path d="M1240,560 Q1320,520 1400,560 Q1460,590 1520,560 Q1600,520 1680,560 M1460,420 Q1450,500 1460,560 Q1470,640 1440,730" fill="none" stroke="${sepia}" stroke-width="2" stroke-dasharray="3 6"/>`);
  o+=R(1452,552,16,12,"#a0583a",`stroke="${ink}" stroke-width="1.4"`)+PA("M1450,552 l10,-9 l10,9Z","#5a4636");
  lab+=halo(1458,606,"Woodcutter's Lodge",13,"Fell",sepia,"middle",'font-style="italic"');
  // Amber Fields: patchwork with hatching + hedgerows (south)
  let fl=""; for(let gy=0;gy<5;gy++) for(let gx=0;gx<9;gx++){ const x0=620+gx*62+(gy%2)*20+(r()-0.5)*10, y0=760+gy*52+(r()-0.5)*8; if(Math.hypot(x0-560,y0-980)<130) continue;
    const pts=[[x0,y0],[x0+60+(r()-0.5)*14,y0+(r()-0.5)*8],[x0+58+(r()-0.5)*12,y0+50+(r()-0.5)*8],[x0+(r()-0.5)*10,y0+50]]; const col=pick(r,["#d6c38e","#cdb67c","#c2b075","#bfae84","#d9c99a"]);
    fl+=PA(poly(pts),col,`opacity="0.85"`)+PA(poly(pts),`url(#mh${(gx+gy)%3})`)+`<path d="${poly(pts)}" fill="none" stroke="#5f6a3a" stroke-width="2.2" stroke-dasharray="1 4" stroke-linecap="round"/>`; }
  o+=`<defs>${[0,1,2].map(i=>`<pattern id="mh${i}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(${[20,-35,80][i]})"><path d="M0,0V6" stroke="#7a6a40" stroke-width="0.8" opacity="0.5"/></pattern>`).join("")}</defs>`+INK(fl);
  // roads (double sepia lines)
  const roads=["M700,600 Q630,800 560,960","M700,600 Q860,660 1010,710 Q1150,770 1300,810","M1300,810 Q1520,800 1640,700 Q1700,560 1700,360","M760,540 Q860,400 940,260","M560,960 Q720,940 880,880"];
  for(const d of roads) o+=`<path d="${d}" fill="none" stroke="${sepia}" stroke-width="5" opacity="0.85"/><path d="${d}" fill="none" stroke="#eadcb8" stroke-width="2.2"/>`;
  // railway (cross-tie symbol): Lanternfall Central -> Hollow Ferry -> Thornby -> Greyspine Halt
  const rail="M735,600 Q860,650 1010,690 Q1150,740 1300,780 Q1500,790 1640,730 Q1760,620 1700,360";
  o+=`<path d="${rail}" fill="none" stroke="${ink}" stroke-width="3"/><path d="${rail}" fill="none" stroke="${ink}" stroke-width="11" stroke-dasharray="2 9"/>`;
  // bridges: ticks where road/rail cross water
  const brg=(x,y,a)=>`<g transform="translate(${x},${y}) rotate(${a})">${LN("M-10,-9 L10,-9 M-10,9 L10,9",3)}${LN("M-14,-13 l4,4 M14,-13 l-4,4 M-14,13 l4,-4 M14,13 l-4,-4",2)}</g>`;
  o+=brg(1022,697,72)+brg(896,640,64)+brg(940,262,10)+brg(668,612,74)+brg(742,592,64);
  o+=`<path d="M1004,712 l26,-30" stroke="${sepia}" stroke-width="1.6" stroke-dasharray="3 3"/>`+PA("M1012,712 q8,-5 16,0 l-3,5 q-5,-3 -10,0Z",ink);
  // Lanternfall: walled city plan with districts, bridges, plaza
  const wall="M600,520 L660,486 L760,480 L830,520 L850,590 L820,660 L730,690 L640,672 L585,615Z";
  o+=PAINT(PA(wall,"#d9c39a"),"wcs");
  for(let i=0;i<230;i++){ const a=r()*6.283, d=Math.sqrt(r()); const x=718+Math.cos(a)*d*120, y=586+Math.sin(a)*d*90; if(Math.abs((y-586)-(x-718)*0.18)<9) continue; o+=R(x-4,y-3,6+r()*5,5+r()*4,pick(r,["#a0583a","#8a5238","#b0704a"]),`stroke="${ink}" stroke-width="0.7"`); }
  for(let k=0;k<6;k++){ const a=k/6*3.14+0.3; o+=LN(`M718,586 l${f1(Math.cos(a)*130)},${f1(Math.sin(a)*96)} M718,586 l${f1(-Math.cos(a)*130)},${f1(-Math.sin(a)*96)}`,3.2,0.9,"#e6d5ae"); }
  o+=`<clipPath id="wallc"><path d="${wall}"/></clipPath><g clip-path="url(#wallc)"><path d="${vell}" fill="none" stroke="${ink}" stroke-width="16"/><path d="${vell}" fill="none" stroke="#a9c0b8" stroke-width="13"/></g>`+brg(705,590,62)+brg(640,622,72);
  o+=INK(`<path d="${wall}" fill="none" stroke="${ink}" stroke-width="4"/>`+[[600,520],[660,486],[760,480],[830,520],[850,590],[820,660],[730,690],[640,672],[585,615]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#c4ad84" stroke="${ink}" stroke-width="2"/>`).join(""),"ink");
  o+=`<path d="M590,610 L860,560" fill="none" stroke="${red}" stroke-width="2" stroke-dasharray="7 5"/><path d="M718,486 L726,690" fill="none" stroke="${red}" stroke-width="2" stroke-dasharray="7 5"/>`;
  o+=`<circle cx="740" cy="560" r="16" fill="#e6d5ae" stroke="${ink}" stroke-width="2"/>`+LN("M740,560 l0,-24 M733,544 l7,-8 l7,8",2.4);
  lab+=halo(658,540,"OLD QUARTER",12,"FellSC",red,"middle",'letter-spacing="1.5"')+halo(790,520,"CLOCKTOWER",12,"FellSC",red,"middle",'letter-spacing="1.5"')+halo(790,533,"DISTRICT",12,"FellSC",red,"middle")+halo(650,650,"SOUTH BANK",12,"FellSC",red,"middle",'letter-spacing="1.5"')+halo(785,655,"STATION QUARTER",12,"FellSC",red,"middle",'letter-spacing="1"');
  o+=R(728,592,18,10,ink)+R(731,594,12,6,"#e6d5ae");
  // villages with street layouts + church
  const village=(x,y,n,rot)=>{ let g=LN(`M${x-40},${y} l80,0 M${x},${y-30} l0,60`,2.6,0.9,sepia); const vr=mk(x*y);
    for(let i=0;i<n;i++){ const t=vr()*2-1, alongX=vr()<0.6; const bx=alongX?x+t*36:x+(vr()<0.5?6:-14), by=alongX?y+(vr()<0.5?5:-12):y+t*26; g+=R(bx,by,8,6,"#a0583a",`stroke="${ink}" stroke-width="0.9"`); }
    g+=R(x+10,y-22,8,12,"#c9b48a",`stroke="${ink}" stroke-width="1.2"`)+PA(`M${x+10},${y-22} l4,-10 l4,10Z`,ink); return `<g transform="rotate(${rot} ${x} ${y})">${g}</g>`; };
  o+=village(1300,810,22,-8)+village(1010,700,16,20)+village(1700,370,9,0);
  // labels (placed clear of pins)
  const pinS=(x,y,big)=>`<circle cx="${x}" cy="${y}" r="${big?9:6}" fill="${V.gold}" stroke="${ink}" stroke-width="2.4"/>`;
  o+=pinS(1300,810)+pinS(1010,700)+pinS(1700,360)+pinS(560,980)+pinS(965,190)+pinS(1500,160)+pinS(880,880)+pinS(1460,560);
  const nm=(x,y,name,id,sz=24,anchor="middle")=>halo(x,y,name,sz,"Fell",ink,anchor)+halo(x+(anchor==="start"?2:anchor==="end"?-2:0),y+sz*0.72,id,Math.max(12,sz*0.5),"FellSC",sepia,anchor,'letter-spacing="2"');
  lab+=halo(718,440,"LANTERNFALL",44,"Cinzel",ink,"middle",'letter-spacing="6" font-weight="700"')+halo(718,466,"CITY-001 · the lamplit capital on the Vell",16,"Fell",sepia,"middle",'font-style="italic"');
  lab+=nm(590,960,"Saltmere Harbour",'COAST-001 · HARBOR-001',24,"start")+nm(1040,742,"Hollow Ferry","TOWN-001",24,"start")+nm(1300,862,"Thornby","VILLAGE-001",26)+nm(1724,378,"Greyspine Halt","STATION-004",20,"start")
    +nm(965,300,"Mirrormere","LAKE-001",26)+nm(1500,96,"THE GREYSPINE RANGE","MOUNT-001",26)+nm(1460,452,"WHISPERWOOD","FOREST-001",28)+nm(880,920,"Amber Fields","FIELD-001",24)
    +halo(735,630,"Lanternfall Central",13,"Fell",ink,"middle",'font-style="italic"')+halo(232,420,"SALTMERE SOUND",30,"Cinzel","#405a50","middle",'letter-spacing="8" transform="rotate(-90 232 420)"');
  o+=lab;
  // sea vignette: a small ship + sea creature hint
  o+=INK(PA("M150,330 q40,18 80,0 l-8,14 q-32,10 -64,0Z","#7a5a3a",`stroke="${ink}" stroke-width="1.6"`)+LN("M190,330 l0,-50 M170,330 l0,-36",2)+PA("M192,284 q22,10 0,30Z","#efe4c8",`stroke="${ink}" stroke-width="1.2"`)+PA("M172,298 q18,8 0,24Z","#efe4c8",`stroke="${ink}" stroke-width="1.2"`)
    +LN("M120,820 q20,-26 40,0 q20,26 40,0 q20,-26 40,0",3,0.8,"#4f665c")+`<circle cx="236" cy="816" r="3" fill="${ink}"/>`);
  // compass rose
  let cp=`<circle r="96" fill="none" stroke="${ink}" stroke-width="1.4"/><circle r="88" fill="none" stroke="${ink}" stroke-width="3"/><circle r="70" fill="none" stroke="${ink}" stroke-width="1"/>`;
  for(let k=0;k<32;k++){ const a=k/32*6.283; cp+=LN(`M${f1(Math.cos(a)*88)},${f1(Math.sin(a)*88)} L${f1(Math.cos(a)*(k%4?80:72))},${f1(Math.sin(a)*(k%4?80:72))}`,1.2); }
  for(let k=0;k<8;k++){ const a=k/8*6.283-1.5708, L=k%2?50:84, w=k%2?7:12, dir=[Math.cos(a),Math.sin(a)], nrm=[-dir[1],dir[0]];
    cp+=PA(poly([[0,0],[nrm[0]*w,nrm[1]*w],[dir[0]*L,dir[1]*L]]),k%2?"#c9b48a":V.gold,`stroke="${ink}" stroke-width="1.4"`)+PA(poly([[0,0],[-nrm[0]*w,-nrm[1]*w],[dir[0]*L,dir[1]*L]]),k%2?"#8a7656":"#8a6a34",`stroke="${ink}" stroke-width="1.4"`); }
  cp+=`<circle r="7" fill="#e6d5ae" stroke="${ink}" stroke-width="2"/>`+TX(0,-104,"N",28,"Cinzel",ink)+TX(108,9,"E",18,"Cinzel",ink)+TX(-108,9,"W",18,"Cinzel",ink)+TX(0,124,"S",18,"Cinzel",ink);
  o+=`<g transform="translate(${cxr},${cyr})">${cp}</g>`;
  // legend
  const lx=72, ly=640; let lg=PA(poly([[lx,ly],[lx+300,ly],[lx+300,ly+330],[lx,ly+330]]),"#eadcb8",`stroke="${ink}" stroke-width="3"`)+`<rect x="${lx+7}" y="${ly+7}" width="286" height="316" fill="none" stroke="${ink}" stroke-width="1"/>`+TX(lx+150,ly+38,"LEGEND",22,"Cinzel",ink,"middle",'letter-spacing="6"');
  const items=[["city",`<circle r="8" fill="#d9c39a" stroke="${ink}" stroke-width="3"/>`,"Walled city"],["town",`<rect x="-7" y="-5" width="14" height="10" fill="#a0583a" stroke="${ink}"/>`,"Town / village"],["stn",pinS(0,0),"Named place"],
    ["rail",`<path d="M-18,0 H18" stroke="${ink}" stroke-width="3"/><path d="M-18,0 H18" stroke="${ink}" stroke-width="11" stroke-dasharray="2 9"/>`,"Railway"],["road",`<path d="M-18,0 H18" stroke="${sepia}" stroke-width="5"/><path d="M-18,0 H18" stroke="#eadcb8" stroke-width="2.2"/>`,"Road"],
    ["path",`<path d="M-18,0 H18" stroke="${sepia}" stroke-width="2" stroke-dasharray="3 6"/>`,"Forest path"],["river",`<path d="M-18,0 H18" stroke="${ink}" stroke-width="9"/><path d="M-18,0 H18" stroke="#a9c0b8" stroke-width="6"/>`,"River"],
    ["bridge",LN("M-10,-7 L10,-7 M-10,7 L10,7",3),"Bridge / ferry"],["dist",`<path d="M-18,0 H18" stroke="${red}" stroke-width="2" stroke-dasharray="7 5"/>`,"District boundary"],["light",`<circle r="6" fill="${V.gold}" stroke="${ink}" stroke-width="2"/>`,"Lighthouse"]];
  items.forEach(([k,sym,t],i)=>{ const yy=ly+70+i*24; lg+=`<g transform="translate(${lx+40},${yy})">${sym}</g>`+TX(lx+74,yy+6,t,17,"Fell",ink,"start"); });
  o+=lg;
  // scale bar
  const sx=1020, sy=1010; let sb=""; for(let i=0;i<5;i++) sb+=R(sx+i*50,sy,50,9,i%2?"#eadcb8":ink,`stroke="${ink}" stroke-width="1.4"`);
  sb+=[0,1,2,3,4,5].map(i=>TX(sx+i*50,sy-8,String(i*2),14,"Fell",ink)).join("")+TX(sx+125,sy+32,"Scale of Leagues",16,"Fell",ink,"middle",'font-style="italic"'); o+=sb;
  // title cartouche
  const cart=`M70,58 L700,58 Q730,58 734,88 Q730,118 700,118 L70,118 Q40,118 36,88 Q40,58 70,58Z`;
  o+=PA(cart,"#e2cfa2",`stroke="${ink}" stroke-width="3"`)+`<path d="M78,66 L692,66 Q718,66 722,88 Q718,110 692,110 L78,110 Q52,110 48,88 Q52,66 78,66Z" fill="none" stroke="${ink}" stroke-width="1"/>`+TX(385,101,"THE ASHGROVE VALE",40,"Cinzel",ink,"middle",'letter-spacing="9" font-weight="700"');
  o+=TX(385,150,"Being a True & Particular Chart of the Vale, its City, Rivers and Railway",19,"Fell",sepia,"middle",'font-style="italic"');
  // frame
  o+=`<rect x="22" y="22" width="1876" height="1036" fill="none" stroke="${ink}" stroke-width="6"/><rect x="34" y="34" width="1852" height="1012" fill="none" stroke="${ink}" stroke-width="1.6"/>`;
  for(let i=0;i<37;i++) o+=R(34+i*50,26,25,6,i%2?ink:"#e6d5ae")+R(34+i*50,1048,25,6,i%2?ink:"#e6d5ae");
  o+=TX(1880,1040,"REGION-001 · Helion world map v2",13,"FellSC",sepia,"end",'letter-spacing="2"');
  return o+`<rect width="1920" height="1080" filter="url(#paper2)" opacity="0.5" style="mix-blend-mode:multiply"/>`; }
