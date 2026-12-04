// EP01 screens, same one-point room system as interior.js (IN, IP, IQ, ibox). Painterly v2 kit.
function roomShell(r,{floor,wall,wallL,ceil,wain}){ const {hw,H,back}=IN, z1=2.2; let o="";
  o+=PAINT(PA(IQ([[-hw,H,z1],[hw,H,z1],[hw,H,back],[-hw,H,back]]),ceil),"wcs");
  o+=PAINT(PA(IQ([[-hw,0,z1],[hw,0,z1],[hw,0,back],[-hw,0,back]]),floor),"wcs");
  o+=PAINT(PA(IQ([[-hw,0,z1],[-hw,0,back],[-hw,H,back],[-hw,H,z1]]),wallL)+PA(IQ([[hw,0,z1],[hw,0,back],[hw,H,back],[hw,H,z1]]),shade(wallL,0.92))+PA(IQ([[-hw,0,back],[hw,0,back],[hw,H,back],[-hw,H,back]]),wall),"wcs");
  if(wain) o+=PAINT(PA(IQ([[-hw,0,back],[hw,0,back],[hw,1.0,back],[-hw,1.0,back]]),wain)+PA(IQ([[-hw,0,z1],[-hw,0,back],[-hw,1.0,back],[-hw,1.0,z1]]),shade(wain,0.9))+PA(IQ([[hw,0,z1],[hw,0,back],[hw,1.0,back],[hw,1.0,z1]]),shade(wain,0.85)),"wcs");
  o+=INK(["-hw,0","hw,0","-hw,H","hw,H"].map(()=>"").join("")+LN(line([IP(-hw,0,back),IP(hw,0,back),IP(hw,H,back),IP(-hw,H,back),IP(-hw,0,back)]),2.4)+(wain?LN(line([IP(-hw,1,z1),IP(-hw,1,back),IP(hw,1,back),IP(hw,1,z1)]),2.4):""));
  return o; }
function floorTiles(c1,c2){ const {hw,back}=IN; let o=""; for(let i=0;i<14;i++) for(let j=0;j<12;j++){ if((i+j)%2) continue; const x=-hw+i*(2*hw/14), z=2.2+j*((back-2.2)/12); o+=PA(IQ([[x,0.004,z],[x+2*hw/14,0.004,z],[x+2*hw/14,0.004,z+(back-2.2)/12],[x,0.004,z+(back-2.2)/12]]),c2); } return PAINT(o,"wcs"); }
function column(x,z,col){ const {H}=IN; let o=ibox(x-0.22,x+0.22,0,0.3,z-0.22,z+0.22,shade(col,0.9))+ibox(x-0.16,x+0.16,0.3,H-0.35,z-0.16,z+0.16,col)+ibox(x-0.24,x+0.24,H-0.35,H,z-0.24,z+0.24,shade(col,0.95));
  for(let k=-2;k<=2;k++){ const xx=x+k*0.055; o+=LN(line([IP(xx,0.32,z-0.165),IP(xx,H-0.37,z-0.165)]),1.4,0.5); } return PAINT(o,"wcs"); }

