"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export type SnowIntensity = "light" | "medium" | "heavy";

type SpriteKind = "dot" | "crystal0" | "crystal1";

interface Flake {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftAmp: number;
  driftSpeed: number;
  phase: number;
  alpha: number;
  sprite: SpriteKind;
  rot: number;
  rotSpeed: number;
}

interface SpriteBank {
  dot: HTMLCanvasElement;
  crystal0: HTMLCanvasElement;
  crystal1: HTMLCanvasElement;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex.slice(1) : "ffffff";
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function makeCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  return [c, ctx];
}

function makeDotSprite(
  rgb: { r: number; g: number; b: number },
  needsFrostHalo: boolean
): HTMLCanvasElement {
  const size = 48;
  const half = size / 2;
  const r = 13;
  const [c, ctx] = makeCanvas(size);

  // Tight crisp frosted rim shadow for white/light snow over #ffffff paper
  // (scales down to ~0.7px rim on screen — never a muddy fog puff)
  if (needsFrostHalo) {
    ctx.save();
    ctx.shadowColor = "rgba(51, 65, 85, 0.42)";
    ctx.shadowBlur = 5;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 1;
    ctx.fillStyle = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
    ctx.beginPath();
    ctx.arc(half, half, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Solid crisp core with very tight anti-aliased edge
  const grad = ctx.createRadialGradient(half, half, r * 0.72, half, half, r + 1.2);
  grad.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 1)`);
  grad.addColorStop(0.75, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.96)`);
  grad.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(half, half, r + 1.2, 0, Math.PI * 2);
  ctx.fill();

  return c;
}

function drawPlumpCrystalGeometry(
  ctx: CanvasRenderingContext2D,
  r: number,
  variant: 0 | 1
) {
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Solid crisp central hub
  if (variant === 0) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const px = Math.cos(a) * (r * 0.24);
      const py = Math.sin(a) * (r * 0.24);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.lineWidth = 4.8;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const px = Math.cos(a) * (r * 0.34);
      const py = Math.sin(a) * (r * 0.34);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, r * 0.14, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);

    // Thick, plump main arm
    ctx.lineWidth = variant === 0 ? 6.6 : 6.0;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r * (variant === 0 ? 0.98 : 0.92));
    ctx.stroke();

    if (variant === 0) {
      // Classic bold rounded snowflake icon (matches crisp reference silhouette)
      ctx.lineWidth = 5.4;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.44);
      ctx.lineTo(-r * 0.28, -r * 0.63);
      ctx.moveTo(0, -r * 0.44);
      ctx.lineTo(r * 0.28, -r * 0.63);
      ctx.stroke();

      ctx.lineWidth = 4.8;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.7);
      ctx.lineTo(-r * 0.2, -r * 0.86);
      ctx.moveTo(0, -r * 0.7);
      ctx.lineTo(r * 0.2, -r * 0.86);
      ctx.stroke();
    } else {
      // Chunky chevron star with rounded ball tips
      ctx.lineWidth = 5.0;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.56);
      ctx.lineTo(-r * 0.28, -r * 0.74);
      ctx.moveTo(0, -r * 0.56);
      ctx.lineTo(r * 0.28, -r * 0.74);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, -r * 0.96, 4.4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}

function makeCrystalSprite(
  rgb: { r: number; g: number; b: number },
  needsFrostHalo: boolean,
  variant: 0 | 1
): HTMLCanvasElement {
  const size = 128;
  const half = size / 2;
  const r = 42;
  const [c, ctx] = makeCanvas(size);
  const solid = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;

  ctx.save();
  ctx.translate(half, half);

  // Tight crisp frosted rim shadow baked once so white snowflakes pop sharply
  // on #ffffff paper while staying bright pure white on crimson and photos
  if (needsFrostHalo) {
    ctx.save();
    ctx.strokeStyle = solid;
    ctx.fillStyle = solid;
    ctx.shadowColor = "rgba(51, 65, 85, 0.42)";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 1.2;
    drawPlumpCrystalGeometry(ctx, r, variant);
    ctx.restore();
  }

  // Crisp bright solid snowflake body
  ctx.strokeStyle = solid;
  ctx.fillStyle = solid;
  drawPlumpCrystalGeometry(ctx, r, variant);

  ctx.restore();
  return c;
}

