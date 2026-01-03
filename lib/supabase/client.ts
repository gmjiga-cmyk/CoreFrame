import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Creates a browser Supabase client using NEXT_PUBLIC env variables
export const supabaseBrowser = (): SupabaseClient =>
  createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ""
  );
