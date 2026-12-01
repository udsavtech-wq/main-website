"use client";

import { useActionState } from "react";
import { signIn } from "@/actions/admin";
import { FormAlert, Input } from "@/components/forms/fields";

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, {});
  return (
    <form action={action} className="space-y-5">
      <Input name="username" label="Username" autoComplete="username" autoCapitalize="none" defaultValue={state.username} />
      <Input name="password" label="Password" type="password" autoComplete="current-password" />
      {state.error && <FormAlert message={state.error} />}
      <button type="submit" disabled={pending} className="btn btn-primary w-full disabled:opacity-60">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
