"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { APPS } from "@/components/os/apps";
import { askLocal } from "@/components/os/askLocal";
import { useWindowManager } from "@/components/os/WindowManager";
import { services } from "@/data/services";
import { site } from "@/data/site";

const MAX_RESULTS = 8;
const TARGET_TITLES = {
  skills: "Skills",
  projects: "Projects",
  services: "Services",
  contact: "Contact",
  about: "About_Me.md",
};

const cleanText = (t) => t.replace(/\[\[open:\w+\]\]/g, "").trim();
const parseTarget = (t) => {
  const m = t.match(/\[\[open:(\w+)\]\]/);
  return m && TARGET_TITLES[m[1]] ? m[1] : null;
};

export default function Spotlight({ open, onClose, projects = [] }) {
  const { openWindow } = useWindowManager();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  // ai: null | { status: "loading" | "done" | "fallback" | "error", text, target }
  const [ai, setAi] = useState(null);
  const inputRef = useRef(null);
  const busy = useRef(false);

  const openTarget = (id) => openWindow(id, TARGET_TITLES[id]);

  const askAI = async (question) => {
    if (busy.current) return;
    busy.current = true;
    setAi({ status: "loading", text: "", target: null });

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error || "AI unavailable");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let full = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        full += decoder.decode(value, { stream: true });
        const shown = cleanText(full);
        setAi((a) => (a ? { ...a, text: shown } : a));
      }
      full += decoder.decode();

      setAi({ status: "done", text: cleanText(full), target: parseTarget(full) });
    } catch (err) {
      // AI fail হলে local engine থেকে উত্তর
      const local = askLocal(question, { projects, openWindow });
      if (local) {
        setAi({ status: "fallback", text: local.text, target: null, run: local.run, label: local.label });
      } else {
        setAi({ status: "error", text: err.message || "Could not answer. Try the Contact window.", target: null });
      }
    } finally {
      busy.current = false;
    }
  };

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

    const top = [];
    if (ai) {
      const hasTarget = !!ai.target;
      top.push({
        key: "ai-answer",
        group: "Answer",
        title: ai.status === "loading" && !ai.text ? "Thinking..." : ai.text,
        sub:
          ai.status === "loading"
            ? "Streaming answer"
            : hasTarget
            ? `Press Enter to open ${TARGET_TITLES[ai.target]}`
            : ai.label
            ? ai.label
            : "Answer from site data",
        wrap: true,
        keepOpen: !hasTarget && !ai.run,
        run: () => {
          if (ai.target) openTarget(ai.target);
          else if (ai.run) ai.run();
        },
        disabled: ai.status === "loading",
      });
    } else if (query.trim().length >= 3) {
      top.push({
        key: "ask",
        group: "Ask",
        title: `Ask: "${query.trim()}"`,
        sub: "Press Enter to get an answer from Jihad's data",
        keepOpen: true,
        icon: true,
        run: () => askAI(query.trim()),
      });
    }

    return [...top, ...filtered];
  }, [query, allItems, ai]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setAi(null);
      setIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  // Query বদলালে আগের AI answer মুছবে
  useEffect(() => {
    setAi(null);
    setIndex(0);
  }, [query]);

  const runItem = (item) => {
    if (!item || item.disabled) return;
    item.run();
    if (!item.keepOpen) onClose();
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
                    <p className="flex items-center gap-1.5 px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                      {group === "Answer" || group === "Ask" ? <Sparkles size={10} className="text-cyan-300" /> : null}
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
                          disabled={item.disabled}
                          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition ${
                            active ? "bg-cyan-400/15 text-white" : "text-white/80 hover:bg-white/5"
                          } ${item.disabled ? "cursor-wait" : ""}`}
                        >
                          <span className="min-w-0 flex-1">
                            <span
                              className={`block text-sm font-semibold ${item.wrap ? "leading-relaxed" : "truncate"}`}
                            >
                              {item.title}
                            </span>
                            <span className="block truncate text-[11px] text-white/50">{item.sub}</span>
                          </span>
                          {active && !item.disabled && <ArrowRight size={14} className="shrink-0 text-cyan-300" />}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 font-mono text-[10px] text-white/40">
              <span>↑↓ navigate · ↵ open</span>
              <span>Ask uses AI · Cmd+K to toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}