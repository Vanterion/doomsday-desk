import type { Lang } from "@/lib/copy";

export const COPY_KEY = "doomsday-desk-copy";

export type ProjectEdit = { title: string; text: string; meta: string };

export type SiteEdit = {
  name: string;
  aka: string;
  lede: string;
  aboutTitle: string;
  about: string[];
  mail: string;
  projects: ProjectEdit[];
};

type Store = Partial<Record<Lang, SiteEdit>>;

export function readSiteEdit(lang: Lang): SiteEdit | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(COPY_KEY);
    if (!raw) return null;
    const store = JSON.parse(raw) as Store;
    const edit = store[lang];
    if (!edit || typeof edit.name !== "string") return null;
    return edit;
  } catch {
    return null;
  }
}

export function writeSiteEdit(lang: Lang, edit: SiteEdit) {
  let store: Store = {};
  try {
    const raw = localStorage.getItem(COPY_KEY);
    if (raw) store = JSON.parse(raw) as Store;
  } catch {
    store = {};
  }
  store[lang] = edit;
  localStorage.setItem(COPY_KEY, JSON.stringify(store));
}
