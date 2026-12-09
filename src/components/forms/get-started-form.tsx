"use client";

import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { formErrors, getStartedPage } from "@/content/forms";
import { onboarding } from "@/content/platform";
import { cn } from "@/lib/cn";
import { ease, springs } from "@/lib/motion";
import { AvantiLogo } from "@/components/icons/avanti-logo";
import { Magnetic } from "@/components/motion/magnetic";
import { Button, ButtonLink } from "@/components/ui/button";
import { ChoiceGroup, CompletionMeter, RadioDot, Spinner, SuccessCheck, TextField } from "./fields";
import { formCardClass, formSlots } from "./layout-slots";
import { isEmail, useAnnounceOnMount, useMockForm } from "./use-mock-form";

const { form, success } = getStartedPage;
const L = form.fields;

/**
 * Self-serve free-workspace form (frontend-only mock). A live workspace
 * preview reflects what the visitor types; success swaps in the onboarding path.
 */
export function GetStartedForm() {
  const f = useMockForm(
    { name: "", email: "", company: "", size: "", focus: "" },
    {
      name: (v) => (!v ? formErrors.required(L.name) : v.length < 2 ? formErrors.short(L.name, 2) : null),
      email: (v) => (!v ? formErrors.required(L.email) : isEmail(v) ? null : formErrors.email),
      company: (v) => (!v ? formErrors.required(L.company) : null),
      size: (v) => (v ? null : formErrors.choose(L.size)),
      focus: (v) => (v ? null : formErrors.choose(L.focus)),
    },
  );
  const { values } = f;
  const idle = f.status === "idle";
  const done = f.status === "success";

  return (
    <div className={formSlots.form}>
      <div className={cn(formCardClass, "anim-rise")}>
        <div className="grid">
          <motion.form
            noValidate
            onSubmit={f.handleSubmit}
            inert={done}
            aria-hidden={done || undefined}
            initial={false}
            animate={done ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: ease.outExpo }}
            className={cn("col-start-1 row-start-1 flex flex-col gap-5", done && "max-lg:hidden")}
            aria-labelledby="workspace-form-title"
          >
            <header className="flex flex-col gap-4">
              <h2 id="workspace-form-title" className="text-xl font-semibold tracking-[-0.02em] text-fg">
                {form.title}
              </h2>
              <CompletionMeter done={f.validCount} total={f.total} />
            </header>

            <WorkspacePreview company={values.company} size={values.size} focus={values.focus} />

            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                name="name"
                label={L.name}
                autoComplete="name"
                value={values.name}
                onValueChange={(v) => f.setValue("name", v)}
                onBlur={() => f.touch("name")}
                error={f.errorFor("name")}
                valid={values.name.trim().length >= 2}
              />
              <TextField
                name="email"
                type="email"
                label={L.email}
                autoComplete="email"
                value={values.email}
                onValueChange={(v) => f.setValue("email", v)}
                onBlur={() => f.touch("email")}
                error={f.errorFor("email")}
                valid={isEmail(values.email)}
              />
            </div>
            <TextField
              name="company"
              label={L.company}
              autoComplete="organization"
              value={values.company}
              onValueChange={(v) => f.setValue("company", v)}
              onBlur={() => f.touch("company")}
              error={f.errorFor("company")}
              valid={values.company.trim().length > 0}
            />
            <ChoiceGroup
              name="size"
              label={L.size}
              options={form.sizes}
              value={values.size}
              onValueChange={(v) => {
                f.setValue("size", v);
                f.touch("size");
              }}
              error={f.errorFor("size")}
              layout="grid-cols-2 sm:grid-cols-4"
            />
            <ChoiceGroup
              name="focus"
              label={L.focus}
              options={form.focuses}
              value={values.focus}
              onValueChange={(v) => {
                f.setValue("focus", v);
                f.touch("focus");
              }}
              error={f.errorFor("focus")}
              layout="grid-cols-1 sm:grid-cols-3"
              align="start"
              renderIcon={(_, selected) => <RadioDot selected={selected} />}
            />

            <div className="mt-1 flex flex-col gap-3">
              <motion.div
                key={f.attempts}
                animate={f.attempts ? { x: [0, -10, 9, -6, 4, 0] } : undefined}
                transition={{ duration: 0.5, ease: ease.outQuart }}
              >
                <Magnetic className="flex" strength={0.12}>
                  <Button
                    type="submit"
                    size="lg"
                    withArrow={idle}
                    aria-disabled={!idle || undefined}
                    className="w-full"
                  >
                    {idle ? (
                      form.submit
                    ) : (
                      <span className="flex items-center gap-2.5">
                        <Spinner />
                        Creating your workspace…
                      </span>
                    )}
                  </Button>
                </Magnetic>
              </motion.div>
              <p className="text-center text-[0.8125rem] text-fg-muted">{form.microcopy}</p>
            </div>

            <p aria-live="polite" className="sr-only">
              {f.attempts > 0 && f.invalidCount > 0
                ? `${f.invalidCount} ${f.invalidCount === 1 ? "field needs" : "fields need"} attention.`
                : ""}
            </p>
          </motion.form>

          <AnimatePresence>
            {done ? (
              <WorkspaceSuccess key="success" name={values.name} company={values.company} onReset={f.reset} />
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/** Live card that mirrors the form: monogram, company, size and focus. */
function WorkspacePreview({ company, size, focus }: { company: string; size: string; focus: string }) {
  const name = company.trim();
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

  return (
    <div aria-hidden="true" className="rounded-2xl border border-dashed border-line-strong bg-page/50 p-4">
      <p className="font-mono text-[0.625rem] tracking-[0.14em] text-fg-muted uppercase">Workspace preview</p>
      <div className="mt-3 flex items-center gap-3.5">
        <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-brand font-semibold text-on-brand shadow-brand">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={initials || "emblem"}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={springs.snappy}
              className="grid place-items-center"
            >
              {initials || <AvantiLogo variant="mark" tone="current" className="size-6" />}
            </motion.span>
          </AnimatePresence>
        </span>
        <div className="min-w-0 flex-1">
          <p className={cn("truncate font-semibold", name ? "text-fg" : "text-fg-muted")}>
            {name || "Your company"}
          </p>
          <p className="truncate text-xs text-fg-muted">
            Avanti Hub workspace{size ? ` · ${size} people` : ""}
          </p>
        </div>
        <AnimatePresence mode="popLayout">
          {focus ? (
            <motion.span
              key={focus}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={springs.snappy}
              className="hidden max-w-44 truncate rounded-full bg-brand-tint px-3 py-1 text-xs font-medium text-brand sm:block"
            >
              {focus}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

function WorkspaceSuccess({ name, company, onReset }: { name: string; company: string; onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const first = name.trim().split(/\s+/)[0] ?? "";

  useAnnounceOnMount(ref);

  return (
    <motion.div
      ref={ref}
      tabIndex={-1}
      role="status"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.6, ease: ease.outExpo, delay: 0.15 }}
      className="col-start-1 row-start-1 flex flex-col items-center justify-center py-6 text-center outline-none"
    >
      <SuccessCheck />
      <p className="mt-6 font-mono text-eyebrow text-brand uppercase">{success.eyebrow}</p>
      <h2 className="mt-3 text-display-md font-semibold text-balance text-fg">{success.title}</h2>
      <p className="mt-3 max-w-sm leading-relaxed text-pretty text-fg-2">
        Thanks, {first}. Here is how {company.trim()} goes live in under 10 minutes:
      </p>

      <p className="sr-only">{success.next}</p>
      <ol className="mt-6 flex w-full max-w-sm flex-col gap-2 text-left">
        {onboarding.steps.map((step, index) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: ease.outExpo, delay: 0.55 + index * 0.12 }}
            className="flex items-center gap-3 rounded-xl border border-line bg-page/60 px-3.5 py-2.5"
          >
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-tint font-mono text-[0.6875rem] text-brand">
              {index + 1}
            </span>
            <span className="text-sm font-medium text-fg">{step.title}</span>
          </motion.li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        <ButtonLink href="/platform" variant="secondary">
          Explore the Platform
        </ButtonLink>
        <Button variant="ghost" onClick={onReset}>
          {success.reset}
        </Button>
      </div>
    </motion.div>
  );
}
