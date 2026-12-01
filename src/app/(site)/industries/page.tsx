import { CtaBand, PageHero, TitledGrid } from "@/components/ui";
import { industries } from "@/content/general";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industry-Focused IT Staffing & SAP Solutions",
  description:
    "UDSAV Techsoft supports IT, banking, manufacturing, healthcare, retail, telecom, logistics and consulting organizations with flexible IT staffing and SAP services.",
  path: "/industries",
  keywords: ["IT Solutions"],
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries We Serve"
        title="Industry-Focused Talent & Technology Solutions"
        lead="Different industries have different technology requirements, workforce challenges, and operational priorities. UDSAV Techsoft aims to support organizations across industries through flexible IT Staffing, Recruitment, and SAP Services."
        photo={photos.industries}
      />
      <section className="section">
        <div className="shell">
          <h2 className="sr-only">Industries</h2>
          <TitledGrid items={industries} />
        </div>
      </section>
      <CtaBand title="Let's Understand Your Industry Requirements." actions={[{ label: "Discuss Your Business Needs", href: "/request-consultation" }]} />
    </>
  );
}
