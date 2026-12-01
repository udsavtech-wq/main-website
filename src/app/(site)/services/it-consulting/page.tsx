import { JsonLd } from "@/components/JsonLd";
import { CtaBand, PageHero, Prose, RuledList, Split } from "@/components/ui";
import { enquiryHref } from "@/content/forms";
import { photos } from "@/content/photos";
import { consultingCapabilities } from "@/content/services";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

const description =
  "IT consulting and technology solutions from UDSAV Techsoft: technology consulting, digital transformation support and project resource deployment.";

export const metadata = pageMetadata({
  title: "IT Consulting & Technology Solutions",
  description,
  path: "/services/it-consulting",
  keywords: ["IT Consulting Services", "Technology Consulting Company", "IT Resource Deployment", "IT Workforce Solutions"],
});

export default function ConsultingPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("IT Consulting & Technology Solutions", description, "/services/it-consulting")} />
      <PageHero
        eyebrow="IT Consulting & Technology Solutions"
        title="Technology Consulting That Supports Your Business Goals"
        lead="UDSAV Techsoft provides technology consulting and resource deployment solutions to help businesses address their technology challenges and operational requirements."
        photo={photos.consulting}
      />
      <Split title="How we help">
        <Prose
          paragraphs={[
            "We work with organizations to understand their technology needs and provide appropriate consulting and staffing capabilities.",
            "Our consulting work includes support for digital transformation initiatives, aligned with your business requirements.",
          ]}
        />
      </Split>
      <Split title="Our Consulting Capabilities" tone="mist">
        <RuledList items={consultingCapabilities} />
      </Split>
      <CtaBand
        title="Have a Technology Requirement?"
        body="Let's identify the right expertise for your business."
        actions={[{ label: "Talk to Our Technology Experts", href: enquiryHref("it-consulting") }]}
      />
    </>
  );
}
