import { JsonLd } from "@/components/JsonLd";
import { CategoryTable, CtaBand, PageHero, Prose, RuledList, Split, Steps } from "@/components/ui";
import { enquiryHref } from "@/content/forms";
import { photos } from "@/content/photos";
import { recruitmentProcess, staffingModels, staffingServices, staffingTechnology } from "@/content/services";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

const description =
  "IT staffing and recruitment services from UDSAV Techsoft: permanent hiring, contract staffing, contract-to-hire and IT resource augmentation in Hyderabad and across India.";

export const metadata = pageMetadata({
  title: "IT Staffing & Recruitment Services in India",
  description,
  path: "/services/it-staffing",
  keywords: ["IT Staffing", "IT Resource Augmentation", "Contract IT Staffing", "Permanent IT Recruitment", "IT Recruitment Services in Hyderabad"],
});

export default function ItStaffingPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("IT Staffing & Recruitment", description, "/services/it-staffing")} />
      <PageHero
        eyebrow="IT Staffing & Recruitment"
        title="IT Staffing Solutions That Help You Build High-Performing Teams"
        lead="Access skilled IT professionals, reduce hiring complexities, and scale your workforce with flexible staffing and recruitment solutions."
        photo={photos.staffing}
        actions={[{ label: "Request IT Staffing Support", href: enquiryHref("it-staffing") }]}
      />
      <Split title="The right talent at the right time">
        <Prose
          paragraphs={[
            "Finding the right technology talent at the right time is one of the biggest challenges for growing organizations.",
            "UDSAV Techsoft provides IT Staffing and Recruitment Services designed to help businesses identify, attract, and onboard qualified professionals across various technologies, experience levels, and business functions.",
            "Whether you require permanent employees, contract professionals, or specialized technology resources, we help simplify your hiring process.",
          ]}
        />
      </Split>
      <section className="section bg-mist">
        <div className="shell">
          <h2 className="h-section">Our IT Staffing Services</h2>
          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2">
            {staffingServices.map((service) => (
              <article key={service.id} id={service.id} className="bg-white p-7 lg:p-9">
                <h3 className="text-xl font-semibold">{service.title}</h3>
                {service.body.map((text) => <p key={text} className="mt-3 leading-relaxed">{text}</p>)}
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <h2 className="h-section">Technology Expertise</h2>
          <p className="mt-4 mb-10 max-w-3xl text-lg">Our IT staffing capabilities can cover professionals across the following technology areas:</p>
          <CategoryTable categories={staffingTechnology} />
        </div>
      </section>
      <Split title="Our Recruitment Process" tone="mist">
        <Steps items={recruitmentProcess} />
      </Split>
      <Split title="Staffing Engagement Models">
        <RuledList items={staffingModels} />
      </Split>
      <CtaBand
        title="Need Skilled IT Professionals for Your Business?"
        body="Share your hiring requirements with us. Our team will work with you to understand the roles, skills, experience levels, and deployment expectations."
        actions={[
          { label: "Submit Hiring Requirements", href: enquiryHref("it-staffing") },
          { label: "Talk to Our Recruitment Team", href: "/contact" },
        ]}
      />
    </>
  );
}
