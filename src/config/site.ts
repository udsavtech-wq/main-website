/**
 * EDIT THIS FILE to add the real contact details.
 * Leave a value as "" to keep showing its placeholder text on the website.
 */
export const contact = {
  email: "", // e.g. "info@example.com"
  phone: "", // e.g. "+91 90000 00000"
  whatsapp: "", // digits with country code, e.g. "919000000000"
};

export const social = [
  { label: "LinkedIn", url: "" },
  { label: "X", url: "" },
  { label: "Facebook", url: "" },
  { label: "Instagram", url: "" },
];

export const placeholders = {
  email: "[Business Email]",
  phone: "[Contact Number]",
  website: "[Website URL]",
};

/** Shown on the Contact page. Set the domain in NEXT_PUBLIC_SITE_URL as well. */
export const websiteUrl = "";

export const company = {
  legalName: "UDSAV Techsoft Pvt. Ltd.",
  name: "UDSAV Techsoft",
  tagline: "Connecting Talent. Empowering Technology. Delivering Business Value.",
  closingLine: "Your Partner in IT Talent and SAP Technology Solutions.",
  address: {
    street: "#04, First Floor, Sankepally Arcade, Puppalaguda",
    district: "Rangareddy",
    city: "Hyderabad",
    region: "Telangana",
    postalCode: "500089",
    country: "India",
  },
};

export const fullAddress = `${company.address.street}, ${company.address.district}, ${company.address.city}, ${company.address.region} – ${company.address.postalCode}, ${company.address.country}.`;

/**
 * Search text for the Contact page map. Kept shorter than the postal address on purpose:
 * searching the full address makes Google pin a different village ("Sankepalle").
 * For an exact pin, replace this with the coordinates, e.g. "17.0000,78.0000".
 */
export const mapSearch = "Sankepally Arcade, Puppalaguda, Hyderabad, Telangana 500089";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
