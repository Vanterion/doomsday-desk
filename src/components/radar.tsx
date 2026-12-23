import { useEffect, useRef } from "react";
import { usePrefs } from "@/lib/prefs";

export function Radar() {
  const { prefs } = usePrefs();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const draw = (time: number) => {
      const size = canvas.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const accent = getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim();
      const fg = getComputedStyle(document.documentElement).getPropertyValue("--color-fg").trim();
      const c = size / 2;
      context.clearRect(0, 0, size, size);
      context.strokeStyle = fg;
      context.globalAlpha = 0.35;
      context.lineWidth = 1;
      for (const radius of [c * 0.28, c * 0.5, c * 0.74]) {
        context.beginPath();
        context.arc(c, c, radius, 0, Math.PI * 2);
        context.stroke();
      }
      context.beginPath();
      context.moveTo(c, 8);
      context.lineTo(c, size - 8);
      context.moveTo(8, c);
      context.lineTo(size - 8, c);
      context.stroke();

      const angle = reduce ? -0.8 : time / 900;
      context.strokeStyle = accent;
      context.fillStyle = accent;
      context.globalAlpha = 0.9;
      context.beginPath();
      context.moveTo(c, c);
      context.arc(c, c, c * 0.74, angle - 0.45, angle);
      context.closePath();
      context.globalAlpha = 0.18;
      context.fill();
      context.globalAlpha = 0.95;
      context.beginPath();
      context.moveTo(c, c);
      context.lineTo(c + Math.cos(angle) * c * 0.74, c + Math.sin(angle) * c * 0.74);
      context.stroke();

      const blips = [
        [0.3, -0.4],
        [0.55, 0.7],
        [-0.2, 1.4],
      ];
      for (const [radius, phase] of blips) {
        const near = Math.abs(Math.atan2(Math.sin(phase), Math.cos(phase)) - Math.atan2(Math.sin(angle), Math.cos(angle)));
        context.globalAlpha = near < 0.6 || reduce ? 0.95 : 0.25;
        context.beginPath();
        context.arc(c + Math.cos(phase) * c * (radius ?? 0.4), c + Math.sin(phase) * c * (radius ?? 0.4), 3, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [prefs.theme, prefs.accent]);

  return <canvas ref={ref} className="mx-auto h-44 w-44" aria-hidden="true" />;
}
