import Link from "next/link";
import { deleteApplication, setApplicationStatus } from "@/actions/admin";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Details, StatusForm, formatDate, getRecord } from "@/components/admin/parts";
import { requireAdmin } from "@/lib/auth";
import { applicationStatuses, type Application } from "@/lib/types";

export default async function ApplicationDetail({ params }: PageProps<"/admin/applications/[id]">) {
  await requireAdmin();
  const row = await getRecord<Application>("applications", (await params).id);
  return (
    <div className="max-w-3xl">
      <Link href="/admin/applications" className="text-link">Back to applications</Link>
      <div className="mt-4 mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{row.full_name}</h1>
        <a href={`/admin/applications/${row.id}/resume`} className="btn btn-primary">Download resume</a>
      </div>
      <Details
        items={[
          ["Received", formatDate(row.created_at)],
          ["Applied for", row.job_title ?? "General submission"],
          ["Email", <a key="e" href={`mailto:${row.email}`} className="text-royal underline">{row.email}</a>],
          ["Mobile", row.mobile],
          ["Current location", row.current_location],
          ["Preferred work location", row.preferred_location],
          ["Total experience", row.total_experience],
          ["Relevant experience", row.relevant_experience],
          ["Primary skills", row.primary_skills],
          ["Employment status", row.employment_status],
          ["Notice period", row.notice_period],
          ["Expected compensation", row.expected_compensation],
          ["LinkedIn", row.linkedin_url && <a key="l" href={row.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-royal underline">{row.linkedin_url}</a>],
          ["Consent given", formatDate(row.consented_at)],
        ]}
      />
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <StatusForm action={setApplicationStatus} id={row.id} statuses={applicationStatuses} current={row.status} />
        <DeleteButton action={deleteApplication} id={row.id} confirmText="Permanently delete this application and its resume?" />
      </div>
    </div>
  );
}
