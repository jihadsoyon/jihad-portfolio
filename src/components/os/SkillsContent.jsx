"use client";

import { useState } from "react";
import { ArrowRight, Database, FlaskConical, Globe, Server, Sparkles, Wrench } from "lucide-react";
import { skillCategories, skillItems } from "@/data/skills";

// Category-র icon ও subtitle। নতুন category যোগ করলে এখানেও যোগ করো।
const meta = {
  Frontend: { icon: Globe, note: "Edge, State & UI" },
  Backend: { icon: Server, note: "Runtimes & APIs" },
  Database: { icon: Database, note: "Persistence & ORM" },
  Testing: { icon: FlaskConical, note: "Quality & Coverage" },
  Tools: { icon: Wrench, note: "Workflow & Delivery" },
};

const groups = skillCategories
  .map((c) => ({ title: c, items: skillItems.filter((s) => s.group === c) }))
  .filter((g) => g.items.length > 0);

const TABS = ["Architecture", "Grid", "Raw JSON"];

const avgOf = (items) =>
  items.length ? Math.round(items.reduce((sum, s) => sum + s.level, 0) / items.length) : 0;

const pad = (n) => String(n).padStart(2, "0");
const totalSkills = skillItems.length;
const overallAvg = avgOf(skillItems);

const rawJson = JSON.stringify(
  Object.fromEntries(groups.map((g) => [g.title, g.items.map(({ name, level }) => ({ name, level }))])),
  null,
  2
);

// Level অনুযায়ী dot-এর রং
const levelDot = (level) =>
  level >= 85 ? "bg-emerald-400" : level >= 70 ? "bg-cyan-300" : "bg-amber-300";

function CategoryIcon({ title, className = "" }) {
  const Icon = meta[title]?.icon ?? Wrench;
  return <Icon size={16} className={className} />;
}

function SectionLabel({ children }) {
  return (
    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">{children}</p>
  );
}

