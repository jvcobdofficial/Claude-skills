// Great Train Robbery - scenes 4:20-7:06 (the 30-mile circle, the farm, Mark, the discovery, fingerprints, the money trail).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { Cam, clamp, Flash, FreezeLook, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, P2, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { BlackCard, Board, FingerPrint, HouseIcon, Ketchup, Lorry, MoneyPile, Note, Paper, Pin, PoliceCar, Radio, Sack, Slam, Stamp, Stopwatch } from "./Props";
import { BIGGS, Cap, camAt, CORDREY, DET, EDWARDS, ETHEL, FIELD, FireGlow, GOODY, HERDSMAN, plate, POLICE, popS, REYNOLDS, sepia, Svg, W, WILSON } from "./Common";
import { BRIDEGO, dxy, FARM, gxy, MILE_PX } from "./Maps";
const MapImg: React.FC<{ n: string }> = ({ n }) => <Img src={staticFile(`great-train-robbery/${n}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: 3840, height: 2160 }} />;

// ================= SC18 the witness statement -> 30 miles =================
export const Sc18: React.FC = () => {
  const { s } = useSec(); const t0 = 260.0, td = W("Don't", 263), twy = W("Why", 265), tb = W("Because", 267), tdr = W("Driving", 272), tso = W("So", 275);
  const LINE = "“Don't move for half an hour.”"; const m = measureText({ text: LINE, fontFamily: "Kalam", fontWeight: "700", fontSize: 54 }); const lx = 560, ly = 560;
  const paperOut = prog(s, tb - 0.2, 0.4); const dp = usePose2([{ t: twy, p: "holdLook" }, { t: tb, p: "point" }]);
  return <AbsoluteFill style={{ background: "#1a120c" }}>
    <AbsoluteFill style={{ filter: "blur(6px) brightness(0.55)" }}><Cam keys={camAt([{ t: t0, x: 960, y: 520, z: 1.05 }, { t: 279, x: 1000, y: 500, z: 1.15 }], s)}>{plate("GtrOffice")}</Cam></AbsoluteFill>
    <div style={{ position: "absolute", left: 460, top: 230, width: 1000, height: 600, transform: `translateY(${paperOut * 900}px) rotate(${-1.5 + paperOut * 8}deg)`, background: "#f3ead6", border: `5px solid ${S.ink}`, boxShadow: "0 20px 50px rgba(0,0,0,0.6)" }}>
      <div style={{ position: "absolute", left: 50, top: 36, fontFamily: S.bold, fontWeight: 900, fontSize: 34, color: S.ink, letterSpacing: 4 }}>WITNESS STATEMENT</div>
      <div style={{ position: "absolute", left: 50, top: 84, fontFamily: S.bold, fontWeight: 800, fontSize: 20, color: "#7a6a50" }}>POSTAL STAFF · HVP COACH · 8 AUGUST 1963</div>
      {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 50, top: 150 + i * 46, width: 860 - (i % 2) * 140, height: 10, background: "#b9ac90", borderRadius: 4 }} />)}
      <div style={{ position: "absolute", left: lx - 460, top: ly - 230, fontFamily: S.hand, fontWeight: 700, fontSize: 54, color: S.ink, whiteSpace: "nowrap", background: s > td ? `linear-gradient(90deg, rgba(255,214,90,0.7) ${prog(s, td, 0.5) * 100}%, transparent 0)` : undefined }}>{LINE}</div>
      {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 50, top: 440 + i * 46, width: 760, height: 10, background: "#b9ac90", borderRadius: 4 }} />)}
    </div>
    {paperOut < 0.5 && <Svg><RingBox x={lx} y={ly + 6} w={m.width} h={66} t={td + 0.5} pad={10} /></Svg>}
    {s >= tb && <Svg><g opacity={prog(s, tb, 0.4)}>
      <path d="M260,700 L1660,700" stroke="#3a3a3a" strokeWidth={70} /><path d="M260,700 L1660,700" stroke="#e8e0c0" strokeWidth={6} strokeDasharray="40 40" />
      <g transform={`translate(${interpolate(s, [tb, tdr + 1.5], [360, 1460], clamp)},690)`}><Lorry dist={s * 300} w={300} /></g>
      <g transform="translate(560,380) scale(0.6)"><Stopwatch r={190} frac={interpolate(s, [tb + 0.3, tdr], [0, 0.5], clamp)} label="30 MIN" /></g>
      <g transform="translate(1660,700)"><Pin c={S.accent.red} s={2.2} /></g></g></Svg>}
    {s >= tdr && <Slam x={1300} y={420} t={tdr + 0.3} size={110} color={S.accent.gold}>≈ 30 MILES</Slam>}
    {s >= twy && s < tb + 0.6 && <Svg><Character id="det18" x={1620} y={860} R={120} L={DET} pose={dp.pose} expr={{ e: "focused", at: twy }} /></Svg>}
    {s >= twy && s < tb && <Cap x={1500} y={150} t={twy} size={64} w={700}>Why half an hour?</Cap>}
    {s >= tso && <Cap x={960} y={880} t={tso} size={56}>so the gang was hiding… somewhere close</Cap>}
  </AbsoluteFill>;
};

// ================= SC19 the 30-mile circle =================
export const Sc19: React.FC = () => {
  const { s } = useSec(); const tdw = W("drew", 278), tpr = W("press", 285), t27 = W("Twenty-seven", 287), trd = W("radio", 289), the = W("heard", 293);
  const B = dxy(...BRIDEGO), F = dxy(...FARM); const R = 30 * MILE_PX; const cp = prog(s, tdw + 0.2, 1.3, Easing.inOut(Easing.quad));
  const cam = camAt([{ t: 278.6, x: B[0], y: B[1], z: 1.4 }, { t: tdw + 0.2, x: B[0], y: B[1], z: 1.2 }, { t: tdw + 1.6, x: B[0] - 60, y: B[1], z: 0.68 }, { t: t27 - 0.2, x: B[0] - 60, y: B[1], z: 0.7 }, { t: t27 + 0.9, x: F[0] + 40, y: F[1] - 60, z: 1.7 }, { t: 295, x: F[0] + 40, y: F[1] - 60, z: 1.8 }], s);
  const houses = Array.from({ length: 16 }, (_, i) => { const a = random(`ha${i}`) * Math.PI * 2, d = Math.sqrt(random(`hd${i}`)) * R * 0.9; return [B[0] + Math.cos(a) * d, B[1] + Math.sin(a) * d]; });
  return <AbsoluteFill style={{ background: "#efe4c6" }}>
    <Cam keys={cam}><MapImg n="GtrMapDetail" />
      <svg width={3840} height={2160} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <circle cx={B[0]} cy={B[1]} r={R} fill={S.accent.red} opacity={0.08 * cp} />
        <circle cx={B[0]} cy={B[1]} r={R} fill="none" stroke={S.accent.red} strokeWidth={10} strokeDasharray="30 18" pathLength={1000} style={{ strokeDasharray: `${cp * 1000} 1000` }} />
        <line x1={B[0]} y1={B[1]} x2={B[0] + R * cp} y2={B[1]} stroke={S.accent.red} strokeWidth={5} strokeDasharray="14 10" />
        {cp > 0.9 && <text x={B[0] + R / 2} y={B[1] - 20} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={56} fill={S.accent.red}>30 MILES</text>}
        {houses.map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) scale(${popS(s, tdw + 1.5 + i * 0.18) * 1.4})`}><HouseIcon w={40} /></g>)}
        <g transform={`translate(${B[0]},${B[1]})`}><Pin c="#1a1a1a" s={2.4} /></g>
        <text x={B[0] + 40} y={B[1] + 70} fontFamily="Montserrat" fontWeight={900} fontSize={40} fill={S.ink}>BRIDEGO BRIDGE</text>
        {s > t27 - 0.3 && <g transform={`translate(${F[0]},${F[1]}) scale(${popS(s, t27)})`}><HouseIcon w={70} c="#e8c27a" /><Pin c={S.accent.gold} s={2} /></g>}
        {s > trd && <g transform={`translate(${F[0] + 120},${F[1] + 40}) scale(0.55)`}><Radio w={180} waves={prog(s, trd, 0.5)} /></g>}
      </svg></Cam>
    {s >= tpr && s < t27 + 0.3 && <div style={{ position: "absolute", left: 1180, top: 120, width: 620, height: 400, transform: `rotate(5deg) scale(${popS(s, tpr)})`, background: "#f1ece0", border: `5px solid ${S.ink}`, boxShadow: "0 16px 40px rgba(0,0,0,0.5)", padding: 26, opacity: 1 - prog(s, t27, 0.3) }}>
      <div style={{ fontFamily: "serif", fontWeight: 900, fontSize: 44, color: S.ink, textAlign: "center", borderBottom: `4px double ${S.ink}`, paddingBottom: 8 }}>THE DAILY NEWS</div>
      <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 46, color: S.ink, lineHeight: 1.05, marginTop: 16 }}>MAIL ROBBERS HIDING CLOSE, SAY POLICE</div>
      <div style={{ fontFamily: S.bold, fontWeight: 800, fontSize: 22, color: "#5a4a3a", marginTop: 12 }}>Farms and empty houses within 30 miles to be searched</div></div>}
    {s >= t27 && <Tag x={70} y={70} text="LEATHERSLADE FARM" sub="INSIDE THE CIRCLE" t={t27} cps={20} color={S.accent.gold} size={42} />}
    {s >= the && <Cap x={960} y={880} t={the} size={60}>They heard everything.</Cap>}
  </AbsoluteFill>;
};

