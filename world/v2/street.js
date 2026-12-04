// STREET-001 Lantern Lane, Old Quarter, Lanternfall - street-level view (CAM-A, eye height 1.6 m), late-afternoon light.
// True one-point perspective: every facade element is placed in metres on the wall planes and projected.
const ST={f:940,cx:960,hz:640,eye:1.6,wx:6.0};
const SP=(X,Y,Z)=>[ST.cx+X*ST.f/Z, ST.hz+(ST.eye-Y)*ST.f/Z];
function streetBuildings(side){ const out=[]; let z=3.2, id=side<0?500:600; const r=mk(side<0?71:73);
  while(z<70){ const w=4.2+r()*3.2, H=9+r()*6.5; out.push({z0:z,z1:z+w,H,id,
      type:pick(r,["gable","gable","flat","gable","step"]),col:pick(r,PLASTER.concat(["#8a5238","#7d4a33","#9a8c74"])),
      shop:r()<0.55,awn:r()<0.6,sign:r()<0.4,frame:pick(r,["#e4d8bc","#5b6a55","#4d5a5f","#e4d8bc"]),shut:r()<0.4,shutC:pick(r,["#5f6b52","#4f5f63","#6b4a3a","#556b6b"]),
      box:r()<0.55,timber:r()<0.25,roof:pick(r,ROOFS),door:pick(r,["#3f5a4f","#6b3a2e","#384a5c","#5a4a2e"]),shopC:pick(r,["#4f5f4a","#5d3a2c","#3f4f5a","#6b5233","#5a4a5a"]),
      sname:pick(r,SIGNS)}); z+=w+(r()<0.18?1.6:0.05); id++; }
  return out; }
