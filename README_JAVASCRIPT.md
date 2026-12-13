# Sapthakalaa — React JavaScript edition

## Run locally

```bash
npm install
npm run dev
```

Vite serves the project at http://localhost:8080 by default.

## Production build

```bash
npm run build
npm run preview
```

## Netlify

- Build command: `npm run build`
- Publish directory: `dist`

Deploy to a temporary Netlify preview first. Do not replace the existing production repository or domain until the preview has been reviewed.

## Important asset note

The supplied source ZIP did not contain the original `src/assets` image and PDF files. To ensure all imports resolve and the application can start, this package includes clearly labeled temporary placeholder assets at the referenced paths. Replace the files in `src/assets/` with the client's original images and Banganga research PDF before production deployment. The placeholders are not intended for the live website.

No `.env` secrets are included. Configure required environment variables privately in Netlify.
