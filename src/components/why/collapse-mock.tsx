"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
import { fragmentation } from "@/content/why";
import { cn } from "@/lib/cn";
import { AvantiLogo } from "@/components/icons/avanti-logo";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { initialLast, people, workEmail } from "@/components/mock/demo-data";
import { Avatar, Chip, MonoLabel } from "@/components/mock/mock-ui";

/* Design canvases. The stage is laid out at a fixed size and scaled to fit
   its container, so card positions stay exact at every viewport. */
type Spot = { x: number; y: number; r: number };
type Canvas = {
  w: number;
  h: number;
  card: { w: number; h: number };
  unified: { w: number; h: number };
  spots: readonly Spot[];
};

const WIDE: Canvas = {
  w: 1000,
  h: 560,
  card: { w: 236, h: 146 },
  unified: { w: 540, h: 380 },
  spots: [
    { x: -330, y: -150, r: -5 },
    { x: 330, y: -160, r: 4 },
    { x: -350, y: 140, r: 3 },
    { x: 340, y: 150, r: -4 },
    { x: 0, y: 10, r: 2 },
  ],
};

const TALL: Canvas = {
  w: 400,
  h: 640,
  card: { w: 184, h: 122 },
  unified: { w: 360, h: 470 },
  spots: [
    { x: -98, y: -230, r: -5 },
    { x: 98, y: -190, r: 4 },
    { x: -96, y: 170, r: 3 },
    { x: 98, y: 220, r: -4 },
    { x: 0, y: -10, r: 2 },
  ],
};

const TOOLS = fragmentation.oldModel.tools;
const ONES = fragmentation.newModel.items;

/**
 * Signature Animation #5 — five noisy, overlapping tool cards compress and
 * fuse into one calm Avanti Hub interface as `progress` goes 0 → 1.
 * Driven entirely by motion values (no re-renders while scrolling).
 */
export function CollapseMock({ progress }: { progress: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      setBox({ w: entry.contentRect.width, h: entry.contentRect.height });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const canvas = box && box.w < 640 ? TALL : WIDE;
  const scale = box ? Math.min(box.w / canvas.w, box.h / canvas.h) : 1;

  const noise = useTransform(progress, [0, 0.3], [1, 0]);
  const oldLabel = useTransform(progress, [0.25, 0.42], [1, 0]);
  const newLabel = useTransform(progress, [0.5, 0.62], [0, 1]);

  return (
    <div ref={ref} className="@container relative size-full overflow-hidden bg-elevated/50">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-70" aria-hidden="true" />
      {/* Stage labels */}
      <motion.div style={{ opacity: oldLabel }} className="absolute top-4 left-5 z-10 @md:top-5 @md:left-6">
        <MonoLabel className="text-status-absent">{fragmentation.oldModel.label}</MonoLabel>
      </motion.div>
      <motion.div style={{ opacity: newLabel }} className="absolute top-4 left-5 z-10 @md:top-5 @md:left-6">
        <MonoLabel className="text-brand">{fragmentation.newModel.label}</MonoLabel>
      </motion.div>
      {box ? (
        <div
          className="absolute top-1/2 left-1/2"
          style={{
            width: canvas.w,
            height: canvas.h,
            marginLeft: -canvas.w / 2,
            marginTop: -canvas.h / 2,
            scale: String(scale),
          }}
        >
          {/* Tangled sync lines between the silos */}
          <motion.svg
            aria-hidden="true"
            style={{ opacity: noise }}
            viewBox={`0 0 ${canvas.w} ${canvas.h}`}
            className="absolute inset-0 size-full overflow-visible"
            fill="none"
          >
            {canvas.spots.map((from, index) => {
              const to = canvas.spots[(index + 2) % canvas.spots.length] ?? from;
              const cx = canvas.w / 2;
              const cy = canvas.h / 2;
              return (
                <path
                  key={index}
                  d={`M${cx + from.x} ${cy + from.y} Q ${cx + (from.x + to.x) / 3} ${cy - (from.y + to.y) / 2}, ${cx + to.x} ${cy + to.y}`}
                  strokeDasharray="3 7"
                  strokeWidth={1.5}
                  className="stroke-status-absent/50"
                />
              );
            })}
          </motion.svg>

          {TOOLS.map((tool, index) => (
            <ToolCard
              key={tool.name}
              index={index}
              canvas={canvas}
              spot={canvas.spots[index] ?? { x: 0, y: 0, r: 0 }}
              progress={progress}
              name={tool.name}
              role={tool.role}
            />
          ))}

          <UnifiedCard canvas={canvas} progress={progress} />
        </div>
      ) : null}
    </div>
  );
}

function ToolCard({
  index,
  canvas,
  spot,
  progress,
  name,
  role,
}: {
  index: number;
  canvas: Canvas;
  spot: Spot;
  progress: MotionValue<number>;
  name: string;
  role: string;
}) {
  // Each card starts collapsing slightly after the previous one.
  const start = index * 0.04;
  const end = 0.48 + index * 0.02;
  const x = useTransform(() => spot.x * (1 - clamp01((progress.get() - start) / (end - start))));
  const y = useTransform(() => spot.y * (1 - clamp01((progress.get() - start) / (end - start))));
  const rotate = useTransform(progress, [start, end], [spot.r, 0]);
  const scale = useTransform(progress, [start, end], [1, 0.62]);
  const opacity = useTransform(progress, [0, end - 0.08, end + 0.04], [1, 1, 0]);

  return (
    <motion.div
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
        width: canvas.card.w,
        height: canvas.card.h,
        left: canvas.w / 2 - canvas.card.w / 2,
        top: canvas.h / 2 - canvas.card.h / 2,
      }}
      className="absolute flex flex-col gap-2 rounded-2xl border border-line bg-elevated p-3 shadow-elevated"
    >
      <span className="flex items-center justify-between gap-2">
        <span className="truncate font-mono text-[0.625rem] tracking-wide text-fg-muted uppercase">
          {name}
        </span>
        <Chip tone="absent">
          <span className="size-1.5 rounded-full bg-status-absent" />
          Not synced
        </Chip>
      </span>
      <span className="flex items-center gap-2">
        <Avatar initials={people.marcus.initials} size="xs" tone={index} />
        <span className="min-w-0">
          <span className="block truncate text-[0.6875rem] font-semibold">
            {index === 2
              ? initialLast(people.marcus)
              : index === 3
                ? `${workEmail(people.marcus).split("@")[0] ?? ""} (copy)`
                : people.marcus.name}
          </span>
          <span className="block truncate text-[0.5625rem] text-fg-muted">{role}</span>
        </span>
      </span>
      <span className="mt-auto flex flex-col gap-1" aria-hidden="true">
        <span className="h-1.5 w-11/12 rounded-full bg-fg/8" />
        <span className="h-1.5 w-2/3 rounded-full bg-fg/8" />
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1/3 rounded-full bg-fg/8" />
          <span className="font-mono text-[0.5rem] text-status-absent">≠ {index === 4 ? "outdated" : "mismatch"}</span>
        </span>
      </span>
    </motion.div>
  );
}

