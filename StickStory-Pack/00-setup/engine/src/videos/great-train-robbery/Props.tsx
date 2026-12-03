// Great Train Robbery - props (SVG, centred/anchored as noted). Clean cel-shaded style matching the kit.
import React from "react";
import { interpolate, random } from "remotion";
import { clamp, prog, S, useSec } from "../../styles/stickstory/core";
const INK = S.ink;

// ---------- train (side view, faces right; anchor = rail level at the nose; length grows to the left) ----------
const Wheel: React.FC<{ x: number; y: number; r: number; rot: number }> = ({ x, y, r, rot }) =>
  <g transform={`translate(${x},${y})`}><circle r={r} fill="#1b1b20" stroke={INK} strokeWidth={4} /><circle r={r * 0.62} fill="#3a3a44" />
    <g transform={`rotate(${rot})`}>{[0, 60, 120].map((a) => <rect key={a} x={-r * 0.6} y={-2.5} width={r * 1.2} height={5} fill="#15151a" transform={`rotate(${a})`} />)}</g><circle r={r * 0.18} fill="#8a8a96" /></g>;
/** 1960s diesel loco + carriages. dist = travelled px (wheel spin). lit = cab/window glow. cars = number of carriages. gap = coupling gap after car index `split`. */
export const Train: React.FC<{ dist: number; cars?: number; lit?: boolean; split?: number; gap?: number; head?: boolean; label?: boolean }> = ({ dist, cars = 4, lit = true, split = -1, gap = 0, head = true, label = true }) => {
  const rot = dist / 22 * 57.3; const L = 560, CL = 470; const parts: React.ReactNode[] = [];
  for (let i = 0; i < cars; i++) {
    const x0 = -L - (i + 1) * (CL + 14) - (i > split && split >= 0 ? gap : 0); const hvp = i === 0;
    parts.push(<g key={i} transform={`translate(${x0},0)`}>
      <rect x={0} y={-218} width={CL} height={170} rx={10} fill={hvp ? "#7a1f22" : "#6a1a1d"} stroke={INK} strokeWidth={5} />
      <rect x={0} y={-218} width={CL} height={26} rx={10} fill="#3a1012" stroke={INK} strokeWidth={4} />
      <rect x={6} y={-120} width={CL - 12} height={8} fill="#c9a24a" opacity={0.8} />
      {Array.from({ length: hvp ? 2 : 6 }, (_, j) => { const n = hvp ? 2 : 6; const w = hvp ? 60 : 50; const xx = hvp ? 80 + j * 250 : 24 + j * ((CL - 48) / n);
        return <rect key={j} x={xx} y={-182} width={w} height={44} rx={4} fill={lit ? "#ffd98a" : "#24242c"} stroke={INK} strokeWidth={3} style={lit ? { filter: "drop-shadow(0 0 10px rgba(255,200,110,0.8))" } : undefined} />; })}
      {hvp && label && <text x={CL / 2} y={-80} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#e9c46a">ROYAL MAIL</text>}
      {!hvp && <text x={CL / 2} y={-80} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={20} fill="#d8b46a" opacity={0.85}>TRAVELLING POST OFFICE</text>}
      <rect x={20} y={-48} width={CL - 40} height={16} fill="#141418" />
      <Wheel x={60} y={-20} r={26} rot={rot} /><Wheel x={124} y={-20} r={26} rot={rot} /><Wheel x={CL - 124} y={-20} r={26} rot={rot} /><Wheel x={CL - 60} y={-20} r={26} rot={rot} />
    </g>);
  }
  return <g>
    {parts}
    {/* locomotive */}
    <g transform={`translate(${-L},0)`}>
      <path d={`M0,-240 L${L - 120},-240 Q${L - 40},-236 ${L - 8},-170 L${L},-60 L0,-60 Z`} fill="#2f6b4f" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M0,-240 L${L - 120},-240 Q${L - 60},-238 ${L - 34},-200 L0,-200 Z`} fill="#3f8a66" opacity={0.7} />
      <rect x={0} y={-104} width={L} height={18} fill="#e9c46a" opacity={0.9} />
      <path d={`M${L - 108},-226 L${L - 56},-226 Q${L - 34},-212 ${L - 26},-176 L${L - 108},-176 Z`} fill={lit ? "#ffe2a0" : "#1e2a24"} stroke={INK} strokeWidth={4} style={lit ? { filter: "drop-shadow(0 0 12px rgba(255,210,120,0.9))" } : undefined} />
      {[60, 150, 240, 330].map((x) => <g key={x}>{Array.from({ length: 5 }, (_, j) => <rect key={j} x={x + j * 12} y={-186} width={6} height={60} fill="#244f3a" />)}</g>)}
      <text x={210} y={-140} fontFamily={S.bold} fontWeight={900} fontSize={22} fill="#e9c46a" opacity={0.9}>D326</text>
      <rect x={10} y={-60} width={L - 20} height={18} fill="#141418" />
      {[50, 110, 170, L - 170, L - 110, L - 50].map((x) => <Wheel key={x} x={x} y={-24} r={24} rot={rot} />)}
      {head && <><circle cx={L - 14} cy={-82} r={12} fill="#fff6d0" stroke={INK} strokeWidth={3} />
        <path d={`M${L - 4},-82 L${L + 900},-200 L${L + 900},40 Z`} fill="url(#headbeam)" opacity={0.55} /></>}
      <defs><linearGradient id="headbeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#fff3c4" stopOpacity="0.8" /><stop offset="100%" stopColor="#fff3c4" stopOpacity="0" /></linearGradient></defs>
    </g>
  </g>;
};
/** straight rail track (world coords) */
export const Track: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) =>
  <g><rect x={x0} y={y + 4} width={x1 - x0} height={26} fill="#2a2420" />
    {Array.from({ length: Math.ceil((x1 - x0) / 46) }, (_, i) => <rect key={i} x={x0 + i * 46} y={y + 2} width={26} height={16} fill="#3b2f26" stroke="#120d0a" strokeWidth={2} />)}
    <rect x={x0} y={y - 4} width={x1 - x0} height={7} fill="#8d8f99" /><rect x={x0} y={y - 4} width={x1 - x0} height={2} fill="#d9dbe4" /></g>;

// ---------- colour-light signal (anchor = foot of post) ----------
export const Signal: React.FC<{ state: "green" | "red" | "off"; glove?: number; battery?: number; s?: number }> = ({ state, glove = 0, battery = 0 }) => {
  const lamp = (y: number, c: string, on: boolean) => <g><circle cx={0} cy={y} r={30} fill="#0b0b0e" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={y} r={22} fill={on ? c : "#2a2a30"} style={on ? { filter: `drop-shadow(0 0 22px ${c}) drop-shadow(0 0 50px ${c})` } : undefined} />
    {on && <circle cx={-7} cy={y - 7} r={6} fill="#fff" opacity={0.6} />}<path d={`M-32,${y - 30} Q0,${y - 52} 32,${y - 30}`} stroke="#111" strokeWidth={10} fill="none" /></g>;
  return <g>
    <rect x={-10} y={-560} width={20} height={560} fill="#3a3a42" stroke={INK} strokeWidth={4} />
    <rect x={-46} y={-720} width={92} height={190} rx={18} fill="#1a1a20" stroke={INK} strokeWidth={6} />
    {lamp(-680, "#ff3b30", state === "red")}{lamp(-590, "#4dff7a", state === "green")}
    {glove > 0 && <g transform={`translate(0,${-590 - (1 - glove) * 120}) scale(${0.6 + 0.4 * glove})`} opacity={glove}>
      <path d="M-34,24 L-34,-20 Q-34,-36 -22,-36 L-22,-50 Q-22,-60 -12,-60 Q-2,-60 -2,-50 L-2,-56 Q-2,-66 8,-66 Q18,-66 18,-56 L18,-48 Q18,-58 28,-58 Q38,-58 38,-48 L38,24 Z" fill="#5a3a24" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-36} y={16} width={76} height={18} rx={6} fill="#3e2716" stroke={INK} strokeWidth={4} /></g>}
    {battery > 0 && <g opacity={battery}>
      <path d={`M40,-680 Q${120},-600 ${150},-${80 + 300 * (1 - battery)}`} stroke="#e33" strokeWidth={5} fill="none" /><path d={`M40,-670 Q${100},-560 ${130},-${80 + 300 * (1 - battery)}`} stroke="#222" strokeWidth={5} fill="none" />
      <g transform="translate(140,-60)"><rect x={-40} y={-50} width={80} height={60} rx={6} fill="#c79a2a" stroke={INK} strokeWidth={5} /><rect x={-40} y={-50} width={80} height={16} fill="#1c1c22" /><text x={0} y={-4} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={20} fill={INK}>6V</text></g></g>}
  </g>;
};

// ---------- mail sack (centred) ----------
export const Sack: React.FC<{ w?: number; tone?: string; label?: boolean }> = ({ w = 90, tone = "#b89a6a", label = true }) =>
  <g><path d={`M${-w * 0.42},${w * 0.5} Q${-w * 0.56},${-w * 0.1} ${-w * 0.22},${-w * 0.4} L${-w * 0.12},${-w * 0.55} L${w * 0.12},${-w * 0.55} L${w * 0.22},${-w * 0.4} Q${w * 0.56},${-w * 0.1} ${w * 0.42},${w * 0.5} Z`} fill={tone} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d={`M${-w * 0.18},${-w * 0.46} L${w * 0.18},${-w * 0.46}`} stroke="#5a4428" strokeWidth={5} />
    <path d={`M${-w * 0.3},${w * 0.0} Q${-w * 0.2},${w * 0.3} ${-w * 0.28},${w * 0.45}`} stroke="#000" strokeWidth={3} opacity={0.15} fill="none" />
    {label && <text x={0} y={w * 0.24} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.17} fill="#5a3a1a" opacity={0.75}>G.P.O.</text>}</g>;

// ---------- banknote bundle / money pile ----------
export const Note: React.FC<{ w?: number; c?: string }> = ({ w = 120, c = "#7a8f6a" }) =>
  <g><rect x={-w / 2} y={-w * 0.22} width={w} height={w * 0.44} rx={4} fill={c} stroke={INK} strokeWidth={3} /><rect x={-w * 0.42} y={-w * 0.15} width={w * 0.84} height={w * 0.3} rx={3} fill="none" stroke="#e8e2c8" strokeWidth={2} opacity={0.6} />
    <circle cx={w * 0.22} cy={0} r={w * 0.1} fill="#e8e2c8" opacity={0.5} /><text x={-w * 0.2} y={w * 0.08} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.2} fill="#e8e2c8">£5</text>
    <rect x={-w * 0.06} y={-w * 0.23} width={w * 0.12} height={w * 0.46} fill="#d8c27a" stroke={INK} strokeWidth={2} /></g>;
export const MoneyPile: React.FC<{ n: number; w?: number; seed?: string; c?: string }> = ({ n, w = 120, seed = "mp", c }) => {
  const items: React.ReactNode[] = []; let k = 0; const base = Math.ceil(Math.sqrt(n * 2));
  for (let row = 0; k < n; row++) { const cnt = Math.max(1, base - row); for (let i = 0; i < cnt && k < n; i++, k++) items.push(<g key={k} transform={`translate(${(i - (cnt - 1) / 2) * w * 0.9 + (random(seed + k) - 0.5) * 10},${-row * w * 0.36}) rotate(${(random(seed + "r" + k) - 0.5) * 8})`}><Note w={w} c={c} /></g>); }
  return <g>{items}</g>;
};

// ---------- stopwatch (centred) ----------
export const Stopwatch: React.FC<{ r?: number; frac: number; label?: string; color?: string }> = ({ r = 160, frac, label, color = S.accent.red }) => {
  const a = frac * Math.PI * 2; const end = [Math.sin(a) * r * 0.8, -Math.cos(a) * r * 0.8];
  return <g><rect x={-r * 0.14} y={-r * 1.28} width={r * 0.28} height={r * 0.22} rx={6} fill="#c9c9d2" stroke={INK} strokeWidth={6} />
    <circle r={r} fill="#f4f1ea" stroke={INK} strokeWidth={10} /><circle r={r * 0.88} fill="#fffdf6" />
    {frac > 0 && <path d={`M0,0 L0,${-r * 0.8} A${r * 0.8},${r * 0.8} 0 ${frac > 0.5 ? 1 : 0} 1 ${end[0]},${end[1]} Z`} fill={color} opacity={0.3} />}
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-3} y={-r * 0.86} width={6} height={r * 0.12} fill={INK} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={0} x2={end[0]} y2={end[1]} stroke={color} strokeWidth={9} strokeLinecap="round" /><circle r={12} fill={INK} />
    {label && <text x={0} y={-r * 0.3} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={r * 0.28} fill={INK}>{label}</text>}</g>;
};

// ---------- Monopoly-style board game (generic "property board"), top view tilted by caller (centred) ----------
export const Board: React.FC<{ w?: number; glow?: number }> = ({ w = 360, glow = 0 }) => {
  const cols = ["#8b4a2b", "#9fd3f0", "#d4418e", "#f29a2e", "#e53935", "#f6e04b", "#2e9e55", "#2d4fb3"]; const cell = w / 11;
  return <g style={glow ? { filter: `drop-shadow(0 0 ${30 * glow}px #ffe9a0)` } : undefined}>
    <rect x={-w / 2} y={-w / 2} width={w} height={w} fill="#d9ecd8" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 40 }, (_, i) => { const side = Math.floor(i / 10), j = i % 10; const x = side === 0 ? w / 2 - cell * (j + 1) : side === 1 ? -w / 2 : side === 2 ? -w / 2 + cell * j : w / 2 - cell; const y = side === 0 ? w / 2 - cell : side === 1 ? w / 2 - cell * (j + 1) : side === 2 ? -w / 2 : -w / 2 + cell * j;
      return <g key={i}><rect x={x} y={y} width={cell} height={cell} fill="#eef6ec" stroke="#2b3a2b" strokeWidth={1.5} />{j % 10 !== 0 && j !== 5 && <rect x={x} y={y} width={cell} height={cell * 0.28} fill={cols[Math.floor(i / 5) % 8]} />}</g>; })}
    <rect x={-w * 0.3} y={-w * 0.07} width={w * 0.6} height={w * 0.14} fill="#c62828" stroke={INK} strokeWidth={4} transform="rotate(-38)" />
    <text x={0} y={w * 0.025} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.075} fill="#fff" transform="rotate(-38)">PROPERTY</text>
  </g>;
};
// ---------- ketchup bottle (anchor = bottom centre) ----------
export const Ketchup: React.FC<{ h?: number; print?: number }> = ({ h = 220, print = 0 }) =>
  <g><path d={`M${-h * 0.2},0 L${-h * 0.22},${-h * 0.55} Q${-h * 0.22},${-h * 0.7} ${-h * 0.08},${-h * 0.78} L${-h * 0.08},${-h * 0.92} L${h * 0.08},${-h * 0.92} L${h * 0.08},${-h * 0.78} Q${h * 0.22},${-h * 0.7} ${h * 0.22},${-h * 0.55} L${h * 0.2},0 Z`} fill="#c0251f" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-h * 0.09} y={-h * 1.02} width={h * 0.18} height={h * 0.12} rx={3} fill="#f4f1ea" stroke={INK} strokeWidth={4} />
    <rect x={-h * 0.2} y={-h * 0.48} width={h * 0.4} height={h * 0.26} rx={4} fill="#f4f1ea" stroke={INK} strokeWidth={3} /><text x={0} y={-h * 0.31} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={h * 0.08} fill="#c0251f">TOMATO</text>
    <path d={`M${-h * 0.14},${-h * 0.75} Q${-h * 0.16},${-h * 0.62} ${-h * 0.15},${-h * 0.52}`} stroke="#fff" strokeWidth={5} opacity={0.35} fill="none" />
    {print > 0 && <g transform={`translate(${h * 0.06},${-h * 0.12}) rotate(-12)`} opacity={print}><FingerPrint r={h * 0.12} color="#9be8ff" sw={2.4} /></g>}</g>;