function buildSpriteBank(color: string): SpriteBank {
  const rgb = hexToRgb(color);
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  const needsFrostHalo = luminance > 0.72;
  return {
    dot: makeDotSprite(rgb, needsFrostHalo),
    crystal0: makeCrystalSprite(rgb, needsFrostHalo, 0),
    crystal1: makeCrystalSprite(rgb, needsFrostHalo, 1),
  };
}

function flakeCount(intensity: SnowIntensity, width: number): number {
  const base = intensity === "heavy" ? 105 : intensity === "medium" ? 68 : 42;
  return width < 640 ? Math.round(base * 0.65) : base;
}

function makeFlake(width: number, height: number, randomY: boolean): Flake {
  const isCrystal = Math.random() < 0.32;

  if (isCrystal) {
    const sprite: SpriteKind = Math.random() < 0.6 ? "crystal0" : "crystal1";
    const size = 13 + Math.random() * 8;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -26 - Math.random() * 44,
      size,
      speedY: 0.42 + ((size - 13) / 8) * 0.45,
      driftAmp: 12 + Math.random() * 18,
      driftSpeed: 0.004 + Math.random() * 0.005,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.86 + Math.random() * 0.14,
      sprite,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.012,
    };
  }

  // Crisp small dots scaled properly (accounting for 48px sprite padding around 13px dot)
  const visibleDiameter = 3 + Math.random() * 4.2;
  const size = visibleDiameter * (48 / 26); // matches exact visible dot size
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -14 - Math.random() * 40,
    size,
    speedY: 0.35 + ((visibleDiameter - 3) / 4.2) * 0.65,
    driftAmp: 8 + Math.random() * 14,
    driftSpeed: 0.0035 + Math.random() * 0.0045,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.72 + Math.random() * 0.26,
    sprite: "dot",
    rot: 0,
    rotSpeed: 0,
  };
}

export function SnowEffect({
  enabled,
  intensity = "light",
  color = "#ffffff",
}: {
  enabled: boolean;
  intensity?: SnowIntensity;
  color?: string;
}) {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isAdmin = pathname?.startsWith("/admin");

  useEffect(() => {
    if (!enabled || isAdmin) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sprites = buildSpriteBank(color);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes: Flake[] = [];
    let rafId = 0;
    let tick = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = flakeCount(intensity, width);
      if (flakes.length === 0) {
        flakes = Array.from({ length: target }, () =>
          makeFlake(width, height, true)
        );
      } else if (flakes.length > target) {
        flakes.length = target;
      } else {
        while (flakes.length < target) {
          flakes.push(makeFlake(width, height, true));
        }
      }
    };

    const draw = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const wind = Math.sin(tick * 0.0022) * 0.16;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += wind;
        f.rot += f.rotSpeed;

        if (f.x < -36) f.x = width + 32;
        else if (f.x > width + 36) f.x = -32;

        if (f.y > height + 36) {
          flakes[i] = makeFlake(width, height, false);
          continue;
        }

        const swayX = f.x + Math.sin(tick * f.driftSpeed + f.phase) * f.driftAmp;
        const img = sprites[f.sprite];
        const half = f.size / 2;

        ctx.globalAlpha = f.alpha;
        if (f.rotSpeed !== 0) {
          ctx.save();
          ctx.translate(swayX, f.y);
          ctx.rotate(f.rot);
          ctx.drawImage(img, -half, -half, f.size, f.size);
          ctx.restore();
        } else {
          ctx.drawImage(img, swayX - half, f.y - half, f.size, f.size);
        }
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled, intensity, color, isAdmin]);

  if (!enabled || isAdmin) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
