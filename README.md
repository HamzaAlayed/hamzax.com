# hamzax.com

Personal site of Hamza Alayed. Astro (static), English + Arabic (RTL), deployed on Cloudflare Workers Static Assets.

## Develop
```bash
npm install
npm run dev        # http://localhost:4321
```

## Content
- Site text (both languages): `src/i18n/ui.ts`
- Blog posts: `src/content/blog/en/*.md` and `src/content/blog/ar/*.md`
  Frontmatter: `title`, `description`, `date`, `lang` (`en`|`ar`), optional `draft: true`.
- Photo: `public/hamza.webp` · Share image: `public/og.jpg`

## Deploy
Pushing to `main` deploys via Cloudflare Workers Builds
(build: `npm run build`, deploy: `npx wrangler deploy`). Config: `wrangler.jsonc`.
