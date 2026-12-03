// Great Train Robbery - scenes 7:06-end (the squad, the trial, escapes, the money, Jack Mills, recap, next case).
import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { Cam, clamp, Flash, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, P2, usePose2 } from "../../styles/stickstory/rig2";
import { HandText, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { BlackCard, Board, HouseIcon, MoneyPile, Paper, Radio, Slam, Stamp, Stopwatch } from "./Props";
import { BIGGS, BUTLER, Cap, camAt, DALY, GOODY, JAMES, JUDGE, LAWYER, MILLS, plate, popS, REYNOLDS, Roll, sepia, StatCard, Svg, W, WILSON } from "./Common";
type L2 = typeof REYNOLDS;
const Head: React.FC<{ L: L2; id: string; s?: number }> = ({ L, id, s = 1 }) => <g transform={`scale(${s})`}><Character id={id} x={0} y={60} R={46} L={L} pose={P2.idle} expr={{ e: "neutral", at: -9 }} /></g>;
const Card: React.FC<{ L: L2; id: string; label?: string }> = ({ L, id, label }) => <g><rect x={-80} y={-100} width={160} height={210} fill="#f3ead6" stroke={S.ink} strokeWidth={5} /><rect x={-68} y={-88} width={136} height={140} fill="#c9c2b0" />
  <svg x={-68} y={-88} width={136} height={140} overflow="hidden"><g transform="translate(68,18)"><Head L={L} id={id} /></g></svg>{label && <text x={0} y={88} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={18} fill={S.ink}>{label}</text>}<circle cx={0} cy={-96} r={9} fill="#c0392b" stroke={S.ink} strokeWidth={2} /></g>;

// ================= SC26 thirty minutes vs a farmhouse =================
export const Sc26: React.FC = () => { const { s } = useSec(); const t0 = W("robbery", 426), tc = W("case", 428);
  return <BlackCard tint="#16121e"><Svg>
    <g transform={`translate(560,480) scale(${popS(s, t0)})`}><Stopwatch r={200} frac={interpolate(s, [t0, t0 + 1.5], [0, 0.5], clamp)} label="30 MIN" /></g>
    {s > tc && <g transform={`translate(1360,600) scale(${popS(s, tc) * 4})`}><HouseIcon w={70} c="#e8c27a" /></g>}
    <text x={960} y={560} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={70} fill="#666">VS</text></Svg>
    <Cap x={560} y={760} t={t0} size={54} w={700}>the robbery: thirty minutes</Cap>{s >= tc && <Cap x={1360} y={760} t={tc} size={54} w={700} color={S.accent.gold}>the case: built in a farmhouse</Cap>}</BlackCard>; };

// ================= SC27 Tommy Butler's squad =================
export const Sc27: React.FC = () => {
  const { s } = useSec(); const tb = W("Detective", 431), to = W("One", 439), tbi = W("Ronnie", 441), twi = W("Wilson", 443);
  const crew: [L2, string, number][] = [[BIGGS, "BIGGS", tbi], [WILSON, "WILSON", twi], [GOODY, "GOODY", twi + 0.4], [JAMES, "JAMES", twi + 0.8]];
  const bp = usePose2([{ t: tb, p: "idle" }, { t: to, p: "point" }]);
  return <AbsoluteFill style={{ background: "#1a120c" }}>
    <Cam keys={camAt([{ t: 431.8, x: 1000, y: 560, z: 1.15 }, { t: to - 0.3, x: 1000, y: 520, z: 1.1 }, { t: to + 0.5, x: 1000, y: 380, z: 1.45 }, { t: 447.2, x: 1010, y: 380, z: 1.5 }], s)}>{plate("GtrOffice")}
      <Svg>
        {crew.map(([L, n, t], i) => s > to + i * 0.3 && <g key={n} transform={`translate(${680 + i * 220},${300}) rotate(${(i - 1.5) * 3}) scale(${popS(s, to + i * 0.3)})`}><Card L={L} id={`c27${i}`} label={n} />
          {s > t && <g transform={`rotate(-14) scale(${popS(s, t)})`}><rect x={-78} y={-20} width={156} height={44} fill="none" stroke={S.accent.red} strokeWidth={6} /><text x={0} y={12} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={22} fill={S.accent.red}>ARRESTED</text></g>}</g>)}
        <Character id="but" x={1460} y={640} R={98} L={BUTLER} pose={bp.pose} impact={bp.impact} expr={{ e: "focused", at: tb }} clipY={770} />
      </Svg></Cam>
    {s < tbi ? <Tag x={70} y={70} text="TOMMY BUTLER" sub="DET. CH. SUPT. · FLYING SQUAD" t={tb} cps={22} color={S.accent.cyan} size={42} /> : <Tag x={70} y={70} text={s < twi ? "BIGGS · ARRESTED IN SEPTEMBER" : "WILSON, GOODY, JAMES…"} t={s < twi ? tbi : twi} cps={22} color={S.accent.red} size={42} />}
  </AbsoluteFill>;
};

// ================= SC28 the trial at Aylesbury =================
export const Sc28: React.FC = () => {
  const { s } = useSec(); const t0 = W("January", 447), t51 = W("Fifty-one", 450), t613 = W("Six", 452), t240 = W("Two", 454), tmo = W("Monopoly", 456), tda = W("John", 459), tj = W("judge", 465), tw = W("walked", 468), tot = W("others", 469), tap = W("April", 471), t30 = W("thirty", 474), tq = W("called", 478);
  const cam = camAt([{ t: 446.8, x: 960, y: 560, z: 1.0 }, { t: tmo - 0.2, x: 960, y: 560, z: 1.0 }, { t: tmo + 0.4, x: 960, y: 760, z: 1.9 }, { t: tda - 0.2, x: 960, y: 760, z: 1.9 }, { t: tda + 0.5, x: 1720, y: 560, z: 1.5 }, { t: tj - 0.2, x: 1720, y: 560, z: 1.5 }, { t: tj + 0.5, x: 960, y: 380, z: 1.4 }, { t: tw - 0.2, x: 960, y: 380, z: 1.4 }, { t: tw + 0.4, x: 1720, y: 560, z: 1.5 }, { t: tot, x: 1720, y: 560, z: 1.45 }, { t: tap, x: 960, y: 420, z: 1.25 }, { t: 484.2, x: 960, y: 440, z: 1.35 }], s);
  const gav = s > tj + 0.4 && s < tj + 1 ? Math.max(0, Math.sin((s - tj - 0.4) * 20)) : 0;
  return <AbsoluteFill style={{ background: "#1a120c" }}>
    <Cam keys={cam} shake={[{ t: t30 + 0.1, amp: 14 }]}>{plate("GtrCourt")}
      <Svg>
        <Character id="jdg" x={960} y={280} R={80} L={JUDGE} pose={s > tap ? P2.point : s > tj ? { ...P2.idle, rs: 140 - gav * 60, re: -60, rh: "fist" } : P2.deskRest} expr={{ e: s > tap ? "angry" : "focused", at: s > tap ? tap : tj }} clipY={350} />
        <g transform="translate(960,795) scale(1,0.4)"><Board w={220} /></g>
        <Character id="daly" x={1700} y={420} R={70} L={DALY} pose={s > tw ? P2.shrug : P2.idle} expr={{ e: s > tw ? "happy" : "worried", at: s > tw ? tw : tda }} clipY={470} />
        {s > tot && <Character id="dk2" x={1880} y={430} R={62} L={WILSON} pose={P2.slump} expr={{ e: "sad", at: tot }} clipY={470} />}
        <Character id="law" x={300} y={500} R={74} L={LAWYER} pose={s > tda + 1 && s < tj ? P2.point : P2.idle} expr={{ e: "focused", at: tda }} clipY={650} />
      </Svg>
      <Svg><RingBox x={850} y={772} w={220} h={46} t={tmo + 0.4} pad={8} sw={5} /></Svg>
    </Cam>
    {s < tmo && <Tag x={70} y={70} text="AYLESBURY" sub="TRIAL OPENS · JANUARY 1964" t={t0} cps={20} color={S.accent.gold} size={42} />}
    <StatCard x={70} y={250} t={t51} t2={tmo - 0.1} big={<Roll from={0} to={51} t={t51} />} label="DAYS" w={360} />
    <StatCard x={70} y={480} t={t613} t2={tmo - 0.1} big={<Roll from={0} to={613} t={t613} />} label="EXHIBITS" w={360} />
    <StatCard x={70} y={710} t={t240} t2={tmo - 0.1} big={<Roll from={0} to={240} t={t240} />} label="WITNESSES" w={360} />
    {s >= tmo && s < tda && <Tag x={70} y={880} text="EVEN THE MONOPOLY BOARD" sub="WENT TO COURT" t={tmo} cps={22} color={S.accent.gold} size={42} />}
    {s >= tda && s < tj && <Tag x={70} y={70} text="JOHN DALY" sub="HIS PRINTS WERE ON THE BOARD" t={tda} cps={22} color={S.accent.cyan} size={42} />}
    {s >= tj && s < tw && <Cap x={960} y={880} t={tj} size={54}>no case to answer</Cap>}
    {s < tap && <Stamp x={1300} y={230} t={tw} text="DALY WALKS FREE" color={S.accent.green} size={80} />}
    {s >= tap && s < tq && <Tag x={70} y={880} text="MR JUSTICE EDMUND DAVIES" sub="APRIL 1964" t={tap} cps={22} color={S.accent.red} size={40} />}
    {s >= t30 && s < tq && <Slam x={1280} y={760} t={t30} size={120} color={S.accent.red}>7 × 30 YEARS</Slam>}
    {s >= tq && <AbsoluteFill style={{ background: `rgba(0,0,0,${0.75 * prog(s, tq, 0.4)})` }}><HandText x={960} y={380} text="“a crime of sordid violence inspired by vast greed”" t={tq + 0.3} wps={3.2} size={78} align="center" w={1500} glow="#ff6a5a" /></AbsoluteFill>}
  </AbsoluteFill>;
};

// ================= SC29 escapes timeline =================
export const Sc29: React.FC = () => {
  const { s } = useSec(); const t0 = W("Even", 483), tw = W("Charlie", 485), tb = W("Ronnie", 489), tsp = W("spent", 491), tr = W("Bruce", 495), te = W("end", 498);
  const nodes: [number, string, string, L2, string][] = [[tw, "1964", "WILSON BROKEN OUT OF PRISON", WILSON, "wi"], [tb, "1965", "BIGGS ESCAPES", BIGGS, "bi"], [tr, "1968", "REYNOLDS CAUGHT AFTER HIDING", REYNOLDS, "re"]];
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #241a35 0%, #07050c 80%)" }}><Svg>
    <line x1={200} y1={620} x2={200 + 1520 * prog(s, t0, 1.2)} y2={620} stroke="#fff" strokeWidth={8} opacity={0.6} />
    {nodes.map(([t, y, , L, id], i) => s > t - 0.2 && <g key={id} transform={`translate(${420 + i * 540},620)`}><circle r={22 * popS(s, t)} fill={S.accent.gold} stroke={S.ink} strokeWidth={5} />
      <text x={0} y={90} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={60} fill="#fff" opacity={prog(s, t, 0.3)}>{y}</text>
      <g transform={`translate(0,-200) scale(${popS(s, t) * 1.3})`}><Card L={L} id={`t29${id}`} /></g></g>)}
    {s > tsp && <g transform="translate(960,620)"><path d={`M0,-30 L${540 * prog(s, tsp, 1.5)},-30`} stroke={S.accent.red} strokeWidth={10} strokeDasharray="22 14" /></g>}
  </Svg>
    {nodes.map(([t, , lab], i) => s >= t && <div key={i} style={{ position: "absolute", left: 420 + i * 540 - 240, top: 740, width: 480, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 36, color: "#fff", opacity: prog(s, t, 0.3) }}>{lab}</div>)}
    {s >= tsp && s < te && <Cap x={1240} y={130} t={tsp} size={52} color="#ff8a7a" w={900}>35+ years on the run</Cap>}
    {s >= te && <Cap x={960} y={880} t={te} size={58}>in the end, most of the gang were caught</Cap>}
    <Tag x={70} y={70} text="EVEN THEN, IT WASN'T OVER" t={t0} cps={22} color={S.accent.gold} size={40} />
  </AbsoluteFill>;
};

// ================= SC30 where was the money? =================
export const Sc30: React.FC = () => { const { s } = useSec(); const tq = W("where", 502), tn = W("never", 504), to = W("Of", 505.5), tl = W("less", 508);
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 60%, #12301f 0%, #050d08 75%)" }}><Svg>
    <g transform="translate(700,860)" opacity={s > tn ? 1 - 0.65 * prog(s, tn, 0.8) : 1}><MoneyPile n={36} w={140} seed="g30" /></g>
    {s > tn && <g transform="translate(700,860)"><path d="M-460,40 L460,40 L340,-330 L-340,-330 Z" fill="none" stroke={S.accent.red} strokeWidth={6} strokeDasharray="18 12" opacity={prog(s, tn, 0.5)} /></g>}
    {s > tl && <g transform={`translate(1450,860) scale(${popS(s, tl)})`}><MoneyPile n={5} w={140} seed="r30" /></g>}
  </Svg>
    <Cap x={960} y={120} t={tq - 0.2} size={84} font="bold" color={S.accent.gold}>WHERE WAS THE MONEY?</Cap>
    {s >= to && <Cap x={700} y={300} t={to} size={56} w={800}>≈ £2.6 million stolen</Cap>}
    {s >= tl && <Cap x={1450} y={560} t={tl} size={56} w={700} color="#9cff7a">less than £400,000 recovered</Cap>}
  </AbsoluteFill>; };

// ================= SC31 Jack Mills =================
const Platform: React.FC = () => <>{plate("GtrSkyDawn", { filter: "saturate(0.6)" })}
  <Svg><rect x={-200} y={720} width={2400} height={500} fill="#5a5450" stroke={S.ink} strokeWidth={6} /><rect x={-200} y={712} width={2400} height={20} fill="#e8d27a" />
    {[300, 1000, 1700].map((x) => <g key={x}><rect x={x - 8} y={300} width={16} height={420} fill="#2a2a30" /><rect x={x - 80} y={280} width={160} height={30} fill="#2a2a30" /></g>)}
    <g transform="translate(1300,460)"><rect x={-140} y={-50} width={280} height={60} rx={6} fill="#24324f" stroke={S.ink} strokeWidth={5} /><text x={0} y={-8} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#fff">PLATFORM 1</text></g>
    <rect x={560} y={760} width={520} height={30} fill="#6a4630" stroke={S.ink} strokeWidth={5} /></Svg></>;
export const Sc31: React.FC = () => {
  const { s } = useSec(); const t0 = W("Over", 511), tfo = W("forget", 515), tj = W("Jack", 517), tre = W("retired", 521), tdi = W("died", 523), tco = W("coroner", 526), tch = W("changed", 529), tdo = W("doing", 531);
  const celeb = s < tfo;
  return <AbsoluteFill style={{ background: "#14100c" }}>
    {celeb ? <BlackCard tint="#1a1610"><Svg>{[BIGGS, REYNOLDS, WILSON].map((L, i) => <g key={i} transform={`translate(${520 + i * 440},${520}) rotate(${(i - 1) * 6}) scale(${popS(s, t0 + i * 0.3) * 1.6})`}><Card L={L} id={`ce${i}`} label="FAMOUS" /></g>)}
      {Array.from({ length: 6 }, (_, i) => <Sparkle key={i} x={300 + random(`fl${i}`) * 1300} y={250 + random(`fy${i}`) * 500} t={t0 + 0.3 + i * 0.4} size={90} />)}</Svg>
      <Cap x={960} y={880} t={t0} size={56}>the robbers became celebrities</Cap></BlackCard>
      : <AbsoluteFill style={sepia(true)}><Cam keys={camAt([{ t: tfo, x: 900, y: 560, z: 1.0 }, { t: tco, x: 860, y: 560, z: 1.12 }, { t: 533.8, x: 820, y: 520, z: 1.45 }], s)}><Platform />
        <Svg><Character id="mil31" x={820} y={620} R={100} L={MILLS} pose={P2.slump} expr={{ e: "sad", at: tfo }} clipY={770} /></Svg></Cam></AbsoluteFill>}
    {!celeb && s < tre && <Tag x={70} y={70} text="JACK MILLS" sub="NEVER DROVE A MAIN-LINE TRAIN AGAIN" t={tj} cps={22} color={S.accent.cyan} size={42} />}
    {s >= tre && s < tco && <Tag x={70} y={70} text={s < tdi ? "RETIRED · 1967" : "DIED · 1970 · LEUKAEMIA"} t={s < tdi ? tre : tdi} cps={22} color={S.accent.gold} size={42} />}
    {s >= tco && s < tch && <Cap x={960} y={880} t={tco} size={50}>a coroner found no link to the attack</Cap>}
    {s >= tdo && <Cap x={960} y={880} t={tdo - 0.2} size={62}>He was just doing his job.</Cap>}
  </AbsoluteFill>;
};

// ================= SC32 recap on the evidence board =================
export const Sc32: React.FC = () => {
  const { s } = useSec(); const t0 = W("how", 533), tno = W("Not", 536), tby = W("By", 539), t1 = W("sentence", 543), t2 = W("radio", 549), t3 = W("unfinished", 551), t4 = W("Monopoly", 555), tpl = W("planned", 558), tdi = W("didn't", 560), tbc = W("Because", 562), tev = W("evidence", 565), tcc = W("Case", 567);
  const icons: [number, string, React.ReactNode][] = [[t1, "ONE SENTENCE", <text x={0} y={20} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={36} fill={S.ink}>"don't move…"</text>],
    [t2, "ONE RADIO REPORT", <g transform="translate(0,60) scale(0.45)"><Radio w={180} /></g>], [t3, "ONE UNFINISHED JOB", <g transform="translate(0,50) scale(1.5)"><HouseIcon w={60} c="#e8c27a" /></g>], [t4, "ONE GAME OF MONOPOLY", <g transform="scale(0.35)"><Board w={240} /></g>]];
  const pos = (i: number) => [690 + i * 230, 330 + (i % 2) * 70];
  return <AbsoluteFill style={{ background: "#1a120c" }}>
    <Cam keys={camAt([{ t: 533.5, x: 1000, y: 520, z: 1.05 }, { t: tby, x: 1010, y: 380, z: 1.5 }, { t: tpl - 0.2, x: 1010, y: 380, z: 1.55 }, { t: tpl + 0.6, x: 1000, y: 460, z: 1.15 }, { t: 568.9, x: 1000, y: 440, z: 1.25 }], s)}>{plate("GtrOffice")}
      <Svg>
        {icons.map(([t], i) => i > 0 && s > t && <line key={i} x1={pos(i - 1)[0]} y1={pos(i - 1)[1] - 80} x2={pos(i)[0]} y2={pos(i)[1] - 80} stroke={S.accent.red} strokeWidth={4} />)}
        {icons.map(([t, lab, ic], i) => s > t - 0.1 && <g key={i} transform={`translate(${pos(i)[0]},${pos(i)[1]}) rotate(${(i % 2 ? 4 : -4)}) scale(${popS(s, t)})`}>
          <rect x={-100} y={-90} width={200} height={190} fill="#f3ead6" stroke={S.ink} strokeWidth={5} style={{ filter: s < t + 1.5 ? `drop-shadow(0 0 ${20 * (1 - prog(s, t + 0.5, 1))}px #ffc23d)` : undefined }} />{ic}
          <text x={0} y={84} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={15} fill={S.ink}>{lab}</text><circle cx={0} cy={-84} r={9} fill="#c0392b" stroke={S.ink} strokeWidth={2} /></g>)}
      </Svg></Cam>
    {s < tby && <Cap x={960} y={140} t={t0} size={72} font="bold" color={S.accent.gold}>HOW WAS IT SOLVED?</Cap>}
    {s >= tno && s < tby && <Cap x={960} y={860} t={tno} size={56}>not by one genius detective…</Cap>}
    {s >= tby && s < t1 && <Cap x={960} y={860} t={tby} size={56}>…by the gang's own small mistakes</Cap>}
    {s >= tpl && s < tbc && <Cap x={960} y={860} t={tpl} size={56}>{s < tdi ? "they planned every minute at the train…" : "…not the days after"}</Cap>}
    {s >= tbc && s < tev && <Cap x={960} y={860} t={tbc} size={52}>a crime doesn't end when you leave the scene</Cap>}
    {s >= tev && <Cap x={960} y={860} t={tev} size={66} color={S.accent.gold}>The evidence keeps talking.</Cap>}
    <Stamp x={960} y={480} t={tcc} text="CASE CLOSED" size={150} />
  </AbsoluteFill>;
};

// ================= SC33 next case teaser =================
export const Sc33: React.FC = () => {
  const { s } = useSec(); const t0 = W("Next", 568), tap = W("April", 569), tmi = W("miles", 571), tai = W("air", 573), tsq = W("square", 576);
  const o2 = interpolate(s, [tai - 0.5, tai + 3], [70, 18], clamp); const jig = s > tsq + 0.6 ? Math.sin(s * 30) * 8 : 0;
  return <AbsoluteFill style={{ background: "#020308" }}><Svg>
    {Array.from({ length: 200 }, (_, i) => <circle key={i} cx={random(`ns${i}`) * 1920} cy={random(`ny${i}`) * 1080} r={0.6 + random(`nr${i}`) * 1.6} fill="#fff" opacity={0.3 + random(`no${i}`) * 0.7} />)}
    <circle cx={260} cy={1000} r={340} fill="#1f4f9a" /><path d="M60,860 Q160,800 260,860 Q300,940 200,980 Z M320,720 Q420,700 460,780 Q400,820 340,800 Z" fill="#3f8a4a" /><circle cx={260} cy={1000} r={340} fill="none" stroke="#7ab8ff" strokeWidth={10} opacity={0.4} />
    <g transform={`translate(${interpolate(s, [t0, 582], [1100, 1300])},380) rotate(-20)`}><path d="M-60,40 L0,-80 L60,40 Z" fill="#c9ccd2" stroke={S.ink} strokeWidth={5} /><rect x={-50} y={40} width={100} height={110} fill="#a9acb2" stroke={S.ink} strokeWidth={5} /><circle cx={0} cy={0} r={12} fill="#ffe08a" /></g>
    {s > tai && <g transform="translate(1600,360)"><rect x={-40} y={-160} width={80} height={320} rx={20} fill="#1a1a22" stroke="#fff" strokeWidth={4} /><rect x={-30} y={150 - o2 * 4.3} width={60} height={o2 * 4.3} rx={12} fill={o2 < 30 ? S.accent.red : S.accent.cyan} /><text x={0} y={210} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill="#fff">O₂</text></g>}
    {s > tsq && <g transform={`translate(960,760) scale(${popS(s, tsq)})`}><circle cx={140} cy={0} r={90} fill="#0a0a10" stroke="#9aa0b0" strokeWidth={12} /><rect x={-260 + jig + prog(s, tsq + 0.3, 0.5) * 260} y={-80} width={160} height={160} fill="#d8c27a" stroke={S.ink} strokeWidth={8} /></g>}
  </Svg>
    <Tag x={70} y={70} text="NEXT CASE" sub="APRIL 1970" t={t0} subT={tap} cps={18} color={S.accent.cyan} size={46} />
    {s >= tmi && s < tsq && <Cap x={960} y={880} t={tmi} size={56}>200,000 miles from Earth… running out of air</Cap>}
    {s >= tsq && <Cap x={960} y={920} t={tsq} size={52}>a square box that won't fit a round hole</Cap>}
    <Flash t={W("hole", 578) + 0.4} d={0.4} max={0.3} />
  </AbsoluteFill>;
};
