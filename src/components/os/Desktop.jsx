"use client";

import { useEffect } from "react";
import AppContent from "@/components/os/AppContent";
import DesktopIcons from "@/components/os/DesktopIcons";
import Dock from "@/components/os/Dock";
import OSWindow from "@/components/os/OSWindow";
import TopBar from "@/components/os/TopBar";
import Wallpaper from "@/components/os/Wallpaper";
import { APPS } from "@/components/os/apps";
import { useWindowManager } from "@/components/os/WindowManager";

export default function Desktop() {
  const { boundsRef, openWindow } = useWindowManager();

  // Page load-e Projects (left) ar About_Me.md (right) khola thakbe
  useEffect(() => {
    openWindow("projects", "Projects");
    openWindow("about", "About_Me.md");
  }, [openWindow]);

  return (
    <>
      <Wallpaper />
      <TopBar />

      {/* Window-gulo ei area-r bhitore drag korbe */}
      <div ref={boundsRef} className="fixed inset-x-0 top-8 bottom-24 z-10">
        <DesktopIcons />
        {APPS.map((app) => (
          <OSWindow
            key={app.id}
            id={app.id}
            title={app.title}
            x={app.x}
            y={app.y}
            width={app.width}
            height={app.height}
          >
            <AppContent id={app.id} />
          </OSWindow>
        ))}
      </div>

      <Dock />
    </>
  );
}