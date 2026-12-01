import { LegalPage } from "@/components/LegalPage";
import { company, contact, fullAddress, placeholders } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy | UDSAV Techsoft",
  description: "How UDSAV Techsoft Pvt. Ltd. handles information submitted through its website, including enquiries and resumes.",
  path: "/privacy-policy",
});

const email = contact.email || placeholders.email;

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        { title: "Who we are", paragraphs: [`This website is operated by ${company.legalName}, ${fullAddress} This policy explains how we handle personal information collected through it.`] },
        { title: "Information collected through website forms", paragraphs: ["We collect only what you choose to submit through our forms. To limit spam and abuse, we also keep a short-lived, keyed hash derived from your IP address. It is used to count repeated submissions and sign-in attempts. Our service providers may also keep standard technical logs, which can include IP addresses."] },
        { title: "Candidate resume and recruitment information", paragraphs: ["When you submit your resume, we collect your name, email address, mobile number, current and preferred locations, total and relevant experience, skills, employment status, notice period, your resume file, and, if you provide them, your expected compensation and LinkedIn profile. We also record the role you applied for and when you gave consent."] },
        { title: "Client enquiry information", paragraphs: ["When you send a business enquiry, we collect your name, company name, business email, contact number, designation, country, the service you are interested in, your requirement description and, if relevant, the number of resources and expected start date."] },
        { title: "Purpose and use of collected data", paragraphs: ["Candidate information is used for recruitment-related purposes, including considering your profile for current or future opportunities. Enquiry information is used to respond to you and discuss your requirements.", "[Confirm whether candidate profiles are shared with client organizations, on what basis, and what consent is obtained before sharing.]"] },
        { title: "Data storage and security", paragraphs: ["Form submissions are stored in a Supabase database, and resumes in private file storage. Resumes are not publicly accessible. Access is through a password-protected administration area. The website is served over HTTPS when deployed. No method of storage or transmission is completely secure.", "[Confirm the storage region and your internal access controls.]"] },
        { title: "Third-party service providers", paragraphs: ["We use Supabase for the database, file storage and administrator sign-in, and Vercel for website hosting. The Contact page includes an embedded Google Map. When it loads, Google receives technical information such as your IP address and may set cookies under its own privacy policy.", "[Update this section if the hosting provider or other services change.]"] },
        { title: "Cookies and website analytics", paragraphs: ["This website does not currently use analytics or advertising tools. It sets a sign-in cookie only for administrators. The embedded Google Map may set its own cookies. We will update this policy if analytics is added."] },
        { title: "Data retention and deletion", paragraphs: ["[Insert how long enquiries and candidate records are kept, and the process for deleting them.]", `You can ask us to delete your information by contacting ${email}.`] },
        { title: "Your rights", paragraphs: [`Subject to applicable law, you may request access to, correction of, or erasure of your personal information, withdraw your consent, or raise a grievance. Contact ${email}.`, "[Insert the name or designation of the grievance contact and the response timeline.]"] },
        { title: "Applicable requirements", paragraphs: ["[Legal counsel to confirm compliance with applicable Indian data protection law, including the Digital Personal Data Protection Act, 2023 and its rules, and the laws of other relevant jurisdictions.]"] },
        { title: "Contact us", paragraphs: [`${company.legalName}, ${fullAddress} Email: ${email}.`] },
      ]}
    />
  );
}
