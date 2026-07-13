# HealthStrat Content Consistency Review

This document records visible wording differences found while inspecting the repository HTML and the live site at `https://healthstratconsulting.com/`. Initial Payload integration must preserve these values exactly; any normalization should be a later content decision.

| Page | Section | Current wording | Suggested consistent wording | Needs client approval |
| --- | --- | --- | --- | --- |
| Shared navigation/service menu | Services dropdown alt text | `Health Care Strategy and Transformation` | `Healthcare Strategy & Transformation` | Yes |
| Home | Service card title | `Healthcare Strategy & Transformation` | Keep if approved; otherwise align route/menu spelling | Yes |
| Required brief / route | Service Global name | `Healthcare Strategy And Transformation Page` while route is `/health-care-strategy-transformation` | Keep route fixed; use admin label `Healthcare Strategy And Transformation Page` | Yes |
| Home | Service card title | `Clinical Governance & Patient Safety` | `Clinical Governance & Quality` if matching current route/menu | Yes |
| Clinical Governance page | Hero title | `Clinical Governance & Quality` | Keep page title unless client wants `Patient Safety` wording throughout | Yes |
| Home | Service card title | `Workforce Optimisation` | `Nursing & Workforce Development` if matching service page name | Yes |
| Shared contact details | Phone display | `+65 9117 6220` and `+65 91176220` both appear | `+65 9117 6220` | Yes |
| Contact page | Email | `healthstrat.consult@gmail.com` | Keep unless brand email changes | Yes |
| Shared footer/contact panel | Consultancy description | `Singapore-based consultancy serving regional healthcare teams` and related variants | One shared Site Settings value | Yes |
| Service pages | Page hero label | `Services Details` | `Service Details` | Yes |
| Service pages | SEO title/meta | Several live service pages use generic `HealthStrat | Healthcare Strategy & Transformation Consultancy` metadata | Page-specific meta titles and descriptions | Yes |
| Home | Hero heading | `Transforming Healthcare Systems Through Strategy , Clinical Leadership & Transformation` | Remove space before comma | Yes |
| Contact page | Section heading | `Let’s shape the future of healthcare&mdash;together.` in local source | Render as `Let’s shape the future of healthcare-together.` only if frontend currently does so; otherwise decode entity | Yes |
| Home Page | Intro image | Default references `page_03_image_01_xref_25.jpeg`, but the file is missing locally | Confirm intended image asset or provide replacement media | Yes |

## Verification Notes

- Initial integration preserved the documented wording inconsistencies in defaults and mapping tests.
- The CMS seed does not normalize these values.
- The missing Home intro image is treated as a content asset issue, not silently replaced.
