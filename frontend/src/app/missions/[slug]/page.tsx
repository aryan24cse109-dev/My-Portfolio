import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { missions } from "@/data/missions";
import { pageMetadata } from "@/lib/page-metadata";
import { missionPath } from "@/lib/routes";

type MissionPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return missions.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: MissionPageProps) {
  const { slug } = await params;
  const mission = missions.find((item) => item.slug === slug);
  if (!mission) return { title: "Mission not found" };
  return pageMetadata(missionPath(slug), mission.title, mission.summary, "/images/og/projects-og.png");
}

export default async function MissionPage({ params }: MissionPageProps) {
  const { slug } = await params;
  const mission = missions.find((item) => item.slug === slug);
  if (!mission) notFound();
  const structuredData = {
    "@context": "https://schema.org", "@type": "CreativeWork",
    name: mission.title + " case study", description: mission.summary, author: { "@type": "Person", name: site.name },
    url: new URL(missionPath(slug), site.url).href,
    ...(mission.repository ? { isBasedOn: mission.repository } : {}),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />;
}
