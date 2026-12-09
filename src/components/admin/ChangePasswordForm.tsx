"use client";

import { useActionState } from "react";
import { changePassword } from "@/actions/admin";
import { FormAlert, Input } from "@/components/forms/fields";

export function ChangePasswordForm() {
  const [state, action, pending] = useActionState(changePassword, {});
  return (
    <form action={action} className="max-w-sm space-y-5">
      <Input name="current" label="Current password" type="password" autoComplete="current-password" />
      <Input name="next" label="New password (12+ characters)" type="password" autoComplete="new-password" />
      <Input name="confirm" label="Confirm new password" type="password" autoComplete="new-password" />
      {state.error && <FormAlert message={state.error} />}
      {state.success && (
        <p role="status" className="border border-line bg-white p-3 text-sm">
          Password updated. Other devices have been signed out.
        </p>
      )}
      <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">
        {pending ? "Updating…" : "Change password"}
      </button>
    </form>
  );
}
