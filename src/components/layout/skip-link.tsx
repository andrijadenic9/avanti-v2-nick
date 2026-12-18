"use client";

/** First focusable element: jumps keyboard users past the navigation. */
export function SkipLink() {
  return (
    <a
      href="#main"
      onClick={(event) => {
        const main = document.getElementById("main");
        if (!main) return;
        event.preventDefault();
        main.focus({ preventScroll: true });
        main.scrollIntoView({ block: "start" });
      }}
      className="sr-only fixed top-2 left-3 z-[100] rounded-full bg-button px-4 py-2 text-sm font-medium text-on-accent focus:not-sr-only"
    >
      Skip to content
    </a>
  );
}
