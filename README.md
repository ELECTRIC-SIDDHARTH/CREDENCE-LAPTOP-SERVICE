# CREDENCE website starter

A manually coded, responsive static website for Credence Laptop Service.

## Files
- `index.html` — page structure and Netlify enquiry form
- `styles.css` — visual design and responsive layout
- `script.js` — mobile navigation and current year
- `assets/credence-logo.jpg` — latest CREDENCE logo artwork

## Before publishing
1. Replace the "Add your business phone number" placeholder in `index.html`.
2. If you want, add the exact shop address and business email.
3. Check all service descriptions and edit them to match the services actually offered.
4. The contact form uses Netlify Forms. It is detected after the site is deployed through Netlify.

## Publish manually with GitHub + Netlify
1. Extract this ZIP.
2. Create a new GitHub repository, for example `credence-website`.
3. Upload the contents of this folder to the repository root. `index.html` must be at the root, not inside another nested folder.
4. In Netlify, choose **Add new site → Import an existing project**.
5. Connect GitHub and select `credence-website`.
6. For this plain HTML/CSS/JS site, leave the build command blank and set the publish directory to `.` (a single dot).
7. Deploy the site. Future commits pushed to GitHub will trigger a new deployment.

No Netlify AI agent or paid build feature is required for this static website.
