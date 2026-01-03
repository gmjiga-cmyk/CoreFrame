import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Creates a server Supabase client using the service role key
export const supabaseServer = (): SupabaseClient =>
  createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SERVICE_KEY ?? ""
  );
