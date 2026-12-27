export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  cover: string;
  coverRatio: number;
  alt: string;
  stack: string[];
  role?: string[];
  repository?: string;
  live?: string;
  demo?: string;
  overview: string;
  problem: string;
  solution: string;
  workflow: string[];
  features: string[];
  challenges: string[];
  notes: string[];
};

export const projectRecords: Project[] = [
  {
    slug: "deallens", title: "DealLens", category: "Contract Intelligence", summary: "Compare agreement revisions, surface meaningful changes, and prepare a clearer next step.",
    cover: "/images/projects/deallens/cover.png", coverRatio: 1900 / 907, alt: "DealLens application dashboard showing deal and document analysis", stack: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "Groq", "Zod", "Render"],
    role: ["Team Lead", "System Design", "Backend", "Database Management"], repository: "https://github.com/aryan24cse109-dev/DealLens", live: "https://deal-lens-ten.vercel.app", demo: "https://youtu.be/XoIwsZcT97A",
    overview: "DealLens is a document comparison and change-analysis application for business agreements. It brings deterministic comparison, rule-based classification, AI-assisted interpretation, and communication drafts into one review workflow.",
    problem: "When a revised agreement arrives as a complete document, locating small changes across long PDFs can take time and make it easy to overlook wording that deserves a closer read.",
    solution: "The application extracts text from original and revised PDFs, finds added, removed, and modified content deterministically, then asks an AI service to interpret the changes already identified.",
    workflow: ["Upload original and revised PDFs", "Extract text and compare document content", "Classify changes with rules and severity", "Request bounded AI interpretation of detected changes", "Validate structured output and change ID coverage", "Review findings and export or draft communication"],
    features: ["Google OAuth and owner-scoped resources", "PDF upload and text extraction", "Deterministic document comparison", "Rule-based categories and severity", "Validated AI impact assessment", "Editable client clarification drafts", "PDF, text, and JSON reports"],
    challenges: ["Separating deterministic change detection from AI interpretation", "Rejecting incomplete or mismatched structured responses", "Saving only a complete assessment set"],
    notes: ["AI interprets detected changes; it does not independently verify an entire contract.", "AI output is not legal advice or a guarantee of factual accuracy. Important decisions require qualified human review."],
  },
  {
    slug: "wealthra-ai", title: "Wealthra AI", category: "Financial Intelligence", summary: "Invoicing, client communication, and receivables workflows for a business workspace.",
    cover: "/images/projects/wealthra/dashboard.png", coverRatio: 1902 / 858, alt: "Wealthra business workspace dashboard with invoice and receivables panels", stack: ["React", "Express 5", "PostgreSQL", "Prisma", "WebSockets", "PDFKit", "Razorpay Sandbox", "Render"],
    role: ["Team Lead", "System Design", "Backend", "Database Management"], repository: "https://github.com/aryan24cse109-dev/Wealthra-ai", live: "https://wealthra-ai.vercel.app", demo: "https://youtu.be/mG45OiztM1I",
    overview: "Wealthra AI is a business finance and invoice-management platform for managing clients, invoices, collections, and communication from a shared workspace.",
    problem: "Small teams often handle client context, invoices, payment follow-up, and messages across separate tools and workflows.",
    solution: "Wealthra brings business and client roles, invoice lifecycle management, messaging, receivables analytics, and an AI assistant into a single application.",
    workflow: ["Create a business workspace and connect clients", "Create and manage invoices through their lifecycle", "Generate invoice PDFs and QR-based payment workflows", "Process verified payment webhooks idempotently", "Coordinate through client messaging and dashboards"],
    features: ["Business and client roles", "Invoice lifecycle and PDF generation", "QR-based payment workflow", "Signed payment webhook verification and idempotency", "Client-business messaging with WebSockets", "Collections and receivables analytics", "Hindi/Hinglish text and voice workflows"],
    challenges: ["Validating webhook signatures and preventing duplicate processing", "Maintaining exact monetary arithmetic", "Coordinating real-time messaging with role and ownership checks"],
    notes: ["Payment integrations are sandbox workflows; the portfolio does not claim real-money processing or bank connectivity.", "Dashboard values in screenshots are illustrative product UI, not verified financial results."],
  },
  {
    slug: "intelliland-ai", title: "IntelliLand AI", category: "Geospatial and Document Intelligence", summary: "Turn scanned land records into structured fields for human review and GIS parcel linking.",
    cover: "/images/projects/intelliland/Dashboard.png", coverRatio: 1917 / 920, alt: "IntelliLandAI workspace dashboard", stack: ["React", "FastAPI", "Python", "PaddleOCR", "PostgreSQL", "PostGIS", "Leaflet", "OpenCV", "Render"],
    role: ["Team Lead", "Backend development", "System integration", "Database management"], repository: "https://github.com/aryan24cse109-dev/intellilandAI", live: "https://intelliland-ai.vercel.app", demo: "https://youtu.be/6ntKG6ohBbA",
    overview: "IntelliLandAI is a land-record processing prototype that combines OCR, structured extraction, discrepancy review, GIS parcel linking, and an audit trail.",
    problem: "Scanned records can be difficult to search and compare, and document fields need context before they can be connected to a mapped parcel.",
    solution: "The workflow extracts candidate fields from scanned documents, checks them against reference/demo data, routes discrepancies for human verification, and presents parcel context on a map.",
    workflow: ["Upload and preprocess a scanned record", "Deskew and perform OCR, including Hindi documents", "Use LLM-assisted structured extraction", "Normalize and compare fields with reference/demo data", "Route discrepancies to a human reviewer", "Link records to GIS parcel information and record audit history"],
    features: ["Scanned document processing", "Hindi OCR workflow", "Structured extraction and normalization", "Discrepancy review", "GIS parcel map", "Audit history"],
    challenges: ["Handling scan quality and OCR uncertainty", "Separating extracted suggestions from human-verified values", "Connecting document fields with GIS context"],
    notes: ["Prototype uses synthetic/demo data and is not connected to official government databases.", "It does not determine legal ownership or replace authorized verification; human review is required."],
  },
  {
    slug: "open-source", title: "Open Source Contributions", category: "Collaborative Engineering", summary: "Selected work on AlgoMate across application fixes, AI workflows, and developer tooling.",
    cover: "/images/projects/open-source/code-contributions.png", coverRatio: 1913 / 907, alt: "AlgoMate pull request page with a GitHub overview popover visible", stack: ["JavaScript", "React", "GitHub Actions", "AI integrations"],
    repository: "https://github.com/PankajSingh18/AlgoMate",
    overview: "Contributions to AlgoMate, an upstream open-source project. The work spans user-facing fixes, chatbot changes, search features, and repository automation.",
    problem: "Shared software projects need changes that fit existing behavior and can be reviewed and merged by maintainers.",
    solution: "Contribute focused fixes and features through pull requests, with each change reviewed in the upstream repository.",
    workflow: ["Identify an issue or improvement", "Develop a scoped change", "Submit a pull request to the upstream project", "Address review and integration needs"],
    features: ["Chatbot integration and streaming work", "Dashboard authentication redirect fix", "Search history and bookmarks", "Sandboxed JavaScript execution and rate limiting", "GitHub Actions assignment automation", "Algorithm navigation and count corrections"],
    challenges: ["Working within an existing project and review process", "Balancing user experience with safe code execution and rate limits"],
    notes: ["These are contributions to AlgoMate, not ownership or maintainership of the project.", "The selected contribution links point to merged upstream pull requests checked against the GitHub API."],
  },
];

