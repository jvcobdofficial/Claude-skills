// Great Train Robbery - painted background plates. Rendered ONCE (render_plates.sh) to PNG at 1.6x.
// Canvas 2400x1400; children use WORLD coords (world = px - 240/160).
import React from "react";
import { AbsoluteFill, random } from "remotion";
const OX = 240, OY = 160;
const W = (children: React.ReactNode) => <AbsoluteFill><svg width={2400} height={1400}><g transform={`translate(${OX},${OY})`}>{children}</g></svg></AbsoluteFill>;
const INK = "#130e14"; const r = (k: string) => random(k);
const FULL = { x: -OX, y: -OY, width: 2400, height: 1400 };
const grain = (id: string, a = 0.14, f = 0.9) => <filter id={id} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency={f} numOctaves="3" seed="5" /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="table" tableValues={`0 ${a}`} /></feComponentTransfer><feComposite in2="SourceGraphic" operator="in" /></filter>;
const wood = (id: string, rgb = "0.35 0.2 0.12", fx = "0.004 0.09") => <filter id={id} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency={fx} numOctaves="4" seed="9" /><feColorMatrix type="matrix" values={`0 0 0 0 ${rgb.split(" ")[0]}  0 0 0 0 ${rgb.split(" ")[1]}  0 0 0 0 ${rgb.split(" ")[2]}  0 0 0 1.6 -0.5`} /><feComposite in2="SourceGraphic" operator="in" /></filter>;

// ================= COUNTRYSIDE NIGHT (railway) =================
export const PlSky: React.FC<{ dawn?: boolean }> = ({ dawn }) => W(<>
  <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1">{dawn ? <><stop offset="0%" stopColor="#24305a" /><stop offset="50%" stopColor="#6a5a8a" /><stop offset="80%" stopColor="#e09a7a" /><stop offset="100%" stopColor="#f6c98a" /></>
    : <><stop offset="0%" stopColor="#040816" /><stop offset="55%" stopColor="#0d1a3a" /><stop offset="88%" stopColor="#1f2f55" /><stop offset="100%" stopColor="#33406a" /></>}</linearGradient>
    <radialGradient id="mn"><stop offset="0%" stopColor="#fffbe8" /><stop offset="30%" stopColor="#dfe8ff" stopOpacity="0.5" /><stop offset="100%" stopColor="#dfe8ff" stopOpacity="0" /></radialGradient>
    <filter id="cl"><feGaussianBlur stdDeviation="18" /></filter></defs>
  <rect {...FULL} fill="url(#sk)" />
  {!dawn && Array.from({ length: 220 }, (_, i) => <circle key={i} cx={-240 + r(`s${i}`) * 2400} cy={-160 + r(`sy${i}`) * 700} r={0.6 + r(`sr${i}`) * 1.6} fill="#fff" opacity={0.25 + r(`so${i}`) * 0.7} />)}
  {!dawn && <><circle cx={1520} cy={160} r={200} fill="url(#mn)" /><circle cx={1520} cy={160} r={46} fill="#f6f3e6" /><circle cx={1506} cy={150} r={10} fill="#d8d4c2" /><circle cx={1532} cy={174} r={7} fill="#d8d4c2" /></>}
  {dawn && <circle cx={300} cy={640} r={260} fill="#ffd9a0" opacity={0.5} filter="url(#cl)" />}
  {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={-200 + i * 300 + r(`c${i}`) * 120} cy={120 + r(`cy${i}`) * 260} rx={240} ry={40} fill={dawn ? "#f2b3a0" : "#5a6a9a"} opacity={dawn ? 0.35 : 0.18} filter="url(#cl)" />)}
  {/* far hills */}
  <path d="M-240,560 Q100,470 420,530 T1000,500 T1600,520 T2160,490 L2160,1240 L-240,1240Z" fill={dawn ? "#5a5a7e" : "#16203e"} />
  <path d="M-240,610 Q200,540 560,600 T1240,580 T2160,600 L2160,1240 L-240,1240Z" fill={dawn ? "#46496a" : "#111a33"} />
  {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-100 + i * 170 + r(`fl${i}`) * 60} cy={588 + r(`fly${i}`) * 20} r={2.2} fill="#ffd27a" opacity={dawn ? 0 : 0.8} />)}