// ================= SC20 inside the farm: early exit, the mess, 'Mark' =================
export const Sc20: React.FC = () => {
  const { s } = useSec(); const tp = W("plan", 294), tin = W("Instead", 297), tsh = W("shared", 297), tfi = W("fifteen", 300), tfo = W("food", 303);
  const cam = camAt([{ t: 294.7, x: 960, y: 520, z: 1.25 }, { t: tin, x: 960, y: 540, z: 1.05 }, { t: tfi, x: 960, y: 560, z: 0.98 }, { t: 308.9, x: 980, y: 560, z: 1.04 }], s);
  const gang: [typeof REYNOLDS, number, string][] = [[GOODY, 600, "go"], [REYNOLDS, 800, "re"], [BIGGS, 1120, "bi"], [WILSON, 1320, "wi"]];
  return <AbsoluteFill style={{ background: "#1a120c" }}>
    <Cam keys={cam}>{plate("GtrFarmIn")}
      <Svg>
        {gang.map(([L, x, id]) => <Character key={id} id={`f20${id}`} x={x} y={560} R={74} L={L} pose={s > tsh ? P2.deskRest : { ...P2.holdLook, lookX: (960 - x) / 400 }} expr={{ e: s > tsh ? "happy" : "worried", at: s > tsh ? tsh : tp }} clipY={700} />)}
        <g transform="translate(960,700) scale(0.62)"><Radio w={180} waves={s < tsh ? 1 : 0.4} /></g>
        {s > tsh && gang.map(([, x], i) => <g key={i} transform={`translate(${x},${712}) scale(${popS(s, tsh + i * 0.15) * 0.4})`}><MoneyPile n={10} w={120} seed={`sp${i}`} /></g>)}
      </Svg>
    </Cam>
    {s >= tp && s < tin + 2.2 && <Svg><g transform={`translate(1600,240) scale(${popS(s, tp)})`}><Paper w={320} h={220} lines={0} rot={5}>
      <text x={-70} y={10} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={64} fill={S.ink}>SUN</text><text x={80} y={10} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={64} fill={S.accent.red} opacity={prog(s, tin, 0.3)}>FRI</text>
      {s > tin && <line x1={-140} y1={-20} x2={0} y2={20} stroke={S.accent.red} strokeWidth={10} />}<text x={0} y={80} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={30} fill="#7a6a50">planned → actual</text></Paper></g></Svg>}
    {s >= tfi && s < tfo && <Cap x={960} y={880} t={tfi} size={56}>but fifteen men leave a lot behind…</Cap>}
    {s >= tfo && <HandText x={960} y={890} text="food · bedding · mailbags · wrappers · FINGERPRINTS" t={tfo} wps={2.2} size={52} align="center" glow="#47d7ff" />}
  </AbsoluteFill>;
};
export const Sc20b: React.FC = () => {
  const { s } = useSec(); const tm = W("Mark", 308), tc = W("clean", 310), tfi = W("fire", 312);
  return <BlackCard tint="#1a140c"><Svg>
    <g transform={`translate(960,${700 + (1 - prog(s, tm, 0.6)) * 60})`} opacity={prog(s, tm - 0.2, 0.6)}>
      <ellipse cx={0} cy={-330} rx={90} ry={100} fill="#05070a" /><path d="M-110,-410 L110,-410 L90,-370 L-90,-370 Z" fill="#05070a" /><path d="M-160,-410 L160,-410 L130,-395 L-130,-395 Z" fill="#05070a" />
      <rect x={-170} y={-230} width={340} height={420} rx={110} fill="#05070a" />
      {s > tc && <g transform={`translate(230,40) scale(${popS(s, tc)})`}><rect x={-60} y={-90} width={120} height={150} rx={10} fill="#b02020" stroke={S.ink} strokeWidth={6} /><rect x={-20} y={-120} width={30} height={34} fill="#888" stroke={S.ink} strokeWidth={4} /><text x={0} y={0} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={24} fill="#fff">PETROL</text></g>}
      {s > tfi && <g transform="translate(-230,-60)"><rect x={-5} y={0} width={10} height={90} fill="#e8d2a0" /><circle cx={0} cy={-6} r={10} fill="#3a2a1a" /><path d={`M0,-14 Q${-16 + Math.sin(s * 20) * 4},-44 0,${-70 - Math.sin(s * 13) * 6} Q16,-44 0,-14`} fill="#ffb020" style={{ filter: "drop-shadow(0 0 20px #ff8a1a)" }} /></g>}
    </g></Svg>
    <Tag x={70} y={70} text="'MARK'" sub="PAID TO CLEAN UP · AND BURN THE FARM" t={tm} cps={20} color={S.accent.red} size={46} />
  </BlackCard>;
};
export const Sc20c: React.FC = () => { const { s } = useSec(); const tb = W("Burn", 315);
  return <AbsoluteFill style={{ background: "#1a0a04" }}><AbsoluteFill style={sepia(true)}><Cam keys={camAt([{ t: 315.2, x: 960, y: 540, z: 1.0 }, { t: 318.6, x: 960, y: 520, z: 1.12 }], s)}>{plate("GtrFarmIn")}</Cam></AbsoluteFill>
    <FireGlow o={prog(s, tb, 0.5)} /><Cap x={960} y={160} t={tb + 0.1} size={64}>burn the farm… and the evidence burns with it</Cap></AbsoluteFill>; };