// ---------- 1. VAULT HALL (the exchange) ----------
function vault(){ const r=mk(71), W0=1920,H0=1080, {hw,H,back}=IN, glow=[]; let o=`<rect width="${W0}" height="${H0}" fill="#2a2018"/>`;
  o+=roomShell(r,{floor:"#8a7a62",wall:"#9a8a6a",wallL:"#8d7f62",ceil:"#a89878",wain:"#5a3a24"})+floorTiles("#8a7a62","#6f624e");
  // great round vault door, back wall, ajar with gold light
  { const [cx,cy]=IP(0.4,1.45,back-0.02), k=IN.f/back, R0=1.15*k; let v=`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R0*1.12)}" fill="#6f6650" stroke="${V.ink}" stroke-width="3"/>`+`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R0)}" fill="#2a1a0e" stroke="${V.ink}" stroke-width="3"/>`;
    v+=`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R0*0.85)}" fill="#ffcf6a" opacity="0.55"/>`; for(let i=0;i<14;i++){ const [gx,gy]=[cx-R0*0.5+r()*R0,cy+R0*0.2+r()*R0*0.5]; v+=`<ellipse cx="${f1(gx)}" cy="${f1(gy)}" rx="${f1(10+r()*8)}" ry="${f1(5+r()*3)}" fill="${V.gold}" stroke="${V.ink}" stroke-width="1.4"/>`; }
    const dx=cx+R0*1.05; v+=`<ellipse cx="${f1(dx)}" cy="${f1(cy)}" rx="${f1(R0*0.42)}" ry="${f1(R0*1.02)}" fill="#8a8068" stroke="${V.ink}" stroke-width="3.4"/>`+`<ellipse cx="${f1(dx)}" cy="${f1(cy)}" rx="${f1(R0*0.3)}" ry="${f1(R0*0.78)}" fill="none" stroke="#5a5240" stroke-width="5"/>`;
    for(let a=0;a<8;a++) v+=LN(`M${f1(dx)},${f1(cy)} l${f1(Math.cos(a*0.785)*R0*0.12)},${f1(Math.sin(a*0.785)*R0*0.3)}`,5,1,"#3a3426");
    o+=PAINT(v,"wcs")+TX(cx,cy-R0*1.22,"COLD VAULT",30,"Cinzel","#3a2a18"); glow.push({lamp:true,x:cx,y:cy+R0*0.2,s:R0*0.9}); }
  o+=column(-2.6,4.2,"#c2b494")+column(-2.6,6.6,"#c2b494")+column(2.6,4.2,"#c2b494")+column(2.6,6.6,"#c2b494");
  // teller counter with grilles + brass till (hot wallet)
  { let c=ibox(-3.2,-0.8,0,1.05,4.9,5.5,"#5a3a24",{lw:2.2})+ibox(-3.3,-0.7,1.05,1.12,4.85,5.55,"#7a5a34");
    for(let x=-3.15;x<-0.8;x+=0.12) c+=LN(line([IP(x,1.12,5.2),IP(x,1.7,5.2)]),2,1,"#b08a48"); c+=LN(line([IP(-3.2,1.7,5.2),IP(-0.8,1.7,5.2)]),4,1,"#b08a48");
    c+=ibox(-1.75,-1.25,1.12,1.42,4.95,5.15,"#b08a48")+ibox(-1.7,-1.3,1.42,1.5,5.0,5.12,"#8a6a34"); const [tx,ty]=IP(-1.5,1.32,4.94); c+=TX(tx,ty+4,"HOT TILL",11,"FellSC",V.ink);
    o+=PAINT(c,"wcs"); }
  // hanging chandeliers + wall sconces
  for(const z of [3.4]){ const [hx,hy]=IP(0,H,z), [lx,ly]=IP(0,2.45,z), k=IN.f/z/100; o+=INK(LN(`M${f1(hx)},${f1(hy)} L${f1(lx)},${f1(ly)}`,2))+PAINT(`<ellipse cx="${f1(lx)}" cy="${f1(ly)}" rx="${f1(40*k)}" ry="${f1(10*k)}" fill="#b08a48" stroke="${V.ink}" stroke-width="2"/>`+[-30,-10,10,30].map(d=>R(lx+d*k-3*k,ly-16*k,6*k,14*k,"#ffe3a0")).join(""),"wcs"); glow.push({lamp:true,x:lx,y:ly-8*k,s:40*k}); }
  // sacks + coin crates on floor
  { let s=""; for(const [x,z] of [[1.6,5.6],[2.0,5.9],[1.8,6.3]]){ const [px,py]=IP(x,0,z), k=IN.f/z/100; s+=PA(`M${f1(px-28*k)},${f1(py)} Q${f1(px-32*k)},${f1(py-50*k)} ${f1(px-8*k)},${f1(py-62*k)} l${f1(16*k)},0 Q${f1(px+32*k)},${f1(py-50*k)} ${f1(px+28*k)},${f1(py)}Z`,"#b89a6a",`stroke="${V.ink}" stroke-width="2"`)+TX(px,py-24*k,"₿",24*k,"Cinzel","#5a3a24"); } o+=PAINT(s,"wcs"); }
  o+=`<rect width="${W0}" height="${H0}" fill="#2a2234" opacity="0.32" style="mix-blend-mode:multiply"/>`+glowPass(glow,1);
  return o+finish(W0,H0,1.0); }

