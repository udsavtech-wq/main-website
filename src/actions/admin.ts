"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminEmail } from "@/lib/admin-identity";
import { requireAdmin } from "@/lib/auth";
import { withinRateLimit } from "@/lib/rate-limit";
import { hasPublicSupabaseEnv } from "@/lib/supabase/env";
import { sessionClient } from "@/lib/supabase/server";
import { RESUME_BUCKET, serviceClient } from "@/lib/supabase/service";
import { applicationStatuses, enquiryStatuses, isUuid } from "@/lib/types";
import { fieldErrors, jobSchema, type FieldErrors } from "@/lib/validation";

export type LoginState = { error?: string; username?: string };

export async function signIn(_state: LoginState, formData: FormData): Promise<LoginState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!username || !password) return { error: "Enter your username and password.", username };
  if (!hasPublicSupabaseEnv()) return { error: "Supabase is not configured yet.", username };

  try {
    if (!(await withinRateLimit("login", 10, 900))) {
      return { error: "Too many attempts. Please wait 15 minutes and try again.", username };
    }
    const supabase = await sessionClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email: adminEmail(username), password });
    if (error || data.user.app_metadata?.role !== "admin") {
      if (!error) await supabase.auth.signOut();
      return { error: "Incorrect username or password.", username };
    }
  } catch (error) {
    console.error("Admin sign-in failed", error);
    return { error: "Sign-in is unavailable right now.", username };
  }
  redirect("/admin");
}

export async function signOut() {
  const supabase = await sessionClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

function idFrom(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!isUuid(id)) throw new Error("Invalid record id.");
  return id;
}

export type JobState = { message?: string; errors?: FieldErrors; values?: Record<string, string> };

export async function saveJob(_state: JobState, formData: FormData): Promise<JobState> {
  await requireAdmin();
  const values = Object.fromEntries(
    ["id", "title", "technology", "experience", "location", "employmentType", "description", "published"].map(
      (key) => [key, String(formData.get(key) ?? "")],
    ),
  );
  const parsed = jobSchema.safeParse(values);
  if (!parsed.success) {
    return { message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error), values };
  }
  const { employmentType, ...rest } = parsed.data;
  const row = { ...rest, employment_type: employmentType, published: values.published === "on" };
  const table = serviceClient().from("jobs");
  const { error } = values.id ? await table.update(row).eq("id", idFrom(formData)) : await table.insert(row);
  if (error) {
    console.error("Could not save job", error);
    return { message: "The job could not be saved. Please try again.", values };
  }
  revalidatePath("/admin", "layout");
  redirect("/admin/jobs");
}

export async function setJobPublished(formData: FormData) {
  await requireAdmin();
  const { error } = await serviceClient()
    .from("jobs")
    .update({ published: formData.get("published") === "true" })
    .eq("id", idFrom(formData));
  if (error) throw new Error(error.message);
  revalidatePath("/admin", "layout");
}

export async function deleteJob(formData: FormData) {
  await requireAdmin();
  const { error } = await serviceClient().from("jobs").delete().eq("id", idFrom(formData));
  if (error) throw new Error(error.message);
  revalidatePath("/admin", "layout");
  redirect("/admin/jobs");
}

async function updateStatus(table: "enquiries" | "applications", allowed: readonly string[], formData: FormData) {
  await requireAdmin();
  const status = String(formData.get("status") ?? "");
  if (!allowed.includes(status)) throw new Error("Invalid status.");
  const { error } = await serviceClient().from(table).update({ status }).eq("id", idFrom(formData));
  if (error) throw new Error(error.message);
  revalidatePath("/admin", "layout");
}

export async function setEnquiryStatus(formData: FormData) {
  await updateStatus("enquiries", enquiryStatuses, formData);
}

export async function setApplicationStatus(formData: FormData) {
  await updateStatus("applications", applicationStatuses, formData);
}

export async function deleteEnquiry(formData: FormData) {
  await requireAdmin();
  const { error } = await serviceClient().from("enquiries").delete().eq("id", idFrom(formData));
  if (error) throw new Error(error.message);
  revalidatePath("/admin", "layout");
  redirect("/admin/enquiries");
}

export async function deleteApplication(formData: FormData) {
  await requireAdmin();
  const id = idFrom(formData);
  const supabase = serviceClient();
  const { data, error } = await supabase.from("applications").select("resume_path").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  if (data) {
    // Remove the file first so a failure never leaves a resume nobody can find.
    const removed = await supabase.storage.from(RESUME_BUCKET).remove([data.resume_path]);
    if (removed.error) throw new Error(removed.error.message);
    const deleted = await supabase.from("applications").delete().eq("id", id);
    if (deleted.error) throw new Error(deleted.error.message);
  }
  revalidatePath("/admin", "layout");
  redirect("/admin/applications");
}
