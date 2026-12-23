import type { TrackId } from "@/lib/engine";

export type Lang = "th" | "en";
export type ThemeId = "doomsday" | "signal" | "vault";
export type AccentId = "ember" | "hazard" | "blood";

export const THEME_IDS: ThemeId[] = ["doomsday", "signal", "vault"];
export const ACCENT_IDS: AccentId[] = ["ember", "hazard", "blood"];

type Project = {
  index: string;
  year: string;
  title: string;
  text: string;
  href?: string;
  meta: string;
};

type Skill = { name: string; detail: string };

type Copy = {
  station: string;
  navWork: string;
  navAbout: string;
  navContact: string;
  navConfig: string;
  skip: string;
  kicker: string;
  name: string;
  aka: string;
  lede: string;
  play: string;
  stop: string;
  openConfig: string;
  ticker: string[];
  aboutLabel: string;
  aboutTitle: string;
  about: string[];
  approachTitle: string;
  approach: string[];
  skillsLabel: string;
  skillsTitle: string;
  skills: Skill[];
  workLabel: string;
  workTitle: string;
  workNote: string;
  projects: Project[];
  contactLabel: string;
  contactTitle: string;
  contactNote: string;
  mail: string;
  github: string;
  footer: string;
  panelTheme: string;
  panelTrack: string;
  panelStore: string;
  panelIdle: string;
  storeValue: string;
  configKicker: string;
  configTitle: string;
  configLede: string;
  themes: { id: ThemeId; name: string; text: string }[];
  accents: { id: AccentId; name: string }[];
  accentTitle: string;
  accentNote: string;
  ashTitle: string;
  ashOn: string;
  ashOff: string;
  musicTitle: string;
  musicNote: string;
  tracks: { id: TrackId; name: string; detail: string }[];
  volume: string;
  loop: string;
  loopOn: string;
  loopOff: string;
  langTitle: string;
  reset: string;
  synthesized: string;
  prev: string;
  next: string;
};

