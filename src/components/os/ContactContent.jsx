"use client";

import { useEffect, useState } from "react";
import { SERVICE_EVENT, takeServiceRequest } from "@/components/os/contactRequest";
import Image from "next/image";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Calendar,
  Check,
  Copy,
  Layers,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { Facebook, Github, Linkedin, WhatsApp } from "@/components/ui/BrandIcons";
import { inquiryTypes } from "@/data/inquiry";
import { site } from "@/data/site";

const TABS = ["Direct Uplink", "Book Call", "Channels"];
const MAX = 1000;

// Intent chip-গুলো contact form-এর inquiry id-র সাথে মেলানো
const intents = [
  { id: "remote-job", label: "Hire Remote Dev", Icon: Briefcase },
  { id: "new-project", label: "Build Full-Stack App", Icon: Layers },
  { id: "collaboration", label: "AI / API Integration", Icon: Bot },
  { id: "general", label: "Quick Hello", Icon: MessageCircle },
];

const socials = [
  { label: "github.com/jihadsoyon", href: site.github, Icon: Github },
  { label: "linkedin.com/in/jihad-soyon", href: site.linkedin, Icon: Linkedin },
  { label: "facebook.com/jihad.soyon", href: site.facebook, Icon: Facebook },
  { label: "Direct Chat", href: site.whatsappLink, Icon: WhatsApp, external: true },
];

const sectionLabel = "font-mono text-[10px] uppercase tracking-[0.22em] text-white/45";
const inputClass =
  "w-full rounded-lg border border-white/10 bg-black/25 px-3 py-2 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-cyan-400/60";

