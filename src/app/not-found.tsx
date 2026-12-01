import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="shell py-16">
      <Logo />
      <h1 className="mt-16 text-4xl font-semibold">Page not found</h1>
      <p className="mt-4 text-lg">The page you are looking for doesn&apos;t exist or has moved.</p>
      <Link href="/" className="btn btn-primary mt-8">Go to the homepage</Link>
    </main>
  );
}
