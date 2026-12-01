import { NextResponse } from "next/server";
import { getRecord } from "@/components/admin/parts";
import { requireAdmin } from "@/lib/auth";
import { RESUME_BUCKET, serviceClient } from "@/lib/supabase/service";
import type { Application } from "@/lib/types";

/** Admin only: redirects to a download link that expires after one minute. */
export async function GET(_request: Request, context: RouteContext<"/admin/applications/[id]/resume">) {
  await requireAdmin();
  const row = await getRecord<Application>("applications", (await context.params).id);
  const safeName = row.full_name.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "candidate";
  const { data, error } = await serviceClient()
    .storage.from(RESUME_BUCKET)
    .createSignedUrl(row.resume_path, 60, { download: `${safeName}-resume.pdf` });
  if (error) return new NextResponse("The resume file could not be found.", { status: 404 });
  const response = NextResponse.redirect(data.signedUrl);
  response.headers.set("Cache-Control", "no-store");
  return response;
}
