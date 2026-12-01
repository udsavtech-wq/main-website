import Link from "next/link";
import { Arrow, CtaBand, PageHero, Prose, RuledList, Split } from "@/components/ui";
import { careerReasons } from "@/content/general";
import { photos } from "@/content/photos";
import { getPublishedJobs } from "@/lib/jobs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "IT Careers & Job Opportunities – UDSAV Techsoft",
  description:
    "Explore IT careers with UDSAV Techsoft. See current openings or submit your resume for relevant current and future technology opportunities.",
  path: "/careers",
  keywords: ["IT Careers"],
});

// Job openings change from the admin panel, so render on each request.
export const dynamic = "force-dynamic";

export default async function CareersPage() {
  const jobs = await getPublishedJobs();
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build Your Career. Grow With Opportunities."
        lead="At UDSAV Techsoft, we believe skilled professionals play an important role in driving technology and business innovation."
        photo={photos.careers}
        actions={[
          { label: "View Current Opportunities", href: "#openings" },
          { label: "Submit Your Resume", href: "/submit-resume" },
        ]}
      />
      <Split title="Working with us">
        <Prose
          paragraphs={[
            "We aim to connect technology professionals with career opportunities aligned with their skills, experience, and career aspirations.",
            "Whether you specialize in software development, cloud technologies, SAP, data engineering, testing, or IT infrastructure, we welcome professionals interested in exploring suitable opportunities.",
          ]}
        />
      </Split>
      <Split title="Why Explore Opportunities With Us?" tone="mist">
        <RuledList items={careerReasons} columns={1} />
      </Split>
      <section id="openings" className="section">
        <div className="shell">
          <h2 className="h-section mb-10">Current Opportunities</h2>
          {!jobs?.length ? (
            <div className="border-y border-line py-10">
              <p className="text-lg text-ink">
                {jobs ? "No current openings. Submit your resume." : "Openings couldn't be loaded right now. Please check again later, or submit your resume."}
              </p>
              <Link href="/submit-resume" className="btn btn-primary mt-6">Submit Your Resume <Arrow /></Link>
            </div>
          ) : (
            <ul className="border-t border-navy">
              {jobs.map((job) => (
                <li key={job.id} className="border-b border-line py-8">
                  <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold">{job.title}</h3>
                      <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-3 text-sm">
                        {[
                          ["Required Technology", job.technology],
                          ["Experience", job.experience],
                          ["Location", job.location],
                          ["Employment Type", job.employment_type],
                        ].map(([term, value]) => (
                          <div key={term}>
                            <dt>{term}</dt>
                            <dd className="mt-0.5 font-medium text-ink">{value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                    <Link href={`/submit-resume?job=${job.id}`} className="btn btn-primary shrink-0 self-start">
                      Apply Now<span className="sr-only"> for {job.title}</span>
                    </Link>
                  </div>
                  <details className="mt-5">
                    <summary className="cursor-pointer text-sm font-semibold text-royal">Job Description</summary>
                    <p className="mt-3 max-w-3xl leading-relaxed whitespace-pre-line">{job.description}</p>
                  </details>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <CtaBand
        title="Ready for Your Next Career Opportunity?"
        body="Submit your resume and our recruitment team can review it for relevant opportunities."
        actions={[{ label: "Submit Your Resume", href: "/submit-resume" }]}
      />
    </>
  );
}
