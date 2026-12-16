# TopDeal Services

Astro static site for https://topdealservices.com.my, migrated from WordPress (Betheme).

## Develop
    npm install
    npm run dev          # http://localhost:4321
    npm run build        # outputs ./dist

## Deploy to Cloudflare Pages
Dashboard → Workers & Pages → Create → Pages → Connect to Git → `bryant-lim/topdealservices`
- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`

Then add the custom domain `topdealservices.com.my` under the project's Custom domains.

## Forms (contact + careers)
`functions/api/*.ts` are Cloudflare Pages Functions that send mail via Resend.
Set in Pages → Settings → Variables and Secrets: `RESEND_API_KEY`, `MAIL_TO`, `MAIL_FROM`.

## Content
Pages live in `src/pages`; shared contact details and the nav in `src/data/site.ts`; images in `public/images`.