// ---------- 2. STAMP ROOM (the signing machine) ----------
function stamproom(tod){ const alarm=tod==="alarm", r=mk(97), W0=1920,H0=1080, {hw,H,back}=IN, glow=[]; let o=`<rect width="${W0}" height="${H0}" fill="#2a2018"/>`;
  o+=roomShell(r,{floor:"#6a4a30",wall:"#5a6a5a",wallL:"#55634f",ceil:"#7a7060",wain:"#4a3020"});
  // pneumatic tubes along walls
  { let t=""; for(const y of [2.4,2.6]) t+=LN(line([IP(-hw+0.05,y,2.4),IP(-hw+0.05,y,back-0.05),IP(hw-0.05,y,back-0.05),IP(hw-0.05,y,2.4)]),9,1,"#9a7a44")+LN(line([IP(-hw+0.05,y,2.4),IP(-hw+0.05,y,back-0.05),IP(hw-0.05,y,back-0.05),IP(hw-0.05,y,2.4)]),3,0.6,"#e0c080"); o+=INK(t); }
  // key cabinet on left wall (locked keys)
  { const kc=[[-hw,1.1,5.0],[-hw,1.1,6.4],[-hw,2.1,6.4],[-hw,2.1,5.0]]; let s=PA(IQ(kc),"#4a3020")+`<path d="${IQ(kc)}" fill="none" stroke="${V.ink}" stroke-width="2.4"/>`;
    for(let i=0;i<4;i++) for(let j=0;j<3;j++){ const [px,py]=IP(-hw,1.85-j*0.28,5.2+i*0.32); s+=`<circle cx="${f1(px)}" cy="${f1(py)}" r="4" fill="${V.gold}"/>`+LN(`M${f1(px)},${f1(py)} l0,14`,3,1,V.gold); }
    const [lx,ly]=IP(-hw,1.6,5.7); s+=R(lx-8,ly-8,16,18,"#b08a48",`stroke="${V.ink}" stroke-width="2"`)+TX(lx,ly-30,"KEYS",16,"FellSC","#e0c080"); o+=PAINT(s,"wcs"); }
  // THE MACHINE: brass body on the back wall, slot, lamp, gauge, paper tray (stamp arm is a separate animated layer)
  { const z0=back-1.4; let m=ibox(-1.1,1.1,0,0.9,z0,z0+1.0,"#7a5a34",{lw:2.4})+ibox(-0.9,0.9,0.9,2.1,z0+0.2,z0+1.0,"#b08a48",{lw:2.4})+ibox(-1.0,1.0,2.1,2.25,z0+0.15,z0+1.05,"#8a6a34");
    m+=ibox(-0.35,0.35,0.9,0.95,z0-0.15,z0+0.2,"#e8dcc0"); // paper bed
    const g=(x,y)=>IP(x,y,z0+0.2); const [gx,gy]=g(-0.5,1.65), k=IN.f/(z0+0.2)/100;
    m+=`<circle cx="${f1(gx)}" cy="${f1(gy)}" r="${f1(22*k)}" fill="#efe6cc" stroke="${V.ink}" stroke-width="2.4"/>`+LN(`M${f1(gx)},${f1(gy)} l${f1(12*k)},${f1(-10*k)}`,2.4);
    const [bx,by]=g(0.5,1.65); m+=`<circle cx="${f1(bx)}" cy="${f1(by)}" r="${f1(14*k)}" fill="${alarm?"#ff4a3a":"#7ad08a"}" stroke="${V.ink}" stroke-width="2.4"/>`; glow.push({lamp:true,x:bx,y:by,s:alarm?40*k:20*k});
    const [sx,sy]=g(0,1.3); m+=R(sx-60*k,sy-14*k,120*k,28*k,"#3a2618")+TX(sx,sy+7*k,"SIGNING ENGINE",14*k,"Cinzel","#e0c080");
    o+=PAINT(m,"wcs");
    // stacks of approved slips
    let p=""; for(let i=0;i<9;i++){ const [px,py]=IP(-0.25+r()*0.5,0.955,z0-0.1+r()*0.25); p+=PA(`M${f1(px-22*k)},${f1(py)} l${f1(44*k)},${f1(-3*k)} l${f1(6*k)},${f1(8*k)} l${f1(-44*k)},${f1(3*k)}Z`,"#f4ecd8",`stroke="${V.ink}" stroke-width="0.8"`); } o+=p;
    if(alarm){ let c=""; for(let i=0;i<40;i++){ const [px,py]=IP(-1.5+r()*3,0.01,z0-1.6+r()*1.6); c+=`<ellipse cx="${f1(px)}" cy="${f1(py)}" rx="${f1(9+r()*6)}" ry="${f1(4+r()*2)}" fill="${V.gold}" stroke="${V.ink}" stroke-width="1.2"/>`; } o+=c; } }
  // ceiling lamp
  { const [hx,hy]=IP(0,H,5), [lx,ly]=IP(0,2.6,5), k=IN.f/5/100; o+=INK(LN(`M${f1(hx)},${f1(hy)} L${f1(lx)},${f1(ly)}`,2))+PA(`M${f1(lx-40*k)},${f1(ly+16*k)} Q${f1(lx)},${f1(ly-30*k)} ${f1(lx+40*k)},${f1(ly+16*k)}Z`,"#3a4a3a",`stroke="${V.ink}" stroke-width="2"`); glow.push({lamp:true,x:lx,y:ly+20*k,s:alarm?20*k:46*k}); }
  o+=`<rect width="${W0}" height="${H0}" fill="${alarm?"#5a1010":"#2a2234"}" opacity="${alarm?0.38:0.34}" style="mix-blend-mode:multiply"/>`+glowPass(glow,1);
  return o+finish(W0,H0,1.1); }
