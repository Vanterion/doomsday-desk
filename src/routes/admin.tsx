import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { unlockAdmin } from "@/lib/admin-gate";
import { copyOf, type Lang } from "@/lib/copy";
import { usePrefs } from "@/lib/prefs";
import { readSiteEdit, writeSiteEdit, type ProjectEdit, type SiteEdit } from "@/lib/site-copy";

export const Route = createFileRoute("/admin")({ component: AdminPage });

const SESSION = "desk-admin";

function blank(lang: Lang): SiteEdit {
  const t = copyOf(lang);
  return {
    name: t.name,
    aka: t.aka,
    lede: t.lede,
    aboutTitle: t.aboutTitle,
    about: [...t.about],
    mail: t.mail,
    projects: t.projects.map((project) => ({
      title: project.title,
      text: project.text,
      meta: project.meta,
    })),
  };
}

function AdminPage() {
  const { prefs } = usePrefs();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [draft, setDraft] = useState<SiteEdit>(() => blank("th"));

  useEffect(() => {
    if (sessionStorage.getItem(SESSION) === "1") setOpen(true);
  }, []);

  useEffect(() => {
    const base = blank(prefs.lang);
    const stored = readSiteEdit(prefs.lang);
    setDraft(stored ? { ...base, ...stored, projects: stored.projects.length ? stored.projects : base.projects } : base);
  }, [prefs.lang, open]);

  const submitPassword = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(false);
    try {
      const result = await unlockAdmin({ data: { password } });
      if (result.ok) {
        sessionStorage.setItem(SESSION, "1");
        setOpen(true);
        setPassword("");
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  const patchProject = (index: number, patch: Partial<ProjectEdit>) => {
    setDraft((prev) => ({
      ...prev,
      projects: prev.projects.map((project, i) => (i === index ? { ...project, ...patch } : project)),
    }));
  };

  const save = (event: FormEvent) => {
    event.preventDefault();
    writeSiteEdit(prefs.lang, draft);
    setSaved(true);
  };

  return (
    <div className="admin-shell">
      <div className="admin-sheet">
        <p className="kicker">ห้องหลังร้าน</p>
        <h1 className="mt-3 font-display text-5xl text-fg">แอดมิน</h1>
        <p className="mt-4 max-w-md text-lg text-muted">
          คนละหน้ากับเว็บที่คนทั่วไปเห็น ข้อความที่บันทึกจะโชว์บนเบราว์เซอร์นี้ ตามภาษาที่เลือกไว้ในแผงธีม
        </p>

        {open ? (
          <form className="mt-10 grid gap-6" onSubmit={save}>
            <label className="grid gap-1">
              <span className="text-sm text-muted">ชื่อ</span>
              <input className="ink font-display text-2xl" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-muted">ชื่อรอง</span>
              <input className="ink" value={draft.aka} onChange={(event) => setDraft({ ...draft, aka: event.target.value })} />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-muted">คำโปรย</span>
              <textarea className="ink" value={draft.lede} onChange={(event) => setDraft({ ...draft, lede: event.target.value })} />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-muted">หัวข้อเกี่ยวกับ</span>
              <input className="ink" value={draft.aboutTitle} onChange={(event) => setDraft({ ...draft, aboutTitle: event.target.value })} />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-muted">ย่อหน้าแรก</span>
              <textarea className="ink" value={draft.about[0] ?? ""} onChange={(event) => setDraft({ ...draft, about: [event.target.value, draft.about[1] ?? ""] })} />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-muted">ย่อหน้าสอง</span>
              <textarea className="ink" value={draft.about[1] ?? ""} onChange={(event) => setDraft({ ...draft, about: [draft.about[0] ?? "", event.target.value] })} />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-muted">อีเมล</span>
              <input className="ink" value={draft.mail} onChange={(event) => setDraft({ ...draft, mail: event.target.value })} />
            </label>
            {draft.projects.map((project, index) => (
              <fieldset className="grid gap-3 border-t border-line pt-5" key={index}>
                <legend className="kicker">งาน {index + 1}</legend>
                <input className="ink font-display text-xl" value={project.title} onChange={(event) => patchProject(index, { title: event.target.value })} />
                <input className="ink" value={project.meta} onChange={(event) => patchProject(index, { meta: event.target.value })} />
                <textarea className="ink" value={project.text} onChange={(event) => patchProject(index, { text: event.target.value })} />
              </fieldset>
            ))}
            <div className="flex flex-wrap items-center gap-6">
              <button type="submit" className="text-btn">
                บันทึกบนเครื่องนี้
              </button>
              <Link to="/" className="font-display">
                กลับไปเว็บ
              </Link>
              {saved ? <span className="text-sm text-muted">บันทึกแล้ว</span> : null}
            </div>
          </form>
        ) : (
          <form className="mt-12 grid max-w-sm gap-4" onSubmit={submitPassword}>
            <label className="grid gap-1">
              <span className="text-sm text-muted">รหัส</span>
              <input
                className="ink text-xl"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            {error ? <p className="text-accent">รหัสไม่ตรง</p> : null}
            <button type="submit" className="text-btn" disabled={busy}>
              {busy ? "กำลังตรวจ" : "เข้าห้อง"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
