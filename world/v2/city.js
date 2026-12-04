// CITY-001 Lanternfall, CAM-A "river embankment, looking north" - v2. Same layout as v1: townhouse row, clock tower right of centre,
// north quay with lamps, river Vell. New: stone bridge in the right foreground, back rows, trees, boats, framing lamp + foliage.
const TOD2={
  morning:{sky:["#aebfc0","#d3d7c7","#ece0c0"],cloud:"#f6eedb",cop:0.75,sun:[330,300],sunC:"#fff3d6",tint:["#f2e7cf",0.0],light:0,lamps:false,fog:0.1,water:["#8a9e9c","#6f8584"],haze:"#d9dccd",smoke:0.35,birds:true},
  golden:{sky:["#c4824a","#e2aa66","#f2d398"],cloud:"#f7c98a",cop:0.8,sun:[360,560],sunC:"#ffe2a0",tint:["#ffa850",0.2],light:0.12,lamps:false,fog:0.04,water:["#b48a5c","#8a6a4a"],haze:"#f0c890",smoke:0.25,warm:true},
  night:{sky:["#0d1219","#18202b","#273039"],cloud:"#3a4450",cop:0.5,moon:[1180,150],sunC:"#efe8d2",tint:["#24365a",0.5],light:0.34,lamps:true,fog:0.04,water:["#1e2a33","#141c23"],haze:"#2a3442",smoke:0.15,stars:true},
  fog:{sky:["#aeaca0","#c4c0b0","#d0cbbb"],cloud:"#d8d3c3",cop:0.4,sun:[400,330],sunC:"#ece6d2",tint:["#c9c3b0",0.12],light:0.16,lamps:true,fog:0.5,water:["#99a09a","#868c86"],haze:"#d3cebd",smoke:0.2},
  rain:{sky:["#454d53","#5a6264","#6e7371"],cloud:"#5c6466",cop:0.85,sun:[420,300],sunC:"#9aa0a0",tint:["#36404c",0.34],light:0.24,lamps:true,fog:0.18,water:["#46525a","#36414a"],haze:"#6a7274",smoke:0.1,rain:true,wet:true},
  snow:{sky:["#9da7ae","#bfc5c7","#d9dcd8"],cloud:"#e6e8e4",cop:0.7,sun:[420,300],sunC:"#f4f2ea",tint:["#d6dfe8",0.14],light:0.2,lamps:true,fog:0.16,water:["#74848a","#5f6e74"],haze:"#d7dcdc",smoke:0.45,snow:true}};
const CITY={W:1920,H:1080,hz:648,f:1300,cy:3,quayTop:706,water:745};
const P3=(X,Y,Z)=>[960+X*CITY.f/Z, CITY.hz+(CITY.cy-Y)*CITY.f/Z];
function cityRow(){ // deterministic building list
  const out=[]; let x=-40,id=1; while(x<1960){ if(out.length===8){ out.push({tower:true,x:x+70}); x+=150; continue; }
    const w=128+Math.floor(H3(id,1,2)*86), h=250+Math.floor(H3(id,3,4)*190); out.push({x,w,h,id}); x+=w+(H3(id,5,6)<0.3?26:4); id++; } return out; }