const th: Copy = {
  station: "DOOMSDAY DESK",
  navWork: "งาน",
  navAbout: "เกี่ยวกับ",
  navContact: "ติดต่อ",
  navConfig: "ตั้งค่าธีม",
  skip: "ข้ามไปเนื้อหา",
  kicker: "พอร์ตโฟลิโอ · สถานี 07",
  name: "วชิรวิทย์ ศรีเมฆ",
  aka: "KUROZEN · VANTERION",
  lede: "ทำเฟิร์มแวร์บนจอเล็ก ระบบที่ตั้งค่าได้จากเว็บ และของที่ต่อคลาวด์ได้ ธีมของหน้านี้สลับได้ทั้งก้อน รวมถึงฉากวันสิ้นโลกที่เล่นเพลงเอง",
  play: "เปิดไซเรน",
  stop: "หยุดเพลง",
  openConfig: "แผงตั้งค่า",
  ticker: [
    "เถ้ายังตก",
    "เครื่องยังบูต",
    "ธีมเปลี่ยนได้ทั้งหน้า",
    "เพลงสังเคราะห์ในเบราว์เซอร์",
    "การตั้งค่าอยู่บนเครื่องนี้",
    "ไม่มีไฟล์เพลงลิขสิทธิ์",
  ],
  aboutLabel: "02 — เกี่ยวกับ",
  aboutTitle: "คนทำของที่จับต้องได้",
  about: [
    "วชิรวิทย์ ศรีเมฆ ใช้ชื่อ Kurozen และบัญชี Vanterion ทำงานกับบอร์ด ESP32 จอสัมผัส เสียงบนเครื่อง และหน้าเว็บที่ใช้สั่งงานอุปกรณ์",
    "เว็บนี้เป็นโต๊ะทำงานสาธารณะ มีข้อมูลที่พอร์ตโฟลิโอควรมี และมีแผงให้เปลี่ยนธีมหลักโดยไม่ต้องแก้โค้ด ธีม Doomsday มีฉากหลังเป็นของตัวเอง และมีเครื่องเล่นที่สังเคราะห์เสียงสด",
  ],
  approachTitle: "วิธีทำงาน",
  approach: [
    "เริ่มจากของที่จับต้องได้ก่อน จอ เสียง และพอร์ต",
    "แยกส่วนที่ผูกกับบอร์ดออกจากแกนระบบ",
    "ให้ปรับค่าได้จากหน้าเว็บ ไม่ต้องเริ่มใหม่ทั้งก้อนทุกครั้ง",
  ],
  skillsLabel: "03 — ทักษะ",
  skillsTitle: "ของที่ใช้เป็นประจำ",
  skills: [
    { name: "C++ / Arduino", detail: "เฟิร์มแวร์บน ESP32 ทั้งโครง Arduino และ PlatformIO" },
    { name: "จอและสัมผัส", detail: "ILI9341, จอ CYD 2.8 นิ้ว, อินพุต XPT2046" },
    { name: "เสียงบนบอร์ด", detail: "ขยายเสียงบนเครื่อง, ปรับความดัง, โทนทดสอบ" },
    { name: "Cloudflare", detail: "Worker และ R2 สำหรับคลังไฟล์ของอุปกรณ์" },
    { name: "เว็บตั้งค่า", detail: "พอร์ทัลบนเครื่อง และหน้าเว็บที่คุยกับอุปกรณ์" },
    { name: "TypeScript", detail: "ส่วนติดต่อผู้ใช้ รวมถึงเว็บนี้" },
  ],
  workLabel: "04 — งาน",
  workTitle: "งานที่เปิดซอร์ส",
  workNote: "สถานะตามซอร์สสาธารณะ ยังไม่ใช่ผลิตภัณฑ์ที่ทดสอบบนบอร์ดจริงครบทุกจุด",
  projects: [
    {
      index: "01",
      year: "2026",
      title: "VANTERION OS",
      meta: "C++ · ESP32",
      text: "เฟิร์มแวร์สำหรับบอร์ด ESP32-2432S028 มีหน้าบูต หน้าโฮม พอร์ทัลตั้งค่าพร้อมรหัสผ่าน อัปโหลด OTA และเส้นทางเสียงทดสอบ",
      href: "https://github.com/Vanterion/own-os",
    },
    {
      index: "02",
      year: "2026",
      title: "VANTERION VISION",
      meta: "C++ · Cloudflare",
      text: "เครื่องเล่นมีเดียที่แยกการรับไฟล์ออกจากการเล่นบนเครื่อง คลังอยู่บน R2 มีแกลเลอรี JPEG และแคชลง microSD",
      href: "https://github.com/Vanterion/OS-V2",
    },
    {
      index: "03",
      year: "2026",
      title: "Doomsday Desk",
      meta: "TypeScript · Web Audio",
      text: "เว็บนี้เอง สลับธีมหลักได้จากแผงตั้งค่า ฉาก Doomsday ขยับตามเพลงที่สังเคราะห์ในเบราว์เซอร์ และจำค่าที่เลือกไว้บนเครื่อง",
    },
  ],
  contactLabel: "05 — ติดต่อ",
  contactTitle: "ช่องทางตรง",
  contactNote: "ตอบจากอีเมลหรือ GitHub ได้เลย",
  mail: "wachirawitsrimek@gmail.com",
  github: "github.com/Vanterion",
  footer: "วชิรวิทย์ ศรีเมฆ · 2026",
  panelTheme: "ธีม",
  panelTrack: "แทร็ก",
  panelStore: "ที่เก็บ",
  panelIdle: "ยังไม่เล่น",
  storeValue: "ในเบราว์เซอร์นี้",
  configKicker: "แผงควบคุม",
  configTitle: "ตั้งค่าธีม",
  configLede: "ธีมหลักเปลี่ยนทั้งหน้าทันที ค่าถูกจำไว้ในเบราว์เซอร์นี้เท่านั้น ไม่มีบัญชีผู้ใช้",
  themes: [
    {
      id: "doomsday",
      name: "Doomsday",
      text: "ขอบฟ้า ตึกเงา เถ้าตก ถ่านลอย และเพลงสามแทร็ก",
    },
    {
      id: "signal",
      name: "Signal",
      text: "จอฟอสเฟอร์ เส้นออสซิลโลสโคป เงียบและอ่านง่าย",
    },
    {
      id: "vault",
      name: "Vault",
      text: "กระดาษเก็บเอกสาร เกรนกระดาษ ฝุ่นช้า ๆ",
    },
  ],
  accents: [
    { id: "ember", name: "ถ่าน" },
    { id: "hazard", name: "สัญญาณเตือน" },
    { id: "blood", name: "สนิมแดง" },
  ],
  accentTitle: "สีเน้นของ Doomsday",
  accentNote: "มีผลเมื่อธีมหลักเป็น Doomsday",
  ashTitle: "ฉากเคลื่อนไหว",
  ashOn: "เปิดเถ้าและถ่าน",
  ashOff: "ปิดฉากเคลื่อนไหว",
  musicTitle: "เพลง Doomsday",
  musicNote: "เสียงถูกสังเคราะห์สดในเบราว์เซอร์ เบราว์เซอร์จะยอมให้เล่นหลังมีการกดเท่านั้น",
  tracks: [
    { id: "siren", name: "ไซเรนขอบฟ้า", detail: "โดรนต่ำกับไซเรนที่กวาดช้า" },
    { id: "ash", name: "เถ้าถล่ม", detail: "เสียงลมกระดาษไหม้กับจังหวะทุ้ม" },
    { id: "broadcast", name: "สัญญาณสุดท้าย", detail: "รหัสสั้นบนคลื่นรบกวน" },
  ],
  volume: "ความดัง",
  loop: "วนซ้ำ",
  loopOn: "วนอยู่",
  loopOff: "เล่นรอบเดียว",
  langTitle: "ภาษา",
  reset: "คืนค่าเริ่มต้น",
  synthesized: "สังเคราะห์สด",
  prev: "แทร็กก่อน",
  next: "แทร็กถัดไป",
};

