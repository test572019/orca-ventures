# Orca Ventures Redesign — Design Direction

## Reference Ground Truth

The redesign should follow the visual language of [RA International Services](https://rainternationalservices.com/) as the ground-truth reference: a full-bleed photographic or video-led hero, minimal fixed navigation over media, editorial uppercase typography, strong dark overlays for readability, a warm off-white content field, and clear transitions between visual chapters. The adaptation keeps Orca Ventures’ own navy / red identity and its four operating divisions while borrowing the reference’s sense of scale, restraint, and remote-environment storytelling. This is an inspired redesign, not a pixel-for-pixel copy.

## Chosen Direction: Cinematic Field Manual

### Design Movement
Contemporary editorial brand systems influenced by documentary film title cards, industrial wayfinding, and premium infrastructure annual reports.

### Core Principles
1. **Media carries the first impression.** Use large, cinematic stills and an ambient hero video treatment so the site feels like a moving field report rather than a brochure.
2. **Navigation stays quiet and useful.** Keep the header light, fixed, and legible over the hero; let active states and a single accent color provide orientation.
3. **Content arrives in chapters.** Alternate deep navy panels, mineral-white editorial surfaces, and image-led breaks to create a measured reading rhythm.
4. **Precision over decoration.** Use hairline rules, compact mono labels, asymmetry, and generous breathing room instead of rounded-card repetition or ornamental gradients.

### Color Philosophy
Orca navy (#071A2D) is the structural ground: dependable, technical, and deep enough to support cinematic media. Signal red (#D64032) is reserved for actions, active rules, and key words so it reads like a site marker in difficult terrain. Mineral (#F1EEE8) is the light field for readable editorial content, while steel (#A8B1B8) supports metadata and secondary wayfinding. The colors should feel industrial and human, not glossy or corporate-blue.

### Layout Paradigm
Use a vertical field-report composition with wide, edge-to-edge media chapters and offset content rails. Major sections should alternate between full-bleed images, left-anchored copy, and a persistent right-hand index or location marker. Avoid repeatedly centering every section; the page should feel like a guided expedition through capability and place.

### Signature Elements
- A small square Orca mark with a directional notch, used as a visible header anchor and favicon.
- Red field coordinates / chapter labels with thin rules and compact mono typography.
- A vertical progress rail with numbered sections and subtle active-state movement.

### Interaction Philosophy
Interactions should feel like physical wayfinding: concise, responsive, and easy to understand. Navigation reveals should slide from the edge, buttons should move only a few pixels, and cards should respond with image scale and color shifts rather than exaggerated shadows. Scroll-linked progress should reinforce where the visitor is in the story without hijacking the page.

### Animation
Use short ease-out transitions for menu, button, and image hover states. Entrance reveals may use opacity and a 16–24px upward translate, staggered by 50ms. The hero video should use a slow, barely perceptible scale drift and a muted loop. Respect `prefers-reduced-motion` by disabling non-essential movement and keeping the hero as a still image fallback.

### Typography System
Use **Barlow Condensed** for display headlines and **IBM Plex Sans** for body copy, with **IBM Plex Mono** for chapter labels, metadata, and navigation. Headlines are uppercase, tightly set, and allowed to wrap in dramatic blocks. Body copy stays between 16px and 19px with a controlled measure. Navigation and labels are compact, uppercase, and tracked without becoming difficult to scan.

### Brand Essence
Orca Ventures is the execution partner for complex construction, steel, trade, and real-estate work across North America and the Middle East — differentiated by one operating standard across four practical divisions.

Personality: **capable, direct, grounded**.

### Brand Voice
Headlines are declarative and active. CTAs sound like clear next steps rather than sales language. Microcopy is concise, specific, and occasionally geographic.

Example lines:
- “Built where the brief gets difficult.”
- “See the operating standard behind the work.”

### Wordmark & Logo
Use a compact geometric Orca symbol: a square frame interrupted by a diagonal notch that suggests both an “O” and a directional arrow. Pair it with the ORCA VENTURES wordmark in a condensed uppercase face, but keep the symbol independent so it can stand alone in the nav and favicon.

### Signature Brand Color
**Signal red — #D64032.** It should appear sparingly, like a field marker: on the active nav state, key words, rules, chapter numerals, and primary actions.

## Implementation Notes

Use the archive’s existing content as source material for routes including home, about, services, construction, steel, trade, real estate development, brokerage, government contracting, team, and contact. The first release will prioritize a highly authored homepage with responsive internal routes that share the same field-report shell. Where the archive does not include usable local media, use licensed remote image URLs plus generated brand assets, keeping large media outside the project directory and referencing hosted asset paths in the app.
