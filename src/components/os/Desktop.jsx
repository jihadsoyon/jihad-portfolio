"use client";

import { useEffect, useState } from "react";
import AppContent from "@/components/os/AppContent";
import DesktopIcons from "@/components/os/DesktopIcons";
import Dock from "@/components/os/Dock";
import OSWindow from "@/components/os/OSWindow";
import TopBar from "@/components/os/TopBar";
import Wallpaper from "@/components/os/Wallpaper";
import { APPS } from "@/components/os/apps";
import { useWindowManager } from "@/components/os/WindowManager";

const BOUNDS_TOP = 32; // TopBar height
const BOUNDS_BOTTOM = 96; // Dock-er upor space
const ICON_SPACE = 200; // Right side desktop icons-er jonno jaga

// Ekta window center-e bosbe, screen-er size onujayi shrink korbe
function centered(areaW, areaH, w, h) {
  const width = Math.min(w, areaW - 32);
  const height = Math.min(h, areaH - 32);
  return {
    x: Math.max(16, (areaW - width) / 2),
    y: Math.max(16, (areaH - height) / 2),
    width,
    height,
  };
}

function buildLayout(vw, vh) {
  const areaW = Math.max(480, vw - ICON_SPACE);
  const areaH = Math.max(420, vh - BOUNDS_TOP - BOUNDS_BOTTOM);

  return {
    about: centered(areaW, areaH, 1040, 660),
    projects: centered(areaW, areaH, 760, 620),
    skills: centered(areaW, areaH, 720, 560),
    services: centered(areaW, areaH, 720, 560),
    terminal: centered(areaW, areaH, 720, 480),
    contact: centered(areaW, areaH, 600, 520),
  };
}

export default function Desktop({ projects = [], caseStudies = {} }) {
  const { windows, boundsRef, openWindow } = useWindowManager();
  const [layout, setLayout] = useState(null);

  useEffect(() => {
    const update = () => setLayout(buildLayout(window.innerWidth, window.innerHeight));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Page load-e shudhu About khola thakbe
  useEffect(() => {
    openWindow("about", "About_Me.md");
  }, [openWindow]);

  return (
    <>
      <Wallpaper />
      <TopBar />

      <div ref={boundsRef} className="fixed inset-x-0 top-8 bottom-24 z-10 overflow-hidden">
        <DesktopIcons />

        {layout &&
          APPS.map((app) => {
            const b = layout[app.id];
            if (!b) return null;
            return (
              <OSWindow
                key={app.id}
                id={app.id}
                title={app.title}
                x={b.x}
                y={b.y}
                width={b.width}
                height={b.height}
              >
                <AppContent id={app.id} projects={projects} caseStudies={caseStudies} />
              </OSWindow>
            );
          })}

        {windows.length === 0 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-center backdrop-blur-xl">
              <p className="text-sm font-medium text-white/85">All windows are closed</p>
              <p className="mt-1 text-xs text-white/50">Open an app from the dock below.</p>
            </div>
          </div>
        )}
      </div>

      <Dock />
    </>
  );
}