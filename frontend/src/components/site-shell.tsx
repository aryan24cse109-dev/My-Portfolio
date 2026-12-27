import type { ReactNode } from "react";
import { MotionPreferences } from "@/components/motion";

export function MissionControlShell({ children }: { children: ReactNode }) {
  return <MotionPreferences>
    <a className="skip-link" href="#main">Skip to content</a>
    <main id="main" tabIndex={-1}>{children}</main>
  </MotionPreferences>;
}
