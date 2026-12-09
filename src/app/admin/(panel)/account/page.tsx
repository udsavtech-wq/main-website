import { ChangePasswordForm } from "@/components/admin/ChangePasswordForm";
import { requireAdmin } from "@/lib/auth";

export default async function AccountPage() {
  await requireAdmin();
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">Change password</h1>
      <ChangePasswordForm />
    </>
  );
}