function MatrixCard({ index, group, selectedName, onSelect, isLast }) {
  return (
    <div className="flex flex-col items-stretch">
      <div className="rounded-xl border border-white/10 bg-[#0F172A]/70 p-3 shadow-lg">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-cyan-300">
              <CategoryIcon title={group.title} />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-white/40">{pad(index + 1)}</span>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">{group.title}</h3>
              </div>
            </div>
          </div>
          <span className="shrink-0 truncate text-[11px] text-white/45">{meta[group.title]?.note ?? ""}</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {group.items.map((s) => {
            const active = selectedName === s.name;
            return (
              <button
                key={s.name}
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(s)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs transition ${
                  active
                    ? "border-cyan-400/70 bg-cyan-400/15 text-white shadow-[0_0_14px_rgba(34,211,238,0.3)]"
                    : "border-white/10 bg-black/25 text-white/80 hover:border-white/25"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${levelDot(s.level)}`} />
                {s.name}
                <span className="font-mono text-[10px] text-white/40">{s.level}</span>
              </button>
            );
          })}
        </div>
      </div>

      {!isLast && (
        <span
          aria-hidden
          className="mx-auto block h-4 w-px bg-gradient-to-b from-cyan-400/70 to-cyan-400/10"
        />
      )}
    </div>
  );
}

function FlowNode({ group, active }) {
  return (
    <div
      className={`flex min-w-[84px] flex-col items-center rounded-lg border px-3 py-2 text-center transition ${
        active
          ? "border-cyan-400/70 bg-cyan-400/10 shadow-[0_0_14px_rgba(34,211,238,0.25)]"
          : "border-white/10 bg-[#0F172A]/80"
      }`}
    >
      <CategoryIcon title={group.title} className={active ? "text-cyan-300" : "text-white/60"} />
      <span className="mt-1 text-xs font-semibold text-white">{group.title}</span>
      <span className="font-mono text-[10px] text-white/50">avg {avgOf(group.items)}</span>
    </div>
  );
}

// Syntax colour: keyword, string, number, comment
const TOKEN = {
  kw: "text-fuchsia-300",
  str: "text-emerald-300",
  num: "text-amber-300",
  cm: "text-white/35",
  id: "text-cyan-100/90",
  p: "text-white/60",
};

function buildLines(group) {
  const varName = group.title.toLowerCase().replace(/[^a-z0-9]/g, "") + "Stack";
  const lines = [
    [[`// ${group.title} · ${group.items.length} skills · avg ${avgOf(group.items)}`, TOKEN.cm]],
    [
      ["import", TOKEN.kw],
      [" { skillItems } ", TOKEN.p],
      ["from", TOKEN.kw],
      [' "@/data/skills";', TOKEN.str],
    ],
    [],
    [
      ["export const", TOKEN.kw],
      [` ${varName} = [`, TOKEN.p],
    ],
    ...group.items.map((s) => [
      ["  { ", TOKEN.p],
      ["name", TOKEN.id],
      [": ", TOKEN.p],
      [`"${s.name}"`, TOKEN.str],
      [", ", TOKEN.p],
      ["level", TOKEN.id],
      [": ", TOKEN.p],
      [String(s.level), TOKEN.num],
      [" },", TOKEN.p],
    ]),
    [["];", TOKEN.p]],
  ];
  return lines;
}

function CodePreview({ group, selectedName }) {
  if (!group) return null;
  const lines = buildLines(group);
  const firstSkillLine = 4;

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0B1220]/90 shadow-lg">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-400/70" />
          <span className="h-2 w-2 rounded-full bg-amber-300/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        </div>
        <span className="font-mono text-[10px] text-white/45">src/data/skills.js</span>
      </div>
      <div className="max-h-[260px] overflow-auto py-2 font-mono text-[11px] leading-relaxed">
        {lines.map((segments, i) => {
          const skillIndex = i - firstSkillLine;
          const isSelected =
            skillIndex >= 0 && skillIndex < group.items.length && group.items[skillIndex].name === selectedName;
          return (
            <div
              key={i}
              className={`flex gap-3 px-3 ${isSelected ? "bg-cyan-400/10" : ""}`}
            >
              <span className="w-4 shrink-0 select-none text-right text-white/25">{i + 1}</span>
              <span className="whitespace-pre">
                {segments.length === 0
                  ? " "
                  : segments.map(([text, cls], j) => (
                      <span key={j} className={cls}>
                        {text}
                      </span>
                    ))}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function SkillsContent() {
  const [tab, setTab] = useState("Architecture");
  const [selected, setSelected] = useState(null);

  const activeGroup = selected ? groups.find((g) => g.title === selected.group) : groups[0];

  return (
    <div className="@container flex min-h-full flex-col gap-4 p-4 text-white/85 md:p-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs text-white/50">~/jihad.os/tech_stack.json</p>
        <div className="flex rounded-lg border border-white/10 bg-white/5 p-0.5">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                tab === t ? "bg-white/15 text-white" : "text-white/55 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === "Architecture" && (
        <div className="flex flex-col gap-4">
          <div className="grid gap-4 @2xl:grid-cols-[1.05fr_0.95fr]">
            {/* Left: Interactive Stack Matrix */}
            <section className="min-w-0 space-y-2">
              <SectionLabel>Interactive Stack Matrix</SectionLabel>
              {groups.map((g, i) => (
                <MatrixCard
                  key={g.title}
                  index={i}
                  group={g}
                  isLast={i === groups.length - 1}
                  selectedName={selected?.name}
                  onSelect={(s) => setSelected(selected?.name === s.name ? null : s)}
                />
              ))}
            </section>

            {/* Right: Live Architecture & Code Preview */}
            <section className="flex min-w-0 flex-col gap-3">
              <SectionLabel>Live Architecture &amp; Code Preview</SectionLabel>

              <div className="rounded-xl border border-white/10 bg-[#0F172A]/60 p-4">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {groups.map((g, i) => (
                    <div key={g.title} className="flex items-center gap-2">
                      <FlowNode group={g} active={activeGroup?.title === g.title} />
                      {i < groups.length - 1 && (
                        <ArrowRight size={14} className="shrink-0 text-cyan-300/60" aria-hidden />
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
                  {groups.map((g) => (
                    <span
                      key={g.title}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] text-white/60"
                    >
                      {meta[g.title]?.note}
                    </span>
                  ))}
                </div>
              </div>

              <CodePreview group={activeGroup} selectedName={selected?.name} />

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-medium text-emerald-300">
                  {totalSkills} skills · {groups.length} categories
                </span>
                <span className="font-mono text-white/50">overall avg {overallAvg}</span>
              </div>
            </section>
          </div>

          {/* Footer bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[11px] text-white/60">
            <Sparkles size={12} className="text-cyan-300" aria-hidden />
            <span>Stack: {groups.map((g) => g.title).join(" + ")}</span>
            <span className="text-white/25">·</span>
            <span>{totalSkills} modules loaded</span>
          </div>
        </div>
      )}

      {tab === "Grid" && (
        <div className="grid gap-3 @2xl:grid-cols-2">
          {groups.map((g, i) => (
            <div key={g.title} className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#0F172A]/70 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-cyan-300">
                    <CategoryIcon title={g.title} />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-white">{g.title}</h3>
                    <p className="text-[11px] text-white/50">{meta[g.title]?.note ?? ""}</p>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-white/40">{pad(i + 1)}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <span
                    key={s.name}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-black/25 px-2 py-1 text-xs text-white/85"
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${levelDot(s.level)}`} />
                    {s.name}
                    <span className="font-mono text-[10px] text-white/40">{s.level}</span>
                  </span>
                ))}
              </div>
              <div className="mt-auto flex justify-between font-mono text-[10px] text-white/45">
                <span>{g.items.length} skills</span>
                <span>avg {avgOf(g.items)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "Raw JSON" && (
        <pre className="overflow-auto rounded-xl border border-white/10 bg-[#0B1220]/90 p-4 font-mono text-xs leading-relaxed text-cyan-200/90">
          {rawJson}
        </pre>
      )}
    </div>
  );
}