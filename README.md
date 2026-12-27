# Cornerstone Construction website

The website for Cornerstone Construction (Cornerstone General Contractors), built with Next.js, TypeScript and Tailwind CSS and hosted on Netlify.

- **Writing blog posts?** Go to [Weekly blog guide](#weekly-blog-guide).
- **Getting ready to launch?** See [docs/LAUNCH-REVIEW.md](docs/LAUNCH-REVIEW.md).

## Run it on your computer

You need Node.js 22 or newer.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The pages work without any keys. The quote form, Sarah and the photo assessment show a "turned off" message until their keys are set. Leads sent while testing locally are saved in the `.data` folder, which Git ignores.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site, with draft posts visible |
| `npm run build` | Lint, type check and production build. Fails on any error. |
| `npm test` | Automated tests |
| `npm run icons` | Rebuilds the favicon and social image |
| `npm run import:blog -- export.json` | Imports posts from the old site (JSON or CSV) |

### Testing without real keys

This runs stand ins for the AI and email services. Nothing is sent to anyone. Start them:

```bash
node scripts/mock-services.mjs
```

Then, in a second terminal, start the site:

```bash
ANTHROPIC_API_KEY=test ANTHROPIC_BASE_URL=http://localhost:4010 RESEND_API_KEY=test EMAIL_FROM="Test <test@example.com>" EMAIL_API_URL=http://localhost:4010/emails npm run dev
```

In the chat, a message with `CONFIRMED` submits a test lead and one with `FLOOD` submits an emergency. See what was "sent" at http://localhost:4010/log.

## Settings

Every setting is listed in [.env.example](.env.example). On Netlify, add them under **Project configuration > Environment variables**, and redeploy after a change.

| Variable | Needed for | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Page addresses | `https://cornerstone.construction` |
| `SITE_LIVE` | Launch | Set to `true` on launch day, then redeploy. Until then the site is hidden from search engines and Google Analytics is off. |
| `RESEND_API_KEY`, `EMAIL_FROM` | Quote form and Sarah alerts | The sender's domain must be verified in Resend |
| `EMAIL_TEST` | Testing email before launch | Until `SITE_LIVE` is `true`, no email is sent unless this is `true` |
| `LEAD_RECIPIENT` | Reference only | Alerts always go to info@architecturaldesign.construction. The address is fixed in `lib/email.ts`, and any other value is ignored. |
| `ANTHROPIC_API_KEY`, `AI_MODEL` | Sarah and photo assessment | The model must support photos and tools. The default model requires 30 day data retention at Anthropic. |
| `AI_DAILY_LIMIT` | Spending control | Total AI requests a day across all visitors |
| `FEATURE_SARAH`, `FEATURE_DAMAGE_ANALYZER` | Turning features on or off | When empty, on in previews and **off in production** |
| `NEXT_PUBLIC_GA_ID` | Google Analytics | Loads on production only |
| `CALLRAIL_ENABLED` | CallRail tracking | Off unless `true` |

## Preview on GitHub Pages

Every push to `main` publishes a look and feel copy of the site to https://thegivinggreen.github.io/cornerstone-construction/. It is plain files with no server, so the quote form is disabled and Sarah, the photo assessment, analytics and the blog editor are left out. Search engines are asked not to index it, but anyone with the link can open it.

To turn it on, once:

1. In the repository's **Settings > General**, make `main` the default branch. GitHub only lets the default branch publish at first.
2. In **Settings > Pages**, set **Source** to **GitHub Actions**. A private repository needs a paid GitHub plan for this.
3. In **Actions**, open the latest **GitHub Pages preview** run and choose **Re-run all jobs**.

To build it on your computer, run `npm run build:pages`. The files go in `out`. The normal build is not affected.

## Netlify

1. In Netlify, choose **Add new project > Import an existing project** and pick this repository. The build settings come from `netlify.toml`.
2. Add the environment variables above.
3. Pull requests get their own preview address. Previews are hidden from search engines and show draft posts.

Netlify treats the `main` branch as production, even before the real domain is connected. It stays hidden from search engines until `SITE_LIVE` is `true`. Connecting cornerstone.construction is a separate step in the Pre Swap Checklist.

### Where leads are kept

Each lead is saved to Netlify Blobs before its alert is sent. If an email ever fails, find the lead in Netlify under **Blobs**, in the `cornerstone` store, with a name starting `leads/`. Leads without an `alertSentAt` value never reached the inbox. Photos shared with Sarah are kept under `lead-photos/`. Nothing is deleted automatically.

### Blog editor login

The editor at `/admin` signs in with GitHub. Set it up once:

1. In GitHub, go to **Settings > Developer settings > OAuth Apps > New OAuth App**. Use the site's address as the homepage and `https://api.netlify.com/auth/done` as the callback address.
2. In Netlify, open **Project configuration > Access & security > OAuth**, install the GitHub provider and paste in the client ID and secret.
3. Invite each editor to this repository on GitHub with **Write** access.

If the login window reports an unknown site, add `site_domain: your-project.netlify.app` under `backend` in `public/admin/config.yml`.

## Weekly blog guide

This part is for Eleanor. You need a GitHub account with access to this repository.

### Write a draft

1. Go to the website address followed by `/admin` and choose **Login with GitHub**.
2. Choose **New Blog post**.
3. Fill in the **Title** and the **Web address**. The web address is the title in lowercase with hyphens, such as `spring-roof-checklist`.
4. Leave **Status** on **Draft (hidden)**.
5. Write a **Short summary** and pick a **Category**.

### Add a cover image

1. Under **Cover image**, choose an image and upload it. A wide photo about 1600 pixels across works best. Keep it under 1 MB.
2. Fill in **Cover image description** with what the photo shows, such as "Crew replacing shingles on a brick home".
3. Use only Cornerstone's own photos or images you have a license for.

### Set the search title and description

- The **Title** is also the title Google shows. Aim for 60 characters or fewer.
- The **SEO description** appears under it. Aim for 120 to 155 characters and say what the reader will learn.

### Preview

The right side of the editor shows the article as you type. Choose **Publish** at the top to save. While **Status** is **Draft**, saving does not make the post public.

### Publish

1. Open the post and change **Status** to **Published (live)**.
2. Check the **Published date**. It sets the date shown and the order on the blog page. It does not schedule the post for later.
3. Choose **Publish**. The post appears on the site in a few minutes.

### Unpublish

Open the post, change **Status** back to **Draft (hidden)** and choose **Publish**. It leaves the site in a few minutes.

### Change a post later

Edit it, set the **Updated date** and choose **Publish**. Do not change the web address of a published post, because links to it will break.

### Without the editor

Posts are the files in `content/blog`. You can edit one directly on GitHub with the pencil button. Copy an existing post to start a new one. If a post does not appear, open **Deploys** in Netlify. A failed deploy names the file and the field that need fixing, and the live site stays as it was.
