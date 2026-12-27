# Aryan Agarwal — Developer Portfolio

**A.R.Y.A.N. — Engineering Mission Control:** a full-stack portfolio that presents real projects, experience and open-source work as an interactive intelligence division.

**[Live Website](https://my-portfolio-bhumatrix.vercel.app)** · **[Watch the Video](https://youtu.be/u6LlcMk9W0k)** · **[Source Code](https://github.com/aryan24cse109-dev/My-Portfolio)** · **[LinkedIn](https://www.linkedin.com/in/aryan-agarwal-7829b4297/)**

![Next.js 15](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)

## Video Walkthrough

[![Watch the portfolio walkthrough](docs/screenshots/thumbnail.png)](https://youtu.be/u6LlcMk9W0k)

## Screenshots

<!-- Add images to docs/screenshots/ using these exact, case-sensitive names. -->

| Command Centre | Operator Dossier |
|---|---|
| ![Command Centre](docs/screenshots/command.png) | ![Operator Dossier](docs/screenshots/dossier.png) |
| **Technical Arsenal** | **Mission Archives** |
| ![Technical Arsenal](docs/screenshots/arsenal.png) | ![Mission Archives](docs/screenshots/missions.png) |
| **Field Operations** | **Secure Communications** |
| ![Field Operations](docs/screenshots/operations.png) | ![Secure Communications](docs/screenshots/comms.png) |

## Portfolio Functionality

| Route | Section | What it does |
|---|---|---|
| `/command` | Command Centre | Introduction, 3D Earth focusing on Rajasthan, India (with SVG fallback), and GitHub contribution activity |
| `/dossier` | Operator Dossier | Scanned-portrait profile with identity records and links |
| `/arsenal` | Technical Arsenal | Skills grouped around an animated energy core |
| `/missions` | Mission Archives | Project records with screenshots, briefs and shareable case studies |
| `/operations` | Field Operations | Seven records of hackathons, open source and training |
| `/comms` | Secure Communications | Contact form and public email link |
| `/github` | GitHub | Profile, repositories and contribution data |

Also included: resume view and download, sitemap and robots files, redirects from older URLs, responsive layouts and reduced-motion support.

## Visitor Workflow

```mermaid
flowchart LR
    A[Command] --> B[Dossier] --> C[Arsenal] --> D[Missions] --> E[Operations] --> F[Comms]
    F --> A
    D --> G[Case study]
    G --> H[Repository, live app or demo]
```

Each main section links to the next, and Comms returns to Command.

- **Mission Archives** and **Field Operations** advance automatically after six seconds of reading time and stop on the last record.
- Visitors can pause, replay or select a record directly. Reduced motion turns off automatic playback.
- Opening a case-study URL directly holds that record on screen.

## Featured Missions

| Project | Summary | Links |
|---|---|---|
| **Jashn Mate** | Celebration planning: invitations, events, gifts, reminders and travel, built on AWS | [Code](https://github.com/aryan24cse109-dev/Jashn-Mate) · [Live](https://jashn-mate.amplify.app) · [Demo](https://youtu.be/qI5YbgKOCJQ) |
| **Wealthra AI** | Invoicing, client messaging and receivables (payments run in sandbox) | [Code](https://github.com/aryan24cse109-dev/Wealthra-ai) · [Live](https://wealthra-ai.vercel.app) · [Demo](https://youtu.be/mG45OiztM1I) |
| **DealLens** | Compares agreement revisions, with AI interpretation of detected changes | [Code](https://github.com/aryan24cse109-dev/DealLens) · [Live](https://deal-lens-ten.vercel.app) · [Demo](https://youtu.be/XoIwsZcT97A) |
| **IntelliLand AI** | Prototype turning scanned land records into reviewable fields and GIS links | [Code](https://github.com/aryan24cse109-dev/intellilandAI) · [Live](https://intelliland-ai.vercel.app) · [Demo](https://youtu.be/6ntKG6ohBbA) |
| **Open Source** | Contributions to AlgoMate | [Upstream](https://github.com/PankajSingh18/AlgoMate) |

## Design and Template

This is a **custom-built design**, not a purchased or downloaded site template. The theme is a fictional Engineering Intelligence Division with near-black surfaces and cyan accents.

| Element | Choice |
|---|---|
| Base / Panel | `#070B12` / `#101923` |
| Text / Muted | `#D8E4ED` / `#829CA7` |
| Cyan / Signal / Alert | `#00D9FF` / `#00F5B5` / `#FFB547` |
| Typography | Space Grotesk (headings), Inter (body), monospace (identifiers) |
| Reused components | [Motion Primitives](https://motion-primitives.com) Text Effect and Text Morph (MIT) |

Full details are in [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).

## Tech Stack

| Layer | Technologies |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, custom CSS |
| Animation | GSAP, Motion, Motion Primitives, CSS and SVG |
| 3D and diagrams | Three.js, React Three Fiber, Drei, React Flow |
| Icons | Lucide React |
| APIs | Next.js Route Handlers, GitHub REST and GraphQL, Resend |
| Runtime and hosting | Node.js 24.x, Vercel |

## Architecture

There is no separate Express server or application database. Content lives in TypeScript data files.

```mermaid
flowchart TD
    V[Visitor] --> N[Next.js on Vercel]
    N --> P[Pages and components]
    N --> R[Route Handlers]
    P --> D[TypeScript data files]
    R --> G[GitHub REST and GraphQL APIs]
    R --> E[Resend]
    E --> I[Contact inbox]
```

### GitHub Activity

REST supplies the public profile, repositories and profile README. Authenticated GraphQL supplies the contribution calendar and contribution counts. Public information can still display if contribution data is unavailable.

### Contact Form

```mermaid
sequenceDiagram
    participant U as Visitor
    participant A as /api/contact
    participant R as Resend
    U->>A: Submit form
    A->>A: Size, field, honeypot and rate-limit checks
    A->>R: Send email
    R-->>A: Accepted or rejected
    A-->>U: Success or error
```

Credentials stay on the server. A success message means Resend accepted the request, not that inbox delivery is guaranteed.

## Project Structure

```text
My-Portfolio/
├── docs/                 # Design, content, asset and deployment guides
│   └── screenshots/      # README images
├── frontend/
│   ├── public/           # Brand, images and resume
│   └── src/
│       ├── app/          # Pages and API routes
│       ├── components/   # Shared UI
│       ├── features/     # Command Centre and Mission Archives
│       ├── data/         # Portfolio content
│       └── lib/          # GitHub, routes and metadata helpers
└── README.md
```

## Getting Started

You need Node.js 24 LTS, npm and Git.

```bash
git clone https://github.com/aryan24cse109-dev/My-Portfolio.git
cd My-Portfolio/frontend
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public website origin |
| `GITHUB_TOKEN` | Contribution data |
| `GITHUB_CACHE_SECONDS` | Cache duration (default 3600) |
| `RESEND_API_KEY` | Resend authentication |
| `CONTACT_EMAIL` | Contact form recipient |
| `RESEND_FROM_EMAIL` | Verified sender |

Never commit secrets or expose them through `NEXT_PUBLIC_` variables.

| Script | Description |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | Route types and TypeScript check |

## Deployment

On Vercel, set the root directory to `frontend`, the framework to Next.js and Node.js to 24.x. Use `npm ci` and `npm run build`, then add the environment variables. After deploying, check routes, mobile layouts, links, resume download, GitHub data and the contact form. See [DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Limitations

- Contribution statistics need a valid server-side GitHub token.
- Contact rate limiting is in memory and not shared across serverless instances.
- AI-assisted output in featured projects needs human review for legal or operational decisions.

## Documentation

[Design system](docs/DESIGN_SYSTEM.md) · [Content guide](docs/CONTENT_GUIDE.md) · [Asset map](docs/ASSET_MAP.md) · [Deployment](docs/DEPLOYMENT.md)

## Connect

**Aryan Agarwal** — Full-Stack Developer · Backend Engineering

[Portfolio](https://my-portfolio-bhumatrix.vercel.app) · [GitHub](https://github.com/aryan24cse109-dev) · [LinkedIn](https://www.linkedin.com/in/aryan-agarwal-7829b4297/) · [YouTube](https://www.youtube.com/@AryanAgarwal-t6e) · [Email](mailto:aryanagarwal8234@gmail.com)
