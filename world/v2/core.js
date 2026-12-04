// HELION world v2 - shared painterly drawing kit (watercolour/gouache fills + organic ink).
// Depends on ../world_lib.js (palette W). Everything is deterministic: same id -> same building in every atmosphere.
const V=Object.assign({},W,{glass:"#3b4448",glassL:"#748385",frame:"#e2d6b8",stoneL:"#b9ab8e",stoneD:"#7d735f",
  iron:"#2b2722",leaf:"#5a6338",leafD:"#3a4127",leafL:"#838d55",snow:"#f3f2ec",terracotta:"#a0583a",copper:"#6f8d7c"});
const PLASTER=["#c9ab78","#d3bf98","#b5836a","#a39e78","#b39a72","#98a09b","#c4ac8c","#b88c5c","#a9a184"];
const ROOFS=[["#8b5136","p-tile"],["#7a4a35","p-tile"],["#565b5e","p-slate"],["#62564f","p-slate"],["#93603f","p-tile"]];
const SIGNS=["BAKERY","BOOKS","TEA & COFFEE","CLOCKMAKER","APOTHECARY","MAPS & CHARTS","CHEESEMONGER","LAMPS & OIL","HATTER","PRINTER","FLOWERS","TOBACCONIST","IRONMONGER","STATIONER"];
const mk=s=>{s=(Math.abs(Math.floor(s))%2147483646)+1;return()=>((s=s*16807%2147483647)/2147483647)};
const H3=(a,b,c)=>{const x=Math.sin(a*12.9898+b*78.233+c*37.719)*43758.5453;return x-Math.floor(x)};
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const f1=n=>(+n).toFixed(1);
const poly=pts=>"M"+pts.map(p=>f1(p[0])+","+f1(p[1])).join(" L")+"Z";
const line=pts=>"M"+pts.map(p=>f1(p[0])+","+f1(p[1])).join(" L");
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function shade(c,k){const n=parseInt(c.slice(1),16),ch=[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(k>1?v+(255-v)*(k-1):v*k))));
  return"#"+ch.map(v=>v.toString(16).padStart(2,"0")).join("")}
function blob(cx,cy,rx,ry,r,n=10){const p=[];for(let i=0;i<n;i++){const a=i/n*6.283,k=0.75+r()*0.45;p.push([cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k])}
  let d=`M${f1((p[0][0]+p[n-1][0])/2)},${f1((p[0][1]+p[n-1][1])/2)}`;for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];d+=` Q${f1(a[0])},${f1(a[1])} ${f1((a[0]+b[0])/2)},${f1((a[1]+b[1])/2)}`}return d+"Z"}
const R=(x,y,w,h,fill,extra="")=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0,w))}" height="${f1(Math.max(0,h))}" fill="${fill}" ${extra}/>`;
const PA=(d,fill,extra="")=>`<path d="${d}" fill="${fill}" ${extra}/>`;
const LN=(d,sw=2,op=1,col=V.ink)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" opacity="${op}" stroke-linecap="round" stroke-linejoin="round"/>`;
const TX=(x,y,t,sz,fam="Fell",col=V.ink,anchor="middle",extra="")=>`<text x="${f1(x)}" y="${f1(y)}" font-family="${fam}" font-size="${sz}" fill="${col}" text-anchor="${anchor}" ${extra}>${t}</text>`;
// a painted group: watercolour fill filter + organic ink filter
const PAINT=(s,f="wc")=>`<g filter="url(#${f})">${s}</g>`;
const INK=(s,f="ink2")=>`<g filter="url(#${f})">${s}</g>`;

function DEFS2(){ const ink=V.ink; return `
<filter id="wc" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="2" result="n"/>
 <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G" result="g"/>
 <feTurbulence type="fractalNoise" baseFrequency="0.011 0.018" numOctaves="4" seed="9" result="n2"/>
 <feColorMatrix in="n2" type="matrix" values="0.75 0 0 0 0.55  0.75 0 0 0 0.55  0.75 0 0 0 0.56  0 0 0 0 1" result="m"/>
 <feBlend in="g" in2="m" mode="multiply" result="gm"/><feComposite in="gm" in2="g" operator="in" result="gc"/>
 <feTurbulence type="fractalNoise" baseFrequency="0.32" numOctaves="2" seed="4" result="n3"/>
 <feColorMatrix in="n3" type="matrix" values="0 0 0 0 0.22  0 0 0 0 0.15  0 0 0 0 0.09  0 0 0 0.55 -0.2" result="gr"/>
 <feComposite in="gr" in2="g" operator="in" result="grc"/>
 <feMorphology in="g" operator="erode" radius="2" result="er"/><feGaussianBlur in="er" stdDeviation="2.4" result="erb"/>
 <feComposite in="gc" in2="erb" operator="out" result="edge"/>
 <feColorMatrix in="edge" type="matrix" values="0.6 0 0 0 0  0 0.58 0 0 0  0 0 0.56 0 0  0 0 0 0.55 0" result="edgeD"/>
 <feMerge><feMergeNode in="gc"/><feMergeNode in="grc"/><feMergeNode in="edgeD"/></feMerge></filter>
<filter id="wcs" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency="0.011 0.018" numOctaves="4" seed="5" result="n2"/>
 <feColorMatrix in="n2" type="matrix" values="0.7 0 0 0 0.58  0.7 0 0 0 0.58  0.7 0 0 0 0.59  0 0 0 0 1" result="m"/>
 <feBlend in="SourceGraphic" in2="m" mode="multiply" result="gm"/><feComposite in="gm" in2="SourceGraphic" operator="in"/></filter>
<filter id="ink2" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="7" result="n"/>
 <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="ripple" x="0" y="-5%" width="100%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.003 0.07" numOctaves="2" seed="3" result="n"/>
 <feDisplacementMap in="SourceGraphic" in2="n" scale="26" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="1.6"/></filter>
<filter id="b2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.5"/></filter>
<filter id="b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="b14" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="b40" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="40"/></filter>
<filter id="cloud" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" seed="11" result="n"/>
 <feDisplacementMap in="SourceGraphic" in2="n" scale="40" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="5"/></filter>
<filter id="paper2" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" seed="21" result="f"/>
 <feColorMatrix in="f" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.28  0 0 0 0 0.2  0 0 0 0.9 -0.32"/></filter>
<filter id="blot" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.006" numOctaves="4" seed="31"/>
 <feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.22  0 0 0 0 0.12  0 0 0 0.7 -0.28"/></filter>
<linearGradient id="gSide" x1="0" x2="1" y1="0" y2="0"><stop offset="0.35" stop-color="#1c140c" stop-opacity="0"/><stop offset="1" stop-color="#1c140c" stop-opacity="0.32"/></linearGradient>
<linearGradient id="gAO" x1="0" x2="0" y1="0" y2="1"><stop offset="0.7" stop-color="#1c140c" stop-opacity="0"/><stop offset="1" stop-color="#1c140c" stop-opacity="0.35"/></linearGradient>
<linearGradient id="gEave" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1c140c" stop-opacity="0.45"/><stop offset="1" stop-color="#1c140c" stop-opacity="0"/></linearGradient>
<linearGradient id="gRoof" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff3dc" stop-opacity="0.14"/><stop offset="1" stop-color="#1c140c" stop-opacity="0.25"/></linearGradient>
<linearGradient id="gGlass" x1="0" x2="0.4" y1="0" y2="1"><stop offset="0" stop-color="${V.glassL}"/><stop offset="0.55" stop-color="${V.glass}"/><stop offset="1" stop-color="#262c2f"/></linearGradient>
<linearGradient id="gLit" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffe7ad"/><stop offset="1" stop-color="#e39a4c"/></linearGradient>
<linearGradient id="gStreak" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2a1c10" stop-opacity="0.35"/><stop offset="1" stop-color="#2a1c10" stop-opacity="0"/></linearGradient>
<radialGradient id="gGlow"><stop offset="0" stop-color="#ffd98f" stop-opacity="0.85"/><stop offset="0.35" stop-color="#ffc56e" stop-opacity="0.35"/><stop offset="1" stop-color="#ffb04f" stop-opacity="0"/></radialGradient>
<radialGradient id="gVig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#1c140c" stop-opacity="0"/><stop offset="1" stop-color="#1c140c" stop-opacity="0.55"/></radialGradient>
<filter id="toBlack"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"/></filter>
<pattern id="p-brick" width="22" height="12" patternUnits="userSpaceOnUse"><path d="M0,0.5H22 M0,6.5H22 M6,0.5V6.5 M17,6.5V12.5" stroke="${ink}" stroke-width="0.9" opacity="0.32" fill="none"/></pattern>
<pattern id="p-stone" width="46" height="22" patternUnits="userSpaceOnUse"><path d="M0,0.5H46 M0,11.5H46 M14,0.5V11.5 M36,11.5V22.5" stroke="${ink}" stroke-width="1.1" opacity="0.35" fill="none"/></pattern>
<pattern id="p-tile" width="16" height="11" patternUnits="userSpaceOnUse"><path d="M0,10.5 Q4,6 8,10.5 Q12,6 16,10.5 M-8,5 Q-4,0.5 0,5 Q4,0.5 8,5 Q12,0.5 16,5 Q20,0.5 24,5" stroke="${ink}" stroke-width="1" opacity="0.42" fill="none"/></pattern>
<pattern id="p-slate" width="14" height="9" patternUnits="userSpaceOnUse"><path d="M0,8.5H14 M0,4H14 M4,4V8.5 M11,0V4" stroke="${ink}" stroke-width="0.9" opacity="0.4" fill="none"/></pattern>
<pattern id="p-cobble" width="18" height="12" patternUnits="userSpaceOnUse"><ellipse cx="5" cy="3.5" rx="4.2" ry="2.6" stroke="${ink}" stroke-width="0.9" opacity="0.4" fill="none"/><ellipse cx="14" cy="9.5" rx="4.2" ry="2.6" stroke="${ink}" stroke-width="0.9" opacity="0.4" fill="none"/></pattern>
<pattern id="p-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0,0V7" stroke="${ink}" stroke-width="1" opacity="0.28"/></pattern>
<pattern id="p-plank" width="40" height="400" patternUnits="userSpaceOnUse"><path d="M0.5,0V400 M20.5,140V400 M20.5,0V100" stroke="${ink}" stroke-width="1" opacity="0.3" fill="none"/></pattern>`; }

