// Great Train Robbery - scenes 2:34-4:20 (Sears Crossing, the cab, Bridego Bridge, the getaway, dawn).
import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { Cam, clamp, Depth, Flash, FreezeLook, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, P2, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { BlackCard, Bubble, LandRover, Lorry, Paper, PoliceCar, Sack, Signal, Slam, Stamp, Stopwatch, Track, Train } from "./Props";
import { Cap, camAt, MASK, MASK2, MILLS, OLDDRIVER, plate, POLICE, popS, POSTMAN, Roll, StatCard, Svg, W, WHITBY } from "./Common";
import { Country, Sparks } from "./SceneA";

// ================= SC12 Sears Crossing: glove, battery, the stop, Whitby =================
export const Sc12: React.FC = () => {
  const { s } = useSec(); const tj = W("Just", 153), tg = W("glove", 158), tb = W("battery", 161), tm = W("Jack", 164), tst = W("stops", 165), tw = W("second", 167), td = W("dead", 171), tc = W("cut", 173), to = W("overpowered", 175);
  const arrive = interpolate(s, [tst - 2.2, tst + 0.4], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) }); const n = -1400 + 2800 * arrive;
  const cam = camAt([{ t: 153.4, x: 1600, y: 360, z: 1.7 }, { t: tb + 1.2, x: 1640, y: 380, z: 1.75 }, { t: tst - 1.6, x: 1060, y: 560, z: 1.0 }, { t: tw - 0.2, x: 1080, y: 560, z: 1.02 }, { t: tw + 0.6, x: 1720, y: 600, z: 1.55 }, { t: 177.8, x: 1740, y: 600, z: 1.6 }], s);
  const glove = prog(s, tg, 0.5, Easing.out(Easing.back(1.4))), bat = prog(s, tb, 0.6); const red = s > tb + 0.4;
  const wp = usePose2([{ t: tw, p: "idle" }, { t: td, p: "shrug" }, { t: to, p: "recoil", stiff: 250 }]); const we = useExpr2([{ t: tw, e: "neutral" }, { t: td, e: "worried" }, { t: to, e: "shock" }]);
  const cutP = prog(s, tc, 0.3); const fz = s >= tc + 0.1 && s < tc + 1.0;
  return <AbsoluteFill style={{ background: "#040816" }}>
    <Cam keys={cam}><div style={{ filter: fz ? "saturate(0.55)" : undefined }}>
      <Country>
        <g transform="translate(1600,744)"><Signal state={red ? "red" : "green"} glove={glove} battery={bat} /></g>
        {/* trackside phone cabinet + wires up the pole */}
        <g transform="translate(1900,770)"><rect x={-40} y={-120} width={80} height={120} fill="#2e3a2e" stroke={S.ink} strokeWidth={5} /><rect x={-28} y={-104} width={56} height={40} fill="#1a201a" /><text x={0} y={-30} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={16} fill="#c9a24a">PHONE</text>
          <path d={`M40,-90 Q${80 - cutP * 10},-160 ${120 - cutP * 30},${-200 + cutP * 70}`} stroke="#111" strokeWidth={5} fill="none" /><path d={`M${130 + cutP * 20},${-230 - cutP * 30} Q160,-300 170,-330`} stroke="#111" strokeWidth={5} fill="none" />
          {s > tc && <Sparkle x={125} y={-215} t={tc} size={40} color="#ffd27a" />}</g>
        {s >= tst - 2.4 && <g transform={`translate(${n},760)`}><Train dist={n} cars={4} /></g>}
        <Sparks x={n - 60} y={752} on={s > tst - 1.5 && s < tst + 0.3} />
        {s >= tw && <g transform={`translate(0,${(1 - prog(s, tw, 0.5)) * 140})`}><Character id="wb" x={1760} y={700} R={56} L={WHITBY} pose={wp.pose} impact={wp.impact} expr={we} clipY={790} /></g>}
        {s >= to && [[1660, 690, MASK], [1860, 700, MASK2]].map(([x, y, L], i) => <g key={i} transform={`translate(${x},${(y as number) + 30}) scale(${popS(s, to + i * 0.1)}) translate(${-(x as number)},${-((y as number) + 30)})`}><Character id={`ms${i}`} x={x as number} y={y as number} R={56} L={L as typeof MASK} pose={P2.point} expr={{ e: "angry", at: to }} clipY={790} /></g>)}
      </Country>
      <Svg><RingBox x={2000} y={520} w={80} h={90} t={tc + 0.1} pad={8} /></Svg>
    </div></Cam>
    <FreezeLook t={tc + 0.1} t2={tc + 1.0} /><Flash t={to + 0.05} d={0.25} max={0.4} />
    {s < tm ? <Tag x={70} y={70} text="SEARS CROSSING" sub="NEAR LEDBURN · 3:03 AM" t={tj} cps={20} color={S.accent.gold} size={42} />
      : s < tw ? <Tag x={70} y={70} text="JACK MILLS" sub="TRAIN DRIVER · 58" t={tm} cps={20} color={S.accent.cyan} size={42} />
      : <Tag x={70} y={70} text="DAVID WHITBY" sub="SECOND MAN" t={tw} cps={20} color={S.accent.cyan} size={42} />}
    {s >= tg && s < tb && <Cap x={1400} y={880} t={tg + 0.2} size={50} w={900}>a glove over the green light…</Cap>}
    {s >= tb && s < tst - 1.8 && <Cap x={1400} y={880} t={tb + 0.2} size={50} w={900}>…and a battery wired to the red</Cap>}
    {s >= tc + 0.2 && s < tc + 1.4 && <Cap x={1500} y={160} t={tc + 0.2} size={48} w={600}>CUT</Cap>}
  </AbsoluteFill>;
};

