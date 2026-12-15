import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { FPS, buildSubtitles } from "../src/timing";

const ROOT = join(import.meta.dirname, "..");
const DUR_PATH = join(ROOT, "src", "voice-durations.json");
const voiceDurations: Record<string, number> | undefined = existsSync(DUR_PATH)
  ? JSON.parse(readFileSync(DUR_PATH, "utf8"))
  : undefined;

const lines = buildSubtitles(voiceDurations);

function fmt(frame: number): string {
  const totalMs = Math.round((frame / FPS) * 1000);
  const ms = totalMs % 1000;
  const totalSec = Math.floor(totalMs / 1000);
  const s = totalSec % 60;
  const m = Math.floor(totalSec / 60) % 60;
  const h = Math.floor(totalSec / 3600);
  const pad = (n: number, w = 2) => String(n).padStart(w, "0");
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms, 3)}`;
}

const srt = lines
  .map((line, i) => `${i + 1}\n${fmt(line.startFrame)} --> ${fmt(line.endFrame)}\n${line.text}\n`)
  .join("\n");

mkdirSync(join(ROOT, "out"), { recursive: true });
const outPath = join(ROOT, "out", "liebrary-subtitles.srt");
writeFileSync(outPath, srt, "utf8");
console.log(`Wrote ${outPath} (${lines.length} subtitle cues)`);
