# Alex Morgan portfolio demo

A fictional software engineer and creative developer’s portfolio. Alex, the projects, employers and qualifications are demonstration content.

## Customise

Edit `src/data/content.ts` for the profile, project descriptions, cover paths, skills, social links and CV download. The social buttons point to example.com, and the live project links open their local animated previews. Replace these destinations with customer URLs. Update the static search metadata in `index.html` and the placeholder `PROFILE.email` in `src/data/content.ts` before using a live inbox.

Replace `public/Alex_Morgan_CV.pdf` with the customer’s CV. The four project covers are 1200 × 750 SVGs. Their lettering, monograms and captions are part of the image.

## Run

From this directory, run `npm ci` and `npm run dev`. Run `npm run build` for the production site in `dist/`, `npm run preview` to serve it locally, and `npm run lint` to check the source.

## Contact form

Demo mode is the default. A valid submission clears the form and shows "Demo message sent!" without contacting the API. To enable delivery after configuring Resend, set `VITE_CONTACT_MODE=live` in `.env.local` or your Vercel environment, then restart dev or rebuild and redeploy.

The form and server use `PROFILE.email` for the recipient. Replace `alex.morgan@example.com` with a real inbox before going live.

Verify your sending domain in Resend and create a sending API key. Add these server-only values to an untracked `.env.local` beside `vite.config.ts` and restart Vite (dev or preview).

```dotenv
RESEND_API_KEY=re_replace_with_your_key
RESEND_FROM_EMAIL=Portfolio <contact@your-verified-domain.com>
```

Use an address on your verified domain for the sender. The visitor's email is the reply-to address. Never prefix these variables with `VITE_`.

On Vercel, set both variables in Project Settings under Environment Variables for Production and any desired preview environments, then redeploy. Deploy the whole project including `api/send.ts`. Static hosting of `dist` alone cannot run the endpoint. Success means Resend accepted the request, and delivery can be checked in Resend.

After building, run `node --test contact.test.mjs` to check the dev and preview endpoints with simulated Resend responses.
