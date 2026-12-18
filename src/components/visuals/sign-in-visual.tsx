import { AvantiLogo } from "@/components/icons/avanti-logo";
import { Chip, VisualCard, VisualRoot } from "./parts";

const apps = ["AI ELD", "Google", "Slack", "+7 more"] as const;

/** One sign-in with a verification code, in front of every app. */
export function SignInVisual() {
  return (
    <VisualRoot className="flex w-[19em] flex-col items-center">
      <VisualCard className="flex w-[17em] flex-col items-center text-center">
        <AvantiLogo className="size-[2.2em]" />
        <p className="mt-[0.7em] text-[1.05em] font-semibold tracking-[-0.02em]">
          Sign in to Avanti Hub
        </p>
        <p className="mt-[0.15em] text-[0.8em] text-ink-2">Enter the code from your phone</p>

        <div className="mt-[0.9em] grid w-full grid-cols-6 gap-[0.35em]">
          {["4", "8", "2", "9", "1", "6"].map((digit, index) => (
            <span
              key={index}
              className="grid h-[2.1em] place-items-center rounded-[0.5em] border border-line font-medium tabular-nums"
            >
              {digit}
            </span>
          ))}
        </div>

        <span className="mt-[0.9em] w-full rounded-full bg-button py-[0.5em] text-[0.95em] font-medium text-on-accent">
          Continue
        </span>
      </VisualCard>

      <div className="mt-[1em] flex flex-wrap justify-center gap-[0.4em]">
        {apps.map((app) => (
          <Chip key={app} className="bg-tile">
            {app}
          </Chip>
        ))}
      </div>
    </VisualRoot>
  );
}
