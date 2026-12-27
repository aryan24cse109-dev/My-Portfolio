# Aryan Agarwal — Developer Portfolio

<p align="center">
  <a href="https://my-portfolio-bhumatrix.vercel.app"><strong>Live Portfolio ↗</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/aryan24cse109-dev/My-Portfolio"><strong>Source Code</strong></a>
  &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/aryan-agarwal-7829b4297/"><strong>LinkedIn</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?logo=next.js" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-19-149ECA?logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel" alt="Vercel" />
</p>

A personal developer portfolio built to showcase software projects, engineering experience, technical capabilities, and open-source contributions.

Designed around a **Swiss Editorial** visual direction, the application combines structured layouts, typography-driven presentation, interactive project case studies, and a full-stack Next.js architecture.

The goal is simple: present the work, the engineering behind it, and the decisions that turn ideas into working software.

---

## Portfolio Preview

<p align="center">
  <a href="https://my-portfolio-bhumatrix.vercel.app">
    <strong>Explore the Live Website →</strong>
  </a>
</p>

### Portfolio Video

Watch the portfolio walkthrough to explore the interface, development workflow, and implemented features.

<p align="center">
  <a href="https://youtu.be/ATjcGIBfIBc">
    <img src="https://img.shields.io/badge/▶_Watch_Portfolio_Showcase-YouTube-red?style=for-the-badge&logo=youtube" alt="Watch portfolio showcase on YouTube" />
  </a>
</p>

> Replace `YOUR_VIDEO_ID` with your actual YouTube video ID after publishing the video.

---

## Overview

This portfolio is more than a collection of static profile sections. It brings together project case studies, GitHub activity, technical experience, and professional contact functionality in one application.

### What's Inside

- **Developer Profile** — Introduction, background, and engineering interests.
- **Skills & Technologies** — Structured technical skills across frontend, backend, data, and integrations.
- **Project Case Studies** — Project overviews, architecture, workflows, features, challenges, and implementation details.
- **Experience** — Technical experience, hackathons, and collaborative development.
- **GitHub Activity** — Public repositories, contribution information, and profile data.
- **Resume Integration** — View and download the latest resume.
- **Contact System** — Server-side contact form with email delivery through Resend.
- **Responsive Interface** — Layouts designed for desktop, tablet, and mobile.
- **Motion Preferences** — Interface animations with reduced-motion support.

---

## Engineering Stack

| Layer | Technologies |
|---|---|
| Framework | Next.js 15, React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4, Custom CSS |
| Animation | CSS and SVG, GSAP, Motion for React, Motion Primitives |
| Command Earth | Three.js, React Three Fiber, Drei |
| Icons | Lucide React |
| Server Runtime | Node.js 24.x |
| API Architecture | Next.js Route Handlers |
| External APIs | GitHub REST API, GitHub GraphQL API |
| Email Service | Resend |
| Deployment | Vercel |
| Version Control | Git, GitHub |

### Architecture

The application uses Next.js as both its frontend framework and server-side application layer. It does not require a separate Express server or application database.

```mermaid
flowchart TD
    A[Portfolio Visitor] --> B[Vercel]
    B --> C[Next.js Application]

    C --> D[App Router]
    D --> E[Server Components]
    D --> F[Client Components]
    D --> G[Route Handlers]

    E --> H[Centralized Content Data]
    F --> I[Reusable UI Components]

    G --> J[GitHub REST API]
    G --> K[GitHub GraphQL API]
    G --> L[Resend Email API]

    J --> M[Profile and Repositories]
    K --> N[Contribution Activity]
    L --> O[Contact Inbox]
```

### Application Structure

```text
My-Portfolio/
│
├── docs/
│   ├── ASSET_MAP.md
│   ├── CONTENT_GUIDE.md
│   ├── DESIGN_SYSTEM.md
│   └── DEPLOYMENT.md
│
└── frontend/
    │
    ├── public/
    │   ├── brand/
    │   ├── icons/
    │   ├── images/
    │   │   ├── og/
    │   │   ├── profile/
    │   │   └── projects/
    │   └── resume/
    │       └── Aryan-Agarwal-CV.pdf
    │
    ├── src/
    │   ├── app/
    │   │   ├── api/
    │   │   │   ├── contact/
    │   │   │   │   └── route.ts
    │   │   │   └── github/
    │   │   │       └── route.ts
    │   │   ├── command/
    │   │   ├── dossier/
    │   │   ├── arsenal/
    │   │   ├── missions/
    │   │   │   └── [slug]/
    │   │   ├── operations/
    │   │   ├── comms/
    │   │   ├── github/
    │   │   ├── layout.tsx
    │   │   ├── globals.css
    │   │   ├── mission-control.css
    │   │   ├── sitemap.ts
    │   │   └── robots.ts
    │   │
    │   ├── components/
    │   ├── features/
    │   ├── data/
    │   │   ├── site.ts
    │   │   ├── projects.ts
    │   │   └── experience.ts
    │   │
    │   └── lib/
    │       └── github.ts
    │
    ├── .env.example
    ├── package.json
    ├── next.config.ts
    └── tsconfig.json
│
└── README.md
```

