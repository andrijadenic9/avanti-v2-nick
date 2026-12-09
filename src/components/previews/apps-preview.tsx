"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { ease, viewportOnce } from "@/lib/motion";
import { apps } from "@/components/mock/demo-data";
import { AppMonogram, Chip } from "@/components/mock/mock-ui";

const ROWS = [
  { app: apps.workspace, access: 170, active: 162 },
  { app: apps.fieldOps, access: 64, active: 58 },
  { app: apps.docs, access: 120, active: 97 },
  { app: apps.finance, access: 22, active: 9 },
] as const;

const MAX = 170;

/** Access vs. actual use: who has each app, and who really uses it. */
export function AppsPreview() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[0.6875rem] font-semibold">Adoption · last 30 days</span>
        <span className="flex items-center gap-3 text-[0.625rem] text-fg-muted">
          <span className="flex items-center gap-1">
            <span className="h-2 w-3 rounded-full border border-dashed border-data-plan" /> Access
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-3 rounded-full bg-brand" /> Active
          </span>
        </span>
      </div>

      <ul className="flex flex-1 flex-col justify-around gap-2">
        {ROWS.map((row, index) => {
          const rate = Math.round((row.active / row.access) * 100);
          const low = rate < 50;
          const isHovered = hovered === row.app.name;
          return (
            <li
              key={row.app.name}
              onPointerEnter={() => setHovered(row.app.name)}
              onPointerLeave={() => setHovered(null)}
              className={cn(
                "flex items-center gap-2.5 rounded-xl p-1.5 transition-colors duration-300",
                isHovered && "bg-fg/4",
              )}
            >
              <AppMonogram label={row.app.monogram} tone={low ? "neutral" : "brand"} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[0.6875rem] font-medium">{row.app.name}</span>
                  {low ? (
                    <Chip tone="idle">Low adoption</Chip>
                  ) : (
                    <span className="font-mono text-[0.625rem] text-fg-muted tabular-nums">
                      {isHovered ? `${row.active}/${row.access}` : `${rate}%`}
                    </span>
                  )}
                </div>
                {/* dashed = access granted · solid = active use ·
                    hatched = unused access on low-adoption apps */}
                <div className="relative mt-1.5 h-2">
                  <motion.span
                    className={cn(
                      "absolute inset-y-0 left-0 origin-left rounded-full border border-dashed border-data-plan",
                      low && "bg-hatch",
                    )}
                    style={{ width: `${(row.access / MAX) * 100}%` }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.9, ease: ease.outExpo, delay: index * 0.08 }}
                  />
                  <motion.span
                    className={cn(
                      "absolute inset-y-0 left-0 origin-left rounded-full",
                      low ? "bg-status-idle" : "bg-brand",
                    )}
                    style={{ width: `${(row.active / MAX) * 100}%` }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={viewportOnce}
                    transition={{ duration: 1.1, ease: ease.outExpo, delay: 0.25 + index * 0.08 }}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
