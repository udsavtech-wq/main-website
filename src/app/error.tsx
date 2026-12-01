"use client";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="shell py-24">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <p className="mt-4">Please try again.</p>
      <button type="button" onClick={() => retry()} className="btn btn-primary mt-8">Try again</button>
    </main>
  );
}
