# betabytez-task2-ajro

React rebuild of the Jai Kumar (Ajro) portfolio from Task 1.

## What’s included

- Functional React components only
- At least 6 reusable sections: Navbar, Hero, About, Skills, Projects, Contact, Footer
- React Router pages for the home view, full projects view, and project detail pages
- Light and dark theme toggle with session persistence
- Live GitHub profile summary fetched from the GitHub public API
- Project category filtering
- All portfolio data stored in `src/data.js`

## Component structure

- `src/components/Navbar.jsx` - top navigation and theme toggle
- `src/components/Hero.jsx` - landing section with CTA buttons and profile image
- `src/components/About.jsx` - bio section and GitHub profile summary
- `src/components/Skills.jsx` - grouped skills display
- `src/components/ProjectsSection.jsx` - reusable project listing with optional filters and limits
- `src/components/ProjectCard.jsx` - individual project card
- `src/components/Contact.jsx` - contact form and social links
- `src/components/Footer.jsx` - footer links and copyright
- `src/pages/HomePage.jsx` - home page composition
- `src/pages/ProjectsPage.jsx` - full projects listing page
- `src/pages/ProjectDetailPage.jsx` - individual project detail view

## Data file

All portfolio content lives in:

- `src/data.js`

This file contains the profile info, navigation links, skills, project data, filters, and contact details.

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

3. Open the local URL shown in the terminal, usually:

```bash
http://localhost:5173
```

## Build

```bash
npm run build
```

## Notes

- Theme preference is stored in `sessionStorage`, so it persists for the current browser session.
- The GitHub summary fetches public profile data for `ajrotech`.
- Project cards on the projects page route to `/projects/:slug` detail pages.
