import { MDXRemote } from "next-mdx-remote/rsc";
import Desktop from "@/components/os/Desktop";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

export default function HomePage() {
  const projects = getAllProjects();

  // Prottek project-er MDX case study server-e render hoy, client-e element hisebe jay
  const caseStudies = {};
  for (const p of projects) {
    const full = getProjectBySlug(p.slug);
    if (full?.content) {
      caseStudies[p.slug] = <MDXRemote source={full.content} />;
    }
  }

  return <Desktop projects={projects} caseStudies={caseStudies} />;
}