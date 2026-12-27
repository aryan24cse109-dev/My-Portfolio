import { HomeIntro } from "@/components/home-intro";
import { ResponsivePageContainer } from "@/components/ui/mission-control";
import { EarthBoundary } from "@/features/command-centre/earth-boundary";
import { GitHubTelemetry } from "@/features/command-centre/github-telemetry";
import { departmentMetadata } from "@/lib/page-metadata";

export const metadata = departmentMetadata("command", "Aryan Agarwal’s engineering portfolio with a holographic Earth and live GitHub contribution activity.");

export default function CommandPage() {
  return <ResponsivePageContainer department="command">
    <EarthBoundary operator={<HomeIntro />} intelligence={<GitHubTelemetry />} />
  </ResponsivePageContainer>;
}