</>);
export const PlLand: React.FC<{ dawn?: boolean }> = ({ dawn }) => W(<>
  <defs>{grain("gg", 0.2, 0.6)}<linearGradient id="emb" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dawn ? "#4a5a3a" : "#16261c"} /><stop offset="100%" stopColor={dawn ? "#2a3424" : "#081008"} /></linearGradient>
    <filter id="tb"><feGaussianBlur stdDeviation="2" /></filter></defs>
  {/* tree line */}
  <g filter="url(#tb)">{Array.from({ length: 34 }, (_, i) => { const x = -260 + i * 74 + r(`t${i}`) * 30, h = 120 + r(`th${i}`) * 140; return <g key={i}><rect x={x - 5} y={690 - h * 0.3} width={10} height={h * 0.3} fill={dawn ? "#2a2a24" : "#0a120d"} />
    <ellipse cx={x} cy={690 - h * 0.55} rx={40 + r(`tw${i}`) * 26} ry={h * 0.42} fill={dawn ? "#34402e" : "#0d1a12"} /><ellipse cx={x - 12} cy={690 - h * 0.66} rx={22} ry={h * 0.2} fill={dawn ? "#4a5a3c" : "#14261a"} /></g>; })}</g>
  {/* embankment + ballast bed (rails drawn live at y=760) */}
  <path d="M-240,700 L2160,700 L2160,1240 L-240,1240Z" fill="url(#emb)" />
  <rect x={-240} y={700} width={2400} height={540} fill="#fff" filter="url(#gg)" opacity={0.5} />
  <path d="M-240,744 L2160,744 L2160,800 L-240,800Z" fill={dawn ? "#5a5248" : "#1e1c1c"} />
  {/* telegraph poles + wires */}
  {[-120, 520, 1160, 1800].map((x, i) => <g key={i}><rect x={x - 6} y={470} width={12} height={276} fill={dawn ? "#3a2e24" : "#141010"} /><rect x={x - 40} y={488} width={80} height={8} fill={dawn ? "#3a2e24" : "#141010"} /></g>)}
  {[0, 1].map((k) => <path key={k} d={`M-240,${500 + k * 6} Q200,${540 + k * 6} 520,${494 + k * 6} T1160,${494 + k * 6} T1800,${494 + k * 6} T2160,${520 + k * 6}`} stroke={dawn ? "#2a2420" : "#05070a"} strokeWidth={2} fill="none" />)}
  {/* grass tufts on slope */}
  {Array.from({ length: 120 }, (_, i) => { const x = -240 + r(`g${i}`) * 2400, y = 820 + r(`gy${i}`) * 380; return <path key={i} d={`M${x},${y} q-4,-22 -10,-30 M${x},${y} q2,-26 6,-34 M${x},${y} q8,-18 16,-24`} stroke={dawn ? "#6a7a4a" : "#1f3a24"} strokeWidth={3} fill="none" />; })}
</>);
export const PlFg: React.FC = () => W(<>
  <defs><filter id="fb"><feGaussianBlur stdDeviation="10" /></filter></defs>
  <g filter="url(#fb)"><path d="M-240,1240 Q-100,980 60,940 Q0,1060 120,1240Z M1700,1240 Q1820,960 2000,930 Q1920,1080 2060,1240Z" fill="#050a06" />
    <path d="M-120,1240 Q-20,1000 140,980 Q80,1100 160,1240Z" fill="#0a140c" /></g>
</>);

