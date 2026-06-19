# Gleb Sysoenkov Real Estate Landing

Real-estate landing page focused on lead generation for Gleb Sysoenkov in Dubai.

## Current scope

- Real broker copy and profile content.
- Functional contact channels for WhatsApp, phone and email.
- Featured properties rendered from data in JavaScript.
- Responsive layout for desktop and mobile.

## Project structure

- index.html - page structure and content sections.
- css/styles.css - visual system, responsive rules and component styles.
- js/data.js - broker profile, contacts and property data source.
- js/main.js - dynamic rendering and front-end interactions.
- assets/ - profile and property images.
- DELIVERY_CHECKLIST.md - release and QA checklist.

## Run locally

1. Open index.html directly in a browser, or
2. Use a local server:

```powershell
npx http-server . -p 4173 -s
```

## Quality automation

Install dependencies:

```powershell
npm install
```

Available scripts:

- npm run lint - runs HTML, CSS and JS lint.
- npm run check:links - validates internal and external links from local server.
- npm run format:check - checks formatting consistency.
- npm run format - formats project files.
- npm run check - full quality gate (lint + links + format check).

## CI

A GitHub Actions workflow is included at .github/workflows/quality.yml to run quality checks on push and pull requests.

## Data updates

To update broker content or listings, edit js/data.js.

Key sections:

- agentProfile.contacts for WhatsApp, phone and email.
- agentProfile.properties for card data and listing links.
- agentProfile.features for trust and value proposition cards.

## Delivery status

Use DELIVERY_CHECKLIST.md before publishing to confirm business, content and technical readiness.
