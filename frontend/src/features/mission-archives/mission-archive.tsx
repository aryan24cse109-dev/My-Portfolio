import { existsSync } from "node:fs";
import { join } from "node:path";
import { missions, type MissionSlug } from "@/data/missions";
import { verifiedMergedContributions } from "@/data/projects";
import { MissionEntrance } from "./mission-entrance";

const files: Record<MissionSlug, { infrastructure: string[]; brief: string }> = {
  jashnmate: {
    infrastructure: ["Next.js · AWS Amplify", "API Gateway · Lambda", "DynamoDB · S3", "OpenLayers · Amazon Location", "Groq · Step Functions", "EventBridge Scheduler"],
    brief: "Jashn Mate combines festival invitations, event planning, gifts and travel in one workspace. A Next.js frontend hosted on AWS Amplify calls API Gateway endpoints that dispatch requests to Lambda. Invitation uploads can use S3 and a Step Functions workflow to turn extracted text into model-assisted event drafts. Users review and edit drafts before confirming records in DynamoDB. The workspace also includes gift coordination, Secret Santa and an AI planning assistant. OpenLayers and Amazon Location support route planning. EventBridge Scheduler invokes Lambda for event, gift and departure reminders, so reminder execution runs separately from the interactive planning workflow.",
  },
  "wealthra-ai": {
    infrastructure: ["React · Vercel", "Express · Render", "PostgreSQL · Prisma", "WebSockets · PDFKit", "Razorpay Sandbox", "AI assistant service"],
    brief: "Wealthra AI gives teams a shared workspace for invoicing, receivables and client conversations. The React interface calls an Express backend that uses Prisma and PostgreSQL to store invoices and track their lifecycle. Teams can generate PDF invoices and review collections through role-scoped views. Razorpay Sandbox exercises payment events and webhook handling, including verification and idempotent processing of repeated events. WebSockets carry client messages, while a separate assistant service supports multilingual text and voice workflows. These components let the team demonstrate the path from invoice creation to payment event reconciliation in the sandbox.",
  },
  deallens: {
    infrastructure: ["React · Vercel", "Express · Render", "PostgreSQL · Prisma", "PDF text extraction", "Groq · Zod"],
    brief: "DealLens compares two versions of an agreement, starting with an original and revised PDF uploaded through its React interface. The Express service extracts the text, computes differences deterministically and classifies them using rules. Those identified changes are passed to Groq for structured interpretation, and Zod validates the returned data before it reaches the review workflow. Prisma and PostgreSQL persist the comparison results. Reviewers can inspect the changes in context and edit clarification drafts before using them. Separating document comparison from model interpretation keeps the detected edits traceable to the underlying documents.",
  },
  "intelliland-ai": {
    infrastructure: ["React · Leaflet", "Node.js API · FastAPI", "PaddleOCR · OpenCV", "Aiven PostgreSQL · PostGIS", "Vercel · Render"],
    brief: "IntelliLand AI helps reviewers extract and reconcile information from scanned land records. A React interface sends uploads through a Node.js gateway to a FastAPI service. OpenCV preprocesses the image, PaddleOCR extracts text, and structured extraction maps it into candidate record fields. A review workflow surfaces discrepancies for a person to resolve, with an audit trail for the review. PostgreSQL and PostGIS hold synthetic parcel data, and a Leaflet map gives reviewers spatial context for the record. The prototype demonstrates how document extraction and parcel lookup fit together while keeping verification decisions with the reviewer.",
  },
  "open-source": {
    infrastructure: ["React · JavaScript", "Chatbot integration · streaming", "GitHub Actions"],
    brief: "Aryan contributed changes to AlgoMate in the existing React and JavaScript codebase. The work involved investigating upstream behavior, making targeted fixes and submitting each change for maintainer review. The selected evidence includes chatbot streaming across provider integrations, search and bookmark behavior, dashboard navigation, and issue assignment automation with GitHub Actions. The linked record identifies " + verifiedMergedContributions.length + " selected pull requests verified as merged. Each pull request provides a reviewable record of the change and how it was integrated. Together they cover frontend workflows, application reliability and repository automation. The merged records also show how the fixes fit into an established application and its maintenance workflow.",
  },
};

const records = missions.map(({ alt, cover, coverRatio, id, live, repository, slug, summary, title }) => ({
  alt, coverRatio, id, live, repository, slug, summary, title,
  evidence: cover && (slug !== "jashnmate" || existsSync(join(process.cwd(), "public", cover.replace(/^\//, "")))) ? cover : null,
  ...files[slug],
}));

export type MissionArchiveRecord = (typeof records)[number];

export function MissionArchive() {
  return <MissionEntrance records={records} />;
}
