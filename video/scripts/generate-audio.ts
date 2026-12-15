import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { BPM, FPS, SCENES, SFX_CUES, TOTAL_FRAMES, type SfxKind } from "../src/timing";

const ROOT = join(import.meta.dirname, "..");
const SR = 44100;
const TOTAL_SAMPLES = Math.ceil((TOTAL_FRAMES / FPS) * SR);
const L = new Float32Array(TOTAL_SAMPLES);
const R = new Float32Array(TOTAL_SAMPLES);

const DUR_PATH = join(ROOT, "src", "voice-durations.json");
const voiceDurations: Record<string, number> = existsSync(DUR_PATH) ? JSON.parse(readFileSync(DUR_PATH, "utf8")) : {};

// deterministic noise for percussion/sfx
let seed = 0x13572468;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 0xffffffff) * 2 - 1;
};

function addSample(idx: number, l: number, r: number) {
  if (idx >= 0 && idx < TOTAL_SAMPLES) {
    L[idx] += l;
    R[idx] += r;
  }
}

function addTone(
  startSec: number,
  durSec: number,
  freq0: number,
  freq1: number,
  vol: number,
  wave: "sine" | "tri" | "saw" | "square" = "sine",
  pan = 0,
  target = { L, R },
) {
  const s0 = Math.floor(startSec * SR);
  const n = Math.floor(durSec * SR);
  const lg = vol * Math.min(1, 1 - pan * 0.5);
  const rg = vol * Math.min(1, 1 + pan * 0.5);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const p = i / n;
    const f = freq0 * Math.pow(freq1 / freq0, p);
    phase += (2 * Math.PI * f) / SR;
    let x = 0;
    if (wave === "sine") x = Math.sin(phase);
    else if (wave === "tri") x = (2 / Math.PI) * Math.asin(Math.sin(phase));
    else if (wave === "saw") x = ((phase / Math.PI) % 2) - 1;
    else x = Math.sin(phase) >= 0 ? 1 : -1;
    const env = Math.min(1, t / 0.008) * Math.exp(-3.8 * p);
    const idx = s0 + i;
    if (idx >= 0 && idx < TOTAL_SAMPLES) {
      target.L[idx] += x * env * lg;
      target.R[idx] += x * env * rg;
    }
  }
}

function addNoise(
  startSec: number,
  durSec: number,
  vol: number,
  hpAlpha = 0,
  lpAlpha = 1,
  pan = 0,
  target = { L, R },
) {
  const s0 = Math.floor(startSec * SR);
  const n = Math.floor(durSec * SR);
  const lg = vol * Math.min(1, 1 - pan * 0.5);
  const rg = vol * Math.min(1, 1 + pan * 0.5);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < n; i++) {
    const raw = rand();
    lp = lp + lpAlpha * (raw - lp);
    hp = hpAlpha > 0 ? hpAlpha * (hp + lp - prev) : lp;
    prev = lp;
    const env = Math.exp(-5.0 * (i / n));
    const idx = s0 + i;
    if (idx >= 0 && idx < TOTAL_SAMPLES) {
      target.L[idx] += hp * env * lg;
      target.R[idx] += hp * env * rg;
    }
  }
}

// 1) Programmatic Music Bed (120 BPM talking-drum groove + warm night-library chords + bass)
const ML = new Float32Array(TOTAL_SAMPLES);
const MR = new Float32Array(TOTAL_SAMPLES);
const music = { L: ML, R: MR };

const stepSec = 60 / BPM / 4; // 16th note = 0.125s
const totalSteps = Math.floor((TOTAL_FRAMES / FPS) / stepSec);

const TALK_PATTERN = [1, 0, 0, 2, 0, 1, 0, 0, 1, 0, 2, 0, 0, 1, 2, 0];
const BASS_ROOTS = [110.0, 98.0, 87.31, 82.41]; // A2, G2, F2, E2
const CHORDS = [
  [220.0, 261.63, 329.63, 392.0], // Am7
  [196.0, 246.94, 293.66, 329.63], // G6
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [164.81, 196.0, 246.94, 293.66], // Em7
];

