import { createRootRoute, HeadContent, Outlet, Scripts, useRouterState } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { AppFrame } from "@/components/frame";
import { PREFS_KEY, PrefsProvider } from "@/lib/prefs";
import appCss from "../styles.css?url";

const APP_NAME = "วชิรวิทย์ ศรีเมฆ — Doomsday Desk";

const BOOT = `(function(){try{var raw=localStorage.getItem(${JSON.stringify(PREFS_KEY)});if(!raw)return;var p=JSON.parse(raw);var t={doomsday:1,signal:1,vault:1};var a={ember:1,hazard:1,blood:1};var d=document.documentElement;if(t[p.theme])d.dataset.theme=p.theme;if(a[p.accent])d.dataset.accent=p.accent;d.dataset.ash=p.ash===false?"off":"on";if(p.lang==="en")d.lang="en";}catch(e){}})();`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "description", content: "พอร์ตโฟลิโอของวชิรวิทย์ ศรีเมฆ พร้อมแผงเปลี่ยนธีมและเพลง Doomsday" },
      { name: "theme-color", content: "#110d0a" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Noto+Serif+Thai:wght@500;600;700&family=Sarabun:wght@400;500;600&display=swap",
      },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const admin = path.startsWith("/admin");
  return (
    <html lang="th" data-admin={admin ? "on" : "off"} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <PrefsProvider>
            <AppFrame>
              <Outlet />
            </AppFrame>
          </PrefsProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