// ---------- windows, doors, shopfronts ----------
function winPath(x,y,w,h,st){ return st==="arch"? `M${f1(x)},${f1(y+h)} L${f1(x)},${f1(y+w/2)} A${f1(w/2)},${f1(w/2)} 0 0 1 ${f1(x+w)},${f1(y+w/2)} L${f1(x+w)},${f1(y+h)}Z` : poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]); }
function windowEl(c,x,y,w,h,st,lit,k){ // c = context {P,I,glow,frame,shut,shutC,box,snow,r,id}
  const d=winPath(x,y,w,h,st), r=c.r;
  if(c.shut){ for(const sx of [x-w*0.46,x+w+w*0.06]){ c.P.push(R(sx,y,w*0.4,h,c.shutC)); c.I.push(`<rect x="${f1(sx)}" y="${f1(y)}" width="${f1(w*0.4)}" height="${f1(h)}" fill="none" stroke="${V.ink}" stroke-width="1.6"/>`);
      for(let ly=y+6;ly<y+h-3;ly+=6) c.I.push(LN(`M${f1(sx+3)},${f1(ly)} L${f1(sx+w*0.4-3)},${f1(ly)}`,0.9,0.5)); } }
  c.P.push(PA(winPath(x-4,y-4,w+8,h+6,st),c.frame));
  c.P.push(PA(d,lit?"url(#gLit)":"url(#gGlass)"));
  if(!lit){ c.P.push(LN(`M${f1(x+w*0.2)},${f1(y+h*0.75)} L${f1(x+w*0.75)},${f1(y+h*0.15)}`,w*0.12,0.12,"#ffffff")); }
  if(H3(c.id,k,7)<0.4){ c.P.push(PA(`M${f1(x+1)},${f1(y+(st==="arch"?w*0.45:1))} Q${f1(x+w*0.32)},${f1(y+h*0.5)} ${f1(x+w*0.12)},${f1(y+h-1)} L${f1(x+1)},${f1(y+h-1)}Z`,lit?"#f6d9a0":"#d9cdb0","opacity=\"0.9\""));
    c.P.push(PA(`M${f1(x+w-1)},${f1(y+(st==="arch"?w*0.45:1))} Q${f1(x+w*0.68)},${f1(y+h*0.5)} ${f1(x+w*0.88)},${f1(y+h-1)} L${f1(x+w-1)},${f1(y+h-1)}Z`,lit?"#f6d9a0":"#d9cdb0","opacity=\"0.9\"")); }
  c.I.push(`<path d="${d}" fill="none" stroke="${V.ink}" stroke-width="2"/>`);
  const mx=x+w/2; c.I.push(LN(`M${f1(mx)},${f1(st==="arch"?y+w*0.1:y)} L${f1(mx)},${f1(y+h)}`,1.4,0.8));
  c.I.push(LN(`M${f1(x)},${f1(y+h*0.55)} L${f1(x+w)},${f1(y+h*0.55)}`,2,0.85));
  if(st!=="case"){ c.I.push(LN(`M${f1(x)},${f1(y+h*0.28)} L${f1(x+w)},${f1(y+h*0.28)} M${f1(x)},${f1(y+h*0.78)} L${f1(x+w)},${f1(y+h*0.78)}`,1,0.6)); }
  if(st==="arch"){ c.P.push(PA(`M${f1(mx-6)},${f1(y-8)} L${f1(mx+6)},${f1(y-8)} L${f1(mx+4)},${f1(y+4)} L${f1(mx-4)},${f1(y+4)}Z`,V.stoneL)); }
  else { c.P.push(R(x-6,y-10,w+12,8,V.stoneL)); c.I.push(`<rect x="${f1(x-6)}" y="${f1(y-10)}" width="${f1(w+12)}" height="8" fill="none" stroke="${V.ink}" stroke-width="1.4"/>`); }
  c.P.push(R(x-7,y+h+2,w+14,6,V.stoneL)); c.I.push(`<rect x="${f1(x-7)}" y="${f1(y+h+2)}" width="${f1(w+14)}" height="6" fill="none" stroke="${V.ink}" stroke-width="1.4"/>`);
  c.P.push(R(x-4,y+h+8,w+8,24,"url(#gStreak)","opacity=\"0.6\""));
  if(c.box && H3(c.id,k,3)<0.75){ const by=y+h+8; c.P.push(R(x-5,by,w+10,11,"#5d3e28")); c.I.push(`<rect x="${f1(x-5)}" y="${f1(by)}" width="${f1(w+10)}" height="11" fill="none" stroke="${V.ink}" stroke-width="1.3"/>`);
    const fc=pick(r,["#b8453a","#c97a8a","#e8dcc8","#c9a03c","#9a5aa0"]);
    for(let i=0;i<9;i++){ const fx=x-3+i*(w+6)/8, fy=by-3-r()*7; c.P.push(`<circle cx="${f1(fx)}" cy="${f1(fy+4)}" r="${f1(4+r()*2)}" fill="${pick(r,[V.leaf,V.leafD,V.leafL])}"/>`); if(i%2===0||r()<0.5) c.P.push(`<circle cx="${f1(fx+r()*3)}" cy="${f1(fy)}" r="${f1(2.4+r()*1.5)}" fill="${fc}"/>`); }
    if(H3(c.id,k,4)<0.5) for(let i=0;i<3;i++){ const tx=x+r()*w; c.P.push(LN(`M${f1(tx)},${f1(by+10)} q${f1(-4+r()*8)},12 ${f1(-2+r()*4)},${f1(18+r()*10)}`,2.5,0.9,V.leafD)); } }
  if(c.snow){ c.P.push(R(x-8,y+h-1,w+16,4,V.snow)); if(st!=="arch") c.P.push(R(x-7,y-13,w+14,4,V.snow)); }
  if(lit) c.glow.push({d, x:mx, y:y+h/2, s:Math.max(w,h)});
}
function doorEl(c,x,y,w,h,arched,col){ // y = ground line
  const top=y-h, d=arched? `M${f1(x)},${f1(y)} L${f1(x)},${f1(top+w/2)} A${f1(w/2)},${f1(w/2)} 0 0 1 ${f1(x+w)},${f1(top+w/2)} L${f1(x+w)},${f1(y)}Z` : poly([[x,top],[x+w,top],[x+w,y],[x,y]]);
  c.P.push(PA(arched? `M${f1(x-8)},${f1(y)} L${f1(x-8)},${f1(top+w/2)} A${f1(w/2+8)},${f1(w/2+8)} 0 0 1 ${f1(x+w+8)},${f1(top+w/2)} L${f1(x+w+8)},${f1(y)}Z` : poly([[x-8,top-14],[x+w+8,top-14],[x+w+8,y],[x-8,y]]),V.stoneL));
  c.P.push(PA(d,col)); c.I.push(`<path d="${d}" fill="none" stroke="${V.ink}" stroke-width="2.2"/>`);
  const ft=arched?top+w*0.5:top; // fanlight
  if(arched){ c.P.push(PA(`M${f1(x+3)},${f1(ft)} A${f1(w/2-3)},${f1(w/2-3)} 0 0 1 ${f1(x+w-3)},${f1(ft)}Z`,"url(#gGlass)")); for(let a=1;a<5;a++){ const an=Math.PI*(1-a/5); c.I.push(LN(`M${f1(x+w/2)},${f1(ft)} l${f1(Math.cos(an)*(w/2-3))},${f1(-Math.sin(an)*(w/2-3))}`,1,0.8)); } }
  else { c.P.push(R(x+3,top+3,w-6,h*0.12,"url(#gGlass)")); }
  const py=ft+(arched?6:h*0.16), ph=(y-py)/2-6;
  for(const [px,pw] of [[x+5,w/2-8],[x+w/2+3,w/2-8]]) for(let i=0;i<2;i++) c.I.push(`<rect x="${f1(px)}" y="${f1(py+i*(ph+6))}" width="${f1(pw)}" height="${f1(ph)}" fill="none" stroke="${V.ink}" stroke-width="1.2" opacity="0.7"/>`);
  c.P.push(`<circle cx="${f1(x+w*0.8)}" cy="${f1(y-h*0.45)}" r="3" fill="${V.gold}"/>`);
  for(let s=0;s<2;s++){ c.P.push(R(x-10-s*6,y+s*7,w+20+s*12,7,V.stoneL)); c.I.push(`<rect x="${f1(x-10-s*6)}" y="${f1(y+s*7)}" width="${f1(w+20+s*12)}" height="7" fill="none" stroke="${V.ink}" stroke-width="1.3"/>`); }
}
function shopfront(c,x,y,w,gh){ const r=c.r, sc=pick(r,["#4f5f4a","#5d3a2c","#3f4f5a","#6b5233","#4a4038","#5a4a5a"]), top=y-gh;
  c.P.push(R(x+4,top+6,w-8,gh-6,sc)); c.I.push(`<rect x="${f1(x+4)}" y="${f1(top+6)}" width="${f1(w-8)}" height="${f1(gh-6)}" fill="none" stroke="${V.ink}" stroke-width="2.2"/>`);
  const fh=Math.max(20,gh*0.17); c.P.push(R(x+2,top+2,w-4,fh,shade(sc,0.75))); c.I.push(`<rect x="${f1(x+2)}" y="${f1(top+2)}" width="${f1(w-4)}" height="${f1(fh)}" fill="none" stroke="${V.ink}" stroke-width="2"/>`);
  const sign=pick(r,SIGNS); c.I.push(TX(x+w/2,top+2+fh*0.72,sign,Math.min(fh*0.62,(w-20)/sign.length*1.6),"FellSC",V.gold,"middle",`textLength="${f1(Math.min(w-24,sign.length*fh*0.5))}" lengthAdjust="spacingAndGlyphs"`));
  const doorLeft=r()<0.5, dw=Math.max(30,w*0.2), dx=doorLeft?x+12:x+w-12-dw, wy=top+fh+14, wh=gh-fh-46;
  const gx=doorLeft?dx+dw+10:x+12, gw=w-dw-34;
  c.P.push(R(gx,wy,gw,wh,c.lit?"url(#gLit)":"url(#gGlass)")); c.I.push(`<rect x="${f1(gx)}" y="${f1(wy)}" width="${f1(gw)}" height="${f1(wh)}" fill="none" stroke="${V.ink}" stroke-width="2"/>`);
  const n=Math.max(2,Math.round(gw/38)); for(let i=1;i<n;i++) c.I.push(LN(`M${f1(gx+i*gw/n)},${f1(wy)} l0,${f1(wh)}`,1.8,0.85)); c.I.push(LN(`M${f1(gx)},${f1(wy+wh*0.22)} l${f1(gw)},0`,1.4,0.7));
  const goods=pick(r,["books","bread","jars","hats","clocks"]); // display goods
  for(let i=0;i<Math.floor(gw/9);i++){ const gx2=gx+5+i*9, gy=wy+wh-4;
    if(goods==="books") c.P.push(R(gx2,gy-12-r()*8,7,20,pick(r,["#7a3a2c","#3f5a4a","#6b5a2a","#2f3a4a","#8a6a3a"])));
    else if(goods==="bread") { if(i%2===0) c.P.push(`<ellipse cx="${f1(gx2+5)}" cy="${f1(gy-5)}" rx="8" ry="5" fill="#c08a4a"/>`); }
    else if(goods==="jars") c.P.push(R(gx2,gy-14,7,14,pick(r,["#8a9a6a","#b07a3a","#6a8a8a","#c9b48a"]),"rx=\"2\""));
    else if(goods==="clocks") { if(i%3===0) c.P.push(`<circle cx="${f1(gx2+6)}" cy="${f1(gy-10)}" r="7" fill="#e8dcc0" stroke="${V.gold}" stroke-width="2"/>`); }
    else if(i%3===0) c.P.push(PA(`M${f1(gx2)},${f1(gy)} l2,-10 l10,0 l2,10Z`,pick(r,["#4a3a2e","#6b4a3a","#3a4a4a"]))); }
  c.P.push(R(gx,wy+wh,gw,26,shade(sc,0.85))); c.I.push(`<rect x="${f1(gx)}" y="${f1(wy+wh)}" width="${f1(gw)}" height="26" fill="none" stroke="${V.ink}" stroke-width="1.6"/>`);
  c.P.push(R(dx,wy-4,dw,gh-fh-18,shade(sc,0.9))); c.P.push(R(dx+5,wy+2,dw-10,(gh-fh)*0.38,c.lit?"url(#gLit)":"url(#gGlass)"));
  c.I.push(`<rect x="${f1(dx)}" y="${f1(wy-4)}" width="${f1(dw)}" height="${f1(gh-fh-18)}" fill="none" stroke="${V.ink}" stroke-width="2"/>`);
  c.P.push(`<circle cx="${f1(doorLeft?dx+dw-7:dx+7)}" cy="${f1(y-gh*0.32)}" r="2.6" fill="${V.gold}"/>`);
  if(r()<0.65){ const a=pick(r,[["#8a3a32","#d9c8a0"],["#3f5a4a","#d9c8a0"],["#5a4a6a","#d0c0a0"],["#8a6a3a","#e0d0b0"]]), ay=top+fh+4, ad=34, ax0=x-4, ax1=x+w+4;
    for(let i=0;i<8;i++){ const s0=ax0+(ax1-ax0)*i/8, s1=ax0+(ax1-ax0)*(i+1)/8; c.P.push(PA(poly([[s0+6,ay],[s1+6,ay],[s1,ay+ad],[s0,ay+ad]]),a[i%2])); }
    let sc2=`M${f1(ax0)},${f1(ay+ad)}`; for(let i=0;i<8;i++){ const s0=ax0+(ax1-ax0)*i/8, s1=ax0+(ax1-ax0)*(i+1)/8; sc2+=` Q${f1((s0+s1)/2)},${f1(ay+ad+10)} ${f1(s1)},${f1(ay+ad)}`; }
    c.P.push(PA(sc2+` L${f1(ax1)},${f1(ay+ad)}Z`,a[0])); c.I.push(LN(sc2,1.8)+LN(`M${f1(ax0+6)},${f1(ay)} L${f1(ax1+6)},${f1(ay)} L${f1(ax1)},${f1(ay+ad)} M${f1(ax0+6)},${f1(ay)} L${f1(ax0)},${f1(ay+ad)}`,1.8));
    c.P.push(R(ax0,ay+ad,ax1-ax0,16,"url(#gEave)","opacity=\"0.5\"")); if(c.snow) c.P.push(PA(`M${f1(ax0+4)},${f1(ay-2)} L${f1(ax1+8)},${f1(ay-2)} L${f1(ax1+5)},${f1(ay+10)} L${f1(ax0+2)},${f1(ay+10)}Z`,V.snow)); }
  if(c.lit) c.glow.push({d:`M${f1(gx)},${f1(wy)} h${f1(gw)} v${f1(wh)} h${f1(-gw)}Z`,x:gx+gw/2,y:wy+wh/2,s:gw});
}

