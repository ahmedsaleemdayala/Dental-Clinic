# Quickstart: BrightSmile Dental Website

**Plan**: [plan.md](./plan.md)

These steps apply once the site has been built with `/sp.implement`.

## Run

Requires Node.js 20.9 or newer.

```powershell
npm install
npm run dev
```

Open http://localhost:3000.

## Required checks

```powershell
npm run lint
npm run build
```

Both must finish without errors. The build output must list all 13 pages as static.

## Scenarios

### Book from the Home page (User Story 1)

1. Select the book appointment button on the Home page. The appointment form opens.
2. Submit it empty. Errors appear, focus moves to the first one, and WhatsApp does not open.
3. Try today, a past date and a Sunday. Each is rejected with a reason.
4. Choose a Saturday. Only Morning is offered.
5. Enter a valid request with the note `Façade & 50% + #1 😀 اردو` and a line break. WhatsApp opens with every
   detail unchanged. **Do not press send unless you want to receive the test message.**
6. Return to the site. The panel says the message still has to be sent, and offers copy and retry.

### Find a service (User Story 2)

1. From Home, open a highlighted service, then use its book button. That service is already selected.
2. Repeat from the Services page for all six services.
3. Open `/contact?service=unknown`. The form opens with no service selected.

### Navigate (User Story 3)

1. At 320px wide, open the menu, press Escape, reopen it and select a page. The menu closes both times.
2. Complete the booking journey using only the keyboard.
3. Open `/nope` and `/services/nope`. Both show the 404 page with HTTP status 404.

### Read supporting pages (User Story 4)

1. Pricing shows six prices in PKR, with the sample notice first. They match the service pages.
2. Every dentist profile is marked as a placeholder.
3. FAQ answers open by mouse, touch and keyboard.

### Whole site

1. At 320, 768 and 1280 pixels, no page scrolls sideways.
2. Every page has a unique title and description, and one `h1`.
3. An automated accessibility check and a keyboard check find no WCAG 2.2 AA failures.
4. There are no reviews, statistics, invented credentials, promises or unmarked sample content.

## Change clinic details

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local`, and edit other details in `src/data/clinic.ts`. An empty number makes WhatsApp open without a recipient.

## Deploy

Import the repository in Vercel and keep the default Next.js settings. `NEXT_PUBLIC_SITE_URL` is optional and
sets the address used in the sitemap and link previews.
