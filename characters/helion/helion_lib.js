
// HELION four-view turnaround, hand-built SVG matched to HELION_Original_Reference.webp.
// Palette sampled from the reference: hair #a58157, coat ~#4a3a1c..#2c1f0c, sweater tan, skin #d5b08a, bg charcoal-olive #454541.
const C={ink:"#2a1c10",hair:"#cfa76a",hairL:"#ecd09a",hairD:"#8f6a3a",skin:"#ecc9a3",skinD:"#c99b72",coat:"#6f5631",coatL:"#8f7548",coatD:"#43321a",
 sweat:"#a7835c",sweatD:"#755838",neck:"#b08f66",trou:"#3a332c",trouL:"#8c8070",shoe:"#2a2019",belt:"#2c2017",gog:"#5c4630",lens:"#120d09",tie:"#15110e"};
let seed=7; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const P=(d,fill,sw=3.2,extra="")=>`<path d="${d}" fill="${fill}" stroke="${C.ink}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const L=(d,sw=1.6,col=C.ink,op=0.85)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" opacity="${op}"/>`;
const E=(cx,cy,rx,ry,fill,sw=3.2,extra="")=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${C.ink}" stroke-width="${sw}" ${extra}/>`;

// ---- hair: soft layered clumps that sweep from a crown, like the reference (no radial spikes) ----
// clump: base centre B, direction a (rad), length len, base width w, bend (+ curls clockwise), colour
function clump(bx,by,a,len,w,bend,col,sw=2.3){
  const dx=Math.cos(a),dy=Math.sin(a),px=-dy,py=dx;
  const l=[bx+px*w/2,by+py*w/2], r=[bx-px*w/2,by-py*w/2];
  const t=[bx+dx*len+px*bend*len*0.45, by+dy*len+py*bend*len*0.45];
  const c1=[bx+dx*len*0.55+px*(w*0.55+bend*len*0.42), by+dy*len*0.55+py*(w*0.55+bend*len*0.42)];
  const c2=[bx+dx*len*0.62+px*(-w*0.15+bend*len*0.3), by+dy*len*0.62+py*(-w*0.15+bend*len*0.3)];
  const tw=w*0.13, tl=[t[0]+px*tw-dx*tw,t[1]+py*tw-dy*tw], tr=[t[0]-px*tw-dx*tw,t[1]-py*tw-dy*tw], tt=[t[0]+dx*tw*0.9,t[1]+dy*tw*0.9];
  let o=P(`M${l[0]},${l[1]} Q${c1[0]},${c1[1]} ${tl[0]},${tl[1]} Q${tt[0]},${tt[1]} ${tr[0]},${tr[1]} Q${c2[0]},${c2[1]} ${r[0]},${r[1]}Z`,col,sw);
  // two strand lines following the clump + a soft light streak
  for(const k of [-0.18,0.16]) o+=L(`M${bx+px*w*k},${by+py*w*k} Q${bx+dx*len*0.5+px*(w*k+bend*len*0.3)},${by+dy*len*0.5+py*(w*k+bend*len*0.3)} ${bx+dx*len*0.85+px*bend*len*0.4},${by+dy*len*0.85+py*bend*len*0.4}`,1.05,C.hairD,0.7);
  o+=L(`M${bx+px*w*0.28},${by+py*w*0.28} Q${bx+dx*len*0.4+px*(w*0.3+bend*len*0.25)},${by+dy*len*0.4+py*(w*0.3+bend*len*0.25)} ${bx+dx*len*0.62+px*(w*0.12+bend*len*0.32)},${by+dy*len*0.62+py*(w*0.12+bend*len*0.32)}`,2.4,"#f0d79c",0.42);
  return o; }
function hair(cx,cy,R,mode){
  let o=""; const side=mode==="side", back=mode==="back", tq=mode==="tq";
  // dark under-mass that gives the mop its volume
  o+=P(`M${cx-R*1.12},${cy+R*0.62} Q${cx-R*1.28},${cy-R*0.6} ${cx-R*0.5},${cy-R*1.05} Q${cx+R*0.1},${cy-R*1.25} ${cx+R*0.7},${cy-R*1.0} Q${cx+R*1.28},${cy-R*0.5} ${cx+R*1.12},${cy+R*0.62} Q${cx},${cy+R*0.2} ${cx-R*1.12},${cy+R*0.62}Z`,C.hairD,3);
  // mid-tone cap so no dark under-layer shows through between clumps
  o+= back ? P(`M${cx-R*1.06},${cy+R*0.95} Q${cx-R*1.2},${cy-R*0.7} ${cx},${cy-R*1.12} Q${cx+R*1.2},${cy-R*0.7} ${cx+R*1.06},${cy+R*0.95} Q${cx},${cy+R*1.15} ${cx-R*1.06},${cy+R*0.95}Z`,C.hair,2.8)
           : P(`M${cx-R*1.05},${cy+R*0.35} Q${cx-R*1.15},${cy-R*0.75} ${cx},${cy-R*1.1} Q${cx+R*1.15},${cy-R*0.75} ${cx+R*1.05},${cy+R*0.35} Q${cx},${cy-R*0.05} ${cx-R*1.05},${cy+R*0.35}Z`,C.hair,2.8);
  // ring of outer clumps: sides droop down/out, top ones stand up and curl
  const N=back?14:12;
  for(let i=0;i<N;i++){ const u=i/(N-1); const ang=-3.25+u*3.35; // around the head, left->right over the top
    const bx=cx+Math.cos(ang)*R*0.92, by=cy+Math.sin(ang)*R*0.92;
    const sideness=Math.cos(ang); // -1 left .. 1 right
    let dir= ang + sideness*0.3 + (side? 0.3:0);
    let len= R*(0.3+0.12*(1-Math.abs(sideness))+rnd()*0.12);
    const bend=(sideness<0?-1:1)*(0.5+rnd()*0.35);
    o+=clump(bx,by,dir,len,R*(0.5+rnd()*0.1),bend,i%3===0?C.hairL:C.hair);
  }
  // crown layers sweeping forward over the top (overlapping, lighter on top = rim light)
  // crown strands: start at the top of the skull and sweep DOWN/OUT toward the face and sides (layered look)
  const M=back?9:9;
  for(let i=0;i<M;i++){ const u=i/(M-1)-0.5; const bx=cx+u*R*0.9+(side?R*0.2:0), by=cy-R*(1.0-Math.abs(u)*0.25);
    const dir= side? Math.PI*0.78+u*0.6 : back? Math.PI/2+u*0.9 : (Math.PI/2+u*2.1+(tq?0.15:0));
    o+=clump(back?cx+u*R*1.5:bx,by,dir,R*(back?1.25:0.62+rnd()*0.18),R*(back?0.75:0.5),(u<0?1:-1)*(0.35+rnd()*0.25),i%2?C.hair:C.hairL,2.3);
  }
  // 2-3 longer signature locks sticking up
  const sig=side?[[0.15,-1.95,0.6]]:back?[[-0.15,-1.75,-0.6],[0.2,-1.4,0.6]]:[[-0.25,-1.85,-0.7],[0.2,-1.3,0.7],[0.45,-0.95,0.6]];
  sig.forEach(([u,d,bd])=>o+=clump(cx+u*R,cy-R*0.95,d,R*0.5,R*0.3,bd,C.hairL,2.4));
  if(!side) o+=`<path d="M${cx-R*0.75},${cy-R*0.45} Q${cx-R*0.1},${cy-R*0.85} ${cx+R*0.7},${cy-R*0.5}" stroke="#fff4d8" stroke-width="8" stroke-dasharray="18 12" fill="none" opacity="0.32" stroke-linecap="round"/>`;
  return o; }
