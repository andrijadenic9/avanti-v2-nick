import type { ReactNode } from "react";
import { AuditVisual } from "./audit-visual";
import { DeactivateVisual } from "./deactivate-visual";
import { SignInVisual } from "./sign-in-visual";
import { TeamVisual } from "./team-visual";

/** One visual per /features section (#sso, #access, #team, #security). */
export type VisualKey = "sign-in" | "deactivate" | "audit" | "team";

/** The minimal visual shown in a slot until its screenshot is set. */
export function visualFor(key: VisualKey): ReactNode {
  switch (key) {
    case "sign-in":
      return <SignInVisual />;
    case "deactivate":
      return <DeactivateVisual />;
    case "audit":
      return <AuditVisual />;
    case "team":
      return <TeamVisual />;
  }
}
