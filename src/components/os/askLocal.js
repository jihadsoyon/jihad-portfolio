import { services } from "@/data/services";
import { skillItems } from "@/data/skills";
import { site } from "@/data/site";

// Tech name থেকে match করার key: "Next.js" -> "next", "Node.js" -> "node"
const keyOf = (name) =>
  name
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/\.js\b/g, "")
    .replace(/[^a-z0-9& ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const matchWord = (q, key) => new RegExp(`(^|[^a-z0-9])${escapeRe(key)}([^a-z0-9]|$)`).test(q);

// skills.js + services.js থেকে সব tech এক জায়গায়
const TECH = (() => {
  const map = new Map();
  const get = (name) => {
    const key = keyOf(name);
    if (key.length < 3) return null;
    if (!map.has(key)) map.set(key, { key, name, group: null, basic: false, service: null });
    return map.get(key);
  };
  skillItems.forEach((s) => {
    const e = get(s.name);
    if (e) e.group = s.group;
  });
  services.forEach((s) => {
    s.stack.forEach((t) => {
      const e = get(t);
      if (e && !e.service) e.service = s.title;
    });
    s.basics.forEach((t) => {
      const e = get(t);
      if (e) e.basic = true;
    });
  });
  return [...map.values()].sort((a, b) => b.key.length - a.key.length);
})();

const CONTACT = /\b(contact|email|reach|hire|hiring|available|availability|interview|message)\b/;
const SERVICE = /\b(price|pricing|cost|rate|rates|service|services|budget|charge|quote)\b/;
const PROJECT = /\b(project|projects|saas|app|apps|built|build|work|portfolio|show|example|case)\b/;
const SKILL = /\b(skill|skills|stack|tech|technologies|expertise|know|knows|use|uses)\b/;
const ABOUT = /\b(who|about|background|experience|journey|bio|location|where)\b/;

const STOP = new Set([
  "does", "know", "have", "show", "with", "what", "which", "the", "his", "her",
  "your", "any", "are", "for", "and", "use", "uses", "using", "me", "all", "who",
  "can", "is", "has", "you", "that", "this", "about", "him", "his", "them", "list",
]);

const tokens = (q) => q.split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !STOP.has(w));

const haystack = (p) =>
  `${p.title} ${p.role ?? ""} ${(p.tech ?? []).join(" ")} ${p.description ?? ""}`.toLowerCase();

function findTech(q) {
  return TECH.filter((t) => matchWord(q, t.key)).slice(0, 4);
}

function techLine(t) {
  const parts = [];
  if (t.group) parts.push(`listed under ${t.group}`);
  if (t.service) parts.push(`used in ${t.service}`);
  if (t.basic) parts.push("basic working knowledge");
  return `${t.name}: ${parts.join(", ")}.`;
}

// Mapping: query -> { text, label, run }। null হলে কোনো উত্তর নেই।
export function askLocal(raw, { projects = [], openWindow }) {
  const q = raw.toLowerCase().trim();
  if (q.length < 3) return null;

  const open = (id, title, text, label) => ({
    text,
    label,
    run: () => openWindow(id, title),
  });

  const techHits = findTech(q);

  // 1. Tech প্রশ্ন: "Does he know Next.js?"
  if (techHits.length) {
    if (PROJECT.test(q)) {
      const matched = projects.filter((p) => techHits.some((t) => haystack(p).includes(t.key)));
      if (matched.length) {
        return open(
          "projects",
          "Projects",
          `Projects using ${techHits.map((t) => t.name).join(", ")}: ${matched.map((p) => p.title).join(", ")}.`,
          "Open Projects"
        );
      }
    }
    const primary = techHits[0].group ? ["skills", "Skills"] : ["services", "Services"];
    return open(primary[0], primary[1], techHits.map(techLine).join(" "), `Open ${primary[1]}`);
  }

  // 2. Contact
  if (CONTACT.test(q)) {
    return open("contact", "Contact", `Best way to reach me is the Contact window. Email: ${site.email}`, "Open Contact");
  }

  // 3. Services / pricing
  if (SERVICE.test(q)) {
    return open("services", "Services", "Each service lists a starting price and timeline. Final scope is agreed after we talk.", "Open Services");
  }

  // 4. Projects
  if (PROJECT.test(q)) {
    const words = tokens(q);
    const matched = words.length ? projects.filter((p) => words.some((w) => haystack(p).includes(w))) : [];
    if (matched.length) {
      return open("projects", "Projects", `${matched.length} matching project(s): ${matched.map((p) => p.title).join(", ")}.`, "Open Projects");
    }
    return open(
      "projects",
      "Projects",
      `${projects.length} projects. Here are all of them: ${projects.map((p) => p.title).join(", ")}.`,
      "Open Projects"
    );
  }

  // 5. Skills (কোনো tech নাম match না করলে)
  if (SKILL.test(q)) {
    return open("skills", "Skills", "Here is my full stack, grouped by category. Tell me a specific tech to check it directly.", "Open Skills");
  }

  // 6. About
  if (ABOUT.test(q)) {
    return open("about", "About_Me.md", `${site.name}, ${site.designation}. Based in Dhaka, open to remote work.`, "Open About_Me.md");
  }

  return null;
}