  "use client";

  import { useState } from "react";
  import Image from "next/image";
  import {
    ArrowRight,
    Check,
    CreditCard,
    Layers,
    Layout,
    Rocket,
    Server,
    ShieldCheck,
    Sparkles,
  } from "lucide-react";
  import { services } from "@/data/services";
  import { getApp } from "@/components/os/apps";
  import { useIsMobile } from "@/components/os/useIsMobile";
  import { useWindowManager } from "@/components/os/WindowManager";
  import { requestService } from "@/components/os/contactRequest";

  const icons = {
    layout: Layout,
    server: Server,
    layers: Layers,
    shield: ShieldCheck,
    credit: CreditCard,
    sparkles: Sparkles,
    rocket: Rocket,
  };

  // Reference-এর layout: Full-stack wide, তারপর frontend, backend; নিচে auth, payment, AI, deployment
  const ORDER = [
    "full-stack-apps",
    "frontend-development",
    "backend-api",
    "auth-roles",
    "payments",
    "ai-integration",
    "deployment-support",
  ];

  const ordered = [...services].sort((a, b) => {
    const ia = ORDER.indexOf(a.slug);
    const ib = ORDER.indexOf(b.slug);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  const TABS = ["Spatial Grid", "Interactive Builder", `All ${services.length} Services`];
  const pad = (n) => String(n).padStart(2, "0");

  function ServiceIcon({ name, size = 16, className = "" }) {
    const Icon = icons[name] ?? Layers;
    return <Icon size={size} className={className} />;
  }

  function Pill({ children, tone = "default" }) {
    const tones = {
      default: "border-white/10 bg-black/25 text-white/80",
      accent: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
      dashed: "border-dashed border-white/20 text-white/50",
    };
    return (
      <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] ${tones[tone]}`}>
        {children}
      </span>
    );
  }

  // Service image. Image na thakle icon dekhabe.
  function Thumb({ service, className = "" }) {
    if (!service.image) {
      return (
        <div className={`flex items-center justify-center text-cyan-300 ${className}`}>
          <ServiceIcon name={service.icon} size={28} />
        </div>
      );
    }
    return (
      <div className={`relative ${className}`}>
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(min-width: 768px) 480px, 90vw"
          className="object-contain"
        />
      </div>
    );
  }


  function PriceRow({ service }) {
    return (
      <div className="flex flex-wrap items-center gap-1.5">
        {service.price && <Pill tone="accent">{service.price}</Pill>}
        {service.timeline && <Pill>{service.timeline}</Pill>}
      </div>
    );
  }

  function BentoTile({ index, service, wide, onOpen }) {
    const preview = service.stack.slice(0, 3);
    const extra = service.stack.length - preview.length;

    const textBlock = (
      <div className={`flex min-w-0 flex-1 flex-col p-4 ${wide ? "@3xl:w-1/2 @3xl:flex-none" : ""}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-sm font-bold leading-snug text-white">{service.title}</h3>
            <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-white/50">{service.short}</p>
          </div>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-cyan-300">
            <ServiceIcon name={service.icon} size={14} />
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {preview.map((t) => (
            <Pill key={t}>{t}</Pill>
          ))}
          {extra > 0 && <span className="px-1 text-[11px] text-cyan-300">+{extra}</span>}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <PriceRow service={service} />
            <span className="font-mono text-[10px] text-white/35">{pad(index + 1)}</span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-300">
            View Details
            <ArrowRight size={12} className="transition group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    );

    return (
      <button
        type="button"
        onClick={onOpen}
        className={`group flex h-full w-full overflow-hidden rounded-xl border border-white/10 bg-[#0F172A]/70 text-left shadow-lg transition hover:border-cyan-400/40 hover:bg-[#0F172A]/90 ${wide ? "flex-col @3xl:col-span-2 @3xl:flex-row" : "flex-col"
          }`}
      >
        {wide ? (
          <>
            {textBlock}
            <Thumb
              service={service}
              className="h-48 w-full border-t border-white/10 @3xl:h-auto @3xl:min-h-[260px] @3xl:flex-1 @3xl:border-l @3xl:border-t-0"
            />
          </>
        ) : (
          <>
            {/* Image উপরে */}
            <Thumb service={service} className="min-h-[180px] w-full border-b border-white/10" />
            {textBlock}
          </>
        )}
      </button>
    );
  }

  function SpatialGrid({ onOpen }) {
    return (
      <div className="grid auto-rows-fr items-stretch gap-3 @xl:grid-cols-2 @3xl:grid-cols-4">
        {ordered.map((s, i) => (
          <BentoTile key={s.slug} index={i} service={s} wide={i === 0} onOpen={() => onOpen(s.slug)} />
        ))}
      </div>
    );
  }

  function DetailPanel({ service }) {
    const { openWindow } = useWindowManager();
    const isMobile = useIsMobile();
    const onRequest = () => {
      requestService(service.title);
      openWindow("contact", getApp("contact").title, { silent: isMobile });
    };
    return (
      <div className="space-y-4">
        <Thumb service={service} className="h-40 w-full" />

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">Selected service</p>
            <h2 className="mt-1 text-xl font-bold text-white">{service.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/65">{service.short}</p>
          </div>
        </div>

        <PriceRow service={service} />

        <div className="grid gap-3 @2xl:grid-cols-2">
          <section className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">What is included</p>
            <ul className="space-y-2">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-white/75">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300">
                    <Check size={10} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">Tools and stack</p>
            <div className="flex flex-wrap gap-1.5">
              {service.stack.map((t) => {
                const basic = service.basics.includes(t);
                return (
                  <Pill key={t} tone={basic ? "dashed" : "default"}>
                    {t}
                    {basic && <span className="ml-1 text-white/35">· basic</span>}
                  </Pill>
                );
              })}
            </div>
            {service.basics.length > 0 && (
              <p className="text-[11px] leading-relaxed text-white/45">Dashed tags are areas I know at a basic level.</p>
            )}
          </section>
        </div>

        <div className="grid gap-3 @2xl:grid-cols-2">
          <section className="space-y-1.5 rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">Best for</p>
            <p className="text-xs leading-relaxed text-white/75">{service.idealFor}</p>
          </section>
          <section className="space-y-1.5 rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">You receive</p>
            <p className="text-xs leading-relaxed text-white/75">{service.deliverables}</p>
          </section>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onRequest}
            className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-slate-900 transition hover:brightness-110"
          >
            Request This Service
            <ArrowRight size={14} />
          </button>
          {/* <a
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white/85 transition hover:bg-white/10"
          >
            <ArrowUpRight size={14} />
            Full page
          </a> */}
        </div>
      </div>
    );
  }

  function InteractiveBuilder({ activeSlug, onSelect }) {
    const active = ordered.find((s) => s.slug === activeSlug) ?? ordered[0];

    return (
      <div className="grid gap-4 @2xl:grid-cols-[0.8fr_1.2fr]">
        <nav className="space-y-1.5">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
            {ordered.length} services
          </p>
          {ordered.map((s, i) => {
            const isActive = s.slug === active.slug;
            return (
              <button
                key={s.slug}
                type="button"
                onClick={() => onSelect(s.slug)}
                aria-pressed={isActive}
                className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition ${isActive ? "border-cyan-400/60 bg-cyan-400/10" : "border-white/10 bg-white/5 hover:border-white/25"
                  }`}
              >
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${isActive ? "text-cyan-300" : "text-white/55"}`}>
                  <ServiceIcon name={s.icon} size={15} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-semibold text-white">{s.title}</span>
                  <span className="font-mono text-[10px] text-white/40">{pad(i + 1)}</span>
                </span>
              </button>
            );
          })}
        </nav>

        <div className="min-w-0 rounded-xl border border-white/10 bg-[#0F172A]/60 p-4">
          <DetailPanel service={active} />
        </div>
      </div>
    );
  }

  function AllServices({ onOpen }) {
    return (
      <div className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-[#0F172A]/60">
        {ordered.map((s, i) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => onOpen(s.slug)}
            className="group flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-white/5"
          >
            <span className="font-mono text-[10px] text-white/35">{pad(i + 1)}</span>
            <Thumb service={s} className="h-12 w-16 shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-white">{s.title}</span>
              <span className="block truncate text-[11px] text-white/50">{s.stack.slice(0, 4).join(" · ")}</span>
            </span>
            <span className="hidden shrink-0 @xl:block">
              <PriceRow service={s} />
            </span>
            <ArrowRight size={14} className="shrink-0 text-cyan-300 transition group-hover:translate-x-0.5" />
          </button>
        ))}
      </div>
    );
  }

  export default function ServicesContent() {
    const [tab, setTab] = useState(TABS[0]);
    const [activeSlug, setActiveSlug] = useState(ordered[0]?.slug);

    const openDetails = (slug) => {
      setActiveSlug(slug);
      setTab(TABS[1]);
    };

    return (
      <div className="@container flex min-h-full flex-col gap-4 p-4 text-white/85 md:p-5">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs text-white/50">~/jihad.os/services</p>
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

        {tab === TABS[0] && <SpatialGrid onOpen={openDetails} />}
        {tab === TABS[1] && <InteractiveBuilder activeSlug={activeSlug} onSelect={setActiveSlug} />}
        {tab === TABS[2] && <AllServices onOpen={openDetails} />}

        {/* Footer */}
        <div className="mt-auto flex flex-wrap items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[11px] text-white/55">
          <Sparkles size={12} className="text-cyan-300" aria-hidden />
          <span>{services.length} specialized services</span>
          <span className="text-white/25">·</span>
          <span>Data source: src/data/services.js</span>
        </div>
      </div>
    );
  }