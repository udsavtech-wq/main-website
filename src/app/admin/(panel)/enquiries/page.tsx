import Link from "next/link";
import { Filters, Pagination, Table, formatDate, listRecords, statusLabel } from "@/components/admin/parts";
import { serviceLabel } from "@/content/forms";
import { requireAdmin } from "@/lib/auth";
import { enquiryStatuses, type Enquiry } from "@/lib/types";

export default async function AdminEnquiries({ searchParams }: PageProps<"/admin/enquiries">) {
  await requireAdmin();
  const { rows, status, page, pages } = await listRecords<Enquiry>("enquiries", enquiryStatuses, await searchParams);
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">Enquiries</h1>
      <Filters base="/admin/enquiries" statuses={enquiryStatuses} current={status} />
      <Table
        empty="No enquiries found."
        headings={["Name", "Company", "Service", "Received", "Status"]}
        rows={rows.map((row) => ({
          key: row.id,
          cells: [
            <Link key="n" href={`/admin/enquiries/${row.id}`} className="font-medium text-royal underline">{row.full_name}</Link>,
            row.company_name,
            serviceLabel(row.service),
            formatDate(row.created_at),
            statusLabel(row.status),
          ],
        }))}
      />
      <Pagination base="/admin/enquiries" page={page} pages={pages} status={status} />
    </>
  );
}
