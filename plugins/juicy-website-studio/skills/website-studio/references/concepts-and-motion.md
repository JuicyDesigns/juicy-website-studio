# Three concepts, and Apple-style morphing motion

## Three concepts (Phase 3)

Produce three genuinely different concepts. They differ in structure, composition, typography, imagery approach, motion personality and voice; the approved palette is fixed. For each give: name; one-sentence thesis; why it fits this audience and category; layout approach (grid, scale, density, rhythm); type direction with named fonts; imagery direction; motion level and the signature morph sequence; a sample headline and sub-headline; home page structure top to bottom; mobile treatment; accessibility notes; conversion approach; trade-offs; and which Awwwards or other references inspired which principle (principles, not copying).

Build each as an isolated one-screen prototype (`concept-a.html` and so on, not in production code), screenshot at 390 and 1440 px, and score each 0 to 10 for brand fit, memorability, clarity, trust, conversion, responsive feasibility and performance. Recommend one and wait for approval. Do not merge all three into an inconsistent compromise.

## Motion levels (choose per category)

| Level | Feel | Suits |
| --- | --- | --- |
| 1 Understated | Calm, trustworthy | Insurance, finance, legal, health, public information |
| 2 Refined | Polished, warm | Restaurants, hospitality, real estate, e-commerce, non-profit |
| 3 Expressive | Energetic, branded | SaaS, apps, community, studios, events |
| 4 Immersive | Cinematic, Apple-style, morphing | Luxury, product launches, portfolios, award-focused showcase sites |

For award-focused work aim for level 3 or 4 where the category allows it, but never at the cost of the primary task, navigation, reduced motion or performance. Insurance and health sites stay at level 1 or 2 even when entered for awards: craft shows in typography, hierarchy and clarity.

## Apple-style morphing: what it means and how to build it

Apple pages feel fluid because elements do not simply appear: they transform from one state into the next, tied to scroll. Plan one **signature morph sequence** and two or three smaller morphs, each with a purpose.

Techniques (verify current browser support and API details before writing code; use the Context7 tool or official docs if available, and always provide a fallback):

1. **Scroll-linked pinned scenes.** A section pins while scroll position drives the animation: the hero object scales down and moves to its place, headline words swap, a device screen changes. Use CSS scroll-driven animations (`animation-timeline: scroll()` or `view()`) where supported, otherwise GSAP ScrollTrigger with `scrub` and `pin`. Check the licence terms of any library.
2. **Shared-element morphs between views.** The View Transitions API: same-document `document.startViewTransition()` and cross-document `@view-transition { navigation: auto; }` with matching `view-transition-name` values, so a card or image morphs into the next page's hero. Fall back to a plain navigation or a fade.
3. **FLIP layout morphs.** Capture First position, apply the final layout, Invert with a transform, then Play to identity: a card expands to a full-bleed panel, a grid rearranges smoothly.
4. **Clip-path and mask morphs.** A circle or shape reveal that grows to full-bleed; image masks that change shape on scroll.
5. **Shape morphs.** SVG path or shape interpolation for icons and illustrations, with the same number of points in both states.
6. **Frame sequences.** Product rotation drawn from real frames (from the client's video or 3D render) on a canvas, lazy-loaded, with a still image on phones, slow connections and reduced motion. Never fake factual product details.
7. **Typography motion.** Large type that scales, tracks or splits in line with scroll; sticky headers that condense.
8. **Depth.** Parallax from coherent image layers only (see the image pack).

## Motion system rules
- Define tokens: easing (for example `cubic-bezier(0.22, 1, 0.36, 1)`), feedback 100 to 200 ms, interface transitions 200 to 350 ms, narrative reveals 400 to 700 ms (scroll-linked morphs follow scroll, not time).
- Animate `transform`, `opacity`, `clip-path` and filters only; avoid layout-triggering properties; no layout shift; promote layers sparingly.
- Keep scrolling native unless there is a clear reason for a smooth-scroll library. Avoid overlapping animation libraries.
- `prefers-reduced-motion`: replace morphs with simple fades or static states; never hide content behind an animation. Content must be readable with JavaScript off or if effects fail.
- Mobile gets lighter versions, not just squeezed ones; test on a mid-range phone.
- Every effect has a written reason (state change, attention, story). List them in `docs/DESIGN.md`.
- Test real interactions in the browser, record performance (long frames, CLS, INP), and remove effects that hurt.

## Signature sequence template
Write it as: trigger, start state, end state, technique, fallback, reduced-motion version, mobile version, performance budget. Example: "On scroll, the hero product scales from 60 percent to 100 percent while the headline morphs into the section title, pinned for 1.5 screens; fallback fade; reduced motion shows the end state."
