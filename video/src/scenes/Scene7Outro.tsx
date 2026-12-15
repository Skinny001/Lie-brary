import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../brand";
import { BookDropBox, WordTiles } from "../components/LibraryPrimitives";

export const Scene7Outro: React.FC<{ portrait?: boolean }> = ({ portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 170 } });
  const ctaPop = spring({ frame: Math.max(0, frame - 45), fps, config: { damping: 14, stiffness: 180 } });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: portrait ? "80px 44px 190px" : "40px 80px 110px",
        gap: portrait ? 24 : 26,
      }}
    >
      <div style={{ transform: `scale(${0.86 + 0.14 * pop})` }}>
        <BookDropBox count={15} compact={portrait} />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: portrait ? 8 : 12,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <WordTiles word="LIE" size={portrait ? "m" : "l"} stagger={3} appearFrame={10} />
        <span style={{ fontFamily: BRAND.fonts.display, fontSize: 44, color: BRAND.colors.gold, fontWeight: 900 }}>-</span>
        <WordTiles word="BRARY" size={portrait ? "m" : "l"} stagger={3} appearFrame={20} />
      </div>

      <div
        style={{
          fontFamily: BRAND.fonts.mono,
          fontWeight: 900,
          fontSize: portrait ? 30 : 38,
          letterSpacing: 3,
          color: BRAND.colors.gold,
          textAlign: "center",
        }}
      >
        {BRAND.payoff}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          transform: `translateY(${(1 - ctaPop) * 18}px)`,
          opacity: ctaPop,
        }}
      >
        <div
          style={{
            padding: portrait ? "16px 38px" : "18px 46px",
            borderRadius: 18,
            background: `linear-gradient(145deg, #ffdf8e, ${BRAND.colors.gold} 45%, ${BRAND.colors.gold2})`,
            color: "#1c1405",
            fontFamily: BRAND.fonts.body,
            fontWeight: 900,
            fontSize: portrait ? 24 : 24,
            boxShadow: "0 14px 34px rgba(0,0,0,0.65)",
          }}
        >
          ▶ {BRAND.cta}
        </div>
        <div
          style={{
            padding: "8px 18px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(242, 201, 107, 0.25)",
            fontFamily: BRAND.fonts.mono,
            fontSize: portrait ? 16 : 16,
            color: BRAND.colors.cream,
          }}
        >
          {BRAND.network} · {BRAND.contractShort}
        </div>
      </div>
    </div>
  );
};
