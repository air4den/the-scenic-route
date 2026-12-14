# The Scenic Route

A personal travel blog built with Astro, Markdown, and MDX.

## Local development

Use Node.js 22.23.4 or later. Run these commands from the project root.

```sh
npm ci
npm run dev -- --background
```

Manage the dev server with `npm run dev -- status`, `npm run dev -- logs`, and `npm run dev -- stop`.

Run `npm run build` to generate the static site in `dist/`. Run `npm run preview` to serve that build locally.

## Content

- Add Markdown or MDX posts to `src/content/posts/`. A post such as `mount-timpanogos.md` appears at `/mount-timpanogos/` and in the list at `/posts/`.
- Set each post's title, description, publication date, and hero image in its frontmatter. Tags create listings at `/tag/<slug>/`.
- Edit `src/data/destinations.ts` and `src/data/national-parks.ts` to curate the directory pages. The dev server also shows sample cards for layout previews.

The site started from Astro's blog template, which credits [Bear Blog](https://github.com/HermanMartinus/bearblog/).
