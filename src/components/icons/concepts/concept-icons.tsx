"use client";

/* ==========================================================================
   Concept icons — bespoke animated glyphs for storytelling sections
   (fragments, costs, outcomes, pipeline nodes). Same 24px grid and motion
   vocabulary as the pillar icons; the brand-colored stroke is the "point".
   ========================================================================== */

import { motion, type Variants } from "motion/react";
import { ease } from "@/lib/motion";
import { IconBase, type IconMotion, type IconProps } from "../icon-base";
import { draw, iconTransition, pop, spin } from "../icon-variants";

/** HR record — an ID card with a profile. */
export function IdCardIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.rect x={3} y={5.25} width={18} height={13.5} rx={2.25} variants={draw(m)} />
          <motion.circle
            cx={8.75}
            cy={11}
            r={2}
            className="stroke-brand"
            variants={pop(m, { delay: 0.3 })}
          />
          <motion.path
            d="M6 15.5c.6-1.2 1.6-1.75 2.75-1.75s2.15.55 2.75 1.75"
            variants={draw(m, { delay: 0.4 })}
          />
          <motion.path
            d="M14.25 10h3.75M14.25 13.5h2.5"
            variants={draw(m, { delay: 0.5, duration: 0.5 })}
          />
        </>
      )}
    </IconBase>
  );
}

/** Leave — a calendar with the requested day highlighted. */
export function CalendarIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.rect x={3.75} y={5.25} width={16.5} height={15} rx={2.25} variants={draw(m)} />
          <motion.path
            d="M8.25 3v4.5M15.75 3v4.5M3.75 10.25h16.5"
            variants={draw(m, { delay: 0.2 })}
          />
          <motion.rect
            x={13.25}
            y={13.25}
            width={3.5}
            height={3.5}
            rx={0.75}
            className="fill-brand stroke-brand"
            variants={pop(m, { delay: 0.5 })}
          />
        </>
      )}
    </IconBase>
  );
}

/** Department — a building with a lit floor. */
export function BuildingIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.path
            d="M4.5 20.25V5.25a1.5 1.5 0 0 1 1.5-1.5h7.5a1.5 1.5 0 0 1 1.5 1.5v15"
            variants={draw(m)}
          />
          <motion.path
            d="M15 9.75h3a1.5 1.5 0 0 1 1.5 1.5v9M3 20.25h18"
            variants={draw(m, { delay: 0.2 })}
          />
          <motion.path
            d="M8 8h1.5M8 11.5h1.5"
            className="stroke-brand"
            strokeWidth={2}
            variants={draw(m, { delay: 0.45, duration: 0.4 })}
          />
          <motion.path d="M8 15h1.5" variants={draw(m, { delay: 0.55, duration: 0.4 })} />
        </>
      )}
    </IconBase>
  );
}

/** Direct manager — a person with a reporting line. */
export function ManagerIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.circle cx={12} cy={6.5} r={2.75} className="stroke-brand" variants={pop(m)} />
          <motion.path
            d="M7 14.25c.9-1.95 2.75-3 5-3s4.1 1.05 5 3"
            variants={draw(m, { delay: 0.2 })}
          />
          <motion.path
            d="M12 14.75v2.5M7.5 20.25h9"
            variants={draw(m, { delay: 0.4, duration: 0.5 })}
          />
        </>
      )}
    </IconBase>
  );
}

/** Role & permissions — a key. */
export function KeyIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.circle cx={8} cy={12} r={3.75} variants={draw(m)} />
          <motion.path
            d="M11.75 12h8.5M17.25 12v3M20.25 12v2"
            variants={draw(m, { delay: 0.25 })}
          />
          <motion.circle
            cx={8}
            cy={12}
            r={1}
            className="fill-brand stroke-none"
            variants={pop(m, { delay: 0.5 })}
          />
        </>
      )}
    </IconBase>
  );
}

