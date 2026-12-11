# SEO, AEO, GEO and conversion (Phase 7)

Search visibility starts with architecture and genuinely helpful content, not a final metadata pass. Nobody can guarantee rankings or AI citations. Never invent search volume, rankings or citations.

## Search
- Map each query cluster to one primary URL; avoid cannibalisation and thin or doorway pages.
- Technical: unique titles and descriptions, one H1 per page, clean URLs, canonicals, XML sitemap, robots.txt, redirects, a custom 404, Open Graph and social images, image attributes, mobile usability, Core Web Vitals risks.
- Structured data only where visible, real content supports it (Organization or LocalBusiness, Product, Service, Article, BreadcrumbList, FAQPage only where the page really has the FAQ). Validate it.
- AEO (answer engines): answer-first structure, direct 40 to 60 word answers near the top, headings phrased as real questions, quotable definitions, primary-source citations for facts.
- GEO (AI assistants): a clear About page (who, what, where, for whom), consistent business name, address and contact details everywhere, Organization schema with real `sameAs` links, author or expert pages with credentials, unblocked search crawlers in robots.txt where desired.
- Internal linking: hubs and spokes, descriptive anchors, no page more than three clicks from home, find orphans, breadcrumbs.
- Redesigns: preserve ranking URLs; redirects need an approved migration plan.
- Local: validate name, address, phone, services, and list the profiles to create or fix (for example a Google Business Profile).

## Conversion
Choose by the client's goal; do not turn every site into an email landing page.

| Goal | Build |
| --- | --- |
| Bookings | Availability picker via a maintained booking tool, confirmations, reminders, cancellation rules |
| Purchases | Managed commerce platform or hosted checkout; never handle card data yourself; delivery and returns info |
| Quotes or enquiries | Short multi-step form, call-back request, click-to-email with prefilled subject, WhatsApp and phone buttons where appropriate, a visible address with a copy button |
| Sign-ups | Waitlist or newsletter with a clear promise and consent; real accounts through a backend service |
| Donations | Presets, recurring option, receipts through a donation platform |

Rules: real destinations and validated integrations only; no fake buttons, demo success messages or fabricated availability. Collect the minimum data; spam protection, rate limits, failure and duplicate-submission handling; server credentials stay server-side. A mailto link is a fallback, not proof of delivery: for email flows verify SPF, DKIM and DMARC with the provider and test with a real message.

## Measurement
Define event names for meaningful steps (cta_click, form_start, form_success, checkout_success or equivalents). Separate intent clicks from confirmed leads or orders, prevent double counting, never put personal data in analytics parameters, respect consent, test in the analytics debug mode and note attribution limits.