// ---------- facade (2D elevation, anchor bottom-left at ground) ----------
function facade(x,y,w,h,id,o={}){ const r=mk(id*7919+101), P=[], I=[], POST=[], OV=[];
  const mat=r()<0.28?"brick":(r()<0.2?"stone":"plaster");
  const wall=mat==="brick"?pick(r,["#8a5238","#7d4a33","#94603f"]):mat==="stone"?pick(r,["#a39478","#9a8c74"]):pick(r,PLASTER);
  const timber=mat==="plaster"&&r()<0.25, roofT=pick(r,["gable","gable","mansard","stepped","bell","hip","hip"]);
  const [roofC,roofPat]=pick(r,ROOFS), frame=pick(r,["#e4d8bc","#e4d8bc","#5b6a55","#4d5a5f","#6d4a38"]);
  const wst=pick(r,["sash","sash","arch","case"]), shut=r()<0.38, shutC=pick(r,["#5f6b52","#4f5f63","#6b4a3a","#7a7356","#556b6b"]);
  const box=r()<0.5, shop=r()<0.5, balc=r()<0.35, ivy=r()<0.22, light=o.light||0;
  const floors=Math.max(3,Math.round(h/92)), gH=h*0.27, uH=(h-gH)/(floors-1), cols=w<120?2:(w<190?3:4), top=y-h;
  const c={P,I,glow:o.glow||[],frame,shut,shutC,box,snow:o.snow,r,id,lit:false};
  const wallD=poly([[x,y],[x,top],[x+w,top],[x+w,y]]);
  // roof first (behind cornice)
  const rh=w*(roofT==="hip"?0.42:roofT==="mansard"?0.46:0.55); let roofTop=top-rh;
  const dormer=(dx,dy,dw,dh)=>{ P.push(R(dx,dy,dw,dh,shade(wall,0.92))); I.push(`<rect x="${f1(dx)}" y="${f1(dy)}" width="${f1(dw)}" height="${f1(dh)}" fill="none" stroke="${V.ink}" stroke-width="1.8"/>`);
    const tri=poly([[dx-6,dy+2],[dx+dw/2,dy-dw*0.45],[dx+dw+6,dy+2]]); P.push(PA(tri,roofC)+PA(tri,`url(#${roofPat})`)); I.push(`<path d="${tri}" fill="none" stroke="${V.ink}" stroke-width="1.8"/>`);
    if(o.snow) P.push(LN(line([[dx-6,dy+1],[dx+dw/2,dy-dw*0.45],[dx+dw+6,dy+1]]),5,1,V.snow));
    windowEl(c,dx+dw*0.2,dy+dh*0.18,dw*0.6,dh*0.66,"case",H3(id,99,dx)<light,900+dx); };
  if(roofT==="hip"||roofT==="mansard"){
    const pts=roofT==="hip"?[[x-8,top],[x+w*0.22,top-rh*0.75],[x+w*0.78,top-rh*0.75],[x+w+8,top]]:[[x-5,top],[x+12,top-rh*0.72],[x+w-12,top-rh*0.72],[x+w+5,top]];
    roofTop=pts[1][1]; const d=poly(pts); P.push(PA(d,roofC)+PA(d,`url(#${roofPat})`)+PA(d,"url(#gRoof)")); I.push(`<path d="${d}" fill="none" stroke="${V.ink}" stroke-width="2.4"/>`);
    if(roofT==="mansard"){ const up=poly([[x+12,top-rh*0.72],[x+w*0.3,top-rh*0.86],[x+w*0.7,top-rh*0.86],[x+w-12,top-rh*0.72]]); P.push(PA(up,shade(roofC,0.82))); I.push(`<path d="${up}" fill="none" stroke="${V.ink}" stroke-width="2"/>`); roofTop=top-rh*0.86;
      for(let k=0;k<Math.floor(w/26);k++) I.push(LN(`M${f1(x+w*0.3+k*(w*0.4)/(Math.floor(w/26)-1||1))},${f1(top-rh*0.86)} l0,-7`,1.5)); }
    if(o.snow){ const L=lerp(pts[1],pts[0],0.55), Rr=lerp(pts[2],pts[3],0.55); let s=`M${f1(pts[1][0])},${f1(pts[1][1]-2)} L${f1(pts[2][0])},${f1(pts[2][1]-2)} L${f1(Rr[0])},${f1(Rr[1])}`;
      for(let k=1;k<=8;k++){ const p=lerp(Rr,L,k/8); s+=` Q${f1(p[0]+4)},${f1(p[1]+(k%2?7:-2))} ${f1(p[0])},${f1(p[1])}`; } P.push(PA(s+"Z",V.snow,"opacity=\"0.95\"")); }
    const nd=roofT==="mansard"?Math.max(1,cols-1):1+(w>170?1:0); for(let k=0;k<nd;k++){ const dw=Math.min(40,w*0.17), dx=x+w*(k+1)/(nd+1)-dw/2; dormer(dx,top-rh*0.58,dw,rh*0.5); }
  }
  const gableWall=(d)=>{ P.push(PA(d,wall)); if(mat!=="plaster") P.push(PA(d,`url(#p-${mat})`)); I.push(`<path d="${d}" fill="none" stroke="${V.ink}" stroke-width="2.4"/>`); };
  const atticWin=(cy)=>{ const rw=Math.max(16,w*0.14); if(r()<0.5){ const lit=H3(id,77,1)<light; P.push(`<circle cx="${f1(x+w/2)}" cy="${f1(cy)}" r="${f1(rw*0.62)}" fill="${frame}"/><circle cx="${f1(x+w/2)}" cy="${f1(cy)}" r="${f1(rw*0.5)}" fill="${lit?"url(#gLit)":"url(#gGlass)"}"/>`);
      I.push(`<circle cx="${f1(x+w/2)}" cy="${f1(cy)}" r="${f1(rw*0.5)}" fill="none" stroke="${V.ink}" stroke-width="1.8"/>`+LN(`M${f1(x+w/2-rw*0.5)},${f1(cy)} h${f1(rw)} M${f1(x+w/2)},${f1(cy-rw*0.5)} v${f1(rw)}`,1.2));
      if(lit) c.glow.push({d:`M${f1(x+w/2-rw*0.45)},${f1(cy-rw*0.45)} h${f1(rw*0.9)} v${f1(rw*0.9)} h${f1(-rw*0.9)}Z`,x:x+w/2,y:cy,s:rw}); }
    else windowEl(c,x+w/2-rw*0.45,cy-rw*0.7,rw*0.9,rw*1.3,"arch",H3(id,77,2)<light,77); };
  if(roofT==="gable"){ const ax=x+w/2, ay=top-rh; gableWall(poly([[x,top],[ax,ay],[x+w,top]]));
    const band=poly([[x-14,top+6],[ax,ay-16],[x+w+14,top+6],[x+w+2,top+6],[ax,ay-2],[x-2,top+6]]); P.push(PA(band,roofC)+PA(band,`url(#${roofPat})`)); I.push(`<path d="${band}" fill="none" stroke="${V.ink}" stroke-width="2.2"/>`);
    if(o.snow) P.push(LN(line([[x-14,top+3],[ax,ay-19],[x+w+14,top+3]]),9,1,V.snow)); roofTop=ay-16; atticWin(top-rh*0.38);
    P.push(PA(poly([[x,top],[ax,ay],[x+w,top]]),"url(#gEave)","opacity=\"0.35\"")); }
  if(roofT==="stepped"){ const n=4, sw=w/(2*n+1); const pts=[[x,top]]; for(let i=0;i<n;i++){ const yy=top-rh*(i+1)/(n+0.6); pts.push([x+sw*i,yy],[x+sw*(i+1),yy]); }
    const topY=top-rh; pts.push([x+sw*n,topY],[x+w-sw*n,topY]); for(let i=n-1;i>=0;i--){ const yy=top-rh*(i+1)/(n+0.6); pts.push([x+w-sw*(i+1),yy],[x+w-sw*i,yy]); } pts.push([x+w,top]);
    gableWall(poly(pts)); for(let i=0;i<pts.length-1;i++) if(Math.abs(pts[i][1]-pts[i+1][1])<0.1){ const a=pts[i],b=pts[i+1]; P.push(R(Math.min(a[0],b[0])-3,a[1]-6,Math.abs(b[0]-a[0])+6,7,V.stoneL)); I.push(`<rect x="${f1(Math.min(a[0],b[0])-3)}" y="${f1(a[1]-6)}" width="${f1(Math.abs(b[0]-a[0])+6)}" height="7" fill="none" stroke="${V.ink}" stroke-width="1.4"/>`); if(o.snow) P.push(R(Math.min(a[0],b[0])-4,a[1]-10,Math.abs(b[0]-a[0])+8,5,V.snow)); }
    roofTop=topY-10; atticWin(top-rh*0.42); }
  if(roofT==="bell"){ const d=`M${f1(x)},${f1(top)} C${f1(x)},${f1(top-rh*0.3)} ${f1(x+w*0.26)},${f1(top-rh*0.3)} ${f1(x+w*0.28)},${f1(top-rh*0.62)} L${f1(x+w*0.28)},${f1(top-rh*0.92)} Q${f1(x+w/2)},${f1(top-rh*1.18)} ${f1(x+w*0.72)},${f1(top-rh*0.92)} L${f1(x+w*0.72)},${f1(top-rh*0.62)} C${f1(x+w*0.74)},${f1(top-rh*0.3)} ${f1(x+w)},${f1(top-rh*0.3)} ${f1(x+w)},${f1(top)}Z`;
    gableWall(d); I.push(LN(d.replace(/Z$/,""),5,0.35)); for(const sx of [x+w*0.28,x+w*0.72]){ P.push(`<circle cx="${f1(sx)}" cy="${f1(top-rh*0.62)}" r="5" fill="${V.stoneL}"/>`); I.push(`<circle cx="${f1(sx)}" cy="${f1(top-rh*0.62)}" r="5" fill="none" stroke="${V.ink}" stroke-width="1.4"/>`); }
    P.push(`<circle cx="${f1(x+w/2)}" cy="${f1(top-rh*1.08)}" r="5" fill="${V.stoneL}"/>`); if(o.snow) P.push(LN(`M${f1(x+w*0.3)},${f1(top-rh*0.95)} Q${f1(x+w/2)},${f1(top-rh*1.2)} ${f1(x+w*0.7)},${f1(top-rh*0.95)}`,7,1,V.snow));
    roofTop=top-rh*1.12; atticWin(top-rh*0.6); }
  // chimneys
  const nch=1+(r()<0.45?1:0); for(let k=0;k<nch;k++){ const cxp=x+w*(k?0.72:0.22+r()*0.1), cw=Math.max(16,w*0.1), base=roofT==="gable"?top-rh*(1-Math.abs(cxp-x-w/2)/(w/2))+6:roofT==="hip"||roofT==="mansard"?top-rh*0.5:roofTop+14, ch=26+r()*22, cy0=Math.min(base,roofTop+8)-ch;
    const cd=poly([[cxp,base],[cxp,cy0],[cxp+cw,cy0],[cxp+cw,base]]); P.push(PA(cd,"#7d4a33")+PA(cd,"url(#p-brick)")); I.push(`<path d="${cd}" fill="none" stroke="${V.ink}" stroke-width="2"/>`);
    P.push(R(cxp-3,cy0-6,cw+6,7,V.stoneL)); I.push(`<rect x="${f1(cxp-3)}" y="${f1(cy0-6)}" width="${f1(cw+6)}" height="7" fill="none" stroke="${V.ink}" stroke-width="1.6"/>`);
    const np=1+Math.floor(r()*2.6); for(let p=0;p<np;p++){ const px=cxp+cw*(p+0.5)/np; const pd=poly([[px-4,cy0-6],[px-3,cy0-17],[px+3,cy0-17],[px+4,cy0-6]]); P.push(PA(pd,V.terracotta)); I.push(`<path d="${pd}" fill="none" stroke="${V.ink}" stroke-width="1.3"/>`); if(o.smoke&&p===0) o.smoke.push([px,cy0-18,id]); }
    if(o.snow) P.push(R(cxp-4,cy0-10,cw+8,5,V.snow)); }
  // wall body
  P.push(PA(wallD,wall)); if(mat==="brick") P.push(PA(wallD,"url(#p-brick)")); if(mat==="stone") P.push(PA(wallD,"url(#p-stone)"));
  if(mat==="plaster"){ for(let k=0;k<1+Math.floor(r()*2);k++){ const d=blob(x+20+r()*(w-40),top+40+r()*(h-110),14+r()*16,9+r()*10,r); P.push(PA(d,shade(wall,0.8))+PA(d,"url(#p-brick)")); }
    for(let k=0;k<5;k++){ const d=blob(x+r()*w,top+r()*h,20+r()*40,14+r()*30,r); P.push(PA(d,shade(wall,r()<0.5?0.93:1.06),"opacity=\"0.55\"")); } }
  if(mat!=="brick"){ for(let yy=y-14;yy>y-gH+10;yy-=22) {} } // ground floor rustication handled by plinth
  if(timber){ const tc="#4a3324"; for(let f=1;f<floors;f++){ const yb=y-gH-(f-1)*uH, yt=yb-uH; P.push(R(x,yt-3,w,7,tc)); for(let k=0;k<=cols;k++){ const px=x+4+k*(w-14)/cols; P.push(R(px,yt,7,uH,tc)); if(k<cols&&H3(id,f,k)<0.5) P.push(LN(`M${f1(px+5)},${f1(yb-4)} L${f1(px+(w-14)/cols*0.3)},${f1(yt+uH*0.45)}`,6,1,tc)); } } }
  // plinth + string courses + cornice
  P.push(R(x,y-16,w,16,V.stoneD)+R(x,y-16,w,16,"url(#p-stone)")); I.push(LN(`M${f1(x)},${f1(y-16)} h${f1(w)}`,1.8));
  for(let f=1;f<floors;f++){ const yy=y-gH-(f-1)*uH; P.push(R(x-3,yy-5,w+6,7,shade(wall,1.16))); I.push(`<rect x="${f1(x-3)}" y="${f1(yy-5)}" width="${f1(w+6)}" height="7" fill="none" stroke="${V.ink}" stroke-width="1.3" opacity="0.8"/>`); }
  P.push(R(x-7,top-11,w+14,13,shade(wall,1.22))); I.push(`<rect x="${f1(x-7)}" y="${f1(top-11)}" width="${f1(w+14)}" height="13" fill="none" stroke="${V.ink}" stroke-width="1.8"/>`);
  for(let dx=x-4;dx<x+w+4;dx+=9) P.push(R(dx,top+2,5,5,shade(wall,0.7)));
  if(o.snow) P.push(R(x-8,top-15,w+16,5,V.snow));
  // upper windows
  const m=w*0.11, sp=(w-2*m)/cols;
  for(let f=1;f<floors;f++){ const yb=y-gH-(f-1)*uH, wh=uH*0.56, ww=Math.min(sp*0.52,46), wy=yb-uH*0.8;
    for(let k=0;k<cols;k++){ const wx=x+m+sp*(k+0.5)-ww/2; windowEl(c,wx,wy,ww,wh,wst,H3(id,f,k)<light,f*10+k); }
    if(f===1&&balc){ const bx=x+m*0.6, bw=w-m*1.2, by=wy+wh+4; P.push(R(bx,by,bw,6,V.stoneL)); I.push(`<rect x="${f1(bx)}" y="${f1(by)}" width="${f1(bw)}" height="6" fill="none" stroke="${V.ink}" stroke-width="1.6"/>`);
      let bl=LN(`M${f1(bx)},${f1(by-26)} h${f1(bw)} M${f1(bx)},${f1(by-4)} h${f1(bw)}`,2.2); for(let px=bx+3;px<bx+bw;px+=5) bl+=LN(`M${f1(px)},${f1(by-26)} l0,22`,1.1);
      for(let px=bx+12;px<bx+bw-8;px+=24) bl+=`<circle cx="${f1(px)}" cy="${f1(by-15)}" r="5" fill="none" stroke="${V.iron}" stroke-width="1.4"/>`; POST.push(INK(bl)); if(o.snow) POST.push(R(bx-2,by-30,bw+4,4,V.snow)); } }
  // ground floor
  if(shop){ c.lit=H3(id,0,0)<light*0.9; shopfront(c,x,y-16,w,gH-6); c.lit=false; }
  else { const dw=Math.max(32,w*0.2), dk=Math.floor(r()*cols), dx=x+m+sp*(dk+0.5)-dw/2; doorEl(c,dx,y-16,dw,gH*0.66,r()<0.6,pick(r,["#3f5a4f","#6b3a2e","#384a5c","#5a4a2e","#2f3a33","#7a5a3a"]));
    for(let k=0;k<cols;k++){ if(k===dk) continue; const ww=Math.min(sp*0.52,46), wh=gH*0.5; windowEl(c,x+m+sp*(k+0.5)-ww/2,y-16-gH*0.68,ww,wh,wst,H3(id,0,k)<light,k); } }
  // drainpipe
  const dpx=r()<0.5?x+5:x+w-9; P.push(R(dpx-2,top+2,8,10,"#3a3530")+R(dpx,top+10,4,h-26,"#3a3530")); for(let yy=top+40;yy<y-30;yy+=60) I.push(LN(`M${f1(dpx-2)},${f1(yy)} h8`,2));
  // shading overlays
  OV.push(PA(wallD,"url(#gSide)")+R(x,top,w,40,"url(#gEave)","opacity=\"0.7\"")+R(x,y-60,w,60,"url(#gAO)"));
  for(let k=0;k<4;k++){ const sx=x+r()*w; OV.push(R(sx,top+12,5+r()*10,40+r()*70,"url(#gStreak)","opacity=\"0.35\"")); }
  I.push(`<path d="${wallD}" fill="none" stroke="${V.ink}" stroke-width="2.6"/>`);
  // ivy
  if(ivy){ const side=r()<0.5, ix=side?x:x+w*0.62, iw=w*0.38, ih=h*(0.45+r()*0.45); let iv="";
    for(let k=0;k<5;k++) iv+=LN(`M${f1(ix+r()*iw)},${f1(y)} q${f1(-20+r()*40)},${f1(-ih*0.4)} ${f1(-10+r()*20)},${f1(-ih*(0.6+r()*0.4))}`,2,0.8,"#4a3a24");
    for(let k=0;k<260;k++){ const t=Math.pow(r(),0.7), lx=ix+r()*iw*(1-t*0.5)+iw*0.25*t*(side?0:1), ly=y-t*ih; iv+=`<ellipse cx="${f1(lx)}" cy="${f1(ly)}" rx="${f1(3.5+r()*3)}" ry="${f1(2.6+r()*2)}" transform="rotate(${f1(r()*180)} ${f1(lx)} ${f1(ly)})" fill="${pick(r,[V.leaf,V.leafD,V.leafL,V.leaf])}"/>`; }
    if(o.snow) for(let k=0;k<40;k++){ const t=r(), lx=ix+r()*iw, ly=y-t*ih; iv+=`<ellipse cx="${f1(lx)}" cy="${f1(ly)}" rx="4" ry="2" fill="${V.snow}" opacity="0.8"/>`; }
    POST.push(PAINT(iv)); }
  return {svg:`<g>${PAINT(P.join(""))}${OV.join("")}${INK(I.join(""))}${POST.join("")}</g>`, roofTop};
}

