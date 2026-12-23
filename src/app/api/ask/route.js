import { getAllProjects } from "@/lib/projects";
import { services } from "@/data/services";
import { skillCategories, skillItems } from "@/data/skills";
import { site } from "@/data/site";

const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const MAX_PER_MINUTE = 8;
const hits = new Map(); // ip -> timestamps (simple in-memory rate limit)

function allowed(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= MAX_PER_MINUTE) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

function buildContext() {
  const skills = skillCategories
    .map((c) => {
      const names = skillItems.filter((s) => s.group === c).map((s) => s.name);
      return names.length ? `${c}: ${names.join(", ")}` : null;
    })
    .filter(Boolean)
    .join("\n");

  const svc = services
    .map(
      (s) =>
        `- ${s.title}: ${s.short} Stack: ${s.stack.join(", ")}. ` +
        `Basic working knowledge only: ${s.basics.join(", ") || "none"}. ` +
        `Starting price: ${s.price || "not set"}. Timeline: ${s.timeline || "not set"}. ` +
        `Includes: ${s.includes.join("; ")}.`
    )
    .join("\n");

  const projects = getAllProjects()
    .map(
      (p) =>
        `- ${p.title} (${p.role ?? "Project"}): ${p.description ?? ""} ` +
        `Tech: ${(p.tech ?? []).join(", ")}. ${(p.metrics ?? []).join(". ")}`
    )
    .join("\n");

  return `
PROFILE
Name: ${site.name}. Role: ${site.designation}. Based in Dhaka, Bangladesh (UTC+6). Open to remote work.
Email: ${site.email}

SKILLS (grouped by category)
${skills}

SERVICES
${svc}

PROJECTS
${projects}
`.trim();
}

const SYSTEM = `
You are the assistant inside ${site.name}'s portfolio OS. Answer visitors' questions about ${site.name} using ONLY the context below.

First decide what kind of question it is:

1. Technology or skill question (for example "Does he know Python?" or "Can he use PostgreSQL?"):
- If the technology appears in the SKILLS or SERVICES stack in the context, confirm it, name its category, and say "basic working knowledge" if it is listed as basic.
- If it does NOT appear in the context, say politely that it is not in the tech stack listed on this site, so you cannot confirm it. Suggest checking the Skills window or emailing ${site.email} to ask directly. Do not say that ${site.name} does not know it, and do not guess.

2. Projects, services, pricing or availability: answer from the context in 1 to 3 short sentences.

3. Personal or current information that is not in the context (for example "what is he doing now?"): politely say this is not listed on the site, and suggest emailing ${site.email}.

General rules:
- Answer in 1 to 3 short sentences, in English. No greetings and no sign-offs.
- Never quote skill level numbers. They are internal placeholders.
- Never invent skills, projects, prices, dates or experience.
- At the very end of every answer, on its own line, add exactly one tag: [[open:X]] where X is one of: skills, projects, services, contact, about. Use skills for any technology question. Use [[open:none]] if no window fits.

CONTEXT
${buildContext()}
`.trim();

export async function POST(request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return Response.json({ error: "AI is not configured." }, { status: 503 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!allowed(ip)) {
    return Response.json({ error: "Too many questions. Try again in a minute." }, { status: 429 });
  }

  let question = "";
  try {
    ({ question = "" } = await request.json());
  } catch {
    return Response.json({ error: "Bad request." }, { status: 400 });
  }
  question = String(question).trim().slice(0, 300);
  if (question.length < 3) {
    return Response.json({ error: "Question is too short." }, { status: 400 });
  }

  const upstream = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:streamGenerateContent?alt=sse`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": key,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents: [{ role: "user", parts: [{ text: question }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 600 },
      }),
      signal: request.signal,
    }
  );

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => "");
    console.error("[ask] Gemini error", upstream.status, detail.slice(0, 500));
    return Response.json(
      { error: `AI unavailable (Gemini ${upstream.status}).` },
      { status: 502 }
    );
  }

  // Gemini SSE থেকে শুধু text বের করে plain text stream হিসেবে পাঠানো
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const stream = new ReadableStream({
    async start(controller) {
      const reader = upstream.body.getReader();
      let buf = "";
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += decoder.decode(value, { stream: true });
          let idx;
          while ((idx = buf.indexOf("\n")) !== -1) {
            const line = buf.slice(0, idx).trim();
            buf = buf.slice(idx + 1);
            if (!line.startsWith("data:")) continue;
            try {
              const json = JSON.parse(line.slice(5));
              const text = json.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("");
              if (text) controller.enqueue(encoder.encode(text));
            } catch {
              // অসম্পূর্ণ chunk হলে skip
            }
          }
        }
      } catch {
        // client বন্ধ হলে বা network error হলে নীরবে শেষ
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}