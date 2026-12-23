"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import AppContent from "@/components/os/AppContent";
import Clock from "@/components/os/Clock";
import Wallpaper from "@/components/os/Wallpaper";
import { APPS, getApp } from "@/components/os/apps";
import { useWindowManager } from "@/components/os/WindowManager";

// Bottom dock-এর app
const DOCK_IDS = ["about", "projects", "skills", "contact"];

export default function MobileHome({ projects = [], caseStudies = {} }) {
  const { windows, closeWindow } = useWindowManager();
  const [activeId, setActiveId] = useState(null);

  // Mount-এর সময়ের windows state baseline হিসেবে রাখা হয়, যাতে আগের desktop window sheet খুলে না দেয়।
  const baseline = useRef(windows);

  // কোনো component openWindow() করলে (যেমন "View Projects") সেটা sheet হিসেবে খুলবে।
  // Window state থেকে সেটা সরিয়ে দেওয়া হয়, যাতে পরের বার আবার trigger হয়।
  useEffect(() => {
    if (windows === baseline.current) return;
    const open = windows.find((w) => w.status === "open");
    if (open) {
      setActiveId(open.id);
      closeWindow(open.id);
    }
  }, [windows, closeWindow]);

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden">
      <Wallpaper />

      {/* Status bar */}
      <div className="relative z-10 flex h-10 shrink-0 items-center justify-between px-5 pt-[env(safe-area-inset-top)] text-xs text-white/85">
        <span className="font-semibold text-white">jihad.os</span>
        <Clock />
      </div>

      {/* App grid */}
      <div className="relative z-10 grid flex-1 grid-cols-4 content-start gap-x-4 gap-y-6 px-5 pt-8">
        {APPS.map((app) => {
          const Icon = app.icon;
          return (
            <button
              key={app.id}
              type="button"
              onClick={() => setActiveId(app.id)}
              className="flex flex-col items-center gap-1.5"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-white/90 shadow-lg backdrop-blur-xl active:scale-95">
                <Icon size={26} />
              </span>
              <span className="text-center text-[11px] leading-tight text-white/85">{app.title}</span>
            </button>
          );
        })}
      </div>

      {/* Bottom dock */}
      <div className="relative z-10 flex justify-center px-4 pb-[calc(env(safe-area-inset-bottom)+12px)]">
        <nav className="flex gap-3 rounded-2xl border border-white/15 bg-white/10 px-3 py-2 shadow-2xl backdrop-blur-xl">
          {DOCK_IDS.map((id) => {
            const app = getApp(id);
            if (!app) return null;
            const Icon = app.icon;
            return (
              <button
                key={id}
                type="button"
                aria-label={`Open ${app.title}`}
                onClick={() => setActiveId(id)}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white/90 active:scale-95"
              >
                <Icon size={22} />
              </button>
            );
          })}
        </nav>
      </div>

      {/* Full-screen app sheet */}
      <AnimatePresence>
        {activeId && (
          <motion.div
            key="sheet"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="absolute inset-0 z-[80] flex flex-col bg-[#0B1220]/97 backdrop-blur-2xl"
          >
            <div className="flex h-12 shrink-0 items-center justify-between border-b border-white/10 px-3 pt-[env(safe-area-inset-top)]">
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="flex items-center gap-1 rounded-md px-2 py-1 text-sm text-cyan-300"
              >
                <ChevronLeft size={18} />
                Home
              </button>
              <p className="truncate text-sm font-medium text-white/85">{getApp(activeId)?.title}</p>
              <span className="w-14" />
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto">
              <AppContent id={activeId} projects={projects} caseStudies={caseStudies} />
            </div>

            <div className="flex h-6 shrink-0 items-end justify-center pb-2">
              <span className="h-1 w-32 rounded-full bg-white/40" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}