// ================= SC21 the police dead end =================
export const Sc21: React.FC = () => {
  const { s } = useSec(); const t0 = W("dead", 318), tth = W("Thousands", 320), tnn = W("names", 322), tnp = W("prints", 323), tda = W("Days", 323), tif = W("If", 325), tdi = W("did", 329);
  const day = Math.min(12, 9 + Math.floor(interpolate(s, [tda, tda + 1.5], [0, 3.99], clamp)));
  return <AbsoluteFill style={{ background: "#1a120c" }}>
    <Cam keys={camAt([{ t: 318.3, x: 1000, y: 460, z: 1.25 }, { t: tif, x: 980, y: 480, z: 1.15 }, { t: 330.6, x: 1300, y: 560, z: 1.6 }], s)}>{plate("GtrOffice")}
      <Svg><Character id="det21" x={1300} y={640} R={92} L={DET} pose={s > tda ? P2.slump : P2.headGrab} expr={{ e: s > tdi ? "focused" : "sad", at: t0 }} clipY={770} /></Svg>
    </Cam>
    <Stamp x={700} y={250} t={tth} text="THOUSANDS OF BUILDINGS" size={70} rot={-6} color="#e0e0e0" />
    <Stamp x={540} y={400} t={tnn} text="NO NAMES" size={80} rot={5} />
    <Stamp x={900} y={520} t={tnp} text="NO PRINTS" size={80} rot={-4} />
    {s >= tda && <Svg><g transform={`translate(1640,300) scale(${popS(s, tda)})`}><Paper w={260} h={280} lines={0} rot={4}><rect x={-130} y={-140} width={260} height={60} fill={S.accent.red} /><text x={0} y={-98} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#fff">AUGUST</text><text x={0} y={60} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={130} fill={S.ink}>{day}</text></Paper></g></Svg>}
    {s >= tif && s < tdi && <Cap x={760} y={880} t={tif} size={54} w={1300}>if that farm burned, the trail would go cold forever</Cap>}
    {s >= tdi && <Cap x={760} y={860} t={tdi - 0.3} size={90} font="bold" color={S.accent.gold} w={1300}>So… did it?</Cap>}
  </AbsoluteFill>;
};

// ================= SC22 Tuesday: the herdsman, the police drive up, still standing =================
const laneAt = (u: number): [number, number] => { const q = (a: number[], c: number[], b: number[], t: number) => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]];
  return (u < 0.6 ? q([260, 1240], [420, 980], [700, 860], u / 0.6) : q([700, 860], [880, 780], [900, 700], (u - 0.6) / 0.4)) as [number, number]; };
