"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Wrench } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";

export default function MobileCarousel({ projects = [], onOpen }) {
    const [gh, setGh] = useState(null);
    const [idx, setIdx] = useState(0);
    const scroller = useRef(null);

    useEffect(() => {
        let alive = true;
        fetch("/api/github")
            .then((r) => (r.ok ? r.json() : null))
            .then((d) => alive && d && setGh(d))
            .catch(() => { });
        return () => {
            alive = false;
        };
    }, []);

    const cards = useMemo(() => {
        const picked = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)].slice(0, 3);
        return [
            ...picked.map((p) => ({ key: `p-${p.slug}`, kind: "project", project: p })),
            { key: "gh", kind: "github" },
            { key: "svc", kind: "services" },
        ];
    }, [projects]);

    const onScroll = () => {
        const el = scroller.current;
        if (!el || !el.scrollWidth) return;
        setIdx(Math.round((el.scrollLeft / el.scrollWidth) * cards.length));
    };

    return (
        <section className="mt-5">
            <div
                ref={scroller}
                onScroll={onScroll}
                className="flex snap-x snap-mandatory scroll-px-5 items-stretch gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {cards.map((c) => (
                              <div key={c.key} className="flex w-[80%] shrink-0 snap-start">
                        {c.kind === "project" && <ProjectCard project={c.project} onOpen={() => onOpen("projects")} />}
                        {c.kind === "github" && <GithubCard data={gh} />}
                        {c.kind === "services" && <ServicesCard onOpen={() => onOpen("services")} />}
                    </div>
                ))}
            </div>

            <div className="mt-3 flex justify-center gap-1.5">
                {cards.map((c, i) => (
                    <span
                        key={c.key}
                        className={`h-1.5 rounded-full transition-all ${i === idx ? "w-5 bg-cyan-300" : "w-1.5 bg-white/25"}`}
                    />
                ))}
            </div>
        </section>
    );
}

function ProjectCard({ project, onOpen }) {
    return (
        <button
            type="button"
            onClick={onOpen}
            className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0F172A]/80 text-left shadow-xl"
        >
            <div className="relative aspect-[16/10] bg-gradient-to-br from-indigo-500/40 to-cyan-400/30">
                {project.image && (
                    <Image src={project.image} alt={project.title} fill sizes="78vw" className="object-cover" />
                )}
            </div>
            <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-bold text-white">{project.title}</p>
                    {project.live && (
                        <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                            Live
                        </span>
                    )}
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-white/60">{project.description}</p>
                <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cyan-300">
                    Case study <ArrowUpRight size={12} />
                </p>
            </div>
        </button>
    );
}

function GithubCard({ data }) {
    return (
        <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0F172A]/80 p-5 shadow-xl">
            <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">GitHub activity</p>
                <Github size={14} className="text-white/50" />
            </div>
            <p className="mt-4 font-mono text-4xl font-semibold text-white">{data ? data.commits : "--"}</p>
            <p className="mt-1 text-xs text-white/55">
                {data ? `commits · ${data.pushes} pushes in recent public activity` : "Loading..."}
            </p>
        </div>
    );
}

function ServicesCard({ onOpen }) {
    return (
        <button
            type="button"
            onClick={onOpen}
            className="flex h-full w-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0F172A]/80 p-5 text-left shadow-xl"
        >
            <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">Services</p>
                <Wrench size={14} className="text-white/50" />
            </div>
            <p className="mt-4 text-lg font-bold text-white">Full-stack, API, auth & payments</p>
            <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cyan-300">
                View services <ArrowUpRight size={12} />
            </p>
        </button>
    );
}