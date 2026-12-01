import Link from "next/link";
import { Filters, Pagination, Table, formatDate, listRecords, statusLabel } from "@/components/admin/parts";
import { requireAdmin } from "@/lib/auth";
import { applicationStatuses, type Application } from "@/lib/types";

export default async function AdminApplications({ searchParams }: PageProps<"/admin/applications">) {
  await requireAdmin();
  const { rows, status, page, pages } = await listRecords<Application>("applications", applicationStatuses, await searchParams);
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">Applications</h1>
      <Filters base="/admin/applications" statuses={applicationStatuses} current={status} />
      <Table
        empty="No applications found."
        headings={["Candidate", "Applied for", "Experience", "Received", "Status", "Resume"]}
        rows={rows.map((row) => ({
          key: row.id,
          cells: [
            <Link key="n" href={`/admin/applications/${row.id}`} className="font-medium text-royal underline">{row.full_name}</Link>,
            row.job_title ?? "General submission",
            row.total_experience,
            formatDate(row.created_at),
            statusLabel(row.status),
            <a key="r" href={`/admin/applications/${row.id}/resume`} className="text-link">Download</a>,
          ],
        }))}
      />
      <Pagination base="/admin/applications" page={page} pages={pages} status={status} />
    </>
  );
}
