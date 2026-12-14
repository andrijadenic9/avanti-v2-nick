"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/motion";
import { ssoHub } from "@/content/home";
import { MediaSlot } from "@/components/media/media-slot";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon, ChevronDownIcon } from "@/components/icons/ui/glyphs";
import { HUB_H, HUB_W, HubDiagram } from "./art/hub-diagram";
import { GlyphIcon, type GlyphName } from "./art/primitives";
import { HomeHeading } from "./home-heading";

type UspKey = (typeof ssoHub.usps)[number]["key"];

const uspGlyph: Record<UspKey, GlyphName> = {
  visibility: "clock",
  orgmap: "board",
  roles: "person",
  security: "shield",
  workspace: "sync",
};

/**
 * 3 · One platform — the five things Avanti Hub does, as a single-open list.
 * The open row drives the hub diagram: its tools light up and pulse into
 * the core, and the caption under the diagram names what you'd see.
 */
export function SsoHub() {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const usp = ssoHub.usps[active] ?? ssoHub.usps[0];

  return (
    <section aria-labelledby="sso-title" className="relative bg-band py-28 md:py-40">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-12">
        <HomeHeading
          id="sso-title"
          title={ssoHub.title}
          muted={ssoHub.muted}
          description={ssoHub.description}
          className="lg:col-span-5 lg:row-start-1"
          titleClassName="max-w-[15ch]"
        />

        {/* Diagram — on top of the list on mobile, sticky on the right on desktop */}
        <div className="lg:sticky lg:top-28 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-start lg:pt-6">
          {/* Code-built diagram. To use a designer render instead, save it to
              /images/slots/home-sso-hub.png and set `src` in src/config/media-slots.ts. */}
          <MediaSlot
            id="home-sso-hub"
            frame="bare"
            aspectRatio={`${HUB_W}/${HUB_H}`}
            alt="Diagram: ELD, dispatch, load boards, Google Workspace, accounting, messaging, documents and email connect to one Avanti Hub sign-in."
            fallbackComponent={<HubDiagram highlight={usp.highlight} shield={usp.key === "security"} />}
            className="mx-auto max-w-[40rem]"
          />
          <div className="mt-10 flex justify-center max-sm:mt-6" aria-live="polite">
            <p className="inline-flex h-10 items-center gap-2.5 overflow-hidden rounded-full glass px-4 text-sm font-medium text-fg">
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-brand" />
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={usp.key}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.45, ease: ease.outExpo }}
                  className="whitespace-nowrap"
                >
                  {usp.caption}
                </motion.span>
              </AnimatePresence>
            </p>
          </div>
        </div>

        <ul className="flex flex-col gap-2 lg:col-span-5 lg:row-start-2">
          {ssoHub.usps.map((item, index) => {
            const open = index === active;
            const buttonId = `${baseId}-usp-${item.key}`;
            const panelId = `${baseId}-panel-${item.key}`;
            return (
              <li
                key={item.key}
                className={cn(
                  "rounded-[1.375rem] border transition-[background-color,border-color,box-shadow] duration-500",
                  open ? "glass" : "border-transparent hover:bg-glass-subtle",
                )}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setActive(index)}
                    className="flex w-full items-center gap-4 rounded-[1.375rem] px-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus md:px-5"
                  >
                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-xl border transition-colors duration-500",
                        open
                          ? "border-transparent bg-linear-to-b from-btn-from to-btn-to text-on-brand shadow-brand"
                          : "border-line bg-page text-fg-2",
                      )}
                    >
                      <GlyphIcon name={uspGlyph[item.key]} size={20} />
                    </span>
                    <span
                      className={cn(
                        "flex-1 text-[1.0625rem] font-medium tracking-[-0.015em] transition-colors md:text-lg",
                        open ? "text-fg" : "text-fg-2",
                      )}
                    >
                      {item.title}
                    </span>
                    <ChevronDownIcon
                      size={18}
                      aria-hidden="true"
                      className={cn(
                        "shrink-0 text-fg-muted transition-transform duration-500 ease-out-expo",
                        open && "rotate-180",
                      )}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!open}
                  className="grid transition-[grid-template-rows] duration-500 ease-out-expo"
                  style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <div className="pr-5 pb-5 pl-[4.5rem] md:pl-[4.75rem]">
                      <p className="leading-relaxed text-pretty text-fg-2">{item.text}</p>
                      <Link
                        href={item.link.href}
                        className="group mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand-ink"
                      >
                        {item.link.label}
                        <ArrowRightIcon
                          size={14}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
