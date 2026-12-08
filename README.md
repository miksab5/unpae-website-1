# Unpae website

Static rebuild of [unpae.com](https://www.unpae.com) with **Sanity** as CMS and **Astro**, deployed on **Cloudflare**.

```
studio/   Sanity Studio (content model, editor UI)
  seed/   content migrated from the old site (content.ndjson) + the script that generates it
web/      Astro static site (same pages, URLs and look as the old site)
```

## Content model

- **Progetto / evento** (`project`): the boxes on the home page (date, title lines, gallery, text, order, "show on home").
- **Prodotto** (`product`): the items in the shop.
- **Pagine** (`page`): About, Contacts, Residency programs, Open calls, Archive. Each page is a list of
  blocks: *Riquadro di testo* (text box) and *Galleria* (image carousel).
- **Impostazioni del sito** (`siteSettings`): PayPal link, newsletter, footer.

Every text field has an Italian and an English version (`sanity-plugin-internationalized-array`).
URLs are defined in `web/src/lib/i18n.ts` and match the old site (`/en/about`, `/it/informazioni`, …).

## Local development

```bash
# Studio
cd studio && cp .env.example .env   # set SANITY_STUDIO_PROJECT_ID
npm install && npm run dev           # http://localhost:3333

# Website
cd web && cp .env.example .env      # set PUBLIC_SANITY_PROJECT_ID (leave empty to use the local seed)
npm install && npm run dev           # http://localhost:4321
```

Without `PUBLIC_SANITY_PROJECT_ID` the website is built from `studio/seed/content.ndjson`, so it works
before the Sanity project is set up.

## Importing the old content into Sanity

```bash
cd studio
node seed/build-seed.mjs                                   # regenerate content.ndjson from seed/source/*.html
npx sanity dataset import seed/content.ndjson --dataset production   # images are downloaded from unpae.com
```

## Deploy

`web/wrangler.jsonc` deploys `web/dist` as static assets on Cloudflare Workers (`npm run deploy` in `web/`).
