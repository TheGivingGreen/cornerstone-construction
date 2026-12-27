# Launch review

Open items to settle before this site replaces the live one.

## For Kirk to confirm

- [ ] **Financing terms.** Carried over from the old site as existing claims: terms from 12 to 144 months, no prepayment penalties, competitive interest rates, same as cash options, quick approval. Edit them in `lib/services.ts`. Advertising specific credit terms can trigger disclosure rules, so ask the lender or an attorney as well.
- [ ] **NRCA, IICRC and ABC logos.** The NRCA logo says "Member" and the IICRC logo says "Certified". Confirm each is current and may be displayed. The old site also said its technicians are IICRC certified. That wording was left out until confirmed.
- [ ] **Sarah and the photo assessment.** Both are off in production until `FEATURE_SARAH` and `FEATURE_DAMAGE_ANALYZER` are set to `true`.
- [ ] **CallRail.** Off. Set `CALLRAIL_ENABLED` to `true` to keep it. It may swap the phone number visitors see.
- [ ] **Reply times.** The quote form promises contact within 1 business day. Sarah promises 24 hours, including weekends. Decide whether they should match.

## Photos needed

These pages show a branded panel, because the old photos were linked from other companies' websites:

- [ ] Residential roofing
- [ ] Storm restoration
- [ ] Water mitigation
- [ ] Mold remediation
- [ ] Solar

These came from the old site. Confirm Cornerstone may use them. Several look computer generated, so real project photos would be better:

- [ ] Home page, general contracting, commercial roofing, historic restoration, landscape and hardscape
- [ ] Cover image on the roofing materials article

To add one, save it in `public/images` and set `image` for that service in `lib/services.ts`.

## Suggested legal updates

The privacy policy and SMS terms are copied word for word. Have these reviewed:

- [ ] The privacy policy does not mention the AI chat, photo uploads, the outside AI and email providers, Google Analytics, or call tracking.
- [ ] It does not say how long leads and photos are kept. The site keeps them until someone deletes them.
- [ ] The SMS carrier list names carriers that have closed or merged, such as Sprint, MetroPCS and Virgin Mobile.
- [ ] The SMS terms describe messages about "pricing and products", while the form's consent covers messages about the visitor's project.

## Copy changed on purpose

- Removed claims of working directly with insurers, advocacy and "fair compensation". The site now says Cornerstone documents damage and writes a scope.
- Removed "premium" and "high end" wording.
- Solar no longer promises tax credits, savings or a higher sale price. It offers help finding current incentives.
- Removed "on time and within budget" and "tier 1 panels", which had no support.

## From the old site

- [ ] Export every blog post, including drafts, and run `npm run import:blog -- export.json`. The one public article is already here.
- [ ] Export quote requests received since December 15, 2026.

## Keys and accounts

- [ ] Resend API key and a verified sender address
- [ ] Anthropic API key, with a spending limit set in its console
- [ ] GitHub login for the blog editor (README, "Blog editor login")

## Launch day

- [ ] Set `SITE_LIVE` to `true` in Netlify and redeploy, or Google will not index the site. This also applies the production defaults: Sarah and the photo assessment turn off unless their flags are `true`.

## Final checks with real services

Automated checks used stand ins for AI and email. Before launch, with approval:

- [ ] Set `EMAIL_TEST` to `true` in Netlify and redeploy, so email works before launch
- [ ] Send one real quote and one real Sarah lead, and confirm both reach info@architecturaldesign.construction
- [ ] Try Sarah with a normal project, an emergency and a photo, and read her answers
- [ ] Try the photo assessment with a few real damage photos
- [ ] Sign in to `/admin` and publish then unpublish a test post
