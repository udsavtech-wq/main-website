import { JobForm } from "@/components/admin/JobForm";
import { requireAdmin } from "@/lib/auth";

export default async function NewJob() {
  await requireAdmin();
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">Add job</h1>
      <JobForm />
    </>
  );
}
