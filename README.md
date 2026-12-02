# Logos Nova

The site for [Logos Nova LLC](https://www.logosnova.com/), the one-person Austin practice of Danjerr Presson. It is a Next.js app on Vercel. Hiring managers and referrers are the first audience. Consulting buyers are the second. LinkedIn is the resume. This site is the credibility check: the work, the method, and the record.

Danjerr deploys this himself. Do not change Vercel project settings or commit secrets.

## Scripts

```bash
npm install
npm run dev
npm run lint
npm test
npm run build
npm start
```

## Environment variables

Copy `.env.example` to `.env.local`. Never commit `.env.local`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Production | Sends contact and assessment mail through Resend. |
| `ANTHROPIC_API_KEY` | Production, for the model note | Writes the assessment narrative. |
| `ANTHROPIC_MODEL` | No | Overrides the assessment model. Default: `claude-sonnet-5-5`. |
| `NEXT_PUBLIC_CALENDAR_URL` | No | Shows a calendar link on the home page and the contact form. Hidden when unset. |
| `NEXT_PUBLIC_LINKEDIN_URL` | No | Secondary link. The pages show `LinkedIn (TODO URL)` until this is a valid http(s) URL. |

Fixed addresses, not environment variables:

- Inbox: `danjerr@logosnova.com`
- Owner notification from: `notifications@logosnova.com`
- Assessment confirmation from: `danjerr@logosnova.com`

Both from-addresses have to stay verified in Resend.

In development, with no `RESEND_API_KEY`, the contact and assessment routes log the email and return success. They do not call Resend. In production, a missing key returns an error.

With no `ANTHROPIC_API_KEY`, the assessment returns a score-based note and does not call Anthropic. The page says so.

The assessment confirmation to the visitor is a fixed message. It does not include the name, company, answers, or report text. The owner email does include those fields, escaped.

Rate limits are in memory, per server instance. They slow casual abuse. They are not a global firewall.

## Fill in before relying on the public pages

- Work page metrics: products in production, agents in the organization, tickets completed, typical cycle time.
- Work page: names of the live products to list. Do not add Gridholm unless you decide to.
- Work page: the lesson paragraph marked TODO.
- Headshot: add `public/headshot.jpg` (`.jpeg`, `.png`, or `.webp` also work). Until then the About page shows initials and "Photo not on file."
- `NEXT_PUBLIC_LINKEDIN_URL`
- `NEXT_PUBLIC_CALENDAR_URL`, if you want a calendar link.

Home hero copy lives in `lib/copy.js`. Variant A is live. Variant B is in the comment above the export.

## What this site does not claim

No client logos, testimonials, or performance numbers. The Work page is Danjerr's own multi-agent practice, labeled as such. Johnson & Johnson is prior employment. The SBA SDVOSB and VOSB certifications (May 7, 2026 to May 7, 2029; UEI QQNAYG2H7673; CAGE 1ACY0) are on the proof strip, About, and the footer, with the [public SBA profile](https://search.certifications.sba.gov/profile/QQNAYG2H7673/1ACY0).