export const Sc22: React.FC = () => {
  const { s } = useSec(); const tt = W("Tuesday", 330), the = W("herdsman", 335), tti = W("tipped", 339), tsg = W("sergeant", 340), tst = W("standing", 343), tmk = W("Mark", 345);
  const u = interpolate(s, [tsg, tsg + 2.6], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) }); const [cx, cy] = laneAt(u);
  const cam = camAt([{ t: 330.4, x: 960, y: 520, z: 1.05 }, { t: the - 0.2, x: 900, y: 600, z: 1.08 }, { t: tsg, x: 800, y: 700, z: 1.05 }, { t: tst - 0.3, x: 960, y: 520, z: 1.12 }, { t: 347.6, x: 980, y: 480, z: 1.25 }], s);
  const hp = usePose2([{ t: the, p: "idle" }, { t: the + 0.5, p: "point" }]);
  return <AbsoluteFill style={{ background: "#7fb3e0" }}>
    <Cam keys={cam}>{plate("GtrFarmDay")}
      <Svg>{s > tsg - 0.1 && u < 1.01 && <g transform={`translate(${cx},${cy}) scale(${1 - u * 0.55})`}><PoliceCar dist={u * 1200} w={300} /></g>}</Svg>
      <Svg><RingBox x={690} y={240} w={590} h={330} t={tst + 0.05} pad={18} color={S.accent.green} /></Svg>
    </Cam>
    {s >= the && s < tsg && <Svg><g transform={`translate(0,${(1 - prog(s, the, 0.5)) * 300})`}><Character id="hd" x={330} y={850} R={130} L={HERDSMAN} pose={{ ...hp.pose, lookX: 0.8 }} impact={hp.impact} expr={{ e: "focused", at: the }} /></g></Svg>}
    {s < the ? <Tag x={70} y={70} text="TUESDAY 13 AUGUST" sub="5 DAYS AFTER THE ROBBERY" t={tt} cps={20} color={S.accent.gold} size={42} />
      : s < tst ? <Tag x={70} y={70} text={s < tsg ? "A LOCAL HERDSMAN" : "A SERGEANT AND A CONSTABLE"} sub={s < tsg ? "TIPS OFF THE POLICE" : "DRIVE UP THE LANE"} t={s < tsg ? the : tsg} cps={22} color={S.accent.cyan} size={42} />
      : <Tag x={70} y={70} text="THE FARM IS STILL STANDING" t={tst} cps={22} color={S.accent.green} size={42} />}
    <Stamp x={1420} y={820} t={tmk} text="'MARK' NEVER CAME" size={78} />
    {s >= tti && s < tsg && <Cap x={1200} y={880} t={tti} size={54} w={900}>“Men coming and going at that farm…”</Cap>}
  </AbsoluteFill>;
};

