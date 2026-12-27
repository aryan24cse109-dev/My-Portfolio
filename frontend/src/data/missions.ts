import { projectRecords, type Project } from "./projects";

export const missionSlugs = ["jashnmate", "wealthra-ai", "deallens", "intelliland-ai", "open-source"] as const;
export type MissionSlug = (typeof missionSlugs)[number];

const jashnmate: Project = {
  slug: "jashnmate",
  title: "Jashn Mate",
  category: "Cloud and Festival Intelligence",
  summary: "Plan celebrations across invitations, events, gifts, reminders, and travel in one workspace.",
  cover: "/images/projects/jashnmate/dashboard.png",
  coverRatio: 1902 / 876,
  alt: "JashnMate celebration and event management dashboard",
  stack: ["Next.js", "React", "Node.js", "FastAPI", "Docker", "AWS Amplify", "Lambda", "API Gateway", "DynamoDB", "S3", "Cognito", "EventBridge Scheduler", "Groq", "Amazon Location Service"],
  role: ["Backend development", "System integration"],
  repository: "https://github.com/aryan24cse109-dev/Jashn-Mate",
  live: "https://jashn-mate.amplify.app",
  demo: "https://youtu.be/qI5YbgKOCJQ",
  overview: "Built by WinForDev for AWS Winter Hacks 2026. JashnMate brings festival and event planning together with gift tracking, reminders, and travel assistance.",
  problem: "Hosts and guests repeatedly copy invitation details between calendars, shopping lists, maps, and reminders. Generic chat tools can draft a plan, but getting it into persistent event records takes more work.",
  solution: "JashnMate gives families, hosts, and groups a celebration-specific workspace. It extracts editable invitations, groups plans and gifts by event, and saves changes after the user confirms them.",
  workflow: [
    "Sign in through Cognito and work from the Next.js application hosted on Amplify.",
    "Stage invitation media in S3. Step Functions and Lambda process the media and Groq turns extracted content into editable event drafts.",
    "Confirm the draft. The Next.js gateway routes requests through API Gateway to Lambda and DynamoDB.",
    "Use the AI assistant for event and gift planning. Confirm suggestions before saving them to the workspace.",
    "Use Amazon Location Service for travel and route estimates. EventBridge Scheduler and Lambda handle reminder workflows.",
  ],
  features: ["Text, voice, image and PDF invitation drafts", "Event and festival planning", "AI planning assistant, Secret Santa, and gift workflows", "Scheduled reminders", "Maps, directions and departure planning"],
  challenges: ["Connecting the serverless API with event and gift workflows", "Keeping AI proposals editable before confirmation", "Integrating scheduling, reminders and location services with persisted workspace records"],
  notes: ["The public repository documents the implemented application and demo. Optional SES email depends on the deployment account’s sending access.", "The repository includes backend tests for Secret Santa workflows. The hackathon submission is documented; placement is unverified."],
};

export const missions = missionSlugs.map((slug, index) => {
  const project = slug === "jashnmate" ? jashnmate : projectRecords.find((item) => item.slug === slug);
  if (!project) throw new Error("Missing mission record: " + slug);
  return { ...project, slug, id: "MSN-00" + (index + 1) };
});
