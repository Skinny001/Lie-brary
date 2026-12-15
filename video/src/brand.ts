export const BRAND = {
  name: "Lie-brary",
  tagline: "a bluffing word game · encrypted with Zama FHE",
  payoff: "ENCRYPTED. BLUFFED. PROVEN.",
  contractShort: "0x8671a0...89cCaE",
  network: "Ethereum Sepolia · Zama FHEVM",
  cta: "Play Lie-brary on Sepolia",
  colors: {
    base: "#1d1e22",
    base2: "#222328",
    hi: "#2b2c32",
    lo: "#111214",
    ivory: "#f4ecda",
    ivory2: "#e2d6bc",
    coral: "#ff5d5d",
    mint: "#5fe3a1",
    ink: "#f3eee2",
    dim: "#9b968c",
    gold: "#f2c96b",
    gold2: "#c8963e",
    cream: "#fff3d6",
  },
  fonts: {
    display: '"Fredoka", "Playfair Display", system-ui, sans-serif',
    serif: '"Playfair Display", Georgia, serif',
    body: '"Nunito", system-ui, sans-serif',
    mono: '"Special Elite", ui-monospace, monospace',
  },
} as const;

export const SPINE_CLOTH = [
  { bg: "linear-gradient(160deg, #b84b3e, #8c3227)", fg: "#fff3d6", edge: "#591b14" },
  { bg: "linear-gradient(160deg, #3f6f8a, #294c61)", fg: "#fff3d6", edge: "#172d3b" },
  { bg: "linear-gradient(160deg, #527d58, #36573b)", fg: "#fff3d6", edge: "#1f3422" },
  { bg: "linear-gradient(160deg, #8b6a3b, #614723)", fg: "#fff3d6", edge: "#3b2912" },
  { bg: "linear-gradient(160deg, #745587, #513861)", fg: "#fff3d6", edge: "#2f1f3a" },
  { bg: "linear-gradient(160deg, #3c7874, #265350)", fg: "#fff3d6", edge: "#15302e" },
] as const;

export const clothOf = (ch: string) => SPINE_CLOTH[(ch.charCodeAt(0) * 7) % 6];

export const EXAMPLE_PLAYERS = [
  { name: "You", emoji: "🦊", addr: "0xDemo...1a04" },
  { name: "Ijapa", emoji: "🐢", addr: "0xDemo...b071" },
  { name: "Aunty Amebo", emoji: "🦜", addr: "0xDemo...b072" },
  { name: "Uncle Cap", emoji: "🧢", addr: "0xDemo...b073" },
] as const;
