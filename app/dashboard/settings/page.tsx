import { getWorkspacesForUser } from "@/lib/db";

export default async function Settings() {
  const workspaces = await getWorkspacesForUser();

  return (
    <div className="space-y-6">
      <div>
        <div className="text-2xl font-semibold">Settings</div>
        <div className="mt-1 text-sm text-zinc-400">Workspaces (v1).</div>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5">
        <div className="text-sm font-medium">Your workspaces</div>
        <div className="mt-3 grid gap-2">
          {workspaces.map(w => (
            <div key={w.id} className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-950 px-3 py-2">
              <div className="text-sm">{w.name}</div>
              <div className="text-xs text-zinc-500">{w.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
