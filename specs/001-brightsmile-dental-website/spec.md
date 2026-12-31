# Feature Specification: BrightSmile Dental Website

**Feature Branch**: `001-brightsmile-dental-website`  
**Created**: 2026-12-31  
**Status**: Draft  
**Input**: User description: "Build a website for BrightSmile Dental, a fictional dental clinic. Pages: Home (hero, services highlights, book appointment button), About, Services (checkup, cleaning, whitening, braces, implants, root canal), a detail page for each service, Dentists (placeholder profiles), Pricing (sample prices, clearly labeled), FAQ, Contact and Appointment (form that opens WhatsApp with a prefilled message, clinic hours, location placeholder). Shared navbar with mobile menu, footer and a 404 page. Goal: a patient finds a service and requests an appointment."

## Clarifications

### Session 2026-12-31

- Q: Should Contact and Appointment be one page or two? → A: One page with the form, clinic hours, contact details and location
- Q: Who should WhatsApp messages go to while the clinic is fictional? → A: The site owner's own number, supplied by the owner and kept out of this document
- Q: Which currency should the sample prices use? → A: Pakistani rupees (PKR)
- Q: Can visitors request an appointment for today? → A: No, the earliest date is the next open day after today

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Request an appointment (Priority: P1)

A patient opens the site, chooses to book, fills in a short form and continues in WhatsApp with the
message already written. The patient reviews the message there and sends it.

**Why this priority**: The appointment request is the goal of the site. Every other page leads to it.

**Independent Test**: Start on the Home page, use the book appointment button, complete the form and
confirm that WhatsApp opens with a message that contains the entered details.

**Acceptance Scenarios**:

1. **Given** a visitor on the Home page, **When** they select the book appointment button, **Then** the
   Contact and Appointment page opens with the form ready to use.
2. **Given** a correctly completed form, **When** the visitor submits it, **Then** WhatsApp opens with a
   message containing their name, service, preferred date, preferred time and any note.
3. **Given** a form with missing or invalid details, **When** the visitor submits it, **Then** WhatsApp
   does not open, each problem is explained next to its field, and the entered details are kept.
4. **Given** WhatsApp has been opened, **When** the visitor returns to the site, **Then** the page says
   the message must still be sent in WhatsApp and does not say that an appointment is booked.

---

### User Story 2 - Find the right service (Priority: P2)

A patient browses the services, opens one to learn what it involves, and requests an appointment for it.

**Why this priority**: Patients need to recognise the service they want before they request it.

**Independent Test**: Open the Services page, visit all six detail pages, and start an appointment
request from each one with that service already selected.

**Acceptance Scenarios**:

1. **Given** a visitor on the Home page, **When** they view the services highlights, **Then** they can
   open a highlighted service or go to the full Services page.
2. **Given** a visitor on the Services page, **When** they select any of the six services, **Then** that
   service's own detail page opens.
3. **Given** a visitor on a service detail page, **When** they choose to book, **Then** the appointment
   form opens with that service already selected and still changeable.

---

### User Story 3 - Move around the site on any device (Priority: P3)

A visitor uses the shared navigation to reach any main page, on a phone or a computer, and can recover
from a wrong address.

**Why this priority**: Navigation connects the pages, although the core journey can work through
direct links.

**Independent Test**: Reach every main page from the navigation on a phone-sized and a computer-sized
screen, by touch and by keyboard, then open an address that does not exist.

**Acceptance Scenarios**:

1. **Given** a visitor on a phone, **When** they open the menu and select a page, **Then** that page
   opens and the menu closes.
2. **Given** a keyboard user with the mobile menu open, **When** they press Escape, **Then** the menu
   closes and focus returns to the menu button.
3. **Given** a visitor on any main page, **When** they look at the navigation, **Then** the current page
   is indicated.
4. **Given** an address that does not exist, **When** a visitor opens it, **Then** a 404 page explains
   the problem and links to Home, Services and the appointment form.

---

### User Story 4 - Check prices, dentists and common questions (Priority: P4)

