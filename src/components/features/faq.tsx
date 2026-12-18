import { faq } from "@/content/features";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionIntro } from "@/components/ui/section-intro";

/**
 * Common questions: native <details> disclosures on hairlines, no JS. The
 * plus loses its vertical bar when open (opacity only), and the answer fades
 * in (globals.css §4). Continues the surface band opened by <SetupSteps />.
 */
export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-surface pt-12 pb-24 md:pt-16 md:pb-32"
    >
      <Container>
        <SectionIntro id="faq-title" title={faq.title} />

        <Reveal className="mx-auto mt-12 max-w-prose divide-y divide-line border-y border-line md:mt-16">
          {faq.items.map((item) => (
            <details key={item.key} className="group">
              <summary className="group/q flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <span className="text-[1.1875rem] leading-snug font-semibold tracking-[-0.02em] text-pretty">
                  {item.question}
                </span>
                <PlusMinus />
              </summary>
              <p className="disclosure-body pb-6 text-pretty text-ink-2 sm:pr-11">{item.answer}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

/** A thin plus that becomes a minus when its <details> is open. */
function PlusMinus() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="size-5 shrink-0 fill-none stroke-current text-ink-2 transition-colors duration-200 group-hover/q:text-ink"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      <path d="M4 10h12" />
      <path d="M10 4v12" className="transition-opacity duration-200 group-open:opacity-0" />
    </svg>
  );
}
