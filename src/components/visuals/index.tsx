import type { ReactNode } from "react";
import { AccessVisual } from "./access-visual";
import { DeactivateVisual } from "./deactivate-visual";
import { SignInVisual } from "./sign-in-visual";
import { TeamVisual } from "./team-visual";

export type VisualKey = "sign-in" | "deactivate" | "access" | "audit" | "team";

/** The minimal visual shown in a slot until its screenshot is set. */
export function visualFor(key: VisualKey): ReactNode {
  switch (key) {
    case "sign-in":
      return <SignInVisual />;
    case "deactivate":
      return <DeactivateVisual />;
    case "access":
      return <AccessVisual />;
    case "audit":
      return <AccessVisual variant="audit" />;
    case "team":
      return <TeamVisual />;
  }
}
