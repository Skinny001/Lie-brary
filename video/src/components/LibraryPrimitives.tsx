import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND, clothOf } from "../brand";

export const LibraryBackground: React.FC<{ portrait?: boolean }> = ({ portrait }) => {
  const frame = useCurrentFrame();
  const lampOpacity = 0.88 + Math.sin(frame * 0.05) * 0.12;
  const floatLetters = "LIEBRARY?!".split("");

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(ellipse 75% 55% at 50% -5%, rgba(242, 201, 107, 0.16), transparent 72%), ${BRAND.colors.base}`,
        overflow: "hidden",
      }}
    >
      {/* Subtle side bookshelves */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.35,
          backgroundImage: [
            "repeating-linear-gradient(180deg, transparent 0 180px, #0b0b0b 180px 194px)",
            "repeating-linear-gradient(90deg, #171513 0 18px, #1b1815 18px 28px, #151311 28px 40px, #1d1915 40px 54px, #161412 54px 66px, transparent 66px 76px)",
          ].join(","),
          WebkitMaskImage: portrait
            ? "linear-gradient(90deg, #000 0 6%, transparent 14% 86%, #000 94%)"
            : "linear-gradient(90deg, #000 0 10%, transparent 18% 82%, #000 90%)",
        }}
      />
      {/* Warm reading lamp overhead */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: -70,
          width: portrait ? 460 : 620,
          height: 190,
          transform: "translateX(-50%)",
          borderRadius: "50%",
          opacity: lampOpacity,
          background: "radial-gradient(ellipse, rgba(255, 220, 150, 0.25), transparent 70%)",
        }}
      />
      {/* Floating watermark letters */}
      {floatLetters.map((c, i) => {
        const y = 110 - ((frame * 0.28 + i * 24) % 130);
        const rot = (frame * 0.4 + i * 32) % 360;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${(i * 11 + 5) % 94}%`,
              top: `${y}%`,
              fontFamily: BRAND.fonts.display,
              fontWeight: 800,
              fontSize: portrait ? 34 : 38,
              color: "rgba(242, 201, 107, 0.08)",
              transform: `rotate(${rot}deg)`,
              userSelect: "none",
            }}
          >
            {c}
          </div>
        );
      })}
    </div>
  );
};

export const BookTile: React.FC<{
  ch?: string;
  hidden?: boolean;
  size?: "s" | "m" | "l" | "xl";
  state?: "" | "hit" | "miss" | "used" | "selected";
  delay?: number;
  appearFrame?: number;
  instant?: boolean;
}> = ({ ch = "", hidden = false, size = "m", state = "", delay = 0, appearFrame = 0, instant = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - appearFrame - delay);
  const pop = instant ? 1 : spring({ frame: f, fps, config: { damping: 14, stiffness: 210 } });

  const dims =
    size === "s"
      ? { w: 40, h: 46, fs: 22, r: 9 }
      : size === "m"
        ? { w: 58, h: 66, fs: 32, r: 12 }
        : size === "l"
          ? { w: 72, h: 82, fs: 40, r: 14 }
          : { w: 88, h: 100, fs: 50, r: 16 };

  const cloth = ch ? clothOf(ch) : clothOf("A");
  let bg = hidden
    ? "linear-gradient(155deg, #2b2c32, #1b1c20)"
    : state === "hit"
      ? "linear-gradient(155deg, #7ef0b5, #3bc481)"
      : state === "miss"
        ? "linear-gradient(155deg, #ff8a8a, #d93e3e)"
        : cloth.bg;

  const fg = hidden ? BRAND.colors.gold : state === "hit" || state === "miss" ? "#141619" : cloth.fg;
  const border =
    state === "hit"
      ? "2px solid #9ff7ca"
      : state === "miss"
        ? "2px solid #ffb2b2"
        : state === "selected"
          ? `2px solid ${BRAND.colors.gold}`
          : hidden
            ? "1px solid rgba(242, 201, 107, 0.28)"
            : `1px solid rgba(255, 243, 214, 0.18)`;

  return (
    <div
      style={{
        display: "inline-grid",
        placeItems: "center",
        width: dims.w,
        height: dims.h,
        borderRadius: dims.r,
        background: bg,
        color: fg,
        border,
        fontFamily: BRAND.fonts.display,
        fontWeight: 700,
        fontSize: dims.fs,
        boxShadow: hidden
          ? `0 5px 0 #101113, 0 10px 18px rgba(0,0,0,0.5)`
          : `0 6px 0 ${state === "hit" ? "#217a4d" : state === "miss" ? "#8b1e1e" : cloth.edge}, 0 12px 20px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.28)`,
        transform: `translateY(${(1 - pop) * 18}px) scale(${0.5 + 0.5 * pop}) rotate(${(1 - pop) * -8}deg)`,
        opacity: state === "used" ? 0.5 : Math.min(1, pop * 1.4),
        position: "relative",
      }}
    >
      {/* Book spine ribs */}
      <div
        style={{
          position: "absolute",
          left: 4,
          right: 4,
          top: 5,
          height: 2,
          borderRadius: 2,
          background: "rgba(255,255,255,0.18)",
        }}
      />
      <span>{hidden ? "🔒" : ch}</span>
    </div>
  );
};

