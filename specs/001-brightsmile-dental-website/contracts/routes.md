# Contract: Routes

The site has no API. This contract covers its public addresses. All pages are static.

| Address | Page | Title | Must include |
|---------|------|-------|--------------|
| `/` | Home | BrightSmile Dental | Hero, book button, service highlights |
| `/about` | About | About | Clinic approach |
| `/services` | Services | Services | All six services |
| `/services/[slug]` | Service detail | Service name | Description, sample price, general information notice, book button |
| `/dentists` | Dentists | Dentists | Profiles marked as placeholders |
| `/pricing` | Pricing | Sample Prices | Sample notice before the first price |
| `/faq` | FAQ | FAQ | At least eight questions |
| `/contact` | Contact and Appointment | Contact and Appointment | Form, hours, contact details, location placeholder |
| `/sitemap.xml` | Sitemap | n/a | All 13 page addresses |
| `/robots.txt` | Robots | n/a | Allow all, link to the sitemap |
| anything else | 404 | Page Not Found | Links to Home, Services and the form; HTTP status 404 |

- Valid slugs: `checkup`, `cleaning`, `whitening`, `braces`, `implants`, `root-canal`. Any other slug returns 404.
- Titles other than Home use the template `<Title> | BrightSmile Dental`.
- Every page has a unique description.

## Booking link

`/contact?service=<slug>#appointment`

- A valid slug preselects that service, and the visitor can change it.
- A missing or unknown value leaves the service unselected and shows no error.
