"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export type SnowIntensity = "light" | "medium" | "heavy";

type DepthLayer = 0 | 1 | 2; // 0 = far dust, 1 = mid soft flakes, 2 = near blurred bokeh/crystals
type SpriteKind =
  | "dust"
  | "bokeh"
  | "bokehBlur"
  | "crystal0"
  | "crystal1"
  | "crystal2"
  | "crystalNear";

interface Flake {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftAmp: number;
  driftSpeed: number;
  phase: number;
  alpha: number;
  layer: DepthLayer;
  sprite: SpriteKind;
  rot: number;
  rotSpeed: number;
}

interface SpriteBank {
  dust: HTMLCanvasElement;
  bokeh: HTMLCanvasElement;
  bokehBlur: HTMLCanvasElement;
  crystal0: HTMLCanvasElement;
  crystal1: HTMLCanvasElement;
  crystal2: HTMLCanvasElement;
  crystalNear: HTMLCanvasElement;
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

function applyBakedBlur(
  source: HTMLCanvasElement,
  blurPx: number
): HTMLCanvasElement {
  if (blurPx <= 0) return source;
  const [out, outCtx] = makeCanvas(source.width);
  if ("filter" in outCtx) {
    outCtx.filter = `blur(${blurPx}px)`;
  }
  outCtx.drawImage(source, 0, 0);
  if ("filter" in outCtx) {
    outCtx.filter = "none";
  }
  return out;
}

function makeBokehSprite(
  rgb: { r: number; g: number; b: number },
  needsFrostHalo: boolean,
  size: number,
  blurPx: number,
  softness: number
): HTMLCanvasElement {
  const half = size / 2;
  const [c, ctx] = makeCanvas(size);

  // Subtle cool frost halo baked once so white/ice snow reads cleanly on #ffffff pages
  // while glowing pure bright white over crimson bands and dark photos.
  if (needsFrostHalo) {
    const halo = ctx.createRadialGradient(
      half,
      half,
      half * 0.08,
      half,
      half,
      half * 0.86
    );
    halo.addColorStop(0, "rgba(100, 116, 139, 0.22)");
    halo.addColorStop(0.55, "rgba(148, 163, 184, 0.12)");
    halo.addColorStop(1, "rgba(148, 163, 184, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(half, half, half * 0.86, 0, Math.PI * 2);
    ctx.fill();
  }

  // Smooth multi-stop feathered radial core (zero hard circle edges)
  const radius = half * (0.62 - softness * 0.08);
  const core = ctx.createRadialGradient(half, half, 0, half, half, radius);
  core.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.98)`);
  core.addColorStop(0.26, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${0.86 - softness * 0.14})`);
  core.addColorStop(0.55, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${0.42 - softness * 0.1})`);
  core.addColorStop(0.82, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.1)`);
  core.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(half, half, radius, 0, Math.PI * 2);
  ctx.fill();

  return applyBakedBlur(c, blurPx);
}

