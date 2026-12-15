import React from "react";
import { Composition } from "remotion";
import { LiebraryDemo } from "./VideoComposition";
import { FPS, TOTAL_FRAMES } from "./timing";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Liebrary16x9"
        component={LiebraryDemo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ portrait: false }}
      />
      <Composition
        id="Liebrary9x16"
        component={LiebraryDemo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ portrait: true }}
      />
    </>
  );
};