function fringe(cx,top,w,mode){ let o=""; const n=6;
  // soft shadow the fringe casts on the forehead
  o+=`<ellipse cx="${cx}" cy="${top+48}" rx="${w*1.15}" ry="22" fill="#5a3a20" opacity="0.35" filter="url(#soft)"/>`;
  for(let i=0;i<n;i++){ const u=i/(n-1)-0.5, bx=cx+u*w*1.9+(mode==="tq"?-8:0), dir=Math.PI/2+u*0.5+(mode==="tq"?0.12:0)+(rnd()-0.5)*0.15;
    o+=clump(bx,top,dir,46+rnd()*22,34,(u<0?1:-1)*(0.25+rnd()*0.25)+(mode==="tq"?-0.2:0),i%2?C.hair:C.hairL,2.2); }
  return o; }
// ---- face ----
function goggles(cx,cy,sep,r,squeezeFar=1,look=0,earL=110,earR=110,ecx=cx,ex=EX.neutral){ let o="";
  o+=P(`M${cx-sep-r*squeezeFar+2},${cy-5} Q${ecx-earL+20},${cy-12} ${ecx-earL+4},${cy-10} L${ecx-earL+4},${cy+2} Q${ecx-earL+20},${cy+2} ${cx-sep-r*squeezeFar+2},${cy+5}Z`,C.gog,2.2)+P(`M${cx+sep+r-2},${cy-5} Q${ecx+earR-20},${cy-12} ${ecx+earR-4},${cy-10} L${ecx+earR-4},${cy+2} Q${ecx+earR-20},${cy+2} ${cx+sep+r-2},${cy+5}Z`,C.gog,2.2);
  for(const [x,sq] of [[cx-sep,squeezeFar],[cx+sep,1]]){
    o+=E(x,cy,r*sq,r,"url(#rimG)",3.4);
    o+=E(x,cy,(r-7)*sq,r-7,"#efe2cc",1.5);                       // eye white behind the glass
    const px=x+(look*6+(ex.pupil?ex.pupil[0]:0))*sq, py=cy+3+(ex.pupil?ex.pupil[1]:0), ps=ex.ps||1;
    if(ex.lid==="closed"||ex.lid==="smile"){ o+=`<path d="M${x-(r-12)*sq},${cy+2} Q${x},${cy+(ex.lid==="smile"?-14:12)} ${x+(r-12)*sq},${cy+2}" stroke="${C.ink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`; }
    else { o+=E(px,py,11*sq*ps,13*ps,"#3b2a1c",0)+E(px,py+1,5.5*sq*ps,7*ps,"#0c0805",0)+E(px-3*sq,py-4,2.2,2.2,"#fff",0);
      const lidY={calm:cy-(r-2),wide:cy-(r+4),half:cy-4,narrow:cy-12}[ex.lid||"calm"]; // upper lid
      if(ex.lid==="half"||ex.lid==="narrow") o+=`<path d="M${x-(r-7)*sq},${cy-2} Q${x},${lidY-14} ${x+(r-7)*sq},${cy-2} A${(r-7)*sq},${r-7} 0 0 0 ${x-(r-7)*sq},${cy-2}Z" fill="#c9a77e"/>`; // eyelid covers the top of the eye
      o+=`<path d="M${x-(r-9)*sq},${cy-6} Q${x},${lidY} ${x+(r-9)*sq},${cy-6}" stroke="${C.ink}" stroke-width="3" fill="none"/>`; }
    o+=E(x,cy,(r-7)*sq,r-7,C.lens,2,'fill-opacity="0.86"');       // dark tinted lens over the eye
    o+=`<path d="M${x-(r-12)*sq},${cy-r*0.35} Q${x-(r-20)*sq},${cy-r*0.62} ${x-r*0.05*sq},${cy-r*0.66}" stroke="#ffffff" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.8"/><path d="M${x+(r-14)*sq},${cy+r*0.1} Q${x+(r-12)*sq},${cy+r*0.4} ${x+r*0.3*sq},${cy+r*0.56}" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.45"/>`;
    o+=E(x+r*0.42*sq,cy+r*0.38,4*sq,4,"#fff6e4",0,'opacity="0.45"');
  }
  o+=`<rect x="${cx-sep+(r-6)*squeezeFar}" y="${cy-5}" width="${2*sep-(r-6)*(1+squeezeFar)}" height="10" fill="${C.gog}" stroke="${C.ink}" stroke-width="2.4"/>`;
  return o; }
