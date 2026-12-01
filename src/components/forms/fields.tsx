type Props = {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  hint?: string;
};

function Wrapper({ name, label, error, optional, hint, className, children }: Props & { className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="label">
        {label} {optional && <span className="font-normal text-body">(Optional)</span>}
      </label>
      {children}
      {hint && <p id={`${name}-hint`} className="mt-1.5 text-sm">{hint}</p>}
      {error && <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}

const aria = ({ name, error, hint }: Props) => ({
  id: name,
  name,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined,
});

export function Input({ className, ...props }: Props & Omit<React.InputHTMLAttributes<HTMLInputElement>, "name">) {
  const { name, label, error, optional, hint, ...rest } = props;
  const meta = { name, label, error, optional, hint };
  return (
    <Wrapper {...meta} className={className}>
      <input {...rest} {...aria(meta)} required={!optional} className="field" />
    </Wrapper>
  );
}

export function TextArea({ className, ...props }: Props & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "name">) {
  const { name, label, error, optional, hint, ...rest } = props;
  const meta = { name, label, error, optional, hint };
  return (
    <Wrapper {...meta} className={className}>
      <textarea rows={5} {...rest} {...aria(meta)} required={!optional} className="field" />
    </Wrapper>
  );
}

export function Select({ className, children, ...props }: Props & Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "name">) {
  const { name, label, error, optional, hint, ...rest } = props;
  const meta = { name, label, error, optional, hint };
  return (
    <Wrapper {...meta} className={className}>
      <select {...rest} {...aria(meta)} required={!optional} className="field">
        {children}
      </select>
    </Wrapper>
  );
}

/** Hidden spam trap. People never see it; many bots fill it in. */
export function Honeypot() {
  return (
    <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
      <label>
        Leave this field empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function FormAlert({ message }: { message: string }) {
  return (
    <p role="alert" className="border-l-4 border-red-600 bg-red-50 p-4 text-sm font-medium text-red-800">
      {message}
    </p>
  );
}

export function SuccessPanel({ title, body, onReset }: { title: string; body: string; onReset: () => void }) {
  return (
    <div role="status" tabIndex={-1} ref={(node) => node?.focus()} className="border-l-4 border-teal bg-white p-7 shadow-sm">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2">{body}</p>
      <button type="button" onClick={onReset} className="btn btn-secondary mt-5">Submit another</button>
    </div>
  );
}