// ---------- props ----------
function tree(x,y,s,id,o={}){ const r=mk(id*331+7); let P="",I="";
  const tr=`M${f1(x-7*s)},${f1(y)} Q${f1(x-4*s)},${f1(y-60*s)} ${f1(x-2*s)},${f1(y-120*s)} L${f1(x+5*s)},${f1(y-120*s)} Q${f1(x+5*s)},${f1(y-60*s)} ${f1(x+9*s)},${f1(y)}Z`;
  P+=PA(tr,"#4a3626"); I+=`<path d="${tr}" fill="none" stroke="${V.ink}" stroke-width="2"/>`;
  for(let k=0;k<4;k++){ const a=-0.6-r()*1.9; I+=LN(`M${f1(x)},${f1(y-(70+r()*40)*s)} l${f1(Math.cos(a)*50*s)},${f1(Math.sin(a)*45*s)}`,3*s,0.9,"#3a2a1c"); }
  const cl=[]; for(let k=0;k<9;k++) cl.push([x+(r()-0.5)*120*s, y-(120+r()*110)*s, (34+r()*26)*s]);
  cl.sort((a,b)=>a[1]-b[1]);
  const pal=o.autumn?["#7a5a2a","#9a6a32","#b88a4a"]:[V.leafD,V.leaf,V.leafL];
  for(const [cx,cy,cr] of cl) P+=PA(blob(cx+cr*0.12,cy+cr*0.12,cr,cr*0.9,r),pal[0]);
  for(const [cx,cy,cr] of cl) P+=PA(blob(cx-cr*0.05,cy-cr*0.08,cr*0.82,cr*0.72,r),pal[1]);
  for(const [cx,cy,cr] of cl) P+=PA(blob(cx-cr*0.25,cy-cr*0.3,cr*0.45,cr*0.36,r),pal[2],"opacity=\"0.85\"");
  for(let k=0;k<40;k++){ const c=pick(r,cl); const lx=c[0]+(r()-0.5)*c[2]*1.4, ly=c[1]+(r()-0.5)*c[2]*1.2; I+=LN(`M${f1(lx)},${f1(ly)} q3,-4 7,-2`,1.2,0.45); }
  if(o.snow) for(const [cx,cy,cr] of cl) P+=PA(`M${f1(cx-cr*0.7)},${f1(cy-cr*0.35)} Q${f1(cx)},${f1(cy-cr*1.05)} ${f1(cx+cr*0.7)},${f1(cy-cr*0.35)} Q${f1(cx)},${f1(cy-cr*0.5)} ${f1(cx-cr*0.7)},${f1(cy-cr*0.35)}Z`,V.snow,"opacity=\"0.92\"");
  return PAINT(P)+INK(I); }
