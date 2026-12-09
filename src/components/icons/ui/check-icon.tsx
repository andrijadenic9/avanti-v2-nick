"use client";

import { motion } from "motion/react";
import { IconBase, type IconProps } from "../icon-base";
import { draw } from "../icon-variants";

/** Check mark that draws itself (great with `trigger="inView"`). */
export function CheckIcon({ strokeWidth = 2, ...props }: IconProps) {
  return (
    <IconBase strokeWidth={strokeWidth} {...props}>
      {(m) => <motion.path d="M5 12.5l4.5 4.5L19 7.5" variants={draw(m, { duration: 0.6 })} />}
    </IconBase>
  );
}
