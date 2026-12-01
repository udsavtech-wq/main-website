import { LegalPage } from "@/components/LegalPage";
import { company, contact, fullAddress, placeholders } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions | UDSAV Techsoft",
  description: "Terms and conditions for using the UDSAV Techsoft Pvt. Ltd. website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      sections={[
        { title: "Website usage", paragraphs: [`By using this website, operated by ${company.legalName}, you agree to these terms. You must use it lawfully and must not disrupt it, attempt unauthorized access, or submit false, harmful or unlawful material, including information about another person without their permission.`] },
        { title: "Intellectual property rights", paragraphs: [`Unless stated otherwise, the content of this website belongs to ${company.legalName} or is used with permission or under licence. Product names and trademarks mentioned on this website belong to their respective owners. Their mention does not imply partnership or endorsement.`] },
        { title: "Accuracy of website information", paragraphs: ["The information on this website is provided for general purposes. We aim to keep it accurate but do not warrant that it is complete, current or free of errors."] },
        { title: "Candidate application disclaimer", paragraphs: ["Submitting a resume or application does not guarantee an interview, selection, placement or employment. You are responsible for the accuracy of the information you submit. Job openings may change or close without notice."] },
        { title: "Service descriptions and limitations", paragraphs: ["Descriptions of services are not a binding offer. The scope, responsibilities, service levels and commercial terms of any engagement are set out in a separate written agreement."] },
        { title: "Third-party links", paragraphs: ["This website may link to or embed third-party services. We are not responsible for their content or practices."] },
        { title: "Limitation of liability", paragraphs: [`To the extent permitted by law, ${company.legalName} is not liable for indirect or consequential loss arising from the use of, or inability to use, this website. [Legal counsel to confirm this clause.]`] },
        { title: "Changes to website content", paragraphs: ["We may update the website and these terms at any time. Changes take effect when published."] },
        { title: "Governing law and jurisdiction", paragraphs: ["These terms are governed by the laws of India. [Legal counsel to confirm the courts with jurisdiction.]"] },
        { title: "Legal enquiries", paragraphs: [`${company.legalName}, ${fullAddress} Email: ${contact.email || placeholders.email}.`] },
      ]}
    />
  );
}
