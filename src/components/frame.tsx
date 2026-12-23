import { Link } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Backdrop } from "@/components/backdrop";
import { PlayerBar } from "@/components/player";
import { usePrefs } from "@/lib/prefs";

export function AppFrame({ children }: { children: ReactNode }) {
  const { prefs, ready, t } = usePrefs();

  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    root.dataset.theme = prefs.theme;
    root.dataset.accent = prefs.accent;
    root.dataset.ash = prefs.ash ? "on" : "off";
    root.lang = prefs.lang;
  }, [prefs.theme, prefs.accent, prefs.ash, prefs.lang, ready]);

  const ticker = [...t.ticker, ...t.ticker];

  return (
    <>
      <Backdrop />
      <div className="page-pad relative z-10">
        <a href="#content" className="btn sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3">
          {t.skip}
        </a>
        <header className="sticky top-0 z-30 border-b border-line bg-bg">
          <div className="hazard" />
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
            <Link to="/" className="font-display text-sm tracking-widest text-fg">
              {t.station}
            </Link>
            <nav className="flex flex-wrap items-center gap-1">
              <Link className="btn" to="/" hash="work">
                {t.navWork}
              </Link>
              <Link className="btn" to="/" hash="about">
                {t.navAbout}
              </Link>
              <Link className="btn" to="/" hash="contact">
                {t.navContact}
              </Link>
              <Link to="/config" className="btn btn-solid">
                {t.navConfig}
              </Link>
            </nav>
          </div>
        </header>
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {ticker.map((item, index) => (
              <span className="ticker-item" key={`${item}-${index}`}>
                {item}
              </span>
            ))}
          </div>
        </div>
        <main id="content">{children}</main>
        <footer className="mx-auto flex max-w-6xl items-center justify-between px-4 py-8 text-sm text-muted">
          <span>{t.footer}</span>
          <span className="inline-flex items-center gap-2">
            <span className="live-dot" />
            {prefs.theme}
          </span>
        </footer>
      </div>
      <PlayerBar />
    </>
  );
}
