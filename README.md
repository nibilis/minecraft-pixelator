# ⛏ PixelCraft — Minecraft Blueprint Generator

Transform any image into a Minecraft block blueprint with real-time pixelation and block matching.

## Features

- 📦 **Drag & drop** image upload (PNG, JPG, GIF, WEBP)
- 🎛️ **Real-time pixelation** slider — from fine detail to chunky blocks
- 🟩 **90+ Minecraft blocks** in the color palette (wool, concrete, terracotta, ores, wood, and more)
- 📐 **Adjustable recipe grid** — 4×4 up to 32×32
- 🧱 **Materials list** — sorted by usage count with color swatches

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Install & Run

```bash
npm install
npm start
```

The app opens at [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
```

## How It Works

1. **Upload** an image via drag & drop or the file picker
2. **Adjust** the pixel size slider to control how blocky the image looks
3. **Set** the recipe grid size (how many blocks wide/tall your build will be)
4. **Click "Generate Recipe"** to map each pixel to the closest Minecraft block by RGB color distance
5. **View** the block grid and the full materials list

## Block Matching Algorithm

Each pixel region's average color is compared against every block in the palette using Euclidean distance in RGB color space:

```
distance = sqrt((r1-r2)² + (g1-g2)² + (b1-b2)²)
```

The block with the minimum distance is selected.

## Tech Stack

- **React 18** — UI and state management
- **HTML5 Canvas API** — pixelation via scale-down/scale-up trick
- **CSS3** — retro pixel aesthetic with scanline overlay

## Project Structure

```
src/
  App.js       # Main component — upload, canvas, controls, recipe display
  App.css      # Retro/pixel aesthetic styles
  blocks.js    # Minecraft block color palette + closestBlock() function
```
