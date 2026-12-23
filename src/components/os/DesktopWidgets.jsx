"use client";

import { useEffect, useState } from "react";
import { Github } from "@/components/ui/BrandIcons";

const clockFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Dhaka",
  weekday: "short",
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function ClockWidget() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="w-56 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-xl backdrop-blur-xl">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">Dhaka · UTC+6</p>
      <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-white">
        {now ? clockFmt.format(now).split(",")[1]?.trim() ?? "--:--:--" : "--:--:--"}
      </p>
      <p className="font-mono text-[11px] text-white/55">{now ? clockFmt.format(now).split(",")[0] : ""}</p>
    </div>
  );
}

function timeAgo(iso) {
  if (!iso) return "";
  const diff = Date.now() - new Date(iso).getTime();
  const h = Math.floor(diff / 3_600_000);
  if (h < 1) return "less than an hour ago";
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

function GithubWidget() {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/github")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => alive && setData(d))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="w-56 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-xl backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">GitHub activity</p>
        <Github size={13} className="text-white/50" aria-hidden />
      </div>

      {failed && <p className="mt-2 text-xs text-white/50">Activity unavailable right now.</p>}
      {!failed && !data && <p className="mt-2 text-xs text-white/50">Loading...</p>}

      {data && (
        <>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-white">{data.commits}</p>
          <p className="text-[11px] text-white/55">
            commits in recent public activity · {data.pushes} pushes
          </p>
          {data.lastActivity && (
            <p className="mt-1 font-mono text-[10px] text-white/40">last push {timeAgo(data.lastActivity)}</p>
          )}
        </>
      )}
    </div>
  );
}

export default function DesktopWidgets() {
  return (
    <div className="absolute bottom-4 left-4 hidden flex-col gap-3 md:flex">
      <ClockWidget />
      <GithubWidget />
    </div>
  );
}