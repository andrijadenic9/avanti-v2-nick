import { cn } from "@/lib/cn";
import { Reveal } from "./reveal";

type SectionIntroProps = {
  /** id for the h2, so the <section> can use aria-labelledby. */
  id: string;
  title: string;
  description?: string;
  className?: string;
};

/** Centered section heading: one h2 and an optional lead. No kickers. */
export function SectionIntro({ id, title, description, className }: SectionIntroProps) {
  return (
    <Reveal as="header" className={cn("mx-auto max-w-narrow text-center", className)}>
      <h2 id={id} className="text-title text-balance">
        {title}
      </h2>
      {description ? (
        <p className="mx-auto mt-5 max-w-[42rem] text-lead text-balance text-ink-2">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
