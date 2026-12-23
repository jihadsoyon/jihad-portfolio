
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, Search } from "lucide-react";
import AppContent from "@/components/os/AppContent";
import Clock from "@/components/os/Clock";
import ControlCenter from "@/components/os/ControlCenter";
import MobileCarousel from "@/components/os/MobileCarousel";
import MobileDock from "@/components/os/MobileDock";
import MobileHero from "@/components/os/MobileHero";
import Spotlight from "@/components/os/Spotlight";
import Wallpaper from "@/components/os/Wallpaper";
import { getApp } from "@/components/os/apps";
import { playClick } from "@/components/os/osSettings";
import { useWindowManager } from "@/components/os/WindowManager";

export default function MobileHome({ projects = [], caseStudies = {} }) {
  const { windows, closeWindow } = useWindowManager();
  const [activeId, setActiveId] = useState(null);
  const [askOpen, setAskOpen] = useState(false);
  const baseline = useRef(windows);

  useEffect(() => {
    if (windows === baseline.current) return;
    const open = windows.find((w) => w.status === "open");
    if (open) {
      setActiveId(open.id);
      closeWindow(open.id);
    }
  }, [windows, closeWindow]);

  // Dock থেকে খুললে click sound (Sound ON থাকলে)
  const prevId = useRef(activeId);
  useEffect(() => {
    if (prevId.current === activeId) return;
    prevId.current = activeId;
    playClick();
  }, [activeId]);

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden">
      <Wallpaper />

      {/* pb = dock-এর জায়গা */}
      <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col pb-[calc(8rem+env(safe-area-inset-bottom))] pt-[max(env(safe-area-inset-top),12px)]">
        {/* Header: z-30 যাতে theme panel নিচের card-এর উপরে থাকে */}
        <header className="relative z-30 mx-3 flex shrink-0 items-center justify-between rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/85 backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">jihad.os</span>
            <span className="hidden items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 min-[380px]:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              LIVE
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Clock />
            <button
              type="button"
              aria-label="Search"
              onClick={() => setAskOpen(true)}
              className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 active:scale-95"
            >
              <Search size={14} />
            </button>
            <ControlCenter />
          </div>
        </header>

        {/* বাকি content মাঝখানে; ছোট screen-এ scroll হবে */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <div className="my-auto flex w-full shrink-0 flex-col gap-4 py-4">
            <MobileHero onOpen={setActiveId} />
            <MobileCarousel projects={projects} onOpen={setActiveId} />
          </div>
        </div>
      </div>

            <MobileDock onOpen={setActiveId} onAsk={() => setAskOpen(true)} />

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
          </motion.div>
        )}
      </AnimatePresence>

      <Spotlight open={askOpen} onClose={() => setAskOpen(false)} projects={projects} />
    </div>
  );
}