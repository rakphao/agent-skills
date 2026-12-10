# Presentation engine contract

## Markup

Copy `assets/starter/index.html`, `presentation.css`, and `presentation.js` into the output directory. The CSS/JS are self-contained; no package manager, framework, or network connection is required. Each slide is a direct child of `#deck`:

```html
<main id="deck" aria-label="Presentation">
  <section class="slide" data-section="Introduction" data-title="Why this matters">
    <h1>Why this matters</h1>
  </section>
  <section class="slide" data-section="Main argument" data-title="Key evidence">
    <h2>Key evidence</h2>
  </section>
</main>
```

Supply short `data-section` and `data-title` for every slide; titles fall back to the first heading. The engine numbers slides automatically and builds the interactive contents grouped by adjacent sections. Preserve the shell IDs and data-action buttons from the starter, and translate labels, accessibility strings and document language to the audience's language. A deck with no slides is invalid.

## Customize

- The default slide canvas is 1920×1080 CSS pixels, scaled to the available screen while preserving 16:9. Use the canvas for content layout; define separate content styling and typography, not fixed screen-relative units.
- CSS custom properties in the theme block control background, slide surface, chrome and accent. The controls sit outside the canvas, visually independent of the slide. Preserve control visibility/contrast and adequate touch targets.
- Keep the engine's layout, accessibility, navigation and print behavior; adapt chrome placement/theme if the brief requires a different experience.
- Local files and static HTTP are supported. Bundle media, fonts and scripts; avoid implicit external references. Interactive live demos are optional, not required for the main narrative.
- Use `data-title`, section labels and document title that make sense independently. Use links for necessary references; preserve native keyboard behavior in interactive slide controls.

## Controls

| Action | Input |
|---|---|
| Next | Right, Down, Space, Enter, PageDown |
| Previous | Left, Up, Backspace, PageUp |
| First / last | Home / End |
| Contents | T or M; select an entry; Escape closes |
| Fullscreen | F or control button, where supported |
| Direct slide | URL hash `#12` (one-based), back/forward |
| Touch | Horizontal swipe; tap controls |

The floating controls display the current/total slide, auto-hide after inactivity, wake on interaction, and stay visible while focused. The progress bar follows the current slide. Contents lists the current slide and can be used with keyboard or pointer. Print CSS shows every slide in order, hides chrome and uses a fixed 16:9 page.

## Verification

Use a temporary local deck or actual file URL in a browser with the available tooling. Test first/last boundaries, click and keyboard next/previous, progress and page count, contents open/close/click, valid and invalid hashes, resize, fullscreen (where permitted), touch and offline. Check no unexpected network requests or console errors. Inspect every slide, not just titles. When exporting PDF via Chromium use `preferCSSPageSize: true` and `printBackground: true`; confirm the PDF page count and page geometry. Browser PDF generation may require the available browser CLI or Playwright; do not silently claim export succeeded.

If the deck contains embedded interactive media or forms, verify their keyboard interactions separately and ensure a useful printable fallback.
