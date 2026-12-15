import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../brand";
import { BrowserFrame } from "../components/BrowserFrame";
import { BookDropBox, BookTile, SeatCard, StampBadge, WordTiles } from "../components/LibraryPrimitives";

export const Scene5LieShowdown: React.FC<{ portrait?: boolean }> = ({ portrait }) => {
  const frame = useCurrentFrame();

  const checking = frame >= 60 && frame < 185;
  const busted = frame >= 185;
  const showdown = frame >= 255;
  const heartLost = frame >= 340;

  const impactShake = frame >= 185 && frame < 210 ? Math.sin(frame * 2.9) * (1 - (frame - 185) / 25) * 14 : 0;
  const zoom = 1;

  return (
    <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", paddingBottom: portrait ? 90 : 35 }}>
      <BrowserFrame
        routeLabel="liebrary.app/#/t/42 · Outcome B: Busted Bluff + Showdown"
        portrait={portrait}
        zoom={zoom}
        shake={impactShake}
        playerPill={{ name: "You", rating: 1000, gas: "0.0092 ETH" }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", gap: 14 }}>
          <div style={{ display: "flex", justifyContent: "center", gap: portrait ? 10 : 24, flexWrap: "wrap", paddingTop: 28 }}>
            <SeatCard
              name="You"
              emoji="🦊"
              lives={3}
              tiles={5}
              isMe
              bubble={frame >= 18 && frame < 75 ? "LIAR! 🚨" : undefined}
              compact={portrait}
            />
            <SeatCard name="Aunty Amebo" emoji="🦜" lives={2} tiles={4} compact={portrait} />
            <SeatCard
              name="Uncle Cap"
              emoji="🧢"
              lives={heartLost ? 2 : 3}
              tiles={heartLost ? 4 : 5}
              bubble={heartLost ? "Okay, small cap 😅" : undefined}
              compact={portrait}
            />
          </div>

          {/* Center verdict & Book Drop showdown */}
          <div
            style={{
              flex: 1,
              padding: portrait ? 18 : 22,
              borderRadius: 22,
              background: BRAND.colors.base,
              boxShadow: `6px 6px 14px ${BRAND.colors.lo}, -6px -6px 14px ${BRAND.colors.hi}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
            }}
          >
            {!showdown ? (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: portrait ? 16 : 34, flexWrap: "wrap", justifyContent: "center" }}>
                  <BookDropBox count={14} shaking={checking} compact />
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                    <div style={{ fontSize: 15, fontWeight: 800, color: BRAND.colors.dim }}>
                      Checking Uncle Cap&apos;s claim:
                    </div>
                    <div style={{ display: "inline-flex", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
                      {"PAINTERS".split("").map((c, i) => (
                        <BookTile key={i} ch={c} size={portrait ? "s" : "m"} state={busted ? "miss" : ""} />
                      ))}
                    </div>
                    {busted && <StampBadge label="LIE!" appearFrame={185} />}
                  </div>
                </div>
                {checking && (
                  <div style={{ fontSize: 16, fontWeight: 800, color: BRAND.colors.gold }}>
                    🥁 Checking encrypted letters inside Book Drop…
                  </div>
                )}
              </>
            ) : (
              /* Showdown: Book Drop tipped out via publicDecrypt(shownHandles) */
              <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
                  <StampBadge label="LIE!" appearFrame={185} size="m" />
                  <div style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
                    <BookTile ch="P" size="s" state="miss" appearFrame={255} />
                    <span style={{ fontSize: 15, fontWeight: 900, color: BRAND.colors.coral }}>
                      Missing P! Book Drop tipped out via publicDecrypt
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: portrait ? "1fr" : "repeat(3, 1fr)",
                    gap: 12,
                    width: "100%",
                  }}
                >
                  {[
                    { who: "🦊 You", letters: ["S", "T", "A", "R", "E"], hits: [true, true, true, true, true] },
                    { who: "🦜 Amebo", letters: ["I", "N", "A", "E"], hits: [true, true, false, false] },
                    { who: "🧢 Uncle Cap", letters: ["T", "A", "S", "O", "N"], hits: [false, false, false, false, false] },
                  ].map((r, ri) => (
                    <div
                      key={r.who}
                      style={{
                        padding: "12px 14px",
                        borderRadius: 14,
                        background: BRAND.colors.base2,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <div style={{ fontSize: 14, fontWeight: 900, color: BRAND.colors.ink }}>{r.who}</div>
                      <div style={{ display: "inline-flex", gap: 5 }}>
                        {r.letters.map((c, ci) => (
                          <BookTile
                            key={ci}
                            ch={c}
                            size="s"
                            state={r.hits[ci] ? "hit" : ""}
                            appearFrame={255 + ri * 8}
                            delay={ci * 3}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
                  <span
                    style={{
                      padding: "6px 14px",
                      borderRadius: 10,
                      background: "rgba(95, 227, 161, 0.14)",
                      color: BRAND.colors.mint,
                      fontWeight: 900,
                      fontSize: 14,
                    }}
                  >
                    🕵️ Lie detector: 1/1 right — sharp!
                  </span>
                  <span
                    style={{
                      padding: "6px 14px",
                      borderRadius: 10,
                      background: "rgba(255, 93, 93, 0.14)",
                      color: BRAND.colors.coral,
                      fontWeight: 900,
                      fontSize: 14,
                    }}
                  >
                    💔 Uncle Cap loses a ❤️ &amp; drops 4 tiles next round
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
};
