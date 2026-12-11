# QA and launch gate (Phase 8)

Code review alone is not enough. Look at the real pages and exercise the real journeys. A missing test is not a pass; mark it "not run".

## Evidence record
For every finding: URL, viewport, issue, severity, evidence (screenshot path in `docs/qa/`), fix, retest result. Separate what was measured from what was not tested.

## 1. Read-only QA pass (change nothing)
Start the local preview. In a real browser (Playwright or Chrome DevTools tools), visit every route or representative templates plus all critical journeys. Capture full-page and viewport screenshots at 320, 390, 768 or 820, 1024, 1440 and 1920 px as applicable. Test other engines (WebKit, Firefox) where possible and report coverage honestly. Check overflow, alignment, wrapping, image crops, sticky headers, menus, dialogs, focus, touch, keyboard, scrolling, zoom, reduced motion, the morph and scroll sequences, links, forms (valid, empty, wrong, spam), filters, error and empty states, console and network errors. Never submit real transactions or data without approval.

## 2. Fix and re-test
Critical and high first. Reproduce, fix the root cause, add regression coverage where practical, run build, lint and tests, re-capture affected screenshots, and re-test related journeys.

## 3. Visual regression
Save baseline screenshots of every page at 390, 820 and 1440 px in `tests/baselines`, add a simple command (for example `npm run visual`) that retakes and compares them, and run it after every later change. Explain to the user how to approve an intentional change.

## 4. Quality audit
- Accessibility (WCAG 2.2 AA): contrast, accessible names, headings, keyboard order and visible focus, landmarks, form labels and error announcements, zoom and reflow, target size, reduced motion. Automated scans do not prove conformance: add manual keyboard and zoom checks, and list screen-reader checks still needed.
- Performance: Lighthouse or equivalent on representative mobile and desktop pages; record lab conditions. Targets at the 75th percentile of real visits: LCP 2.5 s or better, INP 200 ms or better, CLS 0.1 or lower. Field data only exists after launch. Inspect payload, critical resources, image sizing, fonts, caching, third-party scripts and animation cost.
- Security: dependency audit, no secrets in code or history, form validation and sanitisation, HTTPS, security headers (Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, frame protection), spam protection, access control tests for dynamic features with non-production accounts. No intrusive scans against external systems.
- Privacy: privacy policy matches what is collected, consent for cookies and tracking, minimal data, form consent text, where data is sent and stored. Flag POPIA, GDPR or other questions for professional review.

## 5. Deployment readiness
Staging first. Host choice, environment variables, domain and DNS, HTTPS, canonical and www redirect, redirects from old URLs, custom 404, sitemap, robots.txt, analytics and conversion events firing, backups, rollback plan. All `[CHECK]` items resolved.

## Release sign-off
| Area | Required evidence |
| --- | --- |
| Brand and craft | Approved direction, consistent assets, page-specific layouts, screenshots |
| Content | Verified facts, no `[CHECK]`, no placeholders, no unsupported claims |
| Journeys | Critical paths tested, real integrations, success and failure states |
| Responsive | Phone, tablet, desktop screenshots; browser and real-device coverage recorded |
| Accessibility | Automated plus manual checks; gaps documented |
| Performance | Lab results, field-data status, optimisations |
| SEO, AEO, GEO | Route map, crawl and index checks, schema validation |
| Security and privacy | Secrets protected, access controls tested, review requirements met |
| Deployment | Staging approved, production verified, backups and rollback documented |

Ask the user to check at least one real phone and their own browser. End with the release-readiness report: unresolved issues, setup needed, preview address, changed files. Do not deploy, change DNS, enable paid services or commit secrets without explicit permission. After approval deploy, then verify the production URL, forms or checkout in authorised test mode, robots, canonical and sitemap, analytics debug and error monitoring.
