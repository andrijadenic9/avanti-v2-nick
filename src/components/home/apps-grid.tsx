import Image from "next/image";
import { apps } from "@/content/home";
import { Container } from "@/components/ui/container";
import { Stagger, StaggerItem } from "@/components/motion/fade-in";
import { GlyphIcon } from "./art/primitives";
import { HomeHeading } from "./home-heading";

/**
 * 6 · Bring the apps you already use — an app-launcher grid. Google Workspace
 * is featured (people sync in automatically); the owner-supplied logos sit on
 * near-white chips so they stay legible in every theme, muted until hovered.
 * Logos are examples only (see the trademark disclaimer) — never "partners".
 */
export function AppsGrid() {
  return (
    <section aria-labelledby="apps-title" className="relative py-28 md:py-40">
      <Container>
        <HomeHeading
          id="apps-title"
          layout="split"
          title={apps.title}
          muted={apps.muted}
          description={apps.description}
          titleClassName="max-w-[17ch]"
        />

        <Stagger
          as="ul"
          each={0.025}
          className="mt-14 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-3 lg:grid-cols-6"
        >
          {/* Featured: Google Workspace */}
          <StaggerItem
            as="li"
            className="glass relative col-span-2 flex flex-col justify-between gap-10 overflow-hidden rounded-[1.75rem] p-6 md:row-span-2 md:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-1/3 -right-1/4 size-[28rem] rounded-full bg-[radial-gradient(closest-side,var(--color-brand-tint),transparent)]"
            />
            <div className="relative flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-b from-btn-from to-btn-to text-on-brand shadow-brand">
                <GlyphIcon name="sync" size={22} />
              </span>
              <span className="rounded-full border border-line px-2.5 py-1 text-xs font-medium text-fg-2">
                Automatic sync
              </span>
            </div>
            <div className="relative">
              <h3 className="text-2xl font-medium tracking-[-0.025em] text-fg md:text-[1.75rem]">
                {apps.featured.title}
              </h3>
              <p className="mt-2.5 max-w-sm leading-relaxed text-pretty text-fg-2">{apps.featured.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Supported sign-in standards">
                {apps.featured.protocols.map((protocol) => (
                  <li
                    key={protocol}
                    className="rounded-full border border-line bg-glass-subtle px-3 py-1.5 text-xs font-medium text-fg"
                  >
                    {protocol}
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>

          {apps.logos.map((logo) => (
            <StaggerItem key={logo.name} as="li" className="group glass rounded-[1.375rem]">
              <div className="flex aspect-[5/4] flex-col items-center justify-center gap-3 p-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5">
                <span className="grid size-14 place-items-center rounded-2xl bg-logo-tile shadow-glass ring-1 ring-line">
                  <Image
                    src={logo.src}
                    alt=""
                    width={32}
                    height={32}
                    className="size-8 object-contain opacity-75 grayscale transition-[filter,opacity] duration-500 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                </span>
                <span className="text-center text-sm font-medium text-fg-2 transition-colors group-hover:text-fg">
                  {logo.name}
                </span>
              </div>
            </StaggerItem>
          ))}

          {/* Your own apps */}
          <StaggerItem
            as="li"
            className="flex flex-col justify-center gap-4 rounded-[1.375rem] border border-dashed border-line-strong p-5 md:col-span-3 md:flex-row md:items-center md:gap-5 md:p-7"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-line bg-page text-fg-2">
              <GlyphIcon name="spark" size={22} />
            </span>
            <div>
              <h3 className="text-lg font-medium tracking-[-0.015em] text-fg">{apps.own.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-pretty text-fg-2">{apps.own.text}</p>
            </div>
          </StaggerItem>
        </Stagger>

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-fg-muted">{apps.disclaimer}</p>
      </Container>
    </section>
  );
}
