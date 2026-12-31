"use client";

import { useEffect, useState } from "react";
import AppContent from "@/components/os/AppContent";
import DesktopIcons from "@/components/os/DesktopIcons";
import DesktopEmptyState from "@/components/os/DesktopEmptyState";
import DesktopWidgets from "@/components/os/DesktopWidgets";
import Dock from "@/components/os/Dock";
import MobileHome from "@/components/os/MobileHome";
import OSWindow from "@/components/os/OSWindow";
import Spotlight from "@/components/os/Spotlight";
import TopBar from "@/components/os/TopBar";
import Wallpaper from "@/components/os/Wallpaper";
import { APPS, getApp } from "@/components/os/apps";
import { useIsMobile } from "@/components/os/useIsMobile";
import { useWindowManager } from "@/components/os/WindowManager";

const BOUNDS_TOP = 32;
const BOUNDS_BOTTOM = 96;
const ICON_SPACE = 150;
const MARGIN = 40;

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
  const isMobile = useIsMobile();
  const { windows, boundsRef, openWindow } = useWindowManager();
  const [layout, setLayout] = useState(null);
  const [spotlightOpen, setSpotlightOpen] = useState(false);

  // URL-এর ?open=xxx। যেমন /about → /?open=about
  // সঠিক id না হলে null থাকবে।
  const [requested, setRequested] = useState(null);
  const [urlRead, setUrlRead] = useState(false);

  useEffect(() => {
    const update = () => setLayout(buildLayout(window.innerWidth, window.innerHeight));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Page load-এ একবার URL পড়া
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("open");
    setRequested(APPS.some((a) => a.id === p) ? p : null);
    setUrlRead(true);
  }, []);

  // Desktop-এ load-এ window খোলা। ?open= থাকলে সেটা, না থাকলে About (sound ছাড়া)।
  // Mobile-এ এখানে কিছু হবে না।
  useEffect(() => {
    if (!urlRead || isMobile !== false) return;
    const id = requested ?? "about";
    openWindow(id, getApp(id).title, { silent: true });
  }, [urlRead, requested, isMobile, openWindow]);

  // Cmd+K / Ctrl+K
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

  // isMobile ও URL পড়া না হওয়া পর্যন্ত কিছু render হবে না
  if (isMobile === null || !urlRead) return null;

  if (isMobile) {
    return (
      <MobileHome
        projects={projects}
        caseStudies={caseStudies}
        initialOpen={requested}
      />
    );
  }

  return (
    <>
      <Wallpaper />
      <TopBar onSearch={() => setSpotlightOpen(true)} />

      <div ref={boundsRef} className="fixed inset-x-0 top-8 bottom-24 z-10 overflow-hidden">
        {!windows.some((w) => w.status === "open") && <DesktopEmptyState />}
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