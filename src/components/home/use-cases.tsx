import { useCases, type RoleKey } from "@/content/home";
import { Container } from "@/components/ui/container";
import { Stagger, StaggerItem } from "@/components/motion/fade-in";
import { ecosystemArt } from "./art/ecosystem-art";
import { GlyphIcon, type GlyphName } from "./art/primitives";
import { HomeHeading } from "./home-heading";
import { InView } from "./in-view";

const roleGlyph: Record<RoleKey, GlyphName> = {
  dispatch: "route",
  safety: "shield",
  owners: "truck",
  office: "doc",
};

/**
 * 7 · Use cases — one card per desk in a trucking office, then a quiet
 * "coming soon" teaser for the wider ecosystem (not links). On Home it is a
 * <StackingSheet/> (page.tsx), which owns its band surface.
 */
export function UseCases() {
  const { ecosystem } = useCases;
  return (
    <section aria-labelledby="use-cases-title" className="relative py-28 md:py-40">
      <Container>
        <HomeHeading
          id="use-cases-title"
          title={useCases.title}
          muted={useCases.muted}
          titleClassName="max-w-[18ch]"
        />

        <Stagger as="ul" each={0.06} className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 lg:grid-cols-4">
          {useCases.roles.map((role) => (
            <StaggerItem key={role.key} as="li" className="group glass flex flex-col rounded-[1.75rem] p-6 md:p-7">
              <span className="grid size-12 place-items-center rounded-2xl border border-line bg-page text-fg-2 transition-[background-color,color,border-color] duration-500 group-hover:border-transparent group-hover:bg-brand group-hover:text-on-brand">
                <GlyphIcon name={roleGlyph[role.key]} size={22} redraw />
              </span>
              <h3 className="mt-10 text-xl font-medium tracking-[-0.02em] text-fg">{role.title}</h3>
              <p className="mt-2.5 flex-1 leading-relaxed text-pretty text-fg-2">{role.text}</p>
              <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`${role.title} features`}>
                {role.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-line px-2.5 py-1 text-xs font-medium text-fg-2">
                    {tag}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Growing ecosystem teaser */}
        <div className="mt-24 flex flex-col gap-3 md:mt-32 md:flex-row md:items-end md:justify-between md:gap-10">
          <h3 className="text-headline-md font-medium text-fg">{ecosystem.title}</h3>
          <p className="max-w-sm leading-relaxed text-fg-2">{ecosystem.text}</p>
        </div>
        <Stagger as="ul" each={0.08} className="mt-10 grid gap-4 md:grid-cols-3">
          {ecosystem.items.map((item) => {
            const Art = ecosystemArt[item.key];
            return (
              <StaggerItem key={item.key} as="li" className="glass flex flex-col rounded-[1.75rem] p-2">
                <InView className="relative overflow-hidden rounded-[1.375rem] bg-page px-4 py-5">
                  <span className="absolute top-3.5 right-3.5 z-10 rounded-full border border-line bg-elevated px-2.5 py-1 text-[0.6875rem] font-medium text-fg-2 glass:bg-glass">
                    {ecosystem.badge}
                  </span>
                  <Art />
                </InView>
                <div className="px-5 pt-5 pb-6">
                  <h4 className="text-lg font-medium tracking-[-0.015em] text-fg">{item.title}</h4>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-pretty text-fg-2">{item.text}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