// ---------- fingerprint (centred) ----------
export const FingerPrint: React.FC<{ r?: number; color?: string; sw?: number; draw?: number }> = ({ r = 120, color = "#9be8ff", sw = 6, draw = 1 }) =>
  <g style={{ filter: `drop-shadow(0 0 ${r * 0.08}px ${color})` }}>{Array.from({ length: 9 }, (_, i) => { const rr = r * (0.15 + i * 0.1); const gapA = 0.5 + (i % 3) * 0.35;
    return <path key={i} d={`M${Math.cos(-Math.PI / 2 + gapA) * rr},${Math.sin(-Math.PI / 2 + gapA) * rr * 1.25} A${rr},${rr * 1.25} 0 1 1 ${Math.cos(-Math.PI / 2 - gapA * 0.6) * rr},${Math.sin(-Math.PI / 2 - gapA * 0.6) * rr * 1.25}`} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.max(0, Math.min(1, draw * 1.6 - i * 0.07))} />; })}</g>;
// ---------- radio (centred) ----------
export const Radio: React.FC<{ w?: number; waves?: number }> = ({ w = 220, waves = 0 }) => { const { s } = useSec();
  return <g>{waves > 0 && [0, 1, 2].map((i) => { const ph = (s * 0.9 + i / 3) % 1; return <path key={i} d={`M${-w * (0.6 + ph * 0.9)},${-w * 0.9 - ph * 60} Q0,${-w * (1.5 + ph)} ${w * (0.6 + ph * 0.9)},${-w * 0.9 - ph * 60}`} stroke={S.accent.cyan} strokeWidth={6} fill="none" opacity={(1 - ph) * waves} />; })}
    <rect x={-w / 2} y={-w * 0.62} width={w} height={w * 0.62} rx={w * 0.08} fill="#6b4226" stroke={INK} strokeWidth={6} />
    <rect x={-w * 0.42} y={-w * 0.52} width={w * 0.5} height={w * 0.42} rx={8} fill="#d9c79a" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-w * 0.4} y1={-w * 0.48 + i * w * 0.07} x2={w * 0.06} y2={-w * 0.48 + i * w * 0.07} stroke="#8a7550" strokeWidth={2.5} />)}
    <circle cx={w * 0.26} cy={-w * 0.42} r={w * 0.08} fill="#2a1a10" stroke={INK} strokeWidth={3} /><circle cx={w * 0.26} cy={-w * 0.2} r={w * 0.08} fill="#2a1a10" stroke={INK} strokeWidth={3} />
    <path d={`M${w * 0.3},${-w * 0.62} L${w * 0.55},${-w * 1.15}`} stroke="#888" strokeWidth={4} /></g>; };
