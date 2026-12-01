import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { allowIndexing, company, siteUrl } from "@/config/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-poppins" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "UDSAV Techsoft | IT Staffing & SAP Managed Services",
    template: "%s | UDSAV Techsoft",
  },
  applicationName: company.name,
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
