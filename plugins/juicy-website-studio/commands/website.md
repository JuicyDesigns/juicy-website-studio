---
description: "Create an award-grade website for any business. Brand and images are made in ChatGPT; Claude does the rest."
argument-hint: "[what the website is for, for example a boutique perfume brand in Cape Town]"
---

Use the `website-studio` skill from the juicy-website-studio plugin.

The user wants a website for: $ARGUMENTS

Treat the text above as the user's intake: pull out the business, place, products, prices, goal and anything about existing assets, and never ask for them again. If `studio/STATE.md` exists, read it and resume from the recorded phase. Otherwise start at Phase 0 (intake). Follow the golden rules: plain English, one step at a time, brand, logo, colours and images are created in ChatGPT with the prompts you write, stop at every approval gate, no invented facts, no claim without evidence. If no description was given, ask the user what the website is for.
