# Rorisang Thakholi: Personal Website (source code)

This is the editable source (React + Vite). The ready-to-host version is in the separate Deploy ZIP.

## Rebuild after editing
Requires Node.js 18 or newer.

    npm install
    npm run dev       (live preview while editing)
    npm run build     (creates the `dist` folder)

Copy everything inside `dist` over the files in the deploy folder, then upload to GitHub.

## Where to edit
- Text, projects, skills, links: `src/data.js`
- Photos: `public/assets/images/home-profile.jpg` (hero) and `about-profile.jpg` (About). 3:4 portrait, about 1200px wide, colour; greyscale is applied in CSS.
- Look and layout: `src/styles/global.css`, `src/sections/`
- Fonts (self-hosted): `src/assets/fonts/`

The build uses relative paths and a classic script, so the output also opens by double-clicking `index.html`.
