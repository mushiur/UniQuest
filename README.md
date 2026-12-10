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
Because the site uses page routes (for example `/contact`), the server must send `index.html` for any address it
does not find:

- **Netlify:** add a file `public/_redirects` containing `/*  /index.html  200`
- **cPanel / Apache:** add an `.htaccess` file with a rewrite rule to `index.html`
- **Vercel, Firebase Hosting:** set a rewrite of all routes to `/index.html`

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, email, address, office hours, Messenger link | `src/app/data/site.ts` (`CONTACT`) |
| Destinations, statistics, steps, success stories, FAQ | `src/app/data/site.ts` |
| Service page content (included items, steps, documents) | `src/app/data/services.ts` |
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

## How the motion works

- **Loader:** `index.html` shows the logo and spinner before Angular starts; `app-loader` keeps it up for at least
  0.8 seconds on the first visit, then fades it out.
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
    app.config.ts          Router setup: transitions, scrolling, input binding
    data/                  All text content and contact details
    layout/                Header, footer, loader
    pages/                 Home, Service, Contact
    shared/                Icon, scroll reveal, consultation form
    core/                  Consultation service (form sending)
public/images/             Logo and cover image
```
