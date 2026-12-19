---
type: Project Note
title: Personal profile page
description: Content, behavior, and local opening instructions for the responsive profile page.
tags: [profile, html, frontend]
timestamp: 2026-12-19T11:29:05Z
---

# Personal profile page

The project page is [index.html](../index.html), a standalone responsive profile card. It uses inline CSS and JavaScript and has no external dependencies.

## Content

- Name: Abhinav Borah
- Role: Software Engineer · AI/ML Engineer
- Skills: Python, React, Kubernetes

The name and role are based on the provided resume. The skill labels are selected from skills and experience listed there.

## Behavior

The page stacks the profile card on narrow screens and uses a two-column card on wider screens. The theme toggle starts from the saved preference or the device color preference and stores later choices in local storage.

## Open locally

Open `index.html` in a browser using Finder, or use the browser's **File → Open File** command.

See the [session trace](./session_trace.md) for implementation and validation notes.

## Addendum — 2026-12-19

The page uses [styles.css](../styles.css), [script.js](../script.js), and the optimized [portrait](../assets/me-professional.webp). The source photo was 800 × 800 PNG at about 1 MB; the WebP is 800 × 800 and about 51 KB. Typography uses Playfair Display for the name and Bricolage Grotesque for interface text, with system fallbacks if Google Fonts cannot load.

Accessibility review covers WCAG 2.2 AA checks implemented in the source: semantic headings, alternative text for the portrait, a keyboard-operable theme button with visible focus, 44 px minimum button height, responsive reflow, reduced-motion support, and text color contrast. Checked theme text pairs exceed 4.5:1. This is a source-level check, not a full WCAG conformance claim; rendered browser and assistive-technology testing remains outstanding because local-file browser access is blocked.

