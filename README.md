# LiveAppCompare — Live Streaming App Comparison & Review Website

Independent, editorial, SEO-optimized live-streaming app comparison and review publication for India, built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React** to support lead generation for **Livengage**.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment Variables

Configure these in `.env.local` or your deployment provider (Vercel):

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | `https://liveappcompare.in` | Canonical URLs, Open Graph URLs, `sitemap.xml`, `robots.txt` |
| `NEXT_PUBLIC_LIVENGAGE_URL` | Optional | `https://livengage-web.vercel.app` | Base URL for Livengage host/agent/agency referral CTAs |
| `NEXT_PUBLIC_LIVENGAGE_WHATSAPP_NUMBER` | Optional | `918796802120` | Verified WhatsApp number from Livengage website |
| `NEXT_PUBLIC_LIVENGAGE_SUPPORT_EMAIL` | Optional | `support@livengage.com` | Verified Livengage support email |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional | *(empty)* | Google Analytics 4 Measurement ID (`G-XXXXXXXXXX`); script loads only when set |

## Future CMS & Database Architecture (Prepared Entities)

All content is currently driven by strongly typed static modules in `src/data/` and `src/types/`, designed to swap cleanly to a headless CMS (Sanity, Strapi, Contentful) or relational database (PostgreSQL + Prisma/Drizzle) without rewriting UI components:

- **Applications**: `src/types/app.ts` (`StreamingApp`) -> `src/data/apps.ts`
- **Reviews**: `src/types/review.ts` (`AppReviewContent`) -> `src/data/reviews.ts`
- **Comparisons**: `src/types/comparison.ts` (`ComparisonPair`) -> `src/data/comparisons.ts`
- **Guides & Name-Change Explainers**: `src/types/review.ts` (`GuideArticle`) -> `src/data/guides.ts`
- **Best-Of Roundups**: `src/types/review.ts` (`RoundupPageData`) -> `src/data/roundups.ts`
- **How-to-Join Guides**: `src/types/review.ts` (`HowToJoinGuide`) -> `src/data/how-to-join.ts`
- **Authors & Editorial Desks**: `src/types/review.ts` (`AuthorProfile`) -> `src/data/authors.ts`
- **FAQs**: `src/types/review.ts` (`FAQItem`) -> `src/data/faqs.ts`
- **CTA & UTM Settings**: `src/lib/config.ts`

### How to Connect a CMS Later
1. Replace the synchronous getters (`getAppBySlug`, `getReviewBySlug`, `getGuideBySlug`, `resolveComparisonBySlug`) with `async` repository functions querying your CMS/database API.
2. Add Next.js ISR (`export const revalidate = 3600`) or on-demand `revalidateTag()` webhooks to keep pages fast and statically cached while editors publish updates.
3. No fake admin dashboard is included; connect your preferred authenticated CMS studio when ready.

## Production Verification Commands

```bash
npm run lint
npm run build
npm run start
```
