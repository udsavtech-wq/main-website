import { ResumeForm } from "@/components/forms/ResumeForm";
import { Split } from "@/components/ui";
import { getPublishedJob } from "@/lib/jobs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Submit Your Resume | UDSAV Techsoft",
  description:
    "Share your resume with UDSAV Techsoft. Our recruitment team can consider your profile for relevant current or future IT opportunities.",
  path: "/submit-resume",
});

export default async function SubmitResumePage({ searchParams }: PageProps<"/submit-resume">) {
  const { job: jobId } = await searchParams;
  const job = typeof jobId === "string" ? await getPublishedJob(jobId) : null;
  return (
    <>
      <header className="bg-navy py-14 text-slate-200 lg:py-20">
        <div className="shell">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white lg:text-5xl">Your Next Career Opportunity Starts Here.</h1>
          <p className="mt-5 max-w-2xl text-lg">Are you an IT professional looking for your next career opportunity?</p>
        </div>
      </header>
      <Split title="Candidate Submission Form" intro="Share your resume and professional details with UDSAV Techsoft. Our recruitment team can consider your profile for relevant current or future opportunities based on your experience and skill set.">
        {typeof jobId === "string" && !job && (
          <p className="mb-6 border-l-4 border-amber-500 bg-amber-50 p-4 text-ink">
            That opening is no longer available. You can still send your resume for other opportunities.
          </p>
        )}
        <ResumeForm key={job?.id ?? "general"} job={job ? { id: job.id, title: job.title } : null} />
      </Split>
    </>
  );
}
