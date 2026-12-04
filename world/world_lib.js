// HELION world - shared environment drawing kit. Uses the same ink / paint filters as the character kit (helion_lib.js DEFS()).
const W={ink:"#2a1c10",paper:"#e9dcc0",paperD:"#cdbb94",gold:"#d4a85a",goldL:"#f0d39a",umber:"#4a3420",tobacco:"#6f5631",olive:"#6b6a45",oliveD:"#44432b",
  charcoal:"#2e2b25",slate:"#5a5f63",brick:"#7a4a32",roof:"#4b3a32",water:"#5d7378",waterL:"#8ea3a0",stone:"#8f8573",lampGlow:"#ffcf7a"};
let wseed=11; const wr=()=>{wseed=(wseed*16807)%2147483647;return wseed/2147483647};
const WP=(d,fill,sw=3,extra="")=>`<path d="${d}" fill="${fill}" stroke="${W.ink}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const WL=(d,sw=1.6,col=W.ink,op=0.85)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" opacity="${op}"/>`;
// a townhouse facade (anchor bottom-left), deterministic by id
function townhouse(x,y,w,h,id,light){ wseed=id*97+13; let o=""; const roofH=h*0.28, col=[W.brick,"#8a6a4a","#6f5a48","#7d5e3e"][id%4];
  o+=WP(`M${x},${y} L${x},${y-h} L${x+w},${y-h} L${x+w},${y}Z`,col,2.6,'filter="url(#wtex)"');
  o+=WP(`M${x-6},${y-h} L${x+w/2},${y-h-roofH} L${x+w+6},${y-h}Z`,W.roof,2.6);
  if(id%3===0) o+=WP(`M${x+w*0.68},${y-h-roofH*0.55} l0,-${roofH*0.6} l${w*0.12},0 l0,${roofH*0.35}Z`,W.umber,2); // chimney
  const rows=Math.max(2,Math.floor(h/46)), cols=Math.max(1,Math.floor(w/38));
  for(let r=0;r<rows;r++) for(let c=0;c<cols;c++){ const wx=x+8+c*(w-16)/cols, wy=y-h+14+r*(h-30)/rows, ww=(w-16)/cols-10, wh=(h-30)/rows-16;
    const lit=light>0 && wr()<0.55; o+=`<rect x="${wx+2}" y="${wy}" width="${ww}" height="${wh}" fill="${lit?W.lampGlow:"#2e3438"}" stroke="${W.ink}" stroke-width="1.8" opacity="${lit?0.55+0.45*light:1}"/>`+WL(`M${wx+2+ww/2},${wy} l0,${wh}`,1.2); }
  return o; }
function clocktower(x,y,s){ let o=WP(`M${x-24*s},${y} L${x-20*s},${y-260*s} L${x+20*s},${y-260*s} L${x+24*s},${y}Z`,W.stone,2.8,'filter="url(#wtex)"');
  o+=WP(`M${x-28*s},${y-260*s} L${x},${y-330*s} L${x+28*s},${y-260*s}Z`,W.roof,2.6)+`<circle cx="${x}" cy="${y-220*s}" r="${15*s}" fill="${W.paper}" stroke="${W.ink}" stroke-width="2.4"/>`+WL(`M${x},${y-220*s} l0,-${10*s} M${x},${y-220*s} l${7*s},${3*s}`,2);
  return o; }
