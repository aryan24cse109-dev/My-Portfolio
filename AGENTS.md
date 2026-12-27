# Engineering Mission Control

- Keep the Next.js App Router and TypeScript. Retain legacy redirects from `/`, `/about`, `/skills`, `/projects`, `/experience`, and `/contact`. Preserve `/github`, case-study slugs, API routes, and the résumé URL.
- Keep the approved mission order in `frontend/src/data/missions.ts` and the operation order in `frontend/src/data/operations.ts`. Use one verified evidence image per mission. Preserve real deployment links and evidence. Use real GitHub telemetry and honest unavailable states. Never invent achievements, statistics, or deployment results.
- Build the interface around the portfolio's engineering evidence and mission-specific interactions. Avoid generic dashboard templates and unnecessary dependencies.
- Keep meaningful content and controls accessible without animation, JavaScript graphics, or WebGL. Respect reduced motion, keyboard navigation, and focus.
- Use Motion for route and component interactions, GSAP for coordinated sequences, and CSS for simple effects. Give each animated property a single owner.
- Isolate and lazy-load 3D client scenes. Provide a lightweight fallback and handle context loss. Limit pixel ratio, compress textures, and pause rendering when hidden. Check performance on mobile hardware.
- Verify external library APIs against current official documentation. Use visual browser checks at desktop and mobile widths after UI changes.
- Run lint, type checking, and a build before handing off application changes. Never commit, push, or deploy without explicit authorization.
