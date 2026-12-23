"use client";

import { Sparkles } from "lucide-react";
import { getApp } from "@/components/os/apps";

// Left 2, center orb, right 2। Grid 5 column-এ তাই সব icon সমান দূরত্বে বসবে।
const SLOTS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  null,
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
      className="flex flex-col items-center gap-1.5 text-white/80 active:scale-95"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
        <Icon size={20} />
      </span>
      <span className="whitespace-nowrap text-[10px] leading-none text-white/60">{label}</span>
    </button>
  );
}

export default function MobileDock({ onOpen, onAsk }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center pb-[env(safe-area-inset-bottom)]">
      <div className="pointer-events-auto relative h-28 w-full max-w-md">
        {/* Curved background */}
        <svg
          viewBox="0 0 400 112"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full drop-shadow-2xl"
          aria-hidden
        >
          <path
            d="M0 44 Q200 6 400 44 L400 112 L0 112 Z"
            fill="rgba(15,23,42,0.92)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Icons: নিচে align, সমান column */}
        <nav className="absolute inset-x-0 bottom-0 grid h-20 grid-cols-5 items-end px-3 pb-3">
          {SLOTS.map((slot, i) =>
            slot ? (
              <div key={slot.id} className="flex justify-center">
                <DockItem id={slot.id} label={slot.label} onOpen={onOpen} />
              </div>
            ) : (
              <div key={`spacer-${i}`} />
            )
          )}
        </nav>

        {/* Center AI orb: arc-এর উপরে বসবে */}
        <button
          type="button"
          onClick={onAsk}
          aria-label="Ask AI"
          className="absolute left-1/2 top-0 flex h-16 w-16 -translate-x-1/2 -translate-y-1/3 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 via-indigo-400 to-fuchsia-500 text-slate-900 shadow-[0_0_30px_rgba(34,211,238,0.45)] active:scale-95"
        >
          <Sparkles size={24} />
        </button>
      </div>
    </div>
  );
}