// ---------- vehicles (anchor = ground centre, facing right) ----------
export const Lorry: React.FC<{ dist?: number; color?: string; w?: number }> = ({ dist = 0, color = "#3d5a3a", w = 420 }) => { const rot = dist / 30 * 57.3;
  return <g><rect x={-w / 2} y={-w * 0.48} width={w * 0.66} height={w * 0.38} rx={6} fill={color} stroke={INK} strokeWidth={5} />
    <path d={`M${w * 0.16},${-w * 0.36} L${w * 0.38},${-w * 0.36} L${w * 0.48},${-w * 0.22} L${w * 0.48},${-w * 0.1} L${w * 0.16},${-w * 0.1} Z`} fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${w * 0.22},${-w * 0.32} L${w * 0.36},${-w * 0.32} L${w * 0.43},${-w * 0.22} L${w * 0.22},${-w * 0.22} Z`} fill="#9cc3d8" stroke={INK} strokeWidth={3} />
    <rect x={-w / 2} y={-w * 0.12} width={w * 0.98} height={w * 0.04} fill="#1a1a1e" />
    {[-w * 0.32, -w * 0.1, w * 0.34].map((x) => <Wheel key={x} x={x} y={-w * 0.06} r={w * 0.07} rot={rot} />)}</g>; };
export const LandRover: React.FC<{ dist?: number; color?: string; w?: number }> = ({ dist = 0, color = "#55624a", w = 260 }) => { const rot = dist / 20 * 57.3;
  return <g><path d={`M${-w / 2},${-w * 0.12} L${-w / 2},${-w * 0.42} L${w * 0.12},${-w * 0.42} L${w * 0.2},${-w * 0.26} L${w / 2},${-w * 0.24} L${w / 2},${-w * 0.12} Z`} fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-w * 0.1} y={-w * 0.38} width={w * 0.18} height={w * 0.1} fill="#9cc3d8" stroke={INK} strokeWidth={3} /><rect x={-w * 0.4} y={-w * 0.38} width={w * 0.24} height={w * 0.1} fill="#9cc3d8" stroke={INK} strokeWidth={3} />
    <Wheel x={-w * 0.3} y={-w * 0.08} r={w * 0.09} rot={rot} /><Wheel x={w * 0.32} y={-w * 0.08} r={w * 0.09} rot={rot} /></g>; };
export const PoliceCar: React.FC<{ dist?: number; w?: number; light?: boolean }> = ({ dist = 0, w = 300, light = true }) => { const { s } = useSec(); const rot = dist / 22 * 57.3; const on = Math.floor(s * 4) % 2 === 0;
  return <g><path d={`M${-w / 2},${-w * 0.1} L${-w / 2},${-w * 0.22} Q${-w * 0.4},${-w * 0.26} ${-w * 0.28},${-w * 0.26} L${-w * 0.16},${-w * 0.4} L${w * 0.16},${-w * 0.4} L${w * 0.28},${-w * 0.26} Q${w * 0.46},${-w * 0.25} ${w / 2},${-w * 0.18} L${w / 2},${-w * 0.1} Z`} fill="#1d2a4a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-w * 0.13} y={-w * 0.36} width={w * 0.12} height={w * 0.09} fill="#9cc3d8" stroke={INK} strokeWidth={3} /><rect x={w * 0.02} y={-w * 0.36} width={w * 0.12} height={w * 0.09} fill="#9cc3d8" stroke={INK} strokeWidth={3} />
    <rect x={-w * 0.3} y={-w * 0.2} width={w * 0.6} height={w * 0.04} fill="#e9eef8" /><text x={0} y={-w * 0.165} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.035} fill="#1d2a4a">POLICE</text>
    {light && <><rect x={-w * 0.04} y={-w * 0.47} width={w * 0.08} height={w * 0.07} rx={3} fill={on ? "#5aa8ff" : "#1a3a7a"} stroke={INK} strokeWidth={3} style={on ? { filter: "drop-shadow(0 0 18px #5aa8ff) drop-shadow(0 0 40px #5aa8ff)" } : undefined} /></>}
    <Wheel x={-w * 0.3} y={-w * 0.08} r={w * 0.08} rot={rot} /><Wheel x={w * 0.3} y={-w * 0.08} r={w * 0.08} rot={rot} /></g>; };
// ---------- paper documents (centred) ----------
export const Paper: React.FC<{ w: number; h: number; lines?: number; rot?: number; children?: React.ReactNode; tone?: string }> = ({ w, h, lines = 8, rot = 0, children, tone = "#f3ead6" }) =>
  <g transform={`rotate(${rot})`}><rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} fill="#000" opacity={0.3} style={{ filter: "blur(6px)" }} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={tone} stroke={INK} strokeWidth={4} />
    {Array.from({ length: lines }, (_, i) => <rect key={i} x={-w / 2 + w * 0.08} y={-h / 2 + h * 0.2 + i * (h * 0.7 / lines)} width={w * (0.84 - (i % 3) * 0.12)} height={Math.max(3, h * 0.012)} fill="#9a8f78" opacity={0.6} />)}{children}</g>;
/** speech bubble with handwritten text (HTML, absolutely positioned in world/screen px) */
export const Bubble: React.FC<{ x: number; y: number; text: string; t: number; t2?: number; w?: number; size?: number; tail?: "left" | "right" | "down" }> = ({ x, y, text, t, t2 = 9999, w = 520, size = 40, tail = "down" }) => {
  const { s } = useSec(); if (s < t || s > t2) return null; const p = prog(s, t, 0.25); const o = interpolate(s, [t2 - 0.2, t2], [1, 0], clamp);
  return <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: tail === "left" ? "0% 100%" : tail === "right" ? "100% 100%" : "50% 100%", opacity: p * o }}>
    <div style={{ background: "#fffdf4", border: `5px solid ${INK}`, borderRadius: 26, padding: "14px 24px", fontFamily: S.hand, fontWeight: 700, fontSize: size, color: INK, textAlign: "center", lineHeight: 1.12, boxShadow: "0 8px 24px rgba(0,0,0,0.45)" }}>{text}</div>
    <svg width={60} height={40} style={{ position: "absolute", left: tail === "left" ? 40 : tail === "right" ? w - 100 : w / 2 - 30, top: "100%", marginTop: -6 }}><path d="M8,0 L30,34 L46,0 Z" fill="#fffdf4" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><rect x={10} y={0} width={34} height={7} fill="#fffdf4" /></svg>
  </div>;
};
/** big black caption card */
export const BlackCard: React.FC<{ children: React.ReactNode; tint?: string }> = ({ children, tint = "#0c0c10" }) =>
  <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, background: `radial-gradient(ellipse at 50% 50%, ${tint} 0%, #020203 75%)` }}>{children}</div>;
/** big Montserrat number slam (HTML, centred at x,y) */
export const Slam: React.FC<{ x: number; y: number; t: number; size?: number; color?: string; children: React.ReactNode; rot?: number; t2?: number }> = ({ x, y, t, size = 140, color = "#fff", children, rot = -4, t2 = 9999 }) => {
  const { s } = useSec(); if (s < t || s > t2) return null; const sc = interpolate(s, [t, t + 0.12, t + 0.28], [0.3, 1.14, 1], clamp);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${sc})`, fontFamily: S.bold, fontWeight: 900, fontSize: size, color, WebkitTextStroke: `${size * 0.07}px #000`, paintOrder: "stroke fill", textShadow: `0 ${size * 0.06}px 0 #000`, whiteSpace: "nowrap", lineHeight: 1 }}>{children}</div>;
};
/** rubber stamp (HTML, centred) */
export const Stamp: React.FC<{ x: number; y: number; t: number; text: string; color?: string; size?: number; rot?: number }> = ({ x, y, t, text, color = "#d62828", size = 120, rot = -12 }) => {
  const { s } = useSec(); if (s < t) return null; const sc = interpolate(s, [t, t + 0.1, t + 0.22], [2.4, 0.94, 1], clamp); const o = interpolate(s, [t, t + 0.08], [0, 0.92], clamp);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${sc})`, opacity: o, border: `${size * 0.08}px solid ${color}`, borderRadius: size * 0.12, padding: `${size * 0.05}px ${size * 0.25}px`, fontFamily: S.bold, fontWeight: 900, fontSize: size, color, letterSpacing: "0.04em", whiteSpace: "nowrap", lineHeight: 1.05 }}>{text}</div>;
};
/** generic house/farm icon for maps (anchor bottom centre) */
export const HouseIcon: React.FC<{ w?: number; c?: string }> = ({ w = 40, c = "#c9a77a" }) =>
  <g><rect x={-w / 2} y={-w * 0.6} width={w} height={w * 0.6} fill={c} stroke={INK} strokeWidth={3} /><path d={`M${-w * 0.62},${-w * 0.58} L0,${-w * 1.05} L${w * 0.62},${-w * 0.58} Z`} fill="#7a3b2a" stroke={INK} strokeWidth={3} strokeLinejoin="round" /></g>;
/** map pin (anchor = tip) */
export const Pin: React.FC<{ c?: string; s?: number }> = ({ c = "#d62828", s = 1 }) =>
  <g transform={`scale(${s})`}><path d="M0,0 L-6,-26 L6,-26 Z" fill="#888" /><circle cx={0} cy={-34} r={14} fill={c} stroke={INK} strokeWidth={4} /><circle cx={-4} cy={-38} r={4} fill="#fff" opacity={0.6} /></g>;
