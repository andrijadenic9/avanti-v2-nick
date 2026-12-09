"use client";

import { useEffect, useRef, useState, type FormEvent, type RefObject } from "react";
import { useLenis } from "lenis/react";

export type FormStatus = "idle" | "submitting" | "success";
/** Returns an error message, or `null` when the value is valid. */
export type FieldRule = (value: string) => string | null;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isEmail = (value: string) => EMAIL.test(value.trim());

/**
 * On mount, move focus to a confirmation panel (for keyboard and screen-reader
 * users) and bring it into view if it starts off-screen (stacked mobile layout).
 */
export function useAnnounceOnMount(ref: RefObject<HTMLElement | null>) {
  const lenis = useLenis();
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    node.focus({ preventScroll: true });
    const { top } = node.getBoundingClientRect();
    if (top >= 72 && top <= window.innerHeight * 0.5) return;
    if (lenis) lenis.scrollTo(node, { offset: -112 });
    else node.scrollIntoView({ block: "start" });
    // Run once per mount: the panel only mounts when a submit succeeds.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/**
 * Frontend-only form state: values, touched flags, validation and a mock
 * submit. Errors show once a field is blurred or a submit was attempted.
 *
 * ⚠ There is no backend (static marketing site). `handleSubmit` simulates a
 * short request and flips to the success state. To go live, replace the
 * timeout in `handleSubmit` with a real request (form endpoint, CRM, etc.).
 */
export function useMockForm<K extends string>(initial: Record<K, string>, rules: Record<K, FieldRule>) {
  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState<Partial<Record<K, boolean>>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  /** Increments on every invalid submit; drives the "nudge" animation. */
  const [attempts, setAttempts] = useState(0);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const keys = Object.keys(initial) as K[];
  const errors = {} as Record<K, string | null>;
  for (const key of keys) errors[key] = rules[key](values[key].trim());
  const invalidKeys = keys.filter((key) => errors[key] !== null);

  function setValue(key: K, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function touch(key: K) {
    setTouched((current) => (current[key] ? current : { ...current, [key]: true }));
  }

  function errorFor(key: K) {
    return touched[key] ? errors[key] : null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status !== "idle") return;

    const firstInvalid = invalidKeys[0];
    if (firstInvalid !== undefined) {
      setTouched(Object.fromEntries(keys.map((key) => [key, true])) as Record<K, boolean>);
      setAttempts((count) => count + 1);
      const control = event.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`);
      control?.focus({ preventScroll: false });
      return;
    }

    setStatus("submitting");
    // MOCK SUBMIT: no data leaves the browser. Swap for a real request here.
    timer.current = window.setTimeout(() => setStatus("success"), 1400);
  }

  function reset() {
    window.clearTimeout(timer.current);
    setValues(initial);
    setTouched({});
    setAttempts(0);
    setStatus("idle");
  }

  return {
    values,
    setValue,
    touch,
    errorFor,
    status,
    attempts,
    handleSubmit,
    reset,
    total: keys.length,
    validCount: keys.length - invalidKeys.length,
    invalidCount: invalidKeys.length,
  };
}
