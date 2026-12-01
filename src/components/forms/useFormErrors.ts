import { useEffect, useRef, useState } from "react";
import type { FieldErrors } from "@/lib/validation";

/** Holds field errors and moves focus to the first invalid field. */
export function useFormErrors() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
  }, [errors]);

  return {
    formRef,
    errors,
    message,
    show(nextMessage: string, nextErrors: FieldErrors = {}) {
      setMessage(nextMessage);
      setErrors(nextErrors);
    },
  };
}

export function formValues(form: HTMLFormElement) {
  const values: Record<string, string> = {};
  for (const [key, value] of new FormData(form).entries()) {
    if (typeof value === "string") values[key] = value;
  }
  return values;
}
