import { execSync } from "node:child_process";
import { mkdirSync, existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..", "..");
const demoDir = path.join(rootDir, "public", "demo");
const audioDir = path.join(demoDir, "audio");

if (!existsSync(audioDir)) mkdirSync(audioDir, { recursive: true });

const VOICE = "en-US-GuyNeural"; // Natural, clear studio narrator

const segments = [
  {
    id: "01-hook",
    startSec: 0.5,
    text: "Welcome to Mookoop — the open-source interactive canvas studio for App Store and Google Play visuals.",
  },
  {
    id: "02-canvas",
    startSec: 4.8,
    text: "Design continuous multi-screen decks on an interactive canvas with official hardware bezels and real-time previews.",
  },
  {
    id: "03-templates",
    startSec: 10.2,
    text: "Jumpstart your workflow in one click with curated production templates for fintech, health, food, and social apps.",
  },
  {
    id: "04-feature-graphic",
    startSec: 15.6,
    text: "Master Google Play Feature Graphics with interactive device repositioning and live 3D perspective tilt.",
  },
  {
    id: "05-export",
    startSec: 20.8,
    text: "Fine-tune typography, universal text alignment, and export store-compliant, opaque 24-bit PNGs instantly.",
  },
  {
    id: "06-outro",
    startSec: 25.2,
    text: "Mookoop Studio. 100% client-side, private, and free. Start creating at mookoop.studio.",
  },
];

async function main() {
  console.log("▶ Generating neural voiceover segments with edge-tts...");

  const audioFiles = [];
  for (const seg of segments) {
    const outFile = path.join(audioDir, `${seg.id}.mp3`);
    console.log(`  Generating [${seg.id}]: "${seg.text.slice(0, 40)}..."`);
    execSync(
      `edge-tts --voice ${VOICE} --text "${seg.text.replace(/"/g, '\\"')}" --write-media "${outFile}"`,
      { stdio: "inherit" }
    );
    audioFiles.push({ ...seg, file: outFile });
  }

  console.log("✓ All 6 voice segments generated.");

  const inputArgs = audioFiles.map((a) => `-i "${a.file}"`).join(" ");
  const delayFilters = audioFiles
    .map((a, i) => {
      const ms = Math.round(a.startSec * 1000);
      return `[${i}:a]adelay=${ms}|${ms}[a${i}]`;
    })
    .join("; ");
  const mixInputs = audioFiles.map((_, i) => `[a${i}]`).join("");
  const filterComplex = `${delayFilters}; ${mixInputs}amix=inputs=${audioFiles.length}:dropout_transition=2:normalize=0[out]`;

  const finalWav = path.join(demoDir, "voiceover-full.wav");
  console.log("▶ Mixing voiceover track to:", finalWav);
  execSync(
    `ffmpeg -y ${inputArgs} -filter_complex "${filterComplex}" -map "[out]" -ac 2 -ar 44100 "${finalWav}"`,
    { stdio: "inherit" }
  );

  console.log("✨ Studio-grade voiceover track successfully compiled!");
}

main().catch((err) => {
  console.error("Voiceover generation failed:", err);
  process.exit(1);
});