function city(tod){ const t=TOD2[tod], {W:W0,H:H0}=CITY, glow=[], smoke=[], r=mk(4242); let o="";
  // sky
  o+=`<defs><linearGradient id="sk_${tod}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.sky[0]}"/><stop offset="0.55" stop-color="${t.sky[1]}"/><stop offset="1" stop-color="${t.sky[2]}"/></linearGradient>
   <linearGradient id="wt_${tod}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.water[0]}"/><stop offset="1" stop-color="${t.water[1]}"/></linearGradient>
   <clipPath id="wclip_${tod}"><rect x="0" y="${CITY.water}" width="${W0}" height="${H0-CITY.water}"/></clipPath></defs>`;
  o+=`<rect width="${W0}" height="${H0}" fill="url(#sk_${tod})"/><rect width="${W0}" height="${H0*0.7}" filter="url(#blot)" opacity="0.35" style="mix-blend-mode:multiply"/>`;
  if(t.stars) for(let i=0;i<160;i++) o+=`<circle cx="${f1(r()*W0)}" cy="${f1(r()*H0*0.45)}" r="${f1(0.6+r()*1.4)}" fill="#efe6cc" opacity="${f1(0.3+r()*0.6)}"/>`;
  if(t.moon) o+=`<circle cx="${t.moon[0]}" cy="${t.moon[1]}" r="200" fill="#e9e1c8" opacity="0.1" filter="url(#b40)"/><circle cx="${t.moon[0]}" cy="${t.moon[1]}" r="46" fill="${t.sunC}"/><circle cx="${t.moon[0]-12}" cy="${t.moon[1]-8}" r="9" fill="#cfc6aa" opacity="0.6"/><circle cx="${t.moon[0]+14}" cy="${t.moon[1]+12}" r="6" fill="#cfc6aa" opacity="0.5"/>`;
  else o+=`<circle cx="${t.sun[0]}" cy="${t.sun[1]}" r="${t.warm?220:160}" fill="${t.sunC}" opacity="${t.warm?0.55:0.45}" filter="url(#b40)"/><circle cx="${t.sun[0]}" cy="${t.sun[1]}" r="${t.warm?70:52}" fill="${t.sunC}" opacity="0.85" filter="url(#b6)"/>`;
  const cr=mk(77); for(let i=0;i<6;i++) o+=cloudShape(120+i*330+cr()*120,110+cr()*170,320+cr()*220,t.cloud,t.cop*(0.5+cr()*0.5),cr);
  if(t.birds) for(let i=0;i<9;i++){ const bx=640+r()*400, by=200+r()*120; o+=LN(`M${f1(bx)},${f1(by)} q6,-6 12,0 q6,-6 12,0`,1.8,0.7); }
  // Greyspine hills (far)
  const hill1=`M0,560 C200,470 380,430 560,500 S900,470 1060,430 S1400,380 1560,450 S1820,420 1920,460 L1920,${CITY.quayTop} L0,${CITY.quayTop}Z`;
  const hill2=`M0,600 C240,540 420,560 640,540 S1000,520 1240,560 S1640,530 1920,560 L1920,${CITY.quayTop} L0,${CITY.quayTop}Z`;
  o+=PAINT(PA(hill1,"#7d7f6a")+PA(hill1,"url(#p-hatch)","opacity=\"0.5\"")+PA(hill2,"#6d7258"),"wc")+INK(LN(hill1.split(" L1920")[0],2,0.5)+LN(hill2.split(" L1920")[0],2,0.4));
  if(t.snow) o+=PA(`M0,560 C200,470 380,430 560,500 S900,470 1060,430 S1400,380 1560,450 S1820,420 1920,460 L1920,480 C1700,470 1560,470 1400,420 S1000,470 900,490 S400,470 0,590Z`,V.snow,"opacity=\"0.85\" filter=\"url(#wcs)\"");
  o+=`<rect width="${W0}" height="${CITY.quayTop}" fill="${t.haze}" opacity="0.45"/>`;
  // distant skyline: dome, spires, back roofs
  let far=""; const fr=mk(99); for(let x=-20;x<1960;){ const w=60+fr()*70, h=120+fr()*120, b=CITY.quayTop-120; far+=PA(poly([[x,b+120],[x,b-h+120],[x+w/2,b-h+120-w*0.4],[x+w,b-h+120],[x+w,b+120]]),shade("#6a5e52",0.9+fr()*0.25)); x+=w-6; }
  far+=PA(`M240,${CITY.quayTop-300} Q240,${CITY.quayTop-420} 330,${CITY.quayTop-430} Q420,${CITY.quayTop-420} 420,${CITY.quayTop-300}Z`,"#6f7a6e")+R(230,CITY.quayTop-300,200,80,"#7a6c5c")+LN(`M330,${CITY.quayTop-430} l0,-50`,4,1,"#5a5046");
  far+=PA(poly([[1040,CITY.quayTop-260],[1068,CITY.quayTop-470],[1096,CITY.quayTop-260]]),"#5e5a54");
  o+=PAINT(far,"wcs")+`<rect width="${W0}" height="${CITY.quayTop}" fill="${t.haze}" opacity="${0.5+t.fog*0.4}"/>`;
  // back row of houses (smaller, behind)
  let back="", bglow=[]; for(let k=0;k<13;k++){ const bw=110+H3(k,9,9)*60, bx=-30+k*158, bh=300+H3(k,8,8)*200; back+=facade(bx,CITY.quayTop,bw,bh,200+k,{light:t.light*0.6,snow:t.snow,glow:bglow}).svg; }
  o+=`<g transform="translate(0,${CITY.quayTop}) scale(1,0.92) translate(0,${-CITY.quayTop})">${back}</g>`+glowPass(bglow,t.lamps?0.55:0)+`<rect width="${W0}" height="${CITY.quayTop}" fill="${t.haze}" opacity="${0.32+t.fog*0.5}"/>`;
  if(t.fog>0.3) o+=`<rect y="${CITY.quayTop-260}" width="${W0}" height="260" fill="${t.haze}" opacity="0.35" filter="url(#b14)"/>`;
  // main row + tower + quay -> grouped for reflection
  let row=""; for(const b of cityRow()){ if(b.tower){ row+=clockTower(b.x,CITY.quayTop,0.8,{lit:t.lamps,glow,snow:t.snow}); continue; } row+=facade(b.x,CITY.quayTop,b.w,b.h,b.id,{light:t.light,snow:t.snow,glow,smoke}).svg; }
  // laundry line between two houses + quay trees
  row+=INK(LN(`M560,${CITY.quayTop-300} Q640,${CITY.quayTop-270} 720,${CITY.quayTop-305}`,1.4,0.9));
  for(let k=0;k<6;k++){ const lx=580+k*24, ly=CITY.quayTop-290+Math.sin(k)*3; row+=PAINT(PA(poly([[lx,ly],[lx+16,ly+1],[lx+15,ly+22+(k%2)*8],[lx+1,ly+20]]),pick(r,["#e8dfcc","#b9c4c4","#c9a08a","#d8cfa8"])),"wcs"); }
  row+=`<g id="trees_${tod}">`; for(const [tx,ts,ti] of [[330,1.15,1],[905,1.0,2],[1250,1.1,3]]) row+=tree(tx,CITY.quayTop+4,ts,ti,{snow:t.snow,autumn:false}); row+=`</g>`;
  // quay wall, steps, railing, lamps
  const qd=poly([[0,CITY.quayTop],[W0,CITY.quayTop],[W0,CITY.water],[0,CITY.water]]);
  row+=PAINT(PA(qd,"#9a8e76")+PA(qd,"url(#p-stone)")+R(0,CITY.quayTop-4,W0,8,V.stoneL)+R(0,CITY.water-10,W0,10,"#5f6a5a","opacity=\"0.5\""))+INK(LN(`M0,${CITY.quayTop+4} H${W0}`,2));
  const stp=[]; for(let k=0;k<7;k++) stp.push(R(150+k*12,CITY.quayTop+k*5.5,90,6,V.stoneL)); row+=PAINT(stp.join(""),"wcs");
  let rail=LN(`M0,${CITY.quayTop-30} H${W0} M0,${CITY.quayTop-6} H${W0}`,2.2); for(let x=4;x<W0;x+=9) rail+=LN(`M${x},${CITY.quayTop-30} l0,24`,1.2,0.8); for(let x=40;x<W0;x+=90) rail+=LN(`M${x},${CITY.quayTop-36} l0,32`,3.4);
  row+=INK(rail);
  for(let lx=90;lx<W0;lx+=230) row+=lamp(lx,CITY.quayTop-2,0.8,t.lamps,glow);
  if(t.snow) row+=PAINT(R(0,CITY.quayTop-10,W0,8,V.snow)+LN(`M0,${CITY.quayTop-32} H${W0}`,4,0.9,V.snow),"wcs");
  for(let k=0;k<7;k++){ const rx=300+k*230; row+=INK(`<circle cx="${rx}" cy="${CITY.quayTop+24}" r="5" fill="none" stroke="${V.iron}" stroke-width="2"/>`); }
  o+=`<g id="row_${tod}">${row}</g>`;
  // river
  o+=`<rect x="0" y="${CITY.water}" width="${W0}" height="${H0-CITY.water}" fill="url(#wt_${tod})"/>`;
  o+=`<g clip-path="url(#wclip_${tod})"><g filter="url(#ripple)" opacity="${t.wet?0.5:0.42}"><use href="#row_${tod}" transform="translate(0,${2*CITY.water}) scale(1,-1)"/></g></g>`;
  o+=`<rect x="0" y="${CITY.water}" width="${W0}" height="${H0-CITY.water}" fill="url(#wt_${tod})" opacity="0.45"/>`;
  let rip=""; for(let i=0;i<140;i++){ const ry=CITY.water+10+Math.pow(r(),1.4)*(H0-CITY.water-10), rx=r()*W0, rl=20+(ry-CITY.water)*0.25*r(); rip+=LN(`M${f1(rx)},${f1(ry)} q${f1(rl/2)},-2 ${f1(rl)},0`,1+(ry-CITY.water)/200,0.35,i%3?"#e9e2cf":"#2a3236"); }
  o+=INK(rip); if(t.rain) for(let i=0;i<120;i++){ const rx=r()*W0, ry=CITY.water+r()*(H0-CITY.water); o+=`<ellipse cx="${f1(rx)}" cy="${f1(ry)}" rx="${f1(4+r()*8)}" ry="${f1(1+r()*2)}" fill="none" stroke="#c9d0d2" stroke-width="1" opacity="0.5"/>`; }
  // moored boats
  const boat=(bx,by,s,col)=>{ const hull=`M${f1(bx-60*s)},${f1(by-16*s)} Q${f1(bx)},${f1(by+14*s)} ${f1(bx+66*s)},${f1(by-18*s)} L${f1(bx+58*s)},${f1(by-4*s)} Q${f1(bx)},${f1(by+12*s)} ${f1(bx-54*s)},${f1(by-2*s)}Z`;
    return PAINT(PA(hull,col)+PA(`M${f1(bx-60*s)},${f1(by-16*s)} Q${f1(bx)},${f1(by+2*s)} ${f1(bx+66*s)},${f1(by-18*s)} L${f1(bx+60*s)},${f1(by-24*s)} Q${f1(bx)},${f1(by-6*s)} ${f1(bx-56*s)},${f1(by-22*s)}Z`,shade(col,1.25))+(t.snow?LN(`M${f1(bx-50*s)},${f1(by-20*s)} Q${f1(bx)},${f1(by-4*s)} ${f1(bx+56*s)},${f1(by-21*s)}`,4,0.9,V.snow):""))
      +INK(`<path d="${hull}" fill="none" stroke="${V.ink}" stroke-width="2"/>`+LN(`M${f1(bx-40*s)},${f1(by-16*s)} L${f1(bx-90*s)},${f1(CITY.quayTop+24)}`,1.2,0.7))
      +`<ellipse cx="${f1(bx)}" cy="${f1(by+4*s)}" rx="${f1(70*s)}" ry="${f1(6*s)}" fill="#1c140c" opacity="0.18" filter="url(#b6)"/>`; };
  o+=boat(420,CITY.water+70,1.25,"#5d4a34")+boat(760,CITY.water+140,1.6,"#3f5a4f");
  // stone bridge (projected), lower right
  o+=`<g id="fg_${tod}">`+bridge(t,glow);
  // foreground framing: big lamp left + overhanging foliage top-left
  o+=lamp(70,H0+40,3.1,t.lamps,glow);
  let fol=""; const lr=mk(55); for(let k=0;k<26;k++){ const fx=-40+lr()*420*(1-k/40), fy=-30+lr()*170*(1-k/40); fol+=PA(blob(fx,fy,50+lr()*40,34+lr()*26,lr),pick(lr,[V.leafD,V.leaf,V.leafD])); }
  for(let k=0;k<20;k++){ const fx=-20+lr()*360, fy=-10+lr()*140; fol+=PA(blob(fx,fy,20+lr()*20,14+lr()*12,lr),V.leafL,"opacity=\"0.8\""); }
  o+=`</g>`; o+=INK(LN(`M-10,40 Q160,70 360,40`,6,1,"#3a2a1c")+LN(`M120,58 Q190,110 250,120`,3,1,"#3a2a1c"))+PAINT(fol);
  if(t.snow) o+=PAINT(Array.from({length:14},(_,k)=>PA(blob(-20+k*28,30+(k%3)*30+k*4,26,10,lr),V.snow)).join(""),"wcs");
  // smoke
  if(t.smoke){ let sm=""; for(const [sx,sy] of smoke){ sm+=PA(`M${f1(sx)},${f1(sy)} C${f1(sx-14)},${f1(sy-40)} ${f1(sx+20)},${f1(sy-70)} ${f1(sx+6)},${f1(sy-120)} C${f1(sx+30)},${f1(sy-90)} ${f1(sx+4)},${f1(sy-40)} ${f1(sx+8)},${f1(sy)}Z`,"#e8e2d4"); } o+=`<g filter="url(#b6)" opacity="${t.smoke}">${sm}</g>`; }
  // atmosphere
  if(t.fog){ o+=`<rect width="${W0}" height="${H0}" fill="${t.haze}" opacity="${t.fog*0.45}"/><rect y="${CITY.water-60}" width="${W0}" height="200" fill="${t.haze}" opacity="${t.fog*0.9}" filter="url(#b40)"/>`; }
  if(t.tint[1]) o+=`<rect width="${W0}" height="${H0}" fill="${t.tint[0]}" opacity="${t.tint[1]}" style="mix-blend-mode:multiply"/>`;
  if(t.moon) o+=`<circle cx="${t.moon[0]}" cy="${t.moon[1]}" r="46" fill="#e9e1c8" opacity="0.75" style="mix-blend-mode:screen"/><circle cx="${t.moon[0]}" cy="${t.moon[1]}" r="170" fill="#9fb0c8" opacity="0.12" filter="url(#b40)" style="mix-blend-mode:screen"/>`;
  if(t.warm) o+=`<circle cx="${t.sun[0]}" cy="${t.sun[1]}" r="900" fill="url(#gGlow)" opacity="0.35" style="mix-blend-mode:screen"/>`;
  o+=`<mask id="occ_${tod}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W0}" height="${H0}"><rect width="${W0}" height="${H0}" fill="#fff"/><use href="#trees_${tod}" filter="url(#toBlack)"/><use href="#fg_${tod}" filter="url(#toBlack)"/></mask>`; o+=glowPass(glow,t.lamps?1:t.light>0?0.8:0,CITY.water,`occ_${tod}`);
  if(t.rain){ let rn=""; for(let i=0;i<520;i++){ const rx=r()*W0*1.1, ry=r()*H0, l=18+r()*26; rn+=LN(`M${f1(rx)},${f1(ry)} l${f1(-l*0.28)},${f1(l)}`,1.1,0.35+r()*0.3,"#d6dde0"); } o+=rn; }
  if(t.snow){ let sn=""; for(let i=0;i<420;i++){ const z=r(); sn+=`<circle cx="${f1(r()*W0)}" cy="${f1(r()*H0)}" r="${f1(1+z*5.6)}" fill="#fbfaf5" opacity="${f1(0.45+z*0.5)}"/>`; } o+=`<g filter="url(#b2)" opacity="0.6">${sn}</g>${sn}`; }
  return o+finish(W0,H0,tod==="night"?1:0.75); }
