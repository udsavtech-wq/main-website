import type { Metadata } from "next";
import { company, siteUrl } from "@/config/site";

export function pageMetadata({ title, description, path, keywords }: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: company.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: "/images/home-hero.jpg" }],
    },
  };
}

export function serviceJsonLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${siteUrl}${path}`,
    areaServed: "IN",
    provider: { "@id": `${siteUrl}/#organization` },
  };
}
