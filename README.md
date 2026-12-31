# BrightSmile Dental

A multi-page website for BrightSmile Dental, a **fictional** dental clinic. A visitor can find a dental service and
request an appointment through WhatsApp. The site has no backend and stores no visitor details.

Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Run

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

To receive appointment requests, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WHATSAPP_NUMBER`.

Open http://localhost:3000.

## Check

```bash
npm run lint
npm run build
```

Both must finish without errors.

## Where things are

| Path | Contents |
|------|----------|
| `src/data/` | Clinic details, services, dentists, FAQs and navigation |
| `src/app/` | Pages |
| `src/components/` | Shared components |
| `src/lib/` | Date rules, form validation, WhatsApp message and formatting |
| `specs/` | Specification, plan and tasks |

## Deploy to Vercel

Import the repository in Vercel and keep the default Next.js settings. Add `NEXT_PUBLIC_WHATSAPP_NUMBER` under
Environment Variables before deploying, because its value is read during the build. `NEXT_PUBLIC_SITE_URL` is optional. It sets the
address used in the sitemap and link previews, for example `https://www.example.com`.

## Photo sources

All photos are from Unsplash and used under the [Unsplash License](https://unsplash.com/license).

| File | Source |
|------|--------|
| `dentist-examining-patient.jpg` (badge text removed) | [@ddentalof1](https://unsplash.com/photos/dentist-examining-teeth-in-dental-office-BiknMFl7iOw) |
| `dentist-explaining-xray.jpg` | [Caroline LM](https://unsplash.com/photos/man-in-white-dress-shirt-holding-black-pen--m-4tYmtLlI) |
| `dental-checkup.jpg` | [@soybrenofotografia](https://unsplash.com/photos/a-woman-getting-her-teeth-checked-by-a-dentist-z8BIWPwV3zo) |
| `dental-procedure.jpg` | [Caroline LM](https://unsplash.com/photos/person-with-pink-and-black-earbuds-JiBssiZVPZA) |

## Replace before any real use

| Item | Where | Now |
|------|-------|-----|
| WhatsApp number | `NEXT_PUBLIC_WHATSAPP_NUMBER` | Not in the repository; visible to site visitors once set |
| Phone, email and address | `src/data/clinic.ts` | Placeholders |
| Clinic hours | `src/data/clinic.ts` | Samples; they also control which dates the form accepts |
| Prices | `src/data/services.ts` | Samples in PKR |
| Service descriptions | `src/data/services.ts` | General text; have a dentist review it |
| Dentist names, roles and photos | `src/data/dentists.ts`, `public/images/` | Placeholders |
| FAQ answers | `src/data/faqs.ts` | General text |
| Stock photos | `src/data/photos.ts`, `public/images/photos/` | Free Unsplash photos, labelled "Stock photo" |
| Map and directions | `src/app/contact/page.tsx` | Placeholder |
| Fictional clinic and sample notices | `src/app/`, `src/components/` | Remove only when the content is real |

An empty `NEXT_PUBLIC_WHATSAPP_NUMBER` makes WhatsApp open without a recipient.