function faceFront(cx,cy,shift=0,tq=false,ex=EX.neutral){ let o="";
  const R=112, eL=tq?R*0.86:R*0.98, eR=R*0.98+(tq?8:0);
  for(const [ex,sd] of [[cx-eL,-1],[cx+eR,1]]){ // ears: outer shell, inner fold, lobe shading
    o+=P(`M${ex-sd*4},${cy-22} Q${ex+sd*30},${cy-26} ${ex+sd*28},${cy+12} Q${ex+sd*26},${cy+40} ${ex+sd*2},${cy+42}Z`,"url(#skinG)",3);
    o+=`<path d="M${ex+sd*6},${cy-12} Q${ex+sd*22},${cy-12} ${ex+sd*19},${cy+10} Q${ex+sd*17},${cy+24} ${ex+sd*8},${cy+26}" stroke="${C.skinD}" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="${ex+sd*12}" cy="${cy+8}" rx="5" ry="9" fill="#c47f62" opacity="0.35"/>`; }
  o+=P(`M${cx-R},${cy-30} Q${cx-R*1.02},${cy+60} ${cx-R*0.55},${cy+98} Q${cx},${cy+122} ${cx+R*0.55},${cy+98} Q${cx+R*1.02},${cy+60} ${cx+R},${cy-30} Q${cx},${cy-95} ${cx-R},${cy-30}Z`,"url(#skinG)",3.4);
  o+=`<path d="M${cx+R*0.95},${cy+10} Q${cx+R*0.9},${cy+70} ${cx+R*0.5},${cy+96} Q${cx+R*0.7},${cy+50} ${cx+R*0.9},${cy}Z" fill="${C.skinD}" opacity="0.4"/>`; // shadow side (light from upper-left)
  for(const s2 of [-1,1]) o+=`<ellipse cx="${cx+shift+s2*60}" cy="${cy+60}" rx="18" ry="10" fill="#e08a6e" opacity="${0.3+(ex.blush||0)}" filter="url(#soft)"/>`;
  o+=`<ellipse cx="${cx+shift-58}" cy="${cy+52}" rx="9" ry="5" fill="#fff" opacity="0.35" filter="url(#soft)"/>`; // cheek gloss
  o+=goggles(cx+shift,cy+4,46,40,tq?0.82:1,tq?-1:0,eL,eR,cx,ex);
  // nose: soft wedge with shadow + tip highlight
  o+=`<path d="M${cx+shift+2},${cy+34} Q${cx+shift-8},${cy+56} ${cx+shift-2},${cy+62} Q${cx+shift+6},${cy+66} ${cx+shift+12},${cy+60}" stroke="${C.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
    +`<path d="M${cx+shift+4},${cy+40} Q${cx+shift+14},${cy+54} ${cx+shift+12},${cy+60} Q${cx+shift+6},${cy+58} ${cx+shift+4},${cy+40}Z" fill="${C.skinD}" opacity="0.55"/><circle cx="${cx+shift-1}" cy="${cy+55}" r="3" fill="#fff" opacity="0.7"/>`;
  o+=mouth(cx+shift,cy+82,ex.mouth||"neutral");
  if(ex.sweat) o+=P(`M${cx+shift+96},${cy-30} q-12,22 0,30 q12,-8 0,-30Z`,"#cfe8f5",2);
  if(ex.tear) o+=P(`M${cx+shift+30},${cy+48} q-8,16 0,22 q8,-6 0,-22Z`,"#cfe8f5",2);
  return o; }
// mouth shapes (centre mx,my)
function mouth(mx,my,t){ const ink=C.ink, lip="#c9806a";
  const M={neutral:`<path d="M${mx-19},${my} Q${mx},${my-5} ${mx+19},${my+1}" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M${mx-12},${my+4} Q${mx},${my+14} ${mx+12},${my+4} Q${mx},${my+7} ${mx-12},${my+4}Z" fill="${lip}" opacity="0.75"/>`,
   frown:`<path d="M${mx-17},${my+6} Q${mx},${my-6} ${mx+17},${my+6}" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
   smile:`<path d="M${mx-18},${my-2} Q${mx},${my+12} ${mx+18},${my-2}" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M${mx-8},${my+8} Q${mx},${my+12} ${mx+8},${my+8}" stroke="${lip}" stroke-width="3" fill="none" opacity="0.7"/>`,
   o:`<ellipse cx="${mx}" cy="${my+4}" rx="10" ry="13" fill="#5a2a22" stroke="${ink}" stroke-width="3"/><ellipse cx="${mx}" cy="${my+11}" rx="6" ry="4" fill="#c9706a"/>`,
   open:`<path d="M${mx-18},${my} Q${mx},${my-6} ${mx+18},${my} Q${mx+12},${my+20} ${mx},${my+20} Q${mx-12},${my+20} ${mx-18},${my}Z" fill="#5a2a22" stroke="${ink}" stroke-width="3"/><path d="M${mx-8},${my+15} Q${mx},${my+11} ${mx+8},${my+15}" fill="#c9706a"/>`,
   grit:`<path d="M${mx-20},${my} L${mx+20},${my} L${mx+18},${my+12} L${mx-18},${my+12}Z" fill="#fffaf0" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><line x1="${mx-20}" y1="${my+6}" x2="${mx+20}" y2="${my+6}" stroke="${ink}" stroke-width="1.6"/>`,
   side:`<path d="M${mx-16},${my+2} Q${mx},${my+2} ${mx+18},${my-6}" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/>`};
  return M[t]||M.neutral; }
// brows drawn on top of the fringe (anime convention), angled by expression: inner/outer y offsets
function brows(cx,cy,ex){ let o=""; const bi=ex.browIn||0, bo=ex.browOut||0;
  for(const s2 of [-1,1]) o+=`<path d="M${cx+s2*20},${cy-40+bi} Q${cx+s2*44},${cy-52+(bi+bo)/2} ${cx+s2*70},${cy-46+bo}" stroke="#5a3c1c" stroke-width="8" stroke-linecap="round" fill="none"/>`;
  return o; }
const EX={
  neutral:{lid:"calm",mouth:"neutral"},
  sad:{lid:"half",mouth:"frown",browIn:-10,browOut:8,pupil:[0,4]},
  surprised:{lid:"wide",mouth:"o",browIn:-16,browOut:-16,ps:0.75},
  determined:{lid:"narrow",mouth:"grit",browIn:10,browOut:-6},
  worried:{lid:"calm",mouth:"open",browIn:-14,browOut:6,sweat:1,pupil:[-3,0]},
  smile:{lid:"smile",mouth:"smile",browIn:-4,browOut:2,blush:0.2},
  angry:{lid:"narrow",mouth:"frown",browIn:14,browOut:-10},
  suspicious:{lid:"half",mouth:"side",browIn:8,browOut:-8,pupil:[6,0]},
};
// ---- body pieces ----
function trousers(cx,top,bot,w){ let o="";
  for(const s of [-1,1]){ const x=cx+s*(w*0.55), kx=x+s*1, ky=top+(bot-top)*0.55;
    o+=P(`M${x-w*0.52},${top} Q${x-w*0.5},${ky} ${x-w*0.42},${bot-6} Q${x},${bot+2} ${x+w*0.42},${bot-6} Q${x+w*0.5},${ky} ${x+w*0.52},${top}Z`,C.trou,3,'filter="url(#paintfx)"');
    for(const k of [-0.24,0.2]) o+=L(`M${x+k*w},${top+6} Q${x+k*w*0.92},${ky} ${x+k*w*0.85},${bot-8}`,1.4,C.trouL,0.85);
    o+=L(`M${kx-w*0.22},${ky} q${w*0.2},6 ${w*0.4},0`,1.4,"#15110d",0.6)+L(`M${x-w*0.3},${bot-16} q${w*0.3},8 ${w*0.6},0`,1.4,"#15110d",0.6); // knee + break creases
  }
  for(const s of [-1,1]){ const x=cx+s*w*0.55, t=s*8;
    o+=P(`M${x-w*0.5+t*0.2},${bot-6} Q${x-w*0.58+t},${bot+20} ${x+t*0.3},${bot+20} L${x+w*0.62+t*0.6},${bot+20} Q${x+w*0.66+t*0.6},${bot+4} ${x+w*0.48},${bot-6}Z`,C.shoe,3);
    o+=`<rect x="${x-w*0.6+t*0.5}" y="${bot+15}" width="${w*1.25}" height="7" rx="3" fill="#120d09"/>`+L(`M${x-w*0.2+t*0.4},${bot+4} l${w*0.3},0 M${x-w*0.15+t*0.4},${bot+9} l${w*0.3},0`,1.3,"#6a5a48",0.8)
      +`<path d="M${x-w*0.42+t*0.5},${bot+4} q${w*0.1},-6 ${w*0.24},-4" stroke="#7a6a58" stroke-width="2" fill="none" opacity="0.6"/>`; }
  return o; }
