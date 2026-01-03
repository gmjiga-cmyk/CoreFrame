import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid md:grid-cols-[260px_1fr]">
      <aside className="border-r border-zinc-900 bg-zinc-950/60 p-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-2xl border border-zinc-800 bg-zinc-900" />
          <span className="font-semibold">Coreframe</span>
        </Link>

        <nav className="mt-6 grid gap-1">
          <Link className="rounded-2xl px-3 py-2 text-sm hover:bg-zinc-900" href="/dashboard">Overview</Link>
          <Link className="rounded-2xl px-3 py-2 text-sm hover:bg-zinc-900" href="/dashboard/interviews">Interviews</Link>
          <Link className="rounded-2xl px-3 py-2 text-sm hover:bg-zinc-900" href="/dashboard/patterns">Patterns</Link>
          <Link className="rounded-2xl px-3 py-2 text-sm hover:bg-zinc-900" href="/dashboard/settings">Settings</Link>
        </nav>

        <form className="mt-6" action="/api/logout" method="post">
          <button className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm hover:bg-zinc-900">
            Log out
          </button>
        </form>
      </aside>

      <main className="p-6">{children}</main>
    </div>
  );
}
