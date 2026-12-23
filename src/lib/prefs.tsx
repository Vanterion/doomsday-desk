import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ACCENT_IDS, THEME_IDS, copyOf, type AccentId, type Lang, type ThemeId } from "@/lib/copy";
import { TRACK_IDS, type TrackId } from "@/lib/engine";

export const PREFS_KEY = "doomsday-desk";

export type Prefs = {
  theme: ThemeId;
  accent: AccentId;
  lang: Lang;
  ash: boolean;
  volume: number;
  track: TrackId;
  loop: boolean;
};

export const DEFAULT_PREFS: Prefs = {
  theme: "doomsday",
  accent: "ember",
  lang: "th",
  ash: true,
  volume: 0.72,
  track: "siren",
  loop: true,
};

type PrefsApi = {
  prefs: Prefs;
  ready: boolean;
  update: (patch: Partial<Prefs>) => void;
  reset: () => void;
  t: ReturnType<typeof copyOf>;
};

const PrefsContext = createContext<PrefsApi | null>(null);

function isTrack(value: unknown): value is TrackId {
  return typeof value === "string" && (TRACK_IDS as readonly string[]).includes(value);
}

function sanitize(raw: unknown): Prefs {
  const data = raw && typeof raw === "object" ? (raw as Partial<Prefs>) : {};
  const theme = (THEME_IDS as readonly string[]).includes(String(data.theme))
    ? (data.theme as ThemeId)
    : DEFAULT_PREFS.theme;
  const accent = (ACCENT_IDS as readonly string[]).includes(String(data.accent))
    ? (data.accent as AccentId)
    : DEFAULT_PREFS.accent;
  const lang: Lang = data.lang === "en" ? "en" : "th";
  const volume = typeof data.volume === "number" ? Math.min(1, Math.max(0, data.volume)) : DEFAULT_PREFS.volume;
  return {
    theme,
    accent,
    lang,
    ash: data.ash !== false,
    volume,
    track: isTrack(data.track) ? data.track : DEFAULT_PREFS.track,
    loop: data.loop !== false,
  };
}

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) setPrefs(sanitize(JSON.parse(raw)));
    } catch {
      /* keep defaults */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  }, [prefs, ready]);

  const update = useCallback((patch: Partial<Prefs>) => {
    setPrefs((prev) => sanitize({ ...prev, ...patch }));
  }, []);

  const reset = useCallback(() => setPrefs(DEFAULT_PREFS), []);

  const api = useMemo<PrefsApi>(
    () => ({ prefs, ready, update, reset, t: copyOf(prefs.lang) }),
    [prefs, ready, update, reset],
  );

  return <PrefsContext.Provider value={api}>{children}</PrefsContext.Provider>;
}

export function usePrefs() {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error("PrefsProvider is missing");
  return ctx;
}
