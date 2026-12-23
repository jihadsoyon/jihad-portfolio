


"use client";

import { Sparkles } from "lucide-react";
import { getApp } from "@/components/os/apps";

// ৫টা app এক সারিতে, AI orb মাঝখানে তাদের উপরে।
const SLOTS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

function DockItem({ id, label, onOpen }) {
  const app = getApp(id);
  if (!app) return null;
  const Icon = app.icon;
  return (
    <button
      type="button"
      aria-label={`Open ${app.title}`}
      onClick={() => onOpen(id)}
      className="flex flex-col items-center gap-1 text-white/80 active:scale-95"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
        <Icon size={18} />
      </span>
      <span className="whitespace-nowrap text-[10px] leading-none text-white/60">{label}</span>
    </button>
  );
}

export default function MobileDock({ onOpen, onAsk }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center pb-[env(safe-area-inset-bottom)]">
      <div className="pointer-events-auto relative h-32 w-full max-w-md">
        {/* Curved background */}
        <svg viewBox="0 0 400 128" preserveAspectRatio="none" className="absolute inset-0 h-full w-full drop-shadow-2xl" aria-hidden>
          <path
            d="M0 56 Q200 20 400 56 L400 128 L0 128 Z"
            fill="rgba(15,23,42,0.94)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <nav className="absolute inset-x-0 bottom-0 grid grid-cols-5 items-end px-3 pb-2">
          {SLOTS.map((slot) => (
            <div key={slot.id} className="flex justify-center">
              <DockItem id={slot.id} label={slot.label} onOpen={onOpen} />
            </div>
          ))}
        </nav>

        {/* Center AI orb */}
        <button
          type="button"
          onClick={onAsk}
          aria-label="Ask AI"
          className="absolute left-1/2 top-0 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 via-indigo-400 to-fuchsia-500 text-slate-900 shadow-[0_0_24px_rgba(34,211,238,0.45)] active:scale-95"
        >
          <Sparkles size={22} />
        </button>
      </div>
    </div>
  );
}