"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FolderOpen, MapPin, Play, X } from "lucide-react";
import { about } from "@/data/about";
import { site } from "@/data/site";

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
    <section className="mx-5 mt-4 flex flex-col items-center rounded-3xl border border-white/10 bg-[#0F172A]/70 px-6 py-7 text-center shadow-2xl backdrop-blur-xl">
      <div className="relative h-28 w-28 overflow-hidden rounded-full bg-gradient-to-br from-indigo-400 via-fuchsia-500 to-cyan-400 p-[2px] shadow-lg">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-[#0F172A]">
          <Image
            src="/images/jihad.png"
            alt={site.name}
            fill
            priority
            sizes="112px"
            className="object-cover object-top"
          />
        </div>
      </div>

      <h1 className="mt-5 text-3xl font-bold tracking-tight text-white">
        Hey, I&apos;m {site.name}
      </h1>

      <span className="mt-3 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-200">
        {site.designation}
      </span>

      <p className="mt-4 text-sm leading-relaxed text-white/70">{site.tagline}</p>

      <div className="mt-6 flex w-full flex-col gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIntro(true)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-400/50 bg-cyan-400/10 px-3 py-2.5 text-sm font-semibold text-cyan-200 active:scale-95"
          >
            <Play size={14} className="fill-cyan-200" />
            Play Intro
          </button>
          <a
            href="/resume/Resume-of-Jihad-Soyon.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center rounded-xl border border-white/15 px-3 py-2.5 text-sm font-semibold text-white/85 active:scale-95"
          >
            Resume
          </a>
        </div>
        <button
          type="button"
          onClick={() => onOpen("projects")}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-300 to-indigo-400 px-3 py-2.5 text-sm font-bold text-slate-900 active:scale-95"
        >
          <FolderOpen size={15} />
          Explore Work
        </button>
      </div>

      <p className="mt-5 flex items-center gap-1.5 text-xs text-white/55">
        <MapPin size={12} />
        Dhaka, Bangladesh · UTC+6
      </p>

      {intro && <IntroSheet onClose={() => setIntro(false)} />}
    </section>
  );
}