// ================= FARM EXTERIOR (night / day) =================
export const PlFarm: React.FC<{ day?: boolean }> = ({ day }) => W(<>
  <defs><linearGradient id="fs" x1="0" y1="0" x2="0" y2="1">{day ? <><stop offset="0%" stopColor="#7fb3e0" /><stop offset="70%" stopColor="#cfe3ef" /><stop offset="100%" stopColor="#eef2e6" /></> : <><stop offset="0%" stopColor="#050a18" /><stop offset="70%" stopColor="#14213f" /><stop offset="100%" stopColor="#24305a" /></>}</linearGradient>
    {grain("fg2", 0.18, 0.7)}{wood("brk", "0.55 0.32 0.22", "0.05 0.2")}<filter id="b8"><feGaussianBlur stdDeviation="8" /></filter><filter id="b3"><feGaussianBlur stdDeviation="3" /></filter>
    <radialGradient id="wl"><stop offset="0%" stopColor="#ffd98a" stopOpacity="0.7" /><stop offset="100%" stopColor="#ffd98a" stopOpacity="0" /></radialGradient></defs>
  <rect {...FULL} fill="url(#fs)" />
  {!day && Array.from({ length: 160 }, (_, i) => <circle key={i} cx={-240 + r(`fs${i}`) * 2400} cy={-160 + r(`fsy${i}`) * 600} r={0.6 + r(`fsr${i}`) * 1.4} fill="#fff" opacity={0.3 + r(`fso${i}`) * 0.6} />)}
  {day && Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-100 + i * 420} cy={120 + (i % 2) * 90} rx={200} ry={50} fill="#fff" opacity={0.75} filter="url(#b8)" />)}
  <path d="M-240,640 Q300,540 760,600 T1600,560 T2160,620 L2160,1240 L-240,1240Z" fill={day ? "#7da35a" : "#0f1d16"} />
  <path d="M-240,720 Q500,600 980,560 Q1400,600 2160,720 L2160,1240 L-240,1240Z" fill={day ? "#8fb766" : "#132419"} />
  <rect x={-240} y={560} width={2400} height={700} fill="#fff" filter="url(#fg2)" opacity={0.35} />
  {/* lane winding up */}
  <path d="M260,1240 Q420,980 700,860 Q880,780 900,700" stroke={day ? "#c9b48a" : "#2a2a26"} strokeWidth={70} fill="none" strokeLinecap="round" />
  <path d="M260,1240 Q420,980 700,860 Q880,780 900,700" stroke={day ? "#b39d74" : "#22221f"} strokeWidth={8} strokeDasharray="30 40" fill="none" />
  {/* trees */}
  {[[300, 600, 1.2], [1600, 590, 1.4], [1760, 610, 1], [140, 650, 0.9]].map(([x, y, k], i) => <g key={i} transform={`translate(${x},${y}) scale(${k})`}><rect x={-8} y={-60} width={16} height={70} fill={day ? "#5a4030" : "#0a0c0a"} /><circle cx={0} cy={-110} r={70} fill={day ? "#4f7a3a" : "#0b1710"} /><circle cx={-30} cy={-140} r={44} fill={day ? "#638f47" : "#10201a"} /></g>)}
  {/* farmhouse */}
  <g transform="translate(980,560)">
    <rect x={-300} y={-200} width={600} height={210} fill={day ? "#c89a78" : "#3a2a26"} stroke={INK} strokeWidth={6} />
    <rect x={-300} y={-200} width={600} height={210} fill="#fff" filter="url(#brk)" opacity={0.25} />
    <path d="M-340,-196 L-220,-330 L220,-330 L340,-196 Z" fill={day ? "#6a3a2a" : "#1c1214"} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={-300 + i * 75} y1={-196} x2={-200 + i * 50} y2={-326} stroke="#000" strokeWidth={2} opacity={0.25} />)}
    <rect x={140} y={-390} width={60} height={110} fill={day ? "#9a6a4a" : "#2a1c18"} stroke={INK} strokeWidth={5} />
    {[[-220, -150], [-80, -150], [140, -150]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={80} height={80} fill={day ? "#9cc3d8" : (i === 1 ? "#ffd98a" : "#1a2030")} stroke={INK} strokeWidth={5} /><line x1={x + 40} y1={y} x2={x + 40} y2={y + 80} stroke={INK} strokeWidth={4} /><line x1={x} y1={y + 40} x2={x + 80} y2={y + 40} stroke={INK} strokeWidth={4} /></g>)}
    {!day && <circle cx={-40} cy={-110} r={180} fill="url(#wl)" />}
    <rect x={40} y={-110} width={70} height={120} fill={day ? "#4a5a3a" : "#14180f"} stroke={INK} strokeWidth={5} />
    {/* barn */}
    <g transform="translate(-520,10)"><path d="M-150,0 L-150,-170 L0,-250 L150,-170 L150,0 Z" fill={day ? "#8a3a2a" : "#2a1416"} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><rect x={-60} y={-130} width={120} height={130} fill={day ? "#5a2418" : "#160a0a"} stroke={INK} strokeWidth={5} /><path d="M-60,-130 L60,0 M60,-130 L-60,0" stroke={INK} strokeWidth={4} /></g>
  </g>
  {/* fence */}
  {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-200 + i * 150} y={760 + Math.sin(i) * 8} width={10} height={70} fill={day ? "#6a5240" : "#0e0c0a"} />)}
  <path d="M-200,780 Q600,760 2160,790 M-200,808 Q600,788 2160,818" stroke={day ? "#6a5240" : "#0e0c0a"} strokeWidth={6} fill="none" />
  <rect x={-240} y={1000} width={2400} height={240} fill="#000" opacity={0.25} filter="url(#b8)" />