A patient who is still deciding reads about the clinic, its dentists, its prices and common questions.

**Why this priority**: This information supports the decision to book but is not needed to book.

**Independent Test**: Open the About, Dentists, Pricing and FAQ pages, and confirm that each is
complete, clearly labels sample content and offers a way to book.

**Acceptance Scenarios**:

1. **Given** a visitor on the Pricing page, **When** they view the prices, **Then** all six services are
   listed and a notice before the first price says the prices are samples.
2. **Given** a visitor on the Dentists page, **When** they view a profile, **Then** it is clearly marked as
   a placeholder and does not present an invented person as real.
3. **Given** a visitor on the FAQ page, **When** they select a question, **Then** its answer is shown, using
   touch, mouse or keyboard.
4. **Given** a visitor on any of these pages, **When** they decide to book, **Then** they can reach the
   appointment form in one step.

### Edge Cases

- **WhatsApp is not installed or does not open**: the page shows the prepared message for copying and
  offers a link to try again.
- **Today, a past date or a closed day**: the form rejects the date and explains why.
- **Special characters, emoji, line breaks or non-English text**: these appear unchanged in the message.
- **Very long note**: the form limits the note to 500 characters and shows the limit.
- **Unknown service in a booking link**: the form opens normally with no service selected.
- **Unknown service address**: the 404 page is shown.
- **Scripts are unavailable**: all page content and navigation links remain usable, and the appointment
  page explains other ways to make contact.
- **WhatsApp number missing or removed**: WhatsApp opens with the message ready and no recipient chosen,
  so that nothing is sent to a stranger's number.

## Requirements *(mandatory)*

### Functional Requirements

**Pages and navigation**

- **FR-001**: The site MUST provide these pages, each at its own address: Home, About, Services,
  Dentists, Pricing, FAQ, and Contact and Appointment.
- **FR-002**: The site MUST provide a separate detail page for each of six services: checkup, cleaning,
  whitening, braces, implants and root canal.
- **FR-003**: Every page MUST share the same navigation bar, with links to all main pages and a
  prominent book appointment button.
- **FR-004**: On small screens, the navigation MUST collapse into a menu that can be opened, used and
  closed by touch and keyboard.
- **FR-005**: Every page MUST share the same footer, with page links, contact details, clinic hours and
  a statement that BrightSmile Dental is a fictional clinic.
- **FR-006**: Unknown addresses MUST show a 404 page with links to Home, Services and the appointment form.

**Content**

- **FR-007**: The Home page MUST include a hero section with a book appointment button, and services
  highlights that link to service detail pages.
- **FR-008**: The About page MUST describe the clinic's approach without invented history, statistics,
  awards or reviews.
- **FR-009**: The Services page MUST list all six services, each with a short summary and a link to its
  detail page.
- **FR-010**: Each service detail page MUST explain what the service is, when it may be considered, what
  a visit generally involves, its sample price, and how to request an appointment for it.
- **FR-011**: Each service detail page MUST state that its content is general information and that a
  dentist must assess individual needs.
- **FR-012**: The Dentists page MUST show placeholder profiles that are visibly marked as placeholders and
  contain no invented names, qualifications or experience.
- **FR-013**: The Pricing page MUST show a sample price or price range in Pakistani rupees (PKR) for all six
  services, with a sample notice placed before the prices.
- **FR-014**: A sample price shown anywhere on the site MUST be labelled as a sample and MUST match the
  Pricing page.
- **FR-015**: The FAQ page MUST answer at least eight common questions about booking, visits, services and
  payment, without giving personal medical advice.
- **FR-016**: Contact and Appointment MUST be a single page that shows the appointment form, clinic hours,
  contact details and a marked location placeholder. Every book appointment button MUST lead to it.

**Appointment request**

- **FR-017**: The form MUST require a name, a service, a preferred date and a preferred time of day, and
  MUST offer an optional note.
