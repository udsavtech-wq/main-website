import Link from "next/link";
import { deleteEnquiry, setEnquiryStatus } from "@/actions/admin";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Details, StatusForm, formatDate, getRecord } from "@/components/admin/parts";
import { serviceLabel } from "@/content/forms";
import { requireAdmin } from "@/lib/auth";
import { enquiryStatuses, type Enquiry } from "@/lib/types";

export default async function EnquiryDetail({ params }: PageProps<"/admin/enquiries/[id]">) {
  await requireAdmin();
  const enquiry = await getRecord<Enquiry>("enquiries", (await params).id);
  return (
    <div className="max-w-3xl">
      <Link href="/admin/enquiries" className="text-link">Back to enquiries</Link>
      <h1 className="mt-4 mb-6 text-2xl font-semibold">{enquiry.full_name}</h1>
      <Details
        items={[
          ["Received", formatDate(enquiry.created_at)],
          ["Company", enquiry.company_name],
          ["Business email", <a key="e" href={`mailto:${enquiry.business_email}`} className="text-royal underline">{enquiry.business_email}</a>],
          ["Contact number", enquiry.contact_number],
          ["Designation", enquiry.designation],
          ["Country", enquiry.country],
          ["Service", serviceLabel(enquiry.service)],
          ["Requirement", enquiry.description],
          ["Estimated resources", enquiry.resource_count],
          ["Expected start date", enquiry.expected_start],
        ]}
      />
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <StatusForm action={setEnquiryStatus} id={enquiry.id} statuses={enquiryStatuses} current={enquiry.status} />
        <DeleteButton action={deleteEnquiry} id={enquiry.id} confirmText="Permanently delete this enquiry?" />
      </div>
    </div>
  );
}
