"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { APPS } from "@/components/os/apps";
import { askLocal } from "@/components/os/askLocal";
import { useWindowManager } from "@/components/os/WindowManager";
import { services } from "@/data/services";
import { site } from "@/data/site";

const MAX_RESULTS = 8;

export default function Spotlight({ open, onClose, projects = [] }) {
  const { openWindow } = useWindowManager();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);

  // Prashner উত্তর (local engine)। Query প্রশ্নের মতো না হলে null।
  const answer = useMemo(
    () => askLocal(query, { projects, openWindow }),
    [query, projects, openWindow]
  );

  const allItems = useMemo(() => {
    const apps = APPS.map((a) => ({
      key: `app-${a.id}`,
      group: "Apps",
      title: a.title,
      sub: `Open ${a.title}`,
      keywords: a.id,
      run: () => openWindow(a.id, a.title),
    }));

    const projectItems = projects.map((p) => ({
      key: `proj-${p.slug}`,
      group: "Projects",
      title: p.title,
      sub: p.role ?? p.description ?? "",
      keywords: [p.description ?? "", ...(p.tech ?? [])].join(" "),
      run: () => openWindow("projects", "Projects"),
    }));

    const serviceItems = services.map((s) => ({
      key: `svc-${s.slug}`,
      group: "Services",
      title: s.title,
      sub: s.stack.slice(0, 3).join(" · "),
      keywords: s.stack.join(" "),
      run: () => openWindow("services", "Services"),
    }));

    const links = [
      {
        key: "github",
        group: "Links",
        title: "GitHub Profile",
        sub: site.github,
        keywords: "github code repo",
        run: () => window.open(site.github, "_blank", "noopener,noreferrer"),
      },
    ];

    return [...apps, ...projectItems, ...serviceItems, ...links];
  }, [projects, openWindow]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = (q
      ? allItems.filter((i) => `${i.title} ${i.sub} ${i.keywords ?? ""}`.toLowerCase().includes(q))
      : allItems
    ).slice(0, MAX_RESULTS);

    if (!answer) return filtered;
    return [
      { key: "answer", group: "Answer", title: answer.text, sub: answer.label, run: answer.run, wrap: true },
      ...filtered,
    ];
  }, [query, allItems, answer]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setIndex(0);
  }, [query]);

  const runItem = (item) => {
    if (!item) return;
    item.run();
    onClose();
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (items.length ? (i + 1) % items.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (items.length ? (i - 1 + items.length) % items.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runItem(items[index]);
    }
  };

  const groups = items.reduce((acc, item) => {
    (acc[item.group] ??= []).push(item);
    return acc;
  }, {});

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="spotlight-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={onClose}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/40 px-4 pt-[14vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onMouseDown={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0F172A]/95 shadow-2xl backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <Search size={16} className="shrink-0 text-white/50" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder='Ask or search, e.g. "Does he know PostgreSQL?"'
                aria-label="Spotlight search"
                spellCheck={false}
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/35"
              />
              <span className="shrink-0 rounded border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-white/45">
                esc
              </span>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {items.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs text-white/50">No results for "{query}"</p>
              ) : (
                Object.entries(groups).map(([group, list]) => (
                  <div key={group} className="mb-1 last:mb-0">
                    <p className="px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                      {group}
                    </p>
                    {list.map((item) => {
                      const i = items.indexOf(item);
                      const active = i === index;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onMouseEnter={() => setIndex(i)}
                          onClick={() => runItem(item)}
                          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition ${
                            active ? "bg-cyan-400/15 text-white" : "text-white/80 hover:bg-white/5"
                          }`}
                        >
                          <span className="min-w-0 flex-1">
                            <span
                              className={`block text-sm font-semibold ${item.wrap ? "leading-relaxed" : "truncate"}`}
                            >
                              {item.title}
                            </span>
                            <span className="block truncate text-[11px] text-white/50">{item.sub}</span>
                          </span>
                          {active && <ArrowRight size={14} className="shrink-0 text-cyan-300" />}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 font-mono text-[10px] text-white/40">
              <span>↑↓ navigate · ↵ open</span>
              <span>Cmd+K to toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}