- **FR-018**: The service choices MUST include all six services and a "Not sure" option.
- **FR-019**: The form MUST accept only dates after today that fall on days the clinic is open, and MUST offer
  only times of day when the clinic is open on the chosen date. It MUST tell visitors to contact the clinic
  directly if they need to be seen sooner.
- **FR-020**: When details are missing or invalid, the form MUST explain each problem next to its field,
  keep what was entered and move focus to the first problem.
- **FR-021**: When details are valid, the form MUST open a WhatsApp chat with the site owner's number and a
  readable message containing all entered details.
- **FR-022**: The site MUST make clear that the visitor has to send the message in WhatsApp, and that the
  appointment is confirmed only when the clinic replies.
- **FR-023**: The site MUST NOT store the entered details or send them anywhere other than WhatsApp.
- **FR-024**: The form MUST ask visitors not to include sensitive medical details in the note.

**Quality**

- **FR-025**: Every page MUST be usable from 320px wide upward without horizontal scrolling.
- **FR-026**: Every page MUST meet WCAG 2.2 level AA.
- **FR-027**: Every page MUST have a unique title and description for search results and link previews.
- **FR-028**: The site MUST NOT contain reviews, ratings, clinic statistics, outcome promises or medical
  claims.
- **FR-029**: The placeholder phone, email and location MUST NOT lead to a real person or business. The
  WhatsApp number is the only real contact detail, and it MUST be changeable in one place.

### Key Entities

- **Clinic details**: name, WhatsApp number, phone, email, location, and opening hours for each day. Used
  in the footer, contact page and form.
- **Service**: name, address on the site, summary, description, when it may be considered, what a visit
  involves, and sample price.
- **Dentist profile**: placeholder label, general role and placeholder image.
- **FAQ item**: question, answer and topic.
- **Appointment request**: patient name, service, preferred date, preferred time of day and optional note.
  It exists only while the form is being used.

### Content Inputs

- **Clinic name and list of services**: Supplied by owner
- **WhatsApp number**: Supplied by owner; visible to site visitors
- **Phone, email and location**: Placeholder to replace before any real use
- **Clinic hours**: Sample hours, labelled as samples
- **Prices**: Sample prices in Pakistani rupees (PKR), labelled as samples
- **Dentist profiles and photos**: Placeholder with neutral images
- **Service descriptions, About text and FAQ answers**: General text written for this project

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A visitor can go from the Home page to a prepared WhatsApp message in under 2 minutes.
- **SC-002**: The appointment form can be reached from every page in one step.
- **SC-003**: Every service detail page can be reached from the Home page in no more than two steps.
- **SC-004**: For all six services, 100% of the details entered in the form appear correctly in the
  WhatsApp message.
- **SC-005**: All pages work without horizontal scrolling or hidden content at widths of 320, 768 and
  1280 pixels.
- **SC-006**: The full journey from finding a service to opening WhatsApp can be completed using only a
  keyboard.
- **SC-007**: An accessibility review finds no WCAG 2.2 level AA failures on any page.
- **SC-008**: The main content of each page appears within 2.5 seconds on a typical mobile connection.
- **SC-009**: A content review finds no unlabelled sample content and no reviews, statistics, invented
  credentials or medical claims.
- **SC-010**: No internal link leads to a missing page.

## Assumptions

- The site is in English only.
- Sample hours are Monday to Friday 9:00 to 18:00, Saturday 9:00 to 13:00, and closed on Sunday.
- Preferred time is a choice of morning or afternoon. Saturday offers morning only.
- The form does not ask for a phone number, because WhatsApp shows the sender's number to the clinic.
- "Today" is based on the visitor's own device.
- The site is a demonstration. If it is adapted for a real clinic, all sample and placeholder content
  must be replaced first.

## Dependencies

- Visitors need access to WhatsApp to send a request. The site cannot confirm that a message was sent.

## Out of Scope

- Live availability, confirmed bookings, reminders and calendar links
- Online payment and insurance checks
- User accounts, patient records and staff administration
- Reviews, blog, live chat and additional languages
- A live interactive map
