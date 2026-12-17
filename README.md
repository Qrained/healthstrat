![HealthStrat](https://raw.githubusercontent.com/Qrained/healthstrat/demo-personal/public/assets/img/healthstrat_logo_nav_text.png)

# HealthStrat Consulting

[![Astro 5](https://img.shields.io/badge/Astro-5-5729A8)](https://astro.build/) ![Payload CMS](https://img.shields.io/badge/Payload-CMS-111111) ![Next.js](https://img.shields.io/badge/Next.js-000000) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6) ![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020) ![D1 SQLite](https://img.shields.io/badge/D1-SQLite-10373B) ![R2](https://img.shields.io/badge/R2-Media-F38020)

A healthcare consulting website where visitors can explore services ranging from clinical governance to workforce development. Editors can update page copy, images and SEO fields in Payload CMS. Publishing a change triggers a rebuild of the public Astro site.

**[Open the live demo](https://healthstrat.nurarinaqistinah.workers.dev/)** · [Browse the demo branch](https://github.com/Qrained/healthstrat/tree/demo-personal) · [Review the CMS configuration](https://github.com/Qrained/healthstrat/blob/demo-personal/cms/src/payload.config.ts)

> This personal portfolio demo runs on the `demo-personal` branch. Contact forms and direct contact links are disabled. The CMS is for authorised editors only.

## My contributions

- Customised the website layout and tested navigation, service cards and page content across screen sizes.
- Connected Astro pages to Payload CMS so editors can manage shared settings and individual service pages.
- Configured separate Cloudflare Workers for the public website and CMS, with D1 for records and R2 for media.
- Troubleshot database schema and sign-in errors during deployment.
- Verified the publishing workflow by changing the homepage label from “Services” to “Our Services” in Payload and checking the live site.

## How publishing works

```mermaid
flowchart TD
  A[Editor updates the Home Page in Payload] --> B{Save or publish?}
  B -->|Save draft| C[Keep changes in the CMS]
  B -->|Publish| D[Deploy hook starts a Cloudflare build]
  D --> E[Astro requests published content from Payload]
  E --> F{Build passes?}
  F -->|Yes| G[Deploy updated static pages]
  F -->|No| H[Keep the previous site live]
```

Visitors load prebuilt pages. An editor can see **Published** in Payload while Cloudflare is still building the next version of the website.

## Explore the implementation

| Component | What to look for |
| --- | --- |
| [Homepage](https://github.com/Qrained/healthstrat/blob/demo-personal/index.html) | The service cards, audience sections and calls to action. |
| [Payload CMS](https://github.com/Qrained/healthstrat/tree/demo-personal/cms/src) | The collections, page globals and publishing logic behind the editor interface. |
| [Demo build](https://github.com/Qrained/healthstrat/blob/demo-personal/demo/build.mjs) | How the build selects CMS content, checks generated pages, removes tracking and disables enquiries. |
| [Worker configuration](https://github.com/Qrained/healthstrat/blob/demo-personal/demo/wrangler.jsonc) | How Cloudflare builds and serves the public demo. |

## Preview the frontend locally

From a fresh checkout, use the bundled content to explore the site without CMS credentials.

```sh
git clone --branch demo-personal --single-branch https://github.com/Qrained/healthstrat.git
cd healthstrat
npm ci
npm run dev:astro
```

Open the local URL printed by Astro. To check the default content, fallback behaviour and CMS field mapping, run `npm run test:payload-content`.

## Development approach

I used Codex and ChatGPT to assist with implementation and debugging. I customised the site, configured the Cloudflare deployment and tested the publishing workflow from the editor’s perspective.
