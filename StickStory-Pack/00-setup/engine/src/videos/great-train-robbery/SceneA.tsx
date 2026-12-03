// Great Train Robbery - scenes 0:00-2:34 (cold open, title, the train, the gang, the plan).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile } from "remotion";
import { Cam, clamp, Depth, Flash, FreezeLook, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, P2, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { BlackCard, Board, HouseIcon, MoneyPile, Note, Paper, Sack, Signal, Slam, Stamp, Stopwatch, Track, Train } from "./Props";
import { BIGGS, Cap, camAt, DET, EDWARDS, FIELD, GOODY, JAMES, MASK, plate, popS, POSTMAN, REYNOLDS, Roll, StatCard, Svg, vis, W, WILSON } from "./Common";
import { gxy, GB_LINE } from "./Maps";

// ---------- shared: the country railway ----------
export const Country: React.FC<{ dawn?: boolean; children?: React.ReactNode; front?: React.ReactNode; track?: boolean; tiles?: number[] }> = ({ dawn, children, front, track = true, tiles = [0] }) => <>
  <Depth d={2.6}>{tiles.map((o) => <div key={o} style={{ position: "absolute", left: o, top: 0 }}>{plate(dawn ? "GtrSkyDawn" : "GtrSky")}</div>)}</Depth>
  {tiles.map((o) => <div key={o} style={{ position: "absolute", left: o, top: 0 }}>{plate(dawn ? "GtrLandDawn" : "GtrLand")}</div>)}
  <Svg>{track && <Track x0={-8000} x1={6000} y={760} />}{children}</Svg>
  {front}
  <Depth d={0.7}>{plate("GtrFg")}</Depth>
</>;
export const Sparks: React.FC<{ x: number; y: number; on: boolean; seed?: string }> = ({ x, y, on, seed = "sp" }) => { const { s } = useSec(); if (!on) return null;
  return <g>{Array.from({ length: 16 }, (_, i) => { const ph = (s * 3 + random(seed + i)) % 1; const a = -2.6 - random(seed + "a" + i) * 0.9; const d = ph * (60 + random(seed + "d" + i) * 80);
    return <line key={i} x1={x + Math.cos(a) * d} y1={y + Math.sin(a) * d * 0.6} x2={x + Math.cos(a) * (d + 14)} y2={y + Math.sin(a) * (d + 14) * 0.6} stroke={i % 2 ? "#ffd27a" : "#fff3c4"} strokeWidth={3} opacity={1 - ph} />; })}</g>; };

// ================= SC01 cold open: the train and the red signal =================
const T_RED = W("signal", 8) + 0.55, T_BRAKE = W("brakes", 10), T_STOP = W("stops", 12);
const V = 300, X_BRAKE = 1150, BT = (T_STOP + 0.6) - T_BRAKE;
const nose = (s: number) => s < T_BRAKE ? X_BRAKE - V * (T_BRAKE - s) : X_BRAKE + V * (Math.min(s - T_BRAKE, BT) - Math.min(s - T_BRAKE, BT) ** 2 / (2 * BT));
export const Sc01: React.FC = () => {
  const { s } = useSec(); const n = nose(s); const braking = s > T_BRAKE && s < T_BRAKE + BT;
  const cam = camAt([{ t: 0, x: (q) => nose(q) - 420, y: 560, z: 1 }, { t: T_RED - 0.9, x: (q) => nose(q) - 420, y: 560, z: 1 }, { t: T_RED - 0.2, x: 1570, y: 330, z: 1.75 }, { t: T_BRAKE - 0.4, x: 1575, y: 330, z: 1.8 },
    { t: T_BRAKE + 0.2, x: (q) => nose(q) - 300, y: 650, z: 1.45 }, { t: T_STOP, x: (q) => nose(q) - 300, y: 650, z: 1.45 }, { t: T_STOP + 0.9, x: 1000, y: 560, z: 1.0 }, { t: 15.6, x: 1040, y: 560, z: 1.06 }], s);
  return <AbsoluteFill style={{ background: "#040816" }}>
    <Cam keys={cam}>
      <Country tiles={[-7200, -4800, -2400, 0]}>
        <g transform="translate(1600,744)"><Signal state={s >= T_RED ? "red" : "green"} /></g>
        <g transform={`translate(${n},760) translate(0,${braking ? Math.sin(s * 40) * 1.5 : 0})`}><Train dist={n} cars={4} /></g>
        <Sparks x={n - 60} y={752} on={braking} /><Sparks x={n - 500} y={752} on={braking} seed="sp2" />
      </Country>
    </Cam>
    <Tag x={70} y={70} text="8 AUGUST 1963" sub="3:00 AM · ENGLISH COUNTRYSIDE" t={0.5} cps={18} color={S.accent.gold} size={42} />
    {s > T_BRAKE && s < T_STOP + 1.4 && <Cap x={960} y={880} t={T_BRAKE} t2={T_STOP + 1.2} size={46} font="bold" color="#ffd27a">SCREEEECH…</Cap>}
  </AbsoluteFill>;
};

// ================= SC02 the haul (money stage) =================
const Glove: React.FC<{ w?: number }> = ({ w = 1 }) => <g transform={`scale(${w})`}><path d="M-60,80 L-60,-10 Q-60,-40 -40,-40 L-40,-110 Q-40,-128 -22,-128 Q-4,-128 -4,-110 L-4,-130 Q-4,-148 14,-148 Q32,-148 32,-130 L32,-112 Q32,-130 50,-130 Q68,-130 68,-112 L68,-40 Q86,-60 98,-46 Q108,-34 92,-10 L60,60 L60,80 Z" fill="#3a3a44" stroke={S.ink} strokeWidth={8} strokeLinejoin="round" /><rect x={-66} y={66} width={132} height={40} rx={10} fill="#2a2a32" stroke={S.ink} strokeWidth={7} /><path d="M-30,-20 L-30,40 M0,-30 L0,40 M30,-20 L30,40" stroke="#4a4a56" strokeWidth={5} /></g>;
export const Sc02: React.FC = () => {
  const { s } = useSec(); const t0 = W("Thirty", 15), tm = W("million", 16), t50 = W("fifty", 19), tb = W("biggest", 22), tg = W("gloves", 25);
  const n = Math.round(interpolate(s, [tm - 0.6, tm + 0.8], [0, 34], { ...clamp, easing: Easing.out(Easing.cubic) })); const down = prog(s, tg - 0.3, 0.5);
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 60%, #12301f 0%, #050d08 75%)" }}>
    <Svg><g transform={`translate(1220,${830 + down * 600})`}><MoneyPile n={n} w={150} seed="hl" /></g>
      <g transform={`translate(420,470) scale(${popS(s, t0)})`} opacity={1 - down}><Stopwatch r={190} frac={interpolate(s, [t0, t0 + 1.6], [0, 0.5], clamp)} label="30 MIN" /></g>
      {s > tg && <g transform={`translate(960,${560 - (1 - prog(s, tg, 0.4)) * 80}) scale(${popS(s, tg) * 1.6})`}><Glove /></g>}
    </Svg>
    {s < tg && <div style={{ position: "absolute", left: 760, top: 160, width: 1000, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 150, color: "#fff", WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 10px 0 #000", opacity: prog(s, tm - 0.7, 0.2) }}>
      <Roll from={0} to={2500000} t={tm - 0.7} d={1.3} pre="£" /></div>}
    {s >= t50 && s < tg && <Cap x={1260} y={360} t={t50} size={58} color={S.accent.gold}>≈ £50 MILLION IN TODAY'S MONEY</Cap>}
    {s >= tb && s < tg && <Cap x={420} y={760} t={tb} size={60} w={700}>Britain's biggest robbery ever</Cap>}
    {s > tg && <Cap x={960} y={840} t={tg + 0.3} size={64} font="bold">NO FINGERPRINTS?</Cap>}
  </AbsoluteFill>;
};

// ================= SC03 police knew their names / clue not on the train =================
const MiniHead: React.FC<{ L: typeof REYNOLDS; x: number; y: number; id: string }> = ({ L, x, y, id }) => <g transform={`translate(${x},${y})`}><Character id={id} x={0} y={60} R={46} L={L} pose={P2.idle} expr={{ e: "neutral", at: -9 }} /></g>;
export const Sc03: React.FC = () => {
  const { s } = useSec(); const tn = W("names", 30), tc = W("clue", 32), tw = W("wasn't", 32);
  const cam = camAt([{ t: 28.8, x: 900, y: 520, z: 1.0 }, { t: tc - 0.2, x: 960, y: 400, z: 1.18 }, { t: tc + 0.6, x: 1180, y: 380, z: 1.5 }, { t: 35.3, x: 1190, y: 380, z: 1.55 }], s);
  const det = usePose2([{ t: 28.8, p: "deskRest" }, { t: tn, p: "point" }]); const ex = useExpr2([{ t: 28.8, e: "focused" }, { t: tn, e: "smirk" }]);
  const faces = [REYNOLDS, BIGGS, WILSON, GOODY]; const flip = (i: number) => interpolate(s, [tn + i * 0.12, tn + i * 0.12 + 0.25], [1, -1], clamp);
  return <AbsoluteFill style={{ background: "#1a120c" }}>
    <Cam keys={cam}>{plate("GtrOffice")}
      <Svg>
        {faces.map((L, i) => { const x = 600 + i * 150, y = 140; const f = flip(i); return <g key={i} transform={`translate(${x + 60},${y + 80}) scale(${Math.abs(f)},1) translate(${-60},${-80})`}>
          <rect x={0} y={0} width={120} height={160} fill="#f1e6cc" stroke={S.ink} strokeWidth={4} /><rect x={8} y={8} width={104} height={110} fill={f > 0 ? "#2a2a30" : "#c9c2b0"} />
          {f > 0 ? <text x={60} y={86} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={70} fill="#c9c2b0">?</text> : <g><svg x={8} y={8} width={104} height={110} overflow="hidden"><MiniHead L={L} x={52} y={8} id={`mh${i}`} /></svg></g>}
          <circle cx={60} cy={4} r={8} fill="#c0392b" stroke={S.ink} strokeWidth={2} /></g>; })}
        {/* train photo on the board */}
        <g transform="translate(1300,450) rotate(4)"><rect x={-130} y={-90} width={260} height={180} fill="#f1e6cc" stroke={S.ink} strokeWidth={4} /><rect x={-118} y={-78} width={236} height={140} fill="#2a3a4a" />
          <g transform="translate(90,40) scale(0.2)"><Train dist={0} cars={2} lit={false} head={false} label={false} /></g><circle cx={0} cy={-86} r={8} fill="#c0392b" stroke={S.ink} strokeWidth={2} />
          {s > tw && <path d="M-110,-70 L110,60 M110,-70 L-110,60" stroke={S.accent.red} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - prog(s, tw, 0.35)} />}</g>
        <Character id="det3" x={1480} y={640} R={92} L={DET} pose={det.pose} impact={det.impact} expr={ex} clipY={770} />
      </Svg>
    </Cam>
    {s >= tn && s < tc && <Cap x={960} y={900} t={tn} size={56}>within weeks, police knew their names</Cap>}
  </AbsoluteFill>;
};
export const Sc04: React.FC = () => { const { s } = useSec(); const te = W("empty", 35);
  return <AbsoluteFill style={{ background: "#050a18" }}><Cam keys={camAt([{ t: 34.7, x: 960, y: 560, z: 1 }, { t: 38.8, x: 980, y: 470, z: 1.22 }], s)}>{plate("GtrFarmNight")}</Cam>
    <Tag x={70} y={860} text="AN EMPTY FARMHOUSE" sub="27 MILES AWAY" t={te} cps={18} color={S.accent.gold} size={42} /></AbsoluteFill>; };

// ================= SC05 title card =================
export const Sc05: React.FC = () => {
  const { s } = useSec(); const t0 = W("This", 38), th = W("heist", 41), ts = W("sentence", 44), tj = W("job", 45), tg = W("game", 47), tc = W("crashing", 48);
  const up = prog(s, th, 0.6); const crash = s > tc ? interpolate(s, [tc, tc + 0.6], [0, 1], clamp) : 0; const shake = s > tc && s < tc + 0.5 ? Math.sin(s * 70) * 10 * (tc + 0.5 - s) : 0;
  const items: [number, string, React.ReactNode][] = [[ts, "ONE CARELESS SENTENCE", <g><path d="M-90,-60 Q-90,-90 -60,-90 L60,-90 Q90,-90 90,-60 L90,10 Q90,40 60,40 L-10,40 L-50,80 L-40,40 L-60,40 Q-90,40 -90,10 Z" fill="#fffdf4" stroke={S.ink} strokeWidth={7} /><text x={0} y={-12} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={56} fill={S.ink}>"…"</text></g>],
    [tj, "ONE UNFINISHED JOB", <g><rect x={-30} y={-20} width={60} height={110} rx={8} fill="#c0392b" stroke={S.ink} strokeWidth={6} transform="rotate(20)" /><rect x={-6} y={-90} width={12} height={90} fill="#e8d2a0" stroke={S.ink} strokeWidth={4} transform="rotate(20)" /><circle cx={-24} cy={-90} r={16} fill="#2a2a2a" stroke={S.ink} strokeWidth={4} /><path d="M-30,-110 q-6,-12 2,-22" stroke="#888" strokeWidth={4} fill="none" /></g>],
    [tg, "ONE BOARD GAME", <g transform="rotate(-8) scale(0.5)"><Board w={300} /></g>]];
  return <BlackCard tint="#141018"><div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${shake}px)` }}>
    <div style={{ position: "absolute", left: 0, width: 1920, top: 360 - up * 230, textAlign: "center", transform: `scale(${popS(s, t0) * (1 - up * 0.3)})` }}>
      <div style={{ fontFamily: S.hand, fontWeight: 700, fontSize: 46, color: S.accent.gold }}>THE STORY OF</div>
      <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 150, color: "#fff", WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 10px 0 #000, 0 0 60px rgba(255,194,61,0.35)", lineHeight: 1 }}>THE GREAT TRAIN ROBBERY</div></div>
    <Svg>{items.map(([t, , icon], i) => <g key={i} transform={`translate(${480 + i * 480},${620 + crash * (200 + i * 60)}) rotate(${crash * (i - 1) * 18}) scale(${popS(s, t)})`}>{icon}</g>)}</Svg>
    {items.map(([t, lab], i) => s >= t && <div key={i} style={{ position: "absolute", left: 480 + i * 480 - 220, top: 760 + crash * (200 + i * 60), width: 440, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: "#fff", opacity: prog(s, t, 0.25) * (1 - crash) }}>{lab}</div>)}
  </div><Flash t={tc + 0.05} d={0.3} color="255,80,60" max={0.25} /></BlackCard>;
};

// ================= SC06 the route on the map =================
const MapImg: React.FC<{ n: string }> = ({ n }) => <Img src={staticFile(`great-train-robbery/${n}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: 3840, height: 2160 }} />;
export const routeAt = (u: number): [number, number] => { const pts = GB_LINE.map(([lo, la]) => gxy(lo, la)); const seg: number[] = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
  let rem = u * tot; for (let i = 0; i < seg.length; i++) { if (rem <= seg[i]) { const f = rem / seg[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; } rem -= seg[i]; } return pts[pts.length - 1]; };
export const Sc06: React.FC = () => {
  const { s } = useSec(); const a = 51.06, b = 57.5; const u = interpolate(s, [a + 0.5, a + 4.6], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const gl = gxy(-4.25, 55.86), ld = gxy(-0.13, 51.51); const pts = Array.from({ length: 80 }, (_, i) => routeAt((i / 79) * u));
  const cam = camAt([{ t: a, x: gl[0] + 100, y: gl[1] + 120, z: 1.05 }, { t: a + 4.6, x: (gl[0] + ld[0]) / 2 + 40, y: (gl[1] + ld[1]) / 2, z: 0.62 }, { t: b, x: (gl[0] + ld[0]) / 2 + 60, y: (gl[1] + ld[1]) / 2, z: 0.66 }], s);
  const [tx, ty] = routeAt(u);
  return <AbsoluteFill style={{ background: "#b9c8c0" }}><Cam keys={cam}><MapImg n="GtrMapGB" />
    <svg width={3840} height={2160} style={{ position: "absolute", left: 0, top: 0 }}>
      <path d={"M" + pts.map((p) => p.join(",")).join(" L")} stroke={S.accent.red} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 4px 4px rgba(0,0,0,0.4))" }} />
      <g transform={`translate(${tx},${ty})`}><circle r={30} fill={S.accent.red} opacity={0.3} /><rect x={-26} y={-16} width={52} height={32} rx={8} fill="#7a1f22" stroke={S.ink} strokeWidth={5} /><rect x={-16} y={-8} width={12} height={10} fill="#ffd98a" /><rect x={4} y={-8} width={12} height={10} fill="#ffd98a" /></g>
    </svg></Cam>
    <Tag x={70} y={70} text="GLASGOW → LONDON" sub="EVERY NIGHT" t={a + 0.3} cps={18} color={S.accent.red} size={42} />
  </AbsoluteFill>;
};

// ================= SC07 travelling post office -> HVP coach =================
export const Sc07: React.FC = () => {
  const { s } = useSec(); const a = 55.6, tr = W("Right", 62), th = W("HVP", 65), tv = W("High", 67), tc = W("Cash", 69), tn = W("normal", 70), tb = W("bank", 74), t7 = W("seventh", 79), tbw = W("between", 79), tk = W("Someone", 85);
  const cam = camAt([{ t: a, x: 640, y: 480, z: 1.08 }, { t: tr - 0.2, x: 760, y: 480, z: 1.15 }, { t: tr + 0.7, x: 1640, y: 440, z: 1.35 }, { t: th - 0.1, x: 1700, y: 380, z: 1.75 }, { t: tv + 1.2, x: 1700, y: 400, z: 1.7 }, { t: tc + 0.5, x: 1600, y: 480, z: 1.3 }, { t: tk, x: 1620, y: 500, z: 1.35 }, { t: 86.8, x: 1700, y: 600, z: 1.6 }], s);
  const sortA = Math.floor(s * 1.6) % 2 === 0, sortB = Math.floor(s * 1.4 + 0.5) % 2 === 0;
  const fz = s >= th + 0.05 && s < th + 0.95; const dark = interpolate(s, [tk - 0.2, tk + 0.4], [0, 0.6], clamp);
  return <AbsoluteFill style={{ background: "#1a140e" }}>
    <Cam keys={cam}><div style={{ filter: fz ? "saturate(0.55)" : undefined }}>{plate("GtrCoach")}
      <Svg>
        {/* HVP secure section */}
        <g transform="translate(1440,190)"><rect x={0} y={0} width={500} height={600} fill="#2a2420" stroke={S.ink} strokeWidth={8} />
          {[[60, 520], [170, 530], [300, 520], [420, 530], [110, 440], [240, 450], [370, 440]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y})`}><Sack w={110} /></g>)}
          {Array.from({ length: 11 }, (_, i) => <rect key={i} x={20 + i * 44} y={10} width={8} height={580} fill="#6a6e74" stroke={S.ink} strokeWidth={2} />)}
          <rect x={150} y={90} width={200} height={84} rx={8} fill="#c9a24a" stroke={S.ink} strokeWidth={6} /><text x={250} y={152} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={56} fill={S.ink}>H.V.P.</text>
          {s > tc && [0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${120 + i * 70},${300 - prog(s, tc + i * 0.06, 0.4) * 60}) rotate(${(i - 2) * 9}) scale(${popS(s, tc + i * 0.06)})`}><Note w={110} /></g>)}
        </g>
        <RingBox x={1590} y={280} w={200} h={84} t={th + 0.08} pad={10} />
        {/* sorting table in front of two postmen */}
        <Character id="pm1" x={330} y={640} R={78} L={POSTMAN} pose={sortA ? P2.point : { ...P2.idle, rs: 120, re: -40, rh: "open" }} expr={{ e: "focused", at: -9 }} clipY={790} />
        <Character id="pm2" x={900} y={640} R={78} L={{ ...POSTMAN, hair: "bald" }} pose={sortB ? { ...P2.point, lookX: -0.6 } : { ...P2.idle, ls: 120, le: -40 }} expr={{ e: "neutral", at: -9 }} clipY={790} />
        <rect x={80} y={770} width={1100} height={40} fill="#5a3a24" stroke={S.ink} strokeWidth={6} /><rect x={80} y={810} width={1100} height={200} fill="#3a2418" />
        {[200, 380, 640, 860, 1040].map((x, i) => <rect key={i} x={x} y={748} width={70} height={24} fill="#efe6cc" stroke={S.ink} strokeWidth={3} transform={`rotate(${(i % 2 ? 6 : -5)} ${x} 760)`} />)}
        {/* "someone knew" - a watching silhouette in the window */}
        {s > tk && <g opacity={prog(s, tk, 0.4)}><circle cx={1980} cy={672} r={34} fill="#050608" /><rect x={1946} y={700} width={68} height={60} rx={20} fill="#050608" /></g>}
      </Svg></div>
    </Cam>
    <AbsoluteFill style={{ background: `rgba(0,0,0,${dark})` }} />
    <FreezeLook t={th + 0.05} t2={th + 0.95} />
    {s < tr && <Tag x={70} y={860} text="TRAVELLING POST OFFICE" sub="A SORTING OFFICE ON WHEELS" t={a + 0.2} cps={20} color={S.accent.gold} size={40} />}
    {s >= tv - 0.1 && s < tv + 1.6 && <Cap x={1480} y={170} t={tv} size={50} w={760}>HIGH VALUE PACKAGES</Cap>}
    <StatCard x={70} y={70} t={tn} t2={tbw - 0.2} big={<Roll from={0} to={300000} t={tn + 0.2} pre="£" />} label="ON A NORMAL NIGHT" />
    {s >= tb && s < t7 && <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(1500,300) scale(${popS(s, tb)})`}><Paper w={300} h={300} lines={0} rot={6}>
      <rect x={-150} y={-150} width={300} height={70} fill={S.accent.red} /><text x={0} y={-100} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={36} fill="#fff">AUGUST 1963</text>
      <text x={0} y={30} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={120} fill={S.ink}>5</text><text x={0} y={100} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={34} fill={S.accent.red}>BANK HOLIDAY</text></Paper></g></svg>}
    <StatCard x={70} y={70} t={tbw} t2={tk - 0.1} color={S.accent.red} w={640} big={<span style={{ color: "#ff6a5a" }}>£2.5–3 MILLION</span>} label="ON 7 AUGUST 1963" />
    {s >= tk && <Cap x={960} y={860} t={tk + 0.1} size={64}>Someone knew that.</Cap>}
  </AbsoluteFill>;
};

// ================= SC08 the gang =================
export const Sc08: React.FC = () => {
  const { s } = useSec(); const tr = W("Bruce", 86), tg = W("Goody", 91), tw = W("Wilson", 91), te = W("Edwards", 91), tj = W("Roy", 91), tt = W("ten", 95), tb = W("Ronnie", 96);
  const cam = camAt([{ t: 86.4, x: 960, y: 560, z: 1.3 }, { t: tg - 0.3, x: 960, y: 540, z: 1.35 }, { t: tg + 0.4, x: 900, y: 560, z: 1.0 }, { t: tb - 0.2, x: 960, y: 560, z: 0.98 }, { t: tb + 0.5, x: 1340, y: 560, z: 1.25 }, { t: 101.2, x: 1360, y: 560, z: 1.3 }], s);
  const rey = usePose2([{ t: 86, p: "idle" }, { t: tr, p: "shrug" }, { t: tr + 1.6, p: "deskRest" }]);
  const pal: [typeof GOODY, number, number, string][] = [[GOODY, 470, tg, "g"], [WILSON, 700, tw, "w"], [EDWARDS, 1220, te, "e"], [JAMES, 1450, tj, "j"]];
  const curTag = s >= tb ? ["RONNIE BIGGS", "A SMALL-TIME CROOK", tb] : s >= tt ? ["+ ABOUT TEN OTHERS", "", tt] : s >= tj ? ["ROY JAMES", "RACING DRIVER", tj] : s >= te ? ["BUSTER EDWARDS", "", te] : s >= tw ? ["CHARLIE WILSON", "", tw] : s >= tg ? ["GORDON GOODY", "", tg] : ["BRUCE REYNOLDS", "THE LEADER · LONDON THIEF", tr];
  return <AbsoluteFill style={{ background: "#120a08" }}>
    <Cam keys={cam}>{plate("GtrDen")}
      <Svg>
        {s > tt && Array.from({ length: 6 }, (_, i) => <g key={i} opacity={prog(s, tt + i * 0.05, 0.3) * 0.85}><circle cx={300 + i * 260} cy={430} r={52} fill="#0c0806" /><rect x={240 + i * 260} y={480} width={120} height={160} rx={40} fill="#0c0806" /></g>)}
        {pal.map(([L, x, t, id]) => s >= t && <g key={id} transform={`translate(${x},${640}) scale(${popS(s, t)}) translate(${-x},${-640})`}><Character id={`g8${id}`} x={x} y={620} R={78} L={L} pose={P2.deskRest} expr={{ e: id === "j" ? "smirk" : "neutral", at: t }} clipY={735} /></g>)}
        <Character id="rey8" x={960} y={590} R={96} L={REYNOLDS} pose={rey.pose} impact={rey.impact} expr={{ e: "smirk", at: tr }} clipY={735} />
        {s >= tb && <g transform={`translate(1680,640) scale(${popS(s, tb)}) translate(-1680,-640)`}><Character id="big8" x={1680} y={620} R={82} L={BIGGS} pose={P2.shrug} expr={{ e: "happy", at: tb }} clipY={735} /></g>}
      </Svg>
    </Cam>
    <Tag key={curTag[0] as string} x={70} y={880} text={curTag[0] as string} sub={(curTag[1] as string) || undefined} t={curTag[2] as number} cps={22} color={S.accent.gold} size={42} />
  </AbsoluteFill>;
};
export const Sc08b: React.FC = () => {
  const { s } = useSec(); const ta = W("According", 100), tu = W("Ulsterman", 104), td = W("disputed", 107);
  return <BlackCard tint="#101820"><Svg>
    <g transform={`translate(960,${620 + (1 - prog(s, ta, 0.8)) * 40})`} opacity={prog(s, ta, 0.8)}><ellipse cx={0} cy={-260} rx={110} ry={120} fill="#05070a" /><path d="M-90,-330 L90,-330 L130,-300 L-130,-300 Z" fill="#05070a" /><rect x={-200} y={-150} width={400} height={420} rx={120} fill="#05070a" />
      <ellipse cx={0} cy={-260} rx={130} ry={140} fill="none" stroke="#47d7ff" strokeWidth={3} opacity={0.35} /></g>
    {s > tu && <text x={960} y={420} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={220} fill={S.accent.gold} opacity={prog(s, tu, 0.3)} style={{ filter: "drop-shadow(0 0 30px #ffc23d)" }}>?</text>}
  </Svg>
    <Tag x={70} y={860} text="'THE ULSTERMAN'" sub="THE INSIDE MAN" t={tu} cps={18} color={S.accent.cyan} size={44} />
    {s >= td && <Cap x={1400} y={880} t={td} size={50} w={800}>who he really was is still disputed</Cap>}
  </BlackCard>;
};

// ================= SC09 the plan on the chalkboard =================
const Chalk: React.FC<{ x: number; y: number; t: number; size?: number; children: React.ReactNode; color?: string }> = ({ x, y, t, size = 40, children, color = "#eef3ea" }) => { const { s } = useSec(); if (s < t) return null;
  const p = prog(s, t, 0.5, Easing.linear); return <div style={{ position: "absolute", left: x, top: y, fontFamily: S.hand, fontWeight: 700, fontSize: size, color, whiteSpace: "nowrap", clipPath: `inset(0 ${100 - p * 100}% 0 0)`, textShadow: "0 0 2px rgba(255,255,255,0.4)" }}>{children}</div>; };
export const Sc09: React.FC = () => {
  const { s } = useSec(); const tp = W("plan", 108), tst = W("stop", 110), t3 = W("three", 113), q1 = W("How", 115), q2 = W("How", q1 + 0.5), q3 = W("where", 118), a1 = W("rig", 122), a2 = W("Biggs", 124), a3 = W("farm", 126);
  const cam = camAt([{ t: 109, x: 1250, y: 420, z: 1.2 }, { t: t3, x: 1420, y: 360, z: 1.55 }, { t: 128.6, x: 1440, y: 360, z: 1.6 }], s);
  const rp = usePose2([{ t: 109, p: "idle" }, { t: q1, p: "point" }, { t: a1, p: "point" }]);
  return <AbsoluteFill style={{ background: "#120a08" }}>
    <Cam keys={cam}>{plate("GtrDen")}
      <Chalk x={1210} y={140} t={tp} size={44} color="#ffe08a">THE PLAN:</Chalk>
      <Chalk x={1210} y={196} t={tst} size={34}>stop the train in open country</Chalk>
      <Chalk x={1210} y={262} t={q1} size={38}>1. stop it?</Chalk><Chalk x={1210} y={330} t={q2} size={38}>2. move it?</Chalk><Chalk x={1210} y={398} t={q3} size={38}>3. hide 15 men + cash?</Chalk>
      <Chalk x={1450} y={262} t={a1} size={36} color="#9cff7a">→ rig a signal</Chalk><Chalk x={1450} y={330} t={a2} size={36} color="#9cff7a">→ old train driver</Chalk><Chalk x={1580} y={440} t={a3} size={36} color="#9cff7a">→ buy a farm</Chalk>
      <Svg><Character id="rey9" x={1040} y={600} R={86} L={REYNOLDS} pose={{ ...rp.pose, lookX: 0.8 }} impact={rp.impact} expr={{ e: "focused", at: q1 }} clipY={730} /></Svg>
    </Cam>
    {s >= t3 && s < a1 && <Tag x={70} y={880} text="THREE PROBLEMS" t={t3} cps={20} color={S.accent.gold} size={42} />}
  </AbsoluteFill>;
};

// ================= SC10 Leatherslade Farm + Brian Field =================
export const Sc10: React.FC = () => {
  const { s } = useSec(); const tl = W("Leatherslade", 128), tm = W("middlemen", 133), tf = W("Brian", 134);
  return <AbsoluteFill style={{ background: "#7fb3e0" }}>
    <Cam keys={camAt([{ t: 128.3, x: 960, y: 520, z: 1.12 }, { t: tm, x: 1000, y: 470, z: 1.3 }, { t: 138.6, x: 1100, y: 500, z: 1.2 }], s)}>{plate("GtrFarmDay")}</Cam>
    {s >= tf && <Svg><g transform={`translate(0,${(1 - prog(s, tf - 0.2, 0.5)) * 300})`}><Character id="fld" x={1520} y={820} R={120} L={FIELD} pose={P2.holdLook} expr={{ e: "smirk", at: tf }}
      prop={<g transform="translate(-10,-60) rotate(-12)"><Paper w={120} h={150} lines={6} tone="#f6efd8"><text x={0} y={-50} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={18} fill={S.ink}>DEED</text></Paper></g>} /></g></Svg>}
    {s < tf - 0.3 ? <Tag x={70} y={70} text="LEATHERSLADE FARM" sub="BUCKINGHAMSHIRE · 27 MILES FROM THE RAILWAY" t={tl} cps={20} color={S.accent.gold} size={42} />
      : <Tag x={70} y={70} text="BRIAN FIELD" sub="SOLICITOR'S CLERK · HELPED BUY THE FARM" t={tf} cps={22} color={S.accent.cyan} size={42} />}
  </AbsoluteFill>;
};

// ================= SC11 the plan + the 30-minute rule =================
export const Sc11: React.FC = () => {
  const { s } = useSec(); const th = W("Hit", 138), tf = W("hide", 139), tw = W("wait", 139), tsl = W("slip", 140), tr = W("Reynolds", 142), t30 = W("thirty", 144), tn = W("No", 146), tnb = W("Nobody", 150);
  const up = prog(s, tr - 0.2, 0.5); const steps: [number, string, React.ReactNode][] = [[th, "HIT THE TRAIN", <g transform="translate(70,60) scale(0.22)"><Train dist={0} cars={1} lit head={false} label={false} /></g>],
    [tf, "HIDE AT THE FARM", <g transform="translate(0,50)"><HouseIcon w={120} /></g>], [tw, "WAIT OUT THE SEARCH", <g><circle cx={-10} cy={-10} r={46} fill="none" stroke="#fff" strokeWidth={14} /><path d="M24,24 L70,70" stroke="#fff" strokeWidth={18} strokeLinecap="round" /></g>],
    [tsl, "SLIP AWAY", <g><path d="M-70,30 Q0,-60 70,-10" stroke="#fff" strokeWidth={14} fill="none" strokeDasharray="20 14" /><path d="M50,-40 L80,-8 L40,10" stroke="#fff" strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>]];
  const after = prog(s, tnb, 0.5);
  return <BlackCard tint="#16121e"><Svg>
    {steps.map(([t, , ic], i) => { const x = 330 + i * 420, y = 440 - up * 240; const late = i >= 2 ? after : 0; return <g key={i} transform={`translate(${x},${y}) scale(${popS(s, t) * (1 - up * 0.45)})`} opacity={1 - late * 0.75}>
      <circle r={120} fill="rgba(255,255,255,0.06)" stroke={i < 2 ? S.accent.gold : "#fff"} strokeWidth={5} />{ic}
      {i < 3 && s > steps[i + 1][0] && <path d="M140,0 L270,0 M250,-18 L272,0 L250,18" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />}</g>; })}
    {s > tr && <g transform={`translate(960,${640}) scale(${popS(s, t30 - 0.3)})`} opacity={1 - after * 0.5}><Stopwatch r={210} frac={interpolate(s, [t30, t30 + 2.5], [0, 0.5], clamp)} label="30 MIN" /></g>}
  </Svg>
    {steps.map(([t, lab], i) => s >= t && <div key={i} style={{ position: "absolute", left: 330 + i * 420 - 200, top: 600 - up * 360, width: 400, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 40 - up * 12, color: i >= 2 && after > 0 ? "#888" : "#fff", opacity: prog(s, t, 0.25) }}>{lab}</div>)}
    {s >= tr && s < tnb && <Tag x={70} y={900} text="THE RULE" sub="30 MINUTES AT THE TRAIN" t={tr} cps={20} color={S.accent.red} size={42} />}
    <Stamp x={1440} y={640} t={tn} text="NO MORE" />
    {s >= tnb && <Cap x={960} y={900} t={tnb} size={60} color="#ff8a7a">…but what came after?</Cap>}
  </BlackCard>;
};
