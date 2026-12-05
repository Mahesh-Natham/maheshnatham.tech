# Durga Mahesh Natham | Engineering portfolio

Next.js App Router portfolio with an editorial homepage, six project case studies, three journal articles, research, and contact information. The deployed output is static HTML, CSS and JavaScript. Illustrations are decorative; they are not measurements or photographs.

## Preview

Install Node.js 24 and run these commands in a local folder (not a Google Drive-synced mount):

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To preview the artifact GitHub Pages will actually serve, use:

```sh
npm run build
npm start
```

`npm run check:export` checks the exported pages, files, internal links, canonical URLs and sitemap. It needs Python 3.

## Update the content

- `src/content/site.ts`: title, bio, contact and research entries. The personal phone and original CV are intentionally not included in the release. Only add a public version of the CV after reviewing it.
- `src/content/projects.ts`: project cards and case studies. Review results and publication statuses before making them public.
- `content/blog/`: journal entries. MDX is executable at build time. Only accept trusted, reviewed content. A post marked `draft: true` is not exported, but its source is still visible if committed to a public repository.
- `public/images/`: share image and any public project photos you add. PNG and WebP are supported; keep photos optimized.

## GitHub Pages

Canonical site: https://www.maheshnatham.tech/. GitHub Actions installs the pinned dependencies, builds and tests the static export, then deploys out/ on pushes to main. Keep Pages configured for GitHub Actions and the custom domain set to www.maheshnatham.tech. No repository source is needed to serve the static site.

The pre-release Vite code is preserved in the backup-before-portfolio-20261205 branch. That old workflow published source instead of a compiled site; it is a source backup, not a working deployment.
