// "use client";

// import { useEffect, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { Download, FolderOpen, Play, X } from "lucide-react";
// import OsAlbum from "@/components/os/OsAlbum";
// import { useWindowManager } from "@/components/os/WindowManager";
// import { about } from "@/data/about";
// import { aboutStory } from "@/data/aboutStory";
// import { site } from "@/data/site";

// function IntroModal({ videoId, title, onClose }) {
//   useEffect(() => {
//     const onKey = (e) => e.key === "Escape" && onClose();
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [onClose]);

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       onClick={onClose}
//       className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
//     >
//       <motion.div
//         initial={{ scale: 0.96, y: 8 }}
//         animate={{ scale: 1, y: 0 }}
//         exit={{ scale: 0.96, y: 8 }}
//         onClick={(e) => e.stopPropagation()}
//         className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#0F172A] shadow-2xl"
//       >
//         <div className="flex h-10 items-center justify-between border-b border-white/10 px-4">
//           <p className="font-mono text-xs text-white/70">Intro_Video.mp4</p>
//           <button
//             type="button"
//             onClick={onClose}
//             aria-label="Close video"
//             className="flex h-7 w-7 items-center justify-center rounded-md text-white/70 transition hover:bg-white/10 hover:text-white"
//           >
//             <X size={16} />
//           </button>
//         </div>
//         <div className="aspect-video bg-black">
//           <iframe
//             className="h-full w-full"
//             src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
//             title={title}
//             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//             allowFullScreen
//           />
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// }

// const sectionLabel = "font-mono text-[11px] uppercase tracking-[0.2em] text-white/45";

// export default function AboutContent() {
//   const { openWindow } = useWindowManager();
//   const [videoOpen, setVideoOpen] = useState(false);
//   const closeVideo = () => setVideoOpen(false);

//   return (
//     <div className="flex min-h-full flex-col gap-6 p-5 text-white/85 md:flex-row md:p-7">
//       {/* Left column: album, intro video, location */}
//       <div className="flex w-full shrink-0 flex-col gap-4 md:w-[320px]">
//         <p className="font-mono text-xs text-white/45">~/jihad.os/about_me.md</p>

//         <OsAlbum />

//         <button
//           type="button"
//           onClick={() => setVideoOpen(true)}
//           className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/50 bg-cyan-400/10 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
//         >
//           <Play size={15} className="fill-cyan-200" />
//           Watch Intro Video
//         </button>

//         <div className="border-t border-white/10 pt-4">
//           <p className={sectionLabel}>Location</p>
//           <p className="mt-1.5 text-sm text-white/75">Dhaka, Bangladesh · UTC+6</p>
//         </div>
//       </div>

//       {/* Right column: identity, bio, stats, journey */}
//       <div className="min-w-0 flex-1 space-y-6">
//         <div className="space-y-3">
//           <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
//             <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
//             Available for Remote
//           </span>
//           <h2 className="text-4xl font-bold tracking-tight text-white">
//             Hey, I&apos;m {site.name}
//           </h2>
//           <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
//             {site.designation}
//           </p>
//           <p className="max-w-2xl text-base leading-relaxed text-white/70">{site.tagline}</p>

//           <div className="flex flex-wrap gap-2 pt-1">
//             <button
//               type="button"
//               onClick={() => openWindow("projects", "Projects")}
//               className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-slate-900 transition hover:brightness-110"
//             >
//               <FolderOpen size={14} />
//               View Projects
//             </button>
//             <a
//               href="/resume/Resume-of-Jihad-Soyon.pdf"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white/85 transition hover:bg-white/10"
//             >
//               <Download size={14} />
//               Resume
//             </a>
//           </div>
//         </div>

//         {/* Bio */}
//         <div className="max-w-2xl space-y-2">
//           {about.paragraphs.map((p, i) => (
//             <p key={i} className="text-sm leading-relaxed text-white/70">
//               {p}
//             </p>
//           ))}
//         </div>

//         {/* Stats */}
//         <div className="grid max-w-2xl grid-cols-3 gap-3">
//           {aboutStory.stats.map((s) => (
//             <div key={s.en} className="rounded-xl border border-white/10 bg-white/5 p-4">
//               <p className="text-2xl font-bold text-white">
//                 {s.value}
//                 {s.suffix}
//               </p>
//               <p className="mt-1 text-xs text-white/55">{s.en}</p>
//             </div>
//           ))}
//         </div>

//         {/* Journey */}
//         <section className="max-w-2xl space-y-3">
//           <h3 className={sectionLabel}>Professional Journey</h3>
//           <ol className="relative ml-1.5 space-y-4 border-l border-white/15 pl-5">
//             {aboutStory.journey.map((item) => (
//               <li key={item.period} className="relative">
//                 <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-cyan-400 ring-4 ring-[#0F172A]" />
//                 <p className="font-mono text-[11px] text-cyan-300">{item.period}</p>
//                 <p className="mt-0.5 text-sm font-semibold text-white">{item.title.en}</p>
//                 <p className="mt-1 text-xs leading-relaxed text-white/60">{item.text.en}</p>
//               </li>
//             ))}
//           </ol>
//         </section>

//         {/* Principles */}
//         <section className="max-w-2xl space-y-2">
//           <h3 className={sectionLabel}>Principles</h3>
//           <div className="flex flex-wrap gap-2">
//             {aboutStory.values.map((v) => (
//               <span
//                 key={v.title.en}
//                 className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80"
//               >
//                 {v.title.en}
//               </span>
//             ))}
//           </div>
//         </section>

//         <p className="max-w-2xl rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4 text-sm leading-relaxed text-white/75">
//           {aboutStory.currently.en}
//         </p>
//       </div>

//       <AnimatePresence>
//         {videoOpen && (
//           <IntroModal videoId={about.youtubeId} title={site.name} onClose={closeVideo} />
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }



"use client";

import AboutContent from "@/components/os/AboutContent";
import ProjectsContent from "@/components/os/ProjectsContent";

export default function AppContent({ id, projects, caseStudies }) {
  if (id === "about") return <AboutContent />;
  if (id === "projects") {
    return <ProjectsContent projects={projects} caseStudies={caseStudies} />;
  }

  return (
    <div className="flex h-full items-center justify-center p-8 text-center">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">{id}</p>
        <p className="mt-2 text-sm text-white/70">Content comes in a later step.</p>
      </div>
    </div>
  );
}