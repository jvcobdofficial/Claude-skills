// HOUSE-001 Helion's House, No. 7 Lantern Row, Old Quarter, Lanternfall - front elevation (EXT-A). ?view=house&tod=morning|night
function house(tod){ const night=tod==="night", r=mk(707), W0=1920, H0=1080, G=930, glow=[], smoke=[]; let o="";
  const P=[], I=[], POST=[]; const ink=V.ink;
  const x0=640, w=640, gH=232, f1H=205, f2H=185, top=G-gH-f1H-f2H, rh=250, cx=x0+w/2;
  const wall="#c9a46c", stone="#a99b80", roofC="#8b5136", shutC="#5a6e6a", frame="#e6dcc2", doorC="#3f5a55";
  // sky + distant roofs
  o+=`<defs><linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night?"#121a24":"#b7c6c4"}"/><stop offset="1" stop-color="${night?"#2a3340":"#efe2c2"}"/></linearGradient></defs><rect width="${W0}" height="${H0}" fill="url(#hsky)"/>`;
  o+=cloudShape(420,140,520,night?"#3a4450":"#f7efdc",0.7,r)+cloudShape(1500,90,460,night?"#3a4450":"#f4ead2",0.6,r);
  if(night){ for(let i=0;i<120;i++) o+=`<circle cx="${f1(r()*W0)}" cy="${f1(r()*400)}" r="${f1(0.6+r()*1.3)}" fill="#efe6cc" opacity="${f1(0.3+r()*0.6)}"/>`; o+=`<circle cx="1560" cy="150" r="40" fill="#efe8d2"/>`; }
  let far=""; for(let x=-20;x<1960;){ const ww=70+r()*90, hh=80+r()*120; far+=PA(poly([[x,G-380],[x,G-380-hh],[x+ww/2,G-380-hh-ww*0.4],[x+ww,G-380-hh],[x+ww,G-380]]),shade("#7a6c5c",0.9+r()*0.2)); x+=ww-4; }
  o+=PAINT(far,"wcs")+`<rect width="${W0}" height="${G-300}" fill="${night?"#2a3442":"#dfe0d0"}" opacity="0.5"/>`;
  // neighbours (pushed back, slightly desaturated)
  const nb=(x,wpx,hpx,id)=>{ const k=1.85; return `<g transform="translate(${x},${G}) scale(${k}) translate(0,${-G})">${facade(0,G,wpx/k,hpx/k,id,{light:night?0.4:0,glow:[],smoke:[]}).svg}</g>`; };
  o+=`<g>${nb(-60,380,600,41)}${nb(318,322,560,42)}${nb(1280,330,540,43)}${nb(1610,370,620,44)}</g>`;
  o+=`<rect x="0" y="0" width="${x0}" height="${G}" fill="${night?"#1a2232":"#e8dcc0"}" opacity="0.28"/><rect x="${x0+w}" y="0" width="${W0-x0-w}" height="${G}" fill="${night?"#1a2232":"#e8dcc0"}" opacity="0.28"/>`;
  // ---- HOUSE-001 ----
  // roof: individually drawn scallop tiles
  const roofPts=[[x0-26,top+4],[cx,top-rh],[x0+w+26,top+4]];
  P.push(PA(poly(roofPts),roofC));
  for(let row=0,y=top;y>top-rh+10;y-=13,row++){ const t=(top-y)/rh, half=(w/2+26)*(1-t); for(let x=cx-half+(row%2)*8;x<cx+half-6;x+=16){ const tc=shade(roofC,0.85+r()*0.3); P.push(PA(`M${f1(x)},${f1(y)} Q${f1(x+8)},${f1(y+10)} ${f1(x+16)},${f1(y)} L${f1(x+16)},${f1(y-13)} L${f1(x)},${f1(y-13)}Z`,tc)); I.push(LN(`M${f1(x)},${f1(y)} Q${f1(x+8)},${f1(y+10)} ${f1(x+16)},${f1(y)}`,0.9,0.45)); } }
  P.push(PA(poly(roofPts),"url(#gRoof)")); I.push(`<path d="${poly(roofPts)}" fill="none" stroke="${ink}" stroke-width="3"/>`);
  I.push(LN(`M${x0-30},${top+6} L${cx},${top-rh-6} L${x0+w+30},${top+6}`,6,0.9,"#5a3826")); // barge board
  for(let k=0;k<9;k++){ const px=cx-44+k*11; I.push(LN(`M${px},${top-rh+2} l0,-10`,2)); }
  // chimneys
  for(const [chx,chh] of [[x0+90,120],[x0+w-140,150]]){ const base=top-rh*(1-Math.abs(chx+25-cx)/(w/2+26))+10, cy0=base-chh;
    const d=poly([[chx,base],[chx,cy0],[chx+52,cy0],[chx+52,base]]); P.push(PA(d,"#7d4a33")+PA(d,"url(#p-brick)")+R(chx-6,cy0-12,64,14,V.stoneL)); I.push(`<path d="${d}" fill="none" stroke="${ink}" stroke-width="2.4"/><rect x="${chx-6}" y="${cy0-12}" width="64" height="14" fill="none" stroke="${ink}" stroke-width="2"/>`);
    for(let p=0;p<2;p++){ const px=chx+14+p*24; const pd=poly([[px-7,cy0-12],[px-5,cy0-34],[px+5,cy0-34],[px+7,cy0-12]]); P.push(PA(pd,V.terracotta)); I.push(`<path d="${pd}" fill="none" stroke="${ink}" stroke-width="1.6"/>`); smoke.push([px,cy0-36]); } }
  // dormer (Helion's attic study) with a little brass telescope
  { const dx=cx-70, dy=top-150, dw=140, dh=118; P.push(R(dx,dy,dw,dh,shade(wall,0.95))); I.push(`<rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" fill="none" stroke="${ink}" stroke-width="2.4"/>`);
    const tri=poly([[dx-16,dy+4],[cx,dy-62],[dx+dw+16,dy+4]]); P.push(PA(tri,roofC)+PA(tri,"url(#p-tile)")); I.push(`<path d="${tri}" fill="none" stroke="${ink}" stroke-width="2.4"/>`);
    const c={P,I,glow,frame,shut:false,shutC,box:false,snow:false,r,id:7,lit:false}; windowEl(c,dx+28,dy+18,dw-56,dh-34,"arch",night,1);
    P.push(R(cx+18,dy+dh-30,40,6,"#b08a48","transform=\"rotate(-18 "+(cx+18)+" "+(dy+dh-30)+")\"")); I.push(`<rect x="${cx+18}" y="${dy+dh-30}" width="40" height="6" fill="none" stroke="${ink}" stroke-width="1.2" transform="rotate(-18 ${cx+18} ${dy+dh-30})"/>`); }
  // walls: upper plaster (with chipped brick + stains), ground floor rusticated stone
  const upD=poly([[x0,top],[x0+w,top],[x0+w,G-gH],[x0,G-gH]]); P.push(PA(upD,wall));
  for(let k=0;k<7;k++){ P.push(PA(blob(x0+r()*w,top+r()*(f1H+f2H),30+r()*60,20+r()*40,r),shade(wall,r()<0.5?0.92:1.07),"opacity=\"0.6\"")); }
  for(const [bx,by,bw,bh] of [[x0+40,top+120,44,26],[x0+w-120,G-gH-60,58,30],[x0+300,top+40,36,20]]){ const d=blob(bx,by,bw,bh,r); P.push(PA(d,"#8a5a40")+PA(d,"url(#p-brick)")); I.push(`<path d="${d}" fill="none" stroke="${ink}" stroke-width="1" opacity="0.5"/>`); }
  const gD=poly([[x0,G-gH],[x0+w,G-gH],[x0+w,G],[x0,G]]); P.push(PA(gD,stone));
  for(let y=G-gH+2,k=0;y<G-4;y+=29,k++) for(let x=x0+(k%2)*35;x<x0+w;x+=70){ P.push(R(x+2,y+2,66,25,shade(stone,0.92+r()*0.16))); I.push(`<rect x="${f1(x+2)}" y="${f1(y+2)}" width="66" height="25" rx="2" fill="none" stroke="${ink}" stroke-width="1" opacity="0.45"/>`); }
  // string course + cornice with dentils and corbels
  P.push(R(x0-8,G-gH-12,w+16,16,V.stoneL)); I.push(`<rect x="${x0-8}" y="${G-gH-12}" width="${w+16}" height="16" fill="none" stroke="${ink}" stroke-width="2"/>`);
  P.push(R(x0-6,G-gH-f1H-8,w+12,10,shade(wall,1.15))); I.push(`<rect x="${x0-6}" y="${G-gH-f1H-8}" width="${w+12}" height="10" fill="none" stroke="${ink}" stroke-width="1.4"/>`);
  P.push(R(x0-16,top-20,w+32,22,V.stoneL)); I.push(`<rect x="${x0-16}" y="${top-20}" width="${w+32}" height="22" fill="none" stroke="${ink}" stroke-width="2.4"/>`);
  for(let x=x0-10;x<x0+w+10;x+=12) P.push(R(x,top+2,7,8,shade(wall,0.7)));
  for(let k=0;k<7;k++){ const bx=x0+20+k*(w-40)/6; P.push(PA(`M${bx-8},${top+2} l16,0 l0,10 q-8,16 -16,0Z`,V.stoneL)); I.push(LN(`M${bx-8},${top+2} l16,0 l0,10 q-8,16 -16,0Z`,1.4)); }
  // windows: first & second floor (3 each)
  const c={P,I,glow,frame,shut:true,shutC,box:true,snow:false,r,id:7,lit:false};
  const colsX=[x0+110,cx,x0+w-110];
  colsX.forEach((wx,i)=>{ const ww=78, wh=136; windowEl(c,wx-ww/2,G-gH-f1H+34,ww,wh,"sash",night&&i!==1,10+i); });
  colsX.forEach((wx,i)=>{ const ww=72, wh=116; windowEl({...c,box:i!==1},wx-ww/2,top+40,ww,wh,i===1?"arch":"sash",night&&i===0,20+i); });
  // small iron balcony on the first floor middle window
  { const bx=cx-70, by=G-gH-f1H+178; let bl=LN(`M${bx},${by-40} h140 M${bx},${by-6} h140`,2.6); for(let px=bx+4;px<bx+140;px+=7) bl+=LN(`M${px},${by-40} l0,34`,1.3); for(let px=bx+16;px<bx+130;px+=28) bl+=`<circle cx="${px}" cy="${by-23}" r="7" fill="none" stroke="${V.iron}" stroke-width="1.6"/>`;
    P.push(R(bx-6,by-6,152,10,V.stoneL)); POST.push(INK(bl)); for(const cbx of [bx+6,bx+120]) P.push(PA(`M${cbx},${by+4} l18,0 q-4,20 -18,24Z`,V.stoneL)); }
  // ground floor: door with fanlight + surround, bay window, small window
  const dX=x0+150, dW=96, dH=170;
  P.push(R(dX-34,G-dH-62,dW+68,dH+62,shade(stone,1.1))); for(const px of [dX-30,dX+dW+12]){ P.push(R(px,G-dH-40,18,dH+40,V.stoneL)); I.push(`<rect x="${px}" y="${G-dH-40}" width="18" height="${dH+40}" fill="none" stroke="${ink}" stroke-width="1.6"/>`); P.push(R(px-4,G-dH-50,26,12,V.stoneL)); }
  P.push(PA(poly([[dX-40,G-dH-56],[dX+dW/2,G-dH-92],[dX+dW+40,G-dH-56]]),V.stoneL)); I.push(`<path d="${poly([[dX-40,G-dH-56],[dX+dW/2,G-dH-92],[dX+dW+40,G-dH-56]])}" fill="none" stroke="${ink}" stroke-width="2"/>`);
  doorEl({P,I},dX,G-34,dW,dH-34,true,doorC);
  P.push(`<circle cx="${dX+dW/2}" cy="${G-dH+42}" r="9" fill="none" stroke="${V.gold}" stroke-width="3"/>`); // knocker
  P.push(R(dX+dW/2-14,G-110,28,6,V.gold)); // letter slot
  I.push(TX(dX+dW/2,G-dH-62,"No. 7",20,"FellSC","#5a3e24"));
  for(let s2=0;s2<3;s2++){ P.push(R(dX-30-s2*14,G-34+s2*12,dW+60+s2*28,12,V.stoneL)); I.push(`<rect x="${dX-30-s2*14}" y="${G-34+s2*12}" width="${dW+60+s2*28}" height="12" fill="none" stroke="${ink}" stroke-width="1.6"/>`); }
  // wall lantern beside the door
  { const lx=dX+dW+44, ly=G-dH-40; I.push(LN(`M${lx},${ly+50} l0,-20 q0,-14 14,-14`,3)); POST.push(lamp(lx+14,ly+40,0.5,night,glow)); }
  // bay window (three faces) with copper roof
  { const bx=x0+w-250, bw=210, by=G-gH+40, bh=150;
    o+=""; POST.push(`<path d="${poly([[bx+bw,by-10],[bx+bw+40,by],[bx+bw+40,G],[bx+bw,G]])}" fill="#1c140c" opacity="0.18" filter="url(#b6)"/>`);
    const L=poly([[bx,by+6],[bx+30,by-4],[bx+30,by+bh+16],[bx,by+bh+10]]), Rr=poly([[bx+bw-30,by-4],[bx+bw,by+6],[bx+bw,by+bh+10],[bx+bw-30,by+bh+16]]), F=poly([[bx+30,by-4],[bx+bw-30,by-4],[bx+bw-30,by+bh+16],[bx+30,by+bh+16]]);
    P.push(PA(poly([[bx-6,by-8],[bx+bw+6,by-8],[bx+bw+6,G-30],[bx-6,G-30]]),shade(stone,1.05)));
    for(const [d,sh] of [[L,0.85],[F,1],[Rr,0.78]]) P.push(PA(d,shade(frame,sh)));
    const panes=[[bx+6,by+8,20,bh],[bx+40,by+6,bw/2-46,bh],[bx+bw/2+6,by+6,bw/2-46,bh],[bx+bw-26,by+8,20,bh]];
    for(const [px,py,pw,ph] of panes){ P.push(R(px,py,pw,ph,night?"url(#gLit)":"url(#gGlass)")); I.push(`<rect x="${f1(px)}" y="${f1(py)}" width="${f1(pw)}" height="${f1(ph)}" fill="none" stroke="${ink}" stroke-width="1.8"/>`+LN(`M${f1(px)},${f1(py+ph*0.35)} h${f1(pw)} M${f1(px)},${f1(py+ph*0.7)} h${f1(pw)} M${f1(px+pw/2)},${f1(py)} v${f1(ph)}`,1.2,0.8)); if(night) glow.push({d:`M${f1(px)},${f1(py)} h${f1(pw)} v${f1(ph)} h${f1(-pw)}Z`,x:px+pw/2,y:py+ph/2,s:pw}); }
    P.push(PA(`M${bx+46},${by+bh+6} q14,-46 30,-30 q10,-20 18,0 q6,16 -6,30Z`,"#2e2a26")); // the cat in the window
    P.push(PA(`M${bx+52},${by+bh+6} l4,-40 l6,10 l6,-10 l2,14 q14,4 8,26Z`,"#2e2a26"));
    for(const d of [L,F,Rr]) I.push(`<path d="${d}" fill="none" stroke="${ink}" stroke-width="2.2"/>`);
    const roof=`M${bx-12},${by-6} L${bx+bw+12},${by-6} L${bx+bw-10},${by-46} Q${bx+bw/2},${by-62} ${bx+10},${by-46}Z`; P.push(PA(roof,V.copper)); for(let k=1;k<9;k++) I.push(LN(`M${bx+k*bw/9},${by-6} L${bx+10+k*(bw-20)/9},${by-50}`,1,0.6)); I.push(`<path d="${roof}" fill="none" stroke="${ink}" stroke-width="2.2"/>`);
    P.push(R(bx-8,by+bh+14,bw+16,10,V.stoneL)); P.push(R(bx-6,by+bh+24,bw+12,60,shade(stone,0.95))); I.push(`<rect x="${bx-6}" y="${by+bh+24}" width="${bw+12}" height="60" fill="none" stroke="${ink}" stroke-width="1.6"/>`); }
  // small window left of the door
  windowEl({...c,box:true},x0+30,G-gH+60,62,120,"sash",night,30);
  // ivy up the left side
  { let iv=""; for(let k=0;k<6;k++) iv+=LN(`M${x0+10+r()*70},${G} q${f1(-30+r()*60)},-200 ${f1(-10+r()*30)},${f1(-330-r()*200)}`,2.4,0.8,"#4a3a24");
    for(let k=0;k<520;k++){ const t=Math.pow(r(),0.75), lx=x0-8+r()*110*(1-t*0.5)+t*20, ly=G-t*520; iv+=`<ellipse cx="${f1(lx)}" cy="${f1(ly)}" rx="${f1(4+r()*3.5)}" ry="${f1(3+r()*2)}" transform="rotate(${f1(r()*180)} ${f1(lx)} ${f1(ly)})" fill="${pick(r,[V.leaf,V.leafD,V.leafL,V.leaf])}"/>`; } POST.push(`<g id="hivy">`+PAINT(iv)+`</g>`); }
  // drainpipe
  P.push(R(x0+w-16,top-6,16,16,"#3a3530")+R(x0+w-12,top+10,8,G-top-10,"#3a3530")); for(let y=top+60;y<G;y+=90) I.push(LN(`M${x0+w-16},${y} h16`,2.4));
  // shading
  const sh=PA(upD,"url(#gSide)")+R(x0,top,w,50,"url(#gEave)","opacity=\"0.8\"")+PA(gD,"url(#gSide)")+R(x0,G-70,w,70,"url(#gAO)");
  // pavement + street
  o+=`<g>${PAINT(P.join(""))}${sh}${INK(I.join(""))}${POST.join("")}</g>`;
  o+=PAINT(R(0,G,W0,62,"#b2a488")+R(0,G+62,W0,H0-G-62,"#8c7d66")+R(0,G+62,W0,H0-G-62,"url(#p-cobble)"),"wcs");
  let fl=""; for(let x=0;x<W0;x+=96) fl+=LN(`M${x},${G} l-6,62`,1.2,0.4); fl+=LN(`M0,${G+62} H${W0}`,2.4)+LN(`M0,${G} H${W0}`,1.6,0.6); o+=INK(fl);
  for(let i=0;i<380;i++){ const x=r()*W0, y=G+66+Math.pow(r(),0.8)*(H0-G-66); o+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(8+(y-G)*0.06)}" ry="${f1(4+(y-G)*0.025)}" fill="${pick(r,["#9a8a70","#8c7d66","#a39276","#7f725e"])}" stroke="${ink}" stroke-width="0.8" stroke-opacity="0.4"/>`; }
  // railings with spear finials either side of the steps, potted bay trees, vintage bicycle
  { let rl=""; for(const [ax,bx2] of [[x0+20,dX-60],[dX+dW+60,x0+w-270]]){ rl+=LN(`M${ax},${G-80} H${bx2} M${ax},${G-6} H${bx2}`,3,1,V.iron); for(let px=ax;px<=bx2;px+=13) rl+=LN(`M${px},${G-4} l0,-86`,2,1,V.iron)+PA(`M${px-4},${G-90} l4,-12 l4,12Z`,V.iron); }
    o+=`<g opacity="0.2" filter="url(#b2)" transform="translate(14,6)">${rl}</g>`+INK(rl); }
  const potTree=(px)=>PAINT(PA(poly([[px-26,G-34],[px-30,G-80],[px+30,G-80],[px+26,G-34]]),V.terracotta,`stroke="${ink}" stroke-width="2"`)+LN(`M${px},${G-80} l0,-60`,4,1,"#4a3626")+PA(blob(px,G-170,46,42,r),V.leafD)+PA(blob(px-6,G-176,38,34,r),V.leaf)+PA(blob(px-14,G-186,18,14,r),V.leafL));
  o+=`<g id="hpots">`+potTree(dX-96)+potTree(dX+dW+100)+`</g>`;
  { const bx=x0-120, by=G+20, wr=46; let b=`<circle cx="${bx}" cy="${by-wr}" r="${wr}" fill="none" stroke="${V.iron}" stroke-width="4"/><circle cx="${bx+150}" cy="${by-wr}" r="${wr}" fill="none" stroke="${V.iron}" stroke-width="4"/>`;
    for(let k=0;k<12;k++){ const a=k/12*6.283; b+=LN(`M${bx},${by-wr} l${f1(Math.cos(a)*wr)},${f1(Math.sin(a)*wr)} M${bx+150},${by-wr} l${f1(Math.cos(a)*wr)},${f1(Math.sin(a)*wr)}`,0.8,0.7,V.iron); }
    b+=LN(`M${bx},${by-wr} L${bx+60},${by-wr} L${bx+44},${by-wr-62} L${bx+118},${by-wr-58} L${bx+150},${by-wr} M${bx+60},${by-wr} L${bx+118},${by-wr-58} M${bx+44},${by-wr-62} l-6,-12 M${bx+118},${by-wr-58} l-8,-24 l-22,-4`,4,1,"#3f5a4a");
    b+=PA(`M${bx+26},${by-wr-78} q14,-6 28,0 l-4,6 h-20Z`,"#4a3324")+R(bx+66,by-wr-46,46,22,"#7a5536",`stroke="${ink}" stroke-width="1.4"`); o+=INK(b); }
  // street lamp, right foreground
  o+=lamp(1760,G+40,2.2,night,glow);
  // smoke + light
  o+=`<g filter="url(#b6)" opacity="${night?0.15:0.35}">${smoke.map(([sx,sy])=>PA(`M${sx},${sy} C${sx-16},${sy-50} ${sx+24},${sy-90} ${sx+8},${sy-150} C${sx+36},${sy-110} ${sx+6},${sy-50} ${sx+10},${sy}Z`,"#ece6da")).join("")}</g>`;
  if(night) o+=`<rect width="${W0}" height="${H0}" fill="#24365a" opacity="0.5" style="mix-blend-mode:multiply"/>`+`<mask id="hocc" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><rect width="1920" height="1080" fill="#fff"/><use href="#hivy" filter="url(#toBlack)"/><use href="#hpots" filter="url(#toBlack)"/></mask>`+glowPass(glow,1,0,"hocc");
  else o+=`<circle cx="300" cy="120" r="900" fill="url(#gGlow)" opacity="0.18" style="mix-blend-mode:screen"/>`;
  return o+finish(W0,H0,0.7); }