// ================= SC23 the discovery + Monopoly flashback =================
export const Sc23: React.FC = () => {
  const { s } = useSec(); const ti = W("Inside", 347), tsa = W("sacks", 349), twr = W("wrappers", 351), tsl = W("Sleeping", 352), tlo = W("lorry", 354), tmo = W("Monopoly", 356), trb = W("robbers", 358), tre = W("real", 362);
  const flash = s >= trb; const fz = s >= tmo + 0.05 && s < tmo + 0.95;
  const cam = flash ? camAt([{ t: trb, x: 960, y: 560, z: 1.08 }, { t: 364.2, x: 960, y: 560, z: 1.18 }], s)
    : camAt([{ t: 347.3, x: 760, y: 560, z: 1.0 }, { t: tsa - 0.3, x: 900, y: 560, z: 1.0 }, { t: tsa + 0.3, x: 1660, y: 760, z: 1.6 }, { t: twr - 0.3, x: 1660, y: 760, z: 1.6 }, { t: twr + 0.3, x: 960, y: 660, z: 1.7 }, { t: tsl - 0.3, x: 960, y: 660, z: 1.7 }, { t: tsl + 0.3, x: 120, y: 900, z: 1.45 }, { t: tlo - 0.3, x: 140, y: 900, z: 1.45 }, { t: tlo + 0.3, x: 960, y: 560, z: 1.0 }, { t: tmo - 0.2, x: 960, y: 560, z: 1.0 }, { t: tmo + 0.3, x: 960, y: 650, z: 2.1 }, { t: trb, x: 960, y: 650, z: 2.15 }], s);
  const lo = s >= tlo && s < tmo + 0.1;
  return <AbsoluteFill style={{ background: "#1a120c" }}>
    <AbsoluteFill style={sepia(flash)}><Cam keys={cam}><div style={{ filter: fz ? "saturate(0.55)" : undefined }}>{plate("GtrFarmIn")}
      <Svg>
        {!flash && <g opacity={prog(s, ti, 0.4)}><Character id="po23" x={240} y={600} R={80} L={POLICE} pose={P2.holdLook} expr={{ e: "shock", at: ti }} clipY={730} /><rect x={140} y={730} width={240} height={200} fill="#2a1a10" opacity={0} /></g>}
        {flash && [[GOODY, 640], [REYNOLDS, 820], [BIGGS, 1100], [EDWARDS, 1290]].map(([L, x], i) => <Character key={i} id={`fb${i}`} x={x as number} y={580} R={70} L={L as typeof REYNOLDS} pose={i % 2 ? P2.shrug : P2.deskRest} expr={{ e: Math.floor(s * 1.5 + i) % 3 === 0 ? "laugh" : "happy", at: trb + i * 0.4 }} clipY={700} />)}
        {/* wrappers on the table */}
        {[[620, 712], [700, 718], [1240, 714], [1320, 720], [1180, 724]].map(([x, y], i) => <rect key={i} x={x} y={y} width={48} height={14} fill="#e8d2a0" stroke={S.ink} strokeWidth={2} transform={`rotate(${(i - 2) * 14} ${x} ${y})`} />)}
        <g transform="translate(960,716) scale(1,0.42)"><Board w={240} glow={fz ? 1 : 0} /></g>
        {flash && [0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${880 + (i % 3) * 70},${700 + Math.floor(i / 3) * 20}) rotate(${i * 23}) scale(0.4)`}><Note w={110} /></g>)}
      </Svg>
      {!flash && <Svg><RingBox x={1580} y={760} w={380} h={160} t={tsa + 0.3} pad={6} sw={6} /><RingBox x={-230} y={920} w={440} h={170} t={tsl + 0.3} pad={6} sw={6} /><RingBox x={838} y={690} w={244} h={56} t={tmo + 0.3} pad={8} sw={5} /></Svg>}
    </div></Cam></AbsoluteFill>
    {!flash && <FreezeLook t={tmo + 0.05} t2={tmo + 0.95} />}
    {lo && <Svg><g transform={`translate(1500,300) scale(${popS(s, tlo)})`}><rect x={-260} y={-150} width={520} height={300} rx={16} fill="#1a2a3a" stroke="#f3ead6" strokeWidth={10} /><g transform="translate(0,110)"><Lorry w={380} color="#e8c21a" /></g></g></Svg>}
    {!flash && s >= tsa && <Tag x={70} y={880} key={`t${s >= tmo ? 4 : s >= tlo ? 3 : s >= tsl ? 2 : s >= twr ? 1 : 0}`} text={s >= tmo ? "A MONOPOLY BOARD" : s >= tlo ? "THE LORRY, PAINTED YELLOW" : s >= tsl ? "SLEEPING BAGS" : s >= twr ? "BANKNOTE WRAPPERS" : "POST OFFICE SACKS"} t={s >= tmo ? tmo : s >= tlo ? tlo : s >= tsl ? tsl : s >= twr ? twr : tsa} cps={24} color={s >= tmo ? S.accent.gold : S.accent.cyan} size={44} />}
    {flash && <Tag x={70} y={70} text="DAYS EARLIER" sub="PASSING THE TIME" t={trb} cps={20} color={S.accent.gold} size={40} />}
    {s >= tre && <Cap x={960} y={880} t={tre} size={54}>reportedly with real money from the train</Cap>}
  </AbsoluteFill>;
};

// ================= SC24 how fingerprints work =================
const Stage: React.FC<{ children: React.ReactNode; uv?: number }> = ({ children, uv = 0 }) => <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, ${uv > 0 ? "#2a1450" : "#10203a"} 0%, #04070e 80%)` }}>
  <svg width={1920} height={1080} style={{ position: "absolute" }}>{Array.from({ length: 20 }, (_, i) => <line key={i} x1={i * 100} y1={0} x2={i * 100} y2={1080} stroke="#47d7ff" strokeWidth={1} opacity={0.06} />)}{Array.from({ length: 11 }, (_, i) => <line key={i} x1={0} y1={i * 100} x2={1920} y2={i * 100} stroke="#47d7ff" strokeWidth={1} opacity={0.06} />)}</svg>{children}</AbsoluteFill>;