function UnifiedCard({ canvas, progress }: { canvas: Canvas; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.46, 0.6], [0, 1]);
  const scale = useTransform(progress, [0.46, 0.66], [0.82, 1]);
  const glow = useTransform(progress, [0.6, 0.8], [0, 1]);

  return (
    <motion.div
      style={{
        opacity,
        scale,
        width: canvas.unified.w,
        height: canvas.unified.h,
        left: canvas.w / 2 - canvas.unified.w / 2,
        top: canvas.h / 2 - canvas.unified.h / 2,
      }}
      className="absolute flex flex-col rounded-[1.75rem] glass p-5"
    >
      <motion.span
        aria-hidden="true"
        style={{ opacity: glow }}
        className="pointer-events-none absolute -inset-px rounded-[1.75rem] border border-line-accent shadow-glow"
      />
      <span className="flex items-center gap-3">
        <AvantiLogo className="size-11" />
        <span className="min-w-0 flex-1">
          <span className="block text-[0.9375rem] font-semibold tracking-[-0.01em]">Avanti Hub</span>
          <span className="block text-[0.6875rem] text-fg-muted">
            {people.marcus.name} · Dispatcher · Logistics
          </span>
        </span>
        <Chip tone="online">
          <CheckGlyph size={9} /> In sync
        </Chip>
      </span>
      <ul className="mt-4 flex flex-1 flex-col justify-between">
        {ONES.map((item, index) => (
          <OneRow key={item} index={index} progress={progress}>
            {item}
          </OneRow>
        ))}
      </ul>
    </motion.div>
  );
}

function OneRow({
  index,
  progress,
  children,
}: {
  index: number;
  progress: MotionValue<number>;
  children: ReactNode;
}) {
  const at = 0.62 + index * 0.06;
  const opacity = useTransform(progress, [at, at + 0.06], [0.35, 1]);
  const x = useTransform(progress, [at, at + 0.06], [-10, 0]);
  const fill = useTransform(progress, [at, at + 0.06], [0, 1]);

  return (
    <motion.li
      style={{ opacity, x }}
      className={cn("flex items-center gap-3 border-t border-line py-2 first:border-t-0")}
    >
      <span className="relative grid size-6 shrink-0 place-items-center overflow-hidden rounded-full bg-fg/8">
        <motion.span style={{ opacity: fill }} className="absolute inset-0 rounded-full bg-brand" />
        <CheckGlyph size={12} className="relative text-on-brand" />
      </span>
      <span className="text-[0.875rem] font-medium">{children}</span>
    </motion.li>
  );
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}
