import "server-only";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { serviceClient } from "./supabase/service";

/**
 * Per-visitor limit backed by the database. IP addresses are stored only as keyed hashes.
 * The IP comes from proxy headers, which Vercel sets. On other hosting, make sure the
 * reverse proxy overwrites them.
 */
export async function withinRateLimit(action: string, max: number, windowSeconds: number) {
  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-real-ip") ??
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const hash = createHmac("sha256", process.env.SUPABASE_SECRET_KEY ?? "").update(ip).digest("hex");
  const { data, error } = await serviceClient().rpc("check_rate_limit", {
    p_key: `${action}:${hash}`,
    p_max: max,
    p_window_seconds: windowSeconds,
  });
  if (error) throw new Error(`Rate limit check failed: ${error.message}`);
  return data === true;
}