function lamp(x,y,s,lit,glow){ let P="",I=""; const h=150*s;
  P+=PA(poly([[x-12*s,y],[x-8*s,y-22*s],[x+8*s,y-22*s],[x+12*s,y]]),V.iron)+PA(poly([[x-4*s,y-22*s],[x-2.5*s,y-h],[x+2.5*s,y-h],[x+4*s,y-22*s]]),V.iron);
  for(const yy of [y-24*s,y-60*s,y-h+6*s]) P+=R(x-6*s,yy,12*s,4*s,V.iron);
  P+=PA(`M${f1(x)},${f1(y-h+10*s)} q${f1(-14*s)},${f1(-4*s)} ${f1(-12*s)},${f1(-16*s)} M${f1(x)},${f1(y-h+10*s)} q${f1(14*s)},${f1(-4*s)} ${f1(12*s)},${f1(-16*s)}`,"none",`stroke="${V.iron}" stroke-width="${f1(2*s)}"`);
  const ly=y-h-6*s, lw=13*s, lh=26*s; const lg=poly([[x-lw,ly-lh],[x+lw,ly-lh],[x+lw*0.7,ly],[x-lw*0.7,ly]]);
  P+=PA(lg,lit?"url(#gLit)":"#c9c2a6")+PA(poly([[x-lw-4*s,ly-lh],[x,ly-lh-14*s],[x+lw+4*s,ly-lh]]),V.iron)+`<circle cx="${f1(x)}" cy="${f1(ly-lh-17*s)}" r="${f1(3*s)}" fill="${V.iron}"/>`+R(x-lw*0.75,ly,lw*1.5,4*s,V.iron);
  I+=`<path d="${lg}" fill="none" stroke="${V.ink}" stroke-width="${f1(1.8*s)}"/>`+LN(`M${f1(x)},${f1(ly-lh)} l0,${f1(lh)}`,1.2*s,0.8);
  if(lit&&glow) glow.push({lamp:true,x,y:ly-lh/2,s:lw*2});
  return PAINT(P,"wcs")+INK(I); }
