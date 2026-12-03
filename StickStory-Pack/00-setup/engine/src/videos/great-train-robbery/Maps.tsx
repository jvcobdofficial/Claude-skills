// Great Train Robbery - two vintage "police paper map" plates (3840x2160, rendered once to JPEG at 2x).
// GB overview (real borders) + Buckinghamshire detail (procedural towns, railway, Thames, roads from real coordinates).
import React from "react";
import { AbsoluteFill, random } from "remotion";
import GB from "../../../public/great-train-robbery/gb.json";
const INK = "#2a1f18";
export const gxy = (lon: number, lat: number): [number, number] => { const p = GB.proj; return [(lon - p.lon0) * p.c * p.k, (p.latTop - lat) * p.k]; };
// detail projection: lon -2.6..1.3, lat top 52.55
const DC = Math.cos(51.85 * Math.PI / 180), DK = 3840 / (3.9 * DC);
export const dxy = (lon: number, lat: number): [number, number] => [(lon + 2.6) * DC * DK, (52.55 - lat) * DK];
export const MILE_PX = DK / 69.05; // px per mile on the detail map
const paperDefs = (id: string) => <defs>
  <filter id={`pp${id}`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="5" seed="7" /><feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0 0.2  0 0 0 0.35 0" /></filter>
  <filter id={`pf${id}`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="table" tableValues="0 0.12" /></feComponentTransfer><feComposite in2="SourceGraphic" operator="in" /></filter>
  <radialGradient id={`pv${id}`} cx="50%" cy="50%" r="72%"><stop offset="60%" stopColor="#5a3a1a" stopOpacity="0" /><stop offset="100%" stopColor="#5a3a1a" stopOpacity="0.45" /></radialGradient>
</defs>;
const paperBase = (id: string, sea: string) => <><rect width={3840} height={2160} fill={sea} /><rect width={3840} height={2160} filter={`url(#pp${id})`} /></>;
const paperTop = (id: string) => <><rect width={3840} height={2160} fill="#fff" filter={`url(#pf${id})`} /><rect width={3840} height={2160} fill={`url(#pv${id})`} />
  {[[0, 0], [3840, 0], [0, 2160], [3840, 2160]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={260} fill="#5a3a1a" opacity={0.12} style={{ filter: "blur(60px)" }} />)}</>;

const GB_TOWNS: [string, number, number, number][] = [["GLASGOW", -4.25, 55.86, 1], ["EDINBURGH", -3.19, 55.95, 0.7], ["NEWCASTLE", -1.61, 54.98, 0.6], ["CARLISLE", -2.94, 54.89, 0.6], ["PRESTON", -2.7, 53.76, 0.6], ["CREWE", -2.44, 53.1, 0.6], ["BIRMINGHAM", -1.9, 52.48, 0.8], ["MANCHESTER", -2.24, 53.48, 0.8], ["LONDON", -0.13, 51.51, 1.2], ["BOURNEMOUTH", -1.88, 50.72, 0.7], ["BRISTOL", -2.59, 51.45, 0.6], ["YORK", -1.08, 53.96, 0.6]];
export const GB_LINE: [number, number][] = [[-4.25, 55.86], [-3.7, 55.55], [-3.3, 55.1], [-2.94, 54.89], [-2.75, 54.4], [-2.7, 53.76], [-2.44, 53.1], [-2.1, 52.8], [-1.5, 52.4], [-1.2, 52.25], [-0.81, 52.06], [-0.66, 51.86], [-0.4, 51.66], [-0.13, 51.53]];
export const MapGB: React.FC = () => {
  const sh = GB.shapes as Record<string, string>; const uk = sh["United Kingdom"]; const others = Object.entries(sh).filter(([n]) => n !== "United Kingdom");
  return <AbsoluteFill><svg width={3840} height={2160}>{paperDefs("g")}{paperBase("g", "#b9c8c0")}
    {Array.from({ length: 30 }, (_, i) => <line key={i} x1={0} y1={i * 80} x2={3840} y2={i * 80} stroke="#8aa0a0" strokeWidth={1.2} opacity={0.25} />)}
    {[40, 22, 10].map((w, i) => <path key={w} d={Object.values(sh).join(" ")} fill="none" stroke="#7a9aa0" strokeWidth={w} opacity={0.12 + i * 0.08} strokeLinejoin="round" />)}
    {others.map(([n, d]) => <path key={n} d={d} fill="#d9cfb4" stroke="#7a6a50" strokeWidth={2} fillRule="evenodd" />)}
    <path d={uk} fill="#efe4c6" stroke={INK} strokeWidth={4} fillRule="evenodd" />
    {/* hatching on land edges */}
    <path d={uk} fill="none" stroke="#b89a6a" strokeWidth={12} opacity={0.35} />
    {/* grid lines (lat/lon) */}
    {Array.from({ length: 12 }, (_, i) => { const [x] = gxy(-14 + i * 2.5, 55); return <line key={`v${i}`} x1={x} y1={0} x2={x} y2={2160} stroke="#6a5a40" strokeWidth={1.4} opacity={0.25} strokeDasharray="10 10" />; })}
    {Array.from({ length: 10 }, (_, i) => { const [, y] = gxy(0, 58.5 - i); return <line key={`h${i}`} x1={0} y1={y} x2={3840} y2={y} stroke="#6a5a40" strokeWidth={1.4} opacity={0.25} strokeDasharray="10 10" />; })}
    {/* main line (faint, the route is animated live) */}
    <path d={"M" + GB_LINE.map(([lo, la]) => gxy(lo, la).join(",")).join(" L")} fill="none" stroke="#6a5a40" strokeWidth={5} strokeDasharray="14 10" opacity={0.6} />
    {GB_TOWNS.map(([n, lo, la, z]) => { const [x, y] = gxy(lo, la); return <g key={n}><circle cx={x} cy={y} r={8 + z * 6} fill={INK} /><circle cx={x} cy={y} r={4 + z * 3} fill="#efe4c6" />
      <text x={x + 22} y={y + 10} fontFamily="Montserrat" fontWeight={800} fontSize={24 + z * 10} fill={INK} letterSpacing={2}>{n}</text></g>; })}
    {[["SCOTLAND", -4.3, 57.2], ["ENGLAND", -1.6, 52.9], ["WALES", -3.7, 52.3], ["IRELAND", -8, 53.2], ["FRANCE", 2.5, 50.4], ["NORTH SEA", 2.4, 55.5]].map(([n, lo, la]) => { const [x, y] = gxy(lo as number, la as number); return <text key={n as string} x={x} y={y} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={60} fill="#6a5a40" opacity={0.35} letterSpacing={18}>{n}</text>; })}
    {paperTop("g")}
  </svg></AbsoluteFill>;
};
const D_TOWNS: [string, number, number, number][] = [["LONDON", -0.13, 51.51, 1.6], ["AYLESBURY", -0.81, 51.82, 1], ["OXFORD", -1.26, 51.75, 1.1], ["LUTON", -0.42, 51.88, 0.9], ["LEIGHTON BUZZARD", -0.66, 51.92, 0.7], ["BLETCHLEY", -0.73, 52.0, 0.7], ["WATFORD", -0.4, 51.66, 0.8], ["TRING", -0.66, 51.79, 0.6], ["THAME", -0.97, 51.75, 0.6], ["BEDFORD", -0.47, 52.14, 0.9], ["NORTHAMPTON", -0.9, 52.24, 0.9], ["READING", -0.97, 51.45, 1], ["HIGH WYCOMBE", -0.75, 51.63, 0.8], ["BICESTER", -1.15, 51.9, 0.6], ["DUNSTABLE", -0.52, 51.89, 0.6], ["ST ALBANS", -0.34, 51.75, 0.7], ["BANBURY", -1.34, 52.06, 0.7], ["HITCHIN", -0.28, 51.95, 0.6], ["DORKING", -0.33, 51.23, 0.7], ["WINDSOR", -0.6, 51.48, 0.6]];
const RAIL: [number, number][] = [[-0.13, 51.53], [-0.4, 51.66], [-0.55, 51.76], [-0.66, 51.8], [-0.66, 51.86], [-0.67, 51.92], [-0.73, 52.0], [-0.81, 52.06], [-0.9, 52.24], [-1.0, 52.4]];
const THAMES: [number, number][] = [[-2.6, 51.68], [-1.9, 51.67], [-1.5, 51.71], [-1.26, 51.75], [-1.28, 51.67], [-1.12, 51.6], [-0.97, 51.47], [-0.9, 51.54], [-0.77, 51.57], [-0.6, 51.48], [-0.4, 51.45], [-0.13, 51.5], [0.3, 51.47], [1.3, 51.48]];
const ROADS: [number, number][][] = [[[-0.13, 51.53], [-0.4, 51.66], [-0.6, 51.77], [-0.81, 51.82], [-1.15, 51.9], [-1.6, 52.0]], [[-0.81, 51.82], [-0.97, 51.75], [-1.26, 51.75], [-2.0, 51.8]], [[-0.13, 51.53], [-0.34, 51.75], [-0.52, 51.89], [-0.73, 52.02], [-1.0, 52.13], [-1.3, 52.3]], [[-1.26, 51.75], [-1.15, 51.9], [-1.34, 52.06]]];
export const BRIDEGO: [number, number] = [-0.6707, 51.8863], FARM: [number, number] = [-1.06, 51.80];
const pth = (pts: [number, number][]) => "M" + pts.map(([lo, la]) => dxy(lo, la).join(",")).join(" L");
export const MapDetail: React.FC = () => <AbsoluteFill><svg width={3840} height={2160}>{paperDefs("d")}
  <rect width={3840} height={2160} fill="#efe4c6" /><rect width={3840} height={2160} filter="url(#ppd)" />
  {/* field patchwork */}
  {Array.from({ length: 420 }, (_, i) => { const x = random(`fx${i}`) * 3840, y = random(`fy${i}`) * 2160, w = 60 + random(`fw${i}`) * 160, h = 40 + random(`fh${i}`) * 120;
    return <rect key={i} x={x} y={y} width={w} height={h} fill={["#e3d6ae", "#dccca0", "#e8dcb8", "#d4c79a"][i % 4]} stroke="#b8a77a" strokeWidth={1.5} opacity={0.6} transform={`rotate(${(random(`fr${i}`) - 0.5) * 30} ${x} ${y})`} />; })}
  {/* woods */}
  {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={random(`wx${i}`) * 3840} cy={random(`wy${i}`) * 2160} r={20 + random(`wr${i}`) * 50} fill="#a8b88a" opacity={0.55} />)}
  {/* contour hills (Chilterns band) */}
  {[0, 1, 2, 3].map((k) => <path key={k} d={`M${dxy(-1.3, 51.6)[0]},${dxy(-1.3, 51.6)[1] - k * 40} Q${dxy(-0.8, 51.72)[0]},${dxy(-0.8, 51.72)[1] - k * 40} ${dxy(-0.3, 51.9)[0]},${dxy(-0.3, 51.9)[1] - k * 40}`} stroke="#b0905a" strokeWidth={3} fill="none" opacity={0.5} />)}
  <path d={pth(THAMES)} stroke="#7aa6c0" strokeWidth={26} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={pth(THAMES)} stroke="#a9c8da" strokeWidth={12} fill="none" strokeLinejoin="round" />
  {ROADS.map((r, i) => <g key={i}><path d={pth(r)} stroke={INK} strokeWidth={14} fill="none" strokeLinejoin="round" /><path d={pth(r)} stroke="#e8b25a" strokeWidth={8} fill="none" strokeLinejoin="round" /></g>)}
  <path d={pth(RAIL)} stroke={INK} strokeWidth={12} fill="none" strokeLinejoin="round" /><path d={pth(RAIL)} stroke="#efe4c6" strokeWidth={6} fill="none" strokeDasharray="22 22" strokeLinejoin="round" />
  {D_TOWNS.map(([n, lo, la, z]) => { const [x, y] = dxy(lo, la); return <g key={n}><rect x={x - 14 * z} y={y - 14 * z} width={28 * z} height={28 * z} fill="#c0392b" stroke={INK} strokeWidth={4} opacity={0.85} />
    <text x={x + 24 * z} y={y + 12} fontFamily="Montserrat" fontWeight={800} fontSize={22 + z * 12} fill={INK} letterSpacing={2}>{n}</text></g>; })}
  {[["BUCKINGHAMSHIRE", -0.95, 51.98], ["OXFORDSHIRE", -1.8, 51.95], ["HERTFORDSHIRE", -0.2, 51.82], ["BEDFORDSHIRE", -0.35, 52.06]].map(([n, lo, la]) => { const [x, y] = dxy(lo as number, la as number); return <text key={n as string} x={x} y={y} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={54} fill="#6a5a40" opacity={0.3} letterSpacing={14}>{n}</text>; })}
  {/* scale bar */}
  <g transform="translate(160,2020)"><rect x={0} y={0} width={MILE_PX * 10} height={18} fill={INK} /><rect x={MILE_PX * 5} y={0} width={MILE_PX * 5} height={18} fill="#efe4c6" stroke={INK} strokeWidth={3} /><text x={0} y={-12} fontFamily="Montserrat" fontWeight={800} fontSize={28} fill={INK}>10 MILES</text></g>
  {paperTop("d")}
</svg></AbsoluteFill>;
