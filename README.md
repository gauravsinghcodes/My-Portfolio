# Gaurav Singh’s portfolio

A one-page React portfolio built with Vite, Tailwind CSS, and Lucide. The site serves Anton, Inter, and Manrope from the build and uses the photos and screenshots in `src/assets`.

## Run locally

This project was tested with Node.js 22.18 and npm 10. Install dependencies with `npm ci`, then start Vite with `npm run dev`. Vite serves the page and the contact API in the same process.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development site and API |
| `npm run lint` | Check the frontend, server, configuration, and tests |
| `npm test` | Run the API tests using a mock mail transport |
| `npm run build` | Build the frontend into `dist/` |
| `npm run preview` | Preview the production build and API locally |
| `npm run server` | Run only the Express API on port 5000 or `PORT` |

## Update the portfolio

| File or folder | What to edit |
| --- | --- |
| `src/data/profile.js` | Name, introduction, location, résumé, social links, education, credentials, and achievements |
| `src/data/work.js` | Projects, screenshots, experience, and skills |
| `src/App.jsx` | Section order, navigation labels, and anchor IDs |
| `src/sections/` | Content layout for each section |
| `src/components/` | Header, footer, contact form, portrait, icons, and shared UI |
| `src/index.css`, `src/styles/` | Theme colors, typography, spacing, and responsive layouts |
| `index.html`, `public/` | Page metadata, social preview, favicon, robots file, and sitemap |

The order of the `projects` array determines the scrolling order. Use a unique project ID and add its screenshot background in `src/sections/projects.css` if needed.

## Contact form

Create a local `.env` using `.env.example` as a reference. Keep existing credentials when updating an installation. Only the server needs `SMTP_USER` and `SMTP_PASS`. The defaults are `smtp.gmail.com`, port `465`, and delivery to `SMTP_USER`. Set `SMTP_HOST`, `SMTP_PORT`, or `TO_EMAIL` to override them. Restart the server after changing these values.

The form sends one JSON request to `POST /api/send-email`. The required fields are `name`, `email`, and `message`. The `subject` is optional. The browser and server share validation in `shared/contact.js`. The API uses `server/contact.js` for HTTP and SMTP handling and `server/message.js` for the plain text and HTML email. If delivery fails, the form keeps the message and offers a draft in the visitor’s email app.

## Deploy

- For a Vercel deployment, use the Vite build and the function in `api/send-email.js`. Set SMTP variables in the server environment.
- For a static host, publish `dist/` and run the API separately. Proxy `/api/send-email` to that service or set `VITE_API_URL` to its full endpoint before building. A static host alone cannot send email.
- The site defaults to `https://www.gauravsingh.me`. Set `VITE_SITE_URL` or `SITE_URL` to the public origin for a different domain. The build also recognizes Vercel’s production and deployment URL variables. Check `dist/index.html`, `dist/robots.txt`, and `dist/sitemap.xml` after changing domains.

Keep credentials out of all `VITE_` variables. These variables are exposed to browser code.