for (let s = 0; s < totalSteps; s++) {
  const t = s * stepSec;
  const barStep = s % 16;
  const chordIdx = Math.floor(s / 16) % 4;

  // Kick on 1 & 3 (and subtle push on 10)
  if (barStep === 0 || barStep === 8 || barStep === 10) {
    addTone(t, 0.22, 130, 44, barStep === 10 ? 0.18 : 0.34, "sine", 0, music);
  }
  // Rimshot / snappy library snare on 2 & 4
  if (barStep === 4 || barStep === 12) {
    addNoise(t, 0.09, 0.14, 0.75, 0.65, 0.08, music);
    addTone(t, 0.08, 320, 160, 0.12, "tri", 0.08, music);
  }
  // Soft shaker hi-hats on off-beats
  if (barStep % 2 === 1) {
    addNoise(t, 0.04, barStep % 4 === 3 ? 0.06 : 0.035, 0.9, 0.9, -0.18, music);
  }
  // Talking drum groove (signature Lie-brary pulse)
  const td = TALK_PATTERN[barStep];
  if (td) {
    const f0 = td === 2 ? 175 : 122;
    const f1 = td === 2 ? 235 : 88;
    addTone(t, 0.24, f0, f1, 0.17, "sine", td === 2 ? 0.22 : -0.22, music);
  }
  // Bassline
  if (barStep === 0 || barStep === 6 || barStep === 8 || barStep === 14) {
    const root = BASS_ROOTS[chordIdx];
    const note = barStep === 14 ? root * 1.5 : root;
    addTone(t, 0.32, note, note * 0.995, 0.2, "tri", 0, music);
  }
  // Warm pad + subtle rhodes stab on bar downbeat and beat 3.5
  if (barStep === 0) {
    for (const f of CHORDS[chordIdx]) {
      addTone(t, 1.9, f, f, 0.055, "sine", (f % 2) * 0.2 - 0.1, music);
    }
  } else if (barStep === 10) {
    for (const f of CHORDS[chordIdx].slice(1)) {
      addTone(t, 0.45, f * 2, f * 2, 0.032, "tri", 0.15, music);
    }
  }
}

// Compute smooth ducking envelope (0.35 during speech, 1.0 otherwise)
const duck = new Float32Array(TOTAL_SAMPLES).fill(1);
for (const scene of SCENES) {
  const dur = voiceDurations[scene.id] ?? 8;
  const start = Math.floor(((scene.startFrame + scene.voiceStartOffset) / FPS) * SR);
  const end = Math.min(TOTAL_SAMPLES, Math.floor(start + dur * SR));
  const ramp = Math.floor(0.15 * SR);
  for (let i = Math.max(0, start - ramp); i < Math.min(TOTAL_SAMPLES, end + ramp); i++) {
    let target = 0.35;
    if (i < start) target = 1 - 0.65 * ((i - (start - ramp)) / ramp);
    else if (i > end) target = 0.35 + 0.65 * ((i - end) / ramp);
    duck[i] = Math.min(duck[i], target);
  }
}

for (let i = 0; i < TOTAL_SAMPLES; i++) {
  L[i] += ML[i] * duck[i];
  R[i] += MR[i] * duck[i];
}

