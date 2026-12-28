export const departments = [
  { id: "command", href: "/command", legacy: "/", short: "Command", label: "Command Centre", nextAction: "Next intelligence file" },
  { id: "dossier", href: "/dossier", legacy: "/about", short: "Dossier", label: "Operator Dossier", nextAction: "Access the next department" },
  { id: "arsenal", href: "/arsenal", legacy: "/skills", short: "Arsenal", label: "Technical Arsenal", nextAction: "Open the archives" },
  { id: "missions", href: "/missions", legacy: "/projects", short: "Missions", label: "Mission Archives", nextAction: "Review the field record" },
  { id: "operations", href: "/operations", legacy: "/experience", short: "Operations", label: "Field Operations", nextAction: "Establish communication" },
  { id: "comms", href: "/comms", legacy: "/contact", short: "Comms", label: "Secure Communications", nextAction: "Return to command" },
] as const;

export type Department = (typeof departments)[number];
export type DepartmentId = Department["id"];

export const routes = {
  command: departments[0].href,
  dossier: departments[1].href,
  arsenal: departments[2].href,
  missions: departments[3].href,
  operations: departments[4].href,
  comms: departments[5].href,
  github: "/github",
  githubApi: "/api/github",
  contactApi: "/api/contact",
  resume: "/resume/Aryan-Agarwal-CV.pdf",
  sitemap: "/sitemap.xml",
} as const;

export function missionPath(slug: string) {
  return routes.missions + "/" + slug;
}

export function departmentForPath(pathname: string) {
  return departments.find(({ href }) => pathname === href || pathname.startsWith(href + "/"));
}

export const legacyRedirects = [
  ...departments.map(({ legacy, href }) => ({ source: legacy, destination: href, permanent: legacy !== "/" })),
  { source: "/projects/return-rate-reducer", destination: routes.missions, permanent: true },
  { source: missionPath("return-rate-reducer"), destination: routes.missions, permanent: true },
  { source: departments[3].legacy + "/:slug", destination: missionPath(":slug"), permanent: true },
];
