import Link from "next/link";
import { setJobPublished } from "@/actions/admin";
import { Table, formatDate } from "@/components/admin/parts";
import { requireAdmin } from "@/lib/auth";
import { serviceClient } from "@/lib/supabase/service";
import type { Job } from "@/lib/types";

export default async function AdminJobs() {
  await requireAdmin();
  const { data, error } = await serviceClient().from("jobs").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Job openings</h1>
        <Link href="/admin/jobs/new" className="btn btn-primary">Add job</Link>
      </div>
      <Table
        empty="No job openings yet."
        headings={["Job title", "Location", "Created", "Visibility", "Actions"]}
        rows={(data as Job[]).map((job) => ({
          key: job.id,
          cells: [
            <span key="t" className="font-medium text-ink">{job.title}</span>,
            job.location,
            formatDate(job.created_at),
            job.published ? "Published" : "Hidden",
            <div key="a" className="flex gap-4">
              <Link href={`/admin/jobs/${job.id}`} className="text-link">Edit</Link>
              <form action={setJobPublished}>
                <input type="hidden" name="id" value={job.id} />
                <input type="hidden" name="published" value={String(!job.published)} />
                <button type="submit" className="text-link cursor-pointer">{job.published ? "Unpublish" : "Publish"}</button>
              </form>
            </div>,
          ],
        }))}
      />
    </>
  );
}
