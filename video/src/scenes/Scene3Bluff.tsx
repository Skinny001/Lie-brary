import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../brand";
import { BrowserFrame } from "../components/BrowserFrame";
import { AnimatedCursor, BookTile, SeatCard, StampBadge, WordTiles } from "../components/LibraryPrimitives";

export const Scene3Bluff: React.FC<{ portrait?: boolean }> = ({ portrait }) => {
  const frame = useCurrentFrame();

  // Typing "STARE" across frames 45..100, claimed at 120
  const typedCount = Math.min(5, Math.max(0, Math.floor((frame - 38) / 12)));
  const typedWord = "STARE".slice(0, typedCount);

  const youClaimed = frame >= 120;
  const rejectedPhase = frame >= 180 && frame < 285;
  const capClaimed = frame >= 300;
  const votedLie = frame >= 365;

  const rejectShake = frame >= 210 && frame < 232 ? Math.sin(frame * 2.5) * 9 : 0;
  const zoom = 1;

  const turnSeat = capClaimed ? 0 : youClaimed ? 2 : 0;

  return (
    <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", paddingBottom: portrait ? 90 : 35 }}>
      <BrowserFrame
        routeLabel="liebrary.app/#/t/42 · Round 1 · Bidding"
        portrait={portrait}
        zoom={zoom}
        shake={rejectShake}
        playerPill={{ name: "You", rating: 1000, gas: "0.0098 ETH" }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", gap: 14 }}>
          {/* Players */}
          <div style={{ display: "flex", justifyContent: "center", gap: portrait ? 10 : 22, flexWrap: "wrap", paddingTop: 32 }}>
            <SeatCard
              name="You"
              emoji="🦊"
              lives={3}
              tiles={5}
              isMe
              isTurn={turnSeat === 0}
              timer={174}
              bubble={youClaimed && !capClaimed ? "STARE!" : undefined}
              compact={portrait}
            />
            <SeatCard name="Aunty Amebo" emoji="🦜" lives={3} tiles={5} compact={portrait} />
            <SeatCard
              name="Uncle Cap"
              emoji="🧢"
              lives={3}
              tiles={5}
              isTurn={turnSeat === 2}
              timer={168}
              bubble={capClaimed ? "PAINTERS! No cap." : undefined}
              compact={portrait}
            />
          </div>

          {/* Center Claim / Rejection / Bluff Stage */}
          <div
            style={{
              padding: portrait ? 18 : 22,
              borderRadius: 20,
              background: BRAND.colors.base,
              boxShadow: `6px 6px 14px ${BRAND.colors.lo}, -6px -6px 14px ${BRAND.colors.hi}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              minHeight: portrait ? 210 : 190,
              justifyContent: "center",
            }}
          >
            {rejectedPhase ? (
              <>
                <div style={{ fontSize: 15, fontWeight: 800, color: BRAND.colors.coral }}>
                  ⚠️ Invalid claim check on-chain in Liebrary.sol
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap", justifyContent: "center" }}>
                  <WordTiles word="ZOO" size="m" state="miss" appearFrame={182} />
                  <StampBadge label="BLOCKED" appearFrame={210} size="m" />
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: BRAND.colors.cream }}>
                  Reverted with <span style={{ color: BRAND.colors.coral }}>BadWord()</span> — Z is not in the 32-tile bag &amp; must be longer than STARE
                </div>
              </>
            ) : capClaimed ? (
              <>
                <div style={{ fontSize: 16, fontWeight: 800, color: BRAND.colors.dim }}>
                  🧢 <b style={{ color: BRAND.colors.ink }}>Uncle Cap</b> says the Book Drop can spell:
                </div>
                <WordTiles word="PAINTERS" size={portrait ? "m" : "l"} appearFrame={300} />
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}>
                  <span style={{ fontSize: 14, fontWeight: 800, color: BRAND.colors.dim }}>Do you believe it?</span>
                  <span
                    style={{
                      padding: "6px 14px",
                      borderRadius: 10,
                      background: BRAND.colors.base2,
                      color: BRAND.colors.dim,
                      fontWeight: 800,
                      fontSize: 14,
                    }}
                  >
                    👍 Believe
                  </span>
                  <span
                    style={{
                      padding: "6px 14px",
                      borderRadius: 10,
                      background: votedLie ? "rgba(255, 93, 93, 0.22)" : BRAND.colors.base2,
                      border: votedLie ? `2px solid ${BRAND.colors.coral}` : "1px solid rgba(255,255,255,0.1)",
                      color: votedLie ? BRAND.colors.coral : BRAND.colors.ink,
                      fontWeight: 900,
                      fontSize: 14,
                    }}
                  >
                    👎 It&apos;s a lie {votedLie ? "✓" : ""}
                  </span>
                </div>
              </>
            ) : youClaimed ? (
              <>
                <div style={{ fontSize: 16, fontWeight: 800, color: BRAND.colors.dim }}>
                  🦊 <b style={{ color: BRAND.colors.gold }}>You</b> say the Book Drop can spell:
                </div>
                <WordTiles word="STARE" size="l" state="hit" appearFrame={120} />
              </>
            ) : (
              <>
                <div style={{ fontSize: 15, fontWeight: 800, color: BRAND.colors.dim }}>
                  Build a 3–8 letter word (longer than previous claim)
                </div>
                <div
                  style={{
                    minWidth: 280,
                    padding: "10px 22px",
                    borderRadius: 14,
                    background: BRAND.colors.base2,
                    boxShadow: `inset 4px 4px 9px ${BRAND.colors.lo}, inset -4px -4px 9px ${BRAND.colors.hi}`,
                    fontFamily: BRAND.fonts.display,
                    fontSize: 30,
                    letterSpacing: 6,
                    color: BRAND.colors.cream,
                    textAlign: "center",
                  }}
                >
                  {typedWord || "TYPE A WORD"}
                </div>
                <div style={{ fontSize: 14, fontWeight: 800, color: BRAND.colors.mint }}>
                  {typedCount > 0 ? `You dropped ${typedCount} of these ${typedCount} letters. Safe!` : "Click your tiles or 💡 Idea"}
                </div>
              </>
            )}
          </div>

          {/* Your Rack + Action Bar */}
          <div
            style={{
              padding: "14px 20px",
              borderRadius: 18,
              background: BRAND.colors.base,
              boxShadow: `6px 6px 14px ${BRAND.colors.lo}, -6px -6px 14px ${BRAND.colors.hi}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: BRAND.colors.dim, marginRight: 6 }}>YOUR RACK:</span>
              {"STARE".split("").map((c, i) => (
                <BookTile key={i} ch={c} size="s" state={i < typedCount && !youClaimed ? "used" : ""} />
              ))}
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <div
                style={{
                  padding: "10px 20px",
                  borderRadius: 12,
                  background: `linear-gradient(145deg, #ffdf8e, ${BRAND.colors.gold})`,
                  color: "#1c1405",
                  fontWeight: 900,
                  fontSize: 16,
                  opacity: capClaimed ? 0.45 : 1,
                }}
              >
                📣 Claim {youClaimed ? "word" : typedWord || "word"}
              </div>
              <div
                style={{
                  padding: "10px 20px",
                  borderRadius: 12,
                  background: "linear-gradient(145deg, #ff8a6b, #ff4b3a)",
                  color: "#fff",
                  fontWeight: 900,
                  fontSize: 16,
                  opacity: capClaimed ? 1 : 0.4,
                }}
              >
                🚨 LIAR!
              </div>
            </div>
          </div>
        </div>

        <AnimatedCursor
          points={[
            { frame: 20, x: 22, y: 84 },
            { frame: 45, x: 24, y: 84, click: true },
            { frame: 93, x: 38, y: 84, click: true },
            { frame: 120, x: 70, y: 84, click: true },
            { frame: 330, x: 58, y: 58 },
            { frame: 365, x: 58, y: 58, click: true },
          ]}
        />
      </BrowserFrame>
    </div>
  );
};
