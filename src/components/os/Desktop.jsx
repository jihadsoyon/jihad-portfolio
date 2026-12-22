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

const BOUNDS_TOP = 32; // TopBar-er height (h-8)
const BOUNDS_BOTTOM = 96; // Dock-er upor space
const ICON_SPACE = 200; // Right side desktop icons-er jonno jaga
const SIDE_W = 400; // Projects window-er width

// Screen size onujayi window-er position ar size
function buildLayout(vw, vh) {
  const areaH = Math.max(420, vh - BOUNDS_TOP - BOUNDS_BOTTOM);

  // Projects: left column, full height
  const projects = { x: 16, y: 16, width: SIDE_W, height: areaH - 32 };

  // About: right of Projects, bado size
  let aboutX = projects.x + SIDE_W + 16;
  let aboutW = Math.min(1080, vw - aboutX - ICON_SPACE);
  if (aboutW < 640) {
    // Chhoto screen-e About ekai bhalo dekhabe
    aboutX = 16;
    aboutW = Math.max(560, vw - 16 - ICON_SPACE);
  }
  const about = {
    x: aboutX,
    y: Math.max(16, (areaH - Math.min(680, areaH - 32)) / 2),
    width: aboutW,
    height: Math.min(680, areaH - 32),
  };

  // Baki app: center-e
  const centerW = Math.min(720, vw - 240);
  const centerH = Math.min(560, areaH - 64);
  const center = {
    x: Math.max(16, (vw - centerW) / 2 - 80),
    y: Math.max(16, (areaH - centerH) / 2),
    width: centerW,
    height: centerH,
  };

  return {
    projects,
    about,
    skills: center,
    services: center,
    terminal: center,
    contact: center,
  };
}

export default function Desktop() {
  const { windows, boundsRef, openWindow } = useWindowManager();
  const [layout, setLayout] = useState(null);

  useEffect(() => {
    const update = () => setLayout(buildLayout(window.innerWidth, window.innerHeight));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Page load-e Projects (left) ar About_Me.md (right) khola thakbe
  useEffect(() => {
    openWindow("projects", "Projects");
    openWindow("about", "About_Me.md");
  }, [openWindow]);

  return (
    <>
      <Wallpaper />
      <TopBar />

      <div ref={boundsRef} className="fixed inset-x-0 top-8 bottom-24 z-10">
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
                <AppContent id={app.id} />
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