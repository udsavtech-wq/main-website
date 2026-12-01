"use client";

import { useState, useTransition } from "react";
import { submitEnquiry } from "@/actions/enquiry";
import { isStaffingService, serviceOptions } from "@/content/forms";
import { enquirySchema, fieldErrors } from "@/lib/validation";
import { FormAlert, Honeypot, Input, Select, SuccessPanel, TextArea } from "./fields";
import { formValues, useFormErrors } from "./useFormErrors";

export function EnquiryForm({ initialService = "", submitLabel }: { initialService?: string; submitLabel: string }) {
  const [service, setService] = useState(initialService);
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();
  const { formRef, errors, message, show } = useFormErrors();

  if (done) {
    return (
      <SuccessPanel
        title="Thank you. Your enquiry has been received."
        body="Our team can connect with you to discuss suitable solutions."
        onReset={() => {
          setService(initialService);
          setDone(false);
        }}
      />
    );
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = { resourceCount: "", service: "", ...formValues(event.currentTarget) };
    const checked = enquirySchema.safeParse(values);
    if (!checked.success) return show("Please check the highlighted fields.", fieldErrors(checked.error));
    show("");
    startTransition(async () => {
      try {
        const result = await submitEnquiry(values);
        if (result.ok) setDone(true);
        else show(result.message, result.errors);
      } catch {
        show("We couldn't reach the server. Check your connection and try again.");
      }
    });
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Honeypot />
      <Input name="fullName" label="Full Name" autoComplete="name" maxLength={150} error={errors.fullName} />
      <Input name="companyName" label="Company Name" autoComplete="organization" maxLength={150} error={errors.companyName} />
      <Input name="businessEmail" label="Business Email" type="email" autoComplete="email" maxLength={200} error={errors.businessEmail} />
      <Input name="contactNumber" label="Contact Number" type="tel" autoComplete="tel" maxLength={25} error={errors.contactNumber} />
      <Input name="designation" label="Designation" autoComplete="organization-title" maxLength={150} error={errors.designation} />
      <Input name="country" label="Country" autoComplete="country-name" maxLength={80} error={errors.country} />
      <Select name="service" label="Service Interested In" value={service} onChange={(event) => setService(event.target.value)} error={errors.service} className="sm:col-span-2">
        <option value="" disabled>Select a service</option>
        {serviceOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </Select>
      <TextArea name="description" label="Requirement Description" maxLength={4000} error={errors.description} className="sm:col-span-2" />
      {isStaffingService(service) && (
        <Input name="resourceCount" label="Estimated Number of Resources" type="number" min={1} max={10000} inputMode="numeric" error={errors.resourceCount} />
      )}
      <Input name="expectedStart" label="Expected Start Date" type="date" optional error={errors.expectedStart} />
      <div className="space-y-5 sm:col-span-2">
        {message && <FormAlert message={message} />}
        <p className="text-sm">
          We use these details to respond to your enquiry. See our <a href="/privacy-policy" className="font-medium text-royal underline">Privacy Policy</a>.
        </p>
        <button type="submit" disabled={pending} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
          {pending ? "Sending…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
