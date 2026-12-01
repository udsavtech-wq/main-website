"use client";

import Link from "next/link";
import { useActionState } from "react";
import { saveJob } from "@/actions/admin";
import { FormAlert, Input, Select, TextArea } from "@/components/forms/fields";
import type { Job } from "@/lib/types";

export function JobForm({ job }: { job?: Job }) {
  const [state, action, pending] = useActionState(saveJob, {});
  // After a failed save, show what the admin typed rather than the stored record.
  const value = (key: string, stored = "") => state.values?.[key] ?? stored;
  const published = state.values ? state.values.published === "on" : (job?.published ?? false);

  return (
    <form action={action} noValidate className="grid max-w-3xl gap-5 border border-line bg-white p-6 sm:grid-cols-2">
      {job && <input type="hidden" name="id" value={job.id} />}
      <Input name="title" label="Job Title" defaultValue={value("title", job?.title)} maxLength={150} error={state.errors?.title} />
      <Input name="technology" label="Required Technology" defaultValue={value("technology", job?.technology)} maxLength={200} error={state.errors?.technology} />
      <Input name="experience" label="Experience" defaultValue={value("experience", job?.experience)} maxLength={100} error={state.errors?.experience} />
      <Input name="location" label="Location" defaultValue={value("location", job?.location)} maxLength={150} error={state.errors?.location} />
      <Select key={value("employmentType", job?.employment_type)} name="employmentType" label="Employment Type" defaultValue={value("employmentType", job?.employment_type)} error={state.errors?.employmentType}>
        <option value="" disabled>Select type</option>
        {["Permanent", "Contract", "Contract-to-Hire", "Project-Based"].map((type) => <option key={type}>{type}</option>)}
      </Select>
      <TextArea name="description" label="Job Description" rows={10} defaultValue={value("description", job?.description)} maxLength={8000} error={state.errors?.description} className="sm:col-span-2" />
      <label className="flex items-center gap-3 text-ink sm:col-span-2">
        <input key={String(published)} type="checkbox" name="published" defaultChecked={published} className="h-4 w-4 accent-royal" />
        Published (visible on the Careers page)
      </label>
      <div className="space-y-4 sm:col-span-2">
        {state.message && <FormAlert message={state.message} />}
        <div className="flex gap-3">
          <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">{pending ? "Saving…" : "Save job"}</button>
          <Link href="/admin/jobs" className="btn btn-secondary">Cancel</Link>
        </div>
      </div>
    </form>
  );
}