// ================= SC13 in the cab: Mills attacked, the retired driver fails =================
const CabBg: React.FC = () => { const { s } = useSec(); return <Svg>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#1d2a24" />
  {[[300, 120], [1000, 120]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={620} height={380} rx={20} fill="#0a1022" stroke="#0e1612" strokeWidth={26} />
    {Array.from({ length: 30 }, (_, j) => <circle key={j} cx={x + 20 + random(`cs${i}${j}`) * 580} cy={y + 20 + random(`cy${i}${j}`) * 200} r={1.4} fill="#fff" opacity={0.7} />)}
    <path d={`M${x + 310},${y + 380} L${x + 290},${y + 250} M${x + 310},${y + 380} L${x + 330},${y + 250}`} stroke="#3a3a44" strokeWidth={4} /></g>)}
  <rect x={-200} y={760} width={2400} height={500} fill="#2a3a30" stroke={S.ink} strokeWidth={6} /><rect x={-200} y={740} width={2400} height={30} fill="#3a4a40" stroke={S.ink} strokeWidth={5} />
  {[[500, 700], [640, 690], [1260, 700]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={44} fill="#e8e2c8" stroke={S.ink} strokeWidth={6} /><line x1={x} y1={y} x2={x + 26 * Math.cos(s * 0.4 + i)} y2={y - 26} stroke={S.accent.red} strokeWidth={5} /></g>)}
  <rect x={1060} y={640} width={20} height={110} fill="#666" stroke={S.ink} strokeWidth={4} transform="rotate(-20 1070 750)" /><circle cx={1040} cy={646} r={18} fill={S.accent.red} stroke={S.ink} strokeWidth={4} />
  <ellipse cx={960} cy={60} rx={160} ry={20} fill="#fff6d0" opacity={0.25} /></Svg>; };
