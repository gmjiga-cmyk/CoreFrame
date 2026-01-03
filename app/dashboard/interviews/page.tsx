import { supabaseServer } from "@/lib/supabase/server";
import { getWorkspacesForUser, getActiveWorkspaceId, requireUser } from "@/lib/db";

export default async function Interviews() {
  const supabase = supabaseServer();
  const user = await requireUser();
  const workspaces = await getWorkspacesForUser();
  const workspaceId = getActiveWorkspaceId(workspaces);
  const active = workspaces[0];

  const { data: interviews } = await supabase
    .from("interviews")
    .select("id,title,intensity,created_at")
    .eq("workspace_id", workspaceId!)
    .order("created_at", { ascending: false });

  async function createInterview(formData: FormData) {
    "use server";
    const supabase = supabaseServer();
    const user = await requireUser();
    const workspaces = await getWorkspacesForUser();
    const workspaceId = getActiveWorkspaceId(workspaces);

    const title = String(formData.get("title") ?? "").trim();
    const notes = String(formData.get("notes") ?? "").trim();
    const intensity = Number(formData.get("intensity") ?? 3);

    if (!title || !notes) throw new Error("Missing title/notes.");

    const { error } = await supabase.from("interviews").insert({
      workspace_id: workspaceId,
      title,
      notes,
      intensity,
      created_by: user.id
    });

    if (error) throw error;
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="text-2xl font-semibold">Interviews</div>
        <div className="mt-1 text-sm text-zinc-400">Workspace: {active?.name ?? "—"}</div>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5">
        <div className="text-sm font-medium">Log a new interview</div>
        <form action={createInterview} className="mt-4 grid gap-3">
          <input
            name="title"
            placeholder="Title (e.g., 'Interview #4 — onboarding pain')"
            className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm"
          />
          <textarea
            name="notes"
            placeholder="Paste notes or transcript…"
            className="min-h-[140px] w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm"
          />
          <div className="flex items-center gap-3">
            <label className="text-sm text-zinc-300">Intensity</label>
            <select
              name="intensity"
              defaultValue="3"
              className="rounded-2xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm"
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
            <button className="ml-auto rounded-2xl bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 hover:bg-white">
              Save
            </button>
          </div>
        </form>
      </div>

      <div className="grid gap-3">
        {(interviews ?? []).map((i: any) => (
          <div key={i.id} className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5">
            <div className="font-medium">{i.title}</div>
            <div className="mt-1 text-xs text-zinc-500">
              Intensity {i.intensity} • {new Date(i.created_at).toLocaleString()}
            </div>
          </div>
        ))}
        {(interviews ?? []).length === 0 && (
          <div className="text-sm text-zinc-400">No interviews yet. Log your first one above.</div>
        )}
      </div>
    </div>
  );
}
