import Link from "next/link";

export const metadata = {
  title: "404 | jihad.os",
};

export default function NotFound() {
  return (
    <main className="os-wallpaper relative flex min-h-screen items-center justify-center overflow-hidden px-4 text-white">
      <div aria-hidden className="os-grid" />

      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0B1220]/90 shadow-2xl backdrop-blur-xl">
        {/* Title bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-300/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          </div>
          <p className="font-mono text-xs text-white/60">Error_404.md</p>
          <span className="w-12" />
        </div>

        {/* Body */}
        <div className="p-6 md:p-8">
          <p className="font-mono text-xs text-white/45">~/jihad.os/404.md</p>

          <p className="mt-6 bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-7xl font-extrabold text-transparent md:text-8xl">
            404
          </p>

          <h1 className="mt-3 text-xl font-bold md:text-2xl">
            Page not found
          </h1>
          <p className="mt-2 text-sm text-white/60">
            The URL may be wrong, or this window no longer exists.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:brightness-110"
            >
              Back to desktop
            </Link>
            <Link
              href="/?open=projects"
              className="rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-white/85 transition hover:bg-white/10"
            >
              Open Projects
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}