"use client";

export default function AppContent({ id }) {
  return (
    <div className="flex h-full items-center justify-center p-8 text-center">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">{id}</p>
        <p className="mt-2 text-sm text-white/70">Content comes in Step 4.</p>
      </div>
    </div>
  );
}