// separate transparent layer: the stamp arm (animated in the video)
function stamparm(){ const W0=1920,H0=1080, z0=IN.back-1.4, k=IN.f/(z0+0.2)/100; const [ax,ay]=IP(0,2.1,z0+0.05), [px,py]=IP(0,1.0,z0+0.05);
  let o=`<rect width="${W0}" height="${H0}" fill="none"/>`; o+=PAINT(R(ax-10*k,ay,20*k,py-ay-30*k,"#8a6a34",`stroke="${V.ink}" stroke-width="2.4"`)+R(px-46*k,py-34*k,92*k,30*k,"#5a3a24",`stroke="${V.ink}" stroke-width="2.4"`)+R(px-40*k,py-6*k,80*k,8*k,"#b8453a",`stroke="${V.ink}" stroke-width="1.6"`),"wcs");
  return o; }

// ---------- 3. HACKER DEN (far away) ----------
function den(){ const r=mk(131), W0=1920,H0=1080, {hw,H,back}=IN, glow=[]; let o=`<rect width="${W0}" height="${H0}" fill="#101418"/>`;
  o+=roomShell(r,{floor:"#2e3236",wall:"#3a4248",wallL:"#343c42",ceil:"#2a2e32",wain:"#262a2e"});
  // pinned wall: target map + red strings + photos of the exchange
  { let s=""; const pz=back-0.02; s+=PA(IQ([[-2.6,1.3,pz],[-0.4,1.3,pz],[-0.4,2.6,pz],[-2.6,2.6,pz]]),"#c9b48a")+`<path d="${IQ([[-2.6,1.3,pz],[-0.4,1.3,pz],[-0.4,2.6,pz],[-2.6,2.6,pz]])}" fill="none" stroke="${V.ink}" stroke-width="2.4"/>`;
    const pts=[[-2.3,2.3],[-1.6,2.0],[-0.8,2.35],[-1.2,1.6],[-2.1,1.55]]; pts.forEach(([x,y],i)=>{ const [px,py]=IP(x,y,pz); s+=R(px-26,py-20,52,40,i==2?"#efe6cc":"#a9a184",`stroke="${V.ink}" stroke-width="1.6"`)+`<circle cx="${f1(px)}" cy="${f1(py-18)}" r="4" fill="#d03a2a"/>`; });
    s+=LN(line(pts.map(([x,y])=>{ const p=IP(x,y-0.03,pz); return [p[0],p[1]-18]; })),1.6,0.9,"#d03a2a"); const [jx,jy]=IP(-0.8,2.35,pz); s+=TX(jx,jy+2,"DEVOPS",9,"FellSC",V.ink); o+=PAINT(s,"wcs"); }
  // long desk with three CRT monitors
  { let d=ibox(-2.4,2.4,0.74,0.8,4.6,5.4,"#3a3026",{lw:2.2})+ibox(-2.3,-2.2,0,0.74,4.7,4.8,"#2a221c")+ibox(2.2,2.3,0,0.74,4.7,4.8,"#2a221c");
    const mons=[[-1.5,"JOB OFFER"],[0,"SIGNING ENGINE"],[1.5,"WALLET"]]; for(const [x,txt] of mons){ d+=ibox(x-0.42,x+0.42,0.8,1.5,5.0,5.5,"#5a5a52",{lw:2.2}); const sc=[[x-0.34,0.88,4.99],[x+0.34,0.88,4.99],[x+0.34,1.42,4.99],[x-0.34,1.42,4.99]];
      d+=PA(IQ(sc),"#1c3a2e"); const [tx,ty]=IP(x,1.2,4.99), k=IN.f/5/100; d+=TX(tx,ty,txt,13*k,"FellSC","#8affb0")+LN(`M${f1(tx-40*k)},${f1(ty+14*k)} h${f1(80*k)} M${f1(tx-40*k)},${f1(ty+24*k)} h${f1(50*k)}`,2,0.8,"#5ad08a"); glow.push({lamp:true,x:tx,y:ty,s:70*k}); }
    o+=PAINT(d,"wcs"); }
  // bare bulb + red light
  { const [lx,ly]=IP(1.8,2.7,6.5); o+=`<circle cx="${f1(lx)}" cy="${f1(ly)}" r="10" fill="#ff6a5a"/>`; glow.push({lamp:true,x:lx,y:ly,s:30}); }
  o+=`<rect width="${W0}" height="${H0}" fill="#0a1a2a" opacity="0.45" style="mix-blend-mode:multiply"/>`+glowPass(glow,1);
  // two hooded figures from behind (no faces, silhouettes only)
  for(const [x,z] of [[-0.75,3.9],[0.75,3.8]]){ const [px,py]=IP(x,0,z), k=IN.f/z/100*0.62; o+=PAINT(PA(`M${f1(px-60*k)},${f1(py-60*k)} Q${f1(px-64*k)},${f1(py-160*k)} ${f1(px)},${f1(py-175*k)} Q${f1(px+64*k)},${f1(py-160*k)} ${f1(px+60*k)},${f1(py-60*k)} L${f1(px+70*k)},${f1(py+80*k)} L${f1(px-70*k)},${f1(py+80*k)}Z`,"#1a1c1e",`stroke="${V.ink}" stroke-width="3"`)+PA(`M${f1(px-34*k)},${f1(py-150*k)} Q${f1(px)},${f1(py-215*k)} ${f1(px+34*k)},${f1(py-150*k)} Q${f1(px)},${f1(py-130*k)} ${f1(px-34*k)},${f1(py-150*k)}Z`,"#24282a",`stroke="${V.ink}" stroke-width="3"`)); }
  return o+finish(W0,H0,1.25); }
