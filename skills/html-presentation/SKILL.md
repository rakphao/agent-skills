---
name: html-presentation
description: Create professional, offline-capable HTML slide decks for any audience or subject with an interactive presentation shell (progress, keyboard navigation, floating controls, section contents, fullscreen and PDF export). Use for HTML presentations, lectures, workshops, research talks, pitches, briefings, reports and demonstrations. Honor explicit PowerPoint, Google Slides or other format requests instead.
---

# HTML Presentation

Deliver a polished, audience-appropriate slide deck that can be presented continuously with Next, not merely a slide outline. Keep **content and visual identity** independent from the reusable **presentation engine**.

## 1. Establish the brief

Use the user's purpose, audience, duration, sources and brand or reference deck. Resolve routine design choices yourself; ask only when an unresolved fact or decision blocks a useful deck. Ground claims in the supplied evidence; mark important unknowns instead of inventing facts, metrics or approval status.

Select the narrative for the occasion. A lecture needs learning objectives, explained concepts and examples; a research talk needs question, evidence, findings and limitations; a pitch needs problem, value, proof and next action; a workshop needs context, shared understanding and decisions. Use journeys and actual screen captures where a demo is part of the brief. Never require a project, software interface, or particular narrative structure for other types of talks.

## 2. Design the deck

Choose a deliberate visual direction suited to the material: corporate editorial, academic, technical, expressive or another appropriate direction. Use a consistent grid, typography, color, contrast and spacing. Create varied compositions for titles, explanations, figures, comparison and transitions; favor readable charts, images and diagrams over decorative furniture. One primary idea per slide; use as many slides as the story merits within the allotted time. Do not shrink content to fit an arbitrary page count. Use informative titles and legible labels.

Use local assets and licensed fonts; retain provenance when relevant. In screen-based demonstrations, use real screenshots when available, crop/zoom to readable details and highlight the actual UI. Mark illustrative or simulated material as such. Avoid live tab switching when screenshots can tell the story.

## 3. Build using the reusable engine

Copy the files from [assets/starter/](assets/starter/) into a new deck directory. Keep `presentation.js` and `presentation.css` as the shell. Replace the example slides, title, language, theme tokens and deck content; add a separate content stylesheet or assets as appropriate. Read [engine contract](references/engine.md) for markup, customization, and checks. The starter is intentionally neutral; it is not a visual template to repeat on every deck.

Default deliverables: `index.html`, its local assets and an offline PDF backup when the available tools support rendering. Include succinct presenter notes or a script when requested or helpful for a live talk. Respect explicit delivery formats and constraints.

## 4. Quality gate

Run the actual deck at 1920×1080 and a smaller viewport (e.g. 1440×810); inspect every slide visually (contact sheet + full-size problem slides), fix clipping, tiny text, poor contrast and broken assets. Verify keyboard, controls, section contents, progress, hash navigation, fullscreen and touch where supported. Check offline load without network requests and verify the PDF shows one complete slide per page in order. If a capability cannot be tested in the current environment, report it as unverified. Use installed browser/print tools rather than requiring a new dependency unnecessarily.

Return the deck path, how to open it, slide count, PDF or its real limitation, and relevant verification results. Do not publish or modify unrelated projects unless requested.
