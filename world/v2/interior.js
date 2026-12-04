// HOUSE-001 / INT-A Helion's study, ground floor (evening). One-point perspective room, measured in metres.
const IN={f:900,cx:960,hz:560,eye:1.45,hw:3.6,H:3.2,back:8.5};
const IP=(X,Y,Z)=>[IN.cx+X*IN.f/Z, IN.hz+(IN.eye-Y)*IN.f/Z];
const IQ=(pts)=>poly(pts.map(p=>IP(...p)));
function ibox(x0,x1,y0,y1,z0,z1,col,o={}){ let s=""; const e=IN.eye, lw=o.lw||1.6;
  const face=(pts,c)=>{ s+=PA(IQ(pts),c)+`<path d="${IQ(pts)}" fill="none" stroke="${V.ink}" stroke-width="${lw}" stroke-linejoin="round"/>`; };
  if(x0>0) face([[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],shade(col,0.72));
  if(x1<0) face([[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],shade(col,0.72));
  if(y1<e) face([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],shade(col,1.12));
  if(y0>e) face([[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],shade(col,0.6));
  face([[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],col); return s; }
function interior(){ const r=mk(1313), W0=1920, H0=1080, {hw,H,back}=IN, glow=[]; let o="";
  o+=`<rect width="${W0}" height="${H0}" fill="#2a2018"/>`;
  // ceiling, floor, walls
  const z1=2.2;
  o+=PAINT(PA(IQ([[-hw,H,z1],[hw,H,z1],[hw,H,back],[-hw,H,back]]),"#b9a888"),"wcs");
  o+=PAINT(PA(IQ([[-hw,0,z1],[hw,0,z1],[hw,0,back],[-hw,0,back]]),"#7a5232"),"wcs");
  let pl=""; for(let x=-hw;x<=hw;x+=0.2) pl+=LN(line([IP(x,0,z1),IP(x,0,back)]),1.2,0.45); for(let k=0;k<70;k++){ const x=-hw+Math.floor(r()*36)*0.2, z=z1+r()*(back-z1); pl+=LN(line([IP(x,0,z),IP(x+0.2,0,z)]),1,0.4); } o+=INK(pl);
  o+=PAINT(PA(IQ([[-hw,0,z1],[-hw,0,back],[-hw,H,back],[-hw,H,z1]]),"#5d6448")+PA(IQ([[hw,0,z1],[hw,0,back],[hw,H,back],[hw,H,z1]]),"#565c42"),"wcs");
  o+=PAINT(PA(IQ([[-hw,0,back],[hw,0,back],[hw,H,back],[-hw,H,back]]),"#626a4c"),"wcs");
  // wallpaper motif (back + left wall), wainscot panels
  let wp=""; for(let y=1.2;y<H-0.2;y+=0.42) for(let x=-hw+0.2;x<hw;x+=0.42){ const [px,py]=IP(x+((y*10|0)%2)*0.21,y,back), k=IN.f/back; wp+=`<path d="M${f1(px)},${f1(py-0.12*k)} q${f1(0.08*k)},${f1(0.12*k)} 0,${f1(0.24*k)} q${f1(-0.08*k)},${f1(-0.12*k)} 0,${f1(-0.24*k)}Z" fill="#c9b07a" opacity="0.18"/>`; }
  for(let y=1.2;y<H-0.2;y+=0.42) for(let z=3.4;z<back;z+=0.42){ const [px,py]=IP(-hw,y,z+((y*10|0)%2)*0.21), k=IN.f/z; wp+=`<ellipse cx="${f1(px)}" cy="${f1(py)}" rx="${f1(0.025*k)}" ry="${f1(0.1*k)}" fill="#c9b07a" opacity="0.16"/>`; }
  o+=wp;
  o+=PAINT(PA(IQ([[-hw,0,back],[hw,0,back],[hw,1.05,back],[-hw,1.05,back]]),"#5a3a24")+PA(IQ([[-hw,0,z1],[-hw,0,back],[-hw,1.05,back],[-hw,1.05,z1]]),"#4f3320")+PA(IQ([[hw,0,z1],[hw,0,back],[hw,1.05,back],[hw,1.05,z1]]),"#4a301e"),"wcs");
  let wn=LN(line([IP(-hw,1.05,back),IP(hw,1.05,back)]),3)+LN(line([IP(-hw,1.05,z1),IP(-hw,1.05,back)]),3);
  for(let x=-hw+0.1;x<hw-0.5;x+=0.75) wn+=`<path d="${IQ([[x,0.18,back],[x+0.6,0.18,back],[x+0.6,0.9,back],[x,0.9,back]])}" fill="none" stroke="${V.ink}" stroke-width="1.4" opacity="0.7"/>`;
  for(let z=3.0;z<back-0.6;z+=0.8) wn+=`<path d="${IQ([[-hw,0.18,z],[-hw,0.18,z+0.65],[-hw,0.9,z+0.65],[-hw,0.9,z]])}" fill="none" stroke="${V.ink}" stroke-width="1.4" opacity="0.7"/>`;
  o+=INK(wn+LN(line([IP(-hw,0,back),IP(hw,0,back)]),2.4)+LN(line([IP(-hw,H,back),IP(hw,H,back)]),2.4)+LN(line([IP(-hw,0,back),IP(-hw,H,back)]),2.4)+LN(line([IP(hw,0,back),IP(hw,H,back)]),2.4));
  // ceiling beams
  let bm=""; for(const z of [8.1,6.6,5.1,3.6]) bm+=ibox(-hw,hw,H-0.28,H,z,z+0.3,"#4a3020",{lw:2}); o+=PAINT(bm,"wcs");
  // fireplace on the back wall
  const fz=back-0.02; let fp=ibox(-1.05,1.05,0,1.42,back-0.35,back,"#a89a80",{lw:2})+ibox(-1.2,1.2,1.42,1.54,back-0.45,back,"#bfb196",{lw:2});
  fp+=PA(IQ([[-0.55,0.12,back-0.36],[0.55,0.12,back-0.36],[0.55,0.95,back-0.36],[0,1.12,back-0.36],[-0.55,0.95,back-0.36]]),"#1a120c");
  fp+=PA(IQ([[-0.6,0,back-0.36],[0.6,0,back-0.36],[0.6,0.12,back-0.36],[-0.6,0.12,back-0.36]]),"#6a5a48");
  o+=PAINT(fp,"wcs");
  { const [fx,fy]=IP(0,0.2,back-0.4), k=IN.f/(back-0.4); let fl="";
    fl+=PA(`M${f1(fx-0.4*k)},${f1(fy)} l${f1(0.8*k)},${f1(-0.08*k)} l0,${f1(0.1*k)} l${f1(-0.8*k)},${f1(0.08*k)}Z`,"#4a3020")+PA(`M${f1(fx-0.35*k)},${f1(fy-0.06*k)} l${f1(0.7*k)},${f1(0.08*k)} l0,${f1(0.09*k)} l${f1(-0.7*k)},${f1(-0.08*k)}Z`,"#5a3a26");
    for(const [dx,h,c] of [[-0.18,0.42,"#d9682e"],[0.12,0.5,"#e07a32"],[-0.02,0.62,"#f0a040"],[0.2,0.32,"#e88a3a"],[-0.28,0.3,"#c9582a"],[0.02,0.4,"#ffd27a"],[-0.1,0.28,"#ffe6a8"]]) fl+=PA(`M${f1(fx+(dx-0.1)*k)},${f1(fy)} Q${f1(fx+(dx-0.12)*k)},${f1(fy-h*0.6*k)} ${f1(fx+dx*k)},${f1(fy-h*k)} Q${f1(fx+(dx+0.1)*k)},${f1(fy-h*0.5*k)} ${f1(fx+(dx+0.1)*k)},${f1(fy)}Z`,c);
    o+=`<g filter="url(#ink2)">${fl}</g>`; glow.push({lamp:true,x:fx,y:fy-0.3*k,s:0.55*k}); }
  // overmantel painting (the Greyspine range at dusk) + mantel objects
  { const pts=[[-0.75,1.8,fz],[0.75,1.8,fz],[0.75,2.7,fz],[-0.75,2.7,fz]], ip=[[-0.66,1.88,fz],[0.66,1.88,fz],[0.66,2.62,fz],[-0.66,2.62,fz]];
    let pa=PA(IQ(pts),"#8a6a34")+PA(IQ(ip),"#c9a878"); const [a,b]=[IP(-0.66,2.62,fz),IP(0.66,1.88,fz)], w=b[0]-a[0], h=b[1]-a[1];
    pa+=PA(`M${f1(a[0])},${f1(a[1]+h*0.7)} L${f1(a[0]+w*0.2)},${f1(a[1]+h*0.35)} L${f1(a[0]+w*0.35)},${f1(a[1]+h*0.55)} L${f1(a[0]+w*0.55)},${f1(a[1]+h*0.2)} L${f1(a[0]+w*0.78)},${f1(a[1]+h*0.5)} L${f1(a[0]+w)},${f1(a[1]+h*0.35)} L${f1(a[0]+w)},${f1(a[1]+h)} L${f1(a[0])},${f1(a[1]+h)}Z`,"#7a7a62")+PA(`M${f1(a[0])},${f1(a[1]+h*0.85)} Q${f1(a[0]+w/2)},${f1(a[1]+h*0.7)} ${f1(a[0]+w)},${f1(a[1]+h*0.82)} L${f1(a[0]+w)},${f1(a[1]+h)} L${f1(a[0])},${f1(a[1]+h)}Z`,"#5a6248");
    o+=PAINT(pa,"wcs")+INK(`<path d="${IQ(pts)}" fill="none" stroke="${V.ink}" stroke-width="2.4"/><path d="${IQ(ip)}" fill="none" stroke="${V.ink}" stroke-width="1.4"/>`);
    const mk2=(X,fn)=>{ const [px,py]=IP(X,1.54,back-0.25), k=IN.f/(back-0.25)/100; return fn(px,py,k); };
    o+=INK(mk2(0,(x,y,k)=>PA(`M${f1(x-14*k)},${f1(y)} L${f1(x-14*k)},${f1(y-22*k)} Q${f1(x)},${f1(y-40*k)} ${f1(x+14*k)},${f1(y-22*k)} L${f1(x+14*k)},${f1(y)}Z`,"#5a3a24",`stroke="${V.ink}" stroke-width="1.4"`)+`<circle cx="${f1(x)}" cy="${f1(y-20*k)}" r="${f1(8*k)}" fill="#e9dfc6" stroke="${V.gold}" stroke-width="1.2"/>`)
      +mk2(-0.8,(x,y,k)=>R(x-3*k,y-26*k,6*k,26*k,V.gold)+R(x-2*k,y-38*k,4*k,12*k,"#efe6cc")+PA(`M${f1(x)},${f1(y-46*k)} q4,6 0,9 q-4,-3 0,-9Z`,"#ffd27a"))
      +mk2(0.8,(x,y,k)=>R(x-3*k,y-26*k,6*k,26*k,V.gold)+R(x-2*k,y-34*k,4*k,8*k,"#efe6cc")+PA(`M${f1(x)},${f1(y-42*k)} q4,6 0,9 q-4,-3 0,-9Z`,"#ffd27a"))
      +mk2(-0.45,(x,y,k)=>R(x-12*k,y-14*k,24*k,7*k,"#7a3a2c")+R(x-10*k,y-21*k,20*k,7*k,"#3f5a4a"))+mk2(0.45,(x,y,k)=>`<circle cx="${f1(x)}" cy="${f1(y-12*k)}" r="${f1(10*k)}" fill="#6f8d7c" stroke="${V.ink}" stroke-width="1.2"/>`));
    for(const X of [-0.8,0.8]){ const [px,py]=IP(X,1.95,back-0.25); glow.push({lamp:true,x:px,y:py,s:12}); } }
  // left wall: tall window with a night view of Lanternfall + curtains + pinned map
  { const Lw=(z,y)=>IP(-hw,y,z), wz0=4.2, wz1=6.0, wy0=0.95, wy1=2.75;
    const win=poly([Lw(wz0,wy0),Lw(wz1,wy0),Lw(wz1,wy1),Lw(wz0,wy1)]);
    let v=PA(win,"#1c2636"); const [a]=[Lw(wz0,wy1)], b=Lw(wz1,wy0);
    for(let k=0;k<7;k++){ const zz=wz0+(wz1-wz0)*k/7, zz2=zz+(wz1-wz0)/7*0.9, hh=wy0+0.2+r()*0.55; v+=PA(poly([Lw(zz,wy0),Lw(zz2,wy0),Lw(zz2,hh),Lw((zz+zz2)/2,hh+0.18),Lw(zz,hh)]),"#2e3442"); if(r()<0.6){ const [lx,ly]=Lw(zz+0.08,hh-0.12); v+=R(lx,ly,6,8,"#e9b860"); } }
    const [mx,my]=Lw(5.4,2.45); v+=`<circle cx="${f1(mx)}" cy="${f1(my)}" r="14" fill="#e9e1c8"/>`;
    o+=v+INK(`<path d="${win}" fill="none" stroke="#3a2618" stroke-width="10"/>`+LN(line([Lw((wz0+wz1)/2,wy0),Lw((wz0+wz1)/2,wy1)]),6,1,"#3a2618")+LN(line([Lw(wz0,1.85),Lw(wz1,1.85)]),6,1,"#3a2618")+LN(line([Lw(wz0,1.4),Lw(wz1,1.4)]),2.4,1,"#3a2618")+LN(line([Lw(wz0,2.3),Lw(wz1,2.3)]),2.4,1,"#3a2618"));
    o+=PAINT(ibox(-hw,-hw+0.45,0,0.55,wz0-0.1,wz1+0.1,"#5a3a24")+PA(IQ([[-hw+0.02,0.55,wz0],[-hw+0.45,0.55,wz0],[-hw+0.45,0.66,wz1],[-hw+0.02,0.66,wz1]]),"#8a3a32"),"wcs");
    const curtain=(za,zb)=>{ let c=PA(poly([Lw(za,0.3),Lw(zb,0.3),Lw(zb+0.05,2.95),Lw(za-0.05,2.95)]),"#6a2a24"); for(let k=1;k<5;k++){ const zz=za+(zb-za)*k/5; c+=LN(line([Lw(zz,0.35),Lw(zz+0.02,2.9)]),2,0.45,"#3a1410"); } return c; };
    o+=PAINT(curtain(wz0-0.65,wz0+0.05)+curtain(wz1-0.05,wz1+0.6),"wc")+INK(LN(line([Lw(wz0-0.8,3.0),Lw(wz1+0.8,3.0)]),5,1,"#8a6a34"));
    const mp=[[-hw,1.25,6.9],[-hw,1.25,8.15],[-hw,2.25,8.15],[-hw,2.25,6.9]]; o+=PAINT(PA(IQ(mp),"#e2cfa2"),"wcs");
    const mpp=(z,y)=>IP(-hw,y,z); o+=INK(LN(line([mpp(7.2,1.7),mpp(7.5,1.9),mpp(7.8,1.75),mpp(8.0,1.95)]),2.4,0.9,"#5c7468")+LN(line([mpp(7.0,1.45),mpp(7.4,1.55),mpp(7.9,1.4)]),2,0.8)+`<path d="${IQ(mp)}" fill="none" stroke="${V.ink}" stroke-width="2"/>`)
      +[[7.3,1.62],[7.7,1.85],[7.95,1.5]].map(([z,y])=>{ const [px,py]=mpp(z,y); return `<circle cx="${f1(px)}" cy="${f1(py)}" r="4" fill="#b8453a" stroke="${V.ink}" stroke-width="1"/>`; }).join("")+LN(line([mpp(7.3,1.62),mpp(7.7,1.85),mpp(7.95,1.5)]),1.2,0.9,"#b8453a");
    // moonlight shaft onto the floor
    o+=`<path d="${poly([Lw(wz0,wy0),Lw(wz1,wy0),IP(-hw+2.1,0,wz1+0.4),IP(-hw+2.1,0,wz0+0.3)])}" fill="#9fb4d0" opacity="0.13" filter="url(#b14)" style="mix-blend-mode:screen"/>`; }
  // right wall: floor-to-ceiling bookcase, books in perspective, rolling ladder
  { const bx=hw-0.02, fx=hw-0.4; let bc=PA(IQ([[fx,0,3.4],[fx,0,8.4],[fx,H-0.3,8.4],[fx,H-0.3,3.4]]),"#3a2618");
    for(let y=0.2;y<H-0.4;y+=0.4){ for(let z=3.4;z<8.3;){ const wd=0.035+r()*0.045, hh=0.24+r()*0.12; if(r()<0.06){ z+=0.12; continue; }
        const c=pick(r,["#7a3a2c","#3f5a4a","#6b5a2a","#2f3a4a","#8a6a3a","#5a2a2a","#4a4a3a","#8a7a5a","#3a4a5a"]); bc+=PA(IQ([[fx,y+0.03,z],[fx,y+0.03,z+wd],[fx,y+0.03+hh,z+wd],[fx,y+0.03+hh,z]]),c);
        if(r()<0.4){ const [p1,p2]=[IP(fx,y+0.03+hh*0.75,z),IP(fx,y+0.03+hh*0.75,z+wd)]; bc+=LN(`M${f1(p1[0])},${f1(p1[1])} L${f1(p2[0])},${f1(p2[1])}`,1.2,0.9,V.gold); } z+=wd+0.004; } }
    o+=PAINT(bc,"wcs");
    let sh=""; for(let y=0.2;y<H-0.2;y+=0.4) sh+=PA(IQ([[fx-0.02,y,3.4],[fx-0.02,y,8.4],[fx-0.02,y+0.04,8.4],[fx-0.02,y+0.04,3.4]]),"#6a4a30")+LN(line([IP(fx-0.02,y+0.04,3.4),IP(fx-0.02,y+0.04,8.4)]),1.4);
    for(const z of [3.4,4.65,5.9,7.15,8.4]) sh+=PA(IQ([[fx-0.04,0,z],[fx-0.04,0,z+0.07],[fx-0.04,H-0.3,z+0.07],[fx-0.04,H-0.3,z]]),"#6a4a30")+`<path d="${IQ([[fx-0.04,0,z],[fx-0.04,0,z+0.07],[fx-0.04,H-0.3,z+0.07],[fx-0.04,H-0.3,z]])}" fill="none" stroke="${V.ink}" stroke-width="1.4"/>`;
    o+=sh+INK(LN(line([IP(fx-0.7,0,5.2),IP(fx-0.06,H-0.35,5.4)]),5,1,"#5a3a24")+LN(line([IP(fx-0.7,0,5.6),IP(fx-0.06,H-0.35,5.8)]),5,1,"#5a3a24")+Array.from({length:8},(_,k)=>{ const t=(k+1)/9; return LN(line([IP(fx-0.7+0.64*t,(H-0.35)*t,5.2+0.2*t),IP(fx-0.7+0.64*t,(H-0.35)*t,5.6+0.2*t)]),3,1,"#5a3a24"); }).join("")); }
  // rug
  { const rg=(a,b,c,d)=>IQ([[a,0.005,c],[b,0.005,c],[b,0.005,d],[a,0.005,d]]); let ru=PA(rg(-1.9,1.9,3.0,7.4),"#7a2a24")+PA(rg(-1.75,1.75,3.15,7.25),"#2f3a4a")+PA(rg(-1.6,1.6,3.3,7.1),"#8a3a2c")+PA(rg(-1.1,1.1,3.9,6.5),"#6a2a24");
    for(let k=0;k<14;k++){ const z=3.35+k*0.27; ru+=PA(rg(-1.68,-1.6,z,z+0.12),"#c9a03c")+PA(rg(1.6,1.68,z,z+0.12),"#c9a03c"); }
    for(let k=0;k<5;k++){ const [cx2,cy2]=IP(-0.6+k*0.3,0.005,5.2); ru+=`<ellipse cx="${f1(cx2)}" cy="${f1(cy2)}" rx="${f1(18-k)}" ry="5" fill="#c9a03c" opacity="0.7"/>`; }
    o+=PAINT(ru,"wcs"); }
  // furniture: armchair, side table with oil lamp, desk with case files, globe, archive boxes, sleeping cat
  { const [ax,ay]=IP(-1.75,0,5.6), k=IN.f/5.6/100*0.72; let ch="";
    ch+=PA(`M${f1(ax-70*k)},${f1(ay)} L${f1(ax-74*k)},${f1(ay-60*k)} Q${f1(ax-96*k)},${f1(ay-70*k)} ${f1(ax-90*k)},${f1(ay-160*k)} Q${f1(ax-80*k)},${f1(ay-205*k)} ${f1(ax-10*k)},${f1(ay-210*k)} Q${f1(ax+60*k)},${f1(ay-205*k)} ${f1(ax+66*k)},${f1(ay-150*k)} Q${f1(ax+86*k)},${f1(ay-70*k)} ${f1(ax+62*k)},${f1(ay-58*k)} L${f1(ax+58*k)},${f1(ay)}Z`,"#4f5f4a");
    ch+=PA(`M${f1(ax-60*k)},${f1(ay-70*k)} Q${f1(ax-6*k)},${f1(ay-92*k)} ${f1(ax+52*k)},${f1(ay-70*k)} L${f1(ax+50*k)},${f1(ay-40*k)} L${f1(ax-58*k)},${f1(ay-40*k)}Z`,"#5d6e56");
    for(let i=0;i<10;i++) ch+=`<circle cx="${f1(ax-60*k+i*12*k)}" cy="${f1(ay-42*k)}" r="${f1(1.6*k)}" fill="${V.gold}"/>`;
    ch+=R(ax-64*k,ay-4*k,8*k,10*k,"#3a2618")+R(ax+48*k,ay-4*k,8*k,10*k,"#3a2618");
    o+=PAINT(ch)+INK(`<path d="M${f1(ax-70*k)},${f1(ay)} L${f1(ax-74*k)},${f1(ay-60*k)} Q${f1(ax-96*k)},${f1(ay-70*k)} ${f1(ax-90*k)},${f1(ay-160*k)} Q${f1(ax-80*k)},${f1(ay-205*k)} ${f1(ax-10*k)},${f1(ay-210*k)} Q${f1(ax+60*k)},${f1(ay-205*k)} ${f1(ax+66*k)},${f1(ay-150*k)} Q${f1(ax+86*k)},${f1(ay-70*k)} ${f1(ax+62*k)},${f1(ay-58*k)} L${f1(ax+58*k)},${f1(ay)}" fill="none" stroke="${V.ink}" stroke-width="2.4"/>`); }
  { let st=ibox(-1.15,-0.75,0.62,0.68,6.3,6.7,"#5a3a24")+ibox(-0.98,-0.92,0,0.62,6.48,6.53,"#4a3020"); const [lx,ly]=IP(-0.95,0.68,6.5), k=IN.f/6.5/100;
    st+=PA(`M${f1(lx-14*k)},${f1(ly)} q0,-14 14,-16 q14,2 14,16Z`,"#b08a48")+PA(`M${f1(lx-9*k)},${f1(ly-16*k)} Q${f1(lx-12*k)},${f1(ly-44*k)} ${f1(lx)},${f1(ly-52*k)} Q${f1(lx+12*k)},${f1(ly-44*k)} ${f1(lx+9*k)},${f1(ly-16*k)}Z`,"#fbe2a8")+PA(`M${f1(lx-12*k)},${f1(ly-50*k)} h${f1(24*k)} l-4,-6 h${f1(-16*k)}Z`,"#b08a48");
    const [tx,ty]=IP(-1.08,0.68,6.38); st+=`<ellipse cx="${f1(tx)}" cy="${f1(ty)}" rx="${f1(9*k)}" ry="${f1(3*k)}" fill="#e8dcc8"/>`+R(tx-6*k,ty-12*k,12*k,12*k,"#e8dcc8","rx=\""+f1(3*k)+"\"")+R(tx+14*k,ty-10*k,30*k,6*k,"#7a3a2c")+R(tx+16*k,ty-16*k,26*k,6*k,"#3f5a4a");
    o+=PAINT(st,"wcs"); glow.push({lamp:true,x:lx,y:ly-32*k,s:30*k}); }
  { let dk=ibox(1.45,3.15,0.74,0.8,2.7,3.9,"#5a3a24",{lw:2.2})+ibox(1.5,1.62,0,0.74,2.75,2.85,"#4a3020")+ibox(1.5,1.62,0,0.74,3.75,3.85,"#4a3020")+ibox(1.62,3.1,0.5,0.74,2.72,2.74,"#4f3420");
    const top=(x,z)=>IP(x,0.805,z), k=IN.f/3.2/100;
    for(let i=0;i<6;i++){ const x=1.65+r()*0.9, z=2.85+r()*0.6; const [px,py]=top(x,z); dk+=PA(`M${f1(px)},${f1(py)} l${f1(40*k)},${f1(-4*k)} l${f1(10*k)},${f1(10*k)} l${f1(-40*k)},${f1(4*k)}Z`,pick(r,["#efe6cc","#e2d6b8","#d9cba8"]),`stroke="${V.ink}" stroke-width="0.8"`); }
    dk+=ibox(2.3,2.85,0.8,1.05,3.2,3.6,"#8a6a3a")+ibox(2.32,2.83,1.05,1.12,3.18,3.62,"#9a7a4a");
    { const [px,py]=IP(2.57,0.92,3.2); dk+=R(px-24*k,py-8*k,48*k,16*k,"#efe6cc")+TX(px,py+4*k,"CASE FILES",9*k,"FellSC",V.ink); }
    { const [px,py]=top(1.85,3.0); dk+=R(px-5*k,py-12*k,10*k,12*k,"#1c140c")+PA(`M${f1(px+2*k)},${f1(py-12*k)} q${f1(10*k)},${f1(-30*k)} ${f1(28*k)},${f1(-44*k)} q${f1(-8*k)},${f1(20*k)} ${f1(-26*k)},${f1(44*k)}Z`,"#efe6cc",`stroke="${V.ink}" stroke-width="0.8"`); }
    { const [px,py]=top(2.1,3.45); dk+=`<circle cx="${f1(px)}" cy="${f1(py-8*k)}" r="${f1(12*k)}" fill="none" stroke="${V.gold}" stroke-width="${f1(3*k)}"/>`+LN(`M${f1(px+8*k)},${f1(py)} l${f1(16*k)},${f1(14*k)}`,4*k,1,"#4a3020"); }
    { const [px,py]=top(2.9,3.7); dk+=R(px-3*k,py-30*k,6*k,30*k,"#efe6cc")+PA(`M${f1(px)},${f1(py-40*k)} q5,7 0,10 q-5,-3 0,-10Z`,"#ffd27a"); glow.push({lamp:true,x:px,y:py-36*k,s:10*k}); }
    o+=PAINT(dk,"wcs"); }
  { let ab=""; for(const [x,y,z] of [[2.2,0,4.2],[2.2,0.32,4.25],[2.75,0,4.4]]) ab+=ibox(x,x+0.5,y,y+0.32,z,z+0.4,"#9a7a50"); o+=PAINT(ab,"wcs"); }
  { const [gx,gy]=IP(2.2,0,6.6), k=IN.f/6.6/100; o+=PAINT(PA(`M${f1(gx-30*k)},${f1(gy)} l${f1(30*k)},${f1(-70*k)} l${f1(30*k)},${f1(70*k)}`,"none",`stroke="#4a3020" stroke-width="${f1(5*k)}"`)+`<circle cx="${f1(gx)}" cy="${f1(gy-110*k)}" r="${f1(40*k)}" fill="#c9b48a" stroke="${V.ink}" stroke-width="2"/>`+PA(blob(gx-8*k,gy-116*k,18*k,14*k,r),"#7a8a62")+PA(blob(gx+16*k,gy-96*k,10*k,8*k,r),"#7a8a62")+`<path d="M${f1(gx-44*k)},${f1(gy-110*k)} a44,44 0 0 1 ${f1(88*k)},0" fill="none" stroke="${V.gold}" stroke-width="${f1(3*k)}"/>`); }
  { const [cx2,cy2]=IP(-0.2,0,6.4), k=IN.f/6.4/100; o+=PAINT(PA(`M${f1(cx2-34*k)},${f1(cy2)} Q${f1(cx2-36*k)},${f1(cy2-28*k)} ${f1(cx2)},${f1(cy2-30*k)} Q${f1(cx2+36*k)},${f1(cy2-26*k)} ${f1(cx2+34*k)},${f1(cy2)}Z`,"#2e2a26")+PA(`M${f1(cx2+18*k)},${f1(cy2-24*k)} l4,-12 l6,8 l6,-8 l2,14Z`,"#2e2a26")); }
  // hanging oil lantern from the centre beam
  { const [hx,hy]=IP(0,H-0.28,5.25), [lx2,ly2]=IP(0,2.15,5.25), k=IN.f/5.25/100; o+=INK(LN(`M${f1(hx)},${f1(hy)} L${f1(lx2)},${f1(ly2-22*k)}`,2)+PA(`M${f1(lx2-14*k)},${f1(ly2-14*k)} L${f1(lx2)},${f1(ly2-24*k)} L${f1(lx2+14*k)},${f1(ly2-14*k)}Z`,"#2a2018")+R(lx2-11*k,ly2-14*k,22*k,30*k,"#ffd98a",`stroke="${V.ink}" stroke-width="2"`)+R(lx2-14*k,ly2+16*k,28*k,5*k,"#2a2018")); glow.push({lamp:true,x:lx2,y:ly2,s:26*k}); }
  // lighting: dark ambient, firelight, lamp glows, dust motes
  o+=`<rect width="${W0}" height="${H0}" fill="#2a2234" opacity="0.42" style="mix-blend-mode:multiply"/>`;
  { const [fx,fy]=IP(0,0.5,back-0.4); o+=`<circle cx="${f1(fx)}" cy="${f1(fy)}" r="760" fill="url(#gGlow)" opacity="0.42" style="mix-blend-mode:screen"/>`; }
  o+=glowPass(glow,1);
  for(let i=0;i<60;i++) o+=`<circle cx="${f1(560+r()*700)}" cy="${f1(380+r()*420)}" r="${f1(0.8+r()*1.6)}" fill="#ffe2a0" opacity="${f1(0.2+r()*0.4)}"/>`;
  return o+finish(W0,H0,1.1); }