*The structure highlights the primary application modules. Additional components and configuration files are omitted for readability.*

---

## Holographic War Rooms

Mission Archives and Field Operations share a perspective stage, an articulated SVG operator, and one active HTML projection. A hand gesture sends a short signal into the display. The scene uses SVG geometry and CSS transforms, while GSAP and Motion Primitives drive the established sequences elsewhere in the portfolio. Command's lazy 3D Earth retains its SVG fallback.

Mission Archives starts with Jashn Mate. Manual selection updates the visible record immediately and keeps the case-study URL shareable. Opening a case-study URL directly holds that record. Each screenshot keeps its original aspect ratio and opens at full size from the evidence frame.

Field Operations presents seven records as technical contributions. The active record includes its documented responsibilities, project, and outcome where available. Both rooms automatically advance after six seconds of fully materialized reading time, with an operator gesture and outgoing projection between records. Playback stops on the last record. Pause, replay, and direct selection remain available. Reduced motion disables automatic playback, and narrow screens allow the content to scroll.
The six departments are `/command`, `/dossier`, `/arsenal`, `/missions`,
`/operations`, and `/comms`. The previous public locations redirect to
their canonical routes. Existing case-study links retain their slugs.

| Mission | Case study | Evidence |
|---|---|---|
| MSN-001 Jashn Mate | `/missions/jashnmate` | [Repository](https://github.com/aryan24cse109-dev/Jashn-Mate) · [Deployment](https://jashn-mate.amplify.app) |
| MSN-002 Wealthra AI | `/missions/wealthra-ai` | [Repository](https://github.com/aryan24cse109-dev/Wealthra-ai) · [Deployment](https://wealthra-ai.vercel.app) |
| MSN-003 DealLens | `/missions/deallens` | [Repository](https://github.com/aryan24cse109-dev/DealLens) · [Deployment](https://deal-lens-ten.vercel.app) |
| MSN-004 IntelliLand AI | `/missions/intelliland-ai` | [Repository](https://github.com/aryan24cse109-dev/intellilandAI) · [Deployment](https://intelliland-ai.vercel.app) |
| MSN-005 Open Source Contributions | `/missions/open-source` | [Upstream repository](https://github.com/PankajSingh18/AlgoMate) |

The supplied Jashn Mate dashboard image is at
`frontend/public/images/projects/jashnmate/dashboard.png`. The archive
shows an upload notice until the file exists. Rebuild and restart production
after adding it. See the [asset map](docs/ASSET_MAP.md) for evidence paths
and geographic attribution.

---

## Key Implementation Details

### GitHub Activity Integration

The GitHub dashboard combines public REST API data with authenticated GraphQL contribution information.

**REST API**
- Public profile information.
- Public repositories.
- Profile README.

**GraphQL API**
- Contribution calendar.
- Total contributions.
- Pull request contributions.
- Issue contributions.
- Pull request review contributions.

The application supports partial availability: public profile information can still be displayed when authenticated contribution data is unavailable.

### Contact Form Workflow

The contact form uses a server-side API route and Resend for email delivery.

```mermaid
sequenceDiagram
    participant U as Visitor
    participant B as Browser
    participant A as Next.js API
    participant R as Resend
    participant I as Inbox

    U->>B: Submit contact form
    B->>A: POST /api/contact
    A->>A: Validate fields
    A->>A: Check honeypot and rate limit
    A->>R: Send email request
    R-->>A: Provider response

    alt Accepted
        A-->>B: Success
        R->>I: Process delivery
    else Rejected or failed
        A-->>B: Error response
    end
```

Implemented protections include:
- Server-side field validation.
- Email format validation.
- Request size restriction.
- Hidden honeypot field.
- Basic IP-based rate limiting.
- Server-only API credentials.
- Explicit handling of provider failures.

A successful response indicates that Resend accepted the request; it does not independently guarantee inbox delivery.

---

## Design & User Experience

A.R.Y.A.N. is a fictional Engineering Intelligence Division that presents real projects and operator records. Near-black surfaces and cyan accents frame six distinct instruments: a holographic Earth, a scanned dossier, an energy core, a mission archive, an operation track, and a communications terminal.

The primary routes use compact department labels, a single sequential link, and layouts sized for one laptop viewport. Mobile, narrow windows, and larger browser zoom use natural vertical scrolling. Keyboard controls and reduced-motion views expose the same content.

Motion and local Motion Primitives animate text and ordinary transitions. GSAP coordinates the warning, geographic intro, reactor, and operation sequences. The Earth loads independently, and the SVG atlas supports devices without WebGL.

---

## Getting Started

### Prerequisites

- Node.js 24 LTS. With NVM, run `nvm use` to select the version in `.nvmrc`.
- npm.
- Git.

### 1. Clone the repository

```bash
git clone https://github.com/aryan24cse109-dev/My-Portfolio.git
```

### 2. Navigate to the frontend

```bash
cd My-Portfolio/frontend
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Configure environment variables

Create a local environment file using the example:

```bash
cp .env.example .env.local
```

Configure the required values in `frontend/.env.local`.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public website origin |
| `GITHUB_TOKEN` | Authenticated GitHub contribution data |
| `GITHUB_CACHE_SECONDS` | GitHub dashboard cache duration |
| `RESEND_API_KEY` | Resend API authentication |
| `CONTACT_EMAIL` | Contact form destination |
| `RESEND_FROM_EMAIL` | Authorized sender identity |

Example:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000

GITHUB_TOKEN=
GITHUB_CACHE_SECONDS=3600

RESEND_API_KEY=
CONTACT_EMAIL=
RESEND_FROM_EMAIL=
```

Keep private credentials out of source control. Never expose API keys through `NEXT_PUBLIC_` variables.

### 5. Run the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## Development Scripts

Run these commands from the `frontend/` directory.

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Generate Next.js route types and run TypeScript validation |

Before deployment, validate the application:

```bash
npm run lint
npm run typecheck
npm run build
```

---

## Deployment

The application is deployed on **Vercel**.

**Production URL:**  
[my-portfolio-bhumatrix.vercel.app](https://my-portfolio-bhumatrix.vercel.app)

### Vercel Configuration

| Setting | Value |
|---|---|
| Framework | Next.js |
| Root Directory | `frontend` |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | Next.js default |

Use the existing Vercel project connected to this repository. Confirm its production branch, Node.js 24.x, and Production environment-variable scopes before an approved release.

The public email in Secure Communications uses a mailto link and works independently of the Resend configuration. The contact form uses the existing server-side recipient and verified sender settings. See [deployment and integrations](docs/DEPLOYMENT.md) for the release checks.

### Post-deployment Checks

- Verify application routes and responsive layouts.
- Test project detail pages and external links.
- Verify resume viewing and downloading.
- Verify contact validation and intercepted submission flows locally. Send a real production test only with explicit approval, then check the corresponding Resend delivery event.
- Verify GitHub dashboard availability.
- Inspect browser console and deployment logs.

---

## Engineering Notes & Limitations

A few implementation details are intentionally documented rather than hidden:

- GitHub contribution statistics require a valid server-side token.
- Contact form rate limiting currently uses an in-memory store and is not shared across serverless instances.
- Resend accepting a message does not guarantee final inbox delivery.
- The portfolio content is maintained in structured TypeScript data files; there is no dedicated application database.
- Payment workflows and other integrations in individual case studies are documented with their actual sandbox/prototype limitations.
- AI-assisted outputs in projects should be reviewed by humans where decisions have legal or operational consequences.

---

## Documentation

| File | Purpose |
|---|---|
| [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | Visual language, typography, layout, and motion |
| [CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) | Updating profile, project, and experience content |
| [ASSET_MAP.md](docs/ASSET_MAP.md) | Images, screenshots, and brand assets |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md) | Environment configuration and deployment |

---

## Connect

**Aryan Agarwal**  
Full-Stack Developer · Backend Engineering · Software Development

<p align="center">
  <a href="https://my-portfolio-bhumatrix.vercel.app">Portfolio</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/aryan24cse109-dev">GitHub</a>
  &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/aryan-agarwal-7829b4297/">LinkedIn</a>
  &nbsp;·&nbsp;
  <a href="https://www.youtube.com/@AryanAgarwal-t6e">YouTube</a>
</p>

<p align="center">
  <sub>Designed with intention. Built with code. Improved through iteration.</sub>
</p>
