"use client";

import { Braces, FileText, Film } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import { getApp } from "@/components/os/apps";
import { useWindowManager } from "@/components/os/WindowManager";
import { site } from "@/data/site";

const shortcuts = [
  { key: "resume", label: "Resume_2026.pdf", icon: FileText, href: "/resume/Resume-of-Jihad-Soyon.pdf" },
  { key: "intro", label: "Intro_Video.mp4", icon: Film, action: "about" },
  { key: "stack", label: "Tech_Stack.json", icon: Braces, action: "skills" },
  { key: "github", label: "GitHub_Profile", icon: Github, href: site.github },
];

export default function DesktopIcons() {
  const { openWindow } = useWindowManager();

  const onClick = (s) => {
    if (s.href) {
      window.open(s.href, "_blank", "noopener,noreferrer");
      return;
    }
    const app = getApp(s.action);
    if (app) openWindow(app.id, app.title);
  };

  return (
    <ul className="absolute right-4 top-4 flex flex-col items-center gap-5">
      {shortcuts.map((s) => {
        const Icon = s.icon;
        return (
          <li key={s.key}>
            <button
              type="button"
              onClick={() => onClick(s)}
              className="group flex w-28 flex-col items-center gap-1.5 rounded-lg p-2 text-center transition hover:bg-white/10"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white/90 shadow-lg transition group-hover:scale-105">
                <Icon size={26} />
              </span>
              <span className="font-mono text-[11px] leading-tight text-white/85 drop-shadow">
                {s.label}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}