function bridge(t,glow){ let P="",I="",S=""; const X=5.4, deck=2.15, par=2.7, Zs=[40,33.5,28,23.5,19.6,16.2,13.4,11,9,7.3,6];
  const face=[P3(X,par,40),P3(X,par,5.6),P3(X,-0.2,5.6),P3(X,-0.2,40)]; P+=PA(poly(face),"#a29479")+PA(poly(face),"url(#gSide)","opacity=\"0.4\"");
  // stone courses (perspective-correct)
  for(let y=0.35;y<par;y+=0.38) I+=LN(line([P3(X,y,40),P3(X,y,5.6)]),1,0.35);
  for(let k=0;k<Zs.length-1;k++) for(let y=0;y<par;y+=0.38){ const z=Zs[k]-(Zs[k]-Zs[k+1])*((Math.floor(y/0.38)%2)?0.33:0.66); I+=LN(line([P3(X,y,z),P3(X,y+0.38,z)]),0.9,0.3); }
  // arches between piers
  for(let k=0;k<Zs.length-1;k++){ const za=Zs[k]-0.5, zb=Zs[k+1]+0.5, pts=[]; for(let i=0;i<=20;i++){ const a=Math.PI*i/20, z=(za+zb)/2+Math.cos(a)*(za-zb)/2, y=0.3+Math.sin(a)*1.5; pts.push(P3(X,y,z)); }
    const op=[P3(X,-0.2,za),...pts,P3(X,-0.2,zb)]; S+=PA(poly(op),"#2f2a24"); 
    I+=`<path d="${line(op)}" fill="none" stroke="${V.ink}" stroke-width="2.4"/>`;
    for(let i=1;i<20;i+=2){ const a=Math.PI*i/20, z=(za+zb)/2+Math.cos(a)*(za-zb)/2; I+=LN(line([P3(X,0.3+Math.sin(a)*1.5,z),P3(X,0.3+Math.sin(a)*1.85,z+Math.cos(a)*0.3)]),1.3,0.6); }
    } 
  // parapet coping + string course + lamps on piers
  const cop=[P3(X-0.08,par+0.12,40),P3(X-0.08,par+0.12,5.6),P3(X-0.08,par-0.12,5.6),P3(X-0.08,par-0.12,40)]; P+=PA(poly(cop),V.stoneL); I+=`<path d="${poly(cop)}" fill="none" stroke="${V.ink}" stroke-width="2"/>`;
  I+=LN(line([P3(X,deck,40),P3(X,deck,5.6)]),2.4,0.8);
  if(t.snow) P+=PA(poly([P3(X-0.1,par+0.3,40),P3(X-0.1,par+0.3,5.6),P3(X-0.1,par+0.1,5.6),P3(X-0.1,par+0.1,40)]),V.snow);
  if(t.wet) P+=PA(poly([P3(X-0.01,1.2,40),P3(X-0.01,1.2,5.6),P3(X-0.01,-0.2,5.6),P3(X-0.01,-0.2,40)]),"#d6dde0","opacity=\"0.12\"");
  let L=""; for(const z of [28,19.6,13.4,9]){ const [bx,by]=P3(X-0.05,par+0.12,z), s=CITY.f/z/120; L+=lamp(bx,by,s,t.lamps,glow); }
  const sh=`<path d="${poly([P3(X,0,40),P3(X,0,5.6),P3(X+2,0,5.6)])}" fill="#1c140c" opacity="0.25" filter="url(#b14)"/>`;
  return sh+PAINT(P)+PAINT(S,"wcs")+INK(I)+L; }
