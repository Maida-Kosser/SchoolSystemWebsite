# Government School for Girls

The React website lives in the repository root.

## Run locally

```bash
npm install
npm run dev
```

The root `vercel.json` installs and builds the app from the repository root and serves `dist`. When importing the repository in Vercel, keep the root directory at the repository root.

The current website uses React. Earlier tracked versions remain in Git history.

Contact details, faculty profiles, school news and some activities are sample content and should be verified before publication.

## Admission confirmation emails

Admission enquiries continue to reach the owner through Web3Forms. To also send a confirmation to the parent, set up an EmailJS account, connect an email service, and create a confirmation template. Set the template's **To Email** to `{{to_email}}`. For example:

```text
Subject: Your admission enquiry

Hello {{parent_name}},

Thank you for contacting Government School for Girls. We received your admission enquiry. Please review the details below and contact the school if anything needs correcting.

Student: {{student_name}}
Gender: {{gender}}
City: {{city}}
Campus: {{campus}}
Class: {{grade}}
Parent: {{parent_name}}
Contact: {{parent_phone}}
Email: {{to_email}}
```

Copy `.env.example` to `.env.local` and enter the EmailJS service ID, template ID and public key. Add the same `VITE_EMAILJS_*` values to the Vercel project environment and redeploy. These are public client-side identifiers; never put a private key or password in a `VITE_` variable. Enable appropriate EmailJS spam protection and monitor the provider's usage limits.

If EmailJS is not configured or rejects the confirmation, the admission form still sends the enquiry to the school and tells the applicant that the confirmation could not be sent. A provider accepting a request does not guarantee delivery to the inbox. Test both emails using an address you control after deployment.

### Branded EmailJS template

The email content is managed in the EmailJS dashboard, not in the React app. In the configured admission template, set **To Email** to `{{to_email}}` and **Subject** to `Your admission enquiry`. Paste `email-templates/admission-confirmation.html` into the Content editor's HTML source. In the template's Attachments tab, upload `public/images/light-logo.png` as a static attachment named exactly `light-logo.png`; the template refers to it using its CID. Save and send a test email. EmailJS may require a paid plan for embedded images.

The “Email sent via EmailJS.com” footer is added by EmailJS; removing it is a plan feature, not a website setting. Check the current EmailJS pricing and account settings. Set the template's From Name and the connected email service's sender address to the school's authorized details.
