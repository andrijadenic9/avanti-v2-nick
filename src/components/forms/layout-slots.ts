/**
 * Grid placement for <FormSplitLayout/> children. Kept in a plain module so
 * both server pages and client form components can import it.
 *   Desktop: intro (col 1, row 1) · aside (col 1, row 2) · form (col 2, rows 1–2)
 *   Mobile:  intro → aside → form (use `asideAfterForm` to flip the last two)
 */
export const formSlots = {
  aside: "lg:col-start-1 lg:row-start-2",
  asideAfterForm: "order-last lg:order-none lg:col-start-1 lg:row-start-2",
  form: "lg:col-start-2 lg:row-span-2 lg:row-start-1",
} as const;

/** The glass card that holds each form. */
export const formCardClass =
  "relative overflow-hidden rounded-[1.75rem] glass p-5 sm:p-8 md:rounded-[2rem] md:p-10";
