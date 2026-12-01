import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { serviceClient } from "@/lib/supabase/service";

async function count(table: "enquiries" | "applications" | "jobs", column: string, value: string | boolean) {
  const { count: total, error } = await serviceClient().from(table).select("id", { count: "exact", head: true }).eq(column, value);
  if (error) throw new Error(error.message);
  return total ?? 0;
}

export default async function AdminOverview() {
  await requireAdmin();
  const [enquiries, applications, jobs] = await Promise.all([
    count("enquiries", "status", "new"),
    count("applications", "status", "new"),
    count("jobs", "published", true),
  ]);
  const cards = [
    { label: "New enquiries", value: enquiries, href: "/admin/enquiries?status=new" },
    { label: "New applications", value: applications, href: "/admin/applications?status=new" },
    { label: "Published job openings", value: jobs, href: "/admin/jobs" },
  ];
  return (
    <>
      <h1 className="text-2xl font-semibold">Overview</h1>
      <p className="mt-2">Email notifications are not set up. Check here regularly for new submissions.</p>
      <ul className="mt-6 grid gap-5 sm:grid-cols-3">
        {cards.map((card) => (
          <li key={card.label}>
            <Link href={card.href} className="block border border-line bg-white p-6 hover:border-royal">
              <span className="block font-display text-4xl font-semibold text-navy">{card.value}</span>
              <span className="mt-2 block">{card.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
