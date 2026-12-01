import { JsonLd } from "@/components/JsonLd";
import { CtaBand, PageHero, Prose, RuledList, Split, Steps } from "@/components/ui";
import { enquiryHref } from "@/content/forms";
import { photos } from "@/content/photos";
import { amsServices, s4hanaServices, sapApproach, sapBenefits, sapModels, sapModules, sapTechnical } from "@/content/services";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

const description =
  "SAP Managed Services and AMS from UDSAV Techsoft: application support, functional and technical consulting, S/4HANA services, implementation support and optimization.";

export const metadata = pageMetadata({
  title: "SAP Managed Services & AMS Solutions",
  description,
  path: "/services/sap-managed-services",
  keywords: ["SAP Managed Services", "SAP AMS Services", "SAP S/4HANA Support", "SAP BASIS Support", "SAP ABAP Consulting", "SAP Consulting Services in Hyderabad"],
});

export default function SapPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("SAP Managed Services", description, "/services/sap-managed-services")} />
      <PageHero
        eyebrow="SAP Managed Services"
        title="Reliable SAP Managed Services for Business Continuity and Performance"
        lead="Optimize your SAP environment with application support, maintenance, functional consulting, and technical expertise."
        photo={photos.sap}
        actions={[{ label: "Request SAP Consultation", href: enquiryHref("sap-managed-services") }]}
      />
      <Split title="Keeping SAP dependable">
        <Prose
          paragraphs={[
            "SAP systems play a critical role in managing business processes, operations, finance, procurement, supply chains, and enterprise resources.",
            "UDSAV Techsoft offers SAP Managed Services to help organizations maintain, support, and optimize their SAP environments.",
            "Our service approach focuses on application stability, issue resolution, continuous support, and alignment with business requirements.",
            "We aim to help businesses improve system reliability, reduce operational challenges, and maintain efficient SAP operations.",
          ]}
        />
      </Split>

      <Split id="application-support" tone="mist" title="SAP Application Management Services (AMS)" intro="We provide ongoing SAP application support to help organizations maintain stable and efficient business operations.">
        <RuledList items={amsServices} />
      </Split>

      <section id="functional-support" className="section">
        <div className="shell">
          <h2 className="h-section">SAP Functional Support</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed">
            Our SAP functional support capabilities cover business process support and application assistance across key SAP modules.
          </p>
          <ul className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {sapModules.map((module) => (
              <li key={module.code} className="bg-white p-6">
                <p className="font-display text-xl font-semibold text-navy">SAP {module.code}</p>
                <p className="mt-2 text-sm">{module.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Split id="technical-support" tone="mist" title="SAP Technical Support" intro="Technical support capabilities include:">
        <RuledList items={sapTechnical} />
      </Split>

      <Split id="s4hana" title="SAP S/4HANA Services" intro="Support for organizations adopting, operating, or optimizing SAP S/4HANA environments. Services may include:">
        <RuledList items={s4hanaServices} />
      </Split>

      <section id="consulting" className="section bg-mist">
        <div className="shell grid gap-8 lg:grid-cols-2">
          <article id="implementation" className="border-t-4 border-teal bg-white p-8 lg:p-11">
            <h2 className="text-2xl font-semibold">SAP Implementation & Rollout Support</h2>
            <p className="mt-4 text-lg leading-relaxed">
              We support organizations with SAP implementation-related activities, including functional and technical resource deployment, testing support, configuration assistance, and rollout coordination.
            </p>
          </article>
          <article id="optimization" className="border-t-4 border-teal bg-white p-8 lg:p-11">
            <h2 className="text-2xl font-semibold">SAP Maintenance & Optimization</h2>
            <p className="mt-4 text-lg leading-relaxed">
              Our focus is on maintaining system performance, supporting application improvements, resolving operational issues, and assisting with continuous system enhancements.
            </p>
          </article>
        </div>
      </section>

      <Split title="SAP Managed Services – Key Benefits">
        <RuledList items={sapBenefits} columns={1} />
      </Split>
      <Split title="SAP Support Engagement Models" tone="mist">
        <RuledList items={sapModels} />
      </Split>
      <Split title="Our SAP Support Approach">
        <Steps items={sapApproach} />
      </Split>
      <CtaBand
        title="Looking for a Reliable SAP Managed Services Partner?"
        body="Let us understand your SAP environment, support requirements, and business priorities."
        actions={[
          { label: "Request SAP Consultation", href: enquiryHref("sap-managed-services") },
          { label: "Discuss SAP Support Requirements", href: "/contact" },
        ]}
      />
    </>
  );
}
