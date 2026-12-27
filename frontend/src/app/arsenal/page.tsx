import { SkillsOrbit } from "@/components/skills-orbit";
import { ResponsivePageContainer } from "@/components/ui/mission-control";
import { departmentMetadata } from "@/lib/page-metadata";

export const metadata = departmentMetadata("arsenal", "Technologies Aryan Agarwal has used across full-stack, backend and software projects.");

export default function ArsenalPage() {
  return <ResponsivePageContainer department="arsenal">
    <SkillsOrbit />
  </ResponsivePageContainer>;
}
