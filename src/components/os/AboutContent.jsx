"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Download, FolderOpen, Play, ShieldCheck, X, Zap } from "lucide-react";
import AlbumSlider from "@/components/home/AlbumSlider";
import { useWindowManager } from "@/components/os/WindowManager";
import { about } from "@/data/about";
import { aboutStory } from "@/data/aboutStory";
import { site } from "@/data/site";

const valueIcons = { code: Code2, zap: Zap, shield: ShieldCheck };

const thumbnail = `https://i.ytimg.com/vi/${about.youtubeId}/hqdefault.jpg`;

function IntroModal({ videoId, title, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.96, y: 8 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 8 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#0F172A] shadow-2xl"
      >
        <div className="flex h-10 items-center justify-between border-b border-white/10 px-4">
          <p className="font-mono text-xs text-white/70">Intro_Video.mp4</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="flex h-7 w-7 items-center justify-center rounded-md text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>
        <div className="aspect-video bg-black">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function AboutContent() {
  const { openWindow } = useWindowManager();
  const [videoOpen, setVideoOpen] = useState(false);
  const closeVideo = () => setVideoOpen(false);

  return (
    <div className="space-y-6 p-5 text-white/85">
      {/* Top: photo album + identity */}
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
        <div className="w-44 shrink-0">
          <AlbumSlider />
        </div>

        <div className="min-w-0 flex-1 space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Available for Remote
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-white">{site.name}</h2>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">{site.designation}</p>
          <p className="text-sm leading-relaxed text-white/70">{site.tagline}</p>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => openWindow("projects", "Projects")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-1.5 text-xs font-semibold text-slate-900 transition hover:brightness-110"
            >
              <FolderOpen size={14} />
              View Projects
            </button>
            <a
              href="/resume/Resume-of-Jihad-Soyon.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/85 transition hover:bg-white/10"
            >
              <Download size={14} />
              Resume
            </a>
          </div>
        </div>
      </div>

      {/* Intro video: thumbnail opens modal player */}
      <button
        type="button"
        onClick={() => setVideoOpen(true)}
        className="group relative block w-full overflow-hidden rounded-xl border border-white/10"
        aria-label="Watch intro video"
      >
        <img
          src={thumbnail}
          alt={`${site.name} intro video thumbnail`}
          loading="lazy"
          className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white shadow-xl transition group-hover:scale-110">
            <Play size={22} className="translate-x-0.5 fill-white" />
          </span>
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
          Watch Intro Video
        </span>
      </button>

      {/* Bio */}
      <section className="space-y-2">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50"># About</h3>
        {about.paragraphs.map((p, i) => (
          <p key={i} className="text-sm leading-relaxed text-white/75">
            {p}
          </p>
        ))}
      </section>

      {/* Stats */}
      <section className="grid grid-cols-3 gap-2">
        {aboutStory.stats.map((s) => (
          <div key={s.en} className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
            <p className="text-xl font-bold text-white">
              {s.value}
              {s.suffix}
            </p>
            <p className="mt-0.5 text-[11px] leading-tight text-white/55">{s.en}</p>
          </div>
        ))}
      </section>

      {/* Timeline */}
      <section className="space-y-3">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50"># Journey</h3>
        <ol className="relative ml-1.5 space-y-4 border-l border-white/15 pl-5">
          {aboutStory.journey.map((item) => (
            <li key={item.period} className="relative">
              <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-cyan-400 ring-4 ring-[#0F172A]" />
              <p className="font-mono text-[11px] text-cyan-300">{item.period}</p>
              <p className="mt-0.5 text-sm font-semibold text-white">{item.title.en}</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">{item.text.en}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Values */}
      <section className="space-y-3">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50"># Principles</h3>
        <ul className="grid gap-2 sm:grid-cols-3">
          {aboutStory.values.map((v) => {
            const Icon = valueIcons[v.icon] ?? Code2;
            return (
              <li key={v.icon} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
                <Icon size={16} className="shrink-0 text-cyan-300" />
                <span className="text-xs text-white/80">{v.title.en}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3 text-xs leading-relaxed text-white/75">
        {aboutStory.currently.en}
      </p>

      <AnimatePresence>
        {videoOpen && (
          <IntroModal videoId={about.youtubeId} title={site.name} onClose={closeVideo} />
        )}
      </AnimatePresence>
    </div>
  );
}