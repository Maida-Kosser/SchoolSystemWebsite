# Government School for Girls — React + HeroUI

## Run locally

From `react-app`, run `npm install` followed by `npm run dev`. Run `npm run build` to make a production build.

## Public website

The public page contains the school introduction, classes and subjects, admissions, faculty, school life, learning spaces, and contact sections. It uses shared HeroUI-based buttons, cards, inputs, and toast helpers. Review the existing school contact details, staff names, photographs and all descriptive content with the school before publishing.

## Local student demo

Open `?view=student-demo` on the local site to test the existing add, search, edit, and delete workflow. These sample records are kept only in the browser using localStorage. The demo URL is not a secure or authenticated admin area. Do not use real student information. Public admissions currently direct visitors to contact the school; no application, email, or contact form is sent to a server.

## Structure

- `src/components/`: reusable buttons, cards, form fields, navigation, footer and section layout.
- `src/sections/`: public school sections and the local admission demo.
- `src/pages/`: local student-records view.
- `src/data/`: school content and fictional student records.
- `src/store/` and `src/api/`: local demo state and browser storage.
- `src/hooks/` and `src/lib/`: shared interaction and helper logic.
- `src/styles.css`: shared variables, responsive layout, and component styles.

The student classroom image (`public/images/schoolgirls-learning.png`) is an AI-generated illustration, not a photograph of this school. The original carousel uses the images supplied with the project. No video file was present in the project. Confirm the school’s grades, staff, contact details and other content before publishing.

## Separate pages and portal

The navigation includes separate Home, About, Classes, Admissions, Faculty, School Life, Updates, Contact and Portal views. The admissions form is a test-only form and stores fictional entries in this browser. It does not send applications to the school. The local student demo (`?view=student-demo`) also allows adding and deleting fictional test updates. They appear on the Updates page only in the same browser and are not published. This view has no login or security and must not be used for real student data. A backend, database, protected administration and real submission service are required before the portal can be used online.

The faculty names, qualifications, and news stories are fictional sample content for portfolio presentation; the three extra faculty portraits are AI-generated illustrations. Verify real staff, images, school details and announcements before publishing. The public admission form remains a browser-only test form and does not submit applications to the school.

The admission test form collects student name and gender, city, sample campus, class, and parent contact details. For the demo, five cities and fictional campus options are available, with Playgroup, Nursery, Prep and classes 1 to 10. The phone field expects an 11-digit Pakistani mobile number beginning with 03. Test applications are stored separately in the browser and can be removed from the local demo view. The contact query form does not transmit or save messages. The activities and school-day cards are fictional examples, not verified school events.
