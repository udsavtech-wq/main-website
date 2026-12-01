export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    children: [
      { label: "IT Staffing & Recruitment", href: "/services/it-staffing" },
      { label: "SAP Managed Services", href: "/services/sap-managed-services" },
      { label: "IT Consulting", href: "/services/it-consulting" },
      { label: "Engagement Models", href: "/engagement-models" },
    ],
  },
  { label: "Industries", href: "/industries" },
  { label: "Technology", href: "/technology" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const footerNav = [
  {
    heading: "Services",
    links: [
      { label: "IT Staffing", href: "/services/it-staffing" },
      { label: "SAP Managed Services", href: "/services/sap-managed-services" },
      { label: "IT Consulting", href: "/services/it-consulting" },
      { label: "Engagement Models", href: "/engagement-models" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Industries We Serve", href: "/industries" },
      { label: "Technology Expertise", href: "/technology" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    heading: "Careers",
    links: [
      { label: "Careers", href: "/careers" },
      { label: "Submit Your Resume", href: "/submit-resume" },
    ],
  },
];