/** Weekly performance — a gauge whose needle sweeps up. */
export function GaugeIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.path d="M4.5 16.5a7.5 7.5 0 1 1 15 0" variants={draw(m)} />
          <motion.path d="M4.5 16.5h1.5M18 16.5h1.5" variants={draw(m, { delay: 0.2 })} />
          <motion.g variants={needle(m)} style={{ originX: 0, originY: 1 }}>
            <path d="M12 16.5l3.5-4.5" className="stroke-brand" strokeWidth={2} />
          </motion.g>
          <motion.circle
            cx={12}
            cy={16.5}
            r={1.25}
            className="fill-current"
            variants={pop(m, { delay: 0.3 })}
          />
        </>
      )}
    </IconBase>
  );
}

function needle(m: IconMotion): Variants {
  return {
    hidden: { rotate: -100, opacity: 0 },
    rest: {
      rotate: 0,
      opacity: 1,
      transition: m.reduce ? { duration: 0 } : { duration: 1, ease: ease.outExpo, delay: 0.3 },
    },
    active: {
      rotate: [-100, 12, 0],
      opacity: 1,
      transition: iconTransition(m, { duration: 1, ease: ease.outExpo }),
    },
  };
}

/** Faster onboarding — a stopwatch with the setup window highlighted. */
export function StopwatchIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.circle cx={12} cy={13.5} r={7.5} variants={draw(m)} />
          <motion.path
            d="M10 2.75h4M12 2.75V6M18.25 6.75l1.25-1.25"
            variants={draw(m, { delay: 0.15 })}
          />
          <motion.path
            d="M12 6a7.5 7.5 0 0 1 6.5 3.75"
            className="stroke-brand"
            strokeWidth={2.25}
            variants={draw(m, { delay: 0.4 })}
          />
          <motion.g variants={spin(m, { delay: 0.2 })}>
            <circle cx={12} cy={13.5} r={7.5} stroke="none" />
            <path d="M12 13.5V9.5" />
          </motion.g>
        </>
      )}
    </IconBase>
  );
}

/** Reduced workload — stacked layers collapsing into one. */
export function LayersIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.path
            d="M12 3.75 20.25 8 12 12.25 3.75 8z"
            className="fill-brand-tint stroke-brand"
            variants={pop(m, { delay: 0.35 })}
          />
          <motion.path d="m3.75 12 8.25 4.25L20.25 12" variants={draw(m, { delay: 0.15 })} />
          <motion.path d="m3.75 16 8.25 4.25L20.25 16" variants={draw(m)} />
        </>
      )}
    </IconBase>
  );
}

/** Compliance readiness — a document with a drawn check. */
export function AuditIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.path
            d="M6.75 3.75h7.5l4.5 4.5v10.5a1.5 1.5 0 0 1-1.5 1.5H6.75a1.5 1.5 0 0 1-1.5-1.5v-13.5a1.5 1.5 0 0 1 1.5-1.5z"
            variants={draw(m)}
          />
          <motion.path d="M14.25 3.75v4.5h4.5" variants={draw(m, { delay: 0.2, duration: 0.5 })} />
          <motion.path
            d="m9 14 2 2 4-4.25"
            className="stroke-brand"
            strokeWidth={2}
            variants={draw(m, { delay: 0.45, duration: 0.5 })}
          />
        </>
      )}
    </IconBase>
  );
}

/** No manual timers — a timer with a slash. */
export function TimerOffIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.circle cx={12} cy={13.5} r={7.25} variants={draw(m)} />
          <motion.path d="M10 2.75h4M12 9.5v4" variants={draw(m, { delay: 0.15 })} />
          <motion.path
            d="M4.25 4.75 19.75 20.25"
            className="stroke-brand"
            strokeWidth={2}
            variants={draw(m, { delay: 0.45, duration: 0.5 })}
          />
        </>
      )}
    </IconBase>
  );
}

/** Every unnecessary click — a cursor with click ripples. */
export function ClickIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.path d="m9.5 9.5 10 4.25-4.25 1.5-1.5 4.25z" variants={draw(m)} />
          <motion.path
            d="M6.5 3.5 7.25 5.5M3.5 6.5l2 .75M3.75 10.75l1.75-1"
            className="stroke-brand"
            variants={draw(m, { delay: 0.35, duration: 0.45 })}
          />
        </>
      )}
    </IconBase>
  );
}

