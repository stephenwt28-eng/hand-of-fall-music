# Hand of Fall

Official website for [Hand of Fall](https://www.instagram.com/hand_of_fall/), an instrumental metal project — discography, videos, an about page, and a contact form. Deployed on Vercel, auto-deploying from `main`.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v4
- [Resend](https://resend.com) for sending contact form emails
- [Upstash Redis](https://upstash.com) (provisioned via the Vercel Marketplace) for rate limiting the contact form

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts: `npm run build` (production build), `npm run lint` (ESLint).

## Environment variables

| Variable | Needed for |
|---|---|
| `RESEND_API_KEY` | Sending contact form emails via Resend |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Rate limiting the contact form via Upstash Redis. If unset, the form still works — it just skips rate limiting and logs a warning. |

If the repo is linked to the Vercel project (`npx vercel link`), pull the real values instead of setting them by hand:

```bash
npx vercel env pull
```