export const Sc24: React.FC = () => {
  const { s } = useSec(); const th = W("Here's", 364), tf = W("fingertips", 365), tba = W("barcode", 368), tre = W("records", 372), tma = W("Match", 375), tna = W("name", 376);
  const shift = prog(s, tre - 0.2, 0.6);
  return <Stage><Svg>
    <g transform={`translate(${700 - shift * 260},520) scale(${1 - shift * 0.25})`}><FingerPrint r={230} draw={prog(s, tf, 1.6, Easing.linear)} sw={9} /></g>
    {s > tba && s < tre && <g transform="translate(1250,520)">{Array.from({ length: 24 }, (_, i) => <rect key={i} x={-260 + i * 22} y={-150} width={[6, 12, 4, 10][i % 4]} height={300 * prog(s, tba + i * 0.02, 0.2)} fill="#9be8ff" />)}</g>}
    {s > tre && [0, 1, 2].map((i) => <g key={i} transform={`translate(${1250 + (1 - prog(s, tre + i * 0.15, 0.4)) * 600},${260 + i * 260})`}><rect x={-220} y={-100} width={440} height={200} rx={8} fill="#f3ead6" stroke={S.ink} strokeWidth={5} />
      <g transform="translate(-130,0)"><FingerPrint r={70} color="#3a4a6a" sw={4} /></g>{[0, 1, 2].map((j) => <rect key={j} x={-20} y={-50 + j * 40} width={200 - j * 40} height={12} fill="#b9ac90" />)}
      {i === 1 && s > tna && <text x={80} y={80} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill={S.accent.red}>NAME ✓</text>}</g>)}
    {s > tma && <path d={`M${700 - 260 + 180},520 L1030,520`} stroke={S.accent.green} strokeWidth={8} strokeDasharray="20 14" pathLength={1} style={{ strokeDasharray: `${prog(s, tma, 0.4)} 1` }} />}
  </Svg>
    {s >= th && s < tf + 1.8 && <Cap x={960} y={120} t={th} size={60} font="bold" color={S.accent.cyan}>WHY THAT MATTERED</Cap>}
    {s >= tf + 1.6 && s < tre && <Cap x={700} y={860} t={tf + 1.6} size={50} w={900}>a pattern no one else has… like a barcode</Cap>}
    {s >= tre && s < tma && <Tag x={70} y={70} text="POLICE RECORDS" sub="PRINTS OF KNOWN CRIMINALS" t={tre} cps={22} color={S.accent.cyan} size={42} />}
    <Stamp x={1250} y={900} t={tna} text="MATCH" color={S.accent.green} size={90} />
  </Stage>;
};
export const Sc24b: React.FC = () => {
  const { s } = useSec(); const tw = W("wiped", 377), th = W("hard", 380), tdk = W("doorknobs", 382), tk = W("ketchup", 383), tex = W("Experts", 385), tmb = W("belonged", 393);
  const wipe = interpolate(s, [tw, tw + 1.4], [-400, 2300], clamp); const uv = prog(s, tex, 0.5); const fz = s >= tk + 0.05 && s < tk + 0.95;
  return <Stage uv={uv}><Svg>
    <g transform="translate(560,700)"><circle r={110} fill="#c9a24a" stroke={S.ink} strokeWidth={8} /><circle r={70} fill="#e8c27a" /><rect x={-30} y={110} width={60} height={160} fill="#8a6a3a" stroke={S.ink} strokeWidth={6} />
      {s > tdk && <path d="M-60,-170 L-20,-130 L60,-220" stroke={S.accent.green} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={prog(s, tdk, 0.2)} />}</g>
    <g transform={`translate(1320,${880}) scale(${popS(s, tk - 0.4)})`}><Ketchup h={460} print={uv} /></g>
    {s > tex && <g transform="translate(900,940) scale(1,0.45)" opacity={uv}><Board w={300} /><g transform="translate(40,-30)"><FingerPrint r={50} color="#c79bff" sw={4} /></g></g>}
    {s > tw && s < tw + 1.6 && <g transform={`translate(${wipe},520) rotate(-10)`}><path d="M-160,-90 Q0,-130 160,-90 L180,90 Q0,130 -180,90 Z" fill="#e8e0c8" stroke={S.ink} strokeWidth={6} /><path d="M-120,-40 Q0,-60 120,-40 M-130,20 Q0,0 130,20" stroke="#b9ac90" strokeWidth={6} fill="none" /></g>}
    {s > tmb && [0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${300 + i * 440},${-200 + prog(s, tmb + i * 0.1, 0.4) * 420})`}><rect x={-110} y={-130} width={220} height={260} fill="#f3ead6" stroke={S.ink} strokeWidth={5} /><circle cx={0} cy={-30} r={56} fill="#2a2a30" /><rect x={-70} y={30} width={140} height={80} rx={30} fill="#2a2a30" /><text x={0} y={120} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={22} fill={S.ink}>KNOWN</text></g>)}
  </Svg>
    <Svg><RingBox x={1228} y={445} w={184} h={440} t={tk + 0.1} pad={12} /></Svg>
    {fz && <FreezeLook t={tk + 0.05} t2={tk + 0.95} />}
    {s >= tw && s < tdk && <Cap x={960} y={140} t={th} size={58}>wiping an entire house is hard</Cap>}
    {s >= tdk && s < tex && <Cap x={560} y={140} t={tdk} size={52} w={700} color="#9cff7a">remember the doorknobs…</Cap>}
    {s >= tk && s < tex && <Cap x={1320} y={140} t={tk} size={52} w={700} color="#ff8a7a">…forget the ketchup bottle</Cap>}
    {s >= tex && s < tmb && <Tag x={70} y={70} text="PRINTS THE GANG MISSED" sub="KETCHUP BOTTLE · MONOPOLY SET" t={tex} cps={22} color={S.accent.violet} size={42} />}
    {s >= tmb && <Cap x={960} y={880} t={tmb + 0.4} size={56}>many belonged to men the police already knew</Cap>}
  </Stage>;
};

// ================= SC25 the money trail: Bournemouth, Dorking, the receipt =================
export const Sc25a: React.FC = () => { const { s } = useSec(); const t0 = W("Meanwhile", 396); const bm = gxy(-1.88, 50.72), dk = gxy(-0.33, 51.23);
  return <AbsoluteFill style={{ background: "#b9c8c0" }}><Cam keys={camAt([{ t: 396.3, x: 2050, y: 1700, z: 0.8 }, { t: 399.2, x: bm[0] + 100, y: bm[1] - 60, z: 1.5 }], s)}><MapImg n="GtrMapGB" />
    <svg width={3840} height={2160} style={{ position: "absolute", overflow: "visible" }}><g transform={`translate(${bm[0]},${bm[1]}) scale(${popS(s, 397.8) * 2})`}><Pin /></g><g transform={`translate(${dk[0]},${dk[1]}) scale(1.4)`} opacity={0.4}><Pin c="#888" /></g></svg></Cam>
    <Tag x={70} y={70} text="THE MONEY TRAIL" t={t0} cps={20} color={S.accent.gold} size={44} /></AbsoluteFill>; };
const Garages: React.FC = () => <Svg>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#0a1022" />{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={random(`gs${i}`) * 1920} cy={random(`gsy${i}`) * 260} r={1.3} fill="#fff" opacity={0.6} />)}
  <rect x={-100} y={300} width={2200} height={560} fill="#5a3a2e" stroke={S.ink} strokeWidth={6} />{Array.from({ length: 28 }, (_, i) => <line key={i} x1={-100} y1={320 + i * 20} x2={2100} y2={320 + i * 20} stroke="#3a2418" strokeWidth={2} opacity={0.5} />)}
  {[200, 760, 1320].map((x, i) => <g key={i}><rect x={x} y={460} width={420} height={400} fill={i === 1 ? "#2e4a3a" : "#3a3a40"} stroke={S.ink} strokeWidth={6} />{Array.from({ length: 9 }, (_, j) => <line key={j} x1={x} y1={460 + j * 44} x2={x + 420} y2={460 + j * 44} stroke="#000" strokeWidth={3} opacity={0.35} />)}<text x={x + 210} y={440} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={32} fill="#e8e0c8">{i + 1}</text></g>)}
  <rect x={-100} y={860} width={2200} height={300} fill="#1e1e22" />
  <g transform="translate(1820,860)"><rect x={-8} y={-560} width={16} height={560} fill="#222" /><path d="M-8,-560 L-80,-560 L-80,-540" stroke="#222" strokeWidth={10} fill="none" /><ellipse cx={-80} cy={-520} rx={30} ry={16} fill="#ffe9a0" /><path d="M-110,-510 L-240,0 L80,0 L-50,-510 Z" fill="#ffe9a0" opacity={0.12} /></g>
</Svg>;
export const Sc25b: React.FC = () => {
  const { s } = useSec(); const tb = W("Bournemouth", 399), tca = W("called", 403), tco = W("Roger", 405), tfi = W("first", 408);
  const ep = usePose2([{ t: tb, p: "idle" }, { t: tca, p: "holdLook" }]);
  return <AbsoluteFill style={{ background: "#0a1022" }}><Cam keys={camAt([{ t: 399, x: 900, y: 600, z: 1.0 }, { t: tco - 0.3, x: 820, y: 620, z: 1.08 }, { t: tco + 0.4, x: 1080, y: 600, z: 1.2 }, { t: 410.8, x: 1080, y: 600, z: 1.25 }], s)}><Garages />
    <Svg><Character id="eth" x={330} y={720} R={100} L={ETHEL} pose={ep.pose} impact={ep.impact} expr={{ e: s > tca ? "focused" : "worried", at: tb }} clipY={900}
      prop={s > tca ? <g transform="translate(-6,-40) rotate(-20)"><rect x={-12} y={-50} width={24} height={100} rx={10} fill="#1a1a1a" stroke={S.ink} strokeWidth={4} /></g> : undefined} />
      {s > tco - 0.2 && <><Character id="cor" x={970} y={720} R={92} L={CORDREY} pose={s > tfi ? P2.slump : P2.recoil} expr={{ e: s > tfi ? "sad" : "shock", at: tco }} clipY={900} /><Character id="po25" x={1200} y={700} R={92} L={POLICE} pose={P2.point} expr={{ e: "angry", at: tco }} clipY={900} /></>}
      <rect x={-100} y={880} width={2200} height={300} fill="#1e1e22" /></Svg></Cam>
    {s < tco ? <Tag x={70} y={70} text="ETHEL CLARK" sub="BOURNEMOUTH · RENTS OUT GARAGES" t={tb} cps={22} color={S.accent.cyan} size={42} /> : <Tag x={70} y={70} text="ROGER CORDREY" sub="THE MAN WHO RIGGED THE SIGNAL" t={tco} cps={22} color={S.accent.red} size={42} />}
    <Stamp x={1420} y={260} t={tfi} text="FIRST ARREST" size={90} />
  </AbsoluteFill>;
};
export const Sc25c: React.FC = () => { const { s } = useSec(); const t0 = W("Two", 410), tst = W("stuffed", 413); const dk = gxy(-0.33, 51.23);
  return <AbsoluteFill style={{ background: "#b9c8c0" }}><Cam keys={camAt([{ t: 410.6, x: dk[0] - 300, y: dk[1] + 60, z: 1.3 }, { t: 412.4, x: dk[0], y: dk[1] - 40, z: 2.0 }, { t: 417.2, x: dk[0], y: dk[1] - 40, z: 2.1 }], s)}><MapImg n="GtrMapGB" />
    <svg width={3840} height={2160} style={{ position: "absolute", overflow: "visible" }}><g transform={`translate(${dk[0]},${dk[1]}) scale(${popS(s, t0 + 0.6) * 1.5})`}><Pin /></g>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${dk[0] - 80 + i * 70},${dk[1] + 60}) scale(${popS(s, tst + i * 0.12) * 0.7})`}><Sack w={80} tone="#7a6a4a" label={false} /></g>)}
      <text x={dk[0] + 40} y={dk[1] + 20} fontFamily="Montserrat" fontWeight={900} fontSize={32} fill={S.ink}>DORKING</text></svg></Cam>
    <Tag x={70} y={70} text="TWO DAYS LATER" sub="WALKERS NEAR DORKING FIND BAGS" t={t0} cps={22} color={S.accent.gold} size={42} />
    <Slam x={1300} y={300} t={W("hundred", 414)} size={130} color={S.accent.gold}>£100,000+</Slam></AbsoluteFill>; };
