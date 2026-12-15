import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../brand";
import { AnimatedCursor, BookDropBox, WordTiles } from "../components/LibraryPrimitives";

export const Scene1Hook: React.FC<{ portrait?: boolean }> = ({ portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Frame 0 must already be a finished thumbnail; subtle motion evolves across 10s.
  const ctaPress = frame >= 245 && frame < 262 ? 0.94 : 1;
  const zoomOut = interpolate(frame, [255, 299], [1, 1.06], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: portrait ? "80px 44px 190px" : "44px 80px 110px",
        transform: `scale(${zoomOut})`,
      }}
    >
      {/* Top kicker badge */}
      <div
        style={{
          padding: "8px 20px",
          borderRadius: 999,
          background: "rgba(242, 201, 107, 0.14)",
          border: "1px solid rgba(242, 201, 107, 0.38)",
          color: BRAND.colors.gold,
          fontFamily: BRAND.fonts.mono,
          fontWeight: 800,
          fontSize: portrait ? 18 : 17,
          letterSpacing: 1.5,
          marginBottom: 24,
        }}
      >
        {BRAND.tagline.toUpperCase()}
      </div>

      {/* Book-spine LIE-BRARY logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: portrait ? 10 : 14,
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: 22,
        }}
      >
        <WordTiles word="LIE" size={portrait ? "l" : "xl"} instant />
        <span style={{ fontFamily: BRAND.fonts.display, fontSize: 52, color: BRAND.colors.gold, fontWeight: 900 }}>-</span>
        <WordTiles word="BRARY" size={portrait ? "l" : "xl"} instant />
      </div>

      <p
        style={{
          fontFamily: BRAND.fonts.body,
          fontWeight: 800,
          fontSize: portrait ? 30 : 28,
          color: BRAND.colors.cream,
          textAlign: "center",
          maxWidth: portrait ? 860 : 940,
          lineHeight: 1.35,
          margin: "0 0 28px",
        }}
      >
        Everyone secretly drops letters into the{" "}
        <span style={{ color: BRAND.colors.gold }}>Book Drop</span>. Claim a word the table can spell — or shout{" "}
        <span style={{ color: BRAND.colors.coral }}>LIAR!</span>
      </p>

      {/* Center table visual */}
      <div
        style={{
          display: "flex",
          flexDirection: portrait ? "column" : "row",
          alignItems: "center",
          gap: portrait ? 24 : 44,
          marginBottom: 30,
        }}
      >
        <div
          style={{
            padding: "14px 20px",
            borderRadius: 18,
            background: BRAND.colors.base2,
            boxShadow: `6px 6px 16px ${BRAND.colors.lo}, -6px -6px 16px ${BRAND.colors.hi}`,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span style={{ fontSize: 32 }}>🐢</span>
          <div>
            <div style={{ fontWeight: 900, fontSize: 18, color: BRAND.colors.ink }}>Ijapa</div>
            <div style={{ fontSize: 14, color: BRAND.colors.dim }}>🔒 5 hidden tiles</div>
          </div>
        </div>

        <BookDropBox count={15} compact={portrait} />

        <div
          style={{
            padding: "14px 20px",
            borderRadius: 18,
            background: BRAND.colors.base2,
            boxShadow: `6px 6px 16px ${BRAND.colors.lo}, -6px -6px 16px ${BRAND.colors.hi}`,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span style={{ fontSize: 32 }}>🦜</span>
          <div>
            <div style={{ fontWeight: 900, fontSize: 18, color: BRAND.colors.ink }}>Aunty Amebo</div>
            <div style={{ fontSize: 14, color: BRAND.colors.dim }}>🔒 5 hidden tiles</div>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div
        style={{
          padding: portrait ? "18px 46px" : "18px 44px",
          borderRadius: 18,
          background: `linear-gradient(145deg, #ffdf8e, ${BRAND.colors.gold} 45%, ${BRAND.colors.gold2})`,
          color: "#1c1405",
          fontFamily: BRAND.fonts.body,
          fontWeight: 900,
          fontSize: portrait ? 28 : 24,
          boxShadow: "0 14px 32px rgba(0,0,0,0.65)",
          transform: `scale(${ctaPress})`,
        }}
      >
        ▶ Play now
      </div>

      <AnimatedCursor
        points={[
          { frame: 150, x: 74, y: 74 },
          { frame: 235, x: 50, y: portrait ? 80 : 81 },
          { frame: 245, x: 50, y: portrait ? 80 : 81, click: true },
        ]}
      />
    </div>
  );
};
