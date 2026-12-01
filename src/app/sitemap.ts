import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";

const paths = [
  "", "/about", "/services/it-staffing", "/services/sap-managed-services", "/services/it-consulting",
  "/industries", "/technology", "/engagement-models", "/careers", "/submit-resume",
  "/request-consultation", "/contact", "/privacy-policy", "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