export const WordTiles: React.FC<{
  word: string;
  size?: "s" | "m" | "l" | "xl";
  state?: "" | "hit" | "miss";
  stagger?: number;
  appearFrame?: number;
  instant?: boolean;
}> = ({ word, size = "l", state = "", stagger = 3, appearFrame = 0, instant = false }) => (
  <div style={{ display: "inline-flex", gap: size === "s" ? 6 : 10, alignItems: "center" }}>
    {word.split("").map((c, i) => (
      <BookTile
        key={`${word}-${i}`}
        ch={c}
        size={size}
        state={state}
        delay={i * stagger}
        appearFrame={appearFrame}
        instant={instant}
      />
    ))}
  </div>
);

export const BookDropBox: React.FC<{
  count: number;
  shaking?: boolean;
  tippedOut?: boolean;
  compact?: boolean;
}> = ({ count, shaking = false, tippedOut = false, compact = false }) => {
  const frame = useCurrentFrame();
  const shakeX = shaking ? Math.sin(frame * 1.9) * 7 : 0;
  const shakeRot = shaking ? Math.cos(frame * 2.2) * 2.2 : 0;
  const tipRot = tippedOut ? -16 : 0;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `translateX(${shakeX}px) rotate(${shakeRot + tipRot}deg)`,
      }}
    >
      <div
        style={{
          width: compact ? 264 : 310,
          padding: compact ? "16px 18px" : "20px 22px",
          borderRadius: 20,
          background: "linear-gradient(160deg, #5e4124, #3d2814 70%, #2a1a0c)",
          border: "2px solid rgba(242, 201, 107, 0.35)",
          boxShadow: "0 18px 36px rgba(0,0,0,0.65), inset 0 2px 0 rgba(255,220,160,0.22)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        {/* Mail/Book drop slot */}
        <div
          style={{
            width: "76%",
            height: 12,
            borderRadius: 8,
            background: "#0d0906",
            boxShadow: "inset 0 3px 6px rgba(0,0,0,0.9), 0 1px 0 rgba(242,201,107,0.25)",
          }}
        />
        <div
          style={{
            padding: "4px 14px",
            borderRadius: 6,
            background: "linear-gradient(145deg, #f2c96b, #b9832c)",
            color: "#1b1205",
            fontFamily: BRAND.fonts.mono,
            fontWeight: 800,
            fontSize: compact ? 13 : 15,
            letterSpacing: 2,
          }}
        >
          BOOK DROP
        </div>
        <div
          style={{
            fontFamily: BRAND.fonts.body,
            fontWeight: 800,
            fontSize: compact ? 14 : 15,
            color: BRAND.colors.cream,
            textAlign: "center",
            whiteSpace: "nowrap",
          }}
        >
          {tippedOut ? "Box tipped out — all tiles revealed" : `🔒 ${count} encrypted books inside`}
        </div>
      </div>
    </div>
  );
};

export const HeartsRow: React.FC<{ lives: number; max?: number }> = ({ lives, max = 3 }) => (
  <div style={{ display: "inline-flex", gap: 4, fontSize: 18 }}>
    {Array.from({ length: max }, (_, i) => (
      <span key={i} style={{ opacity: i < lives ? 1 : 0.35, filter: i < lives ? "none" : "grayscale(1)" }}>
        {i < lives ? "❤️" : "🖤"}
      </span>
    ))}
  </div>
);

