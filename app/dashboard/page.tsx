import Link from "next/link";
import { getWorkspacesForUser, getActiveWorkspaceId } from "@/lib/db";

export default async function Dashboard() {
  const workspaces = await getWorkspacesForUser();
  const activeId = getActiveWorkspaceId(workspaces);
  const active = workspaces.find(w => w.id === activeId);

  return (
    <div className="space-y-6">
      <div>
        <div className="text-2xl font-semibold">Overview</div>
        <div className="mt-1 text-sm text-zinc-400">
          Workspace: {active?.name ?? "—"}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5">
          <div className="text-sm font-medium">Start here</div>
          <div className="mt-1 text-sm text-zinc-300">Log 3 interviews and tag pains. Coreframe will surface patterns.</div>
          <Link className="mt-4 inline-block rounded-2xl bg-[#4F7DFF] px-4 py-2 text-sm font-medium text-white hover:brightness-110" href="/dashboard/interviews">
            Log an interview
          </Link>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5">
          <div className="text-sm font-medium">Decision discipline</div>
          <div className="mt-1 text-sm text-zinc-300">The goal isn’t more notes — it’s a clear next move.</div>
          <Link className="mt-4 inline-block rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-2 text-sm hover:bg-zinc-900" href="/dashboard/patterns">
            View patterns
          </Link>
        </div>
      </div>
    </div>
  );
}
