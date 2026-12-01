export type Job = {
  id: string;
  title: string;
  technology: string;
  experience: string;
  location: string;
  employment_type: string;
  description: string;
  published: boolean;
  created_at: string;
  updated_at: string;
};

export const enquiryStatuses = ["new", "in_progress", "closed"] as const;
export const applicationStatuses = ["new", "reviewed", "shortlisted", "rejected"] as const;

export type Enquiry = {
  id: string;
  full_name: string;
  company_name: string;
  business_email: string;
  contact_number: string;
  designation: string;
  country: string;
  service: string;
  description: string;
  resource_count: number | null;
  expected_start: string | null;
  status: (typeof enquiryStatuses)[number];
  created_at: string;
};

export type Application = {
  id: string;
  job_id: string | null;
  job_title: string | null;
  full_name: string;
  email: string;
  mobile: string;
  current_location: string;
  total_experience: string;
  relevant_experience: string;
  primary_skills: string;
  employment_status: string;
  preferred_location: string;
  expected_compensation: string | null;
  notice_period: string;
  linkedin_url: string | null;
  resume_path: string;
  consented_at: string;
  status: (typeof applicationStatuses)[number];
  created_at: string;
};

export const isUuid = (value: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
