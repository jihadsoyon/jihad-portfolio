"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BatteryFull, Check, Volume2, VolumeX, Wifi } from "lucide-react";
import {
  OS_THEMES,
  applyTheme,
  getSound,
  getTheme,
  setSound,
  setTheme,
} from "@/components/os/osSettings";

export default function ControlCenter() {
  const [open, setOpen] = useState(false);
  const [theme, setThemeState] = useState("midnight");
  const [sound, setSoundState] = useState(false);
  const ref = useRef(null);

  // Page load-এ saved theme ও sound setting পড়বে
  useEffect(() => {
    const t = getTheme();
    applyTheme(t);
    setThemeState(t);
    setSoundState(getSound());
  }, []);

  // বাইরে click বা Escape চাপলে বন্ধ
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pickTheme = (id) => {
    setTheme(id);
    setThemeState(id);
  };

  const toggleSound = () => {
    const next = !sound;
    setSound(next);
    setSoundState(next);
    if (next) playClick();
  };

  return (
    <div ref={ref} className="relative flex items-center">
      <button
        type="button"
        aria-label="Control Center"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-md px-1.5 py-0.5 text-white/80 transition hover:bg-white/10"
      >
        <Wifi size={14} aria-hidden />
        <BatteryFull size={16} aria-hidden />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full z-[80] mt-2 w-60 rounded-2xl border border-white/15 bg-[#0F172A]/90 p-3 text-white/85 shadow-2xl backdrop-blur-2xl"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">Theme</p>
            <div className="mt-2 space-y-1">
              {OS_THEMES.map((t) => {
                const active = theme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => pickTheme(t.id)}
                    aria-pressed={active}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs transition ${active ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10"
                      }`}
                  >
                    {t.label}
                    {active && <Check size={13} className="text-cyan-300" />}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={sound}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs text-white/80 transition hover:bg-white/10"
              >
                <span className="flex items-center gap-2">
                  {sound ? <Volume2 size={14} /> : <VolumeX size={14} />}
                  UI sound
                </span>
                <span className={`font-mono text-[10px] ${sound ? "text-emerald-300" : "text-white/40"}`}>
                  {sound ? "ON" : "OFF"}
                </span>
              </button>
              <p className="mt-1 px-3 text-[10px] text-white/35">Off by default. Soft click on dock.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}