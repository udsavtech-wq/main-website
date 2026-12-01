import { CategoryTable, CtaBand, PageHero } from "@/components/ui";
import { technologyCategories } from "@/content/general";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Technology Staffing & Consulting Expertise",
  description:
    "Technology capabilities at UDSAV Techsoft: SAP and enterprise applications, software development, cloud, data, quality assurance, cybersecurity and networking.",
  path: "/technology",
  keywords: ["Technology Staffing", "Technology Recruitment Services"],
});

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology Expertise"
        title="Technology Capabilities to Support Your Digital Enterprise"
        lead="Our technology staffing and consulting capabilities span multiple technology domains, enabling organizations to access specialized expertise based on their business and project requirements."
        photo={photos.technology}
      />
      <section className="section">
        <div className="shell">
          <h2 className="h-section mb-10">Technology Categories</h2>
          <CategoryTable categories={technologyCategories} />
        </div>
      </section>
      <CtaBand title="Looking for Professionals With Specialized Technical Skills?" actions={[{ label: "Submit Your Technology Requirements", href: "/request-consultation" }]} />
    </>
  );
}