function clockTower(x,y,s,o={}){ let P="",I=""; const w=110*s, H=390*s, top=y-H, cx=x;
  const shaft=poly([[cx-w/2,y],[cx-w/2+4*s,top],[cx+w/2-4*s,top],[cx+w/2,y]]); P+=PA(shaft,"#a69a80")+PA(shaft,"url(#p-stone)"); I+=`<path d="${shaft}" fill="none" stroke="${V.ink}" stroke-width="2.6"/>`;
  for(let yy=y-14*s,k=0;yy>top;yy-=22*s,k++){ const qw=(k%2?16:24)*s; P+=R(cx-w/2+3*s,yy-20*s,qw,20*s,V.stoneL)+R(cx+w/2-3*s-qw,yy-20*s,qw,20*s,V.stoneL); I+=`<rect x="${f1(cx-w/2+3*s)}" y="${f1(yy-20*s)}" width="${f1(qw)}" height="${f1(20*s)}" fill="none" stroke="${V.ink}" stroke-width="1" opacity="0.6"/><rect x="${f1(cx+w/2-3*s-qw)}" y="${f1(yy-20*s)}" width="${f1(qw)}" height="${f1(20*s)}" fill="none" stroke="${V.ink}" stroke-width="1" opacity="0.6"/>`; }
  for(const yy of [y-120*s,y-210*s]){ const d=winPath(cx-9*s,yy-46*s,18*s,46*s,"arch"); P+=PA(d,"url(#gGlass)"); I+=`<path d="${d}" fill="none" stroke="${V.ink}" stroke-width="1.8"/>`; }
  P+=PA(`M${f1(cx-16*s)},${f1(y)} L${f1(cx-16*s)},${f1(y-40*s)} A${f1(16*s)},${f1(16*s)} 0 0 1 ${f1(cx+16*s)},${f1(y-40*s)} L${f1(cx+16*s)},${f1(y)}Z`,"#4a3324");
  // clock stage
  const cs=top+10*s; P+=R(cx-w/2-8*s,cs-110*s,w+16*s,110*s,"#b0a387")+R(cx-w/2-8*s,cs-110*s,w+16*s,110*s,"url(#p-stone)"); I+=`<rect x="${f1(cx-w/2-8*s)}" y="${f1(cs-110*s)}" width="${f1(w+16*s)}" height="${f1(110*s)}" fill="none" stroke="${V.ink}" stroke-width="2.4"/>`;
  P+=R(cx-w/2-14*s,cs-4*s,w+28*s,10*s,V.stoneL)+R(cx-w/2-14*s,cs-118*s,w+28*s,10*s,V.stoneL);
  const ccy=cs-56*s, cr=38*s; P+=`<circle cx="${f1(cx)}" cy="${f1(ccy)}" r="${f1(cr+6*s)}" fill="#8a7a5a"/><circle cx="${f1(cx)}" cy="${f1(ccy)}" r="${f1(cr)}" fill="${o.lit?"#fbe6b2":"#e9dfc6"}"/>`;
  I+=`<circle cx="${f1(cx)}" cy="${f1(ccy)}" r="${f1(cr)}" fill="none" stroke="${V.ink}" stroke-width="2.4"/><circle cx="${f1(cx)}" cy="${f1(ccy)}" r="${f1(cr+6*s)}" fill="none" stroke="#b08a48" stroke-width="${f1(2.4*s)}"/>`;
  for(let k=0;k<12;k++){ const a=k/12*6.283; I+=LN(`M${f1(cx+Math.cos(a)*cr*0.8)},${f1(ccy+Math.sin(a)*cr*0.8)} L${f1(cx+Math.cos(a)*cr*0.93)},${f1(ccy+Math.sin(a)*cr*0.93)}`,k%3?1.4:3); }
  I+=LN(`M${f1(cx)},${f1(ccy)} l${f1(-14*s)},${f1(-18*s)} M${f1(cx)},${f1(ccy)} l${f1(24*s)},${f1(6*s)}`,3*s)+`<circle cx="${f1(cx)}" cy="${f1(ccy)}" r="${f1(3*s)}" fill="${V.gold}"/>`;
  if(o.lit&&o.glow) o.glow.push({lamp:true,x:cx,y:ccy,s:cr*2.2});
  // belfry
  const bt=cs-118*s, bh=96*s; const bf=poly([[cx-w/2,bt],[cx-w/2,bt-bh],[cx+w/2,bt-bh],[cx+w/2,bt]]); P+=PA(bf,"#a69a80")+PA(bf,"url(#p-stone)"); I+=`<path d="${bf}" fill="none" stroke="${V.ink}" stroke-width="2.4"/>`;
  for(const ox of [-w*0.22,w*0.22]){ const d=winPath(cx+ox-12*s,bt-bh+16*s,24*s,64*s,"arch"); P+=PA(d,"#2c2620"); I+=`<path d="${d}" fill="none" stroke="${V.ink}" stroke-width="2"/>`; for(let k=1;k<7;k++) I+=LN(`M${f1(cx+ox-12*s)},${f1(bt-bh+20*s+k*8*s)} l${f1(24*s)},${f1(-4*s)}`,1.6,0.8,"#6a5a44"); }
  P+=R(cx-w/2-10*s,bt-bh-10*s,w+20*s,12*s,V.stoneL); for(let bx=cx-w/2-6*s;bx<cx+w/2+6*s;bx+=9*s) P+=R(bx,bt-bh-24*s,4*s,14*s,V.stoneL); I+=LN(`M${f1(cx-w/2-10*s)},${f1(bt-bh-24*s)} h${f1(w+20*s)}`,2);
  // spire
  const st=bt-bh-24*s, sh=210*s; const sp=poly([[cx-w/2+2*s,st],[cx,st-sh],[cx+w/2-2*s,st]]); P+=PA(sp,"#565b5e")+PA(sp,"url(#p-slate)")+PA(poly([[cx,st],[cx,st-sh],[cx+w/2-2*s,st]]),"#1c140c","opacity=\"0.25\""); I+=`<path d="${sp}" fill="none" stroke="${V.ink}" stroke-width="2.4"/>`;
  for(const [lx,ly] of [[cx-14*s,st-60*s],[cx+10*s,st-60*s]]){ const d=poly([[lx-6*s,ly+16*s],[lx-6*s,ly],[lx,ly-8*s],[lx+6*s,ly],[lx+6*s,ly+16*s]]); P+=PA(d,"#a69a80"); I+=`<path d="${d}" fill="none" stroke="${V.ink}" stroke-width="1.4"/>`; }
  if(o.snow) P+=PA(poly([[cx-w/2+8*s,st-6*s],[cx,st-sh+6*s],[cx-8*s,st-sh*0.6],[cx-w/2+14*s,st-22*s]]),V.snow,"opacity=\"0.8\"");
  I+=LN(`M${f1(cx)},${f1(st-sh)} l0,${f1(-34*s)} M${f1(cx-12*s)},${f1(st-sh-24*s)} l${f1(24*s)},0`,2.4)+PA(poly([[cx,st-sh-32*s],[cx+16*s,st-sh-28*s],[cx,st-sh-24*s]]),V.gold)+`<circle cx="${f1(cx)}" cy="${f1(st-sh)}" r="${f1(4*s)}" fill="${V.gold}"/>`;
  P+=PA(shaft,"url(#gSide)");
  return PAINT(P)+INK(I); }
