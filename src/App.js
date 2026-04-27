import React, { useState, useRef, useEffect, useCallback } from "react";
import { MINECRAFT_BLOCKS, closestBlock } from "./blocks";
import "./App.css";

const GRID_SIZE = 16; // Minecraft recipe grid max

function pixelateCanvas(srcCanvas, destCanvas, blockSize) {
  const ctx = destCanvas.getContext("2d");
  const w = destCanvas.width;
  const h = destCanvas.height;

  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, w, h);

  // Draw scaled-down version onto a temp canvas
  const tmp = document.createElement("canvas");
  const cols = Math.max(1, Math.floor(w / blockSize));
  const rows = Math.max(1, Math.floor(h / blockSize));
  tmp.width = cols;
  tmp.height = rows;
  const tmpCtx = tmp.getContext("2d");
  tmpCtx.imageSmoothingEnabled = false;
  tmpCtx.drawImage(srcCanvas, 0, 0, cols, rows);

  // Scale back up
  ctx.drawImage(tmp, 0, 0, cols, rows, 0, 0, w, h);
  return { cols, rows };
}

function getPixelColors(srcCanvas, blockSize) {
  const w = srcCanvas.width;
  const h = srcCanvas.height;
  const cols = Math.max(1, Math.floor(w / blockSize));
  const rows = Math.max(1, Math.floor(h / blockSize));

  const tmp = document.createElement("canvas");
  tmp.width = cols;
  tmp.height = rows;
  const tmpCtx = tmp.getContext("2d");
  tmpCtx.imageSmoothingEnabled = true;
  tmpCtx.drawImage(srcCanvas, 0, 0, cols, rows);
  const imageData = tmpCtx.getImageData(0, 0, cols, rows);

  const grid = [];
  for (let y = 0; y < rows; y++) {
    const row = [];
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      const r = imageData.data[i];
      const g = imageData.data[i + 1];
      const b = imageData.data[i + 2];
      row.push(closestBlock(r, g, b));
    }
    grid.push(row);
  }
  return grid;
}

function sampleRecipeGrid(blockGrid, gridSize) {
  const rows = blockGrid.length;
  const cols = blockGrid[0]?.length || 0;
  if (rows === 0 || cols === 0) return [];

  const result = [];
  for (let gy = 0; gy < gridSize; gy++) {
    const row = [];
    for (let gx = 0; gx < gridSize; gx++) {
      const srcX = Math.floor((gx / gridSize) * cols);
      const srcY = Math.floor((gy / gridSize) * rows);
      row.push(blockGrid[srcY][srcX]);
    }
    result.push(row);
  }
  return result;
}

