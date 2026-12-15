import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { LibraryBackground } from "./components/LibraryPrimitives";
import { SubtitleOverlay } from "./components/SubtitleOverlay";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Deal } from "./scenes/Scene2Deal";
import { Scene3Bluff } from "./scenes/Scene3Bluff";
import { Scene4Truth } from "./scenes/Scene4Truth";
import { Scene5LieShowdown } from "./scenes/Scene5LieShowdown";
import { Scene6Rankings } from "./scenes/Scene6Rankings";
import { Scene7Outro } from "./scenes/Scene7Outro";
import { SCENES, type SceneId } from "./timing";

const SCENE_MAP: Record<SceneId, React.FC<{ portrait?: boolean }>> = {
  hook: Scene1Hook,
  deal: Scene2Deal,
  bluff: Scene3Bluff,
  verdictTruth: Scene4Truth,
  verdictLie: Scene5LieShowdown,
  rankings: Scene6Rankings,
  outro: Scene7Outro,
};

export const LiebraryDemo: React.FC<{ portrait?: boolean }> = ({ portrait = false }) => {
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <LibraryBackground portrait={portrait} />

      {/* Programmatic soundtrack + frame-accurate SFX */}
      <Audio src={staticFile("audio.wav")} volume={1} />

      {/* Scene visuals + voiceover clips */}
      {SCENES.map((s) => {
        const Comp = SCENE_MAP[s.id];
        return (
          <Sequence key={s.id} from={s.startFrame} durationInFrames={s.durationFrames}>
            <Comp portrait={portrait} />
            <Sequence from={s.voiceStartOffset}>
              <Audio src={staticFile(s.voiceFile)} volume={1.0} />
            </Sequence>
          </Sequence>
        );
      })}

      {/* Synchronized read-along subtitles */}
      <SubtitleOverlay portrait={portrait} />
    </div>
  );
};
