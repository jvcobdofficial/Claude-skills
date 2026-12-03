// Great Train Robbery - full video assembly. Voice is the clock (words.json); shots switch on sentence starts.
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { clamp, Finish, Shot, Tr, useSec } from "../../styles/stickstory/core";
import { DURATION } from "./Common";
import * as A from "./SceneA";
import * as B from "./SceneB";
import * as C from "./SceneC";
import * as D from "./SceneD";
type Row = [string, number, number, React.FC, Tr?, Tr?, (1 | -1)?];
export const SHOTS: Row[] = [
  ["s01", 0, 15.5, A.Sc01, "cut", "whip"], ["s02", 15.5, 28.8, A.Sc02, "whip", "whip"], ["s03", 28.8, 34.9, A.Sc03, "whip", "whip"], ["s04", 34.9, 38.4, A.Sc04, "whip", "zoom"],
  ["s05", 38.4, 51.0, A.Sc05, "zoom", "whip"], ["s06", 51.0, 55.7, A.Sc06, "whip", "zoom"], ["s07", 55.7, 86.6, A.Sc07, "zoom", "whip"], ["s08", 86.6, 100.9, A.Sc08, "whip", "cut"],
  ["s08b", 100.9, 109.1, A.Sc08b, "cut", "whip"], ["s09", 109.1, 128.4, A.Sc09, "whip", "whip"], ["s10", 128.4, 138.3, A.Sc10, "whip", "zoom"], ["s11", 138.3, 153.6, A.Sc11, "zoom", "whip"],
  ["s12", 153.6, 177.6, B.Sc12, "whip", "cut"], ["s13", 177.6, 194.7, B.Sc13, "cut", "whip"], ["s14", 194.7, 197.0, B.Sc14, "whip", "cut"], ["s15", 197.0, 236.7, B.Sc15, "cut", "zoom"],
  ["s16", 236.7, 244.1, B.Sc16, "zoom", "whip"], ["s17", 244.1, 260.0, B.Sc17, "whip", "whip"],
  ["s18", 260.0, 278.7, C.Sc18, "whip", "zoom"], ["s19", 278.7, 294.8, C.Sc19, "zoom", "whip"], ["s20", 294.8, 308.6, C.Sc20, "whip", "cut"], ["s20b", 308.6, 315.3, C.Sc20b, "cut", "cut"],
  ["s20c", 315.3, 318.4, C.Sc20c, "cut", "whip"], ["s21", 318.4, 330.5, C.Sc21, "whip", "whip"], ["s22", 330.5, 347.4, C.Sc22, "whip", "zoom"], ["s23", 347.4, 364.0, C.Sc23, "zoom", "whip"],
  ["s24", 364.0, 377.4, C.Sc24, "whip", "cut"], ["s24b", 377.4, 396.3, C.Sc24b, "cut", "whip"], ["s25a", 396.3, 399.0, C.Sc25a, "whip", "whip"], ["s25b", 399.0, 410.6, C.Sc25b, "whip", "whip"],
  ["s25c", 410.6, 417.0, C.Sc25c, "whip", "zoom"], ["s25d", 417.0, 426.0, C.Sc25d, "zoom", "whip"],
  ["s26", 426.0, 431.8, D.Sc26, "whip", "whip"], ["s27", 431.8, 446.9, D.Sc27, "whip", "zoom"], ["s28", 446.9, 483.9, D.Sc28, "zoom", "whip"], ["s29", 483.9, 500.8, D.Sc29, "whip", "cut"],
  ["s30", 500.8, 511.8, D.Sc30, "cut", "whip"], ["s31", 511.8, 533.5, D.Sc31, "whip", "whip"], ["s32", 533.5, 568.7, D.Sc32, "whip", "zoom"], ["s33", 568.7, 583, D.Sc33, "zoom", "cut"],
];
export const GtrVideo: React.FC = () => { const { s } = useSec(); const end = interpolate(s, [DURATION - 0.5, DURATION], [0, 1], clamp);
  return <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map(([id, a, b, C, i, o, d]) => <Shot key={id} id={id} a={a} b={b} inTr={i} outTr={o} dir={d ?? 1}><C /></Shot>)}
    <Finish /><AbsoluteFill style={{ background: "#000", opacity: end }} />
    <Audio src={staticFile("great-train-robbery/mix.wav")} />
  </AbsoluteFill>; };
