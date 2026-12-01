import Link from "next/link";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import { engagementModels } from "@/content/general";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Flexible Engagement Models | UDSAV Techsoft",
  description:
    "Compare UDSAV Techsoft engagement models: permanent recruitment, contract staffing, contract-to-hire, resource augmentation, project staffing and SAP Managed Services.",
  path: "/engagement-models",
});

export default function EngagementModelsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Engagement Models"
        title="Flexible Engagement Models Designed Around Your Business"
        lead="Every organization has different workforce and technology requirements. UDSAV Techsoft offers flexible engagement models to support short-term, long-term, and project-based business needs."
        photo={photos.engagement}
      />
      <section className="section">
        <div className="shell">
          <h2 className="h-section mb-10">Engagement Models</h2>
          <div className="border-t border-navy">
            {engagementModels.map((model) => (
              <article key={model.title} className="grid gap-3 border-b border-line py-8 md:grid-cols-[18rem_1fr_auto] md:items-center md:gap-10">
                <h3 className="text-xl font-semibold">{model.title}</h3>
                <p className="text-lg leading-relaxed">{model.body}</p>
                <Link href={model.href} className="text-link">
                  Learn more<span className="sr-only"> about {model.title}</span> <Arrow />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Let's Identify the Right Engagement Model for Your Business." actions={[{ label: "Request a Consultation", href: "/request-consultation" }]} />
    </>
  );
}
