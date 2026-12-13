# Production Delay Prevention Lead Magnet

A responsive landing page for Sheela Vasudevan's manufacturing-focused AI and business process automation services.

## Included
- Premium, responsive manufacturing-themed landing page
- Lead magnet hero and 12-point checklist preview
- Manufacturing delay pain points and automation service sections
- Lead form with client-side validation
- Mobile layout and basic SEO metadata

## Files
- `index.html` — page structure and copy
- `styles.css` — responsive styling
- `script.js` — form submission integration point

## Important: complete before publishing
The lead form is intentionally **not connected** to a database or CRM yet. In `script.js`, configure `LEAD_ENDPOINT` with a secure server-side endpoint that validates and stores submissions. Never put database service-role keys or other secrets in browser JavaScript.

The checklist PDF must be added at:
`assets/production_delay_prevention_checklist.pdf`

The contact email currently uses a placeholder (`hello@example.com`) and must be replaced with a real business contact. Add a privacy policy that identifies the data controller, purpose, retention period, contact details and user rights before collecting personal data.

## Run locally
Open `index.html` in a browser, or serve the folder with any static web server.

## Deploy
This is a static site and can be deployed using GitHub Pages, Netlify or Vercel. Configure the deployment after the form endpoint, PDF asset, contact details and privacy policy are ready.

## Lead form payload
The browser submits these fields to the configured endpoint:
`name`, `company`, `email`, `phone`, `industry`, `employees`, `challenge`, `consent`, and `source`.