</>);

// ================= FARM INTERIOR (kitchen hideout; table top y=700) =================
export const PlFarmIn: React.FC = () => W(<>
  <defs>{grain("pl", 0.16)}{wood("wd", "0.4 0.25 0.14")}{wood("fl", "0.3 0.18 0.1", "0.003 0.06")}
    <radialGradient id="lamp" cx="50%" cy="20%" r="60%"><stop offset="0%" stopColor="#ffd68a" stopOpacity="0.55" /><stop offset="100%" stopColor="#ffd68a" stopOpacity="0" /></radialGradient>
    <radialGradient id="vig" cx="50%" cy="45%" r="70%"><stop offset="55%" stopColor="#000" stopOpacity="0" /><stop offset="100%" stopColor="#000" stopOpacity="0.6" /></radialGradient><filter id="b6"><feGaussianBlur stdDeviation="6" /></filter></defs>
  <rect {...FULL} fill="#4a3a30" /><rect {...FULL} fill="#fff" filter="url(#pl)" />
  {/* beams */}
  {[-100, 500, 1100, 1700].map((x) => <rect key={x} x={x} y={-160} width={60} height={760} fill="#3a2418" stroke={INK} strokeWidth={4} />)}
  <rect x={-240} y={-10} width={2400} height={50} fill="#3a2418" stroke={INK} strokeWidth={4} />
  {/* window (night) */}
  <g transform="translate(1280,140)"><rect x={0} y={0} width={300} height={240} fill="#0a1430" stroke="#2a1a10" strokeWidth={22} />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={20 + r(`w${i}`) * 260} cy={20 + r(`wy${i}`) * 200} r={1.4} fill="#fff" opacity={0.7} />)}<line x1={150} y1={0} x2={150} y2={240} stroke="#2a1a10" strokeWidth={12} /><line x1={0} y1={120} x2={300} y2={120} stroke="#2a1a10" strokeWidth={12} />
    <path d="M-30,-10 Q40,120 -20,260 L-60,260 L-60,-10Z M330,-10 Q260,120 320,260 L360,260 L360,-10Z" fill="#6a4a2a" stroke={INK} strokeWidth={4} /></g>
  {/* fireplace left */}
  <g transform="translate(120,640)"><rect x={-140} y={-300} width={280} height={300} fill="#6a5a50" stroke={INK} strokeWidth={6} /><rect x={-90} y={-200} width={180} height={200} fill="#140c08" stroke={INK} strokeWidth={5} /><rect x={-170} y={-320} width={340} height={30} fill="#3a2418" stroke={INK} strokeWidth={5} />
    <g transform="translate(-120,-360)"><rect x={0} y={0} width={30} height={40} fill="#c9a24a" stroke={INK} strokeWidth={3} /><rect x={200} y={-6} width={36} height={46} fill="#8a5a3a" stroke={INK} strokeWidth={3} /></g></g>
  {/* shelves with tins */}
  <g transform="translate(560,250)"><rect x={0} y={0} width={420} height={14} fill="#3a2418" stroke={INK} strokeWidth={3} /><rect x={0} y={120} width={420} height={14} fill="#3a2418" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={20 + i * 44} y={-50 - (i % 3) * 8} width={32} height={50 + (i % 3) * 8} rx={4} fill={["#c0392b", "#d4a537", "#3a7ab8", "#e8e2c8"][i % 4]} stroke={INK} strokeWidth={3} />)}
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={30 + i * 56} y={70} width={40} height={50} rx={4} fill={["#e8e2c8", "#8a9a5a", "#c0392b"][i % 3]} stroke={INK} strokeWidth={3} />)}</g>
  {/* floor */}
  <path d="M-240,820 L2160,820 L2160,1240 L-240,1240Z" fill="#5a3a24" /><rect x={-240} y={820} width={2400} height={420} fill="#fff" filter="url(#fl)" opacity={0.6} />
  {/* sacks piled at right */}
  {[[1720, 860], [1820, 870], [1640, 880], [1770, 800], [1900, 830]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y})`}><path d="M-60,50 Q-80,-10 -30,-50 L30,-50 Q80,-10 60,50 Z" fill="#b89a6a" stroke={INK} strokeWidth={4} /><text x={0} y={22} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={16} fill="#5a3a1a" opacity={0.7}>G.P.O.</text></g>)}
  {/* sleeping bags left */}
  {[0, 1, 2].map((i) => <rect key={i} x={-220 + i * 40} y={930 + i * 50} width={420} height={70} rx={34} fill={["#3a5a8a", "#6a3a3a", "#4a6a3a"][i]} stroke={INK} strokeWidth={4} />)}
  {/* table (top edge at 700) */}
  <path d="M520,700 L1400,700 L1450,760 L470,760 Z" fill="#7a5034" stroke={INK} strokeWidth={6} /><path d="M520,700 L1400,700 L1450,760 L470,760 Z" fill="#fff" filter="url(#wd)" opacity={0.8} />
  <rect x={480} y={760} width={960} height={26} fill="#5a3a24" stroke={INK} strokeWidth={5} />{[510, 1390].map((x) => <rect key={x} x={x} y={786} width={30} height={180} fill="#4a2e1c" stroke={INK} strokeWidth={4} />)}
  <rect {...FULL} fill="url(#lamp)" /><rect {...FULL} fill="url(#vig)" />
</>);

// ================= LONDON BACK ROOM (planning den; table top y=720) =================
export const PlDen: React.FC = () => W(<>
  <defs>{grain("dg", 0.2)}{wood("dw", "0.35 0.2 0.12")}<pattern id="brick" width="120" height="60" patternUnits="userSpaceOnUse"><rect width="120" height="60" fill="#5a2e24" /><rect x={2} y={2} width={56} height={26} fill="#7a3e2e" /><rect x={62} y={2} width={56} height={26} fill="#6e3828" /><rect x={-28} y={32} width={56} height={26} fill="#6e3828" /><rect x={32} y={32} width={56} height={26} fill="#7a3e2e" /><rect x={92} y={32} width={56} height={26} fill="#743a2a" /></pattern>
    <radialGradient id="dl" cx="50%" cy="15%" r="55%"><stop offset="0%" stopColor="#ffe0a0" stopOpacity="0.6" /><stop offset="100%" stopColor="#ffe0a0" stopOpacity="0" /></radialGradient>
    <radialGradient id="dv" cx="50%" cy="40%" r="70%"><stop offset="45%" stopColor="#000" stopOpacity="0" /><stop offset="100%" stopColor="#000" stopOpacity="0.75" /></radialGradient><filter id="smk"><feGaussianBlur stdDeviation="30" /></filter></defs>
  <rect {...FULL} fill="url(#brick)" /><rect {...FULL} fill="#fff" filter="url(#dg)" />
  {/* chalkboard */}
  <g transform="translate(1180,120)"><rect x={0} y={0} width={640} height={400} fill="#1e2a22" stroke="#5a3a24" strokeWidth={22} /><rect x={20} y={20} width={600} height={360} fill="#fff" opacity={0.04} /></g>
  {/* poster + clock */}
  <g transform="translate(220,170)"><rect x={0} y={0} width={220} height={300} fill="#d8c79a" stroke={INK} strokeWidth={5} transform="rotate(-3)" /><text x={110} y={80} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#7a1f22" transform="rotate(-3)">BOXING</text><text x={110} y={130} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={20} fill={INK} transform="rotate(-3)">FRIDAY NIGHT</text></g>
  <g transform="translate(700,170)"><circle r={60} fill="#efe6d0" stroke={INK} strokeWidth={8} /><line x1={0} y1={0} x2={0} y2={-40} stroke={INK} strokeWidth={6} /><line x1={0} y1={0} x2={30} y2={10} stroke={INK} strokeWidth={6} /></g>
  {/* hanging lamp */}
  <line x1={960} y1={-160} x2={960} y2={200} stroke="#111" strokeWidth={5} /><path d="M880,250 Q960,170 1040,250 Z" fill="#2a3a2a" stroke={INK} strokeWidth={5} /><ellipse cx={960} cy={252} rx={30} ry={10} fill="#fff6d0" />
  <ellipse cx={900} cy={300} rx={500} ry={120} fill="#c9c2b0" opacity={0.1} filter="url(#smk)" />
  {/* table */}
  <path d="M440,720 L1480,720 L1540,790 L380,790 Z" fill="#5a3a24" stroke={INK} strokeWidth={6} /><path d="M440,720 L1480,720 L1540,790 L380,790 Z" fill="#fff" filter="url(#dw)" opacity={0.7} />
  <rect x={390} y={790} width={1140} height={28} fill="#3a2418" stroke={INK} strokeWidth={5} />
  <path d="M-240,880 L2160,880 L2160,1240 L-240,1240 Z" fill="#20140f" />
  <rect {...FULL} fill="url(#dl)" /><rect {...FULL} fill="url(#dv)" />
</>);

// ================= MAIL COACH INTERIOR (sorting racks; floor y=860) =================
export const PlCoach: React.FC = () => W(<>
  <defs>{grain("cg", 0.14)}<linearGradient id="cw" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5a4a3a" /><stop offset="100%" stopColor="#3a2e24" /></linearGradient>
    <radialGradient id="cl1" cx="50%" cy="0%" r="70%"><stop offset="0%" stopColor="#fff2c8" stopOpacity="0.5" /><stop offset="100%" stopColor="#fff2c8" stopOpacity="0" /></radialGradient>
    <radialGradient id="cv" cx="50%" cy="45%" r="70%"><stop offset="55%" stopColor="#000" stopOpacity="0" /><stop offset="100%" stopColor="#000" stopOpacity="0.6" /></radialGradient></defs>
  <rect {...FULL} fill="url(#cw)" /><rect {...FULL} fill="#fff" filter="url(#cg)" />
  {/* curved ceiling + lamps */}
  <path d="M-240,-160 L2160,-160 L2160,60 Q960,-40 -240,60 Z" fill="#2a2018" />
  {[200, 760, 1320, 1880].map((x) => <g key={x}><ellipse cx={x} cy={40} rx={60} ry={14} fill="#fff6d0" /><ellipse cx={x} cy={60} rx={240} ry={80} fill="url(#cl1)" /></g>)}
  {/* pigeon-hole racks */}
  {[[-200, 160, 620], [520, 140, 880], [1500, 160, 620]].map(([x0, y0, w], k) => <g key={k}>
    <rect x={x0} y={y0} width={w} height={420} fill="#6a4a2e" stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.floor(w / 64) * 6 }, (_, i) => { const cols = Math.floor(w / 64); const cx = x0 + 10 + (i % cols) * 64, cy = y0 + 12 + Math.floor(i / cols) * 66; const has = r(`ph${k}${i}`) > 0.35;
      return <g key={i}><rect x={cx} y={cy} width={56} height={58} fill="#2a1c12" stroke="#1a100a" strokeWidth={2} />{has && <rect x={cx + 6} y={cy + 18 + r(`pl${k}${i}`) * 10} width={44} height={30} fill={r(`pc${k}${i}`) > 0.6 ? "#e8e0c8" : "#d8c9a0"} stroke="#5a4a30" strokeWidth={1.5} />}</g>; })}
    <rect x={x0} y={y0 + 420} width={w} height={28} fill="#5a3a24" stroke={INK} strokeWidth={5} /></g>)}
  {/* window strip */}
  {[0, 1, 2].map((i) => <rect key={i} x={-120 + i * 900} y={620} width={300} height={120} rx={10} fill="#0a1022" stroke="#2a1c12" strokeWidth={14} />)}
  <path d="M-240,860 L2160,860 L2160,1240 L-240,1240 Z" fill="#2a2420" /><path d="M-240,860 L2160,860" stroke="#5a4a3a" strokeWidth={6} />
  {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-240 + i * 220} y1={860} x2={-600 + i * 300} y2={1240} stroke="#000" opacity={0.25} strokeWidth={4} />)}
  <rect {...FULL} fill="url(#cv)" />
</>);

// ================= SCOTLAND YARD OFFICE (desk top y=760; cork board centre) =================
export const PlOffice: React.FC = () => W(<>
  <defs>{grain("og", 0.14)}{wood("ow", "0.4 0.26 0.16", "0.01 0.12")}{wood("cork", "0.62 0.45 0.28", "0.25 0.25")}
    <linearGradient id="ow2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5a4632" /><stop offset="100%" stopColor="#3a2c20" /></linearGradient>
    <radialGradient id="ol" cx="40%" cy="20%" r="70%"><stop offset="0%" stopColor="#fff0c8" stopOpacity="0.35" /><stop offset="100%" stopColor="#fff0c8" stopOpacity="0" /></radialGradient>
    <radialGradient id="ov" cx="50%" cy="45%" r="70%"><stop offset="55%" stopColor="#000" stopOpacity="0" /><stop offset="100%" stopColor="#000" stopOpacity="0.55" /></radialGradient><filter id="ob"><feGaussianBlur stdDeviation="4" /></filter></defs>
  <rect {...FULL} fill="url(#ow2)" />
  {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-240 + i * 180} y={-160} width={170} height={1000} fill="#4a3826" stroke="#2a1e14" strokeWidth={4} />)}
  <rect x={-240} y={-160} width={2400} height={1000} fill="#fff" filter="url(#og)" />
  {/* window with London rooftops (dusk) */}
  <g transform="translate(-120,90)"><rect x={0} y={0} width={420} height={460} fill="#6a7aa0" stroke="#2a1e14" strokeWidth={24} />
    <path d="M0,300 L40,300 L40,240 L90,240 L90,280 L140,280 L140,180 L170,150 L200,180 L200,300 L260,300 L260,220 L320,220 L320,300 L420,300 L420,460 L0,460 Z" fill="#2a3048" />
    <g transform="translate(150,90)"><rect x={0} y={0} width={40} height={140} fill="#2a3048" /><circle cx={20} cy={30} r={14} fill="#e8e0c0" /></g>
    <line x1={210} y1={0} x2={210} y2={460} stroke="#2a1e14" strokeWidth={14} /><line x1={0} y1={230} x2={420} y2={230} stroke="#2a1e14" strokeWidth={14} /></g>
  {/* cork board */}
  <g transform="translate(520,80)"><rect x={0} y={0} width={980} height={540} fill="#b8895a" stroke="#4a2e1a" strokeWidth={22} /><rect x={0} y={0} width={980} height={540} fill="#fff" filter="url(#cork)" opacity={0.6} /></g>
  {/* filing cabinet right */}
  <g transform="translate(1660,360)"><rect x={0} y={0} width={260} height={480} fill="#6a6e74" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={16} y={16 + i * 116} width={228} height={100} fill="#7a7e86" stroke={INK} strokeWidth={4} /><rect x={100} y={56 + i * 116} width={60} height={14} rx={6} fill="#c9ccd2" stroke={INK} strokeWidth={3} /></g>)}</g>
  {/* desk */}
  <path d="M100,760 L1600,760 L1660,830 L40,830 Z" fill="#6a4630" stroke={INK} strokeWidth={6} /><path d="M100,760 L1600,760 L1660,830 L40,830 Z" fill="#fff" filter="url(#ow)" opacity={0.7} />
  <rect x={50} y={830} width={1600} height={300} fill="#4a2e1c" stroke={INK} strokeWidth={6} />
  <g transform="translate(260,700)"><rect x={0} y={20} width={70} height={40} fill="#111" stroke={INK} strokeWidth={4} /><path d="M10,20 Q35,-20 60,20" stroke="#111" strokeWidth={12} fill="none" /></g>
  <g transform="translate(1380,640)"><path d="M0,120 L30,40 L70,40 L100,120 Z" fill="#2f5a3a" stroke={INK} strokeWidth={4} /><rect x={46} y={120} width={8} height={0} /><ellipse cx={50} cy={124} rx={56} ry={8} fill="#2a2a2a" /></g>
  <rect {...FULL} fill="url(#ol)" /><rect {...FULL} fill="url(#ov)" />
</>);

// ================= COURTROOM (judge bench centre; dock right; floor y=900) =================
export const PlCourt: React.FC = () => W(<>
  <defs>{grain("kg", 0.12)}{wood("kw", "0.42 0.27 0.16", "0.006 0.1")}
    <linearGradient id="kwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3a2a1e" /><stop offset="100%" stopColor="#5a4230" /></linearGradient>
    <radialGradient id="kl" cx="50%" cy="10%" r="70%"><stop offset="0%" stopColor="#fff2d0" stopOpacity="0.45" /><stop offset="100%" stopColor="#fff2d0" stopOpacity="0" /></radialGradient>
    <radialGradient id="kv" cx="50%" cy="45%" r="70%"><stop offset="55%" stopColor="#000" stopOpacity="0" /><stop offset="100%" stopColor="#000" stopOpacity="0.6" /></radialGradient></defs>
  <rect {...FULL} fill="url(#kwall)" />
  {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={-220 + i * 200} y={-100} width={180} height={560} fill="#4a3424" stroke="#2a1c12" strokeWidth={5} /><rect x={-200 + i * 200} y={-80} width={140} height={520} fill="none" stroke="#6a4a32" strokeWidth={3} /></g>)}
  <rect x={-240} y={-160} width={2400} height={700} fill="#fff" filter="url(#kg)" />
  {/* generic crest */}
  <g transform="translate(960,90)"><path d="M-80,-70 L80,-70 L80,20 Q80,80 0,110 Q-80,80 -80,20 Z" fill="#c9a24a" stroke={INK} strokeWidth={6} /><path d="M-50,-40 L50,-40 L50,20 Q50,60 0,80 Q-50,60 -50,20 Z" fill="#7a1f22" stroke={INK} strokeWidth={4} /><circle cx={0} cy={10} r={18} fill="#c9a24a" stroke={INK} strokeWidth={3} />
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 90},-50 Q${sd * 150},0 ${sd * 100},90`} stroke="#c9a24a" strokeWidth={14} fill="none" strokeLinecap="round" />)}</g>
  {/* judge bench */}
  <path d="M500,360 L1420,360 L1440,600 L480,600 Z" fill="#6a4630" stroke={INK} strokeWidth={6} /><rect x={480} y={360} width={960} height={240} fill="#fff" filter="url(#kw)" opacity={0.6} />
  {Array.from({ length: 6 }, (_, i) => <rect key={i} x={520 + i * 152} y={400} width={124} height={170} fill="none" stroke="#3a2418" strokeWidth={4} />)}
  <rect x={470} y={340} width={980} height={30} fill="#4a2e1c" stroke={INK} strokeWidth={5} />
  {/* dock rail right + witness box left */}
  <g transform="translate(1560,620)"><rect x={0} y={0} width={500} height={280} fill="#5a3a24" stroke={INK} strokeWidth={6} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={20 + i * 54} y={-150} width={10} height={150} fill="#3a2418" />)}<rect x={0} y={-160} width={500} height={16} fill="#3a2418" stroke={INK} strokeWidth={4} /></g>
  <g transform="translate(-120,640)"><rect x={0} y={0} width={420} height={260} fill="#5a3a24" stroke={INK} strokeWidth={6} /><rect x={0} y={0} width={420} height={260} fill="#fff" filter="url(#kw)" opacity={0.5} /></g>
  {/* exhibits table centre */}
  <path d="M560,780 L1360,780 L1400,830 L520,830 Z" fill="#6a4630" stroke={INK} strokeWidth={6} />
  <path d="M-240,900 L2160,900 L2160,1240 L-240,1240 Z" fill="#3a2418" /><path d="M-240,900 L2160,900 L2160,1240 L-240,1240 Z" fill="#fff" filter="url(#kw)" opacity={0.3} />
  <rect {...FULL} fill="url(#kl)" /><rect {...FULL} fill="url(#kv)" />
</>);

export const PLATES: [string, React.FC][] = [
  ["GtrSky", () => <PlSky />], ["GtrSkyDawn", () => <PlSky dawn />], ["GtrLand", () => <PlLand />], ["GtrLandDawn", () => <PlLand dawn />], ["GtrFg", PlFg],
  ["GtrFarmNight", () => <PlFarm />], ["GtrFarmDay", () => <PlFarm day />], ["GtrFarmIn", PlFarmIn], ["GtrDen", PlDen], ["GtrCoach", PlCoach], ["GtrOffice", PlOffice], ["GtrCourt", PlCourt],
];
