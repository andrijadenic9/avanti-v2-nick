"use client";

import { useId, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/cn";
import { ease, springs } from "@/lib/motion";
import { CheckGlyph } from "@/components/icons/ui/glyphs";

/* --------------------------------------------------------------------------
   Floating-label text field (input or textarea)
   -------------------------------------------------------------------------- */

type TextFieldProps = {
  name: string;
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  onBlur: () => void;
  error: string | null;
  /** Show the green tick once the value is valid and has been visited. */
  valid?: boolean;
  type?: "text" | "email";
  autoComplete?: string;
  multiline?: boolean;
  className?: string;
};

export function TextField({
  name,
  label,
  value,
  onValueChange,
  onBlur,
  error,
  valid = false,
  type = "text",
  autoComplete,
  multiline = false,
  className,
}: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  const control = {
    id,
    name,
    value,
    onBlur,
    required: true,
    placeholder: " ",
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    className: cn(
      "peer block w-full rounded-2xl border bg-page/60 px-4 pr-11 text-[0.9375rem] text-fg outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-transparent focus:border-line-accent focus:shadow-[0_0_0_4px_var(--color-brand-tint)]",
      multiline ? "min-h-36 resize-y pt-7 pb-3 leading-relaxed" : "h-14 pt-5",
      error ? "border-status-absent" : "border-line hover:border-line-strong",
    ),
  };

  return (
    <div className={cn("relative", className)}>
      <div className="relative">
        {multiline ? (
          <textarea {...control} rows={5} onChange={(event) => onValueChange(event.target.value)} />
        ) : (
          <input
            {...control}
            type={type}
            autoComplete={autoComplete}
            inputMode={type === "email" ? "email" : undefined}
            onChange={(event) => onValueChange(event.target.value)}
          />
        )}
        <label
          htmlFor={id}
          className={cn(
            "pointer-events-none absolute left-4 origin-top-left text-[0.9375rem] text-fg-muted transition-[translate,scale,color] duration-300 ease-out-expo",
            multiline ? "top-5" : "top-4",
            "peer-focus:-translate-y-2.5 peer-focus:scale-[0.78] peer-focus:text-brand",
            "peer-not-placeholder-shown:-translate-y-2.5 peer-not-placeholder-shown:scale-[0.78]",
          )}
        >
          {label}
        </label>
        <AnimatePresence>
          {valid && !error ? (
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.4 }}
              transition={springs.bouncy}
              className={cn(
                "absolute right-4 grid size-5 place-items-center rounded-full bg-brand text-on-brand",
                multiline ? "top-5" : "top-4.5",
              )}
            >
              <CheckGlyph size={11} />
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Radio pills (single choice) with a sliding selection highlight
   -------------------------------------------------------------------------- */

type ChoiceGroupProps<T extends string> = {
  name: string;
  label: string;
  options: readonly T[];
  value: string;
  onValueChange: (value: T) => void;
  error: string | null;
  /** Grid layout for the options, e.g. "grid-cols-2 sm:grid-cols-4". */
  layout?: string;
  /** Optional leading visual per option. */
  renderIcon?: (option: T, selected: boolean) => ReactNode;
  align?: "center" | "start";
};

export function ChoiceGroup<T extends string>({
  name,
  label,
  options,
  value,
  onValueChange,
  error,
  layout = "grid-cols-2",
  renderIcon,
  align = "center",
}: ChoiceGroupProps<T>) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="mb-2.5 pl-1 text-sm font-medium text-fg-2">{label}</legend>
      <div className={cn("grid gap-2", layout)}>
        {options.map((option) => {
          const selected = value === option;
          return (
            <label
              key={option}
              className={cn(
                "relative isolate flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-[color,border-color] duration-300",
                "has-focus-visible:ring-2 has-focus-visible:ring-focus has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-page",
                align === "center" ? "justify-center text-center" : "justify-start text-left",
                selected
                  ? "border-transparent text-on-brand"
                  : cn(
                      "bg-page/60 text-fg-2 hover:border-line-strong hover:text-fg",
                      error ? "border-status-absent" : "border-line",
                    ),
              )}
            >
              <input
                type="radio"
                name={name}
                value={option}
                checked={selected}
                required
                onChange={() => onValueChange(option)}
                className="sr-only"
              />
              {selected ? (
                <motion.span
                  layoutId={`${id}-choice`}
                  transition={springs.snappy}
                  className="absolute inset-0 -z-10 rounded-xl bg-brand shadow-brand"
                />
              ) : null}
              {renderIcon ? renderIcon(option, selected) : null}
              <span className="leading-snug">{option}</span>
            </label>
          );
        })}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

/* --------------------------------------------------------------------------
   Shared bits
   -------------------------------------------------------------------------- */

function FieldError({ id, message }: { id: string; message: string | null }) {
  return (
    <AnimatePresence initial={false}>
      {message ? (
        <motion.p
          key={message}
          id={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25, ease: ease.outExpo }}
          className="mt-1.5 flex items-center gap-1.5 pl-1 text-[0.8125rem] text-status-absent"
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 shrink-0 fill-none stroke-current">
            <circle cx="8" cy="8" r="6.25" strokeWidth="1.5" />
            <path d="M8 4.75v3.75M8 10.9v.1" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          {message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}

/** Radio indicator for list-style choices (use via `renderIcon`). */
export function RadioDot({ selected }: { selected: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-4 shrink-0 place-items-center rounded-full border-[1.5px] transition-colors duration-300",
        selected ? "border-on-brand" : "border-line-strong",
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full bg-on-brand transition-transform duration-300 ease-out-expo",
          selected ? "scale-100" : "scale-0",
        )}
      />
    </span>
  );
}

/** Thin progress rail: how many required fields are complete. */
export function CompletionMeter({ done, total }: { done: number; total: number }) {
  return (
    <div className="flex items-center gap-3" aria-hidden="true">
      <div className="h-1 flex-1 overflow-hidden rounded-full bg-fg/8">
        <motion.div
          className="h-full origin-left rounded-full bg-brand"
          initial={false}
          animate={{ scaleX: done / total }}
          transition={springs.soft}
        />
      </div>
      <span className="font-mono text-[0.6875rem] text-fg-muted tabular-nums">
        {done}/{total}
      </span>
    </div>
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

/** Animated success check: ring pops, tick draws. */
export function SuccessCheck() {
  return (
    <motion.span
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ ...springs.bouncy, delay: 0.1 }}
      className="relative grid size-16 place-items-center rounded-full bg-brand text-on-brand shadow-glow"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-ping rounded-full bg-brand/30 [animation-iteration-count:2] motion-reduce:animate-none"
      />
      <svg aria-hidden="true" viewBox="0 0 24 24" className="relative size-8 fill-none stroke-current">
        <motion.path
          d="M5 12.5l4.5 4.5L19 7.5"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.55, ease: ease.outExpo, delay: 0.35 }}
        />
      </svg>
    </motion.span>
  );
}
