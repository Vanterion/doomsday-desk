import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getSnap, play, stop } from "@/lib/engine";
import { usePrefs } from "@/lib/prefs";
import { readSiteEdit, type SiteEdit } from "@/lib/site-copy";

export const Route = createFileRoute("/")({ component: Home });

function Clock() {
  const [now, setNow] = useState("--:--");
  useEffect(() => {
    const tick = () =>
      setNow(new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit", hour12: false }));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return <span>{now}</span>;
}

function Home() {
  const { prefs, t } = usePrefs();
  const [playing, setPlaying] = useState(false);
  const [edit, setEdit] = useState<SiteEdit | null>(null);

  useEffect(() => {
    setEdit(readSiteEdit(prefs.lang));
  }, [prefs.lang]);

  useEffect(() => {
    const sync = () => setPlaying(getSnap().playing);
    sync();
    const id = window.setInterval(sync, 400);
    return () => window.clearInterval(id);
  }, []);

  const name = edit?.name || t.name;
  const aka = edit?.aka || t.aka;
  const lede = edit?.lede || t.lede;
  const aboutTitle = edit?.aboutTitle || t.aboutTitle;
  const about = edit?.about?.length ? edit.about : t.about;
  const mail = edit?.mail || t.mail;
  const themeName = t.themes.find((item) => item.id === prefs.theme)?.name ?? prefs.theme;
  const projects = t.projects.map((project, index) => ({
    ...project,
    title: edit?.projects[index]?.title || project.title,
    text: edit?.projects[index]?.text || project.text,
    meta: edit?.projects[index]?.meta || project.meta,
  }));

  const toggle = () => {
    if (getSnap().playing) stop();
    else play(prefs.track, prefs.volume, prefs.loop);
    setPlaying(getSnap().playing);
  };

  return (
    <div className="mx-auto max-w-6xl px-5">
      <section className="edition">
        <div className="edition-meta">
          <span>{t.kicker}</span>
          <span>{themeName}</span>
          <Clock />
        </div>
        <h1 className="edition-name">{name}</h1>
        <div className="edition-split">
          <p className="edition-aka">{aka}</p>
          <p className="edition-lede">{lede}</p>
          <button type="button" className="text-btn" onClick={toggle}>
            {playing ? t.stop : t.play}
          </button>
        </div>
      </section>

      <section id="about" className="section scroll-mt-24">
        <div className="section-grid">
          <div>
            <p className="kicker">{t.aboutLabel}</p>
            <h2>{aboutTitle}</h2>
            <div className="prose">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <aside className="margin-note">
            <h3 className="font-display text-xl">{t.approachTitle}</h3>
            <ol>
              {t.approach.map((step, index) => (
                <li key={step}>
                  <span>0{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <section className="section">
        <p className="kicker">{t.skillsLabel}</p>
        <h2>{t.skillsTitle}</h2>
        <div className="mt-8">
          {t.skills.map((skill) => (
            <div className="skill-row" key={skill.name}>
              <strong>{skill.name}</strong>
              <span className="text-muted">{skill.detail}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="work" className="section scroll-mt-24">
        <p className="kicker">{t.workLabel}</p>
        <h2>{t.workTitle}</h2>
        <p className="prose text-muted">{t.workNote}</p>
        {projects.map((project, index) => (
          <article className={index % 2 === 1 ? "work-row work-shift" : "work-row"} key={project.index}>
            <p className="kicker">{project.index}</p>
            <h3>{project.title}</h3>
            <p className="work-meta">
              {project.meta} · {project.year}
            </p>
            <p className="work-copy">{project.text}</p>
            {project.href ? (
              <a className="mt-3 inline-flex min-h-11 items-center font-display text-accent" href={project.href} target="_blank" rel="noreferrer">
                GitHub
              </a>
            ) : (
              <Link to="/config" className="mt-3 inline-flex min-h-11 items-center font-display text-accent">
                {t.openConfig}
              </Link>
            )}
          </article>
        ))}
      </section>

      <section id="contact" className="section scroll-mt-24">
        <p className="kicker">{t.contactLabel}</p>
        <h2>{t.contactTitle}</h2>
        <p className="prose text-muted">{t.contactNote}</p>
        <a className="mail-link" href={`mailto:${mail}`}>
          {mail}
        </a>
        <p className="mt-6">
          <a className="font-display text-lg" href="https://github.com/Vanterion" target="_blank" rel="noreferrer">
            {t.github}
          </a>
        </p>
      </section>
    </div>
  );
}
