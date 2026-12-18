import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { cn } from "@/lib/cn";
import type { App } from "@/config/apps";

/* SERVER COMPONENT ONLY (it reads the file system). Never import it from a
   "use client" file. */

/**
 * True when the logo file is in /public. It runs at build time for the static
 * export and on every request in `pnpm dev`, so a dropped-in logo shows after
 * a refresh, and a missing one never causes a 404 or a flash.
 */
function hasLogoFile(src: string): boolean {
  return existsSync(join(/* turbopackIgnore: true */ process.cwd(), "public", src));
}

type AppIconProps = {
  app: App;
  /** Size of the plate, e.g. `size-8` (tiles) or `size-[1.7em]` (visuals). */
  className?: string;
};

/**
 * An app's logo on a small rounded plate, or its monogram on the same plate
 * until the logo file exists. The plate stays light in both themes, so every
 * mark reads (dark marks vanish on black). Decorative: the app's name is
 * always written next to it.
 */
export function AppIcon({ app, className }: AppIconProps) {
  const logo = hasLogoFile(app.logo);

  return (
    <span
      aria-hidden="true"
      className={cn(
        "@container inline-grid size-8 shrink-0 place-items-center rounded-[24%] bg-plate ring-1 ring-plate-line ring-inset",
        className,
      )}
    >
      {logo ? (
        <Image
          src={app.logo}
          alt=""
          width={64}
          height={64}
          className="size-[74%] rounded-[16%] object-contain"
        />
      ) : (
        <span className="text-[40cqw] leading-none font-semibold tracking-[-0.03em] text-plate-ink">
          {app.monogram}
        </span>
      )}
    </span>
  );
}
