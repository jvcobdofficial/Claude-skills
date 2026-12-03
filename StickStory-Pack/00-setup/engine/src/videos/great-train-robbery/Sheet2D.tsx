// 2D character catalogue: every hair style, outfit, accessory, expression and pose the StickStory rig2 supports.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Character, Look2, P2, Expr } from "../../styles/stickstory/rig2";
import { S } from "../../styles/stickstory/core";
import { REYNOLDS, BIGGS, MILLS, BUTLER, MASK, POLICE, JUDGE, ETHEL, HERDSMAN, OLDDRIVER } from "./Common";
const base: Look2 = { hair: "side", hairColor: "#3a2a20", hairLight: "#6a5040", hoodie: ["#5b45e8", "#2a1c8a", "#8f7dff"], print: "#47d7ff" };
const Row: React.FC<{ y: number; title: string; items: { L: Look2; label: string; e?: Expr; p?: keyof typeof P2 }[]; R?: number }> = ({ y, title, items, R = 58 }) => {
  const gap = 1760 / items.length;
  return <>
    <div style={{ position: "absolute", left: 40, top: y - 175, fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: S.accent.gold }}>{title}</div>
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {items.map((it, i) => <Character key={i} id={`s${y}${i}`} x={120 + i * gap + gap / 2 - 40} y={y} R={R} L={it.L} pose={P2[it.p ?? "idle"]} expr={{ e: it.e ?? "neutral", at: -9 }} />)}
    </svg>
    {items.map((it, i) => <div key={i} style={{ position: "absolute", left: 120 + i * gap - 40, top: y + 112, width: gap, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 19, color: "#fff", whiteSpace: "nowrap" }}>{it.label}</div>)}
  </>;
};
export const Sheet2D: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(#1b2133,#0c0f18)" }}>
  <div style={{ position: "absolute", left: 40, top: 14, fontFamily: S.bold, fontWeight: 900, fontSize: 40, color: "#fff" }}>STICKSTORY 2D CHARACTER RIG - everything it can draw</div>
  <Row y={300} title="HAIR + ACCESSORIES" items={[{ L: { ...base, hair: "spiky" }, label: "spiky" }, { L: { ...base, hair: "side" }, label: "side part" }, { L: { ...base, hair: "swoop" }, label: "swoop" }, { L: { ...base, hair: "bob", hairColor: "#a0522d" }, label: "bob" }, { L: { ...base, hair: "bald", wrinkles: true }, label: "bald + wrinkles" }, { L: { ...base, glasses: "round" }, label: "round glasses" }, { L: { ...base, glasses: "rect" }, label: "rect glasses" }, { L: { ...base, glasses: "sun" }, label: "sunglasses" }, { L: { ...base, mustache: true, beard: true }, label: "beard + mustache" }, { L: { ...base, hair: "bob", lips: "#c0405a", earrings: "#ffd166" }, label: "lips + earrings" }, { L: { ...base, hat: ["#2a2a2e", "#151518"] }, label: "fedora" }, { L: { ...base, cap: ["#1c2540", "#0d1222"] }, label: "police cap" }]} />
  <Row y={630} title="OUTFITS + LOOKS (incl. the Great Train Robbery cast)" items={[{ L: { ...base, outfit: "hoodie" }, label: "hoodie" }, { L: { ...base, outfit: "jacket", hoodie: ["#2a2a30", "#111115", "#4a4a55"] }, label: "jacket" }, { L: { ...base, outfit: "suit", hoodie: ["#26272e", "#141419", "#44465a"], shirt: "#eee", tie: "#a01" }, label: "suit + tie" }, { L: { ...base, outfit: "tshirt", hoodie: ["#2e9e55", "#1a5a30", "#5ac47a"] }, label: "t-shirt" }, { L: REYNOLDS, label: "Reynolds" }, { L: BIGGS, label: "Biggs" }, { L: MILLS, label: "Mills" }, { L: BUTLER, label: "Butler" }, { L: MASK, label: "masked robber" }, { L: POLICE, label: "police" }, { L: JUDGE, label: "judge" }, { L: ETHEL, label: "Ethel" }]} />
  <Row y={960} title="EXPRESSIONS (9)" R={52} items={(["neutral", "happy", "laugh", "smirk", "focused", "worried", "sad", "angry", "shock"] as Expr[]).map((e) => ({ L: HERDSMAN, label: e, e }))} />
  <Row y={1290} title="POSES (10, extendable)" R={46} items={(Object.keys(P2) as (keyof typeof P2)[]).map((p) => ({ L: OLDDRIVER, label: p as string, p, e: p === "recoil" || p === "headGrab" ? "shock" as Expr : p === "slump" ? "sad" as Expr : "neutral" as Expr }))} />
</AbsoluteFill>;
