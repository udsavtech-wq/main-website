import Link from "next/link";
import { notFound } from "next/navigation";
import { serviceClient } from "@/lib/supabase/service";
import { isUuid } from "@/lib/types";

export const PAGE_SIZE = 25;

export const statusLabel = (status: string) =>
  status.replace("_", " ").replace(/^./, (letter) => letter.toUpperCase());

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(iso));

/** Newest-first page of records, optionally filtered by status. Call only after requireAdmin(). */
export async function listRecords<T>(table: "enquiries" | "applications", statuses: readonly string[], params: { status?: string | string[]; page?: string | string[] }) {
  const status = statuses.find((item) => item === params.status);
  const page = Math.max(1, Math.floor(Number(params.page)) || 1);
  let query = serviceClient()
    .from(table)
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  if (status) query = query.eq("status", status);
  const { data, count, error } = await query;
  if (error) throw new Error(error.message);
  return { rows: data as T[], status, page, pages: Math.max(1, Math.ceil((count ?? 0) / PAGE_SIZE)) };
}

export async function getRecord<T>(table: "enquiries" | "applications" | "jobs", id: string) {
  if (!isUuid(id)) notFound();
  const { data, error } = await serviceClient().from(table).select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) notFound();
  return data as T;
}

export function Filters({ base, statuses, current }: { base: string; statuses: readonly string[]; current?: string }) {
  return (
    <nav aria-label="Filter by status" className="mb-5 flex flex-wrap gap-2">
      {[undefined, ...statuses].map((status) => (
        <Link key={status ?? "all"} href={status ? `${base}?status=${status}` : base} aria-current={status === current ? "page" : undefined}
          className={`rounded-sm border px-3.5 py-2 text-sm font-medium ${status === current ? "border-navy bg-navy text-white" : "border-line bg-white text-ink hover:border-navy"}`}>
          {status ? statusLabel(status) : "All"}
        </Link>
      ))}
    </nav>
  );
}

export function Pagination({ base, page, pages, status }: { base: string; page: number; pages: number; status?: string }) {
  if (pages <= 1 && page === 1) return null;
  const href = (target: number) => `${base}?${new URLSearchParams({ ...(status && { status }), page: String(target) })}`;
  return (
    <div className="mt-5 flex items-center gap-4 text-sm">
      {page > 1 && <Link href={href(Math.min(page - 1, pages))} className="text-link">Previous</Link>}
      <span>Page {page} of {pages}</span>
      {page < pages && <Link href={href(page + 1)} className="text-link">Next</Link>}
    </div>
  );
}

export function Table({ headings, rows, empty }: { headings: string[]; rows: { key: string; cells: React.ReactNode[] }[]; empty: string }) {
  if (!rows.length) return <p className="border border-line bg-white p-6">{empty}</p>;
  return (
    <div className="overflow-x-auto border border-line bg-white">
      <table className="w-full min-w-[40rem] text-left text-sm">
        <thead className="border-b border-line bg-slate-50 text-ink">
          <tr>{headings.map((heading) => <th key={heading} scope="col" className="px-4 py-3 font-semibold">{heading}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-b border-line last:border-0">
              {row.cells.map((cell, index) => <td key={headings[index]} className="px-4 py-3 align-top">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Details({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <dl className="border border-line bg-white">
      {items.map(([term, value]) => (
        <div key={term} className="grid gap-1 border-b border-line px-5 py-3.5 last:border-0 sm:grid-cols-[14rem_1fr]">
          <dt className="text-sm">{term}</dt>
          <dd className="break-words whitespace-pre-line text-ink">{value || "—"}</dd>
        </div>
      ))}
    </dl>
  );
}

export function StatusForm({ action, id, statuses, current }: {
  action: (formData: FormData) => Promise<void>;
  id: string;
  statuses: readonly string[];
  current: string;
}) {
  return (
    <form action={action} className="flex flex-wrap items-end gap-3">
      <input type="hidden" name="id" value={id} />
      <label className="label">
        Status
        <select key={current} name="status" defaultValue={current} className="field min-w-44">
          {statuses.map((status) => <option key={status} value={status}>{statusLabel(status)}</option>)}
        </select>
      </label>
      <button type="submit" className="btn btn-secondary">Update</button>
    </form>
  );
}
