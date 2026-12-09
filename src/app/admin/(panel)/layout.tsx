import Link from "next/link";
import { signOut } from "@/actions/admin";
import { Logo } from "@/components/Logo";
import { requireAdmin } from "@/lib/auth";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-4">
          <Logo />
          <nav aria-label="Admin" className="flex flex-wrap items-center gap-5 text-sm font-medium text-ink">
            <Link href="/admin" className="hover:text-royal">Overview</Link>
            <Link href="/admin/jobs" className="hover:text-royal">Job openings</Link>
            <Link href="/admin/enquiries" className="hover:text-royal">Enquiries</Link>
            <Link href="/admin/applications" className="hover:text-royal">Applications</Link>
            <Link href="/admin/account" className="hover:text-royal">Password</Link>
            <form action={signOut}><button type="submit" className="btn btn-secondary min-h-10 py-2">Sign out</button></form>
          </nav>
        </div>
      </header>
      <main className="shell py-10">{children}</main>
    </>
  );
}
