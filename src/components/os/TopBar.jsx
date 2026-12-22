"use client";

import { BatteryFull, Search, Wifi } from "lucide-react";
import Clock from "@/components/os/Clock";
import { getApp } from "@/components/os/apps";
import { useWindowManager } from "@/components/os/WindowManager";

// File ar View Step 6 (Control Center) e active hobe. Ekhon shudhu menu label.
const menuLabels = ["File", "View"];
const menuApps = ["projects", "contact"];

export default function TopBar() {
  const { windows, focusedId, openWindow } = useWindowManager();
  const focused = windows.find((w) => w.id === focusedId);

  const openApp = (id) => {
    const app = getApp(id);
    if (app) openWindow(app.id, app.title);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-[70] flex h-8 items-center justify-between border-b border-white/10 bg-black/30 px-3 text-xs text-white/85 backdrop-blur-xl">
      {/* Left: brand + menu */}
      <div className="flex items-center gap-4">
        <span className="font-semibold tracking-tight text-white">jihad.os</span>
        <nav className="flex items-center gap-3">
          {menuLabels.map((label) => (
            <span key={label} className="cursor-default text-white/70 hover:text-white">
              {label}
            </span>
          ))}
          {menuApps.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => openApp(id)}
              className="text-white/70 transition hover:text-white"
            >
              {getApp(id)?.title}
            </button>
          ))}
        </nav>
      </div>

      {/* Center: focused window title */}
      <p className="pointer-events-none absolute left-1/2 -translate-x-1/2 truncate font-medium text-white/70">
        {focused?.title ?? "jihad.os"}
      </p>

      {/* Right: status, search, system icons, clock */}
      <div className="flex items-center gap-3">
        <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300 sm:inline-flex">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Available for Remote
        </span>

        {/* Cmd+K spotlight Step 7-e wire hobe */}
        <button
          type="button"
          aria-label="Search"
          className="flex h-6 w-6 items-center justify-center rounded-md text-white/80 transition hover:bg-white/10"
        >
          <Search size={14} />
        </button>
        <Wifi size={14} aria-hidden className="text-white/80" />
        <BatteryFull size={16} aria-hidden className="text-white/80" />
        <Clock />
      </div>
    </header>
  );
}