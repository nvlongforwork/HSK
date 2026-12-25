// Cuts the per-line and per-word clips a lesson plays from its textbook tracks.
// Usage: node scripts/cut-audio.mjs hsk1-01
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const lesson = process.argv[2];
if (!lesson) throw new Error("Usage: node scripts/cut-audio.mjs <lesson-folder>");
const dir = join("lessons", lesson);
const clips = JSON.parse(readFileSync(join(dir, "audio-clips.json"), "utf8"));
mkdirSync(join(dir, "audio"), { recursive: true });

for (const [name, [source, start, end]] of Object.entries(clips)) {
  const duration = end - start;
  const fadeOut = Math.max(duration - 0.04, 0);
  execFileSync("ffmpeg", [
    "-v", "error", "-y", "-ss", String(start), "-t", String(duration),
    "-i", join(dir, "source-audio", source),
    "-af", `afade=t=in:d=0.02,afade=t=out:st=${fadeOut}:d=0.04`,
    "-ac", "1", "-ar", "22050", "-b:a", "48k", join(dir, "audio", `${name}.mp3`),
  ]);
}
console.log(`Cut ${Object.keys(clips).length} clips into ${join(dir, "audio")}`);
