<p align="center">
  <img src="public/logo.svg" alt="mookoop logo" width="380" />
</p>

<p align="center">
  <strong>The open-source interactive canvas studio for App Store & Google Play visuals.</strong><br>
  Design, customize, and export pixel-perfect App Store screenshots and Google Play Feature Graphic banners.<br>
  👉 <strong><a href="https://mookoop.studio">https://mookoop.studio</a></strong> (Live Studio: <strong><a href="https://mookoop.studio/studio">mookoop.studio/studio</a></strong>)
</p>

<p align="center">
  <a href="LICENSE.md"><img src="https://img.shields.io/badge/License-PolyForm_Noncommercial-blue.svg" alt="License: PolyForm Noncommercial" /></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js 16" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-blue?logo=typescript" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwind-css" alt="Tailwind CSS" /></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome" /></a>
</p>

<p align="center">
  <img src="public/demo/feature-graphic-3d.gif" alt="mookoop feature graphic 3D studio preview" width="820" style="border-radius: 12px; box-shadow: 0 20px 50px rgba(0,0,0,0.3);" />
</p>

---

## ✨ Features

- 🌟 **Turnkey Templates Catalog** — 6 ready-to-use production designs: Fintech (*NovaPay*), Health (*PulseAI*), Delivery (*NomNom*), Social (*Sphere*), Fitness (*AuraFit*), and E-commerce (*LuxeShop*). Load any demo in 1 click via the toolbar's **Templates** catalog.
- 🎨 **Play Store Feature Graphic (1024×500) Suite** — Full creative freedom with interactive device drag-and-drop, custom device scaling (0.4× to 1.6×), 3D perspective tilt (−30° to +30°), and dynamic logo/tagline layouts.
- ✍️ **Universal Text Alignment** — Direct caption alignment controls (Left, Center, Right) across all standard phone, tablet, and desktop mockups as well as the Play Store banner, with full RTL/LTR compliance.
- ⚡ **Individual & Bulk Export** — Instant 1-click single mockup download (direct PNG button on each slide header) or full platform bundle export as a clean, deduplicated ZIP archive.
- 🖼️ **Connected Canvas Editor** — Screens sit on an interactive horizontal canvas. Move devices, captions, and overlays across screen boundaries with seamless split cropping in Connected mode.
- 🎭 **Style Lab & Scene Playground** — Instantly explore curated aesthetics (Editorial, Swiss Bold, Panorama, Dreamy, Minimal, etc.), or dial in continuous aurora gradients, spotlights, shadows, and device tilt.
- 📱 **Real Bezels & Multi-Platform** — Official Apple product bezels (iPhone 18 Pro Max, iPad Pro M5, Apple Watch Ultra 3, Apple TV 4K, MacBook Air M5, iPhone Duo outer/inner) alongside Android Phone & Tablet frames.
- 🔒 **Zero-Config Local Persistence** — Fully private, offline-first storage: atomic auto-save to `app-store-screenshots.json` (git-trackable) + instant localStorage cache. Zero external database required.

## 🚀 Quick Start

Requires **Node.js 20.9+** (or Bun / pnpm / yarn).

```bash
# Clone the repository
git clone https://github.com/Monde123/mookoop.git
cd mookoop

# Install dependencies
npm install    # or bun install / pnpm install

# Start the local development server
npm run dev    # open http://localhost:3000
```

---

## 💡 How It Works

### 1. Demos & Presets
Click **Templates** in the top toolbar to browse the pre-configured packs. Selecting a demo instantly loads crafted color palettes, typography, real captions, and curated layout compositions for the active device.

### 2. Customizing Mockups & Text Alignment
- **Select any screen**: Click on a slide or choose it in the bottom dock.
- **Edit Typography**: In the **Typography & Alignment** section of the Inspector, type your headline, adjust font weight and size, and set your alignment to **Left**, **Center**, or **Right**.
- **Select Active Elements**: Clicking directly on a caption on the canvas activates the alignment toggles right inside the Active Element panel.

### 3. Feature Graphic Suite (1024×500)
Switch to the **Android → Feature Graphic (1024×500)** target:
- **Interactive Drag & Drop**: Drag the mockups directly on the canvas to place them anywhere you want.
- **Scale Control**: Use the **Device scale** slider (50% to 150%) to shrink or enlarge the devices.
- **Tilt 3D**: Adjust the 3D perspective angle (−18° to +18°) in the inspector.
- **Reset**: Instantly revert to default centered layout with the reset button.

### 4. Exporting Your Work
- **Single Mockup**: Click the **📥 PNG** icon directly on any slide header to download only that screen in ultra-high resolution.
- **Bundle ZIP**: Select your target resolution in the toolbar and click **Export bundle**. The exporter compiles pixel-perfect, opaque 24-bit RGB PNGs (strictly required by Google Play & App Store Connect) with zero duplicates.

---

## 📁 Project Structure

```
mookoop/
├── public/
│   ├── demo/               # High-definition demo videos and animated preview GIFs
│   ├── frames/             # Apple & Android hardware bezels
│   ├── icon.svg            # Official app icon
│   ├── logo.svg            # Vector mookoop brand logo
│   └── screenshots/        # Static device screenshots
├── src/
│   ├── app/                # Next.js App Router (pages & API endpoints)
│   ├── components/
│   │   ├── brand/          # MookoopLogo & identity components
│   │   └── editor/         # Canvas, inspector, toolbar, dialogs & frames
│   └── lib/                # Demos, layouts, export engines, types & themes
├── CONTRIBUTING.md         # Open-source contributing guidelines
├── LICENSE.md              # PolyForm Noncommercial 1.0.0 Legal terms
└── package.json
```

---

## 🛠️ Verification & Tests

To run the automated verification suite:

```bash
# Typecheck
npm run typecheck

# Production build
npm run build

# End-to-end tests (requires Chrome)
npm run test:e2e

# Generate motion demo video and GIFs
npm run motion:demo
```

---

## 🤝 Contributing

Contributions, bug reports, and feature requests are welcome!  
Please read our [Contributing Guide](CONTRIBUTING.md) to get started with our Conventional Commits workflow and code style.

---

## 📜 License

This project is licensed under the **PolyForm Noncommercial License 1.0.0** with full commercial output rights for all generated mockups and assets.  
- **Creative Outputs (Mockups, Banners, Screenshots)**: 100% free and unrestricted for commercial and personal usage.
- **Code & Service**: Commercial duplication, SaaS hosting, or commercial redistribution requires prior written authorization from the authors.  
See [LICENSE.md](LICENSE.md) for full terms.
