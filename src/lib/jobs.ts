import "server-only";
import { serviceClient } from "./supabase/service";
import { isUuid, type Job } from "./types";

/** `null` means the list could not be loaded, which is different from "no openings". */
export async function getPublishedJobs(): Promise<Job[] | null> {
  try {
    const { data, error } = await serviceClient()
      .from("jobs")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data as Job[];
  } catch (error) {
    console.error("Could not load jobs", error);
    return null;
  }
}

export async function getPublishedJob(id: string): Promise<Job | null> {
  if (!isUuid(id)) return null;
  try {
    const { data, error } = await serviceClient()
      .from("jobs")
      .select("*")
      .eq("id", id)
      .eq("published", true)
      .maybeSingle();
    if (error) throw error;
    return data as Job | null;
  } catch (error) {
    console.error("Could not load job", error);
    return null;
  }
}
