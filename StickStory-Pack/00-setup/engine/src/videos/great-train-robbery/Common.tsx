// Great Train Robbery - shared helpers: word clock, plates, looks, cards.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile } from "remotion";
import { clamp, prog, S, useSec } from "../../styles/stickstory/core";
import { Look2 } from "../../styles/stickstory/rig2";
import WORDS from "./words.json";
export { REYNOLDS, BIGGS, MILLS, BUTLER } from "./Cast";

export const DURATION = 581.63 + 1.0;
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
/** start time (s) of the first word matching `w` at/after `after` seconds. Voice is the clock. */
export const W = (w: string, after = 0): number => { const n = norm(w); const hit = (WORDS as { word: string; start: number }[]).find((x) => x.start >= after - 0.5 && norm(x.word) === n); if (!hit) throw new Error(`word ${w} after ${after} not found`); return hit.start; };
export const WE = (w: string, after = 0): number => { const n = norm(w); const hit = (WORDS as { word: string; start: number; end: number }[]).find((x) => x.start >= after - 0.01 && norm(x.word) === n); if (!hit) throw new Error(`word ${w}`); return hit.end; };

export const plate = (n: string, style?: React.CSSProperties) => <Img src={staticFile(`great-train-robbery/plate_${n}.png`)} style={{ position: "absolute", left: -240, top: -160, width: 2400, height: 1400, ...style }} />;
export const Svg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}>{children}</svg>;
export const fmt = (n: number) => Math.round(n).toLocaleString("en-GB");
/** number roll (HTML text) */
export const Roll: React.FC<{ from: number; to: number; t: number; d?: number; pre?: string; suf?: string }> = ({ from, to, t, d = 0.7, pre = "", suf = "" }) => { const { s } = useSec(); const v = interpolate(s, [t, t + d], [from, to], { ...clamp, easing: Easing.out(Easing.cubic) }); return <>{pre}{fmt(v)}{suf}</>; };
/** fade-in caption (HTML) */
export const Cap: React.FC<{ x: number; y: number; t: number; t2?: number; size?: number; color?: string; children: React.ReactNode; align?: "left" | "center" | "right"; font?: "hand" | "bold"; w?: number }> = ({ x, y, t, t2 = 9999, size = 54, color = "#fff", children, align = "center", font = "hand", w = 1600 }) => {
  const { s } = useSec(); if (s < t || s > t2 + 0.25) return null; const o = prog(s, t, 0.25) * (1 - prog(s, t2, 0.25)); const dy = (1 - prog(s, t, 0.35)) * 18;
  return <div style={{ position: "absolute", left: align === "center" ? x - w / 2 : align === "right" ? x - w : x, top: y + dy, width: w, textAlign: align, opacity: o, fontFamily: font === "hand" ? S.hand : S.bold, fontWeight: font === "hand" ? 700 : 900, fontSize: size, color, lineHeight: 1.12, textShadow: "0 4px 12px rgba(0,0,0,0.75)" }}>{children}</div>;
};
/** camera keys whose values may be functions of s (tracking). Eased (bezier .65,0,.35,1) between keys. Returns one Cam key. */
type CV = number | ((s: number) => number);
export type CK = { t: number; x: CV; y: CV; z?: CV };
const ev = (v: CV | undefined, s: number, d = 1) => v === undefined ? d : typeof v === "function" ? v(s) : v;
export const camAt = (keys: CK[], s: number) => {
  if (s <= keys[0].t) return [{ t: 0, x: ev(keys[0].x, s), y: ev(keys[0].y, s), z: ev(keys[0].z, s) }];
  for (let i = 0; i < keys.length - 1; i++) { const a = keys[i], b = keys[i + 1]; if (s < b.t) { const p = Easing.bezier(0.65, 0, 0.35, 1)((s - a.t) / (b.t - a.t));
    const L = (u: CV | undefined, v: CV | undefined, d = 1) => ev(u, s, d) + (ev(v, s, d) - ev(u, s, d)) * p; return [{ t: 0, x: L(a.x, b.x, 0), y: L(a.y, b.y, 0), z: L(a.z, b.z) }]; } }
  const l = keys[keys.length - 1]; return [{ t: 0, x: ev(l.x, s), y: ev(l.y, s), z: ev(l.z, s) }];
};
/** visible window helper */
export const vis = (s: number, a: number, b: number) => s >= a && s < b;
/** pop scale for HTML/SVG groups */
export const popS = (s: number, t: number) => s < t ? 0 : interpolate(s, [t, t + 0.12, t + 0.26], [0.2, 1.12, 1], clamp);
/** flickering fire overlay */
export const FireGlow: React.FC<{ o: number }> = ({ o }) => { const { s } = useSec(); if (o <= 0) return null; const fl = 0.75 + 0.25 * Math.sin(s * 23) * Math.sin(s * 7.3);
  return <AbsoluteFill style={{ pointerEvents: "none", opacity: o }}>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 100%, rgba(255,120,30,${0.55 * fl}), rgba(255,60,0,0) 70%)`, mixBlendMode: "screen" }} />
    <svg width={1920} height={1080} style={{ position: "absolute" }}>{Array.from({ length: 26 }, (_, i) => { const x = (i / 25) * 1920 + Math.sin(s * 3 + i) * 20; const h = 160 + 120 * Math.abs(Math.sin(s * (4 + (i % 5)) + i * 1.7));
      return <path key={i} d={`M${x - 60},1080 Q${x - 30},${1080 - h * 0.6} ${x},${1080 - h} Q${x + 30},${1080 - h * 0.6} ${x + 60},1080 Z`} fill={i % 2 ? "#ff7a1a" : "#ffb020"} opacity={0.75} />; })}</svg>
    {Array.from({ length: 30 }, (_, i) => { const ph = (s * 0.5 + random(`em${i}`)) % 1; return <div key={i} style={{ position: "absolute", left: random(`ex${i}`) * 1920, top: 1080 - ph * 900, width: 6, height: 6, borderRadius: 3, background: "#ffcf6a", opacity: 1 - ph }} />; })}
  </AbsoluteFill>; };
/** sepia / memory look wrapper */
export const sepia = (on: boolean): React.CSSProperties => on ? { filter: "sepia(0.75) saturate(0.8) contrast(1.05) brightness(0.95)" } : {};

// ---------- generic looks ----------
const SK: [string, string, string] = ["#f6d2b8", "#e3ad8c", "#b77a5a"];
export const MASK: Look2 = { hair: "bald", hairColor: "#22222a", hairLight: "#3a3a46", outfit: "jacket", hoodie: ["#2c3038", "#181a20", "#4a4e5a"], shirt: "#22252c", skin: ["#5a5e6e", "#444856", "#2a2c36"], brow: "#0a0a0c" };
export const MASK2: Look2 = { ...MASK, hoodie: ["#3a3426", "#221e16", "#5a5240"], skin: ["#5e5a52", "#48443e", "#2c2a26"] };
export const POLICE: Look2 = { hair: "side", hairColor: "#3a2a20", hairLight: "#6a5040", outfit: "suit", hoodie: ["#1c2540", "#10162a", "#34406a"], shirt: "#f0f0f0", tie: "#111", skin: SK, cap: ["#1c2540", "#0d1222"] };
export const DET: Look2 = { hair: "side", hairColor: "#4a3628", hairLight: "#7a5a44", outfit: "suit", hoodie: ["#5a4a3a", "#3a2e24", "#7a6a56"], shirt: "#eee8da", tie: "#5a1a1a", skin: SK, hat: ["#4a3a2a", "#2a1e14"], mustache: true, brow: "#4a3628" };
export const POSTMAN: Look2 = { hair: "side", hairColor: "#5a4030", hairLight: "#8a6a50", outfit: "jacket", hoodie: ["#2a3a5a", "#1a2440", "#4a5a80"], shirt: "#dcd6c6", skin: SK, cap: ["#2a3a5a", "#1a2440"] };
export const WHITBY: Look2 = { hair: "swoop", hairColor: "#3a2a1c", hairLight: "#6a5038", outfit: "jacket", hoodie: ["#3a4a5a", "#24303c", "#5a6a7c"], shirt: "#d8d2c2", skin: SK };
export const OLDDRIVER: Look2 = { hair: "bald", hairColor: "#c9c4bc", hairLight: "#eeeae2", outfit: "jacket", hoodie: ["#4a4038", "#2e2822", "#6a5e52"], shirt: "#d8d2c2", skin: ["#f3ccb0", "#dca585", "#a8705a"], mustache: true, wrinkles: true, brow: "#c9c4bc" };
export const JUDGE: Look2 = { hair: "bob", hairColor: "#f1eee6", hairLight: "#ffffff", outfit: "suit", hoodie: ["#8a1c1c", "#5a1010", "#b03030"], shirt: "#ffffff", tie: "#ffffff", skin: ["#f3ccb0", "#dca585", "#a8705a"], wrinkles: true, brow: "#bdb8ae", glasses: "round" };
export const ETHEL: Look2 = { hair: "bob", hairColor: "#6a4a30", hairLight: "#9a7050", outfit: "tshirt", hoodie: ["#4a7a8a", "#2e5260", "#6a9aaa"], skin: SK, lips: "#b0404a", earrings: "#e8e0c8" };
export const HERDSMAN: Look2 = { hair: "side", hairColor: "#7a6a5a", hairLight: "#a89a8a", outfit: "jacket", hoodie: ["#4a5a3a", "#2e3a24", "#6a7a52"], shirt: "#d8d2c2", skin: ["#f0c4a0", "#d89a78", "#a46a4a"], hat: ["#5a4a36", "#3a2e20"], mustache: true, wrinkles: true };
export const CORDREY: Look2 = { hair: "side", hairColor: "#3a2a20", hairLight: "#6a5040", outfit: "suit", hoodie: ["#4a4a52", "#2e2e34", "#6a6a74"], shirt: "#e8e4da", tie: "#2a3a5a", skin: SK };
export const FIELD: Look2 = { hair: "side", hairColor: "#2a221c", hairLight: "#5a4a3c", glasses: "round", outfit: "suit", hoodie: ["#2e3440", "#1a1e26", "#4a5262"], shirt: "#f0ece2", tie: "#6a1a1a", skin: SK };
export const GOODY: Look2 = { hair: "swoop", hairColor: "#1a1410", hairLight: "#3a2e24", outfit: "suit", hoodie: ["#3a3a46", "#22222c", "#5a5a6a"], shirt: "#e8e4da", tie: "#7a1a1a", skin: SK };
export const WILSON: Look2 = { hair: "side", hairColor: "#c9a46a", hairLight: "#e8cc94", outfit: "jacket", hoodie: ["#5a4a3a", "#3a2e24", "#7a6a56"], shirt: "#e0dacb", skin: SK };
export const EDWARDS: Look2 = { hair: "bald", hairColor: "#4a3a2c", hairLight: "#6a5a4a", outfit: "jacket", hoodie: ["#3a4a3a", "#243024", "#5a6a5a"], shirt: "#d8d2c2", skin: ["#f0c4a0", "#d89a78", "#a46a4a"], mustache: true };
export const JAMES: Look2 = { hair: "spiky", hairColor: "#3a2a1c", hairLight: "#6a5038", outfit: "jacket", hoodie: ["#6a2a2a", "#421818", "#8a4040"], shirt: "#e8e4da", skin: SK };
export const DALY: Look2 = { hair: "swoop", hairColor: "#5a4030", hairLight: "#8a6a50", outfit: "suit", hoodie: ["#3a3a3a", "#222", "#555"], shirt: "#eee", tie: "#333", skin: SK };
export const LAWYER: Look2 = { hair: "bob", hairColor: "#e8e4dc", hairLight: "#fff", outfit: "suit", hoodie: ["#111216", "#050507", "#2a2c34"], shirt: "#fff", tie: "#fff", skin: SK };

/** small dark info card (HTML) with big number + label */
export const StatCard: React.FC<{ x: number; y: number; t: number; t2?: number; big: React.ReactNode; label: string; color?: string; w?: number }> = ({ x, y, t, t2 = 9999, big, label, color = S.accent.gold, w = 520 }) => {
  const { s } = useSec(); if (s < t || s > t2 + 0.25) return null; const p = popS(s, t); const o = 1 - prog(s, t2, 0.25);
  return <div style={{ position: "absolute", left: x, top: y, width: w, transform: `scale(${p})`, transformOrigin: "0 50%", opacity: o, background: "rgba(12,12,16,0.86)", borderLeft: `12px solid ${color}`, borderRadius: 8, padding: "16px 28px", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
    <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 84, color: "#fff", lineHeight: 1 }}>{big}</div>
    <div style={{ fontFamily: S.hand, fontWeight: 700, fontSize: 36, color, marginTop: 6 }}>{label}</div></div>;
};
