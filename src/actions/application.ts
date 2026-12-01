"use server";

import { randomUUID } from "node:crypto";
import { applicationSchema, fieldErrors, resumeFileSchema } from "@/lib/validation";
import { getPublishedJob } from "@/lib/jobs";
import { withinRateLimit } from "@/lib/rate-limit";
import { RESUME_BUCKET, serviceClient } from "@/lib/supabase/service";
import { MAX_RESUME_BYTES } from "@/content/forms";
import { isUuid } from "@/lib/types";
import type { FormResult } from "./enquiry";

const GENERIC_ERROR = "We couldn't submit your application just now. Please try again later.";
/** Signed upload links last two hours, so anything older was abandoned. */
const STALE_UPLOAD_MS = 3 * 60 * 60 * 1000;

type PrepareResult =
  | { ok: true; skip: true }
  | { ok: true; skip: false; ticket: string; path: string; token: string }
  | Extract<FormResult, { ok: false }>;

function validate(values: Record<string, string>) {
  const parsed = applicationSchema.safeParse(values);
  if (parsed.success) return { data: parsed.data, failure: null };
  return {
    data: null,
    failure: {
      ok: false as const,
      message: "Please check the highlighted fields.",
      errors: fieldErrors(parsed.error),
    },
  };
}

async function removeStaleUploads() {
  const supabase = serviceClient();
  const cutoff = new Date(Date.now() - STALE_UPLOAD_MS).toISOString();
  const { data } = await supabase.from("upload_tickets").select("id, path").lt("created_at", cutoff).limit(20);
  if (!data?.length) return;
  const { error } = await supabase.storage.from(RESUME_BUCKET).remove(data.map((row) => row.path));
  if (!error) await supabase.from("upload_tickets").delete().in("id", data.map((row) => row.id));
}

/**
 * Step 1: validate everything, then issue a one-time upload link. The browser sends the
 * file straight to private storage, so it never passes through the web server.
 */
export async function prepareResumeUpload(
  values: Record<string, string>,
  file: { name: string; size: number },
): Promise<PrepareResult> {
  if (values?.website) return { ok: true, skip: true };

  const { failure } = validate(values);
  const checkedFile = resumeFileSchema.safeParse(file);
  if (failure || !checkedFile.success) {
    return {
      ok: false,
      message: "Please check the highlighted fields.",
      errors: {
        ...failure?.errors,
        ...(checkedFile.success ? {} : { resume: checkedFile.error.issues[0].message }),
      },
    };
  }

  try {
    if (!(await withinRateLimit("resume", 5, 3600))) {
      return { ok: false, message: "Too many submissions. Please try again in an hour." };
    }
    await removeStaleUploads();

    const supabase = serviceClient();
    const path = `${randomUUID()}.pdf`;
    const { data: ticket, error: ticketError } = await supabase
      .from("upload_tickets")
      .insert({ path })
      .select("id")
      .single();
    if (ticketError) throw ticketError;

    const { data, error } = await supabase.storage.from(RESUME_BUCKET).createSignedUploadUrl(path);
    if (error) throw error;
    return { ok: true, skip: false, ticket: ticket.id, path, token: data.token };
  } catch (error) {
    console.error("Could not prepare resume upload", error);
    return { ok: false, message: GENERIC_ERROR };
  }
}

/** Step 2: claim the ticket, verify the stored file really is a PDF, then save. */
export async function submitApplication(
  values: Record<string, string>,
  ticket: string,
): Promise<FormResult> {
  const { data, failure } = validate(values);
  if (failure) return failure;
  if (!isUuid(ticket)) return { ok: false, message: GENERIC_ERROR };

  const supabase = serviceClient();
  let path: string | null = null;
  try {
    // Deleting the row claims it atomically: a ticket can be used only once.
    const { data: claimed, error: claimError } = await supabase
      .from("upload_tickets")
      .delete()
      .eq("id", ticket)
      .select("path")
      .maybeSingle();
    if (claimError) throw claimError;
    if (!claimed) return { ok: false, message: "This upload has expired. Please submit the form again." };
    path = claimed.path as string;

    const { data: blob, error: downloadError } = await supabase.storage.from(RESUME_BUCKET).download(path);
    if (downloadError) throw downloadError;
    const signature = Buffer.from(await blob.slice(0, 5).arrayBuffer()).toString("latin1");
    if (blob.size > MAX_RESUME_BYTES || signature !== "%PDF-") {
      await supabase.storage.from(RESUME_BUCKET).remove([path]);
      return {
        ok: false,
        message: "Please check the highlighted fields.",
        errors: { resume: "This file is not a valid PDF of 5 MB or less." },
      };
    }

    const job = values.jobId ? await getPublishedJob(values.jobId) : null;
    const { error } = await supabase.from("applications").insert({
      job_id: job?.id ?? null,
      job_title: job?.title ?? null,
      full_name: data.fullName,
      email: data.email,
      mobile: data.mobile,
      current_location: data.currentLocation,
      total_experience: data.totalExperience,
      relevant_experience: data.relevantExperience,
      primary_skills: data.primarySkills,
      employment_status: data.employmentStatus,
      preferred_location: data.preferredLocation,
      expected_compensation: data.expectedCompensation || null,
      notice_period: data.noticePeriod,
      linkedin_url: data.linkedinUrl || null,
      resume_path: path,
      consented_at: new Date().toISOString(),
    });
    if (error) throw error;
    return { ok: true };
  } catch (error) {
    console.error("Application submission failed", error);
    if (path) await supabase.storage.from(RESUME_BUCKET).remove([path]);
    return { ok: false, message: GENERIC_ERROR };
  }
}
