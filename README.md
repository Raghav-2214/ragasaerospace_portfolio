# RAIC and TARA

The single-page site uses `index.html` and assets in `public/`. Its contact form submits to the Vercel function in `api/contact.js`, which sends the inquiry through Resend.

## Local development

```sh
npm ci
npm run dev
```

Copy `.env.example` to `.env.local` and fill in the Resend settings to enable local email delivery.

## Vercel deployment

Use the Vite preset, `npm run build` as the build command, and `dist` as the output directory. Set these project environment variables for Production and redeploy.

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | Your Resend API key |
| `CONTACT_TO_EMAIL` | `ceo@ragasgroups.com` |
| `CONTACT_FROM_EMAIL` | A sender on your Resend-verified domain, for example `ceo@ragasgroups.com` |

The visitor’s email is used as the reply-to address. The sender domain must be verified in Resend.

## Checks

```sh
npm test
npm run build
```

Tests simulate Resend responses and do not send real email.
