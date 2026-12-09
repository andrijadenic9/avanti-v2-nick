"use client";

import { Fragment, useCallback, useMemo } from "react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";

type RevealTag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

type RevealTextProps = {
  /** Wrap words in `*asterisks*` to render them as editorial serif accents. */
  text: string;
  as?: RevealTag;
  /** `mount` plays from first paint (hero headlines); `inView` waits for scroll. */
  trigger?: "mount" | "inView";
  /** Delay before the first word, in ms. */
  delay?: number;
  /** Delay between words, in ms. */
  stagger?: number;
  id?: string;
  className?: string;
  accentClassName?: string;
};

type Token = { word: string; accent: boolean };

function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  let inAccent = false;
  for (const raw of text.trim().split(/\s+/)) {
    let word = raw;
    let accent = inAccent;
    if (word.startsWith("*")) {
      word = word.slice(1);
      accent = true;
      inAccent = true;
    }
    if (word.endsWith("*")) {
      word = word.slice(0, -1);
      inAccent = false;
    }
    tokens.push({ word, accent });
  }
  return tokens;
}

/**
 * Kinetic typography: each word rises out of its own mask in sequence.
 * The animation is pure CSS (it runs before hydration and never blocks the
 * headline from painting). For `inView`, a one-shot IntersectionObserver
 * flips `data-inview`. Screen readers get the plain sentence exactly once.
 * Honors prefers-reduced-motion (see globals.css).
 */
export function RevealText({
  text,
  as: Tag = "h2",
  trigger = "inView",
  delay = 0,
  stagger = 45,
  id,
  className,
  accentClassName = "font-display font-normal italic tracking-[-0.02em] text-brand",
}: RevealTextProps) {
  const tokens = useMemo(() => tokenize(text), [text]);
  const plain = tokens.map((token) => token.word).join(" ");

  const observe = useCallback(
    (node: HTMLElement | null) => {
      if (!node || trigger !== "inView") return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          node.setAttribute("data-inview", "");
          observer.disconnect();
        },
        { rootMargin: "0px 0px -10% 0px" },
      );
      observer.observe(node);
      return () => observer.disconnect();
    },
    [trigger],
  );

  return (
    <Tag
      ref={observe}
      id={id}
      data-reveal={trigger}
      className={className}
      style={cssVars({ "--reveal-delay": `${delay}ms`, "--reveal-stagger": `${stagger}ms` })}
    >
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {tokens.map((token, index) => (
          <Fragment key={`${token.word}-${index}`}>
            <span className="reveal-mask">
              <span
                className={cn("reveal-word", token.accent && accentClassName)}
                style={cssVars({ "--i": index })}
              >
                {token.word}
              </span>
            </span>
            {index < tokens.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
