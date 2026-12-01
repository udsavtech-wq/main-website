import { CtaBand, PageHero, Prose, Split, Steps, TitledGrid } from "@/components/ui";
import { aboutApproach, coreValues } from "@/content/general";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About UDSAV Techsoft – IT & SAP Consulting",
  description:
    "Learn about UDSAV Techsoft, an IT services and consulting company in Hyderabad delivering IT staffing, recruitment, SAP Managed Services and technology consulting.",
  path: "/about",
  keywords: ["IT Services Company"],
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About UDSAV Techsoft – Enabling Businesses Through Talent & Technology"
        lead="UDSAV Techsoft Pvt. Ltd. is an IT services and consulting organization delivering IT Staffing, Recruitment, SAP Managed Services, and Technology Consulting solutions."
        photo={photos.about}
      />
      <Split title="Who we are">
        <Prose
          paragraphs={[
            "We believe successful businesses are built through the right combination of skilled professionals, technology expertise, and strong partnerships.",
            "Our approach is centered on understanding client requirements, identifying the right capabilities, and delivering solutions that align with business objectives.",
          ]}
        />
      </Split>
      <section className="bg-mist section">
        <div className="shell grid gap-8 lg:grid-cols-2">
          {[
            { title: "Our Mission", body: "To empower businesses with reliable technology talent and enterprise IT solutions while building long-term partnerships through service excellence, flexibility, and accountability." },
            { title: "Our Vision", body: "To become a trusted technology and workforce solutions partner for organizations seeking dependable IT Staffing, SAP Services, and consulting capabilities." },
          ].map((block) => (
            <div key={block.title} className="border-t-4 border-teal bg-white p-8 lg:p-11">
              <h2 className="text-2xl font-semibold">{block.title}</h2>
              <p className="mt-5 text-lg leading-relaxed">{block.body}</p>
            </div>
          ))}
        </div>
      </section>
      <Split title="Our Core Values">
        <TitledGrid items={coreValues} />
      </Split>
      <Split title="Our Approach" tone="mist">
        <Steps items={aboutApproach} />
      </Split>
      <CtaBand
        title="Looking for a Reliable IT Staffing or SAP Services Partner?"
        body="Let's discuss how UDSAV Techsoft can support your business."
        actions={[{ label: "Connect With Our Team", href: "/contact" }]}
      />
    </>
  );
}
