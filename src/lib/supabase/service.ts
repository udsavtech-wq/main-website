import "server-only";
import { createClient } from "@supabase/supabase-js";
import { RESUME_BUCKET_NAME } from "@/content/forms";
import { supabaseUrl } from "./env";

export const RESUME_BUCKET = RESUME_BUCKET_NAME;

/** Full-access client using the secret key. Server only: bypasses Row Level Security. */
export function serviceClient() {
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!supabaseUrl || !key) throw new Error("Supabase environment variables are not configured.");
  return createClient(supabaseUrl, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
