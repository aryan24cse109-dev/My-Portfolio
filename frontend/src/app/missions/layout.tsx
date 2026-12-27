import type { ReactNode } from "react";
import { ResponsivePageContainer } from "@/components/ui/mission-control";
import { MissionArchive } from "@/features/mission-archives/mission-archive";

export default function MissionsLayout({ children }: { children: ReactNode }) {
  return <ResponsivePageContainer department="missions">
    {children}
    <MissionArchive />
  </ResponsivePageContainer>;
}