function cloudShape(x,y,w,col,op,r){ let s=""; for(let k=0;k<7;k++) s+=`<ellipse cx="${f1(x+(r()-0.5)*w)}" cy="${f1(y+(r()-0.5)*w*0.12)}" rx="${f1(w*(0.18+r()*0.18))}" ry="${f1(w*(0.07+r()*0.06))}" fill="${col}"/>`;
  return `<g filter="url(#cloud)" opacity="${op}">${s}</g>`; }
function glowPass(glow,k,reflectY,mask){ if(!glow.length||k<=0) return ""; let a="",b="",c="";
  for(const g of glow){ if(g.lamp){ c+=`<circle cx="${f1(g.x)}" cy="${f1(g.y)}" r="${f1(g.s*2.6)}" fill="url(#gGlow)"/>`; continue; }
    a+=`<path d="${g.d}" fill="#ffd690"/>`; b+=`<circle cx="${f1(g.x)}" cy="${f1(g.y)}" r="${f1(g.s*0.6)}" fill="#ffc874"/>`; }
  let ref=""; if(reflectY) for(const g of glow){ if(g.y>reflectY) continue; const ry=2*reflectY-g.y; if(ry<reflectY+8) continue; const n=g.lamp?7:4;
    for(let i=0;i<n;i++){ const yy=ry-10+i*(g.lamp?11:9), ww=(g.lamp?16:9)*(1-i/n*0.5)+H3(g.x,i,1)*6; ref+=`<ellipse cx="${f1(g.x+(H3(g.x,i,2)-0.5)*6)}" cy="${f1(yy)}" rx="${f1(ww)}" ry="1.8" fill="#ffd27a" opacity="${f1((g.lamp?0.6:0.35)*(1-i/n))}"/>`; } }
  const m=mask?` mask="url(#${mask})"`:"";
  return `<g${m}><g opacity="${0.45*k}" style="mix-blend-mode:screen">${a}</g><g opacity="${0.26*k}" filter="url(#b14)" style="mix-blend-mode:screen">${b}</g></g><g opacity="${k}" style="mix-blend-mode:screen">${c}</g>`+(ref?`<g filter="url(#b2)" opacity="${k}" style="mix-blend-mode:screen">${ref}</g>`:""); }
function finish(W0,H0,vig=0.8){ return `<rect width="${W0}" height="${H0}" filter="url(#blot)" opacity="0.5" style="mix-blend-mode:multiply"/><rect width="${W0}" height="${H0}" filter="url(#paper2)" opacity="0.55" style="mix-blend-mode:multiply"/><rect width="${W0}" height="${H0}" fill="url(#gVig)" opacity="${vig}"/>`; }
