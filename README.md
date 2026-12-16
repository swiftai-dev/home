# SwiftAI

The SwiftAI website is a static Astro site. It builds locally and deploys to GitHub Pages from `main`.

## Local development

Requires Node.js 22.23.4 or newer.

```sh
npm ci
npm run dev
```

Astro prints the local preview URL. To create and preview a production build:

```sh
npm run build
npm run preview
```

## Content

Copy the `_template.md` in `src/content/products/` or `src/content/journal/`, rename it to a URL-friendly slug, and replace its frontmatter and body with approved content. Keep `draft: true` until the entry is ready to publish. Astro validates entries against `src/content.config.ts`, and published entries become static pages.

## GitHub Pages

The GitHub Actions workflow builds the `swiftai-dev/home` project site with `https://swiftai-dev.github.io` as its site URL and `/home` as its base path.

In the repository's **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**. Pull requests targeting `main` build and test without deploying. Pushes to `main` deploy; manual runs publish only when started from `main`.

## Other static hosts

For a root-domain deployment, set `SITE_BASE_PATH=/` and `SITE_URL` to the canonical site URL in the host's build environment. The defaults remain configured for GitHub Pages.
