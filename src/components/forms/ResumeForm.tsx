"use client";

import { createClient } from "@supabase/supabase-js";
import { useState, useTransition } from "react";
import { prepareResumeUpload, submitApplication } from "@/actions/application";
import { RESUME_BUCKET_NAME } from "@/content/forms";
import { supabasePublishableKey, supabaseUrl } from "@/lib/supabase/env";
import { applicationSchema, fieldErrors, resumeFileSchema } from "@/lib/validation";
import { FormAlert, Honeypot, Input, Select, SuccessPanel, TextArea } from "./fields";
import { formValues, useFormErrors } from "./useFormErrors";

const employmentStatuses = ["Employed", "Serving notice period", "Not currently employed", "Freelance / Contract", "Student / Fresher"];

export function ResumeForm({ job }: { job: { id: string; title: string } | null }) {
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();
  const { formRef, errors, message, show } = useFormErrors();

  if (done) {
    return (
      <SuccessPanel
        title="Thank you. Your resume has been received."
        body="Our recruitment team can consider your profile for relevant current or future opportunities."
        onReset={() => setDone(false)}
      />
    );
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = { consent: "", ...formValues(form) };
    const file = (form.elements.namedItem("resume") as HTMLInputElement).files?.[0];

    const checked = applicationSchema.safeParse(values);
    const checkedFile = file ? resumeFileSchema.safeParse({ name: file.name, size: file.size }) : null;
    if (!checked.success || !checkedFile?.success) {
      return show("Please check the highlighted fields.", {
        ...(checked.success ? {} : fieldErrors(checked.error)),
        ...(!file ? { resume: "Upload your resume as a PDF." } : {}),
        ...(checkedFile && !checkedFile.success ? { resume: checkedFile.error.issues[0].message } : {}),
      });
    }

    show("");
    startTransition(async () => {
      try {
        const prepared = await prepareResumeUpload(values, { name: file!.name, size: file!.size });
        if (!prepared.ok) return show(prepared.message, prepared.errors);
        if (prepared.skip) return setDone(true);

        const storage = createClient(supabaseUrl, supabasePublishableKey, { auth: { persistSession: false } }).storage;
        const upload = await storage
          .from(RESUME_BUCKET_NAME)
          .uploadToSignedUrl(prepared.path, prepared.token, file!, { contentType: "application/pdf" });
        if (upload.error) return show("Your resume couldn't be uploaded. Please try again.");

        const result = await submitApplication(values, prepared.ticket);
        if (result.ok) setDone(true);
        else show(result.message, result.errors);
      } catch {
        show("We couldn't reach the server. Check your connection and try again.");
      }
    });
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Honeypot />
      {job && (
        <p className="border-l-4 border-royal bg-mist p-4 text-ink sm:col-span-2">
          Applying for: <strong>{job.title}</strong>
          <input type="hidden" name="jobId" value={job.id} />
        </p>
      )}
      <Input name="fullName" label="Full Name" autoComplete="name" maxLength={150} error={errors.fullName} />
      <Input name="email" label="Email Address" type="email" autoComplete="email" maxLength={200} error={errors.email} />
      <Input name="mobile" label="Mobile Number" type="tel" autoComplete="tel" maxLength={25} error={errors.mobile} />
      <Input name="currentLocation" label="Current Location" maxLength={150} error={errors.currentLocation} />
      <Input name="totalExperience" label="Total Experience" placeholder="e.g. 5 years" maxLength={50} error={errors.totalExperience} />
      <Input name="relevantExperience" label="Relevant Experience" placeholder="e.g. 3 years" maxLength={50} error={errors.relevantExperience} />
      <TextArea name="primarySkills" label="Primary Technology / Skill Set" rows={3} maxLength={500} error={errors.primarySkills} className="sm:col-span-2" />
      <Select name="employmentStatus" label="Current Employment Status" defaultValue="" error={errors.employmentStatus}>
        <option value="" disabled>Select status</option>
        {employmentStatuses.map((status) => <option key={status}>{status}</option>)}
      </Select>
      <Input name="preferredLocation" label="Preferred Work Location" maxLength={150} error={errors.preferredLocation} />
      <Input name="expectedCompensation" label="Expected Compensation" optional maxLength={80} error={errors.expectedCompensation} />
      <Input name="noticePeriod" label="Notice Period" placeholder="e.g. 30 days" maxLength={80} error={errors.noticePeriod} />
      <Input name="resume" label="Upload Resume" type="file" accept="application/pdf,.pdf" hint="PDF only, 5 MB maximum." error={errors.resume} className="sm:col-span-2" />
      <Input name="linkedinUrl" label="LinkedIn Profile" type="url" optional placeholder="https://www.linkedin.com/in/your-name" maxLength={300} error={errors.linkedinUrl} className="sm:col-span-2" />
      <div className="space-y-5 sm:col-span-2">
        <div>
          <label className="flex items-start gap-3 text-sm leading-relaxed text-ink">
            <input type="checkbox" name="consent" value="yes" required aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? "consent-error" : undefined} className="mt-1 h-4 w-4 shrink-0 accent-royal" />
            <span>
              By submitting your details, you consent to UDSAV Techsoft processing your information for recruitment-related
              purposes in accordance with the applicable <a href="/privacy-policy" target="_blank" className="font-medium text-royal underline">privacy policy</a>.
            </span>
          </label>
          {errors.consent && <p id="consent-error" className="mt-1.5 text-sm font-medium text-red-700">{errors.consent}</p>}
        </div>
        {message && <FormAlert message={message} />}
        <button type="submit" disabled={pending} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
          {pending ? "Uploading…" : "Submit My Resume"}
        </button>
      </div>
    </form>
  );
}
