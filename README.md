# opendigitalgallery

The code behind [opendigitalgallery.com](https://opendigitalgallery.com): a poster gallery with frames, photo prints, custom requests and gifting, plus a wall designer that lays out gallery walls at real centimeter scale and exports them as a PDF.

## Stack

- Next.js 16 (App Router) and Tailwind CSS 4
- three.js for the wall designer
- Hosted on Cloudflare Workers through [OpenNext](https://opennext.js.org/cloudflare)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Next.js production build |
| `npm run cf:build` | Builds the Cloudflare Worker into `.open-next/` |
| `npm run cf:preview` | Builds the Worker and runs it locally with Wrangler |
| `npm run cf:deploy` | Builds and deploys the Worker by hand (normally not needed) |
| `npm run add-poster` | Adds a new poster to the catalog |
| `npm run image-variants` | Generates the image sizes for poster photos |

## Deploys

Every push to `main` is built and deployed by Cloudflare Workers Builds. The result shows up as the **Workers Builds: opendigitalgallery** check on the commit. Worker settings live in `wrangler.jsonc` and `open-next.config.ts`; cache headers for static files are in `public/_headers`.

After a production build, `scripts/notify-indexnow.mjs` pings IndexNow with the sitemap URLs.

## Instagram

`.github/workflows/instagram.yml` posts the next poster as a Reel and a Story by running `scripts/instagram-post.ts`. The Cloudflare Worker in `workers/instagram-cron` starts it every 12 hours (07:17 and 19:17 Istanbul time); it needs a `GITHUB_TOKEN` secret with Actions write access to this repo. It needs the `META_ACCESS_TOKEN` repository secret. Run the workflow by hand from the Actions tab; the `dry` input prints what would be posted without posting.

## Routes

- `/` home page
- `/posters` poster catalog
- `/cerceveler` frames
- `/fotografini-bastir` photo prints
- `/ozel-istek` custom requests
- `/hediye` gifting
- `/rehber` guides
- `/app` full-screen wall designer
