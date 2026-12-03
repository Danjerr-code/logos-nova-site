# Logos Nova

Public site for Logos Nova LLC. Visible page wording matches the site on `main`, plus a privacy policy. This branch adds the technical fixes below. It does not change the page structure.

Danjerr deploys on Vercel himself. Do not change Vercel project settings or commit secrets.

## Scripts

```bash
npm install
npm run dev
npm run lint
npm test
npm run build
```

## Environment variables

Copy `.env.example` to `.env.local`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Production | Sends contact and assessment mail through Resend. |
| `ANTHROPIC_API_KEY` | Production, for the model note | Writes the assessment narrative. Without it, the score-based fallback still runs. |
| `ANTHROPIC_MODEL` | No | Defaults to `claude-sonnet-5-5`. |
| `NEXT_PUBLIC_LINKEDIN_URL` | No | Added to Person structured data when set. Not shown on the page. |
| `NEXT_PUBLIC_CALENDAR_URL` | No | Unused until a later copy pass. |

Fixed addresses:

- Inbox: `danjerr@logosnova.com`
- Owner notification from: `notifications@logosnova.com`
- Assessment confirmation from: `danjerr@logosnova.com`

In development, with no `RESEND_API_KEY`, those routes log the email and return success. In production, a missing key returns an error.

The assessment confirmation to the visitor is a fixed message. It does not include the name, company, or answers. The owner email does, with the fields escaped.

Rate limits are in memory, per server instance.
