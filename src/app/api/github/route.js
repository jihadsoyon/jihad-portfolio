const GITHUB_USER = "jihadsoyon";

export async function GET() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "jihad-os-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/events/public?per_page=100`,
      { headers, next: { revalidate: 600 } }
    );
    if (!res.ok) {
      return Response.json({ error: "GitHub unavailable" }, { status: 502 });
    }

    const events = await res.json();
    const pushes = events.filter((e) => e.type === "PushEvent");

    // প্রতিটি push কমপক্ষে ১ commit ধরা হচ্ছে। payload-এ size 0 এলেও ১ গোনা হবে।
    const commits = pushes.reduce((sum, e) => {
      const n =
        e.payload?.size ||
        e.payload?.distinct_size ||
        e.payload?.commits?.length ||
        0;
      return sum + Math.max(1, n);
    }, 0);

    return Response.json(
      {
        commits,
        pushes: pushes.length,
        lastActivity: events[0]?.created_at ?? null,
        profile: `https://github.com/${GITHUB_USER}`,
      },
      { headers: { "Cache-Control": "public, max-age=600" } }
    );
  } catch {
    return Response.json({ error: "GitHub unavailable" }, { status: 502 });
  }
}