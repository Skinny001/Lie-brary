import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SCENES } from "../src/timing";

const ROOT = join(import.meta.dirname, "..");
const VOICE_DIR = join(ROOT, "public", "voice");
mkdirSync(VOICE_DIR, { recursive: true });

function wavDurationSec(path: string): number {
  const buf = readFileSync(path);
  let offset = 12;
  let byteRate = 88200;
  while (offset + 8 <= buf.length) {
    const id = buf.toString("ascii", offset, offset + 4);
    const size = buf.readUInt32LE(offset + 4);
    if (id === "fmt ") byteRate = buf.readUInt32LE(offset + 16);
    if (id === "data") return size / byteRate;
    offset += 8 + size + (size % 2);
  }
  return 0;
}

const durations: Record<string, number> = {};
for (const scene of SCENES) {
  const outWav = join(ROOT, "public", scene.voiceFile);
  const tmpAiff = outWav.replace(/\.wav$/, ".aiff");
  console.log(`Synthesizing ${scene.id} -> ${scene.voiceFile}`);
  execFileSync("say", ["-v", "Daniel", "-r", "175", "-o", tmpAiff, scene.voiceText]);
  execFileSync("afconvert", ["-f", "WAVE", "-d", "LEI16@44100", tmpAiff, outWav]);
  unlinkSync(tmpAiff);
  const dur = wavDurationSec(outWav);
  durations[scene.id] = Number(dur.toFixed(3));
  console.log(`  duration: ${dur.toFixed(2)}s (scene window: ${(scene.durationFrames / 30).toFixed(2)}s)`);
}

writeFileSync(join(ROOT, "src", "voice-durations.json"), JSON.stringify(durations, null, 2) + "\n");
console.log("Wrote src/voice-durations.json");
