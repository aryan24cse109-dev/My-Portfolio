import { AboutExperience } from "@/components/about-experience";
import { ResponsivePageContainer } from "@/components/ui/mission-control";
import { departmentMetadata } from "@/lib/page-metadata";

export const metadata = departmentMetadata("dossier", "Meet Aryan Agarwal, a Computer Science and Engineering student focused on full-stack development and backend engineering.");

export default function DossierPage() {
  return <ResponsivePageContainer department="dossier">
    <AboutExperience />
  </ResponsivePageContainer>;
}
