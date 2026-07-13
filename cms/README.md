# HealthStrat Payload CMS

This is the fixed-Global Payload CMS app for the HealthStrat site.

Run locally:

```powershell
cd cms
npm install
Copy-Item .env.example .env
npm run dev
```

The Astro frontend can consume this CMS by setting `PAYLOAD_URL`, for example:

```powershell
$env:PAYLOAD_URL = "http://localhost:3000"
npm run build
```

Content is managed through fixed page Globals under the Website group:

- Site Settings
- Home Page
- About Us Page
- Our Expertise Page
- The five service page Globals
- Contact Us Page

Do not recreate the retired generic Pages collection or paste full-page HTML into Payload. The Astro frontend owns layout and routes; Payload owns structured content only.

Seed missing CMS content explicitly with:

```powershell
npm run seed:healthstrat-globals
```

The seed is idempotent and does not overwrite populated admin content.
