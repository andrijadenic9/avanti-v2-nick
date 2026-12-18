import { Fragment } from "react";
import { legalLinks } from "@/config/site";
import {
  legalContact,
  type LegalBlock,
  type LegalDocument,
  type LegalListItem,
  type LegalText,
} from "@/content/legal";
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/button";

type LegalHref = (typeof legalLinks)[number]["href"];

const inlineLink = "text-link underline-offset-4 decoration-1 hover:underline";

/**
 * Long-form legal page (/privacy, /terms): one calm 720px column. Title and
 * date, a plain contents list, then the sections. No sticky TOC, no motion.
 */
export function LegalDocumentView({
  document,
  href,
}: {
  document: LegalDocument;
  href: LegalHref;
}) {
  const other = legalLinks.find((link) => link.href !== href);

  return (
    <Container width="prose" className="pt-16 pb-24 md:pt-24 md:pb-32">
      <header>
        <h1 className="fade-up text-title text-balance">{document.title}</h1>
        <p className="fade-up mt-4 text-ink-2" style={{ animationDelay: "80ms" }}>
          {document.dateLabel}:{" "}
          <time dateTime={document.dateTime} className="text-ink">
            {document.date}
          </time>
        </p>
        {document.intro ? (
          <p className="fade-up mt-8 text-lead text-pretty" style={{ animationDelay: "160ms" }}>
            {document.intro}
          </p>
        ) : null}
      </header>

      <nav
        aria-labelledby="legal-contents"
        className="mt-12 rounded-card bg-surface px-6 py-6 sm:px-8"
      >
        <h2 id="legal-contents" className="text-[0.9375rem] font-semibold text-ink">
          Contents
        </h2>
        <ul className="mt-3 grid gap-x-8 gap-y-1.5 text-[0.9375rem] sm:grid-cols-2">
          {document.sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className={inlineLink}>
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <article className="mt-4">
        {document.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className="border-b border-line py-10 last:border-b-0"
          >
            <h2
              id={`${section.id}-title`}
              className="text-[1.375rem] leading-snug font-semibold tracking-[-0.02em] text-balance"
            >
              {section.title}
            </h2>
            <div className="mt-4 space-y-4 text-pretty">
              {section.blocks.map((block, index) => (
                <Block key={index} block={block} />
              ))}
              {section.contactCard ? <ContactCard /> : null}
            </div>
          </section>
        ))}
      </article>

      <p className="mt-6 text-ink-2">{document.closing}</p>

      {other ? (
        <p className="mt-10">
          <TextLink href={other.href}>{other.label}</TextLink>
        </p>
      ) : null}
    </Container>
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
    <ul className="list-disc space-y-2 pl-5 marker:text-ink-2">
      {block.items.map((item, index) => (
        <li key={index} className="pl-1">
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
        <strong className="font-semibold">{item.term}:</strong> {item.text}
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
        className={inlineLink}
      >
        {run.text}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    ),
  );
}

function ContactCard() {
  return (
    <dl className="mt-6 grid gap-4 rounded-card bg-surface px-6 py-5 sm:grid-cols-[6rem_1fr] sm:px-8">
      <dt className="text-ink-2">Email</dt>
      <dd>
        <a href={`mailto:${legalContact.email}`} className={inlineLink}>
          {legalContact.email}
        </a>
      </dd>
      <dt className="text-ink-2">Address</dt>
      <dd>
        <address className="not-italic">{legalContact.address}</address>
      </dd>
    </dl>
  );
}