function sweater(cx,top,bot,w){ let o=P(`M${cx-w},${top} L${cx-w*0.95},${bot} L${cx+w*0.95},${bot} L${cx+w},${top}Z`,C.sweat,3);
  for(let i=-3;i<=3;i++) o+=L(`M${cx+i*w*0.27},${top+4} L${cx+i*w*0.26},${bot-2}`,1.3,C.sweatD,0.8);
  o+=P(`M${cx-w*1.02},${bot-2} L${cx-w*1.02},${bot+20} L${cx+w*1.02},${bot+20} L${cx+w*1.02},${bot-2}Z`,C.belt,2.6); // belt
  o+=`<rect x="${cx-15}" y="${bot}" width="30" height="18" fill="none" stroke="#8a7656" stroke-width="3"/>`;
  return o; }
function turtleneck(cx,top,bot,w){ let o=P(`M${cx-w},${top} L${cx-w*1.1},${bot} L${cx+w*1.1},${bot} L${cx+w},${top}Z`,C.neck,3);
  for(let y=top+8;y<bot;y+=8) o+=L(`M${cx-w*1.02},${y} Q${cx},${y+3} ${cx+w*1.02},${y}`,1.2,C.sweatD,0.8); return o; }
function ribbon(cx,y){ return P(`M${cx},${y} Q${cx-26},${y-14} ${cx-30},${y+2} Q${cx-24},${y+14} ${cx},${y+4} Q${cx+24},${y+14} ${cx+30},${y+2} Q${cx+26},${y-14} ${cx},${y}Z`,C.tie,2.6)
  + P(`M${cx-4},${y+4} L${cx-22},${y+74} L${cx-12},${y+76} L${cx},${y+12}Z`,C.tie,2.2)+P(`M${cx+4},${y+4} L${cx+18},${y+70} L${cx+8},${y+72} L${cx},${y+12}Z`,C.tie,2.2); }
function mottle(id){ return `filter="url(#mot)" clip-path="url(#${id})"`; }
function coatFront(cx,sh,hem,openW,tq,arms=true){ let o=""; const F=s=>tq?(s<0?0.8:1.06):1;
  // raised collar behind the neck
  o+=P(`M${cx-60*F(-1)},${sh+2} Q${cx-58*F(-1)},${sh-34} ${cx-30},${sh-40} L${cx+30},${sh-40} Q${cx+58*F(1)},${sh-34} ${cx+60*F(1)},${sh+2}Z`,C.coatD,3);
  for(const s of [-1,1]){ const shw=100*F(s), hw=130*F(s), ow=openW*F(s), xo=cx+s*shw, xi=cx+s*ow+(tq?-10:0);
    const d=`M${xo},${sh} Q${xo+s*14},${(sh+hem)/2} ${cx+s*hw},${hem} L${cx+s*ow*0.9},${hem+4} L${xi},${sh+150} L${cx+s*34},${sh-6}Z`;
    o+=`<clipPath id="cp${cx}${s}"><path d="${d}"/></clipPath>`+P(d,C.coat,3.4,'filter="url(#paintfx)"')+`<rect x="${cx-200}" y="${sh-50}" width="400" height="${hem-sh+80}" ${mottle(`cp${cx}${s}`)}/>`
      +`<g clip-path="url(#cp${cx}${s})"><path d="M${cx+s*ow},${sh+40} L${cx+s*ow*1.6},${sh+60} L${cx+s*hw*0.8},${hem} L${cx+s*ow*0.9},${hem}Z" fill="#1a1006" opacity="0.32" filter="url(#soft)"/><path d="M${xo},${sh+20} Q${xo+s*8},${(sh+hem)/2} ${cx+s*hw},${hem}" stroke="#1a1006" stroke-width="26" opacity="0.28" fill="none" filter="url(#soft)"/>`
      +(tq&&s<0?`<rect x="${cx-200}" y="${sh-50}" width="400" height="${hem-sh+80}" fill="#120a04" opacity="0.22"/>`:'')+`</g>`;
    o+=P(`M${cx+s*34},${sh-6} L${cx+s*72*F(s)},${sh+6} L${cx+s*60*F(s)},${sh+46} L${cx+s*80*F(s)},${sh+62} L${xi},${sh+150} Z`,C.coatL,2.8); // lapel
    o+=L(`M${cx+s*58*F(s)},${sh+46} L${cx+s*46*F(s)},${sh+52}`,1.4,C.coatD,0.8);
    o+=P(`M${cx+s*(ow+30)},${sh+262} L${cx+s*(hw-14)},${sh+258} L${cx+s*(hw-12)},${sh+280} L${cx+s*(ow+32)},${sh+284}Z`,C.coatL,2.4); // pocket flap
    o+=L(`M${cx+s*(hw-12)},${hem-8} l${-s*8},10 l${-s*6},-6 l${-s*10},12 l${-s*6},-8`,2,C.ink,0.8); // frayed hem
    o+=E(cx+s*(ow+18),sh+218,8,8,C.coatD,2.6)+L(`M${cx+s*(ow+15)},${sh+216} l6,4`,1.2,"#8a7656",0.8);
    o+=L(`M${xo-s*6},${sh+30} Q${xo+s*4},${sh+150} ${cx+s*(hw-18)},${hem-14}`,1.3,C.coatD,0.7); // seam
    o+=L(`M${cx+s*(ow+40)},${sh+300} Q${cx+s*(ow+56)},${hem-60} ${cx+s*(ow+48)},${hem-10}`,1.2,C.coatD,0.6)+L(`M${cx+s*(hw-30)},${sh+120} Q${cx+s*(hw-26)},${sh+200} ${cx+s*(hw-40)},${sh+250}`,1.1,C.coatD,0.5); // folds
  }
  if(arms)   for(const s of [-1,1]){ const shw=104*F(s), x0=cx+s*shw;
    o+=P(`M${x0},${sh+6} Q${x0+s*34},${sh+60} ${x0+s*38},${sh+196} L${x0+s*40},${sh+222} L${x0-s*2},${sh+226} Q${x0-s*8},${sh+120} ${x0-s*16},${sh+40}Z`,C.coat,3.2,'filter="url(#paintfx)"'); // sleeve
    o+=L(`M${x0+s*12},${sh+118} q${s*10},6 ${s*22},2`,1.5,C.coatD,0.8)+L(`M${x0+s*8},${sh+132} q${s*12},8 ${s*26},4`,1.3,C.coatD,0.7)+L(`M${x0+s*20},${sh+60} Q${x0+s*30},${sh+120} ${x0+s*30},${sh+180}`,1.2,C.coatD,0.5);
    o+=P(`M${x0+s*42},${sh+176} Q${x0+s*48},${sh+204} ${x0+s*46},${sh+240} L${x0-s*6},${sh+246} Q${x0-s*8},${sh+208} ${x0-s*6},${sh+180}Z`,C.coatL,3); // big folded cuff
    o+=L(`M${x0+s*44},${sh+200} Q${x0+s*20},${sh+206} ${x0-s*6},${sh+202}`,1.3,C.coatD,0.75)+L(`M${x0+s*40},${sh+184} L${x0+s*36},${sh+242}`,1.1,C.coatD,0.5);
    // hand: palm, four separate fingers, thumb
    o+=P(`M${x0-s*12},${sh+244} L${x0+s*14},${sh+244} Q${x0+s*20},${sh+262} ${x0+s*16},${sh+282} L${x0-s*12},${sh+282} Q${x0-s*16},${sh+262} ${x0-s*12},${sh+244}Z`,"url(#skinG)",2.6);
    [[-9,26],[-2,30],[5,29],[12,24]].forEach(([fx,fl])=>{ o+=`<rect x="${x0+s*fx-3.6}" y="${sh+276}" width="7.2" height="${fl}" rx="3.6" fill="url(#skinG)" stroke="${C.ink}" stroke-width="2.2" transform="rotate(${s*(fx*0.6)} ${x0+s*fx} ${sh+276})"/>`; });
    o+=P(`M${x0-s*12},${sh+252} Q${x0-s*26},${sh+262} ${x0-s*22},${sh+282} Q${x0-s*15},${sh+288} ${x0-s*11},${sh+276}Z`,"url(#skinG)",2.3);
    o+=`<path d="M${x0-s*10},${sh+278} q${s*13},4 ${s*25},0" stroke="${C.skinD}" stroke-width="1.6" fill="none" opacity="0.7"/>`;
  }
  return o; }
