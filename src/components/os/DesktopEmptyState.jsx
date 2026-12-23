"use client";

import Image from "next/image";

// রং সব CSS variable থেকে আসে (globals.css), তাই Control Center-এর theme বদলালে এটাও বদলাবে।
export default function DesktopEmptyState() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        background: `radial-gradient(ellipse at 50% 45%, var(--es-glow), transparent 55%), linear-gradient(135deg, var(--es-bg-top) 0%, var(--es-bg-bottom) 100%)`,
      }}
    >
      {/* Perspective floor grid */}
      <div className="absolute inset-0" style={{ perspective: 700 }}>
        <div
          className="absolute -left-1/2 -right-1/2 bottom-0 h-[70%]"
          style={{
            transform: "rotateX(62deg)",
            transformOrigin: "bottom",
            backgroundImage: `linear-gradient(var(--es-grid) 1px, transparent 1px), linear-gradient(90deg, var(--es-grid) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
            maskImage: "linear-gradient(to top, #000 20%, transparent 90%)",
            WebkitMaskImage: "linear-gradient(to top, #000 20%, transparent 90%)",
          }}
        />
      </div>

      {/* JS neural sphere: theme অনুযায়ী filter */}
      <div className="absolute left-1/2 top-1/2 w-[min(80%,760px)] -translate-x-1/2 -translate-y-1/2">
        <Image
          src="/images/javascript-world.png"
          alt=""
          width={800}
          height={401}
          sizes="(min-width: 1024px) 760px, 80vw"
          className="h-auto w-full object-contain transition-[filter] duration-500"
          style={{ filter: "var(--es-sphere-filter)" }}
        />
      </div>

      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[11px] text-white/45">
        Open an app from the dock below
      </p>
    </div>
  );
}