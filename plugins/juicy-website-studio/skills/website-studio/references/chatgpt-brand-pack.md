# ChatGPT brand pack (handoff 1)

Fill every [BRACKET] from what is already known. Write each prompt to the named file and show it in the chat inside the handoff message format. The user runs them in ONE ChatGPT conversation, in order, so ChatGPT remembers earlier answers. Never create the logo, colours or fonts yourself.

If the user already has a brand, skip the matching prompt and import what they have (ask for the logo files, HEX codes and font names).

## 01a: Brand strategy and voice (`chatgpt/01a-brand-strategy.md`)

```
Act as a senior brand strategist with 15 years of experience.

MY BUSINESS: [name or working name, what it sells, country and city, languages]
WHO IT IS FOR: [audience]
MAIN GOAL OF THE WEBSITE: [bookings / purchases / enquiries / sign-ups / donations]
KNOWN FACTS: [anything already supplied: founding story, awards, credentials, prices, competitors]
SPELLING, CURRENCY AND LAW: [for example South African English, rand amounts written as R1 850, South African consumer and privacy law]

Interview me ONE question at a time, asking only about gaps (maximum 10 questions): what makes us different, three competitors I admire or dislike, personality in 5 words, words and styles to avoid, where the brand will appear, and colours I love or hate. Do not invent facts; if I do not know something, mark it as unknown.

Then deliver, in this exact order, using these exact headings:
## BRAND BRIEF (one page)
## FACT REGISTER (three lists: supplied facts, claims that need proof, assumptions)
## PURPOSE, POSITIONING AND VALUE PROPOSITION
## PERSONALITY (5 adjectives, plus "we are X but never Y" pairs)
## VOICE (6 do's and 6 don'ts, each with an example sentence)
## HEADLINE OPTIONS (5, matched to the main goal)
## NAMING (only if I have no name: 15 distinct, pronounceable options and domains to investigate; do not claim trademark or domain clearance)
Avoid clichés such as "innovative", "seamless", "passionate" and "solutions". Ask me to confirm or correct the brief before we continue.
```

What to tell the user to paste back: after they have told ChatGPT the brief is correct, the finished answer starting at "BRAND BRIEF" and including all the headings. Return format Claude should expect: the headings above. Save to `brand/BRAND.md`, and put unverified claims in `docs/FACTS.md` as `[CHECK]`. Note the fact register in `studio/STATE.md`; unverified claims become `[CHECK]`.

## 01b: Logo and identity (`chatgpt/01b-logo.md`)

```
Using the confirmed brand brief in this conversation, create the logo for [brand name]. Spelling, language and market: [for example South African English, South Africa].

Part A: Give 3 clearly different logo directions as written briefs. For each: the idea and its meaning, logo type (wordmark, lettermark, symbol plus wordmark, emblem), shapes and style, how it works as a 16 px favicon, on a dark background and in one colour. Rules: simple and geometric, maximum 2 colours, no gradients, no thin lines, recognisable in black and white at small size, and different from clichés in [industry]. Wait for me to choose.

Part B: For my chosen direction, generate the logo as an image: the symbol and the name "[exact brand name, spelled exactly]" set in a clean, legible typeface, flat colours, centred on a plain white background with generous space, no shadows, no mockup. Then generate: (a) the symbol alone, (b) the full logo in solid black on white, (c) the full logo in solid white on a dark colour, (d) a square version for a favicon and social avatar. Check every image for spelling mistakes in the lettering and regenerate any that contain one.

Part C: List the exact colours used in the logo with HEX codes, and describe clear space, minimum size and 5 things never to do with the logo.
```

What to tell the user: download each image from ChatGPT (click the image, then the download arrow), then either put the files in the `brand/logo/` folder (give the full path) or drag them into this chat. Any file names are fine; Claude identifies and renames them (`logo-full`, `logo-symbol`, `logo-black`, `logo-white`, `logo-square`). Also ask them to paste ChatGPT's Part C text (logo colours with HEX codes, clear space, rules). Ask ChatGPT for a transparent PNG if available; if not, the white-background versions are fine for now. After import: look at each file, check spelling and small-size legibility, make favicon and web sizes. Offer to trace a simple logo to SVG if tools exist; otherwise tell the user a vector version can be requested from a designer later.

## 01c: Colour palette and fonts (`chatgpt/01c-palette-and-fonts.md`)

Write this file only after the logo is imported, so the logo's HEX codes can be filled in. Describe the industry as a short noun phrase, for example "niche perfumery online shop". What to tell the user to paste back: the whole answer, from "PALETTE TABLE" to the end of "ALTERNATIVES".

```
Using the approved brand brief and logo in this conversation, create the website colour system and fonts for [brand name]. Spelling, language and market: [for example South African English, South Africa]. The website is a premium [industry] website with light and dark sections, a large hero, buttons, links, forms, cards and a footer, with subtle gradients or glows behind hero images. Use the colours in my logo as the starting point: [HEX codes from the logo].

Answer in EXACTLY this format and nothing else.

## PALETTE TABLE
A table with columns: role, name, HEX, RGB, when to use. Include these roles: primary, primary-hover, secondary, accent, bg, surface, surface-dark, text, text-muted, text-on-dark, border, link, success, warning, error, focus-ring, glow-1, glow-2.

## CSS
One code block that begins with :root and defines these exact custom properties with HEX values only (no rgb, hsl or names): --color-primary, --color-primary-hover, --color-secondary, --color-accent, --color-bg, --color-surface, --color-surface-dark, --color-text, --color-text-muted, --color-text-on-dark, --color-border, --color-link, --color-success, --color-warning, --color-error, --color-focus-ring, --color-glow-1, --color-glow-2. If a dark mode is appropriate add a second block [data-theme="dark"] with the same names.

## CONTRAST
A table of every text-on-background and button pairing with the WCAG ratio and PASS or FAIL. Body text needs 4.5:1, large text and interface boundaries 3:1. Fix every FAIL before answering.

## USAGE
Percentage split of colours on a page, 5 do's and 5 don'ts.

## FONTS
Two Google Fonts (a heading font and a body font) with weights, the personality they give, the Google Fonts link, and a type scale for desktop and mobile (headline, section heading, sub-heading, body, small).

## ALTERNATIVES
Two shorter alternative palettes in the same CSS format.

If anything important is missing, ask me ONE clarifying question BEFORE you answer. Once you answer, the answer must contain only the sections above, in this format.
```

Import steps for Claude:
1. Save the whole answer to `brand/palette.md`.
2. Copy the CSS block into the project's token file (`css/tokens.css` for plain HTML or Astro, or the stack's equivalent) unchanged.
3. Run `node "${CLAUDE_PLUGIN_ROOT}/scripts/contrast-check.mjs" <token file>`.
4. If variables are missing or a pair fails, show the user the script's output and this fix prompt for ChatGPT, then stop and wait:

```
Using the approved palette in this conversation, fix only this problem: [paste the script's lines]. Change as few colours as possible, keep the mood, and resend the complete PALETTE TABLE, CSS and CONTRAST sections in the same format.
```

5. Save fonts to `brand/BRAND.md`. Never edit a HEX value, round a colour or add one. Missing roles go back to ChatGPT.

## Gate 1 checklist
Brand brief approved, logo files present and checked, palette imported and passing, fonts chosen, `studio/STATE.md` updated.