/** Every manual process — a stack of coins. */
export function CoinsIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.ellipse
            cx={12}
            cy={6.5}
            rx={6.75}
            ry={2.5}
            className="stroke-brand"
            variants={pop(m, { delay: 0.4 })}
          />
          <motion.path
            d="M5.25 6.5v5c0 1.4 3 2.5 6.75 2.5s6.75-1.1 6.75-2.5v-5"
            variants={draw(m, { delay: 0.2 })}
          />
          <motion.path
            d="M5.25 11.5v5c0 1.4 3 2.5 6.75 2.5s6.75-1.1 6.75-2.5v-5"
            variants={draw(m)}
          />
        </>
      )}
    </IconBase>
  );
}

/** Every forgotten account — a user with a warning. */
export function UserAlertIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.circle cx={9.5} cy={7.75} r={3.25} variants={draw(m)} />
          <motion.path
            d="M3.5 19.5c.55-3.2 3-5.25 6-5.25 1.05 0 2 .25 2.85.7"
            variants={draw(m, { delay: 0.2 })}
          />
          <motion.path
            d="m17.5 12.75 3.75 6.75h-7.5z"
            className="stroke-brand"
            variants={pop(m, { delay: 0.45 })}
          />
          <motion.path
            d="M17.5 15.5v1.25"
            className="stroke-brand"
            variants={draw(m, { delay: 0.6, duration: 0.3 })}
          />
        </>
      )}
    </IconBase>
  );
}

/** Every disconnected system — two nodes with a broken link. */
export function UnlinkIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.circle cx={5} cy={12} r={2.25} variants={pop(m)} />
          <motion.circle cx={19} cy={12} r={2.25} variants={pop(m, { delay: 0.1 })} />
          <motion.path
            d="M7.25 12h3M13.75 12h3"
            variants={draw(m, { delay: 0.25, duration: 0.5 })}
          />
          <motion.path
            d="m12.5 8-1 2.5M12.5 16l-1-2.5"
            className="stroke-brand"
            variants={draw(m, { delay: 0.5, duration: 0.4 })}
          />
        </>
      )}
    </IconBase>
  );
}

/** Unified / single source of truth — converging nodes into one hub. */
export function HubIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.path
            d="M4.5 5.5 9.5 10M19.5 5.5 14.5 10M4.5 18.5l5-4.5M19.5 18.5l-5-4.5"
            variants={draw(m)}
          />
          <motion.circle
            cx={12}
            cy={12}
            r={3}
            className="fill-brand stroke-brand"
            variants={pop(m, { delay: 0.35 })}
          />
          <motion.circle cx={4} cy={5} r={1.25} variants={pop(m, { delay: 0.1 })} />
          <motion.circle cx={20} cy={5} r={1.25} variants={pop(m, { delay: 0.15 })} />
          <motion.circle cx={4} cy={19} r={1.25} variants={pop(m, { delay: 0.2 })} />
          <motion.circle cx={20} cy={19} r={1.25} variants={pop(m, { delay: 0.25 })} />
        </>
      )}
    </IconBase>
  );
}

/** Logistics & fleet — a delivery truck with a lit cab. */
export function TruckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.path d="M3 6.75h10.5v9.5H3z" variants={draw(m)} />
          <motion.path
            d="M13.5 9.75h3.75l3 3.25v3.25h-6.75"
            className="stroke-brand"
            variants={draw(m, { delay: 0.25 })}
          />
          <motion.circle cx={7} cy={17.5} r={1.75} variants={pop(m, { delay: 0.4 })} />
          <motion.circle cx={16.75} cy={17.5} r={1.75} variants={pop(m, { delay: 0.5 })} />
        </>
      )}
    </IconBase>
  );
}

/** Manufacturing & construction — a factory with a rising stack. */
export function FactoryIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      {(m) => (
        <>
          <motion.path d="M3.75 20.25V11l5 3v-3l5 3v-3l5 3v6.25z" variants={draw(m)} />
          <motion.path d="M17.25 11.5V4.5h2.5V13" variants={draw(m, { delay: 0.2 })} />
          <motion.path
            d="M7.5 17.25h1.5M11.25 17.25h1.5M15 17.25h1.5"
            className="stroke-brand"
            strokeWidth={2}
            variants={draw(m, { delay: 0.45, duration: 0.4 })}
          />
        </>
      )}
    </IconBase>
  );
}
