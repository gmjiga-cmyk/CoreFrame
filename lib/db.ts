export type User = { id: string; email?: string };

export type Workspace = { id: string; name: string; role?: string };

// Minimal placeholder implementations — replace with real DB logic
export async function requireUser(): Promise<User> {
  // In a real app, you'd verify the session and return the authenticated user
  return { id: "test-user" };
}

export async function getWorkspacesForUser(): Promise<Workspace[]> {
  // Replace with actual DB query to fetch workspaces for the current user
  return [
    { id: "workspace-1", name: "Personal", role: "owner" },
    { id: "workspace-2", name: "Acme Corp", role: "member" }
  ];
}

export function getActiveWorkspaceId(workspaces: Workspace[] | null | undefined): string | null {
  return workspaces && workspaces.length > 0 ? workspaces[0].id : null;
}
