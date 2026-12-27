# Engineering Mission Control design system

Mission Control is a fictional portfolio interface. Its agency and instrument motifs frame real engineering evidence. Preserve the distinction between decorative activity and data returned by an actual service.

## Visual foundation

`frontend/src/app/mission-control.css` owns the shared tokens, navigation, technical panels, dividers, and metadata styles. `frontend/src/app/cinematic.css` and `frontend/src/app/refinement.css` own the department instruments and choreography.

| Role | Token | Value |
|---|---|---|
| Base | `--color-void` | `#070B12` |
| Panel | `--color-panel` | `#101923` |
| Raised panel | `--color-panel-elevated` | `#14222D` |
| Text | `--color-text` | `#D8E4ED` |
| Muted | `--color-muted` | `#829CA7` |
| Hairline | `--color-border` | `#28444A` |
| Selection and success | `--color-signal` | `#00F5B5` |
| Focus and signal | `--color-cyan` | `#00D9FF` |
| Warnings | `--color-alert` | `#FFB547` |

Use Space Grotesk for headings and Inter for reading text and controls. Reserve monospace for identifiers, status, dates, and coordinates. Use hairline rules to separate information and stronger fills to indicate selected content.

## Department instruments

- Command starts its warning on each fresh route entry, then docks one lazy WebGL scene before targeting India and Rajasthan. The SVG projection is available for context loss, disabled 3D, and unavailable WebGL. GitHub telemetry is fetched independently.
- Dossier keeps the supplied photo aspect ratio and uses a separate scanning layer. It has only the requested identity records and links.
- Arsenal generates six angular structures from one SVG core. The first core dissolves before the six divisions converge inward at its original center and form the larger System Engineering identity.
- Missions pairs actual project screenshots and technical briefs in one holographic projection. The registry uses shareable case-study links and updates the projection locally while Next.js commits the route.
- Operations uses the same SVG operator and projection stage, with the documented project, responsibilities, contribution, and outcome for one operation at a time. The compact index provides direct access to all seven records.
- Comms places the scanned portrait and channels left of the transmission form. The directional wave opens the terminal and a separate signal confirms accepted requests.

## Navigation and motion

A compact department label and a prefetched next-route link frame each primary route. The link shows pending feedback when navigation is waiting for a route response. Grid sizing targets one standard laptop viewport and allows natural overflow at larger browser zoom or on mobile.

Motion Primitives Text Effect and Text Morph were integrated using the documented manual source method, adapted for the project's typography and reduced-motion preference. The source revision is 120f64f6ca60348e251f929e9c81f11ccbe45eda. The MIT notice is in the component directory. No animation dependency was added.

- https://github.com/ibelick/motion-primitives/tree/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core
- https://motion-primitives.com/docs/installation

GSAP owns coordinated choreography, Motion owns text and route transitions, and SVG/CSS handle decorative geometry. Three.js stays in the lazy Command scene. The UI exposes skip or pause controls for longer sequences.

The two war rooms use CSS transforms for the operator gesture, pulse, and projection materialization. Essential content remains standard HTML. Reduced motion turns off automatic playback, and the playback timer is canceled on departure and while the document is hidden.
