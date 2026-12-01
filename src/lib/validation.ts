import { z } from "zod";
import { MAX_RESUME_BYTES, isStaffingService, serviceOptions } from "@/content/forms";

const text = (label: string, max = 150) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);

const optionalText = (label: string, max = 150) =>
  z.string().trim().max(max, `${label} must be ${max} characters or fewer.`);

const email = (label: string) =>
  text(label, 200).pipe(z.email("Enter a valid email address."));

const phone = (label: string) =>
  text(label, 25).regex(/^\+?[0-9 ()-]{7,25}$/, "Enter a valid phone number.");

export const enquirySchema = z
  .object({
    fullName: text("Full name"),
    companyName: text("Company name"),
    businessEmail: email("Business email"),
    contactNumber: phone("Contact number"),
    designation: text("Designation"),
    country: text("Country", 80),
    service: z.enum(
      serviceOptions.map((option) => option.value),
      "Select a service.",
    ),
    description: text("Requirement description", 4000),
    resourceCount: optionalText("Number of resources", 5),
    expectedStart: optionalText("Expected start date", 10).refine(
      (value) => value === "" || z.iso.date().safeParse(value).success,
      "Enter a valid date.",
    ),
  })
  .superRefine((data, ctx) => {
    if (!isStaffingService(data.service)) return;
    const count = Number(data.resourceCount);
    if (!/^\d+$/.test(data.resourceCount) || count < 1 || count > 10000) {
      ctx.addIssue({
        code: "custom",
        path: ["resourceCount"],
        message: "Enter the estimated number of resources (1 to 10000).",
      });
    }
  });

export const applicationSchema = z.object({
  fullName: text("Full name"),
  email: email("Email address"),
  mobile: phone("Mobile number"),
  currentLocation: text("Current location"),
  totalExperience: text("Total experience", 50),
  relevantExperience: text("Relevant experience", 50),
  primarySkills: text("Primary technology / skill set", 500),
  employmentStatus: text("Current employment status", 80),
  preferredLocation: text("Preferred work location"),
  expectedCompensation: optionalText("Expected compensation", 80),
  noticePeriod: text("Notice period", 80),
  linkedinUrl: optionalText("LinkedIn profile", 300).refine(
    (value) => value === "" || /^https:\/\/([a-z]{2,3}\.)?(www\.)?linkedin\.com\/.+/i.test(value),
    "Enter a full LinkedIn address starting with https://",
  ),
  consent: z.literal("yes", "Your consent is required to submit."),
});

export const resumeFileSchema = z.object({
  name: z
    .string()
    .max(255)
    .regex(/\.pdf$/i, "Resume must be a PDF file."),
  size: z
    .number()
    .int()
    .min(1, "The file is empty.")
    .max(MAX_RESUME_BYTES, "Resume must be 5 MB or smaller."),
});

export const jobSchema = z.object({
  title: text("Job title"),
  technology: text("Required technology", 200),
  experience: text("Experience", 100),
  location: text("Location"),
  employmentType: text("Employment type", 80),
  description: text("Job description", 8000),
});

export type FieldErrors = Record<string, string>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    errors[key] ??= issue.message;
  }
  return errors;
}
