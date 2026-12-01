import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { hasPublicSupabaseEnv, supabasePublishableKey, supabaseUrl } from "@/lib/supabase/env";

/** Keeps the admin session cookie fresh. Access control itself lives in requireAdmin(). */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  if (!hasPublicSupabaseEnv()) return response;

  const supabase = createServerClient(supabaseUrl, supabasePublishableKey, {
    cookieOptions: { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" },
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (toSet, headers) => {
        for (const { name, value } of toSet) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of toSet) response.cookies.set(name, value, options);
        for (const [key, value] of Object.entries(headers ?? {})) response.headers.set(key, value);
      },
    },
  });
  await supabase.auth.getUser();
  return response;
}

export const config = { matcher: "/admin/:path*" };
