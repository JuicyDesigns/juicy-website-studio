# Technology choice and redesign mode

Use the least complex stack that supports the real requirements. Explain the choice and alternatives in plain English, with cost and maintenance.

| Use case | Starting point |
| --- | --- |
| Small marketing site, landing pages, portfolio | Semantic HTML, CSS and a little JavaScript; static hosting |
| Content-heavy site, blog, many similar pages | Astro or another static-first generator; a CMS only if the client must edit content |
| Interactive web app, accounts, dashboards, matching | React or Next.js plus a backend and authentication |
| Shop | A managed commerce platform; avoid custom payment handling |
| Bookings | A maintained booking tool; validate time zones, capacity and confirmations |
| Logins or saved data | A backend service (for example Supabase) |
| Existing site | Keep the current stack unless a justified migration with a redirect plan is approved |

Motion libraries: CSS and browser-native features first; add GSAP and ScrollTrigger or a framework motion library only for justified complexity, and avoid overlapping libraries. Do not stack design systems; component libraries (for example Astryx) only where the stack is compatible (React) and licensing is checked.

## Project documents to create
`docs/BRIEF.md`, `DESIGN.md`, `CONTENT-MAP.md`, `ASSETS.md`, `TEST-PLAN.md`, `DECISIONS.md`, `REFERENCES.md`. Keep `CLAUDE.md` concise and link to them.

## Redesign mode (a website already exists)
Inspect the repository and the live site, not cached assumptions. Record the route inventory, screenshots, current visual system, integrations, search metadata, analytics events, forms and functionality. Compare code with rendered output. Note what to preserve, what to fix, measurable objectives. Change nothing until the baseline is approved. Present a design direction and a phased migration plan with rollback. Never migrate technology without an approved plan and redirects. Preserve unrelated uncommitted work and ask before destructive Git commands.

## Version control
Review existing changes, exclude secrets and build output, and make a named checkpoint after each approved stage. For undo, inspect diffs first.