function street(){ const r=mk(808), W0=1920, H0=1080, s=ST; let o="", glow=[];
  o+=`<defs><linearGradient id="stsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a25e"/><stop offset="0.6" stop-color="#efcf96"/><stop offset="1" stop-color="#f6e2b6"/></linearGradient>
   <linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a7a62"/><stop offset="1" stop-color="#5e5244"/></linearGradient></defs>`;
  o+=`<rect width="${W0}" height="${H0}" fill="url(#stsky)"/>`+cloudShape(900,220,500,"#fbe7c0",0.7,r)+cloudShape(1300,120,420,"#f8dcae",0.6,r);
  // far end: cross-street facades + clock tower (2D elevations placed at depth)
  const place=(svg,X,Z,unit=32.5)=>{ const [px,py]=SP(X,0,Z), k=(s.f/Z)/unit; return `<g transform="translate(${f1(px)},${f1(py)}) scale(${k.toFixed(4)})">${svg}</g>`; };
  o+=place(clockTower(0,0,1.25,{}),1.4,96);
  let endRow=""; let ex=-560; for(let k=0;k<6;k++){ const w=150+H3(k,4,4)*60, h=300+H3(k,5,5)*150; endRow+=facade(ex,0,w,h,700+k,{light:0.15,glow:[]}).svg; ex+=w+4; }
  o+=place(endRow,0,80)+`<rect width="${W0}" height="${H0}" fill="#f3d9a6" opacity="0.38"/>`;
  // ground: road, cobbles, pavements, curbs, gutter
  const g=(X,Z)=>SP(X,0,Z);
  o+=PA(poly([g(-s.wx,1.2),g(s.wx,1.2),g(s.wx,90),g(-s.wx,90)]),"url(#road)");
  let cob=""; for(let z=1.6;z<75;z*=1.032){ const dz=z*0.032; for(let x=-4.25+(Math.round(z*7)%2)*0.16;x<4.25;x+=0.32){ const [cx,cy]=g(x+(r()-0.5)*0.05,z), rx=0.145*s.f/z, ry=Math.max(0.6,(dz*0.42)*s.eye*s.f/(z*z));
      cob+=`<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${pick(r,["#9a8a70","#8c7d66","#a39276","#7f725e","#958a74"])}"${z<14?` stroke="${V.ink}" stroke-width="${f1(Math.min(1.6,14/z))}" stroke-opacity="0.55"`:""}/>`; } }
  o+=PAINT(cob,"wcs");
  for(const side of [-1,1]){ const xc=side*4.3, xw=side*s.wx;
    o+=PAINT(PA(poly([g(xc,1.2),g(xw,1.2),g(xw,90),g(xc,90)]),"#a89a80"),"wcs");
    let sl=""; for(let z=2;z<75;z+=1.1) sl+=LN(line([SP(xc,0.15,z),SP(xw,0.15,z)]),Math.max(0.6,8/z),0.45); sl+=LN(line([SP(side*4.4,0.15,1.2),SP(side*4.4,0.15,90)]),1,0.3);
    const curb=poly([SP(xc,0.15,1.2),SP(xc,0.15,90),SP(xc,0,90),SP(xc,0,1.2)]); o+=PA(curb,"#b9ab8e")+INK(`<path d="${curb}" fill="none" stroke="${V.ink}" stroke-width="1.6"/>`+sl); }
  o+=INK(LN(line([g(0,1.2),g(0,90)]),3,0.3));
  // puddles reflecting sky
  for(const [px,pz,pw] of [[-1.6,6,1.1],[2.2,10,0.9],[0.4,17,1.2],[-2.4,26,0.8]]){ const [cx,cy]=g(px,pz), rx=pw*s.f/pz/2, ry=rx*s.eye/pz*1.1; const pd=blob(cx,cy,rx,ry,r,12); o+=`<path d="${pd}" fill="#f0d6a2" opacity="0.38"/><path d="${pd}" fill="none" stroke="#fff4d8" stroke-width="1.5" opacity="0.35"/>`; }
  // long shadow from the left buildings over the street
  o+=PA(poly([g(-s.wx,1.2),g(2.6,1.2),g(1.2,30),g(-0.5,90),g(-s.wx,90)]),"#2a3552","opacity=\"0.28\" style=\"mix-blend-mode:multiply\" filter=\"url(#b6)\"");
  o+=PA(poly([g(1.8,1.2),g(s.wx,1.2),g(s.wx,90),g(0.6,90)]),"#1c140c","opacity=\"0.14\"");
  // buildings: far -> near on each side
  const all=[...streetBuildings(-1).map(b=>({...b,side:-1})),...streetBuildings(1).map(b=>({...b,side:1}))].sort((a,b)=>b.z0-a.z0);
  for(const b of all) o+=sideBuilding(b,glow,r);
  // right-wall shadow line (lower floors in shade, upper floors catch the sun)
  // props: lamps, bunting, laundry, hanging signs, pots, cat, pigeons
  let props=""; const lamps=[[-4.6,7],[4.6,10],[-4.6,19],[4.6,23],[-4.6,32],[4.6,37],[-4.6,47],[4.6,54],[-4.6,63],[4.6,67]].sort((a,b)=>b[1]-a[1]);
  for(const [lx,lz] of lamps){ const [px,py]=SP(lx,0,lz), k=(s.f/lz)*4.4/200; props+=lamp(px,py,k,false,glow)+`<ellipse cx="${f1(px+30*k)}" cy="${f1(py)}" rx="${f1(26*k)}" ry="${f1(5*k)}" fill="#1c140c" opacity="0.25"/>`; }
  const bunt=(z,y)=>{ let pts=[]; for(let i=0;i<=24;i++){ const x=-s.wx+i*(2*s.wx/24), sag=1.3*(1-Math.pow(x/s.wx,2)); pts.push([x,y-sag]); } let b2=LN(line(pts.map(p=>SP(p[0],p[1],z))),Math.max(1,14/z),0.9);
    for(let i=1;i<24;i++){ const [x,y2]=pts[i], a=SP(x-0.18,y2,z), c=SP(x+0.18,y2,z), d=SP(x,y2-0.55,z); b2+=PA(poly([a,c,d]),pick(r,["#b8453a","#d9c8a0","#3f5a4a","#c9a03c","#5a4a6a"]),`stroke="${V.ink}" stroke-width="${f1(Math.max(0.6,8/z))}"`); } return b2; };
  props+=bunt(40,9.5)+bunt(14,8.6);
  let ld=LN(line(Array.from({length:21},(_,i)=>{ const x=-s.wx+i*(2*s.wx/20); return SP(x,11.4-0.8*(1-Math.pow(x/s.wx,2)),27); })),1.2,0.9);
  for(let i=2;i<19;i+=2){ const x=-s.wx+i*(2*s.wx/20), y=11.4-0.8*(1-Math.pow(x/s.wx,2)); ld+=PA(poly([SP(x-0.3,y,27),SP(x+0.3,y,27),SP(x+0.28,y-0.9-(i%4?0.3:0),27),SP(x-0.28,y-0.85,27)]),pick(r,["#e8dfcc","#b9c4c4","#c9a08a","#d8cfa8"]),`stroke="${V.ink}" stroke-width="0.8"`); }
  props=PAINT(ld,"wcs")+props;
  // flower pots, barrels, crates along the walls
  const pot=(X,Z)=>{ const [px,py]=SP(X,0,Z), k=s.f/Z/100; return PA(poly([[px-14*k,py],[px-18*k,py-26*k],[px+18*k,py-26*k],[px+14*k,py]]),V.terracotta,`stroke="${V.ink}" stroke-width="${f1(1.4*k)}"`)+PA(blob(px,py-38*k,24*k,16*k,r),V.leaf)+`<circle cx="${f1(px-6*k)}" cy="${f1(py-44*k)}" r="${f1(5*k)}" fill="#b8453a"/><circle cx="${f1(px+8*k)}" cy="${f1(py-40*k)}" r="${f1(4*k)}" fill="#e8dcc8"/>`; };
  const barrel=(X,Z)=>{ const [px,py]=SP(X,0,Z), k=s.f/Z/100; return PA(`M${f1(px-22*k)},${f1(py)} Q${f1(px-28*k)},${f1(py-32*k)} ${f1(px-22*k)},${f1(py-64*k)} L${f1(px+22*k)},${f1(py-64*k)} Q${f1(px+28*k)},${f1(py-32*k)} ${f1(px+22*k)},${f1(py)}Z`,"#7a5536",`stroke="${V.ink}" stroke-width="${f1(1.6*k)}"`)+LN(`M${f1(px-25*k)},${f1(py-16*k)} h${f1(50*k)} M${f1(px-25*k)},${f1(py-48*k)} h${f1(50*k)}`,2.4*k,0.9,"#3a3530"); };
  const crate=(X,Z)=>{ const [px,py]=SP(X,0,Z), k=s.f/Z/100; return R(px-24*k,py-40*k,48*k,40*k,"#9a7a50",`stroke="${V.ink}" stroke-width="${f1(1.5*k)}"`)+LN(`M${f1(px-24*k)},${f1(py-40*k)} l${f1(48*k)},${f1(40*k)} M${f1(px-24*k)},${f1(py-20*k)} h${f1(48*k)}`,1.2*k,0.6)+R(px-20*k,py-56*k,40*k,16*k,"#c08a4a","rx=\""+f1(6*k)+"\""); };
  let small=[[pot,-5.65,5.2],[pot,5.65,7.8],[barrel,-5.5,12],[crate,5.4,14.5],[pot,-5.65,20],[barrel,5.5,25],[pot,5.65,31],[crate,-5.4,36]].sort((a,b)=>b[2]-a[2]).map(([fn,X,Z])=>fn(X,Z)).join("");
  props+=PAINT(small,"wcs");
  // a cat on a doorstep, pigeons on a cornice
  { const [px,py]=SP(5.55,0.18,9), k=s.f/9/100; props+=PAINT(PA(`M${f1(px)},${f1(py)} q${f1(-4*k)},${f1(-26*k)} ${f1(10*k)},${f1(-30*k)} l${f1(4*k)},${f1(-10*k)} l${f1(5*k)},${f1(8*k)} l${f1(5*k)},${f1(-8*k)} l${f1(3*k)},${f1(12*k)} q${f1(10*k)},${f1(14*k)} ${f1(2*k)},${f1(30*k)}Z`,"#3a3028")+PA(`M${f1(px+24*k)},${f1(py-2*k)} q${f1(26*k)},${f1(-4*k)} ${f1(20*k)},${f1(-30*k)}`,"none",`stroke="#3a3028" stroke-width="${f1(5*k)}" stroke-linecap="round"`)); }
  for(const [X,Y,Z] of [[-5.6,13.1,22],[-5.6,13.1,22.6],[5.7,12.4,18]]){ const [px,py]=SP(X,Y,Z), k=s.f/Z/100; props+=PA(`M${f1(px-12*k)},${f1(py)} q${f1(4*k)},${f1(-16*k)} ${f1(16*k)},${f1(-12*k)} l${f1(6*k)},${f1(-4*k)} l${f1(-2*k)},${f1(8*k)} q${f1(-2*k)},${f1(10*k)} ${f1(-20*k)},${f1(8*k)}Z`,"#6a6a68",`stroke="${V.ink}" stroke-width="${f1(1.2*k)}"`); }
  o+=props;
  // light: sun rays down the street from the upper left + warm grade
  o+=`<g style="mix-blend-mode:screen" opacity="0.5" filter="url(#b40)">${PA(poly([[200,-50],[520,-50],[1160,700],[1020,720]]),"#ffd690","opacity=\"0.35\"")+PA(poly([[620,-50],[760,-50],[1220,640],[1150,650]]),"#ffd690","opacity=\"0.3\"")}</g>`;
  o+=`<rect width="${W0}" height="${H0}" fill="#ffb060" opacity="0.1" style="mix-blend-mode:multiply"/>`+glowPass(glow,0.7);
  // foreground framing lamp
  return o+finish(W0,H0,0.85); }