function makeDustSprite(
  rgb: { r: number; g: number; b: number },
  needsFrostHalo: boolean
): HTMLCanvasElement {
  const size = 48;
  const half = size / 2;
  const [c, ctx] = makeCanvas(size);

  if (needsFrostHalo) {
    const halo = ctx.createRadialGradient(half, half, 1.5, half, half, half * 0.78);
    halo.addColorStop(0, "rgba(100, 116, 139, 0.24)");
    halo.addColorStop(0.58, "rgba(148, 163, 184, 0.1)");
    halo.addColorStop(1, "rgba(148, 163, 184, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(half, half, half * 0.78, 0, Math.PI * 2);
    ctx.fill();
  }

  const grad = ctx.createRadialGradient(half, half, 0, half, half, half * 0.54);
  grad.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.94)`);
  grad.addColorStop(0.45, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.68)`);
  grad.addColorStop(0.82, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.16)`);
  grad.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(half, half, half * 0.54, 0, Math.PI * 2);
  ctx.fill();

  return applyBakedBlur(c, 0.9);
}

function drawCrystalGeometry(
  ctx: CanvasRenderingContext2D,
  r: number,
  variant: 0 | 1 | 2
) {
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (variant === 1 || variant === 2) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const hr = variant === 1 ? r * 0.28 : r * 0.2;
      const px = Math.cos(a) * hr;
      const py = Math.sin(a) * hr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.lineWidth = variant === 1 ? 2.5 : 1.9;
    ctx.stroke();
    if (variant === 1) {
      ctx.save();
      ctx.globalAlpha *= 0.42;
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);

    ctx.lineWidth = variant === 0 ? 3.2 : variant === 1 ? 2.8 : 2.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    ctx.stroke();

    if (variant === 0) {
      const pairs = [
        { y: 0.34, len: 0.26, lw: 2.3 },
        { y: 0.58, len: 0.32, lw: 2.1 },
        { y: 0.8, len: 0.19, lw: 1.8 },
      ];
      for (const p of pairs) {
        ctx.lineWidth = p.lw;
        ctx.beginPath();
        ctx.moveTo(0, -r * p.y);
        ctx.lineTo(-r * p.len * 0.86, -r * (p.y + p.len * 0.52));
        ctx.moveTo(0, -r * p.y);
        ctx.lineTo(r * p.len * 0.86, -r * (p.y + p.len * 0.52));
        ctx.stroke();
      }
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-r * 0.16, -r * 0.67);
      ctx.lineTo(-r * 0.16, -r * 0.78);
      ctx.moveTo(r * 0.16, -r * 0.67);
      ctx.lineTo(r * 0.16, -r * 0.78);
      ctx.stroke();
    } else if (variant === 1) {
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.45);
      ctx.lineTo(-r * 0.24, -r * 0.62);
      ctx.moveTo(0, -r * 0.45);
      ctx.lineTo(r * 0.24, -r * 0.62);
      ctx.moveTo(0, -r * 0.68);
      ctx.lineTo(-r * 0.18, -r * 0.82);
      ctx.moveTo(0, -r * 0.68);
      ctx.lineTo(r * 0.18, -r * 0.82);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, -r * 0.98, 2.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.42);
      ctx.lineTo(-r * 0.28, -r * 0.62);
      ctx.moveTo(0, -r * 0.42);
      ctx.lineTo(r * 0.28, -r * 0.62);
      ctx.moveTo(0, -r * 0.72);
      ctx.lineTo(-r * 0.17, -r * 0.87);
      ctx.moveTo(0, -r * 0.72);
      ctx.lineTo(r * 0.17, -r * 0.87);
      ctx.stroke();

      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.26);
      ctx.lineTo(r * 0.11, -r * 0.37);
      ctx.lineTo(0, -r * 0.48);
      ctx.lineTo(-r * 0.11, -r * 0.37);
      ctx.closePath();
      ctx.stroke();
    }

    ctx.restore();
  }
}

function makeCrystalSprite(
  rgb: { r: number; g: number; b: number },
  needsFrostHalo: boolean,
  variant: 0 | 1 | 2,
  blurPx: number
): HTMLCanvasElement {
  const size = 128;
  const half = size / 2;
  const r = 40;
  const [c, ctx] = makeCanvas(size);

  // Airy soft radial glow behind the crystal
  const glow = ctx.createRadialGradient(half, half, 0, half, half, half * 0.86);
  if (needsFrostHalo) {
    glow.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.56)`);
    glow.addColorStop(0.45, "rgba(148, 163, 184, 0.18)");
    glow.addColorStop(1, "rgba(148, 163, 184, 0)");
  } else {
    glow.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.3)`);
    glow.addColorStop(0.55, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.08)`);
    glow.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
  }
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(half, half, half * 0.86, 0, Math.PI * 2);
  ctx.fill();

  const solid = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.94)`;

  ctx.save();
  ctx.translate(half, half);

  // Subtle frosted shadow pass for white-page readability
  if (needsFrostHalo) {
    ctx.save();
    ctx.strokeStyle = "rgba(71, 85, 105, 0.3)";
    ctx.fillStyle = "rgba(71, 85, 105, 0.3)";
    ctx.shadowColor = "rgba(71, 85, 105, 0.34)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 1.5;
    drawCrystalGeometry(ctx, r, variant);
    ctx.restore();
  }

  // Luminous crystal foreground
  ctx.strokeStyle = solid;
  ctx.fillStyle = solid;
  ctx.shadowColor = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.55)`;
  ctx.shadowBlur = 5;
  drawCrystalGeometry(ctx, r, variant);

  // Soft glowing core highlight
  const core = ctx.createRadialGradient(0, 0, 0, 0, 0, 11);
  core.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.98)`);
  core.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
  ctx.shadowBlur = 0;
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(0, 0, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
  return applyBakedBlur(c, blurPx);
}

function buildSpriteBank(color: string): SpriteBank {
  const rgb = hexToRgb(color);
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  const needsFrostHalo = luminance > 0.72;
  return {
    dust: makeDustSprite(rgb, needsFrostHalo),
    bokeh: makeBokehSprite(rgb, needsFrostHalo, 96, 1.8, 0.2),
    bokehBlur: makeBokehSprite(rgb, needsFrostHalo, 128, 3.6, 0.65),
    crystal0: makeCrystalSprite(rgb, needsFrostHalo, 0, 1.3),
    crystal1: makeCrystalSprite(rgb, needsFrostHalo, 1, 1.3),
    crystal2: makeCrystalSprite(rgb, needsFrostHalo, 2, 1.3),
    crystalNear: makeCrystalSprite(rgb, needsFrostHalo, 0, 2.3),
  };
}

function flakeCount(intensity: SnowIntensity, width: number): number {
  const base = intensity === "heavy" ? 110 : intensity === "medium" ? 68 : 42;
  return width < 640 ? Math.round(base * 0.62) : base;
}

function randomCrystal(): SpriteKind {
  const n = Math.random();
  return n < 0.4 ? "crystal0" : n < 0.72 ? "crystal1" : "crystal2";
}

function makeFlake(
  width: number,
  height: number,
  randomY: boolean,
  forcedLayer?: DepthLayer
): Flake {
  const roll = Math.random();
  // Weighted depth distribution: 48% far dust, 34% mid soft flakes, 18% near bokeh/crystals
  const layer: DepthLayer =
    forcedLayer ?? (roll < 0.48 ? 0 : roll < 0.82 ? 1 : 2);

  if (layer === 0) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -12 - Math.random() * 40,
      size: 5 + Math.random() * 5,
      speedY: 0.24 + Math.random() * 0.34,
      driftAmp: 8 + Math.random() * 14,
      driftSpeed: 0.003 + Math.random() * 0.004,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.36 + Math.random() * 0.22,
      layer,
      sprite: "dust",
      rot: 0,
      rotSpeed: 0,
    };
  }

  if (layer === 1) {
    // Calmer mix: 80% soft blurred bokeh orbs, 20% delicate frosted crystals
    const isCrystal = Math.random() < 0.2;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -24 - Math.random() * 50,
      size: isCrystal ? 20 + Math.random() * 8 : 12 + Math.random() * 10,
      speedY: 0.46 + Math.random() * 0.42,
      driftAmp: 16 + Math.random() * 22,
      driftSpeed: 0.0045 + Math.random() * 0.005,
      phase: Math.random() * Math.PI * 2,
      alpha: isCrystal ? 0.68 + Math.random() * 0.18 : 0.56 + Math.random() * 0.24,
      layer,
      sprite: isCrystal ? randomCrystal() : "bokeh",
      rot: Math.random() * Math.PI * 2,
      rotSpeed: isCrystal ? (Math.random() - 0.5) * 0.009 : 0,
    };
  }

  // Near layer: mostly heavily blurred cinematic foreground bokeh + rare soft out-of-focus crystal
  const r = Math.random();
  const sprite: SpriteKind =
    r < 0.62 ? "bokehBlur" : r < 0.82 ? "bokeh" : "crystalNear";
  const isCrystal = sprite === "crystalNear";
  const isHeavyBlur = sprite === "bokehBlur";

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -42 - Math.random() * 64,
    size: isHeavyBlur
      ? 28 + Math.random() * 18
      : isCrystal
        ? 26 + Math.random() * 12
        : 18 + Math.random() * 10,
    speedY: isHeavyBlur ? 0.8 + Math.random() * 0.55 : 0.68 + Math.random() * 0.5,
    driftAmp: 22 + Math.random() * 28,
    driftSpeed: 0.005 + Math.random() * 0.005,
    phase: Math.random() * Math.PI * 2,
    alpha: isHeavyBlur
      ? 0.28 + Math.random() * 0.16
      : isCrystal
        ? 0.64 + Math.random() * 0.18
        : 0.46 + Math.random() * 0.22,
    layer,
    sprite,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: isCrystal ? (Math.random() - 0.5) * 0.011 : 0,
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
        ).sort((a, b) => a.layer - b.layer);
      } else if (flakes.length > target) {
        flakes.length = target;
      } else {
        while (flakes.length < target) {
          flakes.push(makeFlake(width, height, true));
        }
        flakes.sort((a, b) => a.layer - b.layer);
      }
    };

    const draw = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const wind = Math.sin(tick * 0.0022) * 0.2;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += wind * (0.45 + f.layer * 0.4);
        f.rot += f.rotSpeed;

        if (f.x < -50) f.x = width + 44;
        else if (f.x > width + 50) f.x = -44;

        if (f.y > height + 50) {
          flakes[i] = makeFlake(width, height, false, f.layer);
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
