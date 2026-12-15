import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../brand";
import { BrowserFrame } from "../components/BrowserFrame";
import { BookDropBox, SeatCard, StampBadge, WordTiles } from "../components/LibraryPrimitives";

export const Scene4Truth: React.FC<{ portrait?: boolean }> = ({ portrait }) => {
  const frame = useCurrentFrame();

  const liarFlash = frame >= 15 && frame < 75;
  const checking = frame >= 75 && frame < 170;
  const revealed = frame >= 170;
  const heartLost = frame >= 235;

  const tallyStep = frame < 105 ? 1 : frame < 138 ? 2 : 3;
  const progressPct = checking ? (tallyStep / 3) * 100 : 100;
  const zoom = 1;

  return (
    <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", paddingBottom: portrait ? 90 : 35 }}>
      <BrowserFrame
        routeLabel="liebrary.app/#/t/42 · Outcome A: Honest Claim"
        portrait={portrait}
        zoom={zoom}
        playerPill={{ name: "You", rating: 1000, gas: "0.0096 ETH" }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", gap: 16 }}>
          {/* Seats */}
          <div style={{ display: "flex", justifyContent: "center", gap: portrait ? 10 : 24, flexWrap: "wrap", paddingTop: 28 }}>
            <SeatCard name="You" emoji="🦊" lives={3} tiles={5} isMe compact={portrait} />
            <SeatCard
              name="Aunty Amebo"
              emoji="🦜"
              lives={heartLost ? 2 : 3}
              tiles={heartLost ? 4 : 5}
              bubble={liarFlash ? "LIAR!" : heartLost ? "💔 5 → 4 tiles" : undefined}
              compact={portrait}
            />
            <SeatCard name="Uncle Cap" emoji="🧢" lives={3} tiles={5} compact={portrait} />
          </div>

          {/* Center checking + TRUE stamp */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 18,
              padding: 22,
              borderRadius: 22,
              background: BRAND.colors.base,
              boxShadow: `6px 6px 14px ${BRAND.colors.lo}, -6px -6px 14px ${BRAND.colors.hi}`,
              position: "relative",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: portrait ? 16 : 36, flexWrap: "wrap", justifyContent: "center" }}>
              <BookDropBox count={15} shaking={checking} compact />
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: BRAND.colors.dim }}>
                  Checking encrypted tiles for:
                </div>
                <WordTiles word="STARE" size="m" state={revealed ? "hit" : ""} appearFrame={0} />
                {revealed && <StampBadge label="TRUE" appearFrame={170} />}
              </div>
            </div>

            {checking && (
              <div style={{ width: "100%", maxWidth: 540, textAlign: "center" }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: BRAND.colors.gold, marginBottom: 8 }}>
                  🔐 tally() counting inside Book Drop without opening it — {tallyStep}/3 racks
                </div>
                <div style={{ height: 12, borderRadius: 999, background: "#111214", overflow: "hidden" }}>
                  <div
                    style={{
                      width: `${progressPct}%`,
                      height: "100%",
                      background: `linear-gradient(90deg, ${BRAND.colors.gold2}, ${BRAND.colors.gold})`,
                      borderRadius: 999,
                    }}
                  />
                </div>
              </div>
            )}

            {revealed && (
              <div
                style={{
                  padding: "10px 20px",
                  borderRadius: 14,
                  background: "rgba(95, 227, 161, 0.12)",
                  border: "1px solid rgba(95, 227, 161, 0.35)",
                  fontSize: 16,
                  fontWeight: 800,
                  color: BRAND.colors.mint,
                }}
              >
                ✔ KMS Proof Verified via FHE.checkSignatures — Wrong call: Aunty Amebo loses ❤️ &amp; 1 tile next round
              </div>
            )}
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
};
