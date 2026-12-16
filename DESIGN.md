---
name: SwiftAI
description: A precise, folded-paper visual system that opens paths to SwiftAI products and AI writing.
colors:
  violet: "#5423a8"
  violet-deep: "#321069"
  paper: "#fff"
  paper-tint: "#f7f4ff"
  lilac: "#eae2fb"
  crease: "#c6b4eb"
  ink: "#211a2d"
  muted: "#564d63"
  line: "#ded8e8"
typography:
  display:
    fontFamily: "'Figtree Variable', 'Segoe UI', sans-serif"
    fontSize: "clamp(3.2rem, 6vw, 5.5rem)"
    fontWeight: 670
    lineHeight: 0.97
    letterSpacing: "-0.075em"
  body:
    fontFamily: "'Figtree Variable', 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "'Figtree Variable', 'Segoe UI', sans-serif"
    fontSize: "0.72rem"
    fontWeight: 680
    lineHeight: 1.3
    letterSpacing: "0.13em"
spacing:
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  2xl: "2.5rem"
components:
  primary-action:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    padding: "0.8rem 1.15rem"
    height: "3.25rem"
  fold-plane-active:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    padding: "clamp(1.5rem, 3vw, 2.5rem)"
  fold-plane-quiet:
    backgroundColor: "{colors.paper-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "clamp(1.5rem, 3vw, 2.5rem)"
---

# Design System: SwiftAI

## Overview

**Creative North Star: "The Open Signal"**

Each folded plane is a clear signal toward a real next step: exploring products or reading the AI journal. Paper-white fields, measured violet creases, and direct Figtree typography make the site feel editorial, precise, and optimistic without relying on generic startup patterns.

The visual language is structural rather than ornamental. Content stays factual, and empty product or journal collections remain explicit until approved material is available.

**Key Characteristics:**
- Connected folded planes guide visitors to distinct destinations.
- Violet carries the primary action; paper and lilac organize quiet surfaces.
- Navigation and calls to action use clear text with a consistent drawn arrow.
- Geometric details reinforce structure instead of imitating physical texture.

## Colors

The palette pairs confident violet with clean paper and restrained lilac planes.

### Primary
- **Signal Violet**: Primary actions, active product planes, and link emphasis.
- **Deep Signal Violet**: Display headings and the journal surface, where stronger contrast is needed.

### Neutral
- **Sheet White**: Main page ground and high-contrast action text.
- **Folded Paper**: Quiet fold planes behind supporting destinations.
- **Quiet Lilac**: Hover states and pale secondary surfaces.
- **Crease Lilac**: Thin borders and fold seams.
- **Fold Ink**: Main text on light surfaces.
- **Muted Grape**: Supporting copy on the paper ground.
- **Crease Line**: Low-emphasis separators and list rules.

**The Violet Signal Rule.** Reserve the strongest violet for an action or an active plane; use pale lilac and thin crease lines to carry secondary structure.

## Typography

**Display Font:** Figtree Variable, with Segoe UI and sans-serif fallbacks
**Body Font:** Figtree Variable, with Segoe UI and sans-serif fallbacks
**Label/Mono Font:** No separate mono face; fold identifiers use the body family.

**Character:** A clear, low-contrast sans keeps the headline expressive while staying easy to scan in product and editorial contexts.

### Hierarchy
- **Display** (weight 670, responsive clamp, tight leading): Home headline; use the largest scale only for the main introduction.
- **Headline** (weight 640, responsive clamp, compact leading): Main content-section titles.
- **Title** (weight 650, responsive clamp): Fold-plane titles and content-entry titles.
- **Body** (weight 400, 1rem base, 1.55 line height): Descriptions and long-form reading.
- **Label** (weight 680, 0.72rem, 0.13em tracking, uppercase): Fold identifiers only.

**The Direct Headline Rule.** Let the heading carry the hierarchy; do not add an eyebrow above it.

## Layout

Use a centered content width capped at 80rem. The home introduction and its two destination planes form one connected two-column fold on wide screens; below 760px, the planes stack into a single readable path. The masthead and content use narrower side gutters on mobile, with an additional compact-header adjustment below 380px.

Keep the first fold dominant but short enough that the following product heading begins within a typical desktop viewport. Use generous space between sections and tighter spacing within navigation, labels, and action groups.

## Elevation & Depth

The system is flat by design: no drop shadows or simulated paper texture. Depth comes from adjacent violet, white, and lilac planes, one-pixel crease borders, and clipped fold corners. Hover changes color and may lift an action slightly; reduced-motion preferences remove the transition rather than the state change.

**The Structural Depth Rule.** Use color planes and crease lines for separation; do not add shadows to suggest a physical sheet.

## Shapes

Prefer square-cornered surfaces and thin, precise borders. The signature shape is the clipped triangular corner on a fold plane; it signals a turn without becoming a decorative illustration. Focus outlines are the exception to the square surface language and remain clearly visible.

## Components

### Buttons
- **Shape:** Square-cornered, compact action surface.
- **Primary:** Violet fill with white text, generous horizontal padding, and a minimum 3.25rem height.
- **Hover / Focus:** Deep-violet hover with a small lift; retain a distinct 3px focus outline with offset.
- **Secondary:** Use a text link when a filled surface is not the primary action.

### Cards / Containers
- **Corner Style:** Square with a clipped triangular fold at the upper edge.
- **Background:** Active planes use violet; quiet planes use pale paper or lilac.
- **Shadow Strategy:** None; separate planes with crease borders and tonal contrast.
- **Internal Padding:** Responsive, aligned to the fold plane's content.

### Navigation
- **Style:** Wordmark at the leading edge and plain text links at the trailing edge.
- **States:** Links gain violet emphasis on hover and a visible keyboard outline on focus.
- **Mobile:** Preserve both primary destinations; tighten gaps before reducing text size.

### Signature Fold Plane
- A full plane is a real link with a visible title, descriptive copy, and a clear action cue. Keep the fold identifier separate from the title, and do not turn connected planes into a grid of interchangeable cards.

**The Action Cue Rule.** Keep arrow marks as decorative inline SVGs beside descriptive link text; the link's words remain its accessible name.

## Do's and Don'ts

### Do:
- **Do** keep product and journal paths equally discoverable from the home fold.
- **Do** preserve the empty state until reviewed content is published.
- **Do** use the shared Figtree family, violet palette, and crease-line geometry.
- **Do** keep every action keyboard reachable with a visible focus outline.

### Don't:
- **Don't** invent products, articles, customers, testimonials, or performance claims.
- **Don't** add an eyebrow above a heading or replace the fold with equal-size generic cards.
- **Don't** use gradients, drop shadows, or faux paper textures as decoration.
- **Don't** use text glyphs as icons; use the shared drawn SVG arrow.