// Lanternfall skyline vignette (CITY-001, view CAM-A "river embankment, looking north"). tod = time-of-day / weather preset.
const TOD={
  morning:{sky:["#c9d4cf","#e8dcc0"],sun:"#fff2d0",sunY:330,light:0,fog:0.15,water:"#8ea3a0",tint:"#f3e6c8",tintA:0.08},
  golden:{sky:["#d79a5a","#f2cf8e"],sun:"#ffd889",sunY:300,light:0.25,fog:0.05,water:"#b98e5c",tint:"#ffb35a",tintA:0.12},
  night:{sky:["#141a22","#2c3138"],sun:"#e9e3cf",sunY:120,light:1,fog:0.05,water:"#2b3338",tint:"#1a2230",tintA:0.25,moon:true},
  fog:{sky:["#a9a89c","#c6c2b2"],sun:"#e6e0cc",sunY:260,light:0.35,fog:0.55,water:"#8f948c",tint:"#c9c4b3",tintA:0.15},
  rain:{sky:["#4f565a","#6f7270"],sun:"#9aa0a0",sunY:240,light:0.6,fog:0.25,water:"#4a5458",tint:"#38414a",tintA:0.18,rain:true},
  snow:{sky:["#a8b0b4","#d6d8d4"],sun:"#f4f4ee",sunY:250,light:0.4,fog:0.2,water:"#7d8a8c",tint:"#dfe4e8",tintA:0.12,snow:true},
};
function skyline(W0,H0,tod){ const t=TOD[tod]; let o="";
  o+=`<defs><linearGradient id="sky${tod}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${t.sky[0]}"/><stop offset="100%" stop-color="${t.sky[1]}"/></linearGradient></defs>`;
  o+=`<rect width="${W0}" height="${H0}" fill="url(#sky${tod})"/>`;
  o+= t.moon? `<circle cx="${W0*0.78}" cy="${t.sunY}" r="34" fill="${t.sun}"/><circle cx="${W0*0.78}" cy="${t.sunY}" r="90" fill="${t.sun}" opacity="0.12" filter="url(#wsoft)"/>`
            : `<circle cx="${W0*0.22}" cy="${t.sunY}" r="60" fill="${t.sun}" opacity="0.85" filter="url(#wsoft)"/>`;
  // far hills (Greyspine range) + distant roofs
  o+=WP(`M0,${H0*0.55} Q${W0*0.2},${H0*0.38} ${W0*0.42},${H0*0.5} T${W0*0.8},${H0*0.44} T${W0},${H0*0.5} L${W0},${H0} L0,${H0}Z`,W.oliveD,2,'opacity="0.55"');
  // city: rows of townhouses on the north bank + clock tower landmark
  const base=H0*0.7; let x=-20, id=1;
  while(x<W0){ const w=70+((id*37)%50), h=120+((id*53)%120); o+=townhouse(x,base,w,h,id,t.light); x+=w+6; id++;
    if(id===9) { o+=clocktower(x+30,base,1.25); x+=70; } }
  // embankment wall + lamps
  o+=WP(`M0,${base} L${W0},${base} L${W0},${base+24} L0,${base+24}Z`,W.stone,2.4,'filter="url(#wtex)"');
  for(let lx=60;lx<W0;lx+=220){ o+=WL(`M${lx},${base} l0,-70`,4,W.ink,1)+`<rect x="${lx-9}" y="${base-90}" width="18" height="22" rx="3" fill="${t.light>0.2?W.lampGlow:"#c9b68a"}" stroke="${W.ink}" stroke-width="2"/>`;
    if(t.light>0.2) o+=`<circle cx="${lx}" cy="${base-80}" r="${40+40*t.light}" fill="${W.lampGlow}" opacity="${0.18*t.light}" filter="url(#wsoft)"/>`; }
  // river Vell with reflections
  o+=`<rect x="0" y="${base+24}" width="${W0}" height="${H0-base}" fill="${t.water}"/>`;
  for(let i=0;i<26;i++){ const ry=base+40+wr()*(H0-base-50), rx=wr()*W0; o+=WL(`M${rx},${ry} l${30+wr()*60},0`,2,t.light>0.5?W.lampGlow:"#e8e0cc",0.35); }
  // atmosphere layers
  if(t.fog) o+=`<rect width="${W0}" height="${H0}" fill="#e6e1d2" opacity="${t.fog}"/>`;
  o+=`<rect width="${W0}" height="${H0}" fill="${t.tint}" opacity="${t.tintA}" style="mix-blend-mode:multiply"/>`;
  if(t.rain) for(let i=0;i<160;i++){ const rx=wr()*W0, ry=wr()*H0; o+=WL(`M${rx},${ry} l-6,22`,1.3,"#cfd6d8",0.5); }
  if(t.snow) for(let i=0;i<140;i++) o+=`<circle cx="${wr()*W0}" cy="${wr()*H0}" r="${1.5+wr()*2.5}" fill="#fff" opacity="0.8"/>`;
  return o; }
function WDEFS(){ return `<filter id="wsoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
 <filter id="wtex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="4" result="n"/>
   <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.14  0 0 0 0 0.08  0 0 0 0.6 -0.25" result="nc"/><feComposite in="nc" in2="SourceAlpha" operator="in" result="ni"/><feBlend in="SourceGraphic" in2="ni" mode="multiply"/></filter>`; }
