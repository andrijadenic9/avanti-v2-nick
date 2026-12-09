import { complexity } from "@/content/home";
import {
  ClickIcon,
  CoinsIcon,
  UnlinkIcon,
  UserAlertIcon,
} from "@/components/icons/concepts/concept-icons";
import { MediaSlot } from "@/components/media/media-slot";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/fade-in";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SingleRecordMock } from "./single-record-mock";

const ICONS = [ClickIcon, CoinsIcon, UserAlertIcon, UnlinkIcon] as const;

/** Section 3 — Complexity Is Expensive. */
export function Complexity() {
  return (
    <Section id="cost" aria-labelledby="cost-title">
      <Container>
        <SectionHeading
          id="cost-title"
          eyebrow={complexity.eyebrow}
          title={complexity.title}
          align="center"
          className="mx-auto"
        />

        <Stagger as="ul" className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {complexity.statements.map((statement, index) => {
            const Icon = ICONS[index] ?? ClickIcon;
            return (
              <StaggerItem as="li" key={statement.lead}>
                <SpotlightCard className="flex h-full min-h-60 flex-col p-6">
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-brand-tint text-brand">
                      <Icon trigger="parent" size={26} />
                    </span>
                    <span className="font-mono text-xs text-fg-muted">0{index + 1}</span>
                  </div>
                  <p className="mt-auto pt-10 text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance text-fg">
                    {statement.lead}{" "}
                    <span className="font-display font-normal text-brand italic">
                      {statement.rest}
                    </span>
                  </p>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </Stagger>

        <div className="mt-20 grid items-center gap-12 lg:mt-28 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <p className="text-display-md font-semibold text-balance text-fg">
              {complexity.support.lead}
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-fg-2">
              {complexity.support.rest}
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            {/* Screenshot slot: add /public/images/slots/home-single-record.png, then set its `src` in src/config/media-slots.ts */}
            <MediaSlot
              id="home-single-record"
              aspectRatio={{ base: "4/5", sm: "5/4" }}
              alt="Five out-of-sync copies of one employee — across an HR system, shift planner, access list, spreadsheet and email — merging into one Avanti Hub record."
              fallbackComponent={<SingleRecordMock />}
            />
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
