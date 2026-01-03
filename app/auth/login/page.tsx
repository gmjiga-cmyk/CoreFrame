"use client";

import Link from "next/link";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function Login() {
  const supabase = supabaseBrowser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return setErr(error.message);
    window.location.href = "/dashboard";
  }

  return (
    <div className="min-h-screen grid place-items-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6">
        <div className="text-xl font-semibold">Log in</div>
        <div className="mt-1 text-sm text-zinc-400">Straight to decisions.</div>

        <form className="mt-5 space-y-3" onSubmit={onSubmit}>
          <input className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm"
            placeholder="Email" type="email" name="email" autoComplete="email" required value={email} onChange={(e)=>setEmail(e.target.value)} />
          <input className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm"
            placeholder="Password" type="password" name="password" autoComplete="current-password" required value={password} onChange={(e)=>setPassword(e.target.value)} />
          {err && <div className="text-sm text-red-400">{err}</div> }
          <button disabled={loading} className="w-full rounded-2xl bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 hover:bg-white disabled:opacity-50">
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <div className="mt-4 text-sm text-zinc-400">
          New here?{" "}
          <Link className="text-zinc-200 underline" href="/auth/signup">Create an account</Link>
        </div>
      </div>
    </div>
  );
}
