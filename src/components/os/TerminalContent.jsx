"use client";

import { useWindowManager } from "@/components/os/WindowManager";
import { useEffect, useRef, useState } from "react";
import { APPS } from "@/components/os/apps";
import { skillItems } from "@/data/skills";
import { site } from "@/data/site";

const BANNER = [
  "jihad.os terminal v1.0",
  "Type 'help' to see available commands.",
];

const HELP = [
  "Available commands:",
  "  help              show this list",
  "  whoami            who I am",
  "  date              current time in Dhaka (UTC+6)",
  "  ls                list apps",
  "  ls projects       list all projects",
  "  open <app>        open an app (about, projects, skills, services, contact, terminal)",
  "  open <slug>       open the Projects window for a project slug",
  "  open github       open GitHub profile",
  "  skills            show skills by category",
  "  contact           open the Contact window",
  "  sudo hire-me      request an interview",
  "  clear             clear the screen",
];

// Command handler: output lines-এর array ফেরত দেয়। Side effect (window open) এখানে হয়।
function run(raw, { openWindow, projects }) {
  const parts = raw.trim().split(/\s+/);
  const cmd = (parts[0] ?? "").toLowerCase();
  const args = parts.slice(1);
  const arg = args.join(" ").toLowerCase();

  switch (cmd) {
    case "":
      return { out: [] };

    case "help":
      return { out: HELP };

    case "whoami":
      return {
        out: [
          site.name,
          site.designation,
          "Dhaka, Bangladesh · UTC+6",
          "Open to remote work.",
        ],
      };

    case "date":
      return {
        out: [
          `${new Date().toLocaleString("en-US", { timeZone: "Asia/Dhaka" })} (UTC+6)`,
        ],
      };

    case "clear":
      return { clear: true };

    case "ls": {
      if (arg === "") return { out: APPS.map((a) => a.id) };
      if (arg === "projects") {
        if (!projects.length) return { out: ["error: no projects found"] };
        return {
          out: projects.map((p) => `${p.slug.padEnd(22)} ${p.role ?? ""}`.trimEnd()),
        };
      }
      return { out: [`error: ls: ${arg}: no such folder`] };
    }

    case "open": {
      if (!arg) return { out: ["usage: open <app|project-slug|github>"] };

      if (arg === "github") {
        window.open(site.github, "_blank", "noopener,noreferrer");
        return { out: [`Opening ${site.github}`] };
      }

      const app = APPS.find((a) => a.id === arg);
      if (app) {
        openWindow(app.id, app.title);
        return { out: [`Opening ${app.title}...`] };
      }

      const project = projects.find((p) => p.slug === arg);
      if (project) {
        openWindow("projects", "Projects");
        return { out: [`Opening Projects. Select "${project.title}" from the list.`] };
      }

      return { out: [`error: open: ${arg}: not found`] };
    }

    case "skills": {
      const groups = {};
      for (const s of skillItems) {
        (groups[s.group] ??= []).push(s.name);
      }
      return {
        out: Object.entries(groups).map(([g, names]) => `${g}: ${names.join(", ")}`),
      };
    }

    case "contact":
      openWindow("contact", "Contact");
      return { out: [`Opening Contact. Email: ${site.email}`] };

    case "sudo": {
      if (args[0]?.toLowerCase() === "hire-me") {
        openWindow("contact", "Contact");
        return { out: ["[sudo] access granted", "Opening Contact to start the conversation..."] };
      }
      return { out: ["error: sudo: permission denied"] };
    }

    default:
      return { out: [`error: command not found: ${cmd}. Type 'help'.`] };
  }
}

export default function TerminalContent({ projects = [] }) {
  const { openWindow } = useWindowManager();
  const [lines, setLines] = useState(() => BANNER.map((s) => ({ kind: "out", text: s })));
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [hIndex, setHIndex] = useState(-1);
  const scrollRef = useRef(null);

  // Naya output এলে নিচে যাবে। scrollIntoView না, কারণ সেটা পুরো desktop-কে সরাতে পারে।
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const onSubmit = (e) => {
    e.preventDefault();
    const raw = input;
    const result = run(raw, { openWindow, projects });

    if (result.clear) {
      setLines([]);
    } else {
      setLines((prev) => [
        ...prev,
        { kind: "in", text: raw },
        ...result.out.map((s) => ({ kind: "out", text: s })),
      ]);
    }

    if (raw.trim()) setHistory((h) => [raw, ...h]);
    setHIndex(-1);
    setInput("");
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(hIndex + 1, history.length - 1);
      if (next < 0) return;
      setHIndex(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = hIndex - 1;
      if (next < 0) {
        setHIndex(-1);
        setInput("");
      } else {
        setHIndex(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#0B0F17]/95 font-mono text-[12px] leading-relaxed text-emerald-200/90">
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto p-4" onClick={() => {}}>
        {lines.map((l, i) =>
          l.kind === "in" ? (
            <p key={i} className="whitespace-pre-wrap break-words text-white/90">
              <span className="text-cyan-300">visitor@jihad.os</span>
              <span className="text-white/50">:~$ </span>
              {l.text}
            </p>
          ) : (
            <p
              key={i}
              className={`whitespace-pre-wrap break-words ${
                l.text.startsWith("error") ? "text-red-300" : "text-emerald-200/85"
              }`}
            >
              {l.text || " "}
            </p>
          )
        )}
      </div>

      <form onSubmit={onSubmit} className="flex shrink-0 items-center gap-2 border-t border-white/10 px-4 py-2.5">
        <span className="shrink-0 text-cyan-300">visitor@jihad.os</span>
        <span className="shrink-0 text-white/50">:~$</span>
        <input
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          spellCheck={false}
          autoComplete="off"
          aria-label="Terminal input"
          className="min-w-0 flex-1 bg-transparent text-white/95 outline-none placeholder:text-white/25"
          placeholder="type a command"
        />
      </form>
    </div>
  );
}