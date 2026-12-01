"use server";

import { enquirySchema, fieldErrors, type FieldErrors } from "@/lib/validation";
import { isStaffingService } from "@/content/forms";
import { withinRateLimit } from "@/lib/rate-limit";
import { serviceClient } from "@/lib/supabase/service";

export type FormResult = { ok: true } | { ok: false; message: string; errors?: FieldErrors };

const GENERIC_ERROR = "We couldn't submit your details just now. Please try again later.";

export async function submitEnquiry(values: Record<string, string>): Promise<FormResult> {
  // Spam trap: real visitors never see or fill this field. Pretend success to bots.
  if (values?.website) return { ok: true };

  const parsed = enquirySchema.safeParse(values);
  if (!parsed.success) {
    return { ok: false, message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error) };
  }
  const data = parsed.data;

  try {
    if (!(await withinRateLimit("enquiry", 5, 3600))) {
      return { ok: false, message: "Too many submissions. Please try again in an hour." };
    }
    const { error } = await serviceClient()
      .from("enquiries")
      .insert({
        full_name: data.fullName,
        company_name: data.companyName,
        business_email: data.businessEmail,
        contact_number: data.contactNumber,
        designation: data.designation,
        country: data.country,
        service: data.service,
        description: data.description,
        resource_count: isStaffingService(data.service) ? Number(data.resourceCount) : null,
        expected_start: data.expectedStart || null,
      });
    if (error) throw error;
    return { ok: true };
  } catch (error) {
    console.error("Enquiry submission failed", error);
    return { ok: false, message: GENERIC_ERROR };
  }
}