export const SeatCard: React.FC<{
  name: string;
  emoji: string;
  lives: number;
  tiles: number;
  isTurn?: boolean;
  isMe?: boolean;
  out?: boolean;
  bubble?: string;
  timer?: number;
  compact?: boolean;
}> = ({ name, emoji, lives, tiles, isTurn, isMe, out, bubble, timer, compact }) => (
  <div
    style={{
      position: "relative",
      minWidth: compact ? 155 : 195,
      padding: compact ? "12px 14px" : "14px 18px",
      borderRadius: 18,
      background: BRAND.colors.base,
      boxShadow: isTurn
        ? `0 0 0 2px ${BRAND.colors.gold}, 6px 6px 14px ${BRAND.colors.lo}, -6px -6px 14px ${BRAND.colors.hi}`
        : `6px 6px 14px ${BRAND.colors.lo}, -6px -6px 14px ${BRAND.colors.hi}`,
      opacity: out ? 0.5 : 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 6,
    }}
  >
    {bubble && (
      <div
        style={{
          position: "absolute",
          top: -36,
          background: BRAND.colors.cream,
          color: "#1b1407",
          padding: "5px 12px",
          borderRadius: 999,
          fontFamily: BRAND.fonts.body,
          fontWeight: 900,
          fontSize: 14,
          whiteSpace: "nowrap",
          boxShadow: "0 8px 18px rgba(0,0,0,0.45)",
        }}
      >
        {bubble}
      </div>
    )}
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontSize: compact ? 24 : 30 }}>{emoji}</span>
      <span
        style={{
          fontFamily: BRAND.fonts.body,
          fontWeight: 900,
          fontSize: compact ? 16 : 18,
          color: isMe ? BRAND.colors.gold : BRAND.colors.ink,
        }}
      >
        {name}
      </span>
    </div>
    <HeartsRow lives={lives} />
    <div style={{ fontSize: 13, fontWeight: 700, color: BRAND.colors.dim }}>
      {out ? (
        <span style={{ color: BRAND.colors.coral, fontWeight: 900 }}>OUT</span>
      ) : (
        `📚 ${tiles} in box`
      )}
    </div>
    {isTurn && timer !== undefined && (
      <div style={{ fontSize: 12, fontWeight: 800, color: BRAND.colors.gold }}>
        {isMe ? "your turn" : "thinking…"} · {timer}s
      </div>
    )}
  </div>
);

export const StampBadge: React.FC<{
  label: "TRUE" | "LIE!" | "BLOCKED";
  appearFrame: number;
  size?: "m" | "l";
}> = ({ label, appearFrame, size = "l" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - appearFrame);
  if (frame < appearFrame) return null;
  const slam = spring({ frame: f, fps, config: { damping: 10, stiffness: 260 } });
  const isTrue = label === "TRUE";
  const color = isTrue ? BRAND.colors.mint : BRAND.colors.coral;
  const rot = isTrue ? -6 : 5;

  return (
    <div
      style={{
        display: "inline-block",
        padding: size === "l" ? "10px 30px" : "6px 18px",
        borderRadius: 14,
        border: `4px solid ${color}`,
        color,
        background: isTrue ? "rgba(95, 227, 161, 0.14)" : "rgba(255, 93, 93, 0.14)",
        fontFamily: BRAND.fonts.mono,
        fontWeight: 900,
        fontSize: size === "l" ? 48 : 28,
        letterSpacing: 4,
        boxShadow: `0 12px 30px rgba(0,0,0,0.55)`,
        transform: `scale(${interpolate(slam, [0, 1], [2.4, 1])}) rotate(${rot}deg)`,
        opacity: Math.min(1, slam * 1.5),
      }}
    >
      {label}
    </div>
  );
};

export interface CursorPoint {
  frame: number;
  x: number;
  y: number;
  click?: boolean;
}

export const AnimatedCursor: React.FC<{ points: CursorPoint[] }> = ({ points }) => {
  const frame = useCurrentFrame();
  if (!points.length) return null;

  let x = points[0].x;
  let y = points[0].y;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const p = interpolate(frame, [a.frame, b.frame], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const ease = p * p * (3 - 2 * p);
      x = a.x + (b.x - a.x) * ease;
      y = a.y + (b.y - a.y) * ease;
      break;
    } else if (frame > b.frame) {
      x = b.x;
      y = b.y;
    }
  }

  const activeClick = points.find((pt) => pt.click && frame >= pt.frame && frame < pt.frame + 18);
  const rippleP = activeClick ? (frame - activeClick.frame) / 18 : 0;

  return (
    <div style={{ position: "absolute", left: `${x}%`, top: `${y}%`, pointerEvents: "none", zIndex: 50 }}>
      {activeClick && (
        <div
          style={{
            position: "absolute",
            left: -24,
            top: -24,
            width: 48,
            height: 48,
            borderRadius: "50%",
            border: `3px solid ${BRAND.colors.gold}`,
            transform: `scale(${0.3 + rippleP * 1.4})`,
            opacity: 1 - rippleP,
          }}
        />
      )}
      <svg width="30" height="34" viewBox="0 0 24 28" style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.7))" }}>
        <path
          d="M2 2 L2 23 L7.8 17.5 L12.2 26 L15.5 24.4 L11.1 16 L19 16 Z"
          fill={BRAND.colors.cream}
          stroke="#111214"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
