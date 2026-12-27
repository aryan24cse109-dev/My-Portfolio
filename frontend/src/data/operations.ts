import { verifiedMergedContributions } from "./projects";

const source = "https://github.com/aryan24cse109-dev/";

export const operations: {
  title: string; date: string; project?: string; team?: string; role: string;
  brief: string; outcome?: string; repository?: string;
}[] = [
  {
    title: "AWS Winter Hacks: Bharat Build Tour", date: "2026", project: "Jashn Mate", team: "WinForDev",
    role: "Backend development and system integration",
    brief: "Worked on backend architecture and AWS integration for WinForDev’s Jashn Mate submission. The workspace connects invitation processing, event planning and gift coordination. My work focused on connecting application workflows to persistent records and cloud services so the team could demonstrate those workflows together in the submitted product.",
    outcome: "Hackathon submission and public demonstration documented. Placement unverified.",
    repository: source + "Jashn-Mate",
  },
  {
    title: "Smart India Hackathon 2026", date: "2026", project: "IntelliLand AI",
    role: "Team Lead · Backend and System Integration",
    brief: "Led the IntelliLand AI team and worked on backend and system integration. The prototype takes scanned land records through preprocessing, OCR and structured field extraction. I helped connect those stages to the review workflow, where a reviewer can inspect discrepancies and use GIS parcel context to assess the extracted information.",
    outcome: "Cleared the college-level round. Final screening result unverified.",
    repository: source + "intellilandAI",
  },
  {
    title: "Flip the Switch AI Hackathon", date: "2026", project: "Wealthra AI",
    role: "Project team lead · Backend and system design",
    brief: "Led the Wealthra AI project team for the event. The project combined invoice creation and receivables tracking with backend services for the financial workspace. It also included a separate multilingual assistant. My role centered on backend and system design across those workflows, alongside the team’s preparation of the hackathon submission.",
    outcome: "Participation recorded. Final outcome unverified.",
    repository: source + "Wealthra-ai",
  },
  {
    title: "PayPal AI Hackathon", date: "2026", project: "Wealthra AI",
    role: "Project team lead · Backend and system design",
    brief: "Worked on backend and system design for the Wealthra AI project team. The project connected invoice and receivables records to the client workspace, including client messaging. The payment workflow used a sandbox to exercise payment events and webhook processing as part of the invoice lifecycle demonstration.",
    outcome: "Participation recorded. Final outcome unverified.",
    repository: source + "Wealthra-ai",
  },
  {
    title: "GSSoC Open Source Contributions", date: "May–June 2026", project: "AlgoMate",
    role: "Open-source contributor",
    brief: "Investigated behavior in AlgoMate’s existing codebase and submitted scoped fixes for maintainer review. The selected changes address chatbot streaming reliability, search and bookmarks, dashboard navigation and issue assignment automation. The linked upstream records provide the evidence for the selected merged pull requests and show the individual changes alongside their reviews.",
    outcome: verifiedMergedContributions.length + " selected pull requests verified as merged.",
    repository: "https://github.com/PankajSingh18/AlgoMate/pulls?q=is%3Apr+is%3Amerged+author%3Aaryan24cse109-dev",
  },
  {
    title: "Smart India Hackathon 2025", date: "2025", project: "CityNav",
    role: "Team Lead",
    brief: "Led the CityNav development team and presented its project during the college-level selection round for Smart India Hackathon 2025. The team cleared that round. The documented record covers team leadership, the presentation and the college-level result.",
    outcome: "Cleared the college-level round.",
  },
  {
    title: "Data Science Internship 2025", date: "15–30 June 2025", project: "Solar Tracking System",
    role: "Team Lead · Data Analysis",
    brief: "Led a three-person team during technical training from 15 to 30 June 2025. Our work focused on a solar tracking system. We collected performance measurements and analyzed the recorded data to understand the system’s behavior. My role combined team coordination with the collection and analysis of those measurements.",
  },
];
