# Rachelann Engelsma — portfolio

Software engineer × classical vocalist. A React + Vite site with an iOS feel.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deploy on Vercel

Import this repo at vercel.com/new. Vercel detects Vite automatically
(build command `npm run build`, output folder `dist`). Every push to `main` redeploys.

## Editing content

Everything on the page (about text, experience, projects, repertoire, videos,
lessons, volunteering, links) lives in `src/data.js`. The résumé is
`public/Engelsma_Resume.pdf`; replace that file to update it.

## What's in it

- Interactive treble staff in the hero: run the pointer across the lines (E G B D F) to pluck them; sound is opt-in
- Engineer / Musician switch: swaps the hero card between `profile.json` and a printed studio program, and trades the accent colours
- Projects as app icons on a phone home screen, each opening a bottom sheet
- Searchable, filterable repertoire setlist
- Music education drawn as a `git log --graph` with voice, piano and violin branches
- ⌘K / Ctrl-K command palette, light/dark mode, bottom tab bar on phones
