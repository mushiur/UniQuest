# UniQuest Education Ltd. website

Angular 22 website for UniQuest Education Ltd., a study and migration consultancy in Dhaka.

Pages: Home, four service pages (Study Abroad, Visa & Air Ticketing, Family Migration, Embassy Date Booking) and Contact.

## Run it on your computer

You need Node.js 22 or newer (https://nodejs.org).

```bash
npm install
npm start
```

Then open http://localhost:4200 in your browser. The page reloads by itself when you change a file.

## Build for hosting

```bash
npm run build
```

The finished website is in `dist/uniquest-website/browser`. Upload the contents of that folder to your hosting.

Every page is **prerendered**: the build writes a complete HTML file for each route (`index.html`,
`contact/index.html`, `services/study-abroad/index.html`, ...), so Google and link previews on WhatsApp,
Facebook and LinkedIn see the full text and tags without running JavaScript. The output is plain static files;
no Node server is needed. After `ng build`, `scripts/postbuild.mjs` writes `sitemap.xml` and `404.html`.

**Vercel** (current hosting) reads `vercel.json`: it builds with `npm run build`, serves
`dist/uniquest-website/browser`, redirects `/page/` to `/page`, and answers unknown addresses with `404.html` and a
real 404 status.
`"framework": null` is deliberate: Vercel's Angular preset adds a catch-all that sends every unknown address to
`index.html` with status 200, which search engines treat as duplicate pages ("soft 404").

**Analytics:** Vercel Web Analytics is started in `src/main.ts`. Turn it on under the project's Analytics tab.

The www → non-www redirect lives **only** in the Vercel dashboard (Settings → Domains), never in `vercel.json`:
`uniquestbd.com` is connected to Production with no redirect, and `www.uniquestbd.com` redirects to it (301).
Vercel upgrades HTTP to HTTPS by itself. Adding a host redirect to `vercel.json` as well can create a redirect loop
if the dashboard ever points the other way.

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, email, address, office hours, Messenger link | `src/app/data/site.ts` (`CONTACT`) |
| Destinations, statistics, steps, success stories, FAQ | `src/app/data/site.ts` |
| Service page content (included items, steps, documents) | `src/app/data/services.ts` |
| Page titles and descriptions shown in Google | `src/app/app.routes.ts`; service pages: `metaTitle` and `metaDescription` in `src/app/data/services.ts` |
| Search tags, social previews and structured data | `src/app/core/seo.ts`, `src/app/core/structured-data.ts` |
| Favicon and app icons | `public/favicon.ico`, `public/icons/` |
| Colours, fonts, spacing, shared buttons and cards | `src/styles.scss` (variables at the top) |
| Menu and top bar | `src/app/layout/site-header/` |
| Footer | `src/app/layout/site-footer/` |
| Page loader | `src/app/layout/loader/` and the `boot-loader` in `src/index.html` |
| Consultation form | `src/app/shared/consultation-form/` |
| Icons | `src/app/shared/icon.ts` |
| Logo and images | `public/images/` |

## Before launch

- [ ] Replace the `[00]` statistics in `STATS` (`src/app/data/site.ts`).
- [ ] Add real success stories and student photos in `STORIES` (photos go in `public/images/`).
- [ ] Add office hours (`CONTACT.officeHours`) and the Facebook Messenger link (`CONTACT.messengerHref`).
- [ ] Check every service detail in `src/app/data/services.ts` against what UniQuest offers.
- [ ] Connect the consultation form: `src/app/core/consultation.service.ts` only simulates sending. Replace
      `submit()` with a real request (your own API, Formspree, or a Google Sheet via Apps Script).
- [ ] Check the map pin on the Contact page (`src/app/pages/contact/contact.html`).

## Country pages and guides

Country pages (`/study-in/<country>`) and guides (`/guides/<slug>`) live in `src/app/content/`, one file per page.

1. Write the page as a file under `content/countries/` or `content/guides/`. Every visa, fee or requirement
   fact must come from an official source listed in its `sources`, with the date it was checked.
2. List it in `content/drafts.ts`. Drafts appear only in local preview (`npm start`), under a "Draft" banner
   and noindex. The production build swaps in `drafts.prod.ts`, so drafts never reach the live site.
3. An authorised UniQuest representative reviews it. Then set `review` (status `'approved'`, `reviewedBy`,
   `reviewedOn`) and `published`, and move the import from `drafts.ts` to `published.ts`.
4. `npm run build`: the page is prerendered, added to the sitemap with its `updated` date, and linked from
   the home page destinations and the footer.

Sections that stay hidden until their data is genuine: statistics and success stories (`SHOW` in
`src/app/data/site.ts`). Business facts awaiting the owner's confirmation are marked `OWNER TO CONFIRM` in
the same file; each one stays off the site while it is empty.

## SEO after launch

- [ ] Verify the site in [Google Search Console](https://search.google.com/search-console) and
      [Bing Webmaster Tools](https://www.bing.com/webmasters), paste the verification tags into `src/index.html`,
      and submit `https://uniquestbd.com/sitemap.xml`.
- [ ] Create or claim the **Google Business Profile** for the office, with the same name, address and phone as
      the website. For "consultancy near me" searches in Dhaka this matters more than anything else.
- [ ] Match `CONTACT.openingHours` in `src/app/data/site.ts` to the real hours, and add the Facebook page link.
- [ ] Test a page with the [Rich Results Test](https://search.google.com/test/rich-results) and the
      [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/).
- [ ] If the domain is not `uniquestbd.com`, change `CONTACT.websiteHref`, `public/robots.txt`,
      `scripts/postbuild.mjs` and `vercel.json`.

## How the motion works

- **Loader:** `index.html` shows the logo and spinner before Angular starts; `app-loader` fades it out as soon as
  the page has loaded.
- **Page entrance:** elements with the `enter` class rise in one after another (`--d` sets each delay).
- **Scroll reveal:** the `uqReveal` directive fades sections up as they scroll into view.
- **Page transitions:** the router uses the View Transitions API (`withViewTransitions()` in `app.config.ts`).
- Visitors who turn on "reduce motion" in their system settings get no animation.

## Project structure

```
src/
  index.html               Page shell, fonts and the first loader
  styles.scss              Brand variables, layout, buttons, cards, motion
  app/
    app.ts                 Loader, header, page, footer
    app.routes.ts          Routes (one per service, generated from services.ts)
    app.config.ts          Router setup: transitions, scrolling, input binding, hydration, SEO
    app.routes.server.ts   Which routes are prerendered at build time
    data/                  All text content and contact details
    layout/                Header, footer, loader
    pages/                 Home, Service, Contact, Not found
    shared/                Icon, scroll reveal, consultation form
    core/                  Form sending; seo.ts and structured-data.ts for search tags
  main.server.ts           Entry used at build time to prerender each page
scripts/postbuild.mjs      Writes sitemap.xml and 404.html after the build
public/                    Images, icons, robots.txt, site.webmanifest
vercel.json                Vercel build, output folder, trailing slash, caching
```
