import React from "react";
import { useCurrentFrame } from "remotion";
import { BRAND } from "../brand";
import { buildSubtitles } from "../timing";
import voiceDurations from "../voice-durations.json";

const SUBS = buildSubtitles(voiceDurations as Record<string, number>);

export const SubtitleOverlay: React.FC<{ portrait?: boolean }> = ({ portrait }) => {
  const frame = useCurrentFrame();
  const active = SUBS.find((s) => frame >= s.startFrame && frame <= s.endFrame);
  if (!active) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        bottom: portrait ? 96 : 38,
        transform: "translateX(-50%)",
        zIndex: 80,
        maxWidth: portrait ? "90%" : "78%",
        padding: portrait ? "14px 20px" : "12px 24px",
        borderRadius: 18,
        background: "rgba(17, 18, 20, 0.92)",
        border: "1px solid rgba(242, 201, 107, 0.35)",
        boxShadow: "0 16px 36px rgba(0,0,0,0.7)",
        display: "flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      <span
        style={{
          padding: "4px 10px",
          borderRadius: 8,
          background: "rgba(242, 201, 107, 0.16)",
          color: BRAND.colors.gold,
          fontFamily: BRAND.fonts.mono,
          fontWeight: 800,
          fontSize: portrait ? 16 : 15,
          whiteSpace: "nowrap",
        }}
      >
        [{active.sceneTag}]
      </span>
      <span
        style={{
          fontFamily: BRAND.fonts.body,
          fontWeight: 800,
          fontSize: portrait ? 26 : 24,
          lineHeight: 1.28,
          color: BRAND.colors.cream,
        }}
      >
        {active.text}
      </span>
    </div>
  );
};