const en: Copy = {
  station: "DOOMSDAY DESK",
  navWork: "Work",
  navAbout: "About",
  navContact: "Contact",
  navConfig: "Theme",
  skip: "Skip to content",
  kicker: "Portfolio · Station 07",
  name: "Wachirawit Srimek",
  aka: "KUROZEN · VANTERION",
  lede: "Firmware for small screens, web pages that configure a device, and things that talk to the cloud. The theme of this site swaps in place, including a doomsday scene that can play music.",
  play: "Sound the siren",
  stop: "Stop music",
  openConfig: "Theme console",
  ticker: [
    "Ash is still falling",
    "The board still boots",
    "The theme swaps in place",
    "Music is synthesized here",
    "Settings stay on this device",
    "No licensed audio files",
  ],
  aboutLabel: "02 — About",
  aboutTitle: "Built around things you can hold",
  about: [
    "Wachirawit Srimek works as Kurozen, under the Vanterion account, on ESP32 boards, touchscreens, onboard audio, and the web pages that drive them.",
    "This site is the public desk. It carries the usual portfolio sections, plus a console that changes the whole theme. Doomsday has its own moving scene and a player that synthesizes sound live.",
  ],
  approachTitle: "How the work goes",
  approach: [
    "Start with something physical: a screen, a speaker, a port.",
    "Keep board-specific parts out of the core.",
    "Let settings change from a page instead of rebuilding the whole thing.",
  ],
  skillsLabel: "03 — Skills",
  skillsTitle: "Used on real boards",
  skills: [
    { name: "C++ / Arduino", detail: "ESP32 firmware in the Arduino framework and PlatformIO" },
    { name: "Display and touch", detail: "ILI9341, the 2.8-inch CYD panel, XPT2046 input" },
    { name: "Onboard audio", detail: "Amplifier path, volume scaling, a test tone" },
    { name: "Cloudflare", detail: "Workers and R2 as a device media library" },
    { name: "Config websites", detail: "On-device portals and pages that talk to hardware" },
    { name: "TypeScript", detail: "Interfaces, including this site" },
  ],
  workLabel: "04 — Work",
  workTitle: "Public source",
  workNote: "Status follows the public source. Not every path has been proven on a physical board yet.",
  projects: [
    {
      index: "01",
      year: "2026",
      title: "VANTERION OS",
      meta: "C++ · ESP32",
      text: "Firmware for the ESP32-2432S028: boot screen, home screen, a passworded setup portal, OTA upload, and a speaker test tone.",
      href: "https://github.com/Vanterion/own-os",
    },
    {
      index: "02",
      year: "2026",
      title: "VANTERION VISION",
      meta: "C++ · Cloudflare",
      text: "A media player that accepts files separately from playback. The library sits on R2, with a JPEG gallery and an SD cache.",
      href: "https://github.com/Vanterion/OS-V2",
    },
    {
      index: "03",
      year: "2026",
      title: "Doomsday Desk",
      meta: "TypeScript · Web Audio",
      text: "This site. The main theme changes from the console. The Doomsday scene moves with music synthesized in the browser, and the choice stays on this device.",
    },
  ],
  contactLabel: "05 — Contact",
  contactTitle: "Direct lines",
  contactNote: "Email or GitHub both reach the same desk.",
  mail: "wachirawitsrimek@gmail.com",
  github: "github.com/Vanterion",
  footer: "Wachirawit Srimek · 2026",
  panelTheme: "Theme",
  panelTrack: "Track",
  panelStore: "Stored",
  panelIdle: "Silent",
  storeValue: "On this browser",
  configKicker: "Console",
  configTitle: "Theme settings",
  configLede: "The main theme repaints the page at once. Values stay in this browser only. There is no account.",
  themes: [
    {
      id: "doomsday",
      name: "Doomsday",
      text: "Horizon, silhouette, falling ash, rising embers, three tracks",
    },
    {
      id: "signal",
      name: "Signal",
      text: "Phosphor screen, an oscilloscope line, quieter to read",
    },
    {
      id: "vault",
      name: "Vault",
      text: "Archive paper, grain, slow dust",
    },
  ],
  accents: [
    { id: "ember", name: "Ember" },
    { id: "hazard", name: "Hazard" },
    { id: "blood", name: "Rust red" },
  ],
  accentTitle: "Doomsday accent",
  accentNote: "Applies while the main theme is Doomsday",
  ashTitle: "Moving scene",
  ashOn: "Ash and embers on",
  ashOff: "Scene motion off",
  musicTitle: "Doomsday music",
  musicNote: "Sound is synthesized live. The browser only allows it after a click.",
  tracks: [
    { id: "siren", name: "Horizon siren", detail: "A low drone and a slow siren sweep" },
    { id: "ash", name: "Ashfall", detail: "Burnt-paper wind and a dull pulse" },
    { id: "broadcast", name: "Last broadcast", detail: "Short code over static" },
  ],
  volume: "Volume",
  loop: "Loop",
  loopOn: "Looping",
  loopOff: "Once",
  langTitle: "Language",
  reset: "Reset",
  synthesized: "Live synthesis",
  prev: "Previous track",
  next: "Next track",
};

export function copyOf(lang: Lang): Copy {
  return lang === "en" ? en : th;
}