export const Sc13: React.FC = () => {
  const { s } = useSec(); const tf = W("fights", 177), tst = W("struck", 180), tsu = W("surprise", 183), tr = W("retired", 185), tfo = W("force", 189);
  const hurt = s > tst + 0.25; const oldOn = s >= tsu && s < tfo - 0.1;
  const mp = usePose2([{ t: 177, p: "deskRest" }, { t: tf, p: "recoil", stiff: 240 }, { t: tst + 0.1, p: "headGrab", stiff: 260 }, { t: tst + 1.4, p: "slump", stiff: 90 }, { t: tfo, p: "deskRest", stiff: 100 }]);
  const me = useExpr2([{ t: 177, e: "worried" }, { t: tf, e: "angry" }, { t: tst + 0.1, e: "shock" }, { t: tst + 1.4, e: "sad" }]);
  const op = usePose2([{ t: tsu, p: "deskRest" }, { t: tr + 0.6, p: "shrug" }, { t: tr + 2.6, p: "headGrab" }]); const oe = useExpr2([{ t: tsu, e: "focused" }, { t: tr + 0.6, e: "worried" }]);
  const cam = camAt([{ t: 177.4, x: 900, y: 520, z: 1.1 }, { t: tst, x: 860, y: 500, z: 1.3 }, { t: tsu, x: 960, y: 540, z: 1.0 }, { t: tfo, x: 960, y: 540, z: 1.05 }, { t: 195, x: 900, y: 520, z: 1.25 }], s);
  return <AbsoluteFill style={{ background: "#0e1612" }}>
    <Cam keys={cam} shake={[{ t: tst + 0.1, amp: 26 }]}><CabBg />
      <Svg>
        {!oldOn && <Character id="mil13" x={oldOn ? 420 : 760} y={600} R={100} L={{ ...MILLS, hat: undefined, bandage: hurt }} pose={mp.pose} impact={mp.impact} expr={me} sweat={hurt} clipY={750} />}
        {oldOn && <><Character id="mil13b" x={300} y={640} R={84} L={{ ...MILLS, hat: undefined, bandage: true }} pose={P2.slump} expr={{ e: "sad", at: -9 }} clipY={750} />
          <Character id="old13" x={860} y={600} R={98} L={OLDDRIVER} pose={op.pose} impact={op.impact} expr={oe} sweat={s > tr + 1} clipY={750} /></>}
        {s > tst - 0.3 && <g opacity={prog(s, tst - 0.3, 0.2)}><Character id="att" x={1300} y={590} R={96} L={MASK} pose={s < tfo ? { ...P2.recoil, ls: 20, le: -20, lh: "fist" } : P2.point} expr={{ e: "angry", at: tst }} clipY={750} /></g>}
      </Svg>
    </Cam>
    <Flash t={tst + 0.1} d={0.3} color="255,255,255" max={0.7} />
    {s >= tsu && s < tfo && <Tag x={70} y={70} text="THE RETIRED DRIVER" sub="CAN'T WORK THE NEW DIESEL" t={tsu + 0.3} cps={20} color={S.accent.red} size={42} />}
    {s >= tr + 0.8 && s < tfo && <svg width={1920} height={1080} style={{ position: "absolute" }}><text x={1040} y={330} fontFamily={S.bold} fontWeight={900} fontSize={140} fill={S.accent.gold} transform={`rotate(10 1040 330)`} opacity={prog(s, tr + 0.8, 0.2)}>?</text></svg>}
    {s >= tfo && <Cap x={960} y={880} t={tfo + 0.1} size={52}>injured and dazed, Mills is forced to drive</Cap>}
  </AbsoluteFill>;
};

// ================= SC14 uncouple: rear carriages left behind =================
export const Sc14: React.FC = () => {
  const { s } = useSec(); const t0 = 194.7; const go = interpolate(s, [t0 + 0.5, t0 + 2.5], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) }); const dx = go * 900;
  return <AbsoluteFill style={{ background: "#040816" }}><Cam keys={camAt([{ t: t0, x: 900, y: 560, z: 1.0 }, { t: t0 + 2.4, x: 1180, y: 560, z: 1.0 }], s)}>
    <Country><g transform={`translate(${1500 + dx},760)`}><Train dist={dx} cars={4} split={1} gap={dx} /></g></Country></Cam>
    <Tag x={70} y={70} text="REAR CARRIAGES" sub="LEFT BEHIND" t={t0 + 0.3} cps={22} color={S.accent.gold} size={42} />
  </AbsoluteFill>;
};

