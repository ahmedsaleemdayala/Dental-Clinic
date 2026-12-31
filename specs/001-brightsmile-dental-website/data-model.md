# Data Model: BrightSmile Dental Website

**Date**: 2026-12-31 | **Plan**: [plan.md](./plan.md)

All content is typed, read-only data in `src/data/`. There is no database, and nothing is stored at run time.

## Clinic (`src/data/clinic.ts`)

| Field | Type | Rules |
|-------|------|-------|
| `name` | string | "BrightSmile Dental" |
| `whatsappNumber` | string | From `NEXT_PUBLIC_WHATSAPP_NUMBER`; international format, digits only; empty means no recipient |
| `phone`, `email`, `location` | `{ label: string; isPlaceholder: boolean }` | A placeholder is shown as marked text, never as a link |
| `hours` | `Record<Weekday, DayHours \| null>` | `null` means closed; labelled as sample hours |

`DayHours` is `{ open: string; close: string; periods: TimePeriod[] }`.
`TimePeriod` is `"morning" | "afternoon"`.

| Day | Hours | Periods |
|-----|-------|---------|
| Monday to Friday | 09:00 to 18:00 | morning, afternoon |
| Saturday | 09:00 to 13:00 | morning |
| Sunday | Closed | none |

## Service (`src/data/services.ts`)

| Field | Type | Rules |
|-------|------|-------|
| `slug` | `ServiceSlug` | Unique; one of the six values below; used in the address |
| `name` | string | Unique |
| `summary` | string | One or two sentences; used on cards and in the page description |
| `description` | string[] | General paragraphs with no claims or promises |
| `whenConsidered` | string[] | At least two entries |
| `whatToExpect` | string[] | At least two steps |
| `samplePrice` | `{ min: number; max?: number; note?: string }` | Whole PKR; `max` is greater than `min` |
| `image` | `{ src: string; alt: string }` | Local file; `alt` may be empty if decorative |
| `photo` | `StockPhoto`, optional | From `src/data/photos.ts`; shown on the service page with a "Stock photo" label |
| `featured` | boolean | Featured services appear on the Home page |

`ServiceSlug`: `checkup`, `cleaning`, `whitening`, `braces`, `implants`, `root-canal`.

The Pricing page and service pages both read `samplePrice`, so the two cannot disagree (FR-014).

## Dentist profile (`src/data/dentists.ts`)

| Field | Type | Rules |
|-------|------|-------|
| `id` | string | Unique |
| `placeholderName` | string | A label such as "Dentist name 1", never an invented name |
| `role` | string | General role only |
| `isPlaceholder` | `true` | The type allows no other value, so every profile shows the placeholder mark |

## FAQ item (`src/data/faqs.ts`)

| Field | Type | Rules |
|-------|------|-------|
| `id` | string | Unique |
| `topic` | `"booking" \| "visits" \| "services" \| "payment"` | Each topic has at least one item |
| `question`, `answer` | string | At least eight items in total; no personal medical advice |

## Appointment request (form state only)

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `name` | string | Yes | 2 to 80 characters after trimming |
| `service` | `ServiceSlug \| "not-sure"` | Yes | Must be one of the choices |
| `date` | `YYYY-MM-DD` | Yes | A real date after today, on an open day |
| `period` | `TimePeriod` | Yes | Must be offered on the chosen date |
| `note` | string | No | Up to 500 characters |

If the date changes and the chosen period is no longer offered, the period is cleared.

### States

```text
editing --submit, invalid--> editing (errors shown, focus on first error, entries kept)
editing --submit, valid----> handed off (WhatsApp opened, message panel shown)
handed off --edit----------> editing (entries kept)
any state --leave page-----> discarded
```

"Handed off" never means booked or sent.
