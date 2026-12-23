import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Backdrop } from "@/components/backdrop";
import { PlayerBar } from "@/components/player";
import { usePrefs } from "@/lib/prefs";

export function AppFrame({ children }: { children: ReactNode }) {
  const { prefs, ready, t } = usePrefs();
  const path = useRouterState({ select: (state) => state.location.pathname });
  const admin = path.startsWith("/admin");

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.admin = admin ? "on" : "off";
    if (!ready || admin) return;
    root.dataset.theme = prefs.theme;
    root.dataset.accent = prefs.accent;
    root.dataset.ash = prefs.ash ? "on" : "off";
    root.lang = prefs.lang;
  }, [prefs.theme, prefs.accent, prefs.ash, prefs.lang, ready, admin]);

  if (admin) return <>{children}</>;

  return (
    <>
      <Backdrop />
      <div className="page-pad relative z-10">
        <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3">
          {t.skip}
        </a>
        <header className="mast">
          <div className="hazard" />
          <div className="mast-row">
            <Link to="/" className="mast-mark">
              {t.station}
            </Link>
            <nav className="mast-nav">
              <Link to="/" hash="work">
                {t.navWork}
              </Link>
              <Link to="/" hash="about">
                {t.navAbout}
              </Link>
              <Link to="/" hash="contact">
                {t.navContact}
              </Link>
              <Link to="/config">{t.navConfig}</Link>
              <Link to="/admin">แอดมิน</Link>
            </nav>
          </div>
        </header>
        <main id="content">{children}</main>
        <footer className="mx-auto flex max-w-6xl items-center justify-between px-5 py-8 text-sm text-muted">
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