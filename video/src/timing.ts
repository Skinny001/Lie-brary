export const FPS = 30;
export const BPM = 120;
export const BEAT_FRAMES = Math.round((60 / BPM) * FPS); // 15 frames = 0.5s
export const BAR_FRAMES = BEAT_FRAMES * 4; // 60 frames = 2.0s

export const bars = (n: number) => n * BAR_FRAMES;
export const beats = (n: number) => n * BEAT_FRAMES;

export type SceneId = "hook" | "deal" | "bluff" | "verdictTruth" | "verdictLie" | "rankings" | "outro";

export interface SceneSpec {
  id: SceneId;
  tag: string;
  startFrame: number;
  durationFrames: number;
  voiceFile: string;
  voiceStartOffset: number; // frames after scene start
  voiceText: string;
}

const DURATIONS = {
  hook: bars(5), // 0..300 (10s)
  deal: bars(7), // 300..720 (14s)
  bluff: bars(7), // 720..1140 (14s)
  verdictTruth: bars(6), // 1140..1500 (12s)
  verdictLie: bars(8), // 1500..1980 (16s)
  rankings: bars(7), // 1980..2400 (14s)
  outro: bars(5), // 2400..2700 (10s)
} as const;

const s0 = 0;
const s1 = s0 + DURATIONS.hook;
const s2 = s1 + DURATIONS.deal;
const s3 = s2 + DURATIONS.bluff;
const s4 = s3 + DURATIONS.verdictTruth;
const s5 = s4 + DURATIONS.verdictLie;
const s6 = s5 + DURATIONS.rankings;

export const TOTAL_FRAMES = s6 + DURATIONS.outro; // 2700 frames = 90s

export const SCENES: SceneSpec[] = [
  {
    id: "hook",
    tag: "01 / HOOK",
    startFrame: s0,
    durationFrames: DURATIONS.hook,
    voiceFile: "voice/01-hook.wav",
    voiceStartOffset: 15,
    voiceText:
      "Welcome to Lie-brary, a bluffing word game where nobody can see your letters. Not your rivals, not even the blockchain.",
  },
  {
    id: "deal",
    tag: "02 / DEAL",
    startFrame: s1,
    durationFrames: DURATIONS.deal,
    voiceFile: "voice/02-deal.wav",
    voiceStartOffset: 15,
    voiceText:
      "Pick your opponents and authorize one silent game key. Zama FHE deals encrypted tiles into the Book Drop — only your browser can decrypt your own hand.",
  },
  {
    id: "bluff",
    tag: "03 / BLUFF",
    startFrame: s2,
    durationFrames: DURATIONS.bluff,
    voiceFile: "voice/03-bluff.wav",
    voiceStartOffset: 15,
    voiceText:
      "Claim a word the whole table can spell, or bluff longer. Invalid words are blocked on-chain, while bold claims force your rivals to guess or doubt.",
  },
  {
    id: "verdictTruth",
    tag: "04 / TALLY",
    startFrame: s3,
    durationFrames: DURATIONS.verdictTruth,
    voiceFile: "voice/04-truth.wav",
    voiceStartOffset: 12,
    voiceText:
      "Shout Liar! The contract counts encrypted letters inside the Book Drop without opening it. Honest claims stamp True, costing the doubter a heart and a tile.",
  },
  {
    id: "verdictLie",
    tag: "05 / SHOWDOWN",
    startFrame: s4,
    durationFrames: DURATIONS.verdictLie,
    voiceFile: "voice/05-lie.wav",
    voiceStartOffset: 12,
    voiceText:
      "Call out a bluff, and the verdict slams Lie! The Book Drop tips out every tile publicly so the table verifies the missing letter, and your gut score updates.",
  },
  {
    id: "rankings",
    tag: "06 / RANKINGS",
    startFrame: s5,
    durationFrames: DURATIONS.rankings,
    voiceFile: "voice/06-rankings.wav",
    voiceStartOffset: 15,
    voiceText:
      "Each lost heart shrinks your hand until one liar remains. Win the table to climb the on-chain Elo leaderboard and claim your streak.",
  },
  {
    id: "outro",
    tag: "07 / PLAY",
    startFrame: s6,
    durationFrames: DURATIONS.outro,
    voiceFile: "voice/07-outro.wav",
    voiceStartOffset: 15,
    voiceText:
      "Encrypted, bluffed, and proven on Sepolia with Zama FHEVM. Step up to the reading desk and play Lie-brary today.",
  },
];

export type SfxKind =
  | "click"
  | "tile"
  | "drop"
  | "claim"
  | "reject"
  | "liar"
  | "drumroll"
  | "truth"
  | "busted"
  | "stamp"
  | "heart"
  | "victory";

