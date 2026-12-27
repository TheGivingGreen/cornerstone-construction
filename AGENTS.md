# Project conventions

Next.js App Router site for Cornerstone Construction. TypeScript, Tailwind CSS 4, npm, Netlify. Read `README.md` first.

## Where things are

- `lib/business.ts`: phone, email, address, hours, legal disclaimer. Never hardcode these elsewhere.
- `lib/services.ts`: all service page content. One template renders it: `app/services/[slug]/page.tsx`.
- `lib/service-areas.ts`: counties and towns.
- `content/blog`: posts. `lib/post-schema.ts` defines the fields and must match `public/admin/config.yml`.
- `lib/leads.ts`: the one path for saving leads and sending alerts, used by the quote form and Sarah.
- `lib/sarah-prompt.md`: Sarah's approved instructions. Do not edit without the owner's approval. How she works on this site is in `lib/sarah.ts`.
- `lib/store.ts`: Netlify Blobs on Netlify, `.data` elsewhere.

## Rules that must hold

- Lead alerts go only to `info@architecturaldesign.construction`. No CC or BCC, and never take a recipient from a request. The public email is `info@cornerstone.construction`.
- 314-916-6337 is the only phone number shown.
- Keep existing URLs. If one must change, add a permanent redirect.
- Copy: warm, direct, practical. No em or en dashes, no "premium" or "high end", no invented reviews, statistics, prices or certifications.
- Cornerstone is not a public adjuster. Never say it negotiates claims, deals with insurers for the owner, or covers deductibles.
- Do not edit the text of `app/privacy` or `app/sms-terms`, or the footer disclaimer, without a legal review.
- Only use images Cornerstone owns or has licensed, stored in `public/`. No hotlinks.
- Import images from `components/image.tsx`, not `next/image`, or they break in the GitHub Pages preview.
- Keys stay on the server. Render AI output with `AiMarkdown` only.
- The site must build and show its pages with no keys set.

## Before finishing a change

```bash
npm run build
npm run build:pages
npm test
```

Check 375, 768 and 1440 pixel widths. Never send a real email or change DNS without asking.
