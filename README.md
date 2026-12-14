# Alex Morgan portfolio demo

A fictional software engineer and creative developer’s portfolio. Alex, the projects, employers and qualifications are demonstration content.

## Customise

Edit `src/data/content.ts` for the profile, project descriptions, cover paths, skills, social links and CV download. The social buttons point to example.com, and the live project links open their local animated previews. Replace these destinations with customer URLs. Update the static search metadata in `index.html` and the recipient in the existing `api/send.ts` handler before using a live inbox.

Replace `public/Alex_Morgan_CV.pdf` with the customer’s CV. The four project covers are 1200 × 750 SVGs. Their lettering, monograms and captions are part of the image.

## Run

From this directory, run `npm ci` and `npm run dev`. Run `npm run build` for the production site in `dist/`, `npm run preview` to serve it locally, and `npm run lint` to check the source.
