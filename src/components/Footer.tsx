import Link from "next/link";
import { company, contact, fullAddress, placeholders, social } from "@/config/site";
import { footerNav } from "@/content/navigation";
import { contactLinks, telHref } from "@/lib/contact-links";
import { ContactIcon } from "./ContactIcon";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-deep text-sm text-slate-300">
      <div className="shell grid gap-12 py-14 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <Logo inverted />
          <p className="mt-6 max-w-sm font-display text-lg leading-snug text-white">{company.tagline}</p>
          <p className="mt-3">IT Staffing | SAP Managed Services | Technology Consulting</p>
          <address className="mt-6 max-w-sm leading-relaxed not-italic">{fullAddress}</address>
          <ul className="mt-4 space-y-2">
            <li className="flex items-center gap-3">
              <ContactIcon type="email" label="Email" />
              {contactLinks.email ? <a href={contactLinks.email} className="break-all hover:text-white">{contact.email}</a> : placeholders.email}
            </li>
            {contact.phones.length ? (
              contact.phones.map((phone) => (
                <li key={phone} className="flex items-center gap-3">
                  <ContactIcon type="phone" label="Phone" />
                  <a href={telHref(phone)} className="hover:text-white">{phone}</a>
                </li>
              ))
            ) : (
              <li className="flex items-center gap-3">
                <ContactIcon type="phone" label="Phone" />
                {placeholders.phone}
              </li>
            )}
          </ul>
        </div>
        <div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerNav.map((group) => (
              <div key={group.heading}>
                <h2 className="text-sm font-semibold text-white">{group.heading}</h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}><Link href={link.href} className="hover:text-white">{link.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 border-t border-white/10 pt-8">
            <Link href="/request-consultation" className="btn btn-outline-light">Request a Consultation</Link>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2" aria-label="Social media">
              {social.map((item) => (
                <li key={item.label}>
                  {item.url ? (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">{item.label}</a>
                  ) : (
                    <span className="text-slate-400">[{item.label}]</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-6 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {company.legalName}</p>
          <p className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
