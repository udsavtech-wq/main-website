import { contactLinks } from "@/lib/contact-links";

/** Buttons stay visible but disabled until the details are added in src/config/site.ts. */
export function ContactButtons() {
  const buttons = [
    { label: "Call Our Team", href: contactLinks.phone },
    { label: "Email Our Team", href: contactLinks.email },
    { label: "Connect Through WhatsApp", href: contactLinks.whatsapp },
  ];
  const pending = buttons.some((button) => !button.href);
  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {buttons.map((button) =>
          button.href ? (
            <a key={button.label} href={button.href} className="btn btn-secondary">{button.label}</a>
          ) : (
            <span key={button.label} className="btn cursor-not-allowed border border-line text-slate-500" aria-disabled="true">
              {button.label}
            </span>
          ),
        )}
      </div>
      {pending && <p className="mt-3 text-sm">Direct contact details will be added soon.</p>}
    </div>
  );
}