// ================= SC15 Bridego Bridge: the human chain =================
const TOP = 430, ROAD = 970;
const chainPts: [number, number][] = [[1130, 480], [990, 600], [850, 715], [710, 830], [600, 930]];
const Bush: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 120 }) => <g transform={`translate(${x},${y})`}><ellipse cx={0} cy={0} rx={w * 0.6} ry={w * 0.3} fill="#0d2014" /><ellipse cx={-w * 0.25} cy={-w * 0.12} rx={w * 0.3} ry={w * 0.22} fill="#14301c" /><ellipse cx={w * 0.25} cy={-w * 0.08} rx={w * 0.28} ry={w * 0.2} fill="#112818" /></g>;
export const Sc15: React.FC = () => {
  const { s } = useSec(); const t0 = 197.0, tw = W("white", 199), tp = W("postal", 203), tch = W("chain", 207), tsa = W("Sack", 211), tm = W("move", 214), te = W("Eight", 219), tr = W("thirty-minute", 220), tt = W("tells", 223), tgo = W("gone", 227), t26 = W("Roughly", 232);
  const roll = interpolate(s, [t0, t0 + 3.6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }); const nose = -600 + 2350 * roll;
  const drive = interpolate(s, [tgo, tgo + 3.2], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const passing = s > tch + 0.5 && s < tt; const ph = (s * 1.25) % 1;
  const cam = camAt([{ t: t0, x: 1100, y: 420, z: 1.05 }, { t: tw, x: 1500, y: 380, z: 1.5 }, { t: tp - 0.2, x: 1520, y: 380, z: 1.5 }, { t: tp + 0.5, x: 1200, y: 420, z: 1.6 }, { t: tch - 0.1, x: 1180, y: 430, z: 1.6 }, { t: tch + 0.8, x: 860, y: 680, z: 1.2 }, { t: tt - 0.3, x: 880, y: 680, z: 1.24 }, { t: tt + 0.4, x: 1150, y: 480, z: 1.45 }, { t: tgo - 0.2, x: 1150, y: 480, z: 1.45 }, { t: tgo + 0.8, x: 760, y: 700, z: 1.0 }, { t: 236.8, x: 780, y: 700, z: 1.04 }], s);
  const sheetWave = Math.sin(s * 3) * 6;
  return <AbsoluteFill style={{ background: "#040816" }}>
    <Cam keys={cam}>
      <Depth d={2.6}>{plate("GtrSky")}</Depth>
      <Svg>
        <defs><linearGradient id="slope" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1c3424" /><stop offset="100%" stopColor="#0a160e" /></linearGradient></defs>
        {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={-240 + i * 90} cy={TOP + 20 - (i % 3) * 14} rx={60} ry={90} fill="#0b1810" />)}
        {/* embankment face with the bridge opening (road passes under at x 1500..1880) */}
        <path d={`M-300,${TOP} L1480,${TOP} L1480,${ROAD + 40} L-300,${ROAD + 40} Z`} fill="url(#slope)" /><path d={`M1900,${TOP} L2400,${TOP} L2400,${ROAD + 40} L1900,${ROAD + 40} Z`} fill="url(#slope)" />
        <path d={`M1480,${TOP} L1900,${TOP} L1900,${TOP + 120} Q1690,${TOP + 60} 1480,${TOP + 120} Z`} fill="#5a3a2e" stroke={S.ink} strokeWidth={6} />
        {Array.from({ length: 8 }, (_, i) => <line key={i} x1={1480} y1={TOP + 14 + i * 14} x2={1900} y2={TOP + 14 + i * 14} stroke="#3a2418" strokeWidth={2} opacity={0.6} />)}
        <path d={`M1480,${TOP + 120} L1480,${ROAD + 40} M1900,${TOP + 120} L1900,${ROAD + 40}`} stroke={S.ink} strokeWidth={8} /><rect x={1480} y={ROAD - 10} width={420} height={50} fill="#2a2a2e" />
        <rect x={-300} y={ROAD} width={2700} height={120} fill="#22221f" /><path d={`M-300,${ROAD + 30} L2400,${ROAD + 30}`} stroke="#5a5a50" strokeWidth={4} strokeDasharray="40 40" />
        {Array.from({ length: 60 }, (_, i) => { const x = -240 + random(`bg${i}`) * 1700, y = TOP + 60 + random(`bgy${i}`) * 480; return <path key={i} d={`M${x},${y} q-3,-16 -8,-22 M${x},${y} q2,-18 5,-24`} stroke="#28462e" strokeWidth={3} fill="none" />; })}
        <Track x0={-1000} x1={3000} y={TOP} />
        {/* white sheet on poles */}
        <g transform={`translate(1420,${TOP})`}><rect x={-60} y={-200} width={8} height={200} fill="#5a4a3a" /><rect x={52} y={-200} width={8} height={200} fill="#5a4a3a" /><path d={`M-56,-196 Q0,${-186 + sheetWave} 56,-196 L56,-110 Q0,${-100 - sheetWave} -56,-110 Z`} fill="#f4f1ea" stroke={S.ink} strokeWidth={4} /></g>
        <g transform={`translate(${nose},${TOP}) scale(0.72)`}><Train dist={nose / 0.72} cars={1} lit /></g>
        {/* the chain */}
        {s >= tch && chainPts.map(([x, y], i) => <g key={i} transform={`translate(${x},${y + 40}) scale(${popS(s, tch + i * 0.12)}) translate(${-x},${-(y + 40)})`}>
          <Character id={`ch${i}`} x={x} y={y} R={58} L={i % 2 ? MASK2 : MASK} pose={passing ? (Math.floor(s * 2.5 + i) % 2 ? { ...P2.shrug, lookX: -0.6 } : { ...P2.point, lookX: -0.6 }) : P2.idle} expr={{ e: "focused", at: -9 }} />
          <Bush x={x} y={y + 96} w={190} /></g>)}
        {passing && chainPts.slice(0, -1).map(([x, y], i) => { const [x2, y2] = chainPts[i + 1]; const u = (ph + i * 0.2) % 1; return <g key={i} transform={`translate(${x + (x2 - x) * u},${y - 40 + (y2 - y) * u - Math.sin(u * Math.PI) * 50}) rotate(${u * 200})`}><Sack w={50} /></g>; })}
        {/* lorry + land rovers */}
        <g transform={`translate(${380 - drive * 2400},${ROAD + 20})`}><Lorry dist={-drive * 2400} w={420} /></g>
        <g transform={`translate(${-80 - drive * 2600},${ROAD + 20})`}><LandRover dist={-drive * 2600} /></g>
        <g transform={`translate(${-360 - drive * 2800},${ROAD + 20})`}><LandRover dist={-drive * 2800} color="#4a5a5a" /></g>
        {s > tch && s < tgo && <g transform={`translate(260,${ROAD - 10})`}>{Array.from({ length: Math.min(12, Math.floor((s - tch) * 0.8)) }, (_, i) => <g key={i} transform={`translate(${(i % 6) * 34},${-Math.floor(i / 6) * 30})`}><Sack w={40} label={false} /></g>)}</g>}
        {s > tp && s < tch && <g opacity={prog(s, tp, 0.3)}><Character id="pw" x={1080} y={300} R={40} L={POSTMAN} pose={P2.recoil} expr={{ e: "shock", at: tp }} clipY={370} /></g>}
        {s > tt - 0.2 && s < tgo && <Character id="mt" x={1240} y={360} R={50} L={MASK} pose={{ ...P2.point, lookX: -0.4 }} expr={{ e: "angry", at: tt }} clipY={TOP - 4} />}
      </Svg>
      <Bubble x={1150} y={160} text="Don't move for half an hour!" t={tt + 0.2} t2={tgo + 0.3} w={560} size={42} />
    </Cam>
    {s < tp && <Tag x={70} y={70} text="BRIDEGO BRIDGE" sub="HALF A MILE ON · A WHITE SHEET MARKS THE STOP" t={t0 + 0.5} cps={22} color={S.accent.gold} size={42} />}
    {s >= tp && s < tch && <Flash t={tp + 0.1} d={0.25} max={0.3} />}
    <StatCard x={1300} y={60} t={tm} t2={tr} big={<Roll from={0} to={120} t={tm + 0.3} d={2.4} />} label="MAILBAGS IN ~15-20 MIN" w={540} />
    {s >= te && s < tr && <Tag x={70} y={70} text="8 BAGS LEFT BEHIND" t={te} cps={22} color={S.accent.red} size={42} />}
    {s >= tr && s < tgo && <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(180,190) scale(${popS(s, tr) * 0.6})`}><Stopwatch r={190} frac={interpolate(s, [tr, tgo], [0.85, 1], clamp)} label="30:00" /></g></svg>}
    {s >= t26 && <><Slam x={960} y={300} t={t26 + 0.2} size={150} color={S.accent.gold}>≈ £2.6 MILLION</Slam><Slam x={960} y={450} t={W("thirty", t26) } size={90} rot={-2}>IN ~30 MINUTES</Slam></>}
  </AbsoluteFill>;
};

// ================= SC16 quote card =================
export const Sc16: React.FC = () => { const { s } = useSec(); const t0 = W("warning", 236), te = W("expensive", 240);
  return <BlackCard tint="#1a1010"><HandText x={960} y={400} text="“Don't move for half an hour.”" t={t0 + 0.3} wps={4} size={96} align="center" glow="#ff6a5a" />
    {s >= te && <Cap x={960} y={600} t={te} size={58} color={S.accent.gold}>one of the most expensive sentences ever spoken</Cap>}</BlackCard>; };

// ================= SC17 dawn: the crime scene =================
export const Sc17: React.FC = () => {
  const { s } = useSec(); const t0 = W("dawn", 244), tri = W("rigged", 247), tcw = W("wires", 247), tnf = W("fingerprints", 250), tsy = W("Scotland", 253), trw = W("reward", 255), tan = W("anywhere", 258);
  const cam = camAt([{ t: 244, x: 1000, y: 560, z: 1.0 }, { t: tri - 0.2, x: 1100, y: 520, z: 1.05 }, { t: tri + 0.5, x: 1500, y: 420, z: 1.5 }, { t: tnf - 0.2, x: 1520, y: 420, z: 1.5 }, { t: tnf + 0.5, x: 1000, y: 600, z: 1.05 }, { t: 260.2, x: 980, y: 600, z: 1.1 }], s);
  return <AbsoluteFill style={{ background: "#24305a" }}>
    <Cam keys={cam}><Country dawn>
      <g transform="translate(1600,744)"><Signal state="off" glove={1} battery={1} /></g>
      <g transform="translate(1200,760)"><Train dist={0} cars={2} lit={false} head={false} /></g>
      {[[300, 990], [820, 1000]].map(([x, y], i) => <g key={i}><Character id={`pc${i}`} x={x + 120} y={y - 150} R={52} L={POLICE} pose={i ? P2.point : P2.idle} expr={{ e: "focused", at: -9 }} /><g transform={`translate(${x},${y})`}><PoliceCar dist={0} w={360} /></g></g>)}
      <g transform="translate(1340,980)"><Character id="det17" x={0} y={-150} R={54} L={{ ...POLICE, cap: undefined, hat: ["#4a3a2a", "#2a1e14"], outfit: "suit", hoodie: ["#5a4a3a", "#3a2e24", "#7a6a56"] }} pose={P2.holdLook} expr={{ e: "worried", at: -9 }} /><rect x={-120} y={-30} width={240} height={60} fill="#3a4a2a" /></g>
    </Country></Cam>
    {s < tsy && s >= tri && <Tag x={70} y={70} text={s < tcw ? "RIGGED SIGNAL" : "CUT WIRES · INJURED CREW"} t={s < tcw ? tri : tcw} cps={22} color={S.accent.red} size={42} />}
    <Stamp x={960} y={300} t={tnf} text="NO FINGERPRINTS" size={100} />
    {s >= tsy && <Tag x={70} y={70} text="SCOTLAND YARD" sub="JOINS THE HUNT" t={tsy} cps={20} color={S.accent.cyan} size={42} />}
    {s >= trw && <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(1500,520) scale(${popS(s, trw)})`}><Paper w={380} h={480} lines={0} rot={-4} tone="#f3e6c2">
      <text x={0} y={-150} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={64} fill={S.ink}>REWARD</text><text x={0} y={-30} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={96} fill="#b02020">£10,000</text>
      <text x={0} y={60} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={30} fill={S.ink}>for information</text><text x={0} y={100} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={30} fill={S.ink}>Cheddington mail robbery</text></Paper></g></svg>}
    {s >= tan && <Cap x={700} y={880} t={tan} size={56} w={1000}>…but the gang could be anywhere</Cap>}
  </AbsoluteFill>;
};
