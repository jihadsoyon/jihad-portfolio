const GITHUB_USER = "jihadsoyon";
const QUERY = `query($login:String!){ user(login:$login){
  contributionsCollection{ contributionCalendar{ totalContributions weeks{ contributionDays{ date contributionLevel } } } }
  pinnedItems(first:3, types:REPOSITORY){ nodes{ ...on Repository{ ...R } } }
  repositories(first:3, ownerAffiliations:OWNER, privacy:PUBLIC, isFork:false, orderBy:{field:STARGAZERS,direction:DESC}){ nodes{ ...R } }
}} fragment R on Repository{ name url stargazerCount primaryLanguage{ name } }`;

async function getGraph(headers) {
  if (!process.env.GITHUB_TOKEN) return {};
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers,
      body: JSON.stringify({ query: QUERY, variables: { login: GITHUB_USER } }),
      next: { revalidate: 600 },
    });
    const user = (await res.json()).data?.user;
    if (!user) return {};
    const pinned = user.pinnedItems.nodes;
    return {
      calendar: user.contributionsCollection.contributionCalendar,
      repos: pinned.length ? pinned : user.repositories.nodes,
    };
  } catch {
    return {};
  }
}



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
        ...(await getGraph(headers)),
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