"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Globe, Play } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import { PROJECT_REQUEST_EVENT, takeProjectRequest } from "@/components/os/projectRequest";

const FEATURED = "Featured";
const ALL = "All";

// Carousel-er position. Center card sob-ar upore, side card pichone.
const POSE = {
  center: { x: "0%", scale: 1, opacity: 1, zIndex: 30, rotateY: 0 },
  right: { x: "100%", scale: 0.8, opacity: 0.55, zIndex: 20, rotateY: -12 },
  left: { x: "-100%", scale: 0.8, opacity: 0.55, zIndex: 20, rotateY: 12 },
  hidden: { x: "0%", scale: 0.6, opacity: 0, zIndex: 0, rotateY: 0 },
};

const pad = (n) => String(n).padStart(2, "0");

function Cover({ project, sizes }) {
  if (project.image) {
    return <Image src={project.image} alt={project.title} fill sizes={sizes} className="object-cover" />;
  }
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500/40 to-cyan-400/30 text-5xl">
      {project.emoji ?? "💻"}
    </div>
  );
}

function Chip({ children }) {
  return (
    <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-white/75">
      {children}
    </span>
  );
}

function Carousel({ projects, index, onIndex }) {
  const n = projects.length;

  return (
    <div className="relative h-[340px] overflow-hidden [perspective:1000px]">
      {projects.map((p, i) => {
        const offset = (i - index + n) % n;
        const pose =
          offset === 0
            ? POSE.center
            : offset === 1
              ? POSE.right
              : offset === n - 1
                ? POSE.left
                : POSE.hidden;
        const isCenter = offset === 0;

        return (
          <motion.button
            key={p.slug}
            type="button"
            animate={pose}
            transition={{ type: "spring", stiffness: 220, damping: 26 }}
            onClick={() => !isCenter && onIndex(i)}
            aria-label={isCenter ? `${p.title} (selected)` : `Show ${p.title}`}
            style={{ pointerEvents: offset > 1 && offset < n - 1 ? "none" : "auto" }}
            className={`absolute left-1/2 top-0 h-full w-[44%] max-w-[300px] -translate-x-1/2 overflow-hidden rounded-xl border bg-black/40 shadow-2xl ${isCenter ? "border-cyan-400/50" : "border-white/10"
              }`}
          >
            <div className="relative h-full w-full">
              <Cover project={p} sizes="300px" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            </div>
            {!isCenter && (
              <span className="absolute inset-x-0 bottom-0 truncate bg-black/60 px-2 py-1.5 text-left text-[11px] font-semibold text-white">
                {p.title}
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}

function Detail({ project, onLaunch }) {
  const tech = project.tech ?? [];
  const metrics = project.metrics ?? [];

  return (
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate text-lg font-bold text-white">{project.title}</h2>
          <p className="truncate text-xs text-cyan-300">{project.subtitle ?? project.role}</p>
        </div>
        {project.live && (
          <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
            Live
          </span>
        )}
      </div>

      {project.description && (
        <p className="line-clamp-2 text-xs leading-relaxed text-white/65">{project.description}</p>
      )}

      {tech.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tech.slice(0, 6).map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
      )}

      {metrics.length > 0 && (
        <p className="text-[11px] text-white/55">{metrics.slice(0, 3).join("  ·  ")}</p>
      )}

      <div className="flex flex-wrap gap-2 pt-1">
        <button
          type="button"
          onClick={onLaunch}
          className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-slate-900 transition hover:brightness-110"
        >
          Launch Case Study
          <ArrowUpRight size={14} />
        </button>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white/85 transition hover:bg-white/10"
          >
            <Globe size={14} />
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}

function VideoBlock({ videoId, title, thumbnail }) {
  const [playing, setPlaying] = useState(false);
  const cover = thumbnail || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  if (playing) {
    return (
      <div className="aspect-video overflow-hidden rounded-xl border border-white/10 bg-black">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title} walkthrough`}
      className="group relative block aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black"
    >
      <img src={cover} alt={title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white shadow-xl">
          <Play size={22} className="translate-x-0.5 fill-white" />
        </span>
      </span>
    </button>
  );
}

function CaseStudy({ project, body, onBack }) {
  const tech = project.tech ?? [];
  const metrics = project.metrics ?? [];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/85 transition hover:bg-white/10"
        >
          <ArrowLeft size={13} />
          Back to Projects
        </button>
        <p className="truncate font-mono text-[11px] text-white/50">
          projects / {project.title.toLowerCase()}
        </p>
      </div>

      <div className="grid gap-6 @2xl:grid-cols-2">
        <div className="min-w-0 space-y-4">
          {project.video ? (
            <VideoBlock videoId={project.video} title={project.title} thumbnail={project.thumbnail} />
          ) : (
            <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-black/40">
              <Cover project={project} sizes="(min-width: 672px) 320px, 90vw" />
            </div>
          )}

          {metrics.length > 0 && (
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">Key Metrics</p>
              <p className="mt-2 text-xs leading-relaxed text-white/75">{metrics.join("  ·  ")}</p>
            </div>
          )}
        </div>

        <div className="min-w-0 space-y-5">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">{project.title}</h2>
            {project.subtitle && <p className="mt-1 text-sm text-cyan-300">{project.subtitle}</p>}
          </div>

          {project.description && (
            <p className="text-sm leading-relaxed text-white/70">{project.description}</p>
          )}

          {tech.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tech.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          )}

          {body && (
            <div className="space-y-3 text-sm leading-relaxed text-white/70 [&_a]:text-cyan-300 [&_a]:underline [&_h2]:mt-4 [&_h2]:text-sm [&_h2]:font-semibold [&_h2]:text-white [&_li]:ml-5 [&_li]:list-disc [&_li]:marker:text-cyan-300">
              {body}
            </div>
          )}

          <div className="flex flex-wrap gap-2 pt-1">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-slate-900 transition hover:brightness-110"
              >
                <Globe size={14} />
                Live Demo
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white/85 transition hover:bg-white/10"
              >
                <Github size={14} />
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsContent({ projects = [], caseStudies = {} }) {

  const [filter, setFilter] = useState(FEATURED);
  const [index, setIndex] = useState(0);
  const [activeSlug, setActiveSlug] = useState(null);
  // Mobile card থেকে নির্দিষ্ট project খুলতে বলা হলে
  useEffect(() => {
    const apply = () => {
      const slug = takeProjectRequest();
      if (slug) setActiveSlug(slug);
    };
    apply();
    window.addEventListener(PROJECT_REQUEST_EVENT, apply);
    return () => window.removeEventListener(PROJECT_REQUEST_EVENT, apply);
  }, []);

  const tabs = useMemo(() => {
    const roles = [...new Set(projects.map((p) => p.role).filter(Boolean))];
    return [FEATURED, ...roles, ALL];
  }, [projects]);

  const list = useMemo(() => {
    if (filter === ALL) return projects;
    if (filter === FEATURED) {
      const featured = projects.filter((p) => p.featured);
      return featured.length ? featured : projects;
    }
    return projects.filter((p) => p.role === filter);
  }, [projects, filter]);

  const active = projects.find((p) => p.slug === activeSlug);

  if (active) {
    return (
      <div className="@container min-h-full p-4 md:p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
          >
            <CaseStudy project={active} body={caseStudies[active.slug]} onBack={() => setActiveSlug(null)} />
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  const current = list[index] ?? list[0];
  const count = list.length;
  const go = (d) => setIndex((i) => (i + d + count) % count);

  return (
    <div className="flex min-h-full flex-col gap-4 p-4 text-white/85 md:p-5">
      {/* Header: breadcrumb + filter tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] text-white/50">home / projects / {filter.toLowerCase()}</p>
        <div className="flex flex-wrap gap-1">
          {tabs.map((t) => {
            const label = t === ALL ? `${ALL} (${projects.length})` : t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setFilter(t);
                  setIndex(0);
                }}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${filter === t ? "bg-white/15 text-white" : "text-white/55 hover:text-white"
                  }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {count === 0 ? (
        <p className="py-16 text-center text-sm text-white/50">No projects in this category.</p>
      ) : (
        <>
          <Carousel projects={list} index={index} onIndex={setIndex} />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <Detail project={current} onLaunch={() => setActiveSlug(current.slug)} />
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-3">
            <span className="font-mono text-[11px] text-white/50">
              {pad(index + 1)} / {pad(count)} · use arrows to browse
            </span>

            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                {list.map((p, i) => (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Go to ${p.title}`}
                    className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-cyan-300" : "w-1.5 bg-white/25 hover:bg-white/50"
                      }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous project"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:bg-white/10"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next project"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:bg-white/10"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}