function coatBack(cx,sh,hem){ const shw=104,hw=132; let o="";
  for(const s of [-1,1]){ const x0=cx+s*shw; o+=P(`M${x0},${sh+6} Q${x0+s*30},${sh+60} ${x0+s*34},${sh+200} L${x0+s*36},${sh+228} L${x0+s*2},${sh+232} Q${x0-s*6},${sh+120} ${x0-s*14},${sh+40}Z`,C.coat,3.2);
    o+=P(`M${x0+s*36},${sh+190} L${x0+s*40},${sh+234} L${x0-s*2},${sh+238} L${x0-s*4},${sh+194}Z`,C.coatL,3);
    o+=P(`M${x0+s*4},${sh+236} q${s*10},26 ${s*6},52 q${-s*8},10 ${-s*22},0 q${-s*8},-24 ${-s*6},-50Z`,C.skin,2.8); }
  const d=`M${cx-shw},${sh} Q${cx-shw-14},${(sh+hem)/2} ${cx-hw},${hem} L${cx+hw},${hem} Q${cx+shw+14},${(sh+hem)/2} ${cx+shw},${sh} Q${cx},${sh-26} ${cx-shw},${sh}Z`;
  o+=`<clipPath id="cpb"><path d="${d}"/></clipPath>`+P(d,C.coat,3.4)+`<rect x="${cx-200}" y="${sh-50}" width="400" height="${hem-sh+80}" ${mottle("cpb")}/>`;
  o+=L(`M${cx},${sh+20} L${cx},${hem-70}`,1.8,C.coatD,0.9)+P(`M${cx},${hem-70} L${cx-10},${hem} L${cx+10},${hem}Z`,C.coatD,2); // centre seam + vent
  o+=L(`M${cx-shw+10},${sh+60} L${cx+shw-10},${sh+60}`,1.4,C.coatD,0.6); // yoke
  o+=P(`M${cx-50},${sh-18} Q${cx},${sh-34} ${cx+50},${sh-18} L${cx+56},${sh+8} Q${cx},${sh-6} ${cx-56},${sh+8}Z`,C.coatL,2.8); // collar
  o+=L(`M${cx-hw+12},${hem-8} l8,10 l6,-6 l10,12`,2,C.ink,0.8);
  return o; }

