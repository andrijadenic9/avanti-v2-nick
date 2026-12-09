"use client";

/* ==========================================================================
   The 6 connected pillars — bespoke animated icons on a 24px grid.
   Each draws on with staggered strokes; the brand-colored element marks the
   "living" part of the concept (the moved employee, the 2FA keyhole, the
   connected app, the active shift, the live pulse, the top-performing bar).
   ========================================================================== */

import { motion } from "motion/react";
import { IconBase, type IconProps } from "../icon-base";
import { draw, flip, pop, spin } from "../icon-variants";

/** People & Organization — a living org tree. */
export function PeopleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.circle cx={12} cy={4.75} r={2.25} variants={pop(m)} />
          <motion.path
            d="M12 7v3.5M12 10.5H8a2 2 0 0 0-2 2V15M12 10.5h4a2 2 0 0 1 2 2V15M12 10.5V15"
            variants={draw(m, { delay: 0.1, duration: 0.9 })}
          />
          <motion.circle cx={6} cy={17.5} r={2.25} variants={pop(m, { delay: 0.35 })} />
          <motion.circle
            cx={12}
            cy={17.5}
            r={2.25}
            className="fill-brand stroke-brand"
            variants={pop(m, { delay: 0.45 })}
          />
          <motion.circle cx={18} cy={17.5} r={2.25} variants={pop(m, { delay: 0.55 })} />
        </>
      )}
    </IconBase>
  );
}

/** Access — SSO shield with a 2FA keyhole. */
export function AccessIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.path
            d="M12 2.75l7.25 2.75v5.75c0 4.35-3.05 8.1-7.25 10-4.2-1.9-7.25-5.65-7.25-10V5.5z"
            variants={draw(m, { duration: 1 })}
          />
          <motion.circle
            cx={12}
            cy={10.5}
            r={1.75}
            className="stroke-brand"
            variants={pop(m, { delay: 0.45 })}
          />
          <motion.path
            d="M12 12.25V15"
            className="stroke-brand"
            variants={draw(m, { delay: 0.6, duration: 0.4 })}
          />
        </>
      )}
    </IconBase>
  );
}

/** Applications & Adoption — an app grid where one tile is connected. */
export function AppsIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.rect x={3.75} y={3.75} width={6.75} height={6.75} rx={1.75} variants={draw(m)} />
          <motion.rect
            x={3.75}
            y={13.5}
            width={6.75}
            height={6.75}
            rx={1.75}
            variants={draw(m, { delay: 0.12 })}
          />
          <motion.rect
            x={13.5}
            y={13.5}
            width={6.75}
            height={6.75}
            rx={1.75}
            variants={draw(m, { delay: 0.24 })}
          />
          <motion.rect
            x={13.5}
            y={3.75}
            width={6.75}
            height={6.75}
            rx={1.75}
            className="fill-brand-tint stroke-brand"
            variants={flip(m, { delay: 0.4 })}
          />
        </>
      )}
    </IconBase>
  );
}

/** Workforce — a shift clock with the active shift arc. */
export function WorkforceIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.circle cx={12} cy={12} r={8.25} variants={draw(m, { duration: 1 })} />
          <motion.path
            d="M12 3.75a8.25 8.25 0 0 1 7.145 12.375"
            className="stroke-brand"
            strokeWidth={2.25}
            variants={draw(m, { delay: 0.35, duration: 0.9 })}
          />
          <motion.g variants={spin(m, { delay: 0.2 })}>
            {/* Invisible bounds keep the rotation centered on the clock face. */}
            <circle cx={12} cy={12} r={8.25} stroke="none" />
            <path d="M12 7.5V12l3 1.75" />
          </motion.g>
        </>
      )}
    </IconBase>
  );
}

/** Automatic Activity — a live pulse line. */
export function ActivityIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.path
            d="M2.25 12H6l2.25-5.5 3.5 11 2.75-8 1.5 2.5h5.25"
            variants={draw(m, { duration: 1.1 })}
          />
          <motion.circle
            cx={21.25}
            cy={12}
            r={1.6}
            className="fill-brand stroke-none"
            variants={pop(m, { delay: 0.9 })}
          />
        </>
      )}
    </IconBase>
  );
}

/** Reports & Performance — rising bars on a baseline. */
export function ReportsIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.path d="M3.75 20.25h16.5" variants={draw(m, { duration: 0.6 })} />
          <motion.path
            d="M7.5 17.25V13.5"
            strokeWidth={2.5}
            variants={draw(m, { delay: 0.2, duration: 0.6 })}
          />
          <motion.path
            d="M12 17.25V9.5"
            strokeWidth={2.5}
            variants={draw(m, { delay: 0.3, duration: 0.7 })}
          />
          <motion.path
            d="M16.5 17.25V5.75"
            strokeWidth={2.5}
            className="stroke-brand"
            variants={draw(m, { delay: 0.4, duration: 0.8 })}
          />
        </>
      )}
    </IconBase>
  );
}

export const pillarIcons = {
  people: PeopleIcon,
  access: AccessIcon,
  apps: AppsIcon,
  workforce: WorkforceIcon,
  activity: ActivityIcon,
  reports: ReportsIcon,
} as const;

export type PillarIconName = keyof typeof pillarIcons;
