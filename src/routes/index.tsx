import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Radar } from "@/components/radar";
import { getSnap, play, stop } from "@/lib/engine";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/")({ component: Home });

function Clock() {
  const [now, setNow] = useState("--:--:--");
  useEffect(() => {
    const tick = () => setNow(new Date().toLocaleTimeString("th-TH", { hour12: false }));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="font-display text-lg tabular-nums text-fg">{now}</span>;
}

function Home() {
  const { prefs, t } = usePrefs();
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const sync = () => setPlaying(getSnap().playing);
    sync();
    const id = window.setInterval(sync, 300);
    return () => window.clearInterval(id);
  }, []);

  const trackName = t.tracks.find((item) => item.id === prefs.track)?.name ?? t.panelIdle;
  const themeName = t.themes.find((item) => item.id === prefs.theme)?.name ?? prefs.theme;

  const toggle = () => {
    if (getSnap().playing) stop();
    else play(prefs.track, prefs.volume, prefs.loop);
    setPlaying(getSnap().playing);
  };

  return (
    <div className="mx-auto max-w-6xl px-4">
      <section className="grid items-end gap-10 py-12 lg:grid-cols-[1.3fr_0.7fr] lg:py-20">
        <div className="rise">
          <p className="font-display text-sm tracking-widest text-accent">{t.kicker}</p>
          <h1 className="hero-title mt-4 text-5xl text-fg sm:text-7xl">{t.name}</h1>
          <p className="mt-4 font-display text-sm tracking-widest text-muted">{t.aka}</p>
          <p className="mt-6 max-w-xl text-lg text-fg">{t.lede}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" className="btn btn-solid" onClick={toggle}>
              {playing ? t.stop : t.play}
            </button>
            <Link to="/config" className="btn">
              {t.openConfig}
            </Link>
          </div>
        </div>
        <aside className="panel p-5">
          <Radar />
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            <div>
              <dt className="text-muted">{t.panelTheme}</dt>
              <dd className="font-display text-fg">{themeName}</dd>
            </div>
            <div>
              <dt className="text-muted">{t.panelTrack}</dt>
              <dd className="font-display text-fg">{playing ? trackName : t.panelIdle}</dd>
            </div>
            <div>
              <dt className="text-muted">{t.panelStore}</dt>
              <dd className="font-display text-fg">{t.storeValue}</dd>
            </div>
            <div>
              <dt className="text-muted">UTC+7</dt>
              <dd>
                <Clock />
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      <section id="about" className="scroll-mt-24 border-t border-line py-14">
        <p className="font-display text-sm text-accent">{t.aboutLabel}</p>
        <h2 className="mt-3 font-display text-4xl text-fg">{t.aboutTitle}</h2>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4 text-lg">
            {t.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="panel p-5">
            <h3 className="font-display text-lg text-fg">{t.approachTitle}</h3>
            <ol className="mt-4 space-y-4">
              {t.approach.map((step, index) => (
                <li key={step} className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="font-display text-accent">0{index + 1}</span>
                  <span className="text-muted">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-14">
        <p className="font-display text-sm text-accent">{t.skillsLabel}</p>
        <h2 className="mt-3 font-display text-4xl text-fg">{t.skillsTitle}</h2>
        <ul className="mt-6 border border-line">
          {t.skills.map((skill) => (
            <li key={skill.name} className="grid gap-1 border-b border-line px-4 py-4 last:border-b-0 sm:grid-cols-[14rem_1fr] sm:items-baseline">
              <span className="font-display text-fg">{skill.name}</span>
              <span className="text-muted">{skill.detail}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="work" className="scroll-mt-24 border-t border-line py-14">
        <p className="font-display text-sm text-accent">{t.workLabel}</p>
        <h2 className="mt-3 font-display text-4xl text-fg">{t.workTitle}</h2>
        <p className="mt-3 max-w-2xl text-muted">{t.workNote}</p>
        <div className="mt-6 border-t border-line">
          {t.projects.map((project) => (
            <article key={project.title} className="grid gap-3 border-b border-line py-6 sm:grid-cols-[4rem_6rem_1fr] sm:gap-6">
              <span className="font-display text-accent">{project.index}</span>
              <span className="text-sm text-muted">{project.year}</span>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl text-fg">{project.title}</h3>
                  <span className="text-sm text-muted">{project.meta}</span>
                </div>
                <p className="mt-2 max-w-2xl text-muted">{project.text}</p>
                {project.href ? (
                  <a className="mt-3 inline-flex min-h-11 items-center gap-1 font-display text-sm text-accent" href={project.href} target="_blank" rel="noreferrer">
                    GitHub
                    <ArrowUpRight className="size-4" />
                  </a>
                ) : (
                  <Link to="/config" className="mt-3 inline-flex min-h-11 items-center font-display text-sm text-accent">
                    {t.openConfig}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 border-t border-line py-14">
        <p className="font-display text-sm text-accent">{t.contactLabel}</p>
        <h2 className="mt-3 font-display text-4xl text-fg">{t.contactTitle}</h2>
        <p className="mt-3 text-muted">{t.contactNote}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <a className="panel block p-5 font-display text-xl break-all text-fg hover:border-accent" href={`mailto:${t.mail}`}>
            {t.mail}
          </a>
          <a className="panel block p-5 font-display text-xl text-fg hover:border-accent" href="https://github.com/Vanterion" target="_blank" rel="noreferrer">
            {t.github}
          </a>
        </div>
      </section>
    </div>
  );
}