// ---- assemble a view at (cx, ground) ----
function view(cx,g,mode){ let o=""; const sh=g-545, hem=g-215, hc=g-702;
  if(mode==="front"||mode==="tq"){ const k=mode==="tq"?-22:0;
    o+=trousers(cx+k*0.6,g-330,g-24,mode==="tq"?40:44); o+=sweater(cx+k,sh,g-340,50); o+=coatFront(cx,sh,hem,48,mode==="tq");
    o+=turtleneck(cx+k,g-592,sh+4,36); o+=`<ellipse cx="${cx+k}" cy="${g-584}" rx="44" ry="16" fill="#2a1a0c" opacity="0.45" filter="url(#soft)"/>`; o+=ribbon(cx+k,sh+4);
    for(const s2 of [-1,1]) o+=L(`M${cx+s2*40},${sh-4} Q${cx+s2*82},${sh-2} ${cx+s2*98},${sh+16}`,3,"#a88a58",0.55);
    o+=`<g transform="translate(${cx},${g-590}) scale(1.2) translate(${-cx},${-(g-590)+26})">`+hair(cx+k*0.3,hc-34,mode==="tq"?118:112,mode)+faceFront(cx,hc,k*1.6,mode==="tq")+fringe(cx+k*1.3,hc-84,60,mode)+brows(cx+k*1.6,hc,EX.neutral)+`</g>`;
  } else if(mode==="side"){ // facing viewer's left
    o+=P(`M${cx-26},${g-330} L${cx-30},${g-24} L${cx+22},${g-24} L${cx+20},${g-330}Z`,C.trou,3)+L(`M${cx-4},${g-320} L${cx-6},${g-28}`,1.4,C.trouL,0.8);
    o+=P(`M${cx-58},${g-30} Q${cx-62},${g-6} ${cx-30},${g-6} L${cx+26},${g-8} L${cx+24},${g-30}Z`,C.shoe,3);
    const d=`M${cx-34},${sh} Q${cx-58},${(sh+hem)/2} ${cx-70},${hem} L${cx+78},${hem+4} Q${cx+64},${(sh+hem)/2} ${cx+46},${sh-4} Q${cx+6},${sh-24} ${cx-34},${sh}Z`;
    o+=`<clipPath id="cps"><path d="${d}"/></clipPath>`+P(d,C.coat,3.4)+`<rect x="${cx-200}" y="${sh-50}" width="400" height="${hem-sh+80}" ${mottle("cps")}/>`;
    o+=P(`M${cx-34},${sh} L${cx-46},${sh+40} L${cx-30},${sh+130} L${cx-20},${sh+8}Z`,C.coatL,2.6); // lapel edge
    o+=E(cx-40,sh+218,7,7,C.coatD,2.4);
    o+=P(`M${cx-6},${sh+14} Q${cx-16},${sh+120} ${cx-12},${sh+222} L${cx+30},${sh+226} Q${cx+34},${sh+110} ${cx+30},${sh+20}Z`,C.coat,3); // arm
    o+=P(`M${cx-14},${sh+186} L${cx-14},${sh+230} L${cx+32},${sh+230} L${cx+32},${sh+186}Z`,C.coatL,2.8);
    o+=P(`M${cx-6},${sh+230} q-6,28 2,54 q12,8 22,-2 q4,-26 0,-52Z`,C.skin,2.8);
    o+=P(`M${cx-36},${g-594} L${cx-40},${sh} L${cx+30},${sh} L${cx+26},${g-594}Z`,C.neck,3);
    for(let y=g-586;y<sh;y+=8) o+=L(`M${cx-38},${y} L${cx+28},${y}`,1.1,C.sweatD,0.7);
    o+=P(`M${cx-40},${sh+2} L${cx-52},${sh+70} L${cx-44},${sh+72} L${cx-34},${sh+8}Z`,C.tie,2.2);
    o+=`<g transform="translate(${cx},${g-590}) scale(1.2) translate(${-cx},${-(g-590)+26})">`; o+=hair(cx+14,hc-34,110,"side");
    // profile head
    o+=P(`M${cx+78},${hc-40} Q${cx+92},${hc+60} ${cx+40},${hc+96} Q${cx-30},${hc+122} ${cx-72},${hc+96} Q${cx-88},${hc+80} ${cx-80},${hc+60} L${cx-92},${hc+40} Q${cx-96},${hc+30} ${cx-88},${hc+22} Q${cx-100},${hc-30} ${cx-60},${hc-70} Q${cx+20},${hc-100} ${cx+78},${hc-40}Z`,"url(#skinG)",3.4);
    o+=P(`M${cx-50},${hc-6} Q${cx},${hc-14} ${cx+58},${hc-8} L${cx+58},${hc+4} Q${cx},${hc} ${cx-50},${hc+6}Z`,C.gog,2.2); // strap to the ear
    o+=E(cx-64,hc+4,18,40,"url(#rimG)",3.4)+E(cx-66,hc+4,12,32,"#efe2cc",1.4)+E(cx-72,hc+7,6,12,"#3b2a1c",0)+E(cx-66,hc+4,12,32,C.lens,2,'fill-opacity="0.86"');
    o+=`<path d="M${cx-72},${hc-18} q-4,10 -2,20" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.8"/>`;
    o+=`<path d="M${cx-84},${hc+58} q4,4 10,2" stroke="${C.ink}" stroke-width="2.4" fill="none"/><path d="M${cx-82},${hc+84} q8,0 14,-2" stroke="${C.ink}" stroke-width="2.6" fill="none"/><path d="M${cx-80},${hc+88} q6,4 12,0" fill="#c9806a" opacity="0.7"/>`;
    // hair cap: covers forehead hairline, crown, back of head and nape
    o+=P(`M${cx-78},${hc-34} Q${cx-70},${hc-96} ${cx},${hc-108} Q${cx+92},${hc-100} ${cx+98},${hc-10} Q${cx+100},${hc+56} ${cx+70},${hc+86} Q${cx+50},${hc+60} ${cx+46},${hc+30} Q${cx+40},${hc-12} ${cx+8},${hc-22} Q${cx-40},${hc-34} ${cx-78},${hc-34}Z`,C.hair,3);
    for(let i=0;i<10;i++){ const a=-2.7+i*0.36; o+=clump(cx+10+Math.cos(a)*92,hc-10+Math.sin(a)*92,a+0.5,46+rnd()*22,48,0.5,i%2?C.hair:C.hairL,2.3); } // ragged back/top edge
    for(let i=0;i<5;i++) o+=clump(cx+20+i*14,hc-80+i*16,Math.PI*0.62,70,44,0.45,i%2?C.hairL:C.hair,2.2); // layers sweeping back over the crown
    for(let i=0;i<3;i++) o+=clump(cx-60+i*16,hc-70+i*3,Math.PI*0.66+i*0.06,54,34,0.3,i%2?C.hair:C.hairL,2.2); // fringe forward
    o+=clump(cx+40,hc+6,Math.PI*0.5,46,26,0.2,C.hair,2.2); // sideburn in front of the ear
    o+=P(`M${cx+56},${hc-12} Q${cx+86},${hc-16} ${cx+84},${hc+22} Q${cx+82},${hc+48} ${cx+58},${hc+48}Z`,"url(#skinG)",3)+`<path d="M${cx+62},${hc-2} Q${cx+78},${hc-2} ${cx+75},${hc+20} Q${cx+73},${hc+34} ${cx+64},${hc+36}" stroke="${C.skinD}" stroke-width="3" fill="none"/>`;
    o+=`<path d="M${cx-30},${hc-70} Q${cx+20},${hc-86} ${cx+70},${hc-50}" stroke="#fff4d8" stroke-width="7" stroke-dasharray="16 10" fill="none" opacity="0.32" stroke-linecap="round"/>`; // glossy hair band
    o+=`</g>`;
  } else { // back
    o+=trousers(cx,g-330,g-24,44); o+=coatBack(cx,sh,hem);
    o+=`<g transform="translate(${cx},${g-590}) scale(1.2) translate(${-cx},${-(g-590)+26})">`+E(cx-108,hc+14,20,28,C.skin,3)+E(cx+108,hc+14,20,28,C.skin,3);
    o+=L(`M${cx-150},${hc+4} Q${cx},${hc+30} ${cx+150},${hc+4}`,7,C.gog,1); // goggle strap across the back
    const R2=150;
    for(let i=0;i<8;i++){ const u=i/7-0.5; o+=clump(cx+u*R2,hc+18+Math.abs(u)*16,Math.PI/2+u*0.4,54+rnd()*14,60,(u<0?1:-1)*(0.55+rnd()*0.3),i%2?C.hair:C.hairL,2.3); }
    o+=hair(cx,hc-24,114,"back");
    for(let i=0;i<7;i++){ const u=i/6-0.5; o+=clump(cx+u*150+(rnd()-0.5)*10,hc-10+rnd()*14,Math.PI/2+u*0.7+(rnd()-0.5)*0.3,74+rnd()*30,58,(u<0?1:-1)*(0.6+rnd()*0.4),i%2?C.hairL:C.hair,2.3); }
    o+=`</g>`;
  }
  return `<g filter="url(#glow)"><g filter="url(#drop)"><g filter="url(#paintfx)"><g filter="url(#ink)">${o}</g></g></g></g>`;
}