export const Sc25d: React.FC = () => {
  const { s } = useSec(); const tr = W("receipt", 417), th = W("Herr", 420), tb = W("Brian", 422), tc = W("clerk", 423);
  const LINE = "Herr u. Frau Field"; const m = measureText({ text: LINE, fontFamily: "Kalam", fontWeight: "700", fontSize: 58 }); const lx = 420, ly = 520;
  return <BlackCard tint="#1a1610">
    <div style={{ position: "absolute", left: 300, top: 200, width: 760, height: 660, transform: `rotate(-3deg) scale(${popS(s, tr - 0.3)})`, background: "#f6f0de", border: `5px solid ${S.ink}`, boxShadow: "0 20px 50px rgba(0,0,0,0.7)" }}>
      <div style={{ position: "absolute", left: 40, top: 40, fontFamily: "serif", fontWeight: 900, fontSize: 52, color: S.ink, letterSpacing: 6 }}>HOTEL</div>
      <div style={{ position: "absolute", left: 40, top: 110, fontFamily: S.bold, fontWeight: 800, fontSize: 22, color: "#7a6a50" }}>GERMANY · RECHNUNG / RECEIPT</div>
      {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 40, top: 440 + i * 46, width: 660 - (i % 2) * 160, height: 10, background: "#c9bc9e", borderRadius: 4 }} />)}
      <div style={{ position: "absolute", left: lx - 300, top: ly - 200, fontFamily: S.hand, fontWeight: 700, fontSize: 58, color: "#1a2a6a", whiteSpace: "nowrap" }}>{LINE}</div>
    </div>
    <Svg><RingBox x={lx} y={ly + 4} w={m.width} h={72} t={th + 0.2} pad={10} /></Svg>
    {s >= tb && <Svg><g transform={`translate(${(1 - prog(s, tb - 0.2, 0.5)) * 500},0)`}><Character id="fld25" x={1460} y={700} R={150} L={FIELD} pose={P2.shrug} expr={{ e: "worried", at: tb }} sweat /></g></Svg>}
    {s >= tb && <Tag x={1150} y={880} text="BRIAN FIELD" sub="THE CLERK WHO HELPED BUY THE FARM" t={tb} cps={22} color={S.accent.red} size={42} />}
  </BlackCard>;
};