References: [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [Understanding Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum).

## Addendum — 2026-12-19

The current color tokens follow the [Gruvbox palette](https://github.com/morhetz/gruvbox): warm paper and orange accents in light mode, charcoal surfaces and yellow accents in dark mode. The card links to [abhinavborah.com](https://abhinavborah.com), [GitHub](https://github.com/abhinavborah), and [LinkedIn](https://www.linkedin.com/in/abhinavborah/).

On fine-pointer devices, pointer position applies a small card tilt. The card returns to neutral with a cubic Bézier easing curve. Reduced-motion preferences disable the tilt. Tested theme and link text pairs remain above 4.5:1 contrast in both themes.

## Addendum — 2026-12-19

A visual cleanup removed repeated name captions, decorative separators, skill pills, and outbound-link arrows. The role and skills now read as plain text, and the pointer tilt is capped at 2.5 degrees. The theme control remains a text-labeled button; no extra icon assets were needed.

The design review used Taste's portfolio guidance, Impeccable's critique/audit principles, and StageShow's static-card framing guidance without importing its React kit. Browser screenshot review remains blocked by local-file URL policy.

## Addendum — 2026-12-19

The latest pass replaces the earlier text-only card with a compact two-sided social profile card. The name has no trailing period, the role sits below it, the portrait is larger, and the inset cover uses a smooth CSS accent gradient with subtle grain. The skill and link rows use edge-to-edge hairlines with more vertical room. The Details button flips the entire bordered card in 420 ms and keeps the hidden face inert. Its label stays fixed.

The light and dark Gruvbox themes use five validated accents: orange, aqua, blue, purple, and red. Theme and accent load synchronously from `script.js` in the document head and persist in local storage; invalid accent values fall back to orange. The theme icons use inline Phosphor Bold Sun and Moon Stars paths. The Details, theme, profile-link, and skill icons have small Bézier-eased hover or state animations. The outer card wrapper handles mouse-only tilt. Reduced motion disables tilt and the accent sweep while leaving a short crossfade for the faces.

Playwright on a local HTTP server checked widths of 320, 360, 375, 768, and 1440 px with no horizontal overflow; the role wraps at its separator at 320 px. Keyboard checks confirmed the Details button flips both ways and the inert hidden face cannot receive focus. Theme and accent survived reloads, and a stored invalid accent was rejected. Contrast was checked for all 10 accent/theme combinations against the card face: text and selected marks were at least 4.59:1. Reduced-motion behavior and the one-shot 1.6-second accent sweep were checked. The page reported no console errors.

Prettier, html-validate, Stylelint, ESLint, and `node --check` passed. These are source and browser interaction checks, not a full WCAG conformance audit. The previous notes about blocked browser rendering describe earlier sessions; the local-server browser check now passes.

The Moon Stars glyph is the Phosphor Bold variant listed in the [Phosphor icon pack](https://downloadicons.com/icons/ph/moon-stars-bold/).

## Addendum — 2026-12-19

The final visual pass shortened the card flip to 420 ms, used a circular two-arrow Phosphor icon on Details, extended the skill and profile separators to the card edge, and added restrained icon motion. The name is 38 px at its desktop maximum and the portrait ring is 100 px. Aqua was shifted to teal and blue was made bluer in dark mode.

The final measured text and selected-mark contrast ratios are: orange 5.56:1 light and 4.59:1 dark; aqua 4.74:1 and 6.31:1; blue 6.00:1 and 5.37:1; purple 6.12:1 and 5.84:1; red 7.83:1 and 4.80:1. Both sides fit without horizontal overflow at 320 px. Final formatting and lint checks passed.

## Addendum — 2026-12-19

Replaced the portfolio link's detailed globe with [Phosphor Globe Simple Bold](https://downloadicons.com/icons/ph/globe-simple-bold/), which reads more clearly at the small link-icon size. A local Playwright screenshot showed the simpler glyph; the page had no console errors, and Prettier plus HTML validation passed.

## Addendum — 2026-12-19

Reduced the name from 700 to 600 weight and from a 38 px maximum to 36 px, with a slightly more open line height. This keeps the name prominent while bringing it closer to the role and bio. The shadow now uses one softer layer in each theme, which removes the tight overlapping edge that made the dark shadow look banded. Pointer tilt is capped at 1.2 degrees and transitions in 180 ms; there is no blur filter in the CSS. The apparent blur while the pointer moves came from browser resampling during the whole-card 3D transform.

The design review followed Taste's advice to avoid oversized headings and use weight and color for hierarchy, and StageShow's advice to keep a static card's hierarchy quiet and judge the full silhouette. The locally installed Impeccable skill is a one-time design-context setup skill, so I used its audit-first approach without running its setup or writing unrelated project configuration.

Playwright checked widths 320, 360, 375, 768, and 1440 px with no horizontal overflow. The maximum pointer tilt measured about 1.2 degrees and returned to neutral. The full card flip still worked and kept the hidden face inert. Both theme shadows were inspected, the name rendered at weight 600, and the browser reported zero errors or warnings. This pass did not rerun the contrast matrix because it changed no text or accent colors.

The portrait ring is now 120 px, up from 100 px, to give the profile photo more visual weight alongside the name and card. Playwright rechecked the same five viewport widths; the portrait measured 120 px at each, with no horizontal overflow. A 375 px screenshot showed the larger portrait and existing text wrapping within the card.

The portrait ring was then shifted 8 px left within the card. Playwright checked its 23 px inset and 120 px diameter at 320 px and 375 px; neither viewport has horizontal overflow. The next pointer-motion adjustment is pending a choice between retaining tilt or prioritizing a perfectly crisp moving image.

## Addendum — 2026-12-19

Kept pointer-driven card motion without the perspective tilt: the outer wrapper now moves up to 3 CSS px using a 2D translation snapped to device-pixel increments. The soft shadow follows the pointer as well. The image itself has no transform or filter, and the translation has no animation transition that could put it between pixel positions. Reduced-motion preference disables pointer movement. This follows Chromium's notes on pixel alignment and Chrome's guidance against fixed bitmap caching for transform motion: [Chromium pixel snapping notes](https://chromium.googlesource.com/chromium/src/+/master/third_party/blink/renderer/core/paint/README.md), [Chrome composited layer guidance](https://developer.chrome.com/blog/re-rastering-composite).

Increased skill icons to 28 px and link icons to 24 px, with 84 px skill cells and 58 px link cells to retain spacing. Playwright measured no horizontal overflow at 320, 360, 375, 768, and 1440 px. At 375 px, it confirmed a pixel-aligned 2D card move, no image transform or filter, shadow movement, and reset on pointer leave. Reduced motion disabled pointer movement when enabled before page load. Keyboard flip continued to toggle both faces and set `inert` on the hidden face. The browser reported no console errors or warnings.

## Addendum — 2026-12-19

After reviewing the pixel-snapped translation, the user asked to restore the earlier 3D tilt and accepted brief rendering softness while the card is angled. The wrapper again applies mouse-only perspective rotation, capped at 1.8 degrees, with a 180 ms Bézier transition; it returns to an untransformed state on pointer leave. The photo has no CSS blur filter. Browser interpolation during perspective transforms can still soften the image and text while angled; no reliable cross-browser CSS fix was found. Sources: [WebKit report on blurry text with 3D rotation](https://bugs.webkit.org/show_bug.cgi?id=278043) and [Chrome compositing guidance](https://developer.chrome.com/blog/re-rastering-composite).

Playwright confirmed pointer tilt at 320, 360, 375, 768, and 1440 px without horizontal overflow. At 375 px, the card reached about 1.7 degrees at the sampled pointer location, reset to no transform on leave, and used no CSS blur filter on the portrait. Keyboard flip still worked with the hidden face inert. Reduced motion disabled tilt, and the browser reported zero errors and warnings.

## Addendum — 2026-12-19

Moved the optimized portrait into `assets/` and updated the page source. Added lossless WebP light and dark overviews in the same directory and a short root README with the previews and local opening instructions.

## Addendum — 2026-12-19

The back-face accent legend keeps “Accent” in the neutral text color and displays the selected color name beside it in the active accent color. The name updates when a radio is selected and announces through a polite live region. Playwright selected all five accents, confirmed the displayed names, checked reload persistence and invalid-value fallback to Orange, and verified no horizontal overflow at 320 px or 375 px. The browser reported zero errors or warnings. No palette values changed.
