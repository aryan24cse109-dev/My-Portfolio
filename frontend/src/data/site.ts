import { routes } from "@/lib/routes";

const defaultSiteUrl = process.env.NODE_ENV === "development"
  ? "http://localhost:3000"
  : "https://my-portfolio-bhumatrix.vercel.app";
const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL?.trim() || defaultSiteUrl);

if (siteUrl.protocol !== "https:" && siteUrl.protocol !== "http:") {
  throw new Error("NEXT_PUBLIC_SITE_URL must use HTTP or HTTPS.");
}

export const site = {
  name: "Aryan Agarwal",
  role: "Full-Stack Developer",
  designation: "Software System Engineer",
  operatorReference: "ARY-109",
  systemName: "A.R.Y.A.N. — Engineering Mission Control",
  agency: "Engineering Intelligence Division",
  description:
    "Full-Stack Developer focused on backend engineering, software development, and practical products.",
  url: siteUrl.origin,
  github: "https://github.com/aryan24cse109-dev",
  email: "aryanagarwal8234@gmail.com",
  linkedin: "https://www.linkedin.com/in/aryan-agarwal-7829b4297/",
  youtube: "https://www.youtube.com/@AryanAgarwal-t6e",
  resumePath: routes.resume,
  resumeFileName: "Aryan-Agarwal-CV.pdf",
} as const;

export const skills = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "Python", "SQL"] },
  { title: "Frontend", items: ["React", "Vite", "Next.js", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Express", "FastAPI", "REST APIs", "WebSockets", "Authentication"] },
  { title: "Data", items: ["PostgreSQL", "Prisma", "PostGIS", "Zod", "Data analysis"] },
  { title: "Integrations", items: ["Google OAuth", "Payment webhooks", "Razorpay Sandbox", "PayPal Sandbox", "Groq", "Gemini", "Sarvam AI", "OpenRouter"] },
  { title: "Tools", items: ["Git", "GitHub", "Vercel"] },
] as const;
