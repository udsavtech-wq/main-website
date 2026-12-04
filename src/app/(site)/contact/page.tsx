import Link from "next/link";
import { ContactButtons } from "@/components/ContactButtons";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Arrow, Split } from "@/components/ui";
import { company, contact, fullAddress, mapSearch, placeholders, websiteUrl } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact UDSAV Techsoft",
  description:
    "Contact UDSAV Techsoft Pvt. Ltd. in Puppalaguda, Hyderabad, for IT staffing, recruitment, SAP Managed Services, consulting and career enquiries.",
  path: "/contact",
  keywords: ["IT Services Contact"],
});

const mapQuery = encodeURIComponent(mapSearch);

export default function ContactPage() {
  const details = [
    ["Email", contact.email || placeholders.email],
    ["Phone", contact.phones.join(", ") || placeholders.phone],
    ["Website", websiteUrl || placeholders.website],
  ];
  return (
    <>
      <header className="bg-navy py-14 text-slate-200 lg:py-20">
        <div className="shell">
          <h1 className="text-4xl font-semibold tracking-tight text-white lg:text-5xl">Connect With UDSAV Techsoft</h1>
          <p className="mt-5 max-w-3xl text-lg">
            We would love to hear from you. Whether you are an organization seeking IT Staffing and SAP Managed Services or a professional exploring career opportunities, our team welcomes your enquiry.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h-section">Company Details</h2>
            <p className="mt-6 font-display text-lg font-semibold text-ink">{company.legalName}</p>
            <address className="mt-2 max-w-md leading-relaxed not-italic">{fullAddress}</address>
            <dl className="mt-8 border-t border-line">
              {details.map(([term, value]) => (
                <div key={term} className="grid grid-cols-[6rem_1fr] border-b border-line py-3.5">
                  <dt>{term}</dt>
                  <dd className="font-medium break-words text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8"><ContactButtons /></div>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="font-semibold">Business Enquiries</h3>
                <p className="mt-2 text-sm leading-relaxed">For IT Staffing, Recruitment, SAP Managed Services, and Consulting requirements, contact our business development team.</p>
              </div>
              <div>
                <h3 className="font-semibold">Career Enquiries</h3>
                <p className="mt-2 mb-3 text-sm leading-relaxed">For employment opportunities, submit your resume through our Careers page.</p>
                <Link href="/careers" className="text-link">Go to Careers <Arrow /></Link>
              </div>
            </div>
          </div>
          <div className="flex min-h-96 flex-col">
            <iframe
              title="Map showing the UDSAV Techsoft office address"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="w-full flex-1 border border-line"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer" className="text-link mt-4">
              Open in Google Maps <Arrow />
            </a>
          </div>
        </div>
      </section>

      <Split title="Let's Start a Conversation." intro="Send us your business requirement using this form." tone="mist">
        <EnquiryForm submitLabel="Send an Enquiry" />
      </Split>
    </>
  );
}
