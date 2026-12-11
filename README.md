# Juicy Website Studio

A Claude Code plugin by Juicy Designs. Tell Claude **"create me a website for [any business]"** and it runs a complete agency workflow: strategy, award-level research, three creative concepts, Apple-style morphing motion, build, SEO, conversion, testing and launch checks, then prepares an awards submission kit.

The brand, **logo, colour palette, fonts and every image are created in ChatGPT**. The plugin writes the ChatGPT prompts for you, tells you exactly what to paste where, and imports the results back so Claude can build with them. Claude never invents your colours or logo.

## Install

In Claude Code, type these two lines (one at a time):

```
/plugin marketplace add JuicyDesigns/juicy-website-studio
/plugin install juicy-website-studio@juicy-website-studio
```

Then close and reopen Claude Code. Requirements: Claude Code, a ChatGPT account (image generation limits apply), and Node.js LTS (used for the colour contrast check and for previews). A browser tool such as Playwright is strongly recommended so Claude can look at the real pages:

```
claude mcp add playwright -- npx -y @playwright/mcp@latest
```

## Use

Open an empty folder in Claude Code and say, in your own words:

> Create me a website for a boutique perfume brand in Cape Town.

Or use the command: `/juicy-website-studio:website a boutique perfume brand in Cape Town`.

## What happens

| Step | Who | What you do |
| --- | --- | --- |
| 0 Intake | Claude | Answer a few short questions |
| 1 Brand | **ChatGPT** | Paste 3 prompts Claude gives you: brand strategy, logo, colour palette and fonts. Paste the answers back. Claude checks the colours for accessibility |
| 2 Research | Claude | Reviews your category and Awwwards-level sites |
| 3 Concepts | Claude | Builds three different concept prototypes; you choose one |
| 4 Images | **ChatGPT** | Paste the image prompts Claude gives you, save each image with the file name shown |
| 5 Build | Claude | Design system, home page, then the rest, with Apple-style morphing motion where the category suits |
| 6 Audit | Claude | Anti-AI and award-craft audit with real screenshots |
| 7 SEO and conversion | Claude | Search structure, content, bookings, purchases, enquiries or sign-ups |
| 8 Launch gate | Claude | Browser tests, accessibility, performance, security, privacy, deployment checks |
| 9 Awards kit | Claude | Case study, credits, screenshots and an honest readiness score. You submit it yourself |

Claude stops and waits for your "approved" at each gate. It never deploys, changes DNS, spends money or submits to an awards site without your permission.

## Commands

| Command | Purpose |
| --- | --- |
| `/juicy-website-studio:website` | Start or resume a website project |
| `/juicy-website-studio:brand-pack` | Rewrite the ChatGPT brand prompts |
| `/juicy-website-studio:import-brand` | Import ChatGPT's brand, logo and palette and run the contrast check |
| `/juicy-website-studio:image-pack` | Write the ChatGPT image prompts and file manifest |
| `/juicy-website-studio:import-images` | Check saved images against the manifest |
| `/juicy-website-studio:audit` | Anti-AI design and award-craft audit |
| `/juicy-website-studio:launch-check` | Evidence-based launch gate |
| `/juicy-website-studio:awards-kit` | Awards submission kit for a live site |

## Optional companion skills

Website Studio works alone. If you install these, it will use them as leads and reviewers (verify each project's README first; commands were not all tested by us):

```
/plugin marketplace add pbakaus/impeccable
/plugin install impeccable@impeccable
/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill
/plugin install frontend-design@claude-plugins-official
/plugin marketplace add Leonxlnx/taste-skill
/plugin install taste-skill@taste-skill
/plugin marketplace add nutlope/hallmark
/plugin install hallmark@hallmark
/plugin marketplace add addyosmani/web-quality-skills
/plugin install web-quality-skills@addy-web-quality-skills
/plugin marketplace add obra/superpowers
/plugin install superpowers@superpowers-dev
```

## Honest limits

- ChatGPT makes still images, not matching rotation frames. For a true scroll-to-rotate product effect, the client supplies real video or 3D assets.
- AI lettering in images can be misspelled; the plugin tells you to check logos and share images.
- Real photographs of people, premises and products should come from the client. Do not present AI images as real staff, customers or results.
- No plugin can guarantee an award, ranking or legal compliance. Awards have their own judges, rules and fees; regulated industries need professional review of required wording.

## Maintainers

`plugins/juicy-website-studio/skills/website-studio/SKILL.md` is the workflow; `references/` holds the prompts, playbooks and checklists; `scripts/contrast-check.mjs` validates the palette. Validate with `claude plugin validate .` before releasing.

## Licence

MIT. See `LICENSE`.
