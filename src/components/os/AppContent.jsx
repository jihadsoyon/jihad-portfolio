"use client";

import AboutContent from "@/components/os/AboutContent";

export default function AppContent({ id }) {
  if (id === "about") return <AboutContent />;

  return (
    <div className="flex h-full items-center justify-center p-8 text-center">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">{id}</p>
        <p className="mt-2 text-sm text-white/70">Content comes in a later step.</p>
      </div>
    </div>
  );
}