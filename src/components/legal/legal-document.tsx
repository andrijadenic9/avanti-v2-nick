import { Fragment } from "react";
import { legalLinks } from "@/config/site";
import {
  legalContact,
  type LegalBlock,
  type LegalDocument,
  type LegalListItem,
  type LegalText,
} from "@/content/legal";
import { cssVars } from "@/lib/css";
import { RevealText } from "@/components/motion/reveal-text";
import { PageHeroBackdrop } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { LegalToc } from "./legal-toc";

type LegalHref = (typeof legalLinks)[number]["href"];

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Long-form legal page (/privacy, /terms): one document sheet with a header,
 * a sticky table of contents on desktop, and a single readable column of
 * numbered sections. Deliberately calm: no demos or charts, just typography
 * and the site's tokens. The sheet is a `glass` surface, so in Glass mode
 * the text sits on frosted paper instead of directly on the ambient backdrop,
 * and in Light/Dark it is a plain card.
 */
export function LegalDocumentView({
  document,
  href,
}: {
  document: LegalDocument;
  href: LegalHref;
}) {
  const other = legalLinks.find((link) => link.href !== href);
  const toc = document.sections.map((section, index) => ({
    id: section.id,
    label: section.title,
    number: pad(index + 1),
  }));

  return (
    <div className="relative isolate overflow-x-clip pt-28 pb-24 md:pt-36 md:pb-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[44rem]">
        <PageHeroBackdrop />
      </div>

      <Container>
        <div className="rounded-[2rem] glass">
          <header className="flex flex-col gap-8 border-b border-line px-6 pt-12 pb-10 sm:px-10 md:flex-row md:items-end md:justify-between md:pt-16 md:pb-12 lg:px-14">
            <div>
              <div className="anim-rise">
                <Eyebrow live>{document.eyebrow}</Eyebrow>
              </div>
              <RevealText
                as="h1"
                trigger="mount"
                text={document.title}
                delay={120}
                stagger={60}
                className="mt-6 text-display-lg font-semibold text-balance text-fg"
              />
            </div>
            <p
              className="anim-rise font-mono text-[0.6875rem] tracking-wide text-fg-muted uppercase md:pb-2"
              style={cssVars({ "--rise-delay": "380ms" })}
            >
              {document.dateLabel}
              <span aria-hidden="true" className="mx-2 text-line-strong">
                /
              </span>
              <time dateTime={document.dateTime} className="text-fg-2">
                {document.date}
              </time>
            </p>
          </header>

          <div
            className="anim-rise px-6 py-12 sm:px-10 md:py-16 lg:grid lg:grid-cols-12 lg:gap-x-10 lg:px-14"
            style={cssVars({ "--rise-delay": "460ms" })}
          >
            <aside className="hidden lg:col-span-3 lg:block">
              <LegalToc items={toc} />
            </aside>

            <article className="max-w-[44rem] lg:col-span-8 lg:col-start-5">
              {document.intro ? (
                <p className="mb-12 border-b border-line pb-12 text-lg leading-relaxed text-pretty text-fg md:text-xl">
                  {document.intro}
                </p>
              ) : null}

              {document.sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-title`}
                  className="scroll-mt-36 border-t border-line py-10 first-of-type:border-t-0 first-of-type:pt-0 md:py-12"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="w-6 shrink-0 font-mono text-xs text-brand-ink tabular-nums">
                      {pad(index + 1)}
                    </span>
                    <h2
                      id={`${section.id}-title`}
                      className="text-xl font-semibold tracking-[-0.015em] text-balance text-fg md:text-2xl"
                    >
                      {section.title}
                    </h2>
                  </div>
                  <div className="mt-5 space-y-4 text-[1.0625rem] leading-[1.75] text-pretty text-fg-2 sm:pl-10">
                    {section.blocks.map((block, blockIndex) => (
                      <Block key={blockIndex} block={block} />
                    ))}
                    {section.contactCard ? <ContactCard /> : null}
                  </div>
                </section>
              ))}

              <p className="mt-6 border-t border-line pt-12 font-display text-3xl tracking-[-0.01em] text-fg italic md:text-4xl">
                {document.closing}
              </p>

              {other ? (
                <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <p className="font-mono text-eyebrow text-fg-muted uppercase">Also read</p>
                  <ButtonLink href={other.href} variant="secondary" withArrow>
                    {other.label}
                  </ButtonLink>
                </div>
              ) : null}
            </article>
          </div>
        </div>
      </Container>
    </div>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (block.kind === "p") {
    return (
      <p>
        <RichText text={block.text} />
      </p>
    );
  }
  return (
    <ul className="space-y-2.5">
      {block.items.map((item, index) => (
        <li
          key={index}
          // 2px dash: a 1px line on fractional line boxes anti-aliases unevenly.
          className="relative pl-6 before:absolute before:top-[calc(0.875em-1px)] before:left-0.5 before:h-0.5 before:w-2.5 before:rounded-full before:bg-brand"
        >
          <ListItem item={item} />
        </li>
      ))}
    </ul>
  );
}

function ListItem({ item }: { item: LegalListItem }) {
  if (typeof item === "object" && "term" in item) {
    return (
      <>
        <strong className="font-semibold text-fg">{item.term}:</strong> {item.text}
      </>
    );
  }
  return <RichText text={item} />;
}

function RichText({ text }: { text: LegalText }) {
  if (typeof text === "string") return text;
  return text.map((run, index) =>
    typeof run === "string" ? (
      <Fragment key={index}>{run}</Fragment>
    ) : (
      <a
        key={index}
        href={run.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-brand-ink underline decoration-line-accent decoration-1 underline-offset-4 transition-[text-decoration-color] duration-300 hover:decoration-current"
      >
        {run.text}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    ),
  );
}

function ContactCard() {
  return (
    <dl className="mt-6 divide-y divide-line rounded-2xl border border-line bg-glass-subtle text-base">
      <div className="grid gap-1 px-5 py-4 sm:grid-cols-[6rem_1fr] sm:gap-4 sm:px-6">
        <dt className="font-mono text-eyebrow leading-6 text-fg-muted uppercase">Email</dt>
        <dd>
          <a
            href={`mailto:${legalContact.email}`}
            className="font-medium text-fg underline decoration-line-strong decoration-1 underline-offset-4 transition-colors duration-300 hover:text-brand-ink hover:decoration-current"
          >
            {legalContact.email}
          </a>
        </dd>
      </div>
      <div className="grid gap-1 px-5 py-4 sm:grid-cols-[6rem_1fr] sm:gap-4 sm:px-6">
        <dt className="font-mono text-eyebrow leading-6 text-fg-muted uppercase">Address</dt>
        <dd>
          <address className="text-fg not-italic">{legalContact.address}</address>
        </dd>
      </div>
    </dl>
  );
}
