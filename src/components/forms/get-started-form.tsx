"use client";

import Link from "next/link";
import { useRef } from "react";
import { formErrors, getStartedPage } from "@/content/forms";
import { legalLinks } from "@/config/site";
import { PillButton, TextLink } from "@/components/ui/button";
import { SegmentedField, Spinner, TextField } from "./fields";
import { isEmail, useAnnounceOnMount, useMockForm } from "./use-mock-form";

const { form, success } = getStartedPage;
const L = form.fields;
const [privacy, terms] = legalLinks;

const consentLink = "text-link decoration-1 underline-offset-4 hover:underline";

/**
 * Get Started request (frontend-only mock). Validates in the browser, then
 * swaps to a calm confirmation. No data leaves the browser.
 */
export function GetStartedForm() {
  const f = useMockForm(
    { name: "", email: "", company: "", size: "" },
    {
      name: (v) =>
        !v ? formErrors.required(L.name) : v.length < 2 ? formErrors.short(L.name, 2) : null,
      email: (v) => (!v ? formErrors.required(L.email) : isEmail(v) ? null : formErrors.email),
      company: (v) => (v ? null : formErrors.required(L.company)),
      size: (v) => (v ? null : formErrors.choose(L.size)),
    },
  );

  if (f.status === "success") {
    return <Success name={f.values.name} email={f.values.email} />;
  }

  const idle = f.status === "idle";

  return (
    <form
      noValidate
      onSubmit={f.handleSubmit}
      aria-label={form.label}
      className="flex flex-col gap-4"
    >
      <TextField
        name="name"
        label={L.name}
        autoComplete="name"
        value={f.values.name}
        onValueChange={(v) => f.setValue("name", v)}
        onBlur={() => f.touch("name")}
        error={f.errorFor("name")}
      />
      <TextField
        name="email"
        type="email"
        label={L.email}
        autoComplete="email"
        value={f.values.email}
        onValueChange={(v) => f.setValue("email", v)}
        onBlur={() => f.touch("email")}
        error={f.errorFor("email")}
      />
      <TextField
        name="company"
        label={L.company}
        autoComplete="organization"
        value={f.values.company}
        onValueChange={(v) => f.setValue("company", v)}
        onBlur={() => f.touch("company")}
        error={f.errorFor("company")}
      />
      <div className="pt-2">
        <SegmentedField
          name="size"
          label={L.size}
          options={form.sizes}
          value={f.values.size}
          onValueChange={(v) => {
            f.setValue("size", v);
            f.touch("size");
          }}
          error={f.errorFor("size")}
        />
      </div>

      <PillButton type="submit" aria-disabled={!idle || undefined} className="mt-4 w-full gap-2.5">
        {idle ? (
          form.submit
        ) : (
          <>
            <Spinner />
            {form.submitting}
          </>
        )}
      </PillButton>

      <p className="text-center text-sm text-ink-2">
        {form.consent.before}{" "}
        <Link href={terms.href} className={consentLink}>
          {terms.label}
        </Link>{" "}
        {form.consent.and}{" "}
        <Link href={privacy.href} className={consentLink}>
          {privacy.label}
        </Link>
        {form.consent.after}
      </p>
    </form>
  );
}

function Success({ name, email }: { name: string; email: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useAnnounceOnMount(ref);
  const first = name.trim().split(/\s+/)[0] ?? "";

  return (
    <div ref={ref} tabIndex={-1} role="status" className="fade-up py-6 text-center outline-none">
      <span className="mx-auto grid size-14 place-items-center rounded-full bg-button text-on-accent">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 fill-none stroke-current">
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <h2 className="mt-6 text-headline">{success.title.replace("{name}", first)}</h2>
      <p className="mx-auto mt-3 max-w-[26rem] text-pretty text-ink-2">
        {success.text.replace("{email}", email.trim())}
      </p>
      <p className="mt-6">
        <TextLink href="/">{success.back}</TextLink>
      </p>
    </div>
  );
}
