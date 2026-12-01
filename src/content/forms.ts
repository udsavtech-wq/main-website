export const serviceOptions = [
  { value: "it-staffing", label: "IT Staffing", staffing: true },
  { value: "permanent-recruitment", label: "Permanent Recruitment", staffing: true },
  { value: "contract-staffing", label: "Contract Staffing", staffing: true },
  { value: "resource-augmentation", label: "Resource Augmentation", staffing: true },
  { value: "sap-managed-services", label: "SAP Managed Services", staffing: false },
  { value: "sap-functional-support", label: "SAP Functional Support", staffing: false },
  { value: "sap-technical-support", label: "SAP Technical Support", staffing: false },
  { value: "it-consulting", label: "IT Consulting", staffing: false },
] as const;

export type ServiceValue = (typeof serviceOptions)[number]["value"];

export const serviceLabel = (value: string) =>
  serviceOptions.find((option) => option.value === value)?.label ?? value;

export const isStaffingService = (value: string) =>
  serviceOptions.some((option) => option.value === value && option.staffing);

export const enquiryHref = (service: ServiceValue) => `/request-consultation?service=${service}`;

export const MAX_RESUME_BYTES = 5 * 1024 * 1024;
export const RESUME_BUCKET_NAME = "resumes";
