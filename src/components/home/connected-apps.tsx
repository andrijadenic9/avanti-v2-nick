import { apps, type App } from "@/config/apps";
import { connectedApps } from "@/content/home";
import { AppIcon } from "@/components/ui/app-icon";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionIntro } from "@/components/ui/section-intro";

/** How Avanti Hub works as the identity provider, and the apps it connects. */
export function ConnectedApps() {
  return (
    <section aria-labelledby="apps-title" className="bg-surface py-24 md:py-32">
      <Container>
        <SectionIntro
          id="apps-title"
          title={connectedApps.title}
          description={connectedApps.description}
        />

        <ul className="mt-14 grid gap-x-10 gap-y-10 md:mt-20 md:grid-cols-3">
          {connectedApps.points.map((point, index) => (
            <Reveal
              as="li"
              key={point.key}
              delay={index * 80}
              className="border-t border-line pt-6"
            >
              <h3 className="text-[1.1875rem] leading-snug font-semibold tracking-[-0.02em] text-balance">
                {point.title}
              </h3>
              <p className="mt-2.5 text-pretty text-ink-2">{point.text}</p>
            </Reveal>
          ))}
        </ul>

        <div className="mt-20 flex flex-col gap-14 md:mt-24">
          {connectedApps.groups.map((group) => (
            <Reveal key={group.key} className="text-center">
              <h3 className="text-[1.1875rem] font-semibold tracking-[-0.02em]">{group.title}</h3>
              {/* Phones: two equal columns. sm+: equal-width tiles, four per row at most. */}
              <ul className="mx-auto mt-6 flex flex-wrap justify-center gap-3 sm:max-w-[58.25rem]">
                {group.apps.map((id) => (
                  <li key={id} className="basis-[calc(50%-0.375rem)] sm:basis-[14rem]">
                    <AppTile app={apps[id]} />
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-16 max-w-narrow text-center text-ink-2">
          <p>{connectedApps.comingNext}</p>
          <p className="mt-1">{connectedApps.standards}</p>
          <p className="mt-6 text-[0.8125rem]">{connectedApps.trademark}</p>
        </Reveal>
      </Container>
    </section>
  );
}

/** Logo (or monogram) plate and the app's name, left-aligned. */
function AppTile({ app }: { app: App }) {
  return (
    <span className="flex h-16 items-center gap-3 rounded-2xl bg-canvas px-3.5 text-left sm:px-4">
      <AppIcon app={app} />
      <span className="min-w-0 text-base leading-tight font-medium tracking-[-0.015em]">
        {app.name}
      </span>
    </span>
  );
}
