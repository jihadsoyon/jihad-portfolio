"use client";

import { useEffect, useState } from "react";
import AppContent from "@/components/os/AppContent";
import DesktopIcons from "@/components/os/DesktopIcons";
import Dock from "@/components/os/Dock";
import OSWindow from "@/components/os/OSWindow";
import Spotlight from "@/components/os/Spotlight";
import TopBar from "@/components/os/TopBar";
import Wallpaper from "@/components/os/Wallpaper";
import { APPS } from "@/components/os/apps";
import { useWindowManager } from "@/components/os/WindowManager";
import DesktopWidgets from "@/components/os/DesktopWidgets";

const BOUNDS_TOP = 32; // TopBar height
const BOUNDS_BOTTOM = 96; // Dock-er upor space
const ICON_SPACE = 150; // Right side desktop icons-er jonno jaga
const MARGIN = 40; // Window-er chaper dike faka jaga

// Window ta area-r moddhe boro hoye bosbe, maximum size-er seemai thakbe
function centered(areaW, areaH, maxW, maxH) {
  const width = Math.min(maxW, areaW - MARGIN * 2);
  const height = Math.min(maxH, areaH - MARGIN * 2);
  return {
    x: Math.max(16, (areaW - width) / 2),
    y: Math.max(16, (areaH - height) / 2),
    width,
    height,
  };
}

function buildLayout(vw, vh) {
  const areaW = Math.max(600, vw - ICON_SPACE);
  const areaH = Math.max(480, vh - BOUNDS_TOP - BOUNDS_BOTTOM);

  return {
    about: centered(areaW, areaH, 1240, 780),
    projects: centered(areaW, areaH, 1120, 740),
    skills: centered(areaW, areaH, 1240, 800),
    services: centered(areaW, areaH, 1400, 820),
    terminal: centered(areaW, areaH, 1100, 680),
    contact: centered(areaW, areaH, 1240, 720),
  };
}

export default function Desktop({ projects = [], caseStudies = {} }) {
  const { windows, boundsRef, openWindow } = useWindowManager();
  const [layout, setLayout] = useState(null);
  const [spotlightOpen, setSpotlightOpen] = useState(false);

  useEffect(() => {
    const update = () => setLayout(buildLayout(window.innerWidth, window.innerHeight));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Page load-e shudhu About khola thakbe (sound chhara)
  useEffect(() => {
    openWindow("about", "About_Me.md", { silent: true });
  }, [openWindow]);

  // Cmd+K (Mac) / Ctrl+K (Windows) diye Spotlight toggle
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpotlightOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Wallpaper />
      <TopBar onSearch={() => setSpotlightOpen(true)} />

      <div ref={boundsRef} className="fixed inset-x-0 top-8 bottom-24 z-10 overflow-hidden">
        <DesktopIcons />
        <DesktopWidgets />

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

      <Spotlight
        open={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
        projects={projects}
      />
    </>
  );
}