export interface SfxCue {
  frame: number;
  kind: SfxKind;
  pitch?: number;
}

/** Frame-accurate UI sound cues aligned to visual animations across all scenes. */
export const SFX_CUES: SfxCue[] = [
  // Scene 1 (0..300): title tiles pop in + Play click
  { frame: 10, kind: "tile", pitch: 0 },
  { frame: 18, kind: "tile", pitch: 2 },
  { frame: 26, kind: "tile", pitch: 4 },
  { frame: 245, kind: "click" },

  // Scene 2 (300..720): bot select, game key seal, Book Drop deal, rack flip
  { frame: s1 + 45, kind: "click" },
  { frame: s1 + 95, kind: "click" },
  { frame: s1 + 150, kind: "drop" },
  { frame: s1 + 255, kind: "tile", pitch: 1 },
  { frame: s1 + 265, kind: "tile", pitch: 2 },
  { frame: s1 + 275, kind: "tile", pitch: 3 },
  { frame: s1 + 285, kind: "tile", pitch: 4 },
  { frame: s1 + 295, kind: "tile", pitch: 5 },

  // Scene 3 (720..1140): typing STARE + claim, BadWord reject ZOO, Uncle Cap claims PAINTERS, gut vote
  { frame: s2 + 45, kind: "tile", pitch: 1 },
  { frame: s2 + 57, kind: "tile", pitch: 2 },
  { frame: s2 + 69, kind: "tile", pitch: 3 },
  { frame: s2 + 81, kind: "tile", pitch: 4 },
  { frame: s2 + 93, kind: "tile", pitch: 5 },
  { frame: s2 + 120, kind: "claim" },
  { frame: s2 + 210, kind: "reject" },
  { frame: s2 + 300, kind: "claim" },
  { frame: s2 + 365, kind: "click" },

  // Scene 4A (1140..1500): Amebo LIAR!, drumroll, TRUE stamp, heart lost
  { frame: s3 + 18, kind: "liar" },
  { frame: s3 + 90, kind: "drumroll" },
  { frame: s3 + 170, kind: "stamp" },
  { frame: s3 + 172, kind: "truth" },
  { frame: s3 + 235, kind: "heart" },

  // Scene 4B (1500..1980): You LIAR!, drumroll, LIE! stamp + screen shake, showdown tiles, heart lost
  { frame: s4 + 18, kind: "liar" },
  { frame: s4 + 105, kind: "drumroll" },
  { frame: s4 + 185, kind: "stamp" },
  { frame: s4 + 187, kind: "busted" },
  { frame: s4 + 270, kind: "tile", pitch: 3 },
  { frame: s4 + 340, kind: "heart" },

  // Scene 5 (1980..2400): KO + YOU WIN! victory + leaderboard climb
  { frame: s5 + 45, kind: "heart" },
  { frame: s5 + 105, kind: "victory" },
  { frame: s5 + 240, kind: "claim" },

  // Scene 6 (2400..2700): Outro badge chimes
  { frame: s6 + 30, kind: "tile", pitch: 2 },
  { frame: s6 + 60, kind: "tile", pitch: 4 },
  { frame: s6 + 90, kind: "truth" },
];

export interface SubtitleLine {
  sceneTag: string;
  startFrame: number;
  endFrame: number;
  text: string;
}

/** Word-chunked subtitles timed automatically across each scene's voice window. */
export function buildSubtitles(voiceDurationsSec?: Record<string, number>): SubtitleLine[] {
  const out: SubtitleLine[] = [];
  for (const s of SCENES) {
    const words = s.voiceText.split(/\s+/);
    const estSec = voiceDurationsSec?.[s.id] ?? Math.min((s.durationFrames - s.voiceStartOffset - 15) / FPS, words.length / 2.85);
    const totalSpeakFrames = Math.max(30, Math.round(estSec * FPS));
    const chunkSize = 8;
    const chunks: string[] = [];
    for (let i = 0; i < words.length; i += chunkSize) {
      chunks.push(words.slice(i, i + chunkSize).join(" "));
    }
    let cursor = s.startFrame + s.voiceStartOffset;
    const totalWords = words.length;
    for (const chunk of chunks) {
      const cw = chunk.split(/\s+/).length;
      const dur = Math.max(24, Math.round((cw / totalWords) * totalSpeakFrames));
      out.push({
        sceneTag: s.tag,
        startFrame: cursor,
        endFrame: Math.min(s.startFrame + s.durationFrames - 4, cursor + dur),
        text: chunk,
      });
      cursor += dur;
    }
  }
  return out;
}