export default function App() {
  const [image, setImage] = useState(null);
  const [blockSize, setBlockSize] = useState(10);
  const [recipeGrid, setRecipeGrid] = useState(null);
  const [showRecipe, setShowRecipe] = useState(false);
  const [recipeSize, setRecipeSize] = useState(16);
  const [isDragging, setIsDragging] = useState(false);

  const srcCanvasRef = useRef(null);
  const destCanvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const applyPixelation = useCallback(() => {
    if (!srcCanvasRef.current || !destCanvasRef.current || !image) return;
    pixelateCanvas(srcCanvasRef.current, destCanvasRef.current, blockSize);
  }, [blockSize, image]);

  useEffect(() => {
    applyPixelation();
  }, [applyPixelation]);

  const loadImage = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const maxW = 600;
      const maxH = 450;
      let w = img.width;
      let h = img.height;
      if (w > maxW) { h = Math.round(h * (maxW / w)); w = maxW; }
      if (h > maxH) { w = Math.round(w * (maxH / h)); h = maxH; }

      const src = srcCanvasRef.current;
      src.width = w;
      src.height = h;
      const dest = destCanvasRef.current;
      dest.width = w;
      dest.height = h;

      const ctx = src.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      setImage(img);
      setShowRecipe(false);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const handleFile = (e) => loadImage(e.target.files[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    loadImage(e.dataTransfer.files[0]);
  };

  const generateRecipe = () => {
    if (!srcCanvasRef.current || !image) return;
    const blockGrid = getPixelColors(srcCanvasRef.current, blockSize);
    const grid = sampleRecipeGrid(blockGrid, recipeSize);
    setRecipeGrid(grid);
    setShowRecipe(true);
  };

  const blockCounts = recipeGrid
    ? recipeGrid.flat().reduce((acc, block) => {
        acc[block.id] = acc[block.id] || { block, count: 0 };
        acc[block.id].count++;
        return acc;
      }, {})
    : {};

  const sortedBlocks = Object.values(blockCounts).sort((a, b) => b.count - a.count);

  return (
    <div className="app">
      <div className="scanline-overlay" />

      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-pixel">⛏</span>
            <h1>PIXEL<span className="accent">CRAFT</span></h1>
          </div>
          <p className="tagline">Transform images into Minecraft block blueprints</p>
        </div>
      </header>

      <main className="main">
        <div className="workspace">
          {/* Upload Zone */}
          <section className="panel upload-panel">
            <h2 className="panel-title">01 / UPLOAD IMAGE</h2>
            <div
              className={`drop-zone ${isDragging ? "dragging" : ""} ${image ? "has-image" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              {!image && (
                <div className="drop-prompt">
                  <div className="drop-icon">📦</div>
                  <p>Drop image here or click to browse</p>
                  <span>PNG, JPG, GIF, WEBP</span>
                </div>
              )}
              <canvas ref={srcCanvasRef} style={{ display: "none" }} />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFile}
                style={{ display: "none" }}
              />
            </div>
          </section>

          {/* Canvas Preview */}
          <section className="panel preview-panel">
            <h2 className="panel-title">02 / PREVIEW</h2>
            <div className="canvas-wrapper">
              <canvas
                ref={destCanvasRef}
                className={`preview-canvas ${!image ? "empty" : ""}`}
              />
              {!image && (
                <div className="canvas-placeholder">
                  <span>No image loaded</span>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Controls */}
        <section className="panel controls-panel">
          <h2 className="panel-title">03 / CONTROLS</h2>
          <div className="controls-row">
            <div className="control-group">
              <label className="control-label">
                PIXEL SIZE
                <span className="control-value">{blockSize}px</span>
              </label>
              <div className="slider-track">
                <input
                  type="range"
                  min="2"
                  max="60"
                  value={blockSize}
                  onChange={(e) => setBlockSize(Number(e.target.value))}
                  className="slider"
                />
                <div className="slider-ticks">
                  <span>Fine</span>
                  <span>Medium</span>
                  <span>Chunky</span>
                </div>
              </div>
            </div>

            <div className="control-group">
              <label className="control-label">
                RECIPE GRID
                <span className="control-value">{recipeSize}×{recipeSize}</span>
              </label>
              <div className="slider-track">
                <input
                  type="range"
                  min="4"
                  max="32"
                  step="2"
                  value={recipeSize}
                  onChange={(e) => setRecipeSize(Number(e.target.value))}
                  className="slider"
                />
                <div className="slider-ticks">
                  <span>4</span>
                  <span>16</span>
                  <span>32</span>
                </div>
              </div>
            </div>

            <button
              className={`gen-btn ${!image ? "disabled" : ""}`}
              onClick={generateRecipe}
              disabled={!image}
            >
              <span>⚒</span>
              GENERATE RECIPE
            </button>
          </div>
        </section>

        {/* Recipe */}
        {showRecipe && recipeGrid && (
          <section className="panel recipe-panel">
            <h2 className="panel-title">04 / MINECRAFT RECIPE</h2>
            <div className="recipe-layout">
              <div className="recipe-grid-wrapper">
                <div
                  className="recipe-grid"
                  style={{
                    gridTemplateColumns: `repeat(${recipeSize}, 1fr)`,
                    gridTemplateRows: `repeat(${recipeSize}, 1fr)`,
                  }}
                >
                  {recipeGrid.flat().map((block, i) => (
                    <div
                      key={i}
                      className="recipe-cell"
                      title={block.name}
                      style={{
                        backgroundColor: `rgb(${block.r},${block.g},${block.b})`,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="materials-list">
                <h3 className="materials-title">MATERIALS NEEDED</h3>
                <div className="materials-scroll">
                  {sortedBlocks.map(({ block, count }) => (
                    <div key={block.id} className="material-item">
                      <div
                        className="material-swatch"
                        style={{ backgroundColor: `rgb(${block.r},${block.g},${block.b})` }}
                      />
                      <span className="material-name">{block.name}</span>
                      <span className="material-count">×{count}</span>
                    </div>
                  ))}
                </div>
                <div className="materials-total">
                  TOTAL: {recipeSize * recipeSize} BLOCKS
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <span>PIXELCRAFT — Minecraft Blueprint Generator</span>
      </footer>
    </div>
  );
}
