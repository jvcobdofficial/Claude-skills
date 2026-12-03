// Great Train Robbery cast: caricatures from the viewer's photos (in/p_*.png).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Character, Look2, P2 } from "../../styles/stickstory/rig2";
import { Tag } from "../../styles/stickstory/fx";
import { S } from "../../styles/stickstory/core";
const SKIN: [string, string, string] = ["#f6d2b8", "#e3ad8c", "#b77a5a"];
// Bruce Reynolds: side-parted dark hair, thick black horn-rim glasses, tweed check jacket, dark patterned tie.
export const REYNOLDS: Look2 = { hair: "side", hairColor: "#2b2320", hairLight: "#5a4a42", glasses: "rect", outfit: "suit", hoodie: ["#8a7f6e", "#5a5246", "#b3a892"], shirt: "#f2efe6", tie: "#22222c", skin: SKIN, brow: "#2b2320" };
// Ronnie Biggs: messy wavy dark hair swept up, narrow face, dark suit, striped tie.
export const BIGGS: Look2 = { hair: "swoop", hairColor: "#1f1814", hairLight: "#4a3a30", outfit: "suit", hoodie: ["#33343c", "#1c1d22", "#54566a"], shirt: "#e9e6dc", tie: "#4a4a52", skin: SKIN, brow: "#1f1814" };
// Jack Mills: older driver, dark trilby/fedora, lined face, check scarf, tweed overcoat.
export const MILLS: Look2 = { hair: "side", hairColor: "#9b948a", hairLight: "#cfc8bd", outfit: "jacket", hoodie: ["#6c6a64", "#43423e", "#8f8d86"], shirt: "#d9d4c8", skin: ["#f3ccb0", "#dca585", "#a8705a"], brow: "#7a736a", wrinkles: true, hat: ["#2a2a2e", "#151518"] };
// Tommy Butler: bald crown, grey sides, strong nose, dark three-piece suit, dark tie.
export const BUTLER: Look2 = { hair: "bald", hairColor: "#a9a49c", hairLight: "#d6d1c8", outfit: "suit", hoodie: ["#26272e", "#141419", "#44465a"], shirt: "#ecebe6", tie: "#1a1a20", skin: SKIN, brow: "#6e6a64", wrinkles: true };
export const CastSheet: React.FC = () => <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #2a3448, #0c1018)" }}>
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <Character id="cr" x={270} y={600} R={118} L={REYNOLDS} pose={P2.idle} expr={{ e: "smirk", at: -9 }} />
    <Character id="cb" x={730} y={600} R={118} L={BIGGS} pose={P2.shrug} expr={{ e: "happy", at: -9 }} />
    <Character id="cm" x={1190} y={600} R={118} L={MILLS} pose={P2.idle} expr={{ e: "worried", at: -9 }} />
    <Character id="ct" x={1650} y={600} R={118} L={BUTLER} pose={P2.point} expr={{ e: "focused", at: -9 }} />
  </svg>
  {([["BRUCE REYNOLDS", "THE MASTERMIND", 110], ["RONNIE BIGGS", "SMALL-TIME CROOK", 570], ["JACK MILLS", "TRAIN DRIVER", 1030], ["TOMMY BUTLER", "SCOTLAND YARD", 1490]] as const).map(([t, s, x]) =>
    <Tag key={t} x={x} y={900} text={t} sub={s} t={-5} color={S.accent.gold} size={30} />)}
</AbsoluteFill>;
