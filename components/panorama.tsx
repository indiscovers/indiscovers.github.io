"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export function Panorama() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() =>
      drawLandscape(canvas, resolvedTheme === "dark"),
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [resolvedTheme]);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 -z-10 size-full [image-rendering:pixelated]"
    />
  );
}

function drawLandscape(canvas: HTMLCanvasElement, dark: boolean) {
  const pixel = Math.max(2, Math.min(4, canvas.clientWidth / 290));
  const sceneWidth = (canvas.width = Math.round(canvas.clientWidth / pixel));
  const sceneHeight = (canvas.height = Math.round(canvas.clientHeight / pixel));
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const rect = (
    x: number,
    y: number,
    width: number,
    height: number,
    color: string,
  ) => {
    ctx.fillStyle = color;
    ctx.fillRect(
      Math.round(x),
      Math.round(y),
      Math.round(width),
      Math.round(height),
    );
  };
  // Keep the forest stable when the same viewport is redrawn.
  let seed = 79;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const cloud = dark ? "#48667d" : "#fffdf4";
  for (const [x, y, size] of [
    [0.025, 0.13, 1],
    [0.86, 0.12, 0.75],
    [0.75, 0.54, 0.55],
    [0.19, 0.55, 0.5],
    [0.94, 0.44, 1],
  ]) {
    for (const [dx, dy, width] of [
      [0, 0, 29],
      [4, -2, 21],
      [7, -4, 11],
      [10, -6, 6],
      [20, -3, 3],
    ]) {
      rect(
        x * sceneWidth + dx * size,
        y * sceneHeight + dy * size,
        width * size,
        Math.ceil(2 * size),
        cloud,
      );
    }
  }
  if (dark)
    for (let i = 0; i < 80; i++)
      rect(random() * sceneWidth, random() * sceneHeight, 1, 1, "#f1efe888");
  const scale = Math.min(1, sceneWidth / 260);
  function pine(x: number, y: number, height: number, color: string) {
    rect(x, y - height, 1, height, color);
    for (let j = 1; j < height * 0.88; j++) {
      const spread = Math.floor(j * 0.16 + (j % 5) * 0.48);
      rect(x - spread, y - height + j, spread * 2 + 1, 1, color);
    }
  }
  for (let layer = 0; layer < 4; layer++) {
    const color = (
      dark
        ? ["#48667d", "#33556e", "#203b4d", "#081727"]
        : ["#91b8c8", "#60879e", "#33556e", "#203b4d"]
    )[layer];
    let noise = 0;
    for (let x = 0; x < sceneWidth; x++) {
      const edge = Math.abs((2 * x) / sceneWidth - 1);
      noise = noise * 0.94 + random() * 1.6 - 0.8;
      const ridge = 1 - Math.abs(((x / 39 + layer * 0.7) % 2) - 1);
      const height =
        (28 -
          layer * 6 +
          edge * (30 - layer * 5) +
          noise +
          ridge * (13 - layer * 3)) *
        scale;
      const y = sceneHeight - Math.round(height);
      rect(x, y, 1, sceneHeight - y, color);
      if (layer === 0 && ridge > 0.78)
        rect(
          x,
          y,
          1,
          1 + Math.floor((ridge - 0.78) * 17 * random()),
          dark ? "#60879e" : "#d5e6e6",
        );
      if (layer >= 2 && random() < 0.26)
        pine(
          x,
          y + 2,
          Math.round((5 + random() * (layer === 2 ? 11 : 23) * edge) * scale),
          color,
        );
    }
  }
  const ink = dark ? "#081727" : "#203b4d";
  const base = sceneHeight - Math.round(32 * scale);
  const left = Math.round(sceneWidth * 0.8);
  for (const [offset, height] of [
    [0, 16],
    [6, 22],
    [12, 13],
  ]) {
    const x = left + offset;
    rect(x, base - height, 6, height + 26, ink);
    for (let i = 0; i < 5; i++)
      rect(x - 1 + i, base - height - i, 8 - 2 * i, 1, ink);
    rect(x + 2, base - height + 3, 1, 3, "#edd9ac");
  }
  rect(left + 9, base - 34, 1, 10, ink);
  rect(left + 10, base - 34, 7, 3, "#bd7770");
  rect(left + 15, base - 33, 4, 3, "#bd7770");
}
