# ChatGPT image pack (handoff 2)

Run after Gate 2, so every image serves the approved concept, motion level and signature sequence. Write `chatgpt/02-image-pack.md` and `brand/images/MANIFEST.md`. Hand off in batches (hero first). One ChatGPT conversation for the whole pack so the style stays consistent.

## Honesty rules
- Real photographs of people, premises, products and finished work come from the client. Never use AI images as real staff, customers, venues, results, reviews or "before and after".
- AI images are for atmosphere, backgrounds, textures, abstract or conceptual scenes, depth layers and illustrations, and for product images only when the client supplies reference photos so the product is not misrepresented.
- AI-rendered lettering is unreliable. Keep generated images text-free, except the logo (check its spelling) and the social share image (proofread it).

## Step 1: Visual style bible (`ChatGPT`)
```
Act as a category-specific art director for [brand name], a [industry] brand. Using the approved brand brief, the palette ([HEX codes]) and the approved creative concept ([concept name and one-sentence thesis]), write a Visual Style Bible under 150 words that I will paste at the start of every image prompt: photography or illustration style, subject matter, lighting, colour treatment matched to the palette, lens and framing, depth of field, texture, mood words, casting and authenticity, and what to NEVER show (clutter, text, watermarks, harsh flares, fake logos, distorted hands or faces). Then reply only with the Style Bible.
```

## Step 2: Shot list and manifest (`ChatGPT`)
```
Using the Visual Style Bible, produce a shot list as a table with these columns: file name, page and section, purpose, composition and focal point, desktop aspect ratio, mobile crop, safe area for live text, REAL photo or AI-generated, and (for AI shots) a ready-to-paste image prompt that begins "Use the Visual Style Bible." Cover, as the concept needs: hero (desktop and a separate portrait mobile version), product or subject cut-out on a transparent background, three matching angles of the same subject for cross-fades, macro detail close-ups, three depth layers (background without a subject, middle subject layer, sparse foreground) with the same perspective and lighting, 2 atmosphere backgrounds (light and dark) that stay readable under white text, a consistent set of 6 icons, an image for each main section, and a social sharing image (1200 x 630) with its headline [exact text] baked in and spelled correctly. Name files in lowercase with hyphens, for example hero-desktop.png.
```
Claude turns the returned table into `brand/images/MANIFEST.md` (file name, size, usage, real or AI, status).

## Step 3: Generate in batches (`ChatGPT`)
Batch order: hero, cut-outs and angles, depth layers and backgrounds, section images, icons, social image. Template for each prompt:
```
Use the Visual Style Bible. [Subject and composition from the shot list]. [Aspect ratio]. Keep [safe area] empty for live text. Transparent background if you can; otherwise one flat plain [white/black] background with no gradient, no floor reflection and no props. No text, no watermark, no logos. 
```
Refinement lines: "Keep exactly the same image but [change one thing]." "Match the lighting and framing of the previous image exactly." "Make the left third calmer for text."

The user downloads each image and either puts it in `brand/images/` (give the full path) or drags it into the chat; any file name is fine, because Claude looks at each image, matches it to the manifest and renames it. Check generation limits: if ChatGPT slows, continue later; the manifest tracks status.

## Step 4: Consistency check (`ChatGPT`, upload all images)
```
Review these images as an art director. Do they look like one shoot or illustration set? List any that break consistency (lighting, colour temperature, perspective, detail, style), and give the exact change to make in the prompt to regenerate each so it matches.
```

## Claude's verification after import
For every file in the manifest: exists, correct name, ratio, transparent where required. Look at it. Flag spelling in any lettering, distorted details and inconsistent style, with the prompt fix. For parallax or cross-fades, confirm layers align; if they do not, use a single image instead of mismatched layers. For true product rotation, ask the client for real video or 3D assets; separately generated angles never match exactly.

Then prepare: AVIF and WebP variants, width and height set, `srcset` and `sizes`, do not lazy-load the main (LCP) image, lazy-load the rest, meaningful alt text (empty alt for decoration), and a real 1200 x 630 social image. Report original and final sizes.

## Gate 3 checklist
All manifest images present, checked, consistent, user approved, real-photo gaps listed for the client.
