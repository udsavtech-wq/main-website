import { deleteJob } from "@/actions/admin";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { JobForm } from "@/components/admin/JobForm";
import { getRecord } from "@/components/admin/parts";
import { requireAdmin } from "@/lib/auth";
import type { Job } from "@/lib/types";

export default async function EditJob({ params }: PageProps<"/admin/jobs/[id]">) {
  await requireAdmin();
  const job = await getRecord<Job>("jobs", (await params).id);
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">Edit job</h1>
      <JobForm key={job.updated_at} job={job} />
      <div className="mt-6">
        <DeleteButton action={deleteJob} id={job.id} confirmText="Delete this job opening? Applications already received will be kept." />
      </div>
    </>
  );
}
