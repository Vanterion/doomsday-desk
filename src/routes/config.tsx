import { createFileRoute } from "@tanstack/react-router";
import { play, stop, getSnap } from "@/lib/engine";
import type { TrackId } from "@/lib/engine";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/config")({ component: ConfigPage });

function ConfigPage() {
  const { prefs, update, reset, t } = usePrefs();

  const chooseTrack = (track: TrackId) => {
    update({ track });
    if (getSnap().playing) play(track, prefs.volume, prefs.loop);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="font-display text-sm tracking-widest text-accent">{t.configKicker}</p>
      <h1 className="hero-title mt-3 text-5xl text-fg">{t.configTitle}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{t.configLede}</p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {t.themes.map((theme) => (
          <button
            key={theme.id}
            type="button"
            data-swatch={theme.id}
            className="swatch"
            aria-pressed={prefs.theme === theme.id}
            onClick={() => update({ theme: theme.id })}
          >
            <span className="swatch-sky" />
            <span className="swatch-ground" />
            <span className="swatch-sun" />
            <span className="relative block font-display text-2xl">{theme.name}</span>
            <span className="relative mt-2 block max-w-xs text-sm opacity-80">{theme.text}</span>
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section className="panel p-5">
          <h2 className="font-display text-xl text-fg">{t.accentTitle}</h2>
          <p className="mt-1 text-sm text-muted">{t.accentNote}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {t.accents.map((accent) => (
              <button
                key={accent.id}
                type="button"
                className="btn"
                aria-pressed={prefs.accent === accent.id}
                onClick={() => update({ accent: accent.id })}
              >
                {accent.name}
              </button>
            ))}
          </div>
          <h2 className="mt-8 font-display text-xl text-fg">{t.ashTitle}</h2>
          <button type="button" className="btn mt-4" aria-pressed={prefs.ash} onClick={() => update({ ash: !prefs.ash })}>
            {prefs.ash ? t.ashOn : t.ashOff}
          </button>
          <h2 className="mt-8 font-display text-xl text-fg">{t.langTitle}</h2>
          <div className="mt-4 flex gap-2">
            <button type="button" className="btn" aria-pressed={prefs.lang === "th"} onClick={() => update({ lang: "th" })}>
              ไทย
            </button>
            <button type="button" className="btn" aria-pressed={prefs.lang === "en"} onClick={() => update({ lang: "en" })}>
              English
            </button>
          </div>
        </section>

        <section className="panel p-5">
          <h2 className="font-display text-xl text-fg">{t.musicTitle}</h2>
          <p className="mt-1 text-sm text-muted">{t.musicNote}</p>
          <div className="mt-4 grid gap-2">
            {t.tracks.map((track) => (
              <button
                key={track.id}
                type="button"
                className="btn justify-between"
                aria-pressed={prefs.track === track.id}
                onClick={() => chooseTrack(track.id)}
              >
                <span>{track.name}</span>
                <span className="text-muted">{track.detail}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-solid"
              onClick={() => {
                if (getSnap().playing) stop();
                else play(prefs.track, prefs.volume, prefs.loop);
              }}
            >
              {t.play}
            </button>
            <button
              type="button"
              className="btn"
              aria-pressed={prefs.loop}
              onClick={() => {
                const loop = !prefs.loop;
                update({ loop });
                if (getSnap().playing) play(prefs.track, prefs.volume, loop);
              }}
            >
              {prefs.loop ? t.loopOn : t.loopOff}
            </button>
          </div>
          <label className="mt-6 block">
            <span className="font-display text-sm text-fg">
              {t.volume} {Math.round(prefs.volume * 100)}
            </span>
            <input
              className="range"
              type="range"
              min={0}
              max={100}
              value={Math.round(prefs.volume * 100)}
              onChange={(event) => update({ volume: Number(event.target.value) / 100 })}
            />
          </label>
          <button
            type="button"
            className="btn mt-4"
            onClick={() => {
              stop();
              reset();
            }}
          >
            {t.reset}
          </button>
        </section>
      </div>
    </div>
  );
}
