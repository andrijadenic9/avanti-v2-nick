"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

/* Apple-clean form controls: 12px radius, hairline border, accent focus ring,
   floating labels. Colors and opacity only; no motion library. */

type TextFieldProps = {
  name: string;
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  onBlur: () => void;
  error: string | null;
  type?: "text" | "email";
  autoComplete?: string;
};

export function TextField({
  name,
  label,
  value,
  onValueChange,
  onBlur,
  error,
  type = "text",
  autoComplete,
}: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          autoComplete={autoComplete}
          inputMode={type === "email" ? "email" : undefined}
          onChange={(event) => onValueChange(event.target.value)}
          onBlur={onBlur}
          required
          placeholder=" "
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "peer block h-14 w-full rounded-xl border bg-canvas px-4 pt-5 text-[1.0625rem] text-ink outline-none placeholder:text-transparent",
            "transition-[border-color,box-shadow] duration-200 focus:border-accent focus:ring-1 focus:ring-accent",
            error ? "border-danger" : "border-line",
          )}
        />
        <label
          htmlFor={id}
          className={cn(
            "pointer-events-none absolute top-4 left-4 origin-top-left text-[1.0625rem] text-ink-2 transition-[translate,scale] duration-200 ease-apple",
            "peer-not-placeholder-shown:-translate-y-2.5 peer-not-placeholder-shown:scale-[0.76] peer-focus:-translate-y-2.5 peer-focus:scale-[0.76]",
          )}
        >
          {label}
        </label>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

type SegmentedFieldProps<T extends string> = {
  name: string;
  label: string;
  options: readonly T[];
  value: string;
  onValueChange: (value: T) => void;
  error: string | null;
};

/** Single choice as a row of segments (radio inputs underneath). */
export function SegmentedField<T extends string>({
  name,
  label,
  options,
  value,
  onValueChange,
  error,
}: SegmentedFieldProps<T>) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="mb-2.5 text-[0.9375rem] text-ink-2">{label}</legend>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {options.map((option) => (
          <label
            key={option}
            className={cn(
              "flex h-12 cursor-pointer items-center justify-center rounded-xl border bg-canvas text-[0.9375rem] text-ink transition-[border-color,box-shadow] duration-200",
              "has-checked:border-accent has-checked:font-medium has-checked:ring-1 has-checked:ring-accent",
              "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent",
              error ? "border-danger" : "border-line hover:border-ink-2",
            )}
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onValueChange(option)}
              required
              className="sr-only"
            />
            {option}
          </label>
        ))}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

function FieldError({ id, message }: { id: string; message: string | null }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm text-danger">
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-3.5 shrink-0 fill-none stroke-current"
      >
        <circle cx="8" cy="8" r="6.25" strokeWidth="1.5" />
        <path d="M8 4.75v3.75M8 10.9v.1" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      {message}
    </p>
  );
}

/** Small inline spinner for the submitting state. */
export function Spinner() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-4.5 animate-spin fill-none stroke-current motion-reduce:animate-none"
    >
      <circle cx="12" cy="12" r="9" strokeWidth="2.5" className="opacity-25" />
      <path d="M21 12a9 9 0 0 0-9-9" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
