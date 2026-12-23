import { useEffect, useRef, useState } from "react";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { TRACK_IDS, getBins, getSnap, play, setVolume, stop, subscribe } from "@/lib/engine";
import { usePrefs } from "@/lib/prefs";

function useSnap() {
  const [snap, setSnap] = useState(getSnap);
  useEffect(() => subscribe(() => setSnap(getSnap())), []);
  return snap;
}

export function PlayerBar() {
  const { prefs, update, t } = usePrefs();
  const snap = useSnap();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trackMeta = t.tracks.find((item) => item.id === prefs.track) ?? t.tracks[0];

  useEffect(() => {
    setVolume(prefs.volume);
  }, [prefs.volume]);

  useEffect(() => {
    document.documentElement.dataset.playing = snap.playing ? "on" : "off";
  }, [snap.playing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    let raf = 0;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      const accent = getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim();
      const bins = getBins();
      const bars = 28;
      const gap = 3;
      const barWidth = (width - gap * (bars - 1)) / bars;
      context.fillStyle = accent || "#ff5a1f";
      for (let i = 0; i < bars; i++) {
        const value = (bins[i % bins.length] ?? 0) / 255;
        const h = Math.max(2, value * height);
        context.globalAlpha = snap.playing ? 0.45 + value * 0.55 : 0.25;
        context.fillRect(i * (barWidth + gap), height - h, barWidth, h);
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [snap.playing, prefs.theme, prefs.accent]);

  const toggle = () => {
    if (snap.playing) stop();
    else play(prefs.track, prefs.volume, prefs.loop);
  };

  const cycle = (dir: 1 | -1) => {
    const index = TRACK_IDS.indexOf(prefs.track);
    const next = TRACK_IDS[(index + dir + TRACK_IDS.length) % TRACK_IDS.length] ?? prefs.track;
    update({ track: next });
    if (getSnap().playing) play(next, prefs.volume, prefs.loop);
  };

  return (
    <div className="dock fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg">
      <div className="mx-auto grid max-w-6xl items-center gap-3 px-4 py-3 sm:grid-cols-[auto_1fr_9rem]">
        <div className="flex items-center gap-2">
          <button type="button" className="btn btn-solid icon-btn" onClick={toggle} aria-label={snap.playing ? t.stop : t.play}>
            {snap.playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
          <button type="button" className="btn icon-btn" onClick={() => cycle(-1)} aria-label={t.prev}>
            <SkipBack className="size-4" />
          </button>
          <button type="button" className="btn icon-btn" onClick={() => cycle(1)} aria-label={t.next}>
            <SkipForward className="size-4" />
          </button>
        </div>
        <div className="min-w-0">
          <div className="flex items-baseline justify-between gap-3">
            <p className="truncate font-display text-sm text-fg">{trackMeta?.name}</p>
            <p className="hidden text-sm text-muted sm:block">{t.synthesized}</p>
          </div>
          <canvas ref={canvasRef} className="mt-1 h-8 w-full" aria-hidden="true" />
        </div>
        <label className="block">
          <span className="sr-only">{t.volume}</span>
          <input
            className="range"
            type="range"
            min={0}
            max={100}
            value={Math.round(prefs.volume * 100)}
            onChange={(event) => update({ volume: Number(event.target.value) / 100 })}
          />
        </label>
      </div>
    </div>
  );
}
