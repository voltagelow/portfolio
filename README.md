### Description

Personal portfolio for Shubham Joshi, covering full stack engineering, data platforms, cloud delivery, selected projects, and contact details.

### Features

- Responsive multi-page layout
- Dark and light themes
- Contact form powered by EmailJS when configured
- Portfolio content in `src/content_option.js`

### Setup

Install dependencies in the project directory:

<pre>npm install</pre>


Start the server

<pre>npm start</pre>

### More

Configure the contact form with `REACT_APP_EMAILJS_SERVICE_ID`, `REACT_APP_EMAILJS_TEMPLATE_ID`, and `REACT_APP_EMAILJS_PUBLIC_KEY` in `.env.local` (ignored by Git). The form explains when these values are missing and shows the direct email address as a fallback.

For GitHub Pages deployment, `predeploy` creates a `404.html` fallback so client-side routes can load on direct visits.

### Deployment

The `predeploy` script builds the site and creates a `404.html` fallback for GitHub Pages. The `deploy` script uses `npx` to fetch `gh-pages` when needed. Configure the repository’s Pages source and public URL to match the chosen domain before deploying.
