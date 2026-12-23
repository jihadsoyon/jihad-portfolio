// "use client";

// import AboutContent from "@/components/os/AboutContent";
// import ContactContent from "@/components/os/ContactContent";
// import ProjectsContent from "@/components/os/ProjectsContent";
// import ServicesContent from "@/components/os/ServicesContent";
// import SkillsContent from "@/components/os/SkillsContent";

// export default function AppContent({ id, projects, caseStudies }) {
//   if (id === "about") return <AboutContent />;
//   if (id === "projects") {
//     return <ProjectsContent projects={projects} caseStudies={caseStudies} />;
//   }
//   if (id === "skills") return <SkillsContent />;
//   if (id === "services") return <ServicesContent />;
//   if (id === "contact") return <ContactContent />;

//   return (
//     <div className="flex h-full items-center justify-center p-8 text-center">
//       <div>
//         <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">{id}</p>
//         <p className="mt-2 text-sm text-white/70">Content comes in a later step.</p>
//       </div>
//     </div>
//   );
// }

"use client";

import AboutContent from "@/components/os/AboutContent";
import ContactContent from "@/components/os/ContactContent";
import ProjectsContent from "@/components/os/ProjectsContent";
import ServicesContent from "@/components/os/ServicesContent";
import SkillsContent from "@/components/os/SkillsContent";
import TerminalContent from "@/components/os/TerminalContent";

export default function AppContent({ id, projects, caseStudies }) {
  if (id === "about") return <AboutContent />;
  if (id === "projects") {
    return <ProjectsContent projects={projects} caseStudies={caseStudies} />;
  }
  if (id === "skills") return <SkillsContent />;
  if (id === "services") return <ServicesContent />;
  if (id === "contact") return <ContactContent />;
  if (id === "terminal") return <TerminalContent projects={projects} />;

  return null;
} 