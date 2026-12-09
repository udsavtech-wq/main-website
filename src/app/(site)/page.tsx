import Image from "next/image";
import Link from "next/link";
import { Actions, Arrow, CategoryTable, CtaBand, Prose, RuledList, Split, TitledGrid } from "@/components/ui";
import { company } from "@/config/site";
import { homeEngagementModels, industries, technologyCategories, whyChoose } from "@/content/general";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "UDSAV Techsoft | IT Staffing & SAP Managed Services",
  description:
    "UDSAV Techsoft provides IT staffing, recruitment and SAP Managed Services from Hyderabad, helping businesses build strong teams and run reliable SAP environments.",
  path: "/",
  keywords: ["IT Staffing Services in India", "SAP Managed Services in India", "IT Staffing Company in Hyderabad"],
});

const verticals = [
  {
    title: "IT Staffing & Recruitment",
    headline: "Find the Right Talent. Build the Right Team.",
    body: [
      "We help organizations identify, attract, and deploy skilled IT professionals across diverse technologies and business functions.",
      "Our staffing solutions include permanent recruitment, contract staffing, contract-to-hire, and resource augmentation.",
    ],
    offerings: [
      "Permanent and contract staffing",
      "Contract-to-hire",
      "IT resource augmentation",
      "Technical and non-technical recruitment",
      "Contract staffing and payroll support",
      "Specialized technology talent acquisition",
    ],
    link: { label: "Explore IT Staffing", href: "/services/it-staffing" },
    photo: photos.staffing,
  },
  {
    title: "SAP Managed Services",
    headline: "Optimize Your SAP Landscape. Maximize Business Performance.",
    body: [
      "We provide SAP application support, maintenance, functional and technical consulting, and Application Management Services to help organizations maintain reliable and efficient SAP environments.",
    ],
    offerings: [
      "Application Management Services (AMS)",
      "Functional and technical support",
      "S/4HANA support and transformation",
      "Implementation and rollout support",
      "BASIS, ABAP and SAP modules",
      "Incident, problem and change management",
    ],
    link: { label: "Explore SAP Services", href: "/services/sap-managed-services" },
    photo: photos.sap,
  },
];

