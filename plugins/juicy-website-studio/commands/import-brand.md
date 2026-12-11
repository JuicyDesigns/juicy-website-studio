---
description: Import and validate what ChatGPT produced for the brand, logo, colours and fonts.
argument-hint: "[paste ChatGPT's answer here, or say the logo files are saved]"
---

Use the `website-studio` skill, Phase 1 import and validate. The user is bringing back ChatGPT output:

$ARGUMENTS

Identify which part this is (strategy and voice, logo, or palette and fonts). Save it to `brand/`, create or update the token file, and for a palette run `node "${CLAUDE_PLUGIN_ROOT}/scripts/contrast-check.mjs" <token file>`. Never alter a colour yourself: if a variable is missing or a pair fails, give the user a short fix prompt for ChatGPT. Check logo files exist in `brand/logo/`. Update `studio/STATE.md`, then give the next step.