function sideBuilding(b,glow,r0){ const s=ST, sd=b.side, X0=sd*s.wx, r=mk(b.id*31), P=[], I=[], O=[];
  const pt=(z,y,dx=0)=>SP(sd*(s.wx-dx),y,z), Q=(z0,z1,y0,y1,dx=0)=>poly([pt(z0,y0,dx),pt(z1,y0,dx),pt(z1,y1,dx),pt(z0,y1,dx)]);
  const zc=(b.z0+b.z1)/2, lw=v=>f1(Math.max(0.5,v*12/zc)), {z0,z1,H}=b, rh=(z1-z0)*0.55;
  const wallC=b.col, roofC=b.roof[0];
  // chimney behind
  if(r()<0.7){ const cz=z0+(z1-z0)*(0.25+r()*0.5), top=H+(b.type==="gable"?rh*0.7:1.0)+1.6; P.push(PA(poly([SP(sd*(s.wx+1.6),H,cz),SP(sd*(s.wx+1.6),H,cz+0.7),SP(sd*(s.wx+1.6),top,cz+0.7),SP(sd*(s.wx+1.6),top,cz)]),"#7d4a33")); P.push(PA(poly([SP(sd*(s.wx+1.6),top,cz-0.1),SP(sd*(s.wx+1.6),top,cz+0.8),SP(sd*(s.wx+1.6),top+0.25,cz+0.8),SP(sd*(s.wx+1.6),top+0.25,cz-0.1)]),V.stoneL)); }
  // wall + gable
  let outline=[pt(z0,0),pt(z1,0)];
  if(b.type==="gable"){ outline.push(pt(z1,H),pt(zc,H+rh),pt(z0,H)); }
  else if(b.type==="step"){ const n=3; outline.push(pt(z1,H)); for(let i=1;i<=n;i++){ const zz=z1-(z1-z0)*i/(2*n+1); outline.push(pt(z1-(z1-z0)*(i-1)/(2*n+1)-((z1-z0)/(2*n+1)),H+rh*i/(n+0.5))); outline.push(pt(zz-(z1-z0)/(2*n+1)+((z1-z0)/(2*n+1)),H+rh*i/(n+0.5))); }
    outline=[pt(z0,0),pt(z1,0),pt(z1,H)]; const st=(z1-z0)/7; for(let i=1;i<=3;i++){ outline.push(pt(z1-st*(i-1),H+rh*i/3.5),pt(z1-st*i,H+rh*i/3.5)); } outline.push(pt(z1-st*3,H+rh*1.05),pt(z0+st*3,H+rh*1.05)); for(let i=3;i>=1;i--){ outline.push(pt(z0+st*i,H+rh*i/3.5),pt(z0+st*(i-1),H+rh*i/3.5)); } outline.push(pt(z0,H)); }
  else outline.push(pt(z1,H),pt(z0,H));
  const wallD=poly(outline); P.push(PA(wallD,wallC));
  if(wallC==="#8a5238"||wallC==="#7d4a33"){ for(let y=0.3;y<H;y+=0.3) I.push(LN(line([pt(z0,y),pt(z1,y)]),0.6,0.22)); }
  else for(let k=0;k<4;k++){ const zz=z0+r()*(z1-z0), yy=2+r()*(H-3); P.push(PA(poly([pt(zz,yy),pt(zz+0.8,yy+0.1),pt(zz+0.7,yy+0.6),pt(zz-0.1,yy+0.5)]),shade(wallC,0.82))); }
  if(b.timber){ for(let y=3.8;y<H;y+=3) P.push(PA(Q(z0,z1,y-0.12,y+0.12),"#4a3324")); for(let zz=z0+0.1;zz<z1;zz+=(z1-z0)/4) P.push(PA(Q(zz,zz+0.22,3.8,H),"#4a3324")); }
  // gable details
  if(b.type==="gable"){ const band=poly([pt(z0-0.3,H-0.1,0.2),pt(zc,H+rh+0.35,0.2),pt(z1+0.3,H-0.1,0.2),pt(z1,H,0.2),pt(zc,H+rh,0.2),pt(z0,H,0.2)]); P.push(PA(band,roofC)+PA(band,`url(#${b.roof[1]})`)); I.push(`<path d="${band}" fill="none" stroke="${V.ink}" stroke-width="${lw(2)}"/>`);
    const [ax,ay]=pt(zc,H+rh*0.42), rr=0.45*s.f/zc; P.push(`<ellipse cx="${f1(ax)}" cy="${f1(ay)}" rx="${f1(rr*0.8*Math.abs(Math.sin(Math.atan2(s.wx,zc)))+rr*0.2)}" ry="${f1(rr)}" fill="url(#gGlass)"/>`); }
  else if(b.type==="flat"){ P.push(PA(poly([pt(z0,H),pt(z1,H),pt(z1,H,0.5),pt(z0,H,0.5)]),V.stoneL)+PA(Q(z0,z1,H,H+0.7,0.5),shade(wallC,1.15))); I.push(`<path d="${Q(z0,z1,H,H+0.7,0.5)}" fill="none" stroke="${V.ink}" stroke-width="${lw(1.6)}"/>`); for(let zz=z0+0.2;zz<z1;zz+=0.35) I.push(LN(line([pt(zz,H),pt(zz,H,0.45)]),0.8,0.6)); }
  else { I.push(`<path d="${wallD}" fill="none" stroke="${V.ink}" stroke-width="${lw(2)}"/>`); }
  // floors: string courses + windows
  const floors=Math.floor((H-3.8)/3); const wn=Math.max(2,Math.floor((z1-z0)/1.55)), sp=(z1-z0)/wn;
  for(let f=0;f<floors;f++){ const yb=3.8+f*3; P.push(PA(Q(z0,z1,yb-0.1,yb+0.1,0.05),shade(wallC,1.15))); I.push(LN(line([pt(z0,yb+0.1,0.05),pt(z1,yb+0.1,0.05)]),lw(1),0.7));
    for(let k=0;k<wn;k++){ const za=z0+sp*k+sp*0.24, zb=za+sp*0.52, y0=yb+0.75, y1=y0+1.65, arch=(b.id+f)%3===0;
      if(b.shut){ P.push(PA(Q(za-0.42,za-0.04,y0,y1),b.shutC)+PA(Q(zb+0.04,zb+0.42,y0,y1),b.shutC)); }
      const shape=[]; shape.push([za,y0],[zb,y0]); if(arch){ for(let i=0;i<=8;i++){ const a=Math.PI*i/8; shape.push([(za+zb)/2+Math.cos(a)*(zb-za)/2,y1-(zb-za)/2+Math.sin(a)*(zb-za)/2]); } } else shape.push([zb,y1],[za,y1]);
      const fr=shape.map(([z,y])=>[z+(z<(za+zb)/2?-0.08:0.08),y+(y>y0+0.1?0.08:-0.06)]);
      P.push(PA(poly(fr.map(([z,y])=>pt(z,y))),b.frame)); const lit=H3(b.id,f,k)<0.12; P.push(PA(poly(shape.map(([z,y])=>pt(z,y))),lit?"url(#gLit)":"url(#gGlass)"));
      I.push(`<path d="${poly(shape.map(([z,y])=>pt(z,y)))}" fill="none" stroke="${V.ink}" stroke-width="${lw(1.5)}"/>`+LN(line([pt((za+zb)/2,y0),pt((za+zb)/2,y1)]),lw(1),0.8)+LN(line([pt(za,y0+0.9),pt(zb,y0+0.9)]),lw(1.3),0.85));
      P.push(PA(Q(za-0.12,zb+0.12,y0-0.12,y0,0.1),V.stoneL)); if(!arch) P.push(PA(Q(za-0.1,zb+0.1,y1+0.08,y1+0.25),V.stoneL));
      if(b.box&&H3(b.id,f,k+3)<0.7){ P.push(PA(Q(za-0.08,zb+0.08,y0-0.42,y0-0.12,0.28),"#5d3e28")); for(let i=0;i<6;i++){ const [fx,fy]=pt(za+(zb-za)*i/5,y0-0.05,0.28), fr2=0.1*s.f/zc; P.push(`<circle cx="${f1(fx)}" cy="${f1(fy)}" r="${f1(fr2)}" fill="${pick(r,[V.leaf,V.leafD])}"/><circle cx="${f1(fx)}" cy="${f1(fy-fr2*0.6)}" r="${f1(fr2*0.6)}" fill="${pick(r,["#b8453a","#c97a8a","#e8dcc8"])}"/>`); } }
      if(lit) glow.push({d:poly(shape.map(([z,y])=>pt(z,y))),x:pt(zc,y0)[0],y:pt(zc,y0+0.8)[1],s:0.9*s.f/zc}); } }
  // ground floor
  P.push(PA(Q(z0,z1,0,0.5),V.stoneD));
  if(b.shop){ P.push(PA(Q(z0+0.15,z1-0.15,0.1,3.5,0.05),b.shopC)+PA(Q(z0+0.1,z1-0.1,2.85,3.5,0.08),shade(b.shopC,0.75)));
    I.push(LN(line([pt(z0+0.4,3.17,0.08),pt(z1-0.4,3.17,0.08)]),lw(2.2),0.9,V.gold));
    const dz=Math.min(1.1,(z1-z0)*0.22), dl=r()<0.5, d0=dl?z0+0.3:z1-0.3-dz, wz0=dl?d0+dz+0.2:z0+0.35, wz1=dl?z1-0.35:d0-0.2;
    P.push(PA(Q(wz0,wz1,0.85,2.65,0.05),"url(#gGlass)")+PA(Q(wz0,wz1,0.3,0.85,0.05),shade(b.shopC,0.85))+PA(Q(d0,d0+dz,0.1,2.6,0.05),shade(b.shopC,0.9))+PA(Q(d0+0.12,d0+dz-0.12,1.4,2.45,0.05),"url(#gGlass)"));
    for(let zz=wz0+(wz1-wz0)/3;zz<wz1-0.1;zz+=(wz1-wz0)/3) I.push(LN(line([pt(zz,0.85,0.05),pt(zz,2.65,0.05)]),lw(1.5),0.9));
    I.push(`<path d="${Q(wz0,wz1,0.85,2.65,0.05)}" fill="none" stroke="${V.ink}" stroke-width="${lw(1.8)}"/><path d="${Q(d0,d0+dz,0.1,2.6,0.05)}" fill="none" stroke="${V.ink}" stroke-width="${lw(1.6)}"/>`);
    for(let i=0;i<10;i++){ const zz=wz0+0.1+(wz1-wz0-0.2)*i/9; P.push(PA(Q(zz,zz+0.12,0.88,1.05+r()*0.3,0.03),pick(r,["#7a3a2c","#3f5a4a","#c08a4a","#e8dcc0","#6b5a2a"]))); }
    if(b.awn){ const cols=pick(r,[["#8a3a32","#d9c8a0"],["#3f5a4a","#d9c8a0"],["#5a4a6a","#d0c0a0"]]), n=Math.max(4,Math.round((z1-z0)/0.45));
      for(let i=0;i<n;i++){ const za=z0+0.1+(z1-z0-0.2)*i/n, zb=z0+0.1+(z1-z0-0.2)*(i+1)/n; P.push(PA(poly([pt(za,2.85),pt(zb,2.85),pt(zb,2.3,1.3),pt(za,2.3,1.3)]),cols[i%2])+PA(poly([pt(za,2.3,1.3),pt(zb,2.3,1.3),pt(zb,2.05,1.3),pt(za,2.05,1.3)]),cols[i%2])); }
      I.push(LN(line([pt(z0+0.1,2.3,1.3),pt(z1-0.1,2.3,1.3)]),lw(1.6))+LN(line([pt(z0+0.1,2.05,1.3),pt(z1-0.1,2.05,1.3)]),lw(1.2),0.8)); } }
  else { const dz=1.0, d0=z0+(z1-z0)*(0.3+r()*0.3); const door=[[d0,0.45],[d0+dz,0.45]]; for(let i=0;i<=8;i++){ const a=Math.PI*i/8; door.push([d0+dz/2+Math.cos(a)*dz/2,2.55+Math.sin(a)*dz/2]); }
    P.push(PA(poly(door.map(([z,y])=>pt(z-0.0,y))),V.stoneL)); P.push(PA(poly(door.map(([z,y])=>pt(z+(z<d0+dz/2?0.1:-0.1),y-(y>2.5?0.1:0)))),b.door));
    I.push(`<path d="${poly(door.map(([z,y])=>pt(z,y)))}" fill="none" stroke="${V.ink}" stroke-width="${lw(1.8)}"/>`);
    P.push(PA(poly([pt(d0-0.3,0.3,0.45),pt(d0+dz+0.3,0.3,0.45),pt(d0+dz+0.3,0.3,0),pt(d0-0.3,0.3,0)]),V.stoneL)+PA(Q(d0-0.3,d0+dz+0.3,0.0,0.3,0.45),shade(V.stoneL,0.85)));
    for(const zz of [z0+0.4,z1-1.3]) if(Math.abs(zz-d0)>1.2){ P.push(PA(Q(zz,zz+0.85,1.0,2.6),"url(#gGlass)")); I.push(`<path d="${Q(zz,zz+0.85,1.0,2.6)}" fill="none" stroke="${V.ink}" stroke-width="${lw(1.5)}"/>`+LN(line([pt(zz+0.42,1.0),pt(zz+0.42,2.6)]),lw(1))); } }
  // hanging sign (perpendicular to the wall, faces camera)
  if(b.shop&&b.sign){ const zz=z0+0.35, a=SP(sd*(s.wx-0.25),3.95,zz), c=SP(sd*(s.wx-1.05),3.95,zz), d=SP(sd*(s.wx-1.05),3.3,zz), e=SP(sd*(s.wx-0.25),3.3,zz), k=s.f/zz;
    I.push(LN(line([SP(sd*s.wx,4.15,zz),SP(sd*(s.wx-1.15),4.15,zz)]),lw(2.2))); P.push(PA(poly([a,c,d,e]),"#3f4a3a")); I.push(`<path d="${poly([a,c,d,e])}" fill="none" stroke="${V.gold}" stroke-width="${lw(1.6)}"/>`);
    const tw=b.sname.length; I.push(TX((a[0]+c[0])/2,(a[1]+d[1])/2+k*0.08,b.sname,Math.min(k*0.24,k*0.75/tw*1.7),"FellSC",V.gold)); }
  // drainpipe + building edge
  P.push(PA(Q(z1-0.18,z1-0.08,0.2,H,0.06),"#3a3530")); I.push(LN(line([pt(z0,0),pt(z0,H)]),lw(2.2))+LN(line([pt(z1,0),pt(z1,H)]),lw(1.4),0.6));
  // light: left side in cool shade; right side sunlit above the shadow line
  const shadeOv = sd<0 ? PA(wallD,"#2a3552",`opacity="0.32" style="mix-blend-mode:multiply"`) : PA(poly([pt(z0,0),pt(z1,0),pt(z1,6.2+H3(b.id,1,1)*1.6),pt(z0,6.6+H3(b.id,2,2)*1.6)]),"#2a3552",`opacity="0.26" style="mix-blend-mode:multiply"`)+PA(wallD,"#ffbf6a",`opacity="0.08" style="mix-blend-mode:screen"`);
  const haze=PA(wallD,"#f3d9a6",`opacity="${Math.min(0.6,zc/95).toFixed(2)}"`);
  return `<g>${PAINT(P.join(""))}${INK(I.join(""))}${shadeOv}${haze}</g>`; }
