# CASA Hotel & Restaurant: concept website

Static site built with Vite (no framework). Images are real WebP files in `public/images`.

## Edit
- WhatsApp number, Instagram link, enquiry messages: `src/config.js`
- Content and placeholders (marked in dashed gold): `index.html`

## Run
    npm install
    npm run dev       # local preview
    npm run build     # production build into dist/
    npm run preview   # serve the build locally

## Deploy on Vercel
Framework preset: Vite. Build command `npm run build`, output directory `dist`.
No vercel.json is needed. Optional env var: VITE_WHATSAPP_NUMBER.

## Film section
The reel lives in `public/video/` as WebM and MP4 in 720p and 540p (no audio, about 1.4 to 3 MB each). The page loads it only when the section scrolls into view, uses the 540p version on phones, and shows the poster (`public/images/film_poster-*.webp`) until the first frame is ready. To replace the film, keep the same four file names.