export default function HomePage() {
  return (
    <div className="home">
      <section className="bg-navy bg-hero text-slate-200">
        <div className="grid lg:grid-cols-[1.2fr_1fr]">
          <div className="flex items-center px-5 py-14 sm:px-8 lg:py-28 lg:pr-16 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
            <div className="rise max-w-2xl">
              <p className="mb-6 border-l-2 border-teal-light pl-3 text-sm font-medium text-teal-light">{company.tagline}</p>
              <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                Building Stronger Teams. Delivering Smarter Technology Solutions.
              </h1>
              <p className="mt-7 text-lg leading-relaxed">
                UDSAV Techsoft empowers businesses with reliable IT Staffing, Recruitment, SAP Managed Services, and
                Technology Consulting solutions. We connect organizations with the right technology talent and help
                enterprises optimize their IT operations through scalable, business-focused services.
              </p>
              <div className="mt-9">
                <Actions
                  onDark
                  items={[
                    { label: "Explore Our Services", href: "#services" },
                    { label: "Talk to Our Experts", href: "/contact" },
                    { label: "Submit Your Requirements", href: "/request-consultation" },
                  ]}
                />
              </div>
              <p className="mt-10 border-t border-white/15 pt-5 text-sm text-slate-300">
                Your Trusted Partner for IT Talent Acquisition and SAP Enterprise Solutions.
              </p>
            </div>
          </div>
          <div className="relative min-h-72">
            <Image src={photos.homeHero.src} alt={photos.homeHero.alt} fill preload sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <Split title="Your Partner in Technology, Talent & Business Transformation">
        <Prose
          paragraphs={[
            "UDSAV Techsoft Pvt. Ltd. is an IT services and consulting company focused on delivering technology talent, staffing solutions, and SAP Managed Services to businesses across industries.",
            "We understand that the right talent and efficient technology operations are essential to business success.",
            "Our expertise spans IT Staffing, Resource Augmentation, Permanent Recruitment, Contract Staffing, SAP Application Management Services, and Technology Consulting.",
            "We work closely with our clients to understand their business requirements and deliver flexible, scalable, and dependable solutions.",
          ]}
        />
        <Link href="/about" className="text-link mt-7">About UDSAV Techsoft <Arrow /></Link>
      </Split>

      <section id="services" className="section bg-mist">
        <div className="shell">
          <h2 className="h-section">Our Core Services</h2>
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {verticals.map((vertical) => (
              <article key={vertical.title} className="card flex flex-col">
                <div className="relative aspect-[16/9]">
                  <Image src={vertical.photo.src} alt={vertical.photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-9">
                  <p className="text-sm font-semibold text-teal-ink">{vertical.title}</p>
                  <h3 className="mt-3 text-2xl font-semibold leading-snug">{vertical.headline}</h3>
                  {vertical.body.map((text) => <p key={text} className="mt-4 leading-relaxed">{text}</p>)}
                  <ul className="mt-6 mb-8 border-t border-line">
                    {vertical.offerings.map((item) => (
                      <li key={item} className="border-b border-line py-3 text-sm text-ink">{item}</li>
                    ))}
                  </ul>
                  <Link href={vertical.link.href} className="btn btn-secondary mt-auto self-start">{vertical.link.label} <Arrow /></Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-6 rounded-xl border-l-4 border-teal bg-white p-6 shadow-md sm:p-9 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-teal-ink">IT Consulting & Technology Solutions</p>
              <h3 className="mt-2 text-xl font-semibold">Technology Expertise That Moves Your Business Forward.</h3>
              <p className="mt-3 leading-relaxed">
                We support organizations with technology consulting, digital transformation support, specialized resource
                deployment, project-based staffing, and IT workforce solutions.
              </p>
            </div>
            <Link href="/services/it-consulting" className="btn btn-secondary shrink-0 self-start lg:self-auto">Explore IT Consulting <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="h-section">Technology Expertise</h2>
            <Link href="/technology" className="text-link">View technology capabilities <Arrow /></Link>
          </div>
          <CategoryTable categories={technologyCategories} />
        </div>
      </section>

      <section className="section bg-navy">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
            <h2 className="h-section text-white">Industries We Serve</h2>
            <p className="text-lg text-slate-300">We support organizations across various business sectors:</p>
          </div>
          <ul className="mt-12 grid border-t border-white/20 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => (
              <li key={industry.title} className="border-b border-white/20">
                <Link href="/industries" className="group flex h-full items-end justify-between gap-4 py-7 pr-6 font-display text-lg font-medium text-white hover:text-teal-light">
                  {industry.title}
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Split title="Why Businesses Choose UDSAV Techsoft">
        <TitledGrid items={whyChoose} />
      </Split>

      <Split title="Our Engagement Models" tone="mist">
        <RuledList items={homeEngagementModels} />
        <Link href="/engagement-models" className="text-link mt-7">Compare engagement models <Arrow /></Link>
      </Split>

      <section className="grid lg:grid-cols-2">
        <div className="relative min-h-72 lg:min-h-[26rem]">
          <Image src={photos.careers.src} alt={photos.careers.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex items-center px-5 py-14 sm:px-8 lg:px-16">
          <div className="max-w-lg">
            <h2 className="h-section">Build Your Career. Grow With Opportunities.</h2>
            <p className="mt-5 mb-8 text-lg leading-relaxed">
              We aim to connect technology professionals with career opportunities aligned with their skills, experience, and
              career aspirations.
            </p>
            <Actions items={[{ label: "Explore Careers", href: "/careers" }, { label: "Submit Your Resume", href: "/submit-resume" }]} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Let's Build Your Next Success Story Together."
        body="Whether you need specialized IT professionals or reliable SAP Managed Services, UDSAV Techsoft is ready to support your business."
        actions={[
          { label: "Discuss Your Requirements", href: "/contact" },
          { label: "Request a Consultation", href: "/request-consultation" },
        ]}
      />
    </div>
  );
}
