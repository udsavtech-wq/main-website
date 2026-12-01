import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { hasPublicSupabaseEnv } from "./supabase/env";
import { sessionClient } from "./supabase/server";

export const getAdmin = cache(async () => {
  if (!hasPublicSupabaseEnv()) return null;
  const supabase = await sessionClient();
  const { data } = await supabase.auth.getUser();
  return data.user?.app_metadata?.role === "admin" ? data.user : null;
});

/** Call at the top of every admin page, server action and route handler. */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