function DEFS(){ return `<defs>
 <filter id="ink" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2"/></filter>
 <radialGradient id="skinG" cx="38%" cy="32%" r="75%"><stop offset="0%" stop-color="#f3d6b6"/><stop offset="55%" stop-color="#e2bd96"/><stop offset="100%" stop-color="#c99a74"/></radialGradient>
 <linearGradient id="rimG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#9a7a55"/><stop offset="45%" stop-color="#5c4630"/><stop offset="100%" stop-color="#2e2216"/></linearGradient>
 <filter id="glow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur in="SourceGraphic" stdDeviation="7" result="bl"/><feColorMatrix in="bl" type="matrix" values="1.1 0 0 0 0.04  0 1.05 0 0 0.03  0 0 0.9 0 0  0 0 0 0.14 0" result="blc"/><feBlend in="SourceGraphic" in2="blc" mode="screen"/></filter>
 <filter id="drop" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur in="SourceAlpha" stdDeviation="12"/><feOffset dx="8" dy="12"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.3 0"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="bigsoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="70"/></filter>
 <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
 <filter id="paintfx" x="-5%" y="-5%" width="110%" height="110%">
   <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="4" seed="21" result="big"/>
   <feColorMatrix in="big" type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.17  0 0 0 0 0.08  0 0 0 0.45 -0.34" result="blot"/>
   <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.8 -1.4 -0.25 0 1.6" result="darkmask"/>
   <feComposite in="blot" in2="darkmask" operator="in" result="blotM"/>
   <feComposite in="blotM" in2="SourceAlpha" operator="in" result="blotIn"/>
   <feTurbulence type="fractalNoise" baseFrequency="0.012 0.09" numOctaves="3" seed="13" result="brush"/>
   <feColorMatrix in="brush" type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.22  0 0 0 0 0.12  0 0 0 0.38 -0.32" result="brushc"/>
   <feComposite in="brushc" in2="darkmask" operator="in" result="brushM"/>
   <feComposite in="brushM" in2="SourceAlpha" operator="in" result="brushIn"/>
   <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="5" result="fine"/>
   <feColorMatrix in="fine" type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.07  0 0 0 0 0.04  0 0 0 0.6 -0.2" result="fg"/>
   <feComposite in="fg" in2="SourceAlpha" operator="in" result="fgIn"/>
   <feGaussianBlur in="SourceGraphic" stdDeviation="0.55" result="softsrc"/>
   <feBlend in="softsrc" in2="blotIn" mode="multiply" result="b0"/>
   <feBlend in="b0" in2="brushIn" mode="multiply" result="b1"/>
   <feBlend in="b1" in2="fgIn" mode="multiply" result="b1b"/>
   <feGaussianBlur in="SourceAlpha" stdDeviation="14" result="hgt"/>
   <feDiffuseLighting in="hgt" surfaceScale="6" diffuseConstant="1.15" lighting-color="#fff1d6" result="lit"><feDistantLight azimuth="225" elevation="52"/></feDiffuseLighting>
   <feComposite in="lit" in2="SourceAlpha" operator="in" result="litIn"/>
   <feBlend in="b1b" in2="litIn" mode="multiply" result="b1c"/>
   <feComponentTransfer in="b1c" result="b2"><feFuncR type="linear" slope="1.12"/><feFuncG type="linear" slope="1.1"/><feFuncB type="linear" slope="1.07"/></feComponentTransfer>
   <feGaussianBlur in="SourceAlpha" stdDeviation="10" result="sh"/><feOffset in="sh" dx="6" dy="10" result="sho"/>
   <feComposite in="sho" in2="SourceAlpha" operator="out" result="drop"/><feColorMatrix in="drop" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0" result="dropc"/>
   <feComposite in="b2" in2="SourceAlpha" operator="in" result="b2c"/><feMerge><feMergeNode in="dropc"/><feMergeNode in="b2c"/></feMerge>
 </filter>
 <filter id="mot" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.018 0.03" numOctaves="4" seed="9"/>
   <feColorMatrix type="matrix" values="0 0 0 0 0.12  0 0 0 0 0.08  0 0 0 0 0.03  0 0 0 2.4 -1.05"/></filter>
 <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4"/><feColorMatrix type="saturate" values="0"/>
   <feComponentTransfer><feFuncA type="table" tableValues="0 0.11"/></feComponentTransfer></filter>
 <filter id="paint" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="3" seed="2"/><feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.5 0"/></filter>
 <radialGradient id="bg" cx="50%" cy="45%" r="75%"><stop offset="0%" stop-color="#6a6455"/><stop offset="65%" stop-color="#4f4a3f"/><stop offset="100%" stop-color="#2e2b25"/></radialGradient>
</defs>`; }

// ================= posable figure (front view) for movement poses =================
function handLocal(s){ // hand hanging from the wrist at (0,0), pointing down; s = side mirror
  let o=P(`M${-s*13},0 L${s*14},0 Q${s*20},18 ${s*16},38 L${-s*12},38 Q${-s*16},18 ${-s*13},0Z`,"url(#skinG)",2.6);
  [[-8,20,10],[-2,23,4],[4,22,-2],[10,18,-8]].forEach(([fx,fl,rot])=>{ o+=`<rect x="${s*fx-3.8}" y="32" width="7.6" height="${fl}" rx="3.8" fill="url(#skinG)" stroke="${C.ink}" stroke-width="2.2" transform="rotate(${s*rot} ${s*fx} 32)"/>`; }); // relaxed, slightly curled fingers
  o+=P(`M${-s*12},8 Q${-s*26},18 ${-s*22},38 Q${-s*15},44 ${-s*11},32Z`,"url(#skinG)",2.3);
  return o; }
// continuous limb outline through 3 joints (no seams at elbow/knee): widths w0,w1,w2
function limbPath(p0,p1,p2,w0,w1,w2){ const n=(a,b)=>{ const dx=b[0]-a[0], dy=b[1]-a[1], d=Math.hypot(dx,dy)||1; return [-dy/d,dx/d]; };
  const nA=n(p0,p1), nB=n(p1,p2), nm=[(nA[0]+nB[0])/2,(nA[1]+nB[1])/2], k=Math.hypot(nm[0],nm[1])||1, nJ=[nm[0]/k,nm[1]/k];
  const off=(p,nn,w,sg)=>[p[0]+nn[0]*w*sg,p[1]+nn[1]*w*sg];
  const a0=off(p0,nA,w0,1), a1=off(p1,nJ,w1,1), a2=off(p2,nB,w2,1), b2=off(p2,nB,w2,-1), b1=off(p1,nJ,w1,-1), b0=off(p0,nA,w0,-1);
  const d2=[p2[0]-p1[0],p2[1]-p1[1]], l2=Math.hypot(...d2)||1, tip=[p2[0]+d2[0]/l2*w2*0.7,p2[1]+d2[1]/l2*w2*0.7];
  const d0=[p0[0]-p1[0],p0[1]-p1[1]], l0=Math.hypot(...d0)||1, top=[p0[0]+d0[0]/l0*w0*0.9,p0[1]+d0[1]/l0*w0*0.9];
  return `M${a0} Q${off(p1,nA,w1*1.05,1)} ${a1} Q${off(p1,nB,w1*1.05,1)} ${a2} Q${tip} ${b2} Q${off(p1,nB,w1*1.05,-1)} ${b1} Q${off(p1,nA,w1*1.05,-1)} ${b0} Q${top} ${a0}Z`; }
