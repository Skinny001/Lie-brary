import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../brand";
import { BrowserFrame } from "../components/BrowserFrame";
import { AnimatedCursor, BookDropBox, BookTile, SeatCard } from "../components/LibraryPrimitives";

export const Scene2Deal: React.FC<{ portrait?: boolean }> = ({ portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const inTable = frame >= 135;
  const dealt = frame >= 150;
  const rackFlipped = frame >= 245;

  const zoom = interpolate(frame, [220, 290], [1, 1.02], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const panY = 0;

  const flipProg = spring({ frame: Math.max(0, frame - 245), fps, config: { damping: 14, stiffness: 180 } });

  return (
    <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", paddingBottom: portrait ? 90 : 35 }}>
      <BrowserFrame
        routeLabel={inTable ? "liebrary.app/#/t/42 · Round 1" : "liebrary.app/#/play"}
        portrait={portrait}
        zoom={zoom}
        panY={panY}
        playerPill={{ name: "You", rating: 1000, gas: "0.0100 ETH" }}
      >
        {!inTable ? (
          /* Part A: Play Setup + Silent Game Key */
          <div style={{ display: "flex", flexDirection: "column", gap: 22, height: "100%", justifyContent: "center" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: BRAND.fonts.display, fontSize: portrait ? 34 : 38, color: BRAND.colors.gold }}>
                Pick your table
              </div>
              <div style={{ fontSize: 18, color: BRAND.colors.dim, marginTop: 4 }}>
                Play the house liars solo, or invite 2–5 friends
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: portrait ? "1fr" : "1fr 1fr",
                gap: 20,
              }}
            >
              {/* Play vs House Bots */}
              <div
                style={{
                  padding: 24,
                  borderRadius: 20,
                  background: BRAND.colors.base,
                  boxShadow: `6px 6px 14px ${BRAND.colors.lo}, -6px -6px 14px ${BRAND.colors.hi}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                <div style={{ fontSize: 22, fontWeight: 900, color: BRAND.colors.gold }}>🎲 Play vs House Bots</div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {[
                    { n: "Ijapa", e: "🐢", on: true },
                    { n: "Aunty Amebo", e: "🦜", on: frame >= 45 },
                    { n: "Uncle Cap", e: "🧢", on: frame >= 45 },
                  ].map((b) => (
                    <div
                      key={b.n}
                      style={{
                        padding: "10px 14px",
                        borderRadius: 14,
                        background: b.on ? "rgba(242, 201, 107, 0.16)" : BRAND.colors.base2,
                        border: `2px solid ${b.on ? BRAND.colors.gold : "rgba(255,255,255,0.08)"}`,
                        fontWeight: 800,
                        fontSize: 16,
                        color: BRAND.colors.ink,
                      }}
                    >
                      {b.e} {b.n}
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    padding: "14px 20px",
                    borderRadius: 14,
                    background: `linear-gradient(145deg, #ffdf8e, ${BRAND.colors.gold})`,
                    color: "#1b1205",
                    fontWeight: 900,
                    fontSize: 18,
                    textAlign: "center",
                    transform: frame >= 95 && frame < 112 ? "scale(0.96)" : "scale(1)",
                  }}
                >
                  ⚡ Play vs Ijapa + Amebo + Uncle Cap
                </div>
              </div>

              {/* Friend table + Session Key callout */}
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div
                  style={{
                    padding: 20,
                    borderRadius: 20,
                    background: BRAND.colors.base,
                    boxShadow: `6px 6px 14px ${BRAND.colors.lo}, -6px -6px 14px ${BRAND.colors.hi}`,
                  }}
                >
                  <div style={{ fontSize: 20, fontWeight: 900, color: BRAND.colors.gold, marginBottom: 8 }}>
                    🍿 Play with friends
                  </div>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    {[2, 3, 4, 5].map((s) => (
                      <span
                        key={s}
                        style={{
                          padding: "6px 14px",
                          borderRadius: 10,
                          background: s === 4 ? BRAND.colors.gold : BRAND.colors.base2,
                          color: s === 4 ? "#1c1405" : BRAND.colors.ink,
                          fontWeight: 900,
                        }}
                      >
                        {s} seats
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    padding: 18,
                    borderRadius: 18,
                    background: "rgba(95, 227, 161, 0.1)",
                    border: "1px solid rgba(95, 227, 161, 0.35)",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <span style={{ fontSize: 28 }}>🔑</span>
                  <div>
                    <div style={{ fontWeight: 900, fontSize: 17, color: BRAND.colors.mint }}>
                      Game Key Authorized (Zero Popups)
                    </div>
                    <div style={{ fontSize: 14, color: BRAND.colors.cream }}>
                      register(name, sessionKey) — moves sign silently in-browser
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <AnimatedCursor
              points={[
                { frame: 10, x: 24, y: 45 },
                { frame: 45, x: 38, y: 46, click: true },
                { frame: 95, x: 28, y: 65, click: true },
              ]}
            />
          </div>
        ) : (
          /* Part B: Table Deal + ACL Privacy Contrast */
          <div style={{ display: "flex", flexDirection: "column", gap: portrait ? 18 : 22, height: "100%", justifyContent: "space-between" }}>
            {/* Seats row */}
            <div style={{ display: "flex", justifyContent: "center", gap: portrait ? 12 : 26, flexWrap: "wrap", paddingTop: 18 }}>
              <SeatCard name="You" emoji="🦊" lives={3} tiles={5} isMe isTurn compact={portrait} />
              <SeatCard name="Ijapa" emoji="🐢" lives={3} tiles={5} compact={portrait} />
              <SeatCard name="Uncle Cap" emoji="🧢" lives={3} tiles={5} compact={portrait} />
            </div>

            {/* Book Drop + FHE Deal callout */}
            <div style={{ display: "flex", flexDirection: portrait ? "column" : "row", alignItems: "center", justifyContent: "center", gap: 28 }}>
              <BookDropBox count={dealt ? 15 : 0} compact />
              <div
                style={{
                  padding: "14px 20px",
                  borderRadius: 16,
                  background: BRAND.colors.base,
                  boxShadow: `inset 4px 4px 9px ${BRAND.colors.lo}, inset -4px -4px 9px ${BRAND.colors.hi}`,
                  maxWidth: 420,
                }}
              >
                <div style={{ fontFamily: BRAND.fonts.mono, fontSize: 14, color: BRAND.colors.gold, marginBottom: 6 }}>
                  FHE.randEuint8(32) · ACL-protected
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: BRAND.colors.ink, lineHeight: 1.4 }}>
                  Rivals' tiles stay encrypted to you. Only your key can run{" "}
                  <span style={{ color: BRAND.colors.mint }}>userDecrypt()</span> on your rack.
                </div>
              </div>
            </div>

            {/* Privacy Contrast: Rival sealed vs Your decrypted rack */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: portrait ? "1fr" : "1fr 1.3fr",
                gap: 18,
                alignItems: "center",
              }}
            >
              <div
                style={{
                  padding: "14px 18px",
                  borderRadius: 16,
                  background: "rgba(255, 93, 93, 0.08)",
                  border: "1px solid rgba(255, 93, 93, 0.25)",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 900, color: BRAND.colors.coral, marginBottom: 8 }}>
                  RIVAL RACKS · ACL DENIED TO OTHERS
                </div>
                <div style={{ display: "inline-flex", gap: 6 }}>
                  {[0, 1, 2, 3, 4].map((k) => (
                    <BookTile key={k} hidden size="s" appearFrame={155} delay={k * 4} />
                  ))}
                </div>
              </div>

              <div
                style={{
                  padding: "14px 20px",
                  borderRadius: 16,
                  background: "rgba(95, 227, 161, 0.09)",
                  border: "2px solid rgba(95, 227, 161, 0.45)",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 900, color: BRAND.colors.mint, marginBottom: 8 }}>
                  {rackFlipped ? "YOUR RACK · DECRYPTED ONLY IN YOUR BROWSER" : "DECRYPTING YOUR SECRET TILES…"}
                </div>
                <div style={{ display: "inline-flex", gap: 8, transform: `scale(${0.92 + 0.08 * flipProg})` }}>
                  {"STARE".split("").map((c, i) => (
                    <BookTile
                      key={i}
                      ch={c}
                      hidden={!rackFlipped}
                      size="m"
                      appearFrame={rackFlipped ? 245 : 155}
                      delay={i * 7}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </BrowserFrame>
    </div>
  );
};