// 2) Frame-accurate UI SFX
const NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99];
function triggerSfx(kind: SfxKind, sec: number, pitch = 0) {
  if (kind === "click") {
    addTone(sec, 0.06, 920, 620, 0.22, "tri", 0.1);
  } else if (kind === "tile") {
    addTone(sec, 0.075, 520 + pitch * 65, 510 + pitch * 65, 0.2, "tri", (pitch % 2 ? 1 : -1) * 0.25);
    addNoise(sec, 0.03, 0.08, 0.7, 0.7);
  } else if (kind === "drop") {
    addTone(sec, 0.28, 160, 58, 0.36, "sine");
    addNoise(sec, 0.1, 0.2, 0.3, 0.5);
  } else if (kind === "claim") {
    [0, 2, 4].forEach((n, i) => addTone(sec + i * 0.05, 0.14, NOTES[n] * 2, NOTES[n] * 2, 0.12, "tri", (i - 1) * 0.2));
    addTone(sec + 0.12, 0.18, 155, 82, 0.28, "sine");
  } else if (kind === "reject") {
    addTone(sec, 0.18, 190, 125, 0.26, "saw");
    addTone(sec + 0.12, 0.25, 145, 92, 0.28, "saw");
    addNoise(sec, 0.12, 0.16, 0.2, 0.4);
  } else if (kind === "liar") {
    for (let i = 0; i < 4; i++) addTone(sec + i * 0.12, 0.12, i % 2 ? 660 : 880, i % 2 ? 640 : 860, 0.15, "saw");
    addNoise(sec, 0.12, 0.28, 0.5, 0.8);
    addTone(sec, 0.28, 110, 48, 0.38, "sine");
  } else if (kind === "drumroll") {
    for (let t = 0; t < 2.2; t += 0.055) {
      addNoise(sec + t, 0.045, 0.07 + (t / 2.2) * 0.16, 0.4, 0.55, (t * 7) % 0.3 - 0.15);
    }
  } else if (kind === "stamp") {
    addTone(sec, 0.16, 120, 42, 0.48, "sine");
    addNoise(sec, 0.09, 0.32, 0.3, 0.6);
  } else if (kind === "truth") {
    [0, 4, 7, 8].forEach((n, i) => addTone(sec + i * 0.07, 0.28, NOTES[n] * 2, NOTES[n] * 2, 0.18, "tri", (i - 1.5) * 0.15));
  } else if (kind === "busted") {
    addTone(sec, 0.24, 220, 165, 0.22, "saw");
    addTone(sec + 0.22, 0.45, 165, 90, 0.24, "saw");
    addNoise(sec + 0.22, 0.28, 0.15, 0.2, 0.45);
  } else if (kind === "heart") {
    addTone(sec, 0.16, 330, 185, 0.2, "square");
    addNoise(sec + 0.1, 0.14, 0.18, 0.85, 0.9);
  } else if (kind === "victory") {
    [0, 2, 4, 5, 4, 5, 7, 8].forEach((n, i) =>
      addTone(sec + i * 0.1, 0.3, NOTES[n] * 2, NOTES[n] * 2, 0.2, "tri", ((i % 3) - 1) * 0.2),
    );
  }
}

for (const cue of SFX_CUES) triggerSfx(cue.kind, cue.frame / FPS, cue.pitch);

// 3) Soft limiter + write 16-bit PCM WAV
const outDir = join(ROOT, "public");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "audio.wav");
const dataBytes = TOTAL_SAMPLES * 4; // 2 channels * 2 bytes
const buf = Buffer.alloc(44 + dataBytes);

buf.write("RIFF", 0);
buf.writeUInt32LE(36 + dataBytes, 4);
buf.write("WAVE", 8);
buf.write("fmt ", 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20); // PCM
buf.writeUInt16LE(2, 22); // stereo
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write("data", 36);
buf.writeUInt32LE(dataBytes, 40);

for (let i = 0; i < TOTAL_SAMPLES; i++) {
  const sl = Math.max(-1, Math.min(1, Math.tanh(L[i] * 0.95)));
  const sr = Math.max(-1, Math.min(1, Math.tanh(R[i] * 0.95)));
  buf.writeInt16LE(Math.round(sl * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round(sr * 32767), 44 + i * 4 + 2);
}

writeFileSync(outPath, buf);
console.log(`Wrote ${outPath} (${(buf.length / (1024 * 1024)).toFixed(2)} MB, ${TOTAL_FRAMES / FPS}s)`);