// Globe panel: circle ring + grid + corner bracket, background-এ কোনো image নেই।
// Globe PNG শুধু মাঝখানে বসে।
function GlobePanel() {
  return (
    <div
      className="relative min-h-[200px] flex-1 overflow-hidden rounded-xl border border-white/10 bg-[#0B1220]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(34,211,238,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.05) 1px, transparent 1px), radial-gradient(circle at 50% 50%, rgba(34,211,238,0.12), transparent 60%)",
        backgroundSize: "32px 32px, 32px 32px, 100% 100%",
      }}
    >
      {/* Concentric circle rings */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[94%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan-400/25"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/15"
      />

      {/* Corner brackets */}
      <span aria-hidden className="absolute left-3 top-3 h-4 w-4 border-l border-t border-cyan-400/50" />
      <span aria-hidden className="absolute right-3 top-3 h-4 w-4 border-r border-t border-cyan-400/50" />
      <span aria-hidden className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-cyan-400/50" />
      <span aria-hidden className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-cyan-400/50" />

      {/* Globe */}
      <div className="absolute inset-0 p-5 pb-10">
        <Image
          src="/images/worldcontact.png"
          alt="Globe showing Dhaka uplink"
          fill
          priority
          sizes="(min-width: 1024px) 420px, 60vw"
          className="object-contain"
        />
      </div>

      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-emerald-400/30 bg-black/60 px-3 py-1 font-mono text-[10px] text-emerald-300">
        UTC+6 Dhaka · Online &amp; Ready
      </span>
    </div>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5">
      <Mail size={15} className="shrink-0 text-cyan-300" />
      <span className="min-w-0 flex-1 truncate text-sm text-white/85">{site.email}</span>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-white/80 transition hover:bg-white/10"
      >
        {copied ? <Check size={12} /> : <Copy size={12} />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

function BookingCard() {
  return (
    <div className="flex shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5">
      <Calendar size={15} className="shrink-0 text-cyan-300" />
      <span className="min-w-0 flex-1 truncate text-sm text-white/85">Book 15-Min Discovery Call</span>
      <a
        href={site.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-md bg-cyan-400 px-2.5 py-1 text-[11px] font-semibold text-slate-900 transition hover:brightness-110"
      >
        Select Slot
        <ArrowUpRight size={12} />
      </a>
    </div>
  );
}

function SocialGrid() {
  return (
    <div className="grid shrink-0 grid-cols-2 gap-2">
      {socials.map(({ label, href, Icon, external }) => (
        <a
          key={label}
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80 transition hover:border-cyan-400/40 hover:text-white"
        >
          <Icon size={13} className="shrink-0 text-cyan-300" />
          <span className="min-w-0 truncate">{label}</span>
        </a>
      ))}
    </div>
  );
}

function BookingPanel() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 rounded-xl border border-white/10 bg-[#0B1220] p-6 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
        <Calendar size={24} />
      </span>
      <div>
        <p className="text-base font-bold text-white">Book 15-Min Discovery Call</p>
        <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-white/55">
          Talk about your project, role or idea before we start. Pick a slot and we will confirm on WhatsApp.
        </p>
      </div>
      <a
        href={site.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-900 transition hover:brightness-110"
      >
        Select Slot
        <ArrowUpRight size={14} />
      </a>
    </div>
  );
}

// Channels tab: availability info + WhatsApp, বাম পাশ ভরে
function ChannelsPanel() {
  const rows = [
    { label: "Location", value: "Dhaka, Bangladesh · UTC+6" },
    { label: "Availability", value: "Online & ready for remote work" },
    { label: "Reply time", value: "Within a day" },
  ];

  return (
    <div className="flex flex-1 flex-col justify-center gap-3 rounded-xl border border-white/10 bg-[#0B1220] p-5">
      {rows.map((r) => (
        <div
          key={r.label}
          className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">{r.label}</span>
          <span className="text-right text-sm text-white/85">{r.value}</span>
        </div>
      ))}
      <a
        href={site.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-xs font-bold text-slate-900 transition hover:brightness-110"
      >
        <WhatsApp size={14} />
        Message on WhatsApp
      </a>
    </div>
  );
}

function LeftPanel({ tab }) {
  const isUplink = tab === "Direct Uplink";
  const isBook = tab === "Book Call";
  const isChannels = tab === "Channels";

  return (
    <section className="flex min-h-0 min-w-0 flex-col gap-2.5">
      <p className={sectionLabel}>Global Uplink &amp; Local Availability</p>

      {isUplink && <GlobePanel />}
      {isBook && <BookingPanel />}
      {isChannels && <ChannelsPanel />}

      {(isUplink || isChannels) && <CopyEmail />}
      {isUplink && <BookingCard />}
      <SocialGrid />
    </section>
  );
}

export default function ContactContent() {
  const [tab, setTab] = useState(TABS[0]);
  const [form, setForm] = useState({ name: "", email: "", intent: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [error, setError] = useState("");
  const [service, setService] = useState("");

  useEffect(() => {
    const apply = () => {
      const title = takeServiceRequest();
      if (!title) return;
      setService(title);
      setTab(TABS[0]);
      setForm((f) => ({ ...f, intent: "new-project" }));
    };
    apply();
    window.addEventListener(SERVICE_EVENT, apply);
    return () => window.removeEventListener(SERVICE_EVENT, apply);
  }, []);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.intent) {
      setError("Please choose what you need.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setError("");

    try {
      const label = inquiryTypes.find((t) => t.id === form.intent)?.label;
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          inquiry: form.intent,
          inquiryLabel: label,
          message: form.message,
          packageName: service || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");

      setStatus("success");
      setService("");
      setForm({ name: "", email: "", intent: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  };

  return (
    <div className="@container flex flex-col gap-3 p-4 text-white/85 md:h-full md:min-h-0 md:overflow-hidden md:p-5">
      {/* Header */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs text-white/50">~/jihad.os/contact</p>
        <div className="flex flex-wrap rounded-lg border border-white/10 bg-white/5 p-0.5">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition ${tab === t ? "bg-white/15 text-white" : "text-white/55 hover:text-white"
                }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid min-h-0 flex-1 gap-4 @2xl:grid-cols-2">
        <LeftPanel tab={tab} />

        {/* Right: message composer */}
        <section className="flex min-h-0 min-w-0 flex-col gap-2.5">
          <p className={sectionLabel}>Encrypted Message Packet Composer</p>

          <form
            onSubmit={onSubmit}
            className="flex min-h-0 flex-1 flex-col gap-3 rounded-xl border border-white/10 bg-[#0F172A]/60 p-4"
          >
            <label className="block shrink-0 space-y-1">
              <span className={sectionLabel}>Sender Name</span>
              <input
                value={form.name}
                onChange={set("name")}
                required
                placeholder="e.g. Alex Chen · Tech Lead"
                className={inputClass}
              />
            </label>

            <label className="block shrink-0 space-y-1">
              <span className={sectionLabel}>Return Email</span>
              <input
                type="email"
                value={form.email}
                onChange={set("email")}
                required
                placeholder="name@company.com"
                className={inputClass}
              />
            </label>

            {service && (
              <p className="flex shrink-0 items-center justify-between gap-2 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs text-cyan-200">
                Service: {service}
                <button type="button" onClick={() => setService("")} className="text-white/60 hover:text-white">
                  Remove
                </button>
              </p>
            )}

            <div className="shrink-0 space-y-1">
              <span className={sectionLabel}>Intent / Dispatch Type</span>
              <div className="flex flex-wrap gap-1.5">
                {intents.map(({ id, label, Icon }) => {
                  const active = form.intent === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setForm((f) => ({ ...f, intent: id }))}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition ${active
                        ? "border-cyan-400/70 bg-cyan-400/15 text-white shadow-[0_0_14px_rgba(34,211,238,0.25)]"
                        : "border-white/10 bg-black/25 text-white/75 hover:border-white/25"
                        }`}
                    >
                      <Icon size={13} className={active ? "text-cyan-300" : "text-white/50"} />
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="flex min-h-0 flex-1 flex-col gap-1">
              <span className={sectionLabel}>Message / Project Brief</span>
              <textarea
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value.slice(0, MAX) }))}
                required
                placeholder="Describe the project scope, timeline, or remote role..."
                className={`${inputClass} min-h-[90px] flex-1 resize-none`}
              />
              <span className="block shrink-0 text-right font-mono text-[10px] text-white/40">
                {form.message.length} / {MAX}
              </span>
            </label>

            {status === "success" && (
              <p className="flex shrink-0 items-center gap-2 rounded-lg bg-emerald-400/10 px-3 py-2 text-xs text-emerald-300">
                <Check size={14} /> Message sent. I will reply within a day.
              </p>
            )}
            {status === "error" && (
              <p className="shrink-0 rounded-lg bg-red-400/10 px-3 py-2 text-xs text-red-300">{error}</p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="flex w-full shrink-0 flex-col items-center gap-0.5 rounded-lg bg-cyan-400 px-4 py-2.5 text-slate-900 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span className="inline-flex items-center gap-2 text-sm font-bold">
                {status === "sending" ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
                {status === "sending" ? "Sending..." : "Transmit Message"}
              </span>
              <span className="text-[10px] font-medium text-slate-900/70">Secure HTTPS Uplink · Replies within a day</span>
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}