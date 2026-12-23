"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FolderOpen, MapPin, Play, X } from "lucide-react";
import { about } from "@/data/about";
import { site } from "@/data/site";
import { createPortal } from "react-dom";

function IntroSheet({ onClose }) {
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4">
      <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0F172A]">
        <div className="flex h-10 items-center justify-between border-b border-white/10 px-4">
          <p className="font-mono text-xs text-white/70">Intro_Video.mp4</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="flex h-7 w-7 items-center justify-center rounded-md text-white/70"
          >
            <X size={16} />
          </button>
        </div>
        <div className="aspect-video bg-black">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${about.youtubeId}?autoplay=1&rel=0`}
            title={site.name}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}

export default function MobileHero({ onOpen }) {
  const [intro, setIntro] = useState(false);

  useEffect(() => {
    if (!intro) return;
    const onKey = (e) => e.key === "Escape" && setIntro(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [intro]);

  return (
    <section className="flex h-full w-full justify-center flex-col items-center rounded-3xl border border-white/10 bg-[#0F172A]/70 px-5 py-4 text-center shadow-2xl backdrop-blur-xl">
      <div className="relative h-20 w-20 overflow-hidden rounded-full bg-gradient-to-br from-indigo-400 via-fuchsia-500 to-cyan-400 p-[2px]">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-[#0F172A]">
          <Image
            src="/images/jihad.png"
            alt={site.name}
            fill
            priority
            sizes="80px"
            className="object-cover object-top"
          />
        </div>
      </div>

      <h1 className="mt-3 text-2xl font-bold tracking-tight text-white">Hey, I&apos;m {site.name}</h1>

      <span className="mt-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-200">
        {site.designation}
      </span>

      <div className="mt-4 grid w-full grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setIntro(true)}
          className="flex items-center justify-center gap-2 rounded-xl border border-cyan-400/50 bg-cyan-400/10 py-2 text-xs font-semibold text-cyan-200 active:scale-95"
        >
          <Play size={13} className="fill-cyan-200" />
          Play Intro
        </button>
        <a
          href="/resume/Resume-of-Jihad-Soyon.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded-xl border border-white/15 py-2 text-xs font-semibold text-white/85 active:scale-95"
        >
          Resume
        </a>
        <button
          type="button"
          onClick={() => onOpen("projects")}
          className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-300 to-indigo-400 py-2 text-xs font-bold text-slate-900 active:scale-95"
        >
          <FolderOpen size={14} />
          Explore Work
        </button>
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-white/55">
        <MapPin size={11} />
        Dhaka, Bangladesh · UTC+6
      </p>

      {intro && createPortal(<IntroSheet onClose={() => setIntro(false)} />, document.body)}
    </section>
  );
}