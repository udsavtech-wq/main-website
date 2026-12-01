"use client";

import { useFormStatus } from "react-dom";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn border border-red-700 text-red-700 hover:bg-red-700 hover:text-white disabled:opacity-60">
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}

export function DeleteButton({ action, id, confirmText }: {
  action: (formData: FormData) => Promise<void>;
  id: string;
  confirmText: string;
}) {
  return (
    <form action={action} onSubmit={(event) => { if (!window.confirm(confirmText)) event.preventDefault(); }}>
      <input type="hidden" name="id" value={id} />
      <Submit />
    </form>
  );
}
