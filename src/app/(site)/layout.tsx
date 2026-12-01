import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { company, contact, siteUrl, social } from "@/config/site";
import { contactLinks } from "@/lib/contact-links";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const { address } = company;
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header />
      <main id="content" className="flex-1">{children}</main>
      <Footer />
      {contactLinks.whatsapp && (
        <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="btn fixed right-4 bottom-4 z-30 bg-[#0b6e4f] text-white shadow-lg">
          WhatsApp
        </a>
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": ["Organization", "ProfessionalService"],
          "@id": `${siteUrl}/#organization`,
          name: company.legalName,
          url: siteUrl,
          logo: `${siteUrl}/logo.svg`,
          image: `${siteUrl}/images/home-hero.jpg`,
          slogan: company.tagline,
          address: {
            "@type": "PostalAddress",
            streetAddress: address.street,
            addressLocality: address.city,
            addressRegion: address.region,
            postalCode: address.postalCode,
            addressCountry: "IN",
          },
          ...(contact.email && { email: contact.email }),
          ...(contact.phone && { telephone: contact.phone }),
          ...(social.some((item) => item.url) && { sameAs: social.map((item) => item.url).filter(Boolean) }),
        }}
      />
    </div>
  );
}
