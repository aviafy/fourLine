# VoltNet

Georgian-first corporate website for an electrical and building systems contractor in Tbilisi. The primary runtime is Next.js App Router with TypeScript, Tailwind CSS, self-hosted Georgian and Latin fonts, Lucide, and Zod.

## Local development

Use Node.js 22.12 or newer.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The site works with the example configuration. The contact page offers callback requests via WhatsApp until email delivery is configured.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

The Next.js build runs on a Node.js host. Production is deployed on Vercel from the `main` branch.

## Edit content

| File | Content |
| --- | --- |
| `src/data/company.ts` | Company registration name, approved logo path, contact configuration, service area |
| `src/data/founders.ts` | Names, portraits, individual biographies, technical specialties, professional approach, and project slugs |
| `src/data/projects.ts` | Project attribution, building type, location, scope, systems, technical details, cover and gallery |
| `src/data/services.ts` | Service descriptions, work scopes and illustrations |
| `src/data/images.ts` | Image paths, Georgian alt text, illustrative labels and crop positions |

Place approved images under `public/images`. Use project origins `voltnet` for work delivered under VoltNet and `founders` for work the founders completed before it was formed. Set a project to `published` after verifying its location, building type, description, scope, systems and authentic cover image. Link service and founder records with their respective slugs. Reserved portfolio pages stay out of the sitemap and carry `noindex`.

## Callback form

On `/contact` the email form (name, phone, short description) appears only when delivery is configured at build time. Without email configuration, and on `/en/contact` and `/ru/contact`, a service selector opens a WhatsApp draft addressed to the primary number. The visitor must send it in WhatsApp. Opening a draft does not confirm a lead.

1. Verify a sending domain in [Resend](https://resend.com/docs/dashboard/domains/introduction).
2. Set `RESEND_API_KEY`, `PROPOSAL_FROM_EMAIL` from the verified domain, and `PROPOSAL_TO_EMAIL` for the inquiry inbox in the server environment.
3. Optionally set `NEXT_PUBLIC_GA_ID` to load Google Analytics 4. Clicks on phone, WhatsApp, Viber and e-mail links are sent as `phone_click`, `whatsapp_click`, `viber_click` and `email_click`; a delivered form sends `generate_lead`.
4. Set `VOLTNET_EMAIL` to enable the public email link. Use `VOLTNET_PHONE` to override the default numbers with a comma-separated list.
5. Rebuild with the production configuration, submit an inquiry, and verify it arrives in the inbox.

The POST handler validates the request with Zod, checks the request origin, limits the body size, and uses a honeypot, per-instance rate limiting and an idempotency key. The UI reports acceptance only after the provider returns a message ID. API keys are read exclusively on the server. Set `PROPOSAL_TRUSTED_IP_HEADER` only if your ingress overwrites that header with the verified client IP. Apply a shared edge rate limit to `POST /api/proposal` on multi-instance hosts if a uniform quota is needed.

## Public launch

Supply two founder profiles and portraits, attributable project records and photos, company legal details, and public contact information. Review the Georgian copy and the privacy notice in `src/app/privacy/page.tsx` against the actual service scope and data-handling practice. The privacy route stays excluded from indexing while the notice awaits approval.

The canonical origin defaults to `https://voltnet.ge`. Set `SITE_URL=https://www.voltnet.ge` for Vercel Production. On Vercel, import the repository with the **Next.js** framework preset and use `main` as the production branch. Keep Vercel system environment variables exposed so the application can identify the deployment environment.

HTTPS Vercel Production builds allow indexing for public pages, publish `/sitemap.xml`, and list it in `robots.txt`. Vercel Preview and custom environments emit `noindex` and an empty sitemap, with no sitemap entry in `robots.txt`. On other hosts, page indexing and sitemap publishing require `SITE_INDEXABLE=true`.

Verify that the homepage declares the final domain as canonical and submit `/sitemap.xml` in Google Search Console.

## Illustrative images

ImageGen produced the photographic illustrations in `public/images`. The website labels them as illustrations. Replace them with owner-approved imagery when available.

- `engineering-hero.webp` — Blue-hour architectural illustration with an electrical and network cutaway. The landing page and default sharing cards use it.
- `architecture.webp` — Architectural editorial photograph of a Georgian residential building at blue hour, with stepped fair-faced concrete terraces, warm interior lights, and deep slate shadows.
- `facade.webp` — Upward editorial photograph between two narrow, parallel concrete façades, with graphite framing and overcast light.
- `conduit.webp`, `panels.webp`, `network.webp` — Three crops from an editorial contact sheet of a concrete service corridor, charcoal electrical distribution cabinets, a fire service illustration, and network racks.
- `alarm.webp`, `access-control.webp` — Two crops from a photographic diptych showing a smoke detector and manual alarm point, and a CCTV camera and card reader set into a concrete office entrance.
