# Issue #1: Set up the website with Astro and GitHub Pages

## Outcome

Create a polished, responsive SwiftAI homepage in Astro, establish a content-ready static-site structure, and configure GitHub Actions to publish builds to GitHub Pages. Keep the structure compatible with a future Vercel static deployment.

## Acceptance criteria

- [x] Astro site builds successfully and has documented local development/build commands.
- [x] GitHub Pages project-site URL and base path are configured correctly.
- [x] GitHub Actions builds pull requests and deploys on pushes to the default branch.
- [x] README explains local preview/build and the required Pages source setting.
- [x] Purple/white homepage introduces SwiftAI and gives potential customers and the tech community useful paths.
- [x] Avoid invented products, articles, customers, testimonials, or performance claims.
- [x] Production build and focused browser checks pass.
- [ ] Observe a successful GitHub Pages deployment after merge to `main`.

The Impeccable comp phase remains open. The user authorized a code-led implementation after image generation was unavailable; no comp was generated or approved, and the gate is not recorded as passed.

## Implementation slices

1. Establish confirmed product context and project checks.
2. Scaffold Astro, shared page shell, and responsive homepage.
3. Configure GitHub Pages workflow and document setup.
4. Build and verify the site at mobile and desktop sizes.

## Design contract

- Mode: Persuade.
- Visitors: potential customers exploring products; technology community members looking for AI updates.
- Goal: orient both audiences and make product discovery and editorial updates equally clear.
- Constraint: only the SwiftAI identity, AI technology-company context, and purple/white theme are confirmed. No approved products or proof points are available, so content must not imply specifics.
- Responsive and keyboard accessible; static-first with no unneeded client-side JavaScript.
