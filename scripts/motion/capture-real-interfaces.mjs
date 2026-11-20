import { chromium } from "playwright";
import { spawn, execSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..", "..");
const rawDir = path.join(rootDir, "public", "demo", "raw");
const motionRawDir = path.join(__dirname, "raw");

if (!existsSync(rawDir)) mkdirSync(rawDir, { recursive: true });
if (!existsSync(motionRawDir)) mkdirSync(motionRawDir, { recursive: true });

async function saveScreen(page, filename) {
  const p1 = path.join(rawDir, filename);
  const p2 = path.join(motionRawDir, filename);
  await page.screenshot({ path: p1 });
  writeFileSync(p2, readFileSync(p1));
  console.log(`✓ Saved ${filename} to public/demo/raw and scripts/motion/raw`);
}

const PORT = 4399;
const BASE_URL = `http://localhost:${PORT}`;

function configureInitialProject() {
  const projectFile = path.join(rootDir, "app-store-screenshots.json");
  if (existsSync(projectFile)) {
    try {
      const data = JSON.parse(readFileSync(projectFile, "utf-8"));
      data.device = "iphone";
      data.locale = "en";
      data.locales = ["en", "fr"];
      writeFileSync(projectFile, JSON.stringify(data, null, 2), "utf-8");
      console.log("✓ Configured app-store-screenshots.json with device: 'iphone' and locale: 'en'");
    } catch (e) {
      console.warn("Could not update app-store-screenshots.json:", e.message);
    }
  }
}

async function waitUrl(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok || res.status === 200 || res.status === 304) return true;
    } catch {
      // wait
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Timeout waiting for ${url}`);
}

async function main() {
  configureInitialProject();

  console.log("▶ Starting Next.js production server on port", PORT);
  const nextBin = path.join(rootDir, "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT)], {
    cwd: rootDir,
    stdio: "pipe",
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  });

  server.stdout.on("data", (d) => process.stdout.write(`[next] ${d}`));
  server.stderr.on("data", (d) => process.stderr.write(`[next err] ${d}`));

  let browser;
  try {
    await waitUrl(`${BASE_URL}/`);
    console.log("✓ Next.js server is ready at", BASE_URL);

    console.log("▶ Launching Playwright Chrome (2x retina: 2880x1800)...");
    browser = await chromium.launch({
      channel: "chrome",
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
    });

    const page = await context.newPage();

    // 1. Landing Page in English
    console.log("📸 1. Navigating to Landing Page (/) in English...");
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(1000);

    const enButton = page.locator('button:has-text("EN")').first();
    if (await enButton.isVisible()) {
      await enButton.click();
      await page.waitForTimeout(600);
    }

    console.log("📸 Saving real-01-landing-hero.png...");
    await saveScreen(page, "real-01-landing-hero.png");

    // 2. Studio - Full iPhone Connected Canvas with NovaPay
    console.log("📸 2. Navigating to Studio (/studio)...");
    await page.goto(`${BASE_URL}/studio`, { waitUntil: "networkidle" });
    await page.waitForTimeout(1500);

    const studioEnBtn = page.locator('button:has-text("EN")').first();
    if (await studioEnBtn.isVisible()) {
      await studioEnBtn.click();
      await page.waitForTimeout(400);
    }

    const appleTab = page.locator('button[role="tab"]:has-text("iOS"), button[role="tab"]:has-text("Apple")').first();
    if (await appleTab.isVisible()) {
      await appleTab.click();
      await page.waitForTimeout(400);
    }

    console.log("📸 Saving real-02-studio-iphone-novapay.png...");
    await saveScreen(page, "real-02-studio-iphone-novapay.png");

    // 3. Open Templates Dialog
    console.log("📸 3. Opening Templates Catalog...");
    const templatesBtn = page.locator('button:has-text("Templates"), button:has-text("Modèles")').first();
    await templatesBtn.click();
    await page.waitForTimeout(800);

    console.log("📸 Saving real-03-studio-templates-modal.png...");
    await saveScreen(page, "real-03-studio-templates-modal.png");

    // 4. Click Apply on PulseAI (AI & SaaS theme)
    console.log("📸 4. Selecting and loading PulseAI template...");
    const applyPulseBtn = page.locator('div.group:has(h3:has-text("PulseAI"))').locator('button:has-text("Apply"), button:has-text("Appliquer")').first();
    if (await applyPulseBtn.isVisible()) {
      await applyPulseBtn.click();
      await page.waitForTimeout(1500);
    } else {
      await page.keyboard.press("Escape");
    }

    console.log("📸 Saving real-04-studio-pulseai-deck.png...");
    await saveScreen(page, "real-04-studio-pulseai-deck.png");

    // 5. Switch to Google Play Feature Graphic (1024x500)
    console.log("📸 5. Switching to Google Play Feature Graphic...");
    const androidTab = page.locator('button[role="tab"]:has-text("Android")').first();
    if (await androidTab.isVisible()) {
      await androidTab.click();
      await page.waitForTimeout(500);
    }

    const deviceTrigger = page.locator('button[aria-label="Device"]').first();
    if (await deviceTrigger.isVisible()) {
      await deviceTrigger.click();
      await page.waitForTimeout(400);
      const fgItem = page.locator('[role="option"]:has-text("Feature Graphic")').first();
      if (await fgItem.isVisible()) {
        await fgItem.click();
        await page.waitForTimeout(1000);
      } else {
        await page.keyboard.press("Escape");
      }
    }

    console.log("📸 Saving real-05-studio-feature-graphic-3d.png...");
    await saveScreen(page, "real-05-studio-feature-graphic-3d.png");

    // 6. Focus Inspector Text Alignment
    console.log("📸 6. Focusing Inspector Alignment Controls...");
    const centerAlign = page.locator('button[aria-label="Center"], button[title="Center"]').first();
    if (await centerAlign.isVisible()) {
      await centerAlign.click();
      await page.waitForTimeout(400);
    }
    const headlineInput = page.locator('textarea, input[placeholder*="headline" i]').first();
    if (await headlineInput.isVisible()) {
      await headlineInput.click();
      await page.waitForTimeout(400);
    }

    console.log("📸 Saving real-06-studio-inspector-alignment.png...");
    await saveScreen(page, "real-06-studio-inspector-alignment.png");

    await browser.close();
    console.log("✨ All 6 authentic interfaces captured in:", rawDir);
  } finally {
    console.log("▶ Stopping Next.js server...");
    try {
      if (process.platform === "win32") {
        execSync(`taskkill /pid ${server.pid} /T /F`, { stdio: "ignore" });
      } else {
        server.kill("SIGTERM");
      }
    } catch {
      server.kill();
    }
    process.exit(0);
  }
}

main().catch((err) => {
  console.error("Real capture failed:", err);
  process.exit(1);
});