export const contributions = [
  { number: 690, title: "Groq AI chatbot integration", category: "AI integration", mergedAt: "2026-06-02" },
  { number: 662, title: "Dashboard authentication redirect", category: "Authentication", mergedAt: "2026-06-01" },
  { number: 658, title: "Gemini chatbot production fix", category: "Reliability", mergedAt: "2026-06-01" },
  { number: 636, title: "AI chatbot rewrite and streaming", category: "AI integration", mergedAt: "2026-06-01" },
  { number: 601, title: "Sandboxed JavaScript execution and rate limiting", category: "Security", mergedAt: "2026-05-31" },
  { number: 592, title: "GitHub Actions auto-assignment bot", category: "Automation", mergedAt: "2026-05-31" },
  { number: 590, title: "Search history and bookmarks", category: "Product feature", mergedAt: "2026-05-31" },
  { number: 550, title: "Recently viewed algorithms", category: "Product feature", mergedAt: "2026-05-30" },
  { number: 528, title: "Merge Sort navigation fix", category: "Bug fix", mergedAt: "2026-05-30" },
  { number: 492, title: "Array algorithm count correction", category: "Bug fix", mergedAt: "2026-05-29" },
].map((item) => ({ ...item, url: `https://github.com/PankajSingh18/AlgoMate/pull/${item.number}` }));

export const verifiedMergedContributions = contributions.filter(({ mergedAt }) => Boolean(mergedAt));
