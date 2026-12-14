import { testimonials } from "@/content/home";
import { Container } from "@/components/ui/container";
import { Stagger, StaggerItem } from "@/components/motion/fade-in";
import { HomeHeading } from "./home-heading";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2);

/**
 * 8 · Testimonials — PLACEHOLDER sample quotes (owner decision), shown with a
 * visible "sample" note. Replace in src/content/home.ts before launch.
 */
export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="relative py-28 md:py-40">
      <Container>
        <HomeHeading
          id="testimonials-title"
          align="center"
          title={testimonials.title}
          muted={testimonials.muted}
          className="mx-auto"
        />

        <Stagger as="ul" each={0.1} className="mt-14 grid gap-4 md:mt-20 lg:grid-cols-3">
          {testimonials.items.map((item) => (
            <StaggerItem key={item.name} as="li" className="h-full">
              <figure className="glass flex h-full flex-col rounded-[1.75rem] p-7 md:p-8">
                <span aria-hidden="true" className="text-5xl leading-none font-medium text-brand-ink">
                  &ldquo;
                </span>
                <blockquote className="mt-2 flex-1 text-[1.1875rem] leading-snug font-medium tracking-[-0.015em] text-pretty text-fg md:text-xl">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-3.5 border-t border-line pt-6">
                  <span
                    aria-hidden="true"
                    className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-page text-sm font-semibold text-fg-2"
                  >
                    {initials(item.name)}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-medium text-fg">{item.name}</span>
                    <span className="block truncate text-sm text-fg-muted">
                      {item.role} · {item.org}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>

        <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-fg-muted">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-status-idle" />
          {testimonials.note}
        </p>
      </Container>
    </section>
  );
}
