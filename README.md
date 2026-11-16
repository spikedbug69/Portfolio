# Ajay M Nambiar portfolio (Next.js)

Next.js 15 (App Router) + React 19 + TypeScript, exported as a static site.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static site in ./out

- Edit content in `lib/data.ts` (projects, experience, skills, certificates).
- Put certificate files and `profile.png` in `public/resources/`, using the filenames listed in `lib/data.ts`.
- Deploy: import the repo on Vercel (no settings needed). For GitHub Pages project sites, set `basePath` in `next.config.mjs`.

## Certificates

Listed in `data/certificates.json`; files live in `public/resources/`.

Command line:

    npm run cert -- list
    npm run cert -- add ~/Downloads/google.pdf --title "Google Cybersecurity" --issuer Google --category Course --year 2025
    npm run cert -- remove "Google Cybersecurity" --delete-file

By hand: copy the file into `public/resources/`, then add or delete an entry in `data/certificates.json`:

    { "title": "...", "issuer": "...", "category": "Course", "year": "2025", "file": "name-of-file.pdf" }

Restart `npm run dev` if the list does not refresh.

## Font

Download Kollektif (Regular and Bold, .ttf), rename to `Kollektif.ttf` and `Kollektif-Bold.ttf`, and put them in `public/fonts/`.
