import { ExperienceList } from "@/components/experience-list";
import { ResponsivePageContainer } from "@/components/ui/mission-control";
import { departmentMetadata } from "@/lib/page-metadata";

export const metadata = departmentMetadata("operations", "Technical training, project leadership, and hackathon experience from Aryan Agarwal.");

export default function OperationsPage() {
  return <ResponsivePageContainer department="operations">
    <ExperienceList />
  </ResponsivePageContainer>;
}
