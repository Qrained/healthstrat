# HealthStrat Section Payload CMS Design

## Goal

Replace the current generic Payload `Pages` CMS pattern with fixed section-based Payload Globals that map directly to the current HealthStrat frontend content, while preserving the existing Astro static frontend layout and visual output.

## Approaches Considered

Recommended: fixed Payload Globals plus server-side stable identifier mapping for the current legacy HTML. This fits the existing repo because the frontend is static Astro rendering root HTML files, not a componentized React page tree. It keeps layout and CSS untouched, gives editors clear page/section fields, and avoids a full visual rewrite.

Alternative: rewrite all nine public pages as Astro components with direct property bindings. This would produce cleaner component data flow, but it carries a much higher visual-regression risk and would blur the requirement to keep the current site visually identical.

Alternative: keep the existing generic `Pages` collection and improve editable regions. This is rejected because the brief explicitly disallows generic page collections, generic slots, DOM-index fields, and unrestricted content blocks.

## Architecture

Payload will expose only `Users`, `Media`, and fixed Globals: `Site Settings`, `Home Page`, `About Us Page`, `Our Expertise Page`, five separate service page Globals, and `Contact Us Page`. The service Globals may share an internal schema factory, but each Global appears separately in Admin with human labels, tabs matching the visible website sections, fixed array row counts, drafts, and versions.

Astro will remain statically exported. At build time it will fetch published Global data from `PAYLOAD_URL`. If Payload is unavailable, it will use a single bundled defaults source copied from the current site content. The build will apply values server-side before HTML is emitted. No browser-side DOM mutation will be used.

Because the public site is static, Payload publish hooks will trigger a Cloudflare Pages Deploy Hook stored in `CLOUDFLARE_PAGES_DEPLOY_HOOK_URL`. Draft saves will not trigger deploys. Hook failures will be logged and will not roll back CMS saves.

## Data Boundaries

Frontend code controls routes, section order, wrappers, classes, styling, animations, GTM/GA4, contact form behaviour, validation, and submission endpoints.

Payload controls visible copy, content images, image alt text, lists, service content, expertise content, founder profile content, shared contact details, social links, form messages, and SEO metadata.

Internal routes remain hard-coded in frontend code and will not be editable CMS values.

## Mapping

`docs/payload-frontend-mapping.md` defines the Global field paths, frontend files, stable identifiers, and fallback values. Implementation must keep that document updated whenever a field is added, renamed, or removed.

Stable identifiers will be non-visual server-side anchors. They cannot be based on text order, DOM position, existing copy, CSS class alone, or regex replacement.

## Import And Defaults

The implementation will create one canonical defaults source for both frontend fallback and CMS seeding. The seed command will create missing Globals and fill missing fields, but it must not overwrite existing admin content on normal deployment.

Media fields will use Payload uploads, required `alt`, and optional internal image name. Editable image fields will not expose filesystem paths, R2 keys, or raw storage identifiers to editors.

## Verification

The implementation must add automated checks for schema shape, mapping coverage, default content availability, published-only fetches, deploy-hook behaviour, and build-time fallback. Manual/visual verification must compare the nine required live routes at desktop and mobile widths before and after integration.

No implementation should begin until this design and the plan are reviewed.

