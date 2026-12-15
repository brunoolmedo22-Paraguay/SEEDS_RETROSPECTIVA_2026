import React from "react";
import { Composition, Still } from "remotion";
import cues from "./cues.json";
import { ensureFonts } from "./fonts";
import { ProvaConceito } from "./ProvaConceito";
import { FrameTCC } from "./scenes/FrameTCC";
import { FrameEncerramento } from "./scenes/FrameEncerramento";
import { FrameENCOM } from "./scenes/FrameENCOM";
import { FPS, H, W } from "./theme";

ensureFonts();

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="ProvaConceito" component={ProvaConceito} durationInFrames={cues.total} fps={FPS} width={W} height={H} defaultProps={{ trilha: true }} />
    {/* Propostas visuais de blocos futuros (frames de direção de arte, animados) */}
    <Composition id="PropostaENCOM" component={FrameENCOM} durationInFrames={150} fps={FPS} width={W} height={H} />
    <Composition id="PropostaTCC" component={FrameTCC} durationInFrames={150} fps={FPS} width={W} height={H} />
    <Composition id="PropostaEncerramento" component={FrameEncerramento} durationInFrames={180} fps={FPS} width={W} height={H} />
  </>
);
