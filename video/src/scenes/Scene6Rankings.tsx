import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../brand";
import { BrowserFrame } from "../components/BrowserFrame";
import { SeatCard } from "../components/LibraryPrimitives";

const CONFETTI_COLORS = ["#f2c96b", "#fff6d5", "#5fe3a1", "#ff5d5d", "#9b8cff", "#56ccf2"];

export const Scene6Rankings: React.FC<{ portrait?: boolean }> = ({ portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const showBoard = frame >= 210;
  const winPop = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 12, stiffness: 180 } });

  return (
    <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", paddingBottom: portrait ? 90 : 35 }}>
      <BrowserFrame
        routeLabel={showBoard ? "liebrary.app/#/board" : "liebrary.app/#/t/42 · Game Over"}
        portrait={portrait}
        playerPill={{ name: "You", rating: frame >= 105 ? 1036 : 1000, gas: "0.0086 ETH" }}
      >
        {!showBoard ? (
          /* Part A: Last Liar Standing + Confetti */
          <div
            style={{
              height: "100%",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
              overflow: "hidden",
            }}
          >
            {/* Deterministic confetti */}
            {frame >= 95 &&
              Array.from({ length: 34 }, (_, i) => {
                const f = frame - 95;
                const x = ((i * 73) % 96) + 2;
                const y = ((f * (2.6 + (i % 4) * 0.6) + i * 27) % 120) - 15;
                const rot = f * (4 + (i % 5)) + i * 20;
                return (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      left: `${x}%`,
                      top: `${y}%`,
                      width: 12,
                      height: 12,
                      borderRadius: 3,
                      background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                      transform: `rotate(${rot}deg)`,
                      opacity: 0.9,
                    }}
                  />
                );
              })}

            <div style={{ display: "flex", gap: portrait ? 10 : 24, flexWrap: "wrap", justifyContent: "center" }}>
              <SeatCard name="You" emoji="🦊" lives={2} tiles={4} isMe compact={portrait} />
              <SeatCard name="Aunty Amebo" emoji="🦜" lives={0} tiles={0} out compact={portrait} />
              <SeatCard name="Uncle Cap" emoji="🧢" lives={0} tiles={0} out compact={portrait} />
            </div>

            <div
              style={{
                padding: portrait ? "22px 28px" : "26px 46px",
                borderRadius: 24,
                background: BRAND.colors.base,
                boxShadow: `6px 6px 14px ${BRAND.colors.lo}, -6px -6px 14px ${BRAND.colors.hi}`,
                textAlign: "center",
                transform: `scale(${0.8 + 0.2 * winPop})`,
              }}
            >
              <div
                style={{
                  fontFamily: BRAND.fonts.display,
                  fontSize: portrait ? 46 : 54,
                  fontWeight: 900,
                  color: BRAND.colors.mint,
                  letterSpacing: 1,
                }}
              >
                🦊 YOU WIN!
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: BRAND.colors.cream, marginTop: 6 }}>
                Last liar standing · <span style={{ color: BRAND.colors.gold }}>+36 Elo rating</span> transferred on-chain
              </div>
            </div>
          </div>
        ) : (
          /* Part B: On-chain Elo Leaderboard + Timeout Protection */
          <div style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%", justifyContent: "center" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <div>
                <div style={{ fontFamily: BRAND.fonts.display, fontSize: portrait ? 28 : 32, color: BRAND.colors.gold }}>
                  🏆 The Biggest Liars
                </div>
                <div style={{ fontSize: 14, color: BRAND.colors.dim }}>
                  On-chain Elo leaderboard — win tables to take points &amp; build streaks
                </div>
              </div>
              <div
                style={{
                  padding: "6px 14px",
                  borderRadius: 10,
                  background: "rgba(242, 201, 107, 0.12)",
                  color: BRAND.colors.gold,
                  fontSize: 13,
                  fontWeight: 800,
                }}
              >
                ⏱️ 3-min turn timeout blocks stalling
              </div>
            </div>

            <div
              style={{
                borderRadius: 18,
                background: BRAND.colors.base,
                boxShadow: `6px 6px 14px ${BRAND.colors.lo}, -6px -6px 14px ${BRAND.colors.hi}`,
                padding: portrait ? 14 : 18,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {[
                { rank: "🥇", who: "🦊 You", rating: 1036, w: 1, l: 0, streak: "🔥1", me: true },
                { rank: "🥈", who: "🐢 Ijapa", rating: 1012, w: 4, l: 2, streak: "", me: false },
                { rank: "🥉", who: "🧢 Uncle Cap", rating: 988, w: 2, l: 4, streak: "", me: false },
                { rank: "4", who: "🦜 Aunty Amebo", rating: 976, w: 1, l: 5, streak: "", me: false },
              ].map((row, idx) => {
                const rowPop = spring({ frame: Math.max(0, frame - 220 - idx * 8), fps, config: { damping: 14, stiffness: 190 } });
                return (
                  <div
                    key={row.who}
                    style={{
                      display: "grid",
                      gridTemplateColumns: portrait ? "46px 1fr 78px 66px" : "60px 1fr 110px 90px 90px",
                      alignItems: "center",
                      padding: "12px 16px",
                      borderRadius: 12,
                      background: row.me ? "rgba(242, 201, 107, 0.14)" : BRAND.colors.base2,
                      border: row.me ? `1px solid ${BRAND.colors.gold}` : "1px solid transparent",
                      fontWeight: 800,
                      fontSize: portrait ? 16 : 18,
                      transform: `translateX(${(1 - rowPop) * 30}px)`,
                      opacity: rowPop,
                    }}
                  >
                    <span>{row.rank}</span>
                    <span style={{ color: row.me ? BRAND.colors.gold : BRAND.colors.ink }}>
                      {row.who} {row.streak && <span style={{ marginLeft: 6 }}>{row.streak}</span>}
                    </span>
                    <span style={{ color: BRAND.colors.gold, textAlign: "right" }}>{row.rating}</span>
                    <span style={{ color: BRAND.colors.mint, textAlign: "right" }}>{row.w}W</span>
                    {!portrait && <span style={{ color: BRAND.colors.dim, textAlign: "right" }}>{row.l}L</span>}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </BrowserFrame>
    </div>
  );
};
