import React from "react";
import { BRAND } from "../brand";
import { BookTile } from "./LibraryPrimitives";

export const BrowserFrame: React.FC<{
  children: React.ReactNode;
  routeLabel?: string;
  portrait?: boolean;
  zoom?: number;
  panX?: number;
  panY?: number;
  shake?: number;
  playerPill?: { name: string; rating: number; gas: string };
}> = ({ children, routeLabel = "liebrary.app/#/play", portrait, zoom = 1, panX = 0, panY = 0, shake = 0, playerPill }) => {
  return (
    <div
      style={{
        width: portrait ? "94%" : "86%",
        maxWidth: portrait ? 980 : 1620,
        height: portrait ? "76%" : "78%",
        borderRadius: 26,
        background: BRAND.colors.base2,
        border: "1px solid rgba(242, 201, 107, 0.2)",
        boxShadow: "0 30px 70px rgba(0,0,0,0.75)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        transform: `translate(${shake}px, ${shake * 0.4}px)`,
      }}
    >
      {/* Window chrome */}
      <div
        style={{
          height: 52,
          padding: "0 20px",
          background: "#16171a",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f56" }} />
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ffbd2e" }} />
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#27c93f" }} />
        </div>
        <div
          style={{
            flex: 1,
            maxWidth: 480,
            padding: "6px 16px",
            borderRadius: 10,
            background: "#111214",
            color: BRAND.colors.dim,
            fontFamily: BRAND.fonts.body,
            fontSize: 14,
            fontWeight: 700,
            textAlign: "center",
          }}
        >
          🔒 {routeLabel}
        </div>
        <div
          style={{
            padding: "4px 10px",
            borderRadius: 8,
            background: "rgba(95, 227, 161, 0.12)",
            color: BRAND.colors.mint,
            fontSize: 12,
            fontWeight: 800,
          }}
        >
          Zama FHEVM
        </div>
      </div>

      {/* App header */}
      <div
        style={{
          padding: portrait ? "12px 18px" : "14px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          background: BRAND.colors.base,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <BookTile ch="L" size="s" />
          <span style={{ fontFamily: BRAND.fonts.display, fontSize: 24, fontWeight: 700, color: BRAND.colors.cream }}>
            Lie-brary
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 14, fontWeight: 800, color: BRAND.colors.dim }}>
          {!portrait && (
            <>
              <span style={{ color: BRAND.colors.ink }}>🎲 Play</span>
              <span>🏆 Leaderboard</span>
            </>
          )}
          {playerPill && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px",
                borderRadius: 999,
                background: BRAND.colors.base2,
                boxShadow: `3px 3px 7px ${BRAND.colors.lo}, -3px -3px 7px ${BRAND.colors.hi}`,
                color: BRAND.colors.ink,
              }}
            >
              <span>🦊 {playerPill.name}</span>
              <span style={{ color: BRAND.colors.gold }}>{playerPill.rating}</span>
              <span style={{ fontSize: 12, color: BRAND.colors.mint }}>🔑 {playerPill.gas}</span>
            </div>
          )}
        </div>
      </div>

      {/* Viewport with camera pan/zoom */}
      <div style={{ position: "relative", flex: 1, overflow: "hidden", padding: portrait ? 20 : 28 }}>
        <div
          style={{
            width: "100%",
            height: "100%",
            transform: `scale(${zoom}) translate(${panX}%, ${panY}%)`,
            transformOrigin: "center center",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
