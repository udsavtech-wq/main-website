import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { Logo } from "@/components/Logo";
import { getAdmin } from "@/lib/auth";

export default async function LoginPage() {
  if (await getAdmin()) redirect("/admin");
  return (
    <main className="flex min-h-dvh items-center justify-center px-5 py-12">
      <div className="w-full max-w-sm border border-line bg-white p-8">
        <Logo />
        <h1 className="mt-8 mb-6 text-2xl font-semibold">Admin sign in</h1>
        <LoginForm />
      </div>
    </main>
  );
}
