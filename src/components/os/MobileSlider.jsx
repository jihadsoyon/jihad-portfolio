"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import MobileHero from "@/components/os/MobileHero";
import { playClick } from "@/components/os/osSettings";
import { site } from "@/data/site";

const CARD = "flex h-full w-full flex-col overflow-hidden rounded-3xl border border-cyan-300/30 bg-[#0F172A]/90 shadow-2xl";
const LEVEL = {
  NONE: "bg-white/10",
  FIRST_QUARTILE: "bg-[#0e4429]",
  SECOND_QUARTILE: "bg-[#006d32]",
  THIRD_QUARTILE: "bg-[#26a641]",
  FOURTH_QUARTILE: "bg-[#39d353]",
};

export default function MobileSlider({ projects = [], onOpen }) {
  const [idx, setIdx] = useState(0);
  const [gh, setGh] = useState(null);
  const project = projects.find((p) => p.featured) ?? projects[0];

  useEffect(() => {
    fetch("/api/github")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setGh)
      .catch(() => setGh({ failed: true }));
  }, []);

  const cards = [
    <MobileHero key="me" onOpen={onOpen} />,
    project && <ProjectCard key="project" project={project} onOpen={() => onOpen("projects")} />,
    <GithubCard key="github" data={gh} />,
  ].filter(Boolean);

  const go = (step) => {
    playClick();
    setIdx((i) => (i + step + cards.length) % cards.length);
  };

  return (
    <section className="shrink-0">
      <motion.div
        onPanEnd={(_, info) => Math.abs(info.offset.x) > 50 && go(info.offset.x < 0 ? 1 : -1)}
        className="relative h-[27rem] touch-pan-y overflow-hidden [perspective:1000px]"
      >
        {cards.map((card, i) => {
          let d = (i - idx + cards.length) % cards.length;
          if (d > cards.length / 2) d -= cards.length;
          return (
            <motion.div
              key={card.key}
              inert={d !== 0}
              initial={false}
              animate={{ x: `${d * 88}%`, scale: d ? 0.84 : 1, rotateY: d * -30, opacity: d ? 0.45 : 1 }}
              style={{ zIndex: d ? 1 : 2 }}
              className="absolute inset-y-0 left-[11%] right-[11%]"
            >
              {card}
            </motion.div>
          );
        })}

        {[[-1, ChevronLeft, "left-1", "Previous card"], [1, ChevronRight, "right-1", "Next card"]].map(
          ([step, Icon, side, label]) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => go(step)}
              className={`absolute top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white ${side}`}
            >
              <Icon size={16} />
            </button>
          )
        )}
      </motion.div>

      <div className="mt-3 flex justify-center gap-1.5">
        {cards.map((c, i) => (
          <span key={c.key} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-5 bg-cyan-300" : "w-1.5 bg-white/25"}`} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <button type="button" onClick={onOpen} className={`${CARD} text-left`}>
      <div className="relative h-48 w-full shrink-0 bg-indigo-500/20">
        {project.image && <Image src={project.image} alt={project.title} fill sizes="300px" className="object-cover" />}
      </div>
      <div className="p-4">
        <p className="text-lg font-bold text-white">{project.title}</p>
        <p className="mt-2 line-clamp-4 text-xs text-white/65">{project.description}</p>
        <p className="mt-3 flex items-center gap-1 text-xs font-semibold text-cyan-300">
          Case study <ArrowUpRight size={12} />
        </p>
      </div>
    </button>
  );
}

function GithubCard({ data }) {
  const days = data?.calendar?.weeks.slice(-20).flatMap((w) => w.contributionDays) ?? [];
  return (
    <div className={`${CARD} p-4`}>
      <div className="flex items-center gap-3">
        <Image src="/images/jihad.png" alt={site.name} width={40} height={40} className="h-10 w-10 rounded-full object-cover object-top" />
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-white">
          GitHub activity
        </a>
      </div>

      {!data && <p className="mt-4 text-xs text-white/55">Loading...</p>}
      {data && !data.calendar && <p className="mt-4 text-xs text-white/55">Graph unavailable right now.</p>}

      {data?.calendar && (
        <>
          <p className="mt-4 text-xs text-white/65">
            {data.calendar.totalContributions} contributions in the last year
          </p>
          <div className="mt-2 grid auto-cols-fr grid-flow-col grid-rows-7 gap-[2px]">
            {days.map((d) => (
              <span key={d.date} className={`aspect-square rounded-[2px] ${LEVEL[d.contributionLevel]}`} />
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {data.repos.map((r) => (
              <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                <p className="truncate text-xs font-semibold text-cyan-200">{r.name}</p>
                <p className="text-[10px] text-white/50">
                  {r.primaryLanguage?.name ?? "Code"}, {r.stargazerCount} stars
                </p>
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}