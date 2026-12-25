# RAIC and TARA

The website uses the uploaded `index.html` as its single page. The accompanying files are in `public/`, which Vite copies into the production build. The contact form submits in the background and displays its result on the page.

## Formspree

Create or claim a form in Formspree and configure its email notification recipient as `ceo@ragasgroups.com`. Copy the endpoint from its Integration page and replace the contact form's `action="/api/contact"` in `index.html` with the endpoint, such as `https://formspree.io/f/your-form-id`. The existing contact script submits to that endpoint and displays success or failure without opening a mail app.

Until the Formspree endpoint is supplied, the form continues to use the existing `/api/contact` email backend described below.

## Run locally

```sh
npm ci
npm run dev
```

Copy `.env.example` to `.env.local` and set the following values to enable email delivery locally.

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | Your Resend API key |
| `CONTACT_TO_EMAIL` | Recipient address, such as `ceo@ragasgroups.com` |
| `CONTACT_FROM_EMAIL` | Sender address on a domain verified in Resend |

The sender must be accepted by your Resend account. Keep credentials in environment variables and out of Git.

## Build and deploy

```sh
npm run build
npm run preview
npm test
```

For Vercel, deploy the repository with the Vite preset and set the three environment variables in the project settings for the intended deployment environment. The `api/contact.js` function handles `POST /api/contact`. A static-only host also needs a serverless or server backend for this endpoint. The email link on the page remains available if form delivery fails.

Tests use a simulated Resend response and do not send email. Verify real delivery after configuring the deployed environment.
