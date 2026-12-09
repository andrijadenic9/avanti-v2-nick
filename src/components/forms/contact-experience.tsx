"use client";

import { useRef, type ComponentType } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { contactPage, formErrors, type Inquiry } from "@/content/forms";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { ease } from "@/lib/motion";
import { BuildingIcon, HubIcon, KeyIcon } from "@/components/icons/concepts/concept-icons";
import type { IconProps } from "@/components/icons/icon-base";
import { ArrowRightIcon, CheckGlyph } from "@/components/icons/ui/glyphs";
import { Magnetic } from "@/components/motion/magnetic";
import { Button, ButtonLink } from "@/components/ui/button";
import { ChoiceGroup, CompletionMeter, RadioDot, Spinner, SuccessCheck, TextField } from "./fields";
import { formCardClass, formSlots } from "./layout-slots";
import { isEmail, useAnnounceOnMount, useMockForm } from "./use-mock-form";

const { form, success, helpCards } = contactPage;
const L = form.fields;
const MESSAGE_MIN = 10;

const CARD_ICONS: Record<(typeof helpCards)[number]["key"], ComponentType<IconProps>> = {
  integrations: KeyIcon,
  enterprise: BuildingIcon,
  general: HubIcon,
};

/**
 * Contact page interactive cells: the "how can we help" cards (left column)
 * and the inquiry form (right column) share state, so picking a card
 * pre-selects the Inquiry Type. Frontend-only mock submit.
 */
export function ContactExperience() {
  const formRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const f = useMockForm(
    { name: "", email: "", company: "", inquiry: "", message: "" },
    {
      name: (v) => (!v ? formErrors.required(L.name) : v.length < 2 ? formErrors.short(L.name, 2) : null),
      email: (v) => (!v ? formErrors.required(L.email) : isEmail(v) ? null : formErrors.email),
      company: (v) => (!v ? formErrors.required(L.company) : null),
      inquiry: (v) => (v ? null : formErrors.choose(L.inquiry)),
      message: (v) =>
        !v ? formErrors.required(L.message) : v.length < MESSAGE_MIN ? formErrors.short(L.message, MESSAGE_MIN) : null,
    },
  );
  const { values } = f;
  const idle = f.status === "idle";
  const done = f.status === "success";

  function pickInquiry(inquiry: Inquiry) {
    if (done) f.reset();
    f.setValue("inquiry", inquiry);
    f.touch("inquiry");
    // On stacked (mobile) layouts the form sits below the cards: bring it up.
    const node = formRef.current;
    if (!node || node.getBoundingClientRect().top < window.innerHeight * 0.6) return;
    if (lenis) lenis.scrollTo(node, { offset: -96 });
    else node.scrollIntoView({ block: "start" });
  }

  return (
    <>
      <div className={cn(formSlots.aside, "flex flex-col")}>
        <p
          className="anim-rise font-mono text-eyebrow text-fg-muted uppercase"
          style={cssVars({ "--rise-delay": "460ms" })}
        >
          {contactPage.helpLead}
        </p>
        <ul className="mt-4 flex flex-col gap-3">
          {helpCards.map((card, index) => {
            const Icon = CARD_ICONS[card.key];
            const active = values.inquiry === card.inquiry;
            return (
              <li
                key={card.key}
                className="anim-rise"
                style={cssVars({ "--rise-delay": `${520 + index * 80}ms` })}
              >
                <motion.button
                  type="button"
                  aria-pressed={active}
                  onClick={() => pickInquiry(card.inquiry)}
                  initial={false}
                  animate="rest"
                  whileHover="active"
                  className={cn(
                    "group/help flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-[border-color,background-color,box-shadow] duration-300 md:p-5",
                    active
                      ? "border-brand bg-elevated shadow-glow"
                      : "border-line bg-glass-subtle hover:border-line-strong hover:bg-elevated",
                  )}
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand">
                    <Icon size={24} trigger="parent" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-fg">{card.title}</span>
                    <span className="mt-0.5 block font-mono text-xs text-fg-muted">{card.detail}</span>
                  </span>
                  <span
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                      active
                        ? "border-transparent bg-brand text-on-brand"
                        : "border-line text-fg-muted group-hover/help:border-line-strong group-hover/help:text-fg",
                    )}
                  >
                    {active ? <CheckGlyph size={13} /> : <ArrowRightIcon size={15} />}
                  </span>
                </motion.button>
              </li>
            );
          })}
        </ul>
      </div>

      <div ref={formRef} className={cn(formSlots.form, "scroll-mt-24")}>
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
              aria-labelledby="contact-form-title"
            >
              <header className="flex flex-col gap-4">
                <h2 id="contact-form-title" className="text-xl font-semibold tracking-[-0.02em] text-fg">
                  {form.title}
                </h2>
                <CompletionMeter done={f.validCount} total={f.total} />
              </header>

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
                name="inquiry"
                label={L.inquiry}
                options={form.inquiries}
                value={values.inquiry}
                onValueChange={(v) => {
                  f.setValue("inquiry", v);
                  f.touch("inquiry");
                }}
                error={f.errorFor("inquiry")}
                layout="grid-cols-1 sm:grid-cols-2"
                align="start"
                renderIcon={(_, selected) => <RadioDot selected={selected} />}
              />
              <TextField
                name="message"
                label={L.message}
                multiline
                value={values.message}
                onValueChange={(v) => f.setValue("message", v)}
                onBlur={() => f.touch("message")}
                error={f.errorFor("message")}
                valid={values.message.trim().length >= MESSAGE_MIN}
              />

              <motion.div
                key={f.attempts}
                className="mt-1"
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
                        Sending…
                      </span>
                    )}
                  </Button>
                </Magnetic>
              </motion.div>

              <p aria-live="polite" className="sr-only">
                {f.attempts > 0 && f.invalidCount > 0
                  ? `${f.invalidCount} ${f.invalidCount === 1 ? "field needs" : "fields need"} attention.`
                  : ""}
              </p>
            </motion.form>

            <AnimatePresence>
              {done ? (
                <ContactSuccess
                  key="success"
                  email={values.email.trim()}
                  inquiry={values.inquiry}
                  onReset={f.reset}
                />
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </>
  );
}

function ContactSuccess({ email, inquiry, onReset }: { email: string; inquiry: string; onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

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
        We&apos;ll reply to <span className="font-medium text-fg">{email}</span> about{" "}
        <span className="font-medium text-fg">{inquiry}</span>.
      </p>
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
