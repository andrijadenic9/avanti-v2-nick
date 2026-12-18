import Link from "next/link";
import { cn } from "@/lib/cn";
import { AvantiLogo } from "./avanti-logo";

type LogoProps = {
  className?: string;
  onNavigate?: () => void;
};

/** Brand tile + live-text wordmark, linking home. */
export function Logo({ className, onNavigate }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Avanti Hub, home"
      onClick={onNavigate}
      className={cn(
        "inline-flex items-center gap-2 rounded-md transition-opacity duration-200 hover:opacity-80",
        className,
      )}
    >
      <AvantiLogo className="size-6.5" />
      <span className="text-[1.0625rem] leading-none font-semibold tracking-[-0.02em] text-ink">
        Avanti Hub
      </span>
    </Link>
  );
}
