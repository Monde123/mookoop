import { chromium } from "playwright";
import { execSync } from "node:child_process";
import { mkdirSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..", "..");
const demoDir = path.join(rootDir, "public", "demo");
const framesDir = path.join(demoDir, "frames");

if (!existsSync(demoDir)) mkdirSync(demoDir, { recursive: true });
if (existsSync(framesDir)) rmSync(framesDir, { recursive: true, force: true });
mkdirSync(framesDir, { recursive: true });

const TOTAL_FRAMES = 850; // 28.3s at 30fps
const FPS = 30;

async function main() {
  console.log("▶ Launching Chrome to render deterministic motion frames...");
  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
    args: ["--no-sandbox", "--disable-gpu-rasterization"],
  });

  const page = await browser.newPage({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
  });

  const playerUrl = `file://${path.join(__dirname, "player.html").replace(/\\/g, "/")}`;
  await page.goto(playerUrl, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);

  // Disable requestAnimationFrame auto-loop in player
  await page.evaluate(() => {
    window.renderFrame(0);
  });

  console.log(`▶ Rendering ${TOTAL_FRAMES} frames at 1080p...`);
  const startTime = Date.now();

  for (let f = 0; f < TOTAL_FRAMES; f++) {
    await page.evaluate((frameIdx) => {
      window.renderFrame(frameIdx);
    }, f);

    const frameName = String(f).padStart(5, "0") + ".png";
    await page.screenshot({
      path: path.join(framesDir, frameName),
      type: "png",
    });

    if (f % 50 === 0 || f === TOTAL_FRAMES - 1) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      const pct = Math.round(((f + 1) / TOTAL_FRAMES) * 100);
      console.log(`  Frame ${f + 1}/${TOTAL_FRAMES} (${pct}%) — ${elapsed}s elapsed`);
    }
  }

  await browser.close();
  console.log("✓ Frame rendering completed.");

  // Encode Full MP4 (1080p 30fps, H.264, yuv420p) with studio voiceover narration
  const mp4Out = path.join(demoDir, "mookoop-product-demo.mp4");
  const audioTrack = path.join(demoDir, "voiceover-full.wav");
  const audioArgs = existsSync(audioTrack)
    ? `-i "${audioTrack}" -c:a aac -b:a 192k -shortest`
    : "";
  console.log("▶ Encoding MP4 with synchronized voiceover:", mp4Out);
  execSync(
    `ffmpeg -y -framerate ${FPS} -i "${path.join(framesDir, "%05d.png")}" ${audioArgs} -c:v libx264 -pix_fmt yuv420p -crf 20 -preset fast "${mp4Out}"`,
    { stdio: "inherit" }
  );

  // Encode GIF 1: Connected Multi-Screen Deck (frames 140 to 300)
  const gifCanvasOut = path.join(demoDir, "connected-canvas.gif");
  console.log("▶ Encoding GIF 1 (Connected Canvas):", gifCanvasOut);
  execSync(
    `ffmpeg -y -framerate ${FPS} -start_number 140 -i "${path.join(framesDir, "%05d.png")}" -frames:v 160 -vf "fps=20,scale=800:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=128[p];[s1][p]paletteuse=dither=bayer" "${gifCanvasOut}"`,
    { stdio: "inherit" }
  );

  // Encode GIF 2: Turnkey Presets Showcase (frames 300 to 460)
  const gifPresetsOut = path.join(demoDir, "turnkey-presets.gif");
  console.log("▶ Encoding GIF 2 (Turnkey Presets):", gifPresetsOut);
  execSync(
    `ffmpeg -y -framerate ${FPS} -start_number 300 -i "${path.join(framesDir, "%05d.png")}" -frames:v 160 -vf "fps=20,scale=800:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=128[p];[s1][p]paletteuse=dither=bayer" "${gifPresetsOut}"`,
    { stdio: "inherit" }
  );

  // Encode GIF 3: Feature Graphic 3D Perspective Tilt (frames 460 to 620)
  const gif3dOut = path.join(demoDir, "feature-graphic-3d.gif");
  console.log("▶ Encoding GIF 3 (Feature Graphic 3D):", gif3dOut);
  execSync(
    `ffmpeg -y -framerate ${FPS} -start_number 460 -i "${path.join(framesDir, "%05d.png")}" -frames:v 160 -vf "fps=20,scale=800:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=128[p];[s1][p]paletteuse=dither=bayer" "${gif3dOut}"`,
    { stdio: "inherit" }
  );

  // Clean up intermediate PNG frames to keep repo lightweight
  console.log("▶ Cleaning up intermediate frames directory...");
  rmSync(framesDir, { recursive: true, force: true });

  console.log("✨ Motion Demo Suite successfully generated!");
  console.log("  - MP4:", mp4Out);
  console.log("  - GIF Connected Canvas:", gifCanvasOut);
  console.log("  - GIF Turnkey Presets:", gifPresetsOut);
  console.log("  - GIF 3D Feature Graphic:", gif3dOut);
}

main().catch((err) => {
  console.error("Render failed:", err);
  process.exit(1);
});
