import { useEffect, useRef } from "react";
import { getLevel } from "@/lib/engine";
import { usePrefs } from "@/lib/prefs";

type Flake = { x: number; y: number; s: number; v: number; sway: number; spin: number };
type Ember = { x: number; y: number; r: number; v: number; drift: number; a: number };
type Ring = { x: number; y: number; r: number; a: number };
type Block = { x: number; w: number; h: number; win: boolean };

function readColor(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

export function Backdrop() {
  const { prefs } = usePrefs();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let embers: Ember[] = [];
    let dust: Flake[] = [];
    let skyline: Block[] = [];
    const rings: Ring[] = [];
    let lastPeak = 0;
    let raf = 0;
    const scope: number[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 700 ? 42 : 90;
      flakes = Array.from({ length: count }, (_, i) => ({
        x: (i * 97) % width,
        y: (i * 53) % height,
        s: 1.2 + (i % 4),
        v: 0.25 + (i % 5) * 0.12,
        sway: 0.4 + (i % 3) * 0.3,
        spin: i,
      }));
      embers = Array.from({ length: width < 700 ? 18 : 34 }, (_, i) => ({
        x: (i * 131) % width,
        y: height * 0.4 + ((i * 47) % (height * 0.6)),
        r: 1.2 + (i % 3),
        v: 0.35 + (i % 4) * 0.18,
        drift: ((i % 5) - 2) * 0.15,
        a: 0.35 + (i % 4) * 0.12,
      }));
      dust = Array.from({ length: 26 }, (_, i) => ({
        x: (i * 113) % width,
        y: (i * 71) % height,
        s: 1 + (i % 2),
        v: 0.08 + (i % 3) * 0.04,
        sway: 0.2,
        spin: i,
      }));
      skyline = [];
      let x = 0;
      let n = 0;
      const horizon = height * 0.78;
      while (x < width) {
        const w = 16 + ((n * 47) % 46);
        const h = 18 + ((n * 91) % Math.max(24, Math.floor(height * 0.18)));
        skyline.push({ x, w, h: Math.min(h, horizon * 0.45), win: n % 7 === 0 });
        x += w + 3 + (n % 4);
        n += 1;
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      const accent = readColor("--color-accent", "#ff5a1f");
      const fg = readColor("--color-fg", "#f4eadc");
      const bg = readColor("--color-bg", "#110d0a");
      const level = getLevel();
      const theme = document.documentElement.dataset.theme ?? "doomsday";
      const ashOn = document.documentElement.dataset.ash !== "off";

      if (theme === "doomsday") {
        const horizon = height * 0.78;
        const sunX = width * 0.76;
        const sunY = height * 0.2;
        context.save();
        context.translate(width * 0.52, horizon);
        context.rotate(Math.sin(time / 2800) * 0.55);
        context.beginPath();
        context.moveTo(0, 0);
        context.lineTo(-width * 0.22, -horizon * 0.92);
        context.lineTo(width * 0.08, -horizon * 0.92);
        context.closePath();
        context.fillStyle = accent;
        context.globalAlpha = 0.045 + level * 0.05;
        context.fill();
        context.restore();

        context.globalAlpha = 0.85;
        context.strokeStyle = accent;
        context.lineWidth = 1 + level * 5;
        context.beginPath();
        context.arc(sunX, sunY, 54 + level * 10, 0, Math.PI * 2);
        context.stroke();
        context.globalAlpha = 0.18;
        context.beginPath();
        context.arc(sunX, sunY, 78, 0, Math.PI * 2);
        context.stroke();
        context.globalAlpha = 1;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(0, horizon);
        context.lineTo(width, horizon);
        context.stroke();

        context.fillStyle = bg;
        context.globalAlpha = 0.92;
        context.beginPath();
        context.moveTo(0, horizon);
        for (const block of skyline) {
          context.lineTo(block.x, horizon - block.h);
          context.lineTo(block.x + block.w, horizon - block.h);
        }
        context.lineTo(width, horizon);
        context.closePath();
        context.fill();
        context.globalAlpha = 0.85;
        context.fillStyle = accent;
        for (const block of skyline) {
          if (!block.win) continue;
          context.fillRect(block.x + block.w * 0.35, horizon - block.h * 0.62, 3, 4);
        }
        context.globalAlpha = 1;

        if (ashOn && !reduce) {
          context.fillStyle = fg;
          for (const flake of flakes) {
            flake.y += flake.v * (1 + level * 1.4);
            flake.x += Math.sin(time / 900 + flake.spin) * flake.sway * 0.15;
            if (flake.y > height + 8) {
              flake.y = -8;
              flake.x = Math.random() * width;
            }
            context.globalAlpha = 0.28;
            context.save();
            context.translate(flake.x, flake.y);
            context.rotate(flake.spin + time / 700);
            context.fillRect(-flake.s / 2, -flake.s / 2, flake.s, flake.s * 0.7);
            context.restore();
          }
          for (const ember of embers) {
            ember.y -= ember.v * (1 + level * 2.2);
            ember.x += ember.drift + Math.sin(time / 600 + ember.y) * 0.2;
            if (ember.y < -10) {
              ember.y = horizon + Math.random() * 40;
              ember.x = Math.random() * width;
            }
            context.globalAlpha = ember.a;
            context.fillStyle = accent;
            context.beginPath();
            context.arc(ember.x, ember.y, ember.r, 0, Math.PI * 2);
            context.fill();
          }
          if (level > 0.42 && time - lastPeak > 520) {
            lastPeak = time;
            rings.push({ x: sunX, y: horizon, r: 8, a: 0.45 });
          }
          for (let i = rings.length - 1; i >= 0; i--) {
            const ring = rings[i];
            if (!ring) continue;
            ring.r += 2.4 + level * 3;
            ring.a -= 0.008;
            if (ring.a <= 0) {
              rings.splice(i, 1);
              continue;
            }
            context.globalAlpha = ring.a;
            context.strokeStyle = accent;
            context.beginPath();
            context.arc(ring.x, ring.y, ring.r, Math.PI, 0);
            context.stroke();
          }
        }
        context.globalAlpha = 1;
      } else if (theme === "signal") {
        const mid = height * 0.62;
        const sample = level > 0.02 ? (level - 0.35) * 2 : Math.sin(time / 420) * 0.35;
        scope.push(sample);
        if (scope.length > 180) scope.shift();
        context.strokeStyle = accent;
        context.lineWidth = 1.5;
        context.globalAlpha = 0.9;
        context.beginPath();
        scope.forEach((value, index) => {
          const x = (index / 180) * width;
          const y = mid + value * 70;
          if (index === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        });
        context.stroke();
        context.globalAlpha = 0.35;
        context.beginPath();
        context.moveTo(0, mid);
        context.lineTo(width, mid);
        context.stroke();
        context.globalAlpha = 1;
      } else if (!reduce && ashOn) {
        context.fillStyle = fg;
        for (const speck of dust) {
          speck.y -= speck.v;
          speck.x += Math.sin(time / 1400 + speck.spin) * 0.15;
          if (speck.y < -4) speck.y = height + 4;
          context.globalAlpha = 0.25;
          context.fillRect(speck.x, speck.y, speck.s, speck.s);
        }
        context.globalAlpha = 1;
      }

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [prefs.theme, prefs.accent, prefs.ash]);

  return (
    <div className="scene" aria-hidden="true">
      <canvas ref={ref} />
      <div className="grid-floor" />
      <div className="vignette" />
      <div className="scanlines" />
      <div className="sweep-line" />
    </div>
  );
}
