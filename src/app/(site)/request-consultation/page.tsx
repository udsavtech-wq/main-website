import { ContactButtons } from "@/components/ContactButtons";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Split } from "@/components/ui";
import { serviceOptions } from "@/content/forms";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Request a Consultation | UDSAV Techsoft",
  description:
    "Tell UDSAV Techsoft about your IT staffing, SAP Managed Services or IT consulting requirement and request a consultation.",
  path: "/request-consultation",
});

export default async function RequestConsultationPage({ searchParams }: PageProps<"/request-consultation">) {
  const { service } = await searchParams;
  const selected = serviceOptions.find((option) => option.value === service)?.value ?? "";
  return (
    <>
      <header className="bg-navy py-14 text-slate-200 lg:py-20">
        <div className="shell">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white lg:text-5xl">Let&apos;s Discuss Your Business Requirements.</h1>
          <p className="mt-5 max-w-3xl text-lg">
            Whether you are looking for IT Staffing, specialized technology professionals, SAP Managed Services, or IT Consulting, our team is ready to understand your requirements.
          </p>
        </div>
      </header>
      <Split title="Business Enquiry Form" intro="Share a few details about your business needs, and our team can connect with you to discuss suitable solutions.">
        <EnquiryForm key={selected} initialService={selected} submitLabel="Submit Business Enquiry" />
        <div className="mt-14 border-t border-line pt-8">
          <h2 className="mb-5 text-xl font-semibold">Prefer to speak directly?</h2>
          <ContactButtons />
        </div>
      </Split>
    </>
  );
}