function arm(sx,sy,a1,a2,s,f=1){ // shoulder (sx,sy); a1 = upper arm out from body (deg); a2 = forearm fold toward body/up
  const r=Math.PI/180, L1=118*f, L2=104;
  const ex=sx+s*Math.sin(a1*r)*L1, ey=sy+Math.cos(a1*r)*L1, b=a1-a2, wx=ex+s*Math.sin(b*r)*L2, wy=ey+Math.cos(b*r)*L2;
  let o=P(limbPath([sx,sy],[ex,ey],[wx,wy],25,22,20),C.coat,3.2,'filter="url(#paintfx)"');
  const fd=Math.hypot(wx-ex,wy-ey), ux=(wx-ex)/fd, uy=(wy-ey)/fd, c0=[wx-ux*40,wy-uy*40];
  o+=P(limbPath(c0,[wx-ux*20,wy-uy*20],[wx,wy],26,26,26),C.coatL,3); // folded cuff
  o+=L(`M${wx-ux*22-uy*20},${wy-uy*22+ux*20} L${wx-ux*22+uy*20},${wy-uy*22-ux*20}`,1.2,C.coatD,0.6);
  o+=L(`M${ex-uy*10*s},${ey+ux*10*s} q${ux*8},${uy*8} ${ux*16+uy*4},${uy*16-ux*4}`,1.4,C.coatD,0.7); // elbow crease
  const ang=Math.atan2(wy-ey,wx-ex)*180/Math.PI-90;
  o+=`<g transform="translate(${wx},${wy}) rotate(${ang})">${handLocal(s)}</g>`;
  return o; }
function leg(hx,hy,a1,lift,s,shoeTilt=0){ // hip (hx,hy); a1 = splay (deg, + outward); lift 0..1 = knee raised toward camera
  const r=Math.PI/180, L1=160*(1-lift*0.2), L2=150*(1-lift*0.6);
  const kx=hx+s*Math.sin(a1*r)*L1, ky=hy+Math.cos(a1*r)*L1, ax=kx-s*lift*8, ay=ky+L2;
  let o=P(limbPath([hx,hy],[kx,ky],[ax,ay],25,22+lift*4,19),C.trou,3,'filter="url(#paintfx)"');
  o+=L(`M${hx+s*6},${hy+10} L${kx+s*5},${ky} L${ax+s*4},${ay-10}`,1.4,C.trouL,0.8);
  if(lift>0.2) o+=L(`M${kx-16},${ky+4} q16,8 32,0`,1.6,"#15110d",0.7);
  o+=`<g transform="translate(${ax},${ay}) rotate(${shoeTilt}) scale(1,${1-lift*0.35})">`+P(`M-22,-6 Q-30,20 0,20 L28,20 Q32,4 22,-6Z`,C.shoe,3)+`<rect x="-26" y="15" width="56" height="7" rx="3" fill="#120d09"/></g>`;
  return o; }
// pose = {lean, arms:{L:[a1,a2],R:[a1,a2]}, legs:{L:[a1,a2,tilt],R:[...]}, ex, bob, hem}
function poseFigure(cx,g,pose){ const sh=g-545, hem=g-215, hc=g-702, ex=EX[pose.ex||"neutral"], bob=pose.bob||0, hip=pose.hip||0, tilt=pose.tilt||0;
  const A=pose.arms, Lg=pose.legs;
  // legs carry the weight: the standing leg stays under the shifted hip
  let legs=leg(cx-26+hip,g-330,Lg.R[0],Lg.R[1],-1,Lg.R[2]||0)+leg(cx+26+hip,g-330,Lg.L[0],Lg.L[1],1,Lg.L[2]||0);
  // upper body rotates against the hips around the waist (contrapposto)
  let up=sweater(cx,sh,g-340,50)+coatFront(cx,sh,hem,48,false,false);
  up+=turtleneck(cx,g-592,sh+4,36)+`<ellipse cx="${cx}" cy="${g-584}" rx="44" ry="16" fill="#2a1a0c" opacity="0.45" filter="url(#soft)"/>`+ribbon(cx,sh+4);
  up+=arm(cx-96,sh+24,A.R[0],A.R[1],-1,A.R[2]||1)+arm(cx+96,sh+24,A.L[0],A.L[1],1,A.L[2]||1);
  for(const s2 of [-1,1]) up+=`<path d="M${cx+s2*70},${sh-2} Q${cx+s2*104},${sh-2} ${cx+s2*118},${sh+30} Q${cx+s2*112},${sh+52} ${cx+s2*90},${sh+50} Q${cx+s2*74},${sh+30} ${cx+s2*70},${sh-2}Z" fill="${C.coat}" filter="url(#paintfx)"/><path d="M${cx+s2*70},${sh-2} Q${cx+s2*104},${sh-2} ${cx+s2*118},${sh+30}" stroke="${C.ink}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  up+=`<g transform="translate(${cx},${g-590}) rotate(${pose.head||0}) scale(1.2) translate(${-cx},${-(g-590)+26})">`+hair(cx,hc-34,112,"front")+faceFront(cx,hc,0,false,ex)+fringe(cx,hc-84,60,"front")+brows(cx,hc,ex)+`</g>`;
  // a fore-arm that comes in front of the face (thinking) is drawn last so the hand sits on top
  if(pose.handFront) up+=arm(cx-96,sh+24,A.R[0],A.R[1],-1,A.R[2]||1);
  const o=`<g transform="translate(0,${bob}) rotate(${pose.lean||0} ${cx} ${g})">${legs}<g transform="translate(${hip},0) rotate(${tilt} ${cx} ${g-340})">${up}</g></g>`;
  return `<g filter="url(#glow)"><g filter="url(#drop)"><g filter="url(#paintfx)"><g filter="url(#ink)">${o}</g></g></g></g>`;
}
const POSES={ // arms: [upper-arm angle out, forearm fold, upper-arm length scale]; legs: [splay, knee lift 0..1, shoe tilt]; hip px shift, tilt = shoulder counter-tilt
  idle:{ex:"neutral",hip:7,tilt:-2.5,head:3,arms:{L:[9,16],R:[5,10]},legs:{L:[4,0],R:[0,0.14,-6]}},
  walk:{ex:"neutral",lean:2,bob:-6,hip:-5,tilt:2.5,head:-2,arms:{L:[22,26],R:[3,34]},legs:{L:[6,0],R:[2,0.55,-14]}},
  run:{ex:"determined",lean:7,bob:-16,hip:-4,tilt:-3,head:3,arms:{L:[30,112,0.8],R:[36,100,0.75]},legs:{L:[10,0,6],R:[0,1,-28]}},
  point:{ex:"determined",hip:6,tilt:-3,head:-5,arms:{L:[90,6],R:[7,14]},legs:{L:[8,0],R:[1,0.12,-4]}},
  startled:{ex:"surprised",lean:-6,bob:-4,hip:-3,tilt:3,head:-6,arms:{L:[58,-112],R:[68,-98]},legs:{L:[12,0],R:[0,0.4,-10]}},
  thinking:{ex:"suspicious",hip:7,tilt:2,head:7,handFront:true,arms:{L:[14,100,0.85],R:[10,160,0.45]},legs:{L:[5,0],R:[0,0.16,